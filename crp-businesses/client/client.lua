local timeReduction = {
    [1] = 0.0,   -- Level 1: No reduction
    [2] = 0.15,  -- Level 2: 15% reduction
    [3] = 0.25,  -- Level 3: 25% reduction
    [4] = 0.35,  -- Level 4: 35% reduction
    [5] = 0.50   -- Level 5: 50% reduction
}

local PlayerJob = nil

AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    PlayerJob = QBX.PlayerData.job.name
end)

RegisterNetEvent('QBCore:Client:OnJobUpdate', function(job)
    PlayerJob = job.name
end)

CreateThread(function()
    for business, config in pairs(Config.Businesses) do
        if config.CraftingStations then
            for stationKey, station in pairs(config.CraftingStations) do
                exports.ox_target:addBoxZone({
                    coords = station.coords,
                    size = station.size,
                    rotation = station.rotation,
                    debug = false,
                    options = {
                        {
                            label = station.label,
                            icon = 'fa-solid fa-utensils',
                            onSelect = function()
                                OpenRestaurantCraftingMenu(business, stationKey, station)
                            end,
                            canInteract = function()
                                return QBX.PlayerData.job.onduty and QBX.PlayerData.job.name == config.JobName
                            end
                        }
                    }
                })
            end
        end

        if config.Duty then
            if config.DutyTarget then
                exports.ox_target:addBoxZone({
                    coords = config.DutyTarget.coords,
                    size = config.DutyTarget.size,
                    rotation = config.DutyTarget.rotation,
                    debug = false,
                    options = {
                        {
                            label = 'Toggle Duty',
                            icon = 'fa-solid fa-clock',
                            onSelect = function()
                                TriggerServerEvent(business .. ":toggleDuty")
                            end,
                            canInteract = function()
                                return QBX.PlayerData.job.name == config.JobName
                            end
                        }
                    }
                })
            end
        end

        if config.Registers then
            for _, register in pairs(config.Registers) do
                exports.ox_target:addBoxZone({
                    coords = register.coords,
                    size = register.size,
                    rotation = register.rotation,
                    debug = false,
                    options = {
                        {
                            name = 'pos_' .. business,
                            label = 'Open POS System',
                            icon = 'fa-solid fa-cash-register',
                            canInteract = function()
                                return QBX.PlayerData.job.onduty and QBX.PlayerData.job.name == config.JobName
                            end,
                            event = 'crp-businesses:openPOS',
                            args = {
                                job = business,
                                posType = 'employee',
                                jobLabel = config.JobLabel or business,
                            },
                        },
                        {
                            name = 'checkout_' .. business,
                            label = 'Open Checkout',
                            icon = 'fa-solid fa-cash-register',
                            event = 'crp-businesses:openPOS',
                            args = {
                                job = business,
                                posType = 'customer',
                                jobLabel = config.JobLabel or business,
                            },
                        },
                    }
                })
            end
        end

        if config.Stashes then
            for _, stash in pairs(config.Stashes) do
                exports.ox_target:addBoxZone({
                    coords = stash.coords,
                    size = stash.size,
                    rotation = stash.rotation or 45,
                    debug = false,
                    options = {
                        {
                            label = stash.label,
                            icon = stash.icon or 'fa-solid fa-box',
                            onSelect = function()
                                exports.ox_inventory:openInventory('stash', stash.id)
                            end,
                            canInteract = function()
                                return QBX.PlayerData.job.onduty and QBX.PlayerData.job.name == config.JobName
                            end
                        }
                    }
                })
            end
        end

        if config.Trays then
            for _, tray in pairs(config.Trays or {}) do
                exports.ox_target:addBoxZone({
                    coords = tray.coords,
                    size = tray.size or vec3(1, 1, 1),
                    rotation = tray.rotation or 45,
                    debug = false,
                    options = {
                        {
                            label = tray.label,
                            icon = tray.icon or 'fa-solid fa-box',
                            onSelect = function()
                                exports.ox_inventory:openInventory('stash', tray.id)
                            end,
                            canInteract = function()
                                return true
                            end
                        }
                    }
                })
            end
        end

        if config.Blip then
            local blip = AddBlipForCoord(config.Blip.coords.x, config.Blip.coords.y, config.Blip.coords.z)
            SetBlipSprite(blip, config.Blip.sprite or 93)
            SetBlipDisplay(blip, 4)
            SetBlipScale(blip, config.Blip.scale or 0.8)
            SetBlipColour(blip, config.Blip.color or 46)
            SetBlipAsShortRange(blip, true)
            BeginTextCommandSetBlipName("STRING")
            AddTextComponentString(config.Blip.label or business)
            EndTextCommandSetBlipName(blip)
        end
    end
end)

local function startCrafting(business, stationKey, item, data, amount, itemLabel)
    amount = amount or 1
    local scaledIngredients = {}
    local totalTime = (data.time or 3000) * amount

    local chefLevel = exports['crp-reputationV2']:GetReputationLevel('civ', 'chef') or 0
    local reduction = timeReduction[chefLevel] or 0.0
    totalTime = math.floor(totalTime * (1 - reduction))

    for ingredient, count in pairs(data.ingredients or {}) do
        scaledIngredients[ingredient] = count * amount
    end

    local canCraft = lib.callback.await(business .. ':canCraft', false, stationKey, scaledIngredients)
    if not canCraft then
        lib.notify({
            title = business,
            description = 'You don’t have the required ingredients!',
            type = 'error'
        })
        return
    end

    local progressData = {
        duration = totalTime,
        label = ('Making %sx %s'):format(amount, itemLabel),
        useWhileDead = false,
        canCancel = false,
        disable = { move = true, car = true, combat = true },
        anim = data.anim or {}, 
        -- prop = data.prop and {
        --     model = data.prop.model,
        --     bone = data.prop.bone or 60309,
        --     pos = data.prop.pos or vec3(0.03, 0.03, 0.02),
        --     rot = data.prop.rot or vec3(0.0, 0.0, -1.5)
        -- } or nil
    }


    TaskStartScenarioInPlace(cache.ped, 'PROP_HUMAN_BUM_BIN', 0, true)
    local propEntity
    if progressData.prop then
        progressData.prop.onSpawn = function(obj)
            propEntity = obj
        end
    end

    local completed = lib.progressBar(progressData)

    ClearPedTasks(cache.ped)

    if DoesEntityExist(propEntity) then
        DeleteEntity(propEntity)
    end

    if completed then
        TriggerServerEvent(business .. ':craftItem', stationKey, item, amount)
    else
        lib.notify({ title = business, description = 'Cancelled', type = 'error' })
    end
end


function OpenRestaurantCraftingMenu(business, stationKey, stationData)
    local recipes = stationData.recipes
    local itemLabels = {}

    for item, data in pairs(recipes) do
        table.insert(itemLabels, item)

        for ingredient, _ in pairs(data.ingredients) do
            table.insert(itemLabels, ingredient)
        end
    end

    local recipeItems = lib.callback.await('crp-restaurants:server:getItemLabels', false, itemLabels)
    if not recipeItems then
        print('Error fetching item labels for crafting menu.')
        return
    end

    local ingCounts = lib.callback.await(business .. ':getIngredientCounts', false, stationKey)
    local options = {}

    for item, data in pairs(recipes) do
        local hasAll = true
        local ingredientsText = {}

        for ingredient, amount in pairs(data.ingredients or {}) do
            local count = ingCounts[ingredient] or 0
            local icon = count >= amount and "✅" or "❌"
            hasAll = hasAll and (count >= amount)

            local label = recipeItems[ingredient]
            table.insert(ingredientsText, ("%s %s x%s"):format(icon, label, amount))
        end

        local itemLabel = recipeItems[item]

        table.insert(options, {
            title = itemLabel,
            description = table.concat(ingredientsText, "\n"),
            icon = data.icon or stationData.icon or 'fa-bowl-food',
            iconColor = hasAll and nil or 'gray',
            disabled = not hasAll,
            onSelect = hasAll and function()
                local input = lib.inputDialog('Quantity', {
                    {
                        type = 'number',
                        label = 'How many?',
                        description = 'Choose how many to make (Max. 10)',
                        icon = 'hashtag',
                        required = true,
                        min = 1,
                        max = 10,
                        default = 1
                    }
                })

                if not input then return end

                local amount = tonumber(input[1])
                if amount and amount > 0 then
                    startCrafting(business, stationKey, item, data, amount, itemLabel)
                else
                    lib.notify({
                        title = business,
                        description = 'Invalid amount entered.',
                        type = 'error'
                    })
                end
            end
        })
    end

    lib.registerContext({
        id = business .. '_crafting_' .. stationKey,
        title = stationData.label or 'Crafting',
        options = options
    })

    lib.showContext(business .. '_crafting_' .. stationKey)
end

AddEventHandler('onResourceStart', function(res)
    if res == GetCurrentResourceName() then
        PlayerJob = QBX.PlayerData.job.name
    end
end)
