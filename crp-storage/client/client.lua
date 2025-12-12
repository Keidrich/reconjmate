-----------------
-- Util Functions
-----------------

local function calculateStoragePrice(slots, weight)
    local slotCost = slots * Config.StoragePricing.pricePerSlot
    local weightUnits = weight / 100000
    local weightCost = weightUnits * Config.StoragePricing.pricePer100kWeight

    return math.floor(slotCost + weightCost)
end

local function checkIfOwned(ownedList, currentStorageId)
    if not currentStorageId then
        return false
    end

    local citizenId = QBX.PlayerData.citizenid
    for _, storage in ipairs(ownedList) do
        if storage.id == currentStorageId .. '_' .. citizenId then
            return true
        end
    end
    return false
end

local function getOwnedStorageAtLocation(ownedList, currentStorage)
    if not currentStorage or not currentStorage.id then
        return nil
    end

    local citizenId = QBX.PlayerData.citizenid
    local wantedId = currentStorage.id .. '_' .. citizenId

    for _, storage in ipairs(ownedList) do
        if storage.id == wantedId then
            return storage
        end
    end

    return nil
end

-----------------------
-- Build Menu Functions
-----------------------

local function buildSharedStorageOptions(sharedList)
    local options = {}

    for _, storage in ipairs(sharedList) do
        local label = storage.label
        local slots = storage.slots
        local weight = storage.weight

        options[#options + 1] = {
            title = label .. ' (Owner: ' .. storage.owner .. ')',
            description = ('Slots: %d | Weight: %.1fkg'):format(
                slots,
                weight / 1000
            ),
            onSelect = function()
                if LocalPlayer.state.invBusy then
                    lib.notify({
                        title = 'Storage Unit',
                        description = 'You cannot access storage while your inventory is busy.',
                        type = 'error'
                    })
                    return
                end

                exports.ox_inventory:openInventory('stash', storage.id)
            end
        }
    end

    return options
end

--------------------------
-- New Storage Functions
--------------------------

local function openStorageCustomizeDialog(storage, index)
    local data = Config.StorageData[index]
    if not data then return end

    local minWeightKg = data.minWeight / 1000
    local maxWeightKg = data.maxWeight / 1000

    local dialog = lib.inputDialog(('Customize %s'):format(data.label), {
        {
            type = 'input',
            label = 'Storage Label',
            description = 'Enter a custom label for your storage unit.',
            icon = 'fa-solid fa-tag',
            required = true,
        },
        {
            type = 'slider',
            label = 'Slots',
            description = ('Choose number of slots (%d–%d)'):format(data.minSlots, data.maxSlots),
            required = true,
            min = data.minSlots,
            max = data.maxSlots,
            step = 1,
            default = data.minSlots
        },
        {
            type = 'slider',
            label = 'Weight (kg)',
            description = ('Choose weight capacity (%.1f–%.1f kg)'):format(minWeightKg, maxWeightKg),
            required = true,
            min = minWeightKg,
            max = maxWeightKg,
            step = 100,
            default = minWeightKg
        }
    })

    if not dialog then return end

    local chosenLabel = dialog[1]
    local chosenSlots = dialog[2]
    local chosenWeightKg = dialog[3]

    local chosenWeight = math.floor(chosenWeightKg * 1000)

    if chosenSlots < data.minSlots or chosenSlots > data.maxSlots then
        lib.notify({
            title = 'Storage Purchase',
            description = 'Invalid slots selected.',
            type = 'error'
        })
        return
    end

    if chosenWeight < data.minWeight or chosenWeight > data.maxWeight then
        lib.notify({
            title = 'Storage Purchase',
            description = 'Invalid weight selected.',
            type = 'error'
        })
        return
    end

    local price = calculateStoragePrice(chosenSlots, chosenWeight)

    local confirm = lib.alertDialog({
        header = 'Confirm Purchase',
        content = ('Size: %s\n\nSlots: %d\n\nWeight: %.1fkg\n\nTotal Price: $%d'):format(
            data.label,
            chosenSlots,
            chosenWeightKg,
            price
        ),
        centered = true,
        cancel = true,
        labels = {
            confirm = 'Purchase',
            cancel = 'Cancel'
        }
    })

    if not confirm then return end

    TriggerServerEvent('crp-storage:server:purchaseStorageUnit', {
        id = storage.id,
        label = chosenLabel,
        tier = index,
        slots = chosenSlots,
        weight = chosenWeight,
        price = price
    })
end

local function openNewStorageMenu(storage)
    local options = {}

    for index, data in ipairs(Config.StorageData) do
        local minWeightKg = data.minWeight / 1000
        local maxWeightKg = data.maxWeight / 1000

        local minPrice = calculateStoragePrice(data.minSlots, data.minWeight)
        local maxPrice = calculateStoragePrice(data.maxSlots, data.maxWeight)

        options[#options+1] = {
            title = data.label,
            description = ('Slots: %d - %d\nWeight: %.1fkg - %.1fkg\nPrice: $%d - $%d'):format(
                data.minSlots, data.maxSlots,
                minWeightKg, maxWeightKg,
                minPrice, maxPrice
            ),
            onSelect = function()
                openStorageCustomizeDialog(storage, index)
            end
        }
    end

    lib.registerContext({
        id = 'cmstorage_purchase_menu',
        title = storage.label .. ' Purchase',
        options = options
    })

    lib.showContext('cmstorage_purchase_menu')
end

--------------------------
-- Share Storage Functions
--------------------------

local function removeStorageAccess(storageId, targetCitizenId)
    local result = lib.alertDialog({
        header = 'Remove Key',
        content = 'Remove this player\'s access?',
        centered = true,
        cancel = true
    })

    if result ~= "confirm" then return end

    local success = lib.callback.await(
        'crp-storage:server:removeStorageAccess',
        false,
        storageId,
        targetCitizenId
    )

    if success then
        lib.notify({ type = 'success', description = 'Key removed.' })
        openExistingKeysMenu(storageId)
    else
        lib.notify({ type = 'error', description = 'Failed to remove key.' })
    end
end

local function openExistingKeysMenu(storageId)
    local keyholders = lib.callback.await(
        'crp-storage:server:getStorageKeyHolders',
        false,
        storageId
    )

    local options = {}

    if #keyholders == 0 then
        options[#options+1] = {
            title = 'No Shared Players',
            icon = 'fa-solid fa-user-slash',
            description = 'No players currently have access to this storage.',
            disabled = true
        }
    else
        for _, v in ipairs(keyholders) do
            options[#options+1] = {
                title = v.name,
                onSelect = function() 
                    removeStorageAccess(storageId, v.citizenid)
                end,
            }
        end
    end

    lib.registerContext({
        id = 'cmstorage_existing_keys',
        title = 'Remove Keys',
        menu = 'cmstorage_share_menu',
        options = options
    })

    lib.showContext('cmstorage_existing_keys')
end

local function openNearbyShareMenu(storageId)
    local player = cache.ped
    local playerCoords = GetEntityCoords(player)
    local nearbyPlayers = lib.getNearbyPlayers(playerCoords, 5.0, false)

    if not nearbyPlayers or #nearbyPlayers == 0 then
        return lib.notify({ title = 'Share Storage', description = 'No players nearby.', type = 'error' })
    end

    local nearbyServerIds = {}
    for i = 1, #nearbyPlayers do
        local clientId = nearbyPlayers[i].id
        local serverId = GetPlayerServerId(clientId)
        if serverId ~= 0 then
            nearbyServerIds[#nearbyServerIds + 1] = serverId
        end
    end

    local nearbyChars = lib.callback.await('crp-storage:getNearbyCharacters', false, nearbyServerIds)
    if not nearbyChars or #nearbyChars == 0 then
        return lib.notify({ description = 'No valid nearby characters.', type = 'error' })
    end

    local options = {}
    for _, charData in ipairs(nearbyChars) do
        options[#options+1] = {
            value = charData.pid,
            label = charData.name .. ' (' .. charData.pid .. ')'
        }
    end

    local dialog = lib.inputDialog('Share Storage Unit', {
        {
            type = 'select',
            label = 'Select Player',
            options = options,
            required = true,
        }
    })

    if not dialog then return end

    local targetServerId = dialog[1]
    TriggerServerEvent('crp-storage:server:grantStorageAccess', storageId, targetServerId)
end


local function openShareStorageMainMenu(storageId)
    lib.registerContext({
        id = 'cmstorage_share_menu',
        title = 'Share Storage',
        menu = 'cmstorage_main_menu',
        options = {
            {
                title = 'Remove Keys',
                description = 'Remove players who currently have access.',
                onSelect = function()
                    openExistingKeysMenu(storageId)
                end
            },
            {
                title = 'Share With Nearby Player',
                description = 'Share storage access with someone near you.',
                onSelect = function()
                    openNearbyShareMenu(storageId)
                end
            }
        }
    })

    lib.showContext('cmstorage_share_menu')
end


-----------------------
-- Main Menu Functions
-----------------------

local function openStorageMainMenu(allStorageData, currentStorage)
    local owned  = allStorageData.owned  or {}
    local shared = allStorageData.shared or {}

    local ownedHere = getOwnedStorageAtLocation(owned, currentStorage)

    local options = {}

    if ownedHere then
        options[#options+1] = {
            title = ownedHere.label,
            description = ('Slots: %d | Weight: %.1fkg'):format(
                ownedHere.slots,
                ownedHere.weight / 1000
            ),
            onSelect = function()
                if LocalPlayer.state.invBusy then
                    lib.notify({
                        title = 'Storage Unit',
                        description = 'You cannot access storage while your inventory is busy.',
                        type = 'error'
                    })
                    return
                end

                exports.ox_inventory:openInventory('stash', ownedHere.id)
            end
        }
    else
        options[#options+1] = {
            title = 'No storage at this location',
            description = 'You do not own a unit here yet. Purchase one below.',
            disabled = true
        }
    end

    if #owned > 0 then
        options[#options+1] = {
            title = 'Grant Access',
            description = 'Give keys to other players for your owned storage.',
            onSelect = function()
                openShareStorageMainMenu(ownedHere.id)
            end
        }
    end

    options[#options+1] = {
        title = ('Shared Storages (%d)'):format(#shared),
        description = 'Storages that other players have shared with you.',
        disabled = #shared == 0,
        onSelect = function()
            lib.registerContext({
                id = 'cmstorage_shared_menu',
                title = 'Shared Storages',
                menu = 'cmstorage_main_menu',
                options = buildSharedStorageOptions(shared)
            })

            lib.showContext('cmstorage_shared_menu')
        end
    }

    options[#options+1] = {
        title = 'Purchase New Storage',
        description = 'Buy a brand new storage unit at this location.',
        disabled = (ownedHere ~= nil) or (#owned >= Config.MaxStoragesPerPlayer),
        onSelect = function()
            openNewStorageMenu(currentStorage)
        end
    }

    lib.registerContext({
        id = 'cmstorage_main_menu',
        title = currentStorage.label .. ' Storage',
        options = options
    })

    lib.showContext('cmstorage_main_menu')
end


local function openStorageSystem(data)
    local storageData = lib.callback.await('crp-storage:server:getStorageData', false)

    local owned = storageData.owned or {}
    local shared = storageData.shared or {}

    if #owned == 0 and #shared == 0 then
        openNewStorageMenu(data.storage)
    else
        openStorageMainMenu(storageData, data.storage)
    end
end

---------------
-- Target Setup
---------------

CreateThread(function()
    for k, v in pairs(Config.Locations) do
        exports.ox_target:addBoxZone({
            coords = v.coords,
            size = v.size,
            rotation = v.rotation,
            debug = false,
            options = {
                {
                    name = 'cm_storagecontainer' .. k,
                    icon = 'fas fa-box-open',
                    label = 'Access ' .. v.label,
                    onSelect = function()
                        openStorageSystem({ storage = v })
                    end,
                }
            }
        })

        local blip = AddBlipForCoord(v.coords.x, v.coords.y, v.coords.z)
        SetBlipSprite(blip, 478)
        SetBlipScale(blip, 0.6)
        SetBlipColour(blip, 5)
        SetBlipAsShortRange(blip, true)
        BeginTextCommandSetBlipName('STRING')
        AddTextComponentSubstringPlayerName(v.label)
        EndTextCommandSetBlipName(blip)
    end
end)