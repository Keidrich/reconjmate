local locale = Locale.T -- Variable to abbreviate the locale function/translation
local entityReferences = {} --- Manages spawned entities (peds/props) for each recycler location

-- Check if ox_inventory is started
local oxInventoryStarted = GetResourceState('ox_inventory') == 'started'

-- Function to get item label, trying ox_inventory first, then falling back to Config.ItemsMetadata
local GetLabel = function(itemName)
    if oxInventoryStarted then
        local success, result = pcall(function()
            return exports.ox_inventory:Items(itemName)
        end)
        if success and result and result.label then
            return result.label
        end
    end
    
    local metadata = Config.ItemsMetadata[itemName]
    return (metadata and metadata.label) or itemName
end

--- @param locationId number  The unique identifier for this recycler location.
--- @param callback function  The function to call with the status results.
local GetRecyclingStatus = function(locationId, callback)
    lib.callback('sd-dumpsters:server:getRecyclingStatus', false, function(status)
        if callback then
            callback(status)
        end
    end, { locationId = locationId })
end

--- Opens the menu to insert items into the recycler.
--- @param locationId number
local InsertItemsMenu = function(locationId)
    lib.callback('sd-dumpsters:server:getTotalInsertedItems', false, function(totalInserted)
        local maxCapacity = Config.Recycling.RestrictAmount.Amount

        if totalInserted >= maxCapacity then
            local insertOptions = {}

            insertOptions[#insertOptions + 1] = {
                title       = locale("recycler.full_title"),
                description = locale("recycler.full_desc"),
                icon        = 'fa-solid fa-ban',
                disabled    = true
            }

            insertOptions[#insertOptions + 1] = {
                title       = locale("recycler.return_main"),
                description = locale("recycler.return_main_desc"),
                icon        = 'fa-solid fa-arrow-left',
                onSelect    = function()
                    OpenRecyclerMenu(locationId)
                end
            }

            lib.registerContext({
                id      = 'recycler_insert_menu',
                title   = locale("recycler.insert_menu"),
                options = insertOptions
            })

            lib.showContext('recycler_insert_menu')
        else
            lib.callback('sd-dumpsters:server:checkRecyclingItems', false, function(recyclingItems)
                local insertOptions = {}

                for _, itemData in pairs(recyclingItems) do
                    if itemData.count > 0 then
                        local itemLabel = GetLabel(itemData.name)
                        local itemMetadata = Config.ItemsMetadata[itemData.name] or { icon = 'fa-solid fa-arrow-up-right-from-square' }
                        local itemIcon = itemMetadata.icon

                        insertOptions[#insertOptions + 1] = {
                            title       = locale("recycler.insert_item", { item = itemLabel }),
                            description = locale("recycler.item_count", { count = itemData.count }),
                            icon        = itemIcon,
                            onSelect    = function()
                                lib.callback('sd-dumpsters:server:getTotalInsertedItems', false, function(currentTotal)
                                    local remainingCapacity = maxCapacity - currentTotal

                                    if remainingCapacity <= 0 then
                                        ShowNotification(locale("recycler.full"), 'error')
                                        return
                                    end

                                    local maxInsert = math.min(itemData.count, remainingCapacity)
                                    local input = lib.inputDialog(locale("recycler.insert_item", { item = itemLabel }), {
                                        {
                                            type    = 'slider',
                                            label   = locale("recycler.how_many"),
                                            min     = 1,
                                            max     = maxInsert,
                                            default = 1,
                                            step    = 1
                                        }
                                    })

                                    if input and input[1] then
                                        local quantity = tonumber(input[1])
                                        if quantity and quantity > 0 then
                                            lib.callback('sd-dumpsters:server:insertItem', false, function(success)
                                                if success then
                                                    ShowNotification(locale("recycler.insert_success", {
                                                        quantity = quantity,
                                                        item     = itemLabel
                                                    }), 'success')
                                                    TriggerEvent('sd-dumpsters:client:insertItems', locationId)
                                                else
                                                    ShowNotification(locale("recycler.insert_fail", { item = itemLabel }), 'error')
                                                end
                                            end, {
                                                name       = itemData.name,
                                                amount     = quantity,
                                                locationId = locationId
                                            })
                                        else
                                            ShowNotification(locale("recycler.invalid_quantity"), 'error')
                                        end
                                    end
                                end, { locationId = locationId })
                            end
                        }
                    end
                end

                if #insertOptions == 0 then
                    insertOptions[#insertOptions + 1] = {
                        title    = locale("recycler.no_items"),
                        icon     = 'fa-solid fa-ban',
                        disabled = true
                    }
                end

                insertOptions[#insertOptions + 1] = {
                    title       = locale("recycler.return_main"),
                    description = locale("recycler.return_main_desc"),
                    icon        = 'fa-solid fa-arrow-left',
                    onSelect    = function()
                        OpenRecyclerMenu(locationId)
                    end
                }

                lib.registerContext({
                    id      = 'recycler_insert_menu',
                    title   = locale("recycler.insert_menu"),
                    options = insertOptions
                })

                lib.showContext('recycler_insert_menu')
            end)
        end
    end, { locationId = locationId })
end

RegisterNetEvent('sd-dumpsters:client:insertItems', InsertItemsMenu)

--- Trigger the server to start recycling
--- @param locationId number
local StartRecyclingProcess = function(locationId)
    ShowNotification(locale("recycler.recycling_in_progress"), 'success')
    TriggerServerEvent('sd-dumpsters:server:startRecyclingProcess', { locationId = locationId })
end

--- Retrieves and displays a list of items that the player has inserted into the recycler.
--- @param locationId number 
--- @param inserted table
local ShowInsertedItemsMenu = function(locationId, inserted)
    local insertedOptions = {}

    if inserted and next(inserted) then
        for itemName, quantity in pairs(inserted) do
            local itemLabel = GetLabel(itemName)
            insertedOptions[#insertedOptions + 1] = {
                title = locale("recycler.inserted_item", { item = itemLabel, count = quantity }),
                description = locale("recycler.remove_prompt"),
                icon = 'fa-solid fa-box',
                onSelect = function()
                    local input = lib.inputDialog(locale("recycler.remove_item", { item = itemLabel }), {
                        {
                            type    = 'slider',
                            label   = locale("recycler.how_many"),
                            min     = 1,
                            max     = quantity,
                            default = 1,
                            step    = 1
                        }
                    })
                    if input and input[1] then
                        local removeQuantity = tonumber(input[1])
                        if removeQuantity and removeQuantity > 0 then
                            lib.callback('sd-dumpsters:server:removeInsertedItem', false, function(success)
                                if success then
                                    ShowNotification(locale("recycler.remove_success", { quantity = removeQuantity, item = itemLabel }), 'success')
                                    lib.callback('sd-dumpsters:server:getInsertedItems', false, function(newInserted)
                                        TriggerEvent('sd-dumpsters:client:showInsertedItems', locationId, newInserted)
                                    end, { locationId = locationId })
                                else
                                    ShowNotification(locale("recycler.remove_fail", { item = itemLabel }), 'error')
                                end
                            end, { name = itemName, amount = removeQuantity, locationId = locationId })
                        else
                            ShowNotification(locale("recycler.invalid_quantity"), 'error')
                        end
                    end
                end
            }
        end
    else
        insertedOptions[#insertedOptions + 1] = {
            title = locale("recycler.no_items_inserted"),
            icon = 'fa-solid fa-ban',
            disabled = true
        }
    end

    insertedOptions[#insertedOptions + 1] = {
        title = locale("recycler.return_confirm"),
        description = locale("recycler.return_confirm_desc"),
        icon = 'fa-solid fa-arrow-left',
        onSelect = function()
            lib.callback('sd-dumpsters:server:getInsertedItems', false, function(freshInserted)
                ConfirmStartProcess(locationId, freshInserted)
            end, { locationId = locationId })
        end
    }

    lib.registerContext({
        id = 'recycler_inserted_items',
        title = locale("recycler.inserted_items_title"),
        options = insertedOptions
    })
    lib.showContext('recycler_inserted_items')
end

RegisterNetEvent('sd-dumpsters:client:showInsertedItems', ShowInsertedItemsMenu)

--- Opens menu to confirm the start of the recycling process
--- @param locationId number
ConfirmStartProcess = function(locationId, inserted)
    local confirmOptions = {}
    local hasItems = inserted and next(inserted) ~= nil

    if hasItems then
        confirmOptions[#confirmOptions + 1] = {
            title = locale("recycler.start_recycling2"),
            description = locale("recycler.start_recycling_desc2"),
            icon = 'fa-solid fa-play',
            onSelect = function()
                StartRecyclingProcess(locationId)
            end
        }
    else
        confirmOptions[#confirmOptions + 1] = {
            title = locale("recycler.no_items_to_recycle"),
            description = locale("recycler.no_items_to_recycle_desc"),
            icon = 'fa-solid fa-ban',
            disabled = true
        }
    end

    confirmOptions[#confirmOptions + 1] = {
        title = locale("recycler.view_inserted"),
        description = locale("recycler.view_inserted_desc"),
        icon = 'fa-solid fa-list',
        onSelect = function()
            lib.callback('sd-dumpsters:server:getInsertedItems', false, function(freshInserted)
                ShowInsertedItemsMenu(locationId, freshInserted)
            end, { locationId = locationId })
        end
    }

    confirmOptions[#confirmOptions + 1] = {
        title = locale("recycler.return_main"),
        description = locale("recycler.return_main_desc"),
        icon = 'fa-solid fa-arrow-left',
        onSelect = function()
            OpenRecyclerMenu(locationId)
        end
    }

    lib.registerContext({
        id = 'recycler_confirm_menu',
        title = locale("recycler.confirm_recycling"),
        options = confirmOptions
    })

    lib.showContext('recycler_confirm_menu')
end

local OpenRecycledItemsMenu = function(locationId)
    lib.callback('sd-dumpsters:server:getRecycledItems', false, function(result)
        if result and result.success and result.loot then
            local loot = result.loot
            local menuOptions = {}

            for itemName, quantity in pairs(loot) do
                local displayName = GetLabel(itemName)
                local metadata = Config.ItemsMetadata[itemName] or { icon = 'fa-solid fa-box' }
                local displayIcon = metadata.icon
                local title = locale("recycler.collect_item", { item = displayName, count = quantity })
                local description = locale("recycler.collect_item_desc", { item = displayName })

                menuOptions[#menuOptions + 1] = {
                    title = title,
                    description = description,
                    icon = displayIcon,
                    onSelect = function()
                        local subOptions = {}
                        subOptions[#subOptions + 1] = {
                            title = locale("recycler.collect_individual", { item = displayName }),
                            description = locale("recycler.collect_individual_desc", { item = displayName }),
                            icon = 'fa-solid fa-hand-holding',
                            onSelect = function()
                                local input = lib.inputDialog(locale("recycler.collect_amount", { item = displayName }), {
                                    {
                                        type    = 'slider',
                                        label   = locale("recycler.select_quantity"),
                                        min     = 1,
                                        max     = quantity,
                                        default = 1,
                                        step    = 1
                                    }
                                })
                                if input and input[1] then
                                    local collectAmount = tonumber(input[1])
                                    lib.callback('sd-dumpsters:server:collectRecycledItem', false, function(success)
                                        if success then
                                            ShowNotification(locale("recycler.item_collected", { amount = collectAmount, item = displayName }), 'success')
                                            TriggerEvent('sd-dumpsters:client:openRecycledItems', locationId)
                                        end
                                    end, { locationId = locationId, item = itemName, amount = collectAmount })
                                end
                            end
                        }
                        subOptions[#subOptions + 1] = {
                            title = locale("recycler.discard_individual", { item = displayName }),
                            description = locale("recycler.discard_individual_desc", { item = displayName }),
                            icon = 'fa-solid fa-trash',
                            onSelect = function()
                                local input = lib.inputDialog(locale("recycler.discard_amount", { item = displayName }), {
                                    {
                                        type    = 'slider',
                                        label   = locale("recycler.select_quantity"),
                                        min     = 1,
                                        max     = quantity,
                                        default = 1,
                                        step    = 1
                                    }
                                })
                                if input and input[1] then
                                    local discardAmount = tonumber(input[1])
                                    lib.callback('sd-dumpsters:server:discardRecycledItem', false, function(success)
                                        if success then
                                            ShowNotification(locale("recycler.item_discarded", { amount = discardAmount, item = displayName }), 'success')
                                            TriggerEvent('sd-dumpsters:client:openRecycledItems', locationId)
                                        else
                                            ShowNotification(locale("recycler.item_discard_failed", { item = displayName }), 'error')
                                        end
                                    end, { locationId = locationId, item = itemName, amount = discardAmount })
                                end
                            end
                        }
                        subOptions[#subOptions + 1] = {
                            title = locale("recycler.return_overview"),
                            icon = 'fa-solid fa-arrow-left',
                            onSelect = function()
                                TriggerEvent('sd-dumpsters:client:openRecycledItems', locationId)
                            end
                        }
                        lib.registerContext({
                            id = 'recycled_item_submenu_' .. itemName,
                            title = displayName,
                            options = subOptions
                        })
                        lib.showContext('recycled_item_submenu_' .. itemName)
                    end
                }
            end

            menuOptions[#menuOptions + 1] = {
                title = locale("recycler.collect_all"),
                description = locale("recycler.collect_all_desc"),
                icon = 'fa-solid fa-box',
                onSelect = function()
                    lib.callback('sd-dumpsters:server:collectRecycledItemsAll', false, function(success)
                        if success then
                            ShowNotification(locale("recycler.all_collected"), 'success')
                            OpenRecyclerMenu(locationId)
                        else
                            ShowNotification(locale("recycler.all_collect_failed"), 'error')
                        end
                    end, { locationId = locationId })
                end
            }
            menuOptions[#menuOptions + 1] = {
                title = locale("recycler.discard_all"),
                description = locale("recycler.discard_all_desc"),
                icon = 'fa-solid fa-trash',
                onSelect = function()
                    lib.callback('sd-dumpsters:server:discardRecycledItemsAll', false, function(success)
                        if success then
                            ShowNotification(locale("recycler.all_discarded"), 'success')
                            OpenRecyclerMenu(locationId)
                        else
                            ShowNotification(locale("recycler.all_discard_failed"), 'error')
                        end
                    end, { locationId = locationId })
                end
            }

            lib.registerContext({
                id = 'recycled_items_menu',
                title = locale("recycler.recycled_items_menu_title"),
                options = menuOptions
            })
            lib.showContext('recycled_items_menu')
        else
            ShowNotification(locale("recycler.no_items_to_collect"), 'error')
            OpenRecyclerMenu(locationId)
        end
    end, { locationId = locationId })
end

RegisterNetEvent('sd-dumpsters:client:openRecycledItems', OpenRecycledItemsMenu)

--- Opens menu to confirm the start of the recycling process
--- @param locationId number identifier for the location
OpenRecyclerMenu = function(locationId)
    GetRecyclingStatus(locationId, function(status)
        local menuOptions = {}
        local progressPercent = status.isActive and math.max(0, 100 - ((status.timeLeft / status.totalTime) * 100)) or nil
        local isDisabled = status.isActive or status.isReady
        local statusTitle, statusDescription
        if status.isActive then
            statusTitle = locale("recycler.recycling_active")
            statusDescription = locale("recycler.recycling_time", { time = status.timeLeft })
        elseif status.isReady then
            statusTitle = locale("recycler.recycling_ready")
            statusDescription = locale("recycler.recycling_ready_desc")
        else
            statusTitle = locale("recycler.no_active_recycling")
            statusDescription = locale("recycler.no_active_desc")
        end
        menuOptions[#menuOptions + 1] = {
            title = statusTitle,
            description = statusDescription,
            icon = 'fa-solid fa-recycle',
            disabled = not status.isActive,
            readOnly = not status.isActive,
            progress = progressPercent,
            colorScheme = "blue"
        }
        if status.isReady then
            menuOptions[#menuOptions + 1] = {
                title = locale("recycler.collect_items"),
                description = locale("recycler.collect_items_desc"),
                icon = 'fa-solid fa-box',
                onSelect = function() OpenRecycledItemsMenu(locationId) end
            }
        end
        local insertDescription = nil
        if status.isActive then
            insertDescription = locale("recycler.insert_items_disabled_desc")
        elseif status.isReady then
            insertDescription = locale("recycler.recycling_ready_disabled_desc")
        else
            insertDescription = locale("recycler.insert_items_desc")
        end
        menuOptions[#menuOptions + 1] = {
            title = locale("recycler.insert_items"),
            description = insertDescription,
            icon = 'fa-solid fa-boxes-packing',
            onSelect = function() InsertItemsMenu(locationId) end,
            disabled = isDisabled
        }
        lib.callback('sd-dumpsters:server:getInsertedItems', false, function(inserted)
            local hasMaterials = false
            for _, count in pairs(inserted) do
                if count > 0 then
                    hasMaterials = true
                    break
                end
            end
            local startRecyclingDescription, startRecyclingOption
            if not hasMaterials then
                startRecyclingOption = {
                    title = locale("recycler.no_items_to_recycle"),
                    description = locale("recycler.no_items_to_recycle_desc"),
                    icon = 'fa-solid fa-ban',
                    disabled = true
                }
            else
                if status.isActive then
                    startRecyclingDescription = locale("recycler.start_recycling_active_desc")
                elseif status.isReady then
                    startRecyclingDescription = locale("recycler.start_recycling_ready_desc")
                else
                    startRecyclingDescription = locale("recycler.start_recycling_desc")
                end
                startRecyclingOption = {
                    title = locale("recycler.start_recycling"),
                    description = startRecyclingDescription,
                    icon = 'fa-solid fa-play',
                    onSelect = function() ConfirmStartProcess(locationId, inserted) end,
                    disabled = isDisabled
                }
            end
            menuOptions[#menuOptions + 1] = startRecyclingOption
            if status.isActive then
                menuOptions[#menuOptions + 1] = {
                    title = locale("recycler.refresh_button"),
                    description = locale("recycler.refresh_button_desc"),
                    icon = 'fa-solid fa-sync',
                    onSelect = function() TriggerEvent('sd-dumpsters:client:openRecyclerMenu', locationId) end
                }
            end
            lib.registerContext({
                id = 'recycler_main_menu',
                title = locale("recycler.title"),
                options = menuOptions
            })
            lib.showContext('recycler_main_menu')
        end, { locationId = locationId })
    end)
end

RegisterNetEvent('sd-dumpsters:client:openRecyclerMenu', OpenRecyclerMenu)

--- Spawns the recycler ped for the specified locationId
--- @param locationId number identifier for the location
SpawnRecyclerPed = function(locationId)
    local loc = Config.Recycling.Locations[locationId]
    lib.requestModel(loc.Interaction.pedModel)
    local ped = CreatePed(4, loc.Interaction.pedModel, loc.coords.x, loc.coords.y, loc.coords.z - 1.0, loc.heading, false, false)
    SetEntityVisible(ped, true)
    SetEntityInvincible(ped, true)
    FreezeEntityPosition(ped, true)
    SetBlockingOfNonTemporaryEvents(ped, true)

    entityReferences[locationId].pedHandle = ped

    Interaction.AddTargetEntity('target', ped, {
        distance = loc.Interaction.distance,
        options = {
            {
                action = function(entity)
                OpenRecyclerMenu(locationId)
            end,
            icon = 'fa-solid fa-recycle',
            label = locale('recycler.title')
            }
        }
    })
end

-- Spawns the recycler prop for the specified locationId
-- @param locationId number identifier for the location
SpawnRecyclerProp = function(locationId)
    local loc = Config.Recycling.Locations[locationId]
    lib.callback('sd-dumpsters:server:getRecyclingStatus', false, function(status)
        local isActive = status.isActive
        local model

        if loc.Interaction.enableProp then
            if isActive then
                model = loc.Interaction.activePropModel or Config.Recycling.ActivePropModel or loc.Interaction.propModel
            else
                model = loc.Interaction.propModel
            end
        else
            model = loc.Interaction.propModel
        end

        lib.requestModel(model)
        local prop = CreateObject(model, loc.coords.x, loc.coords.y, loc.coords.z - 1.0, false, false, true)
        SetEntityRotation(prop, 0.0, 0.0, loc.heading, 2, true)
        SetEntityInvincible(prop, true)
        SetEntityAsMissionEntity(prop, true, true)
        FreezeEntityPosition(prop, true)

        entityReferences[locationId].propHandle = prop

        Interaction.AddTargetEntity('target', prop, {
            distance = loc.Interaction.distance,
            options = {
                {
                    action = function(entity)
                        OpenRecyclerMenu(locationId)
                    end,
                    icon = 'fa-solid fa-recycle',
                    label = locale('recycler.title')
                }
            }
        })
    end, { locationId = locationId })
end

RegisterNetEvent('sd-dumpsters:client:updateRecyclerProp', function(locationId)
    local loc = Config.Recycling.Locations[locationId]
    if not loc.Interaction.enableProp then 
        return 
    end
    if entityReferences[locationId] and entityReferences[locationId].propHandle then
        DeleteEntity(entityReferences[locationId].propHandle)
        entityReferences[locationId].propHandle = nil
    end
    SpawnRecyclerProp(locationId)
end)

--- Sets up a BoxZone if enabled for the specified locationId
--- @param locationId number identifier for the location
SetupBoxZone = function(locationId)
    local loc = Config.Recycling.Locations[locationId]
    Interaction.AddBoxZone('target', "RecyclerZone_" .. locationId, vector3(loc.coords.x, loc.coords.y, loc.coords.z), 1.5, 1.5, {
        heading = loc.heading,
        distance = loc.Interaction.distance,
        options = {
            {
                action = function()
                OpenRecyclerMenu(locationId)
            end,
            icon = 'fa-solid fa-recycle',
            label = locale('recycler.start_recycling')
            }
        }
    })
end

--- Main thread that spawns/despawns recycler entities based on player proximity
CreateThread(function()
    if not Config.Recycling.Enable then return end

    for i, loc in ipairs(Config.Recycling.Locations) do
        if loc.blipEnable then
            local blip = AddBlipForCoord(loc.coords.x, loc.coords.y, loc.coords.z)
            SetBlipSprite(blip, Config.Recycling.Blip.sprite)
            SetBlipDisplay(blip, Config.Recycling.Blip.display)
            SetBlipScale(blip, Config.Recycling.Blip.scale)
            SetBlipColour(blip, Config.Recycling.Blip.color)
            SetBlipAsShortRange(blip, true)
            BeginTextCommandSetBlipName("STRING")
            AddTextComponentString(Config.Recycling.Blip.name)
            EndTextCommandSetBlipName(blip)
        end
    end

    for i = 1, #Config.Recycling.Locations do
        entityReferences[i] = { spawned = false, pedHandle = nil, propHandle = nil }
        local loc = Config.Recycling.Locations[i]
        if loc.Interaction.enableBoxZone then
            SetupBoxZone(i)
        end
    end

    local spawnRadius = 100.0
    local despawnRadius = 100.0

    while true do
        Wait(2000)

        local playerCoords = GetEntityCoords(PlayerPedId())

        for i = 1, #Config.Recycling.Locations do
            local loc = Config.Recycling.Locations[i]
            local dist = #(playerCoords - loc.coords)

            if dist < spawnRadius and not entityReferences[i].spawned then
                entityReferences[i].spawned = true
                if loc.Interaction.enablePed then
                    SpawnRecyclerPed(i)
                end
                if loc.Interaction.enableProp then
                    SpawnRecyclerProp(i)
                end
            elseif dist > despawnRadius and entityReferences[i].spawned then
                entityReferences[i].spawned = false
                if entityReferences[i].pedHandle then
                    DeleteEntity(entityReferences[i].pedHandle)
                    entityReferences[i].pedHandle = nil
                end
                if entityReferences[i].propHandle then
                    DeleteEntity(entityReferences[i].propHandle)
                    entityReferences[i].propHandle = nil
                end
            end
        end
    end
end)

--- Handles resource stop by deleting any spawned ped or prop entities
AddEventHandler('onResourceStop', function(resource)
    if resource ~= GetCurrentResourceName() then return end
    for i = 1, #entityReferences do
        if entityReferences[i].pedHandle then
            DeleteEntity(entityReferences[i].pedHandle)
            entityReferences[i].pedHandle = nil
        end
        if entityReferences[i].propHandle then
            DeleteEntity(entityReferences[i].propHandle)
            entityReferences[i].propHandle = nil
        end
    end
end)