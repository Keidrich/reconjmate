lib.locale()

local Config = require 'shared.Config'
local utils = require 'client.utils'
local progressBar = Config.circleProgress and lib.progressCircle or lib.progressBar

local cachedWeed = {}
local cachedStrains = {}

local plyState = LocalPlayer.state

local placingWeed = false
local GetGameTimer = GetGameTimer
local GetEntityCoords = GetEntityCoords

local itemToStrain = {
    ['og_kush_seed'] = 'OG_Kush',
    ['gelato_seed'] = 'Gelato',
    ['blue_dream_seed'] = 'Blue_Dream',
    ['northern_lights_seed'] = 'Northern_Lights',
    ['grandaddy_purple_seed'] = 'Grandaddy_Purple',
    ['pineapple_express_seed'] = 'Pineapple_Express',
}

local function placeWeed(data, slot)
    if cache.vehicle then return end
    if placingWeed then return end

    placingWeed = true
    plyState:set('invBusy', true, false)

    local strain = itemToStrain[slot.name]
    local coords, heading = utils.placeObject(strain)

    if coords then
        local timeout = GetGameTimer() + 10000
        local dist = #(coords - GetEntityCoords(cache.ped))

        if dist > 1.8 then

            TaskGoStraightToCoord(cache.ped, coords.x, coords.y, coords.z, 1.0, -1, 0.0, 0.0)
            while #(coords - GetEntityCoords(cache.ped)) > 1.8 do
                Wait(100)

                if GetGameTimer() > timeout then
                    break
                end
            end
        end

        if GetGameTimer() < timeout and progressBar({
                duration = 6000,
                label = locale('planting_weed'),
                useWhileDead = false,
                canCancel = true,
                position = 'bottom',
                disable = {
                    car = true,
                    move = true,
                    combat = true
                },
                anim = {
                    scenario = 'WORLD_HUMAN_GARDENER_PLANT',
                }
            })
        then
            if Config.clearPlantingAnim then
                ClearPedTasksImmediately(cache.ped)
            end
            TriggerServerEvent('Renewed-Weed:server:placeWeed', coords, heading or 0, plyState.instance, slot.name, strain)
        end
    end

    placingWeed = false
    plyState:set('invBusy', false, false)
end exports('placeWeed', placeWeed)


local function getTargetData(data, offset)
    local changed, returnData = utils.getInteract(data)
    if changed then
        if offset then
            returnData.interact.offset = offset
        end

        returnData.interact.ignoreLos = true

        returnData.interact.distance = 4
        returnData.interact.interactDst = 1.3
    end

    return returnData
end



RegisterNetEvent('Renewed-Weed:client:placeWeed', function(id, plant, instance)
    local coords = vec3(plant.coords.x, plant.coords.y, plant.coords.z)
    cachedWeed[id] = coords

    local targetId = ('Renewed-Weed-%s'):format(id)
    local strain = plant.strain

    utils.createWeed(getTargetData({
        object = Config.strainProps[strain][1],
        coords = coords,
        heading = plant.coords.w,
        canClimb = Config.canClimb,
        freeze = true,
        dist = Config.Distance,
        id = targetId,
        instance = instance,
        target = {{
            event = 'Renewed-Weed:client:inspectPlant',
            icon = 'fa-solid fa-magnifying-glass',
            label = locale('inspect_plant'),
            name = targetId,
            id = id,
            distance = 1.2
        }}
    }, vec3(0.0, 0.0, 0.8)))
end)


-- View Plants here --
local function viewPlant(id, plant)
    if not id or not plant then return end
    local metadata = {
        {
            label = locale('strain'),
            value = plant.strain:gsub('_', ' ') or locale('unknown')
        },
        {
            label = 'Fertilizer',
            value = ('%s%%'):format(plant.fertilizer or 0)
        },
    }

    if Config.showHealth then
        metadata[#metadata+1] = {
            label = locale('health'),
            value = plant.health,
        }
    end

    local options = {
        {
            title = locale('info'),
            icon = 'fa-solid fa-circle-info',
            arrow = true,
            metadata = metadata
        },
        {
            title = locale('growth'),
            description = locale('plant_growth'):format(plant.growth..'%'),
            icon = 'fa-solid fa-arrow-up-right-dots',
            progress = plant.growth,
            colorScheme = 'cyan',
        },
        {
            title = locale('water'),
            description = locale('plant_water'):format(plant.water..'%'),
            icon = 'fa-solid fa-droplet',
            progress = plant.water,
            id = id,
            colorScheme = 'blue',
            disabled = plant.growth == 100 and true or plant.water == 100 and true or exports.ox_inventory:GetItemCount(Config.Items.wateringcan) == 0 and true or false,
            onSelect = function()
                TaskTurnPedToFaceCoord(cache.ped, plant.coords.x, plant.coords.y, plant.coords.z, 1000)
                Wait(800)
                TriggerServerEvent('Renewed-Weed:server:waterPlant', id)
            end
        },
        {
            title = locale('fertilizer'),
            description = locale('plant_fertilizer'):format(plant.fertilizer..'%'),
            progress = plant.fertilizer,
            colorScheme = 'green',
            disabled = plant.growth == 100 and true or plant.fertilizer == 100 and true or exports.ox_inventory:GetItemCount(Config.Items.fertilizer) == 0 and true or false,
            event = 'Renewed-Weed:client:fertilizerMenu',
            args = id,
            id = id,
            icon = 'fa-solid fa-seedling'
        },
    }

    if plant.growth == 100 then
        options[#options+1] = {
            title = locale('harvest_plant'),
            icon = 'fa-solid fa-person-digging',
            onSelect = function()
                TaskTurnPedToFaceCoord(cache.ped, plant.coords.x, plant.coords.y, plant.coords.z, 1000)
                Wait(800)
                TriggerServerEvent('Renewed-Weed:server:harvestPlant', id)
            end,
        }
    else
        options[#options+1] = {
            title = locale('destroy_plant'),
            icon = 'fa-solid fa-person-digging',
            onSelect = function()
                TaskTurnPedToFaceCoord(cache.ped, plant.coords.x, plant.coords.y, plant.coords.z, 1000)
                Wait(800)
                TriggerServerEvent('Renewed-Weed:server:destroyPlant', id)
            end,
        }
    end

    lib.registerContext({
        id = 'Renewed-Weed:plantMenu',
        title = locale('weed_plant'),
        options = options
    })


    lib.showContext('Renewed-Weed:plantMenu')
end

local function getFertilizerValues()
    local input = lib.inputDialog('Fertilize Plant', {
        {
            label = 'Nitrogen',
            type = 'slider',
            min = 1,
            max = 100,
            step = 1,
            default = 1,
            required = true,
        },
        {
            label = 'Phosphorus',
            type = 'slider',
            min = 1,
            max = 100,
            step = 1,
            default = 1,
            required = true,
        },
        {
            label = 'Potassium',
            type = 'slider',
            min = 1,
            max = 100,
            step = 1,
            default = 1,
            required = true,
        },
    })

    if not input then return end

    return {
        nitrogen = tonumber(input[1]) or 0,
        phosphorus = tonumber(input[2]) or 0,
        potassium = tonumber(input[3]) or 0,
    }
end

AddEventHandler('Renewed-Weed:client:fertilizerMenu', function(id)
    local plant = id and cachedWeed[id]

    if not plant then return end

    local fertilizer = getFertilizerValues()

    if fertilizer then
        TriggerServerEvent('Renewed-Weed:server:fertilizePlant', id, fertilizer)
    end
end)

RegisterNetEvent('Renewed-Weed:client:inspectPlant', function(payload)
    if not payload or not payload.id then return end

    local plant = lib.callback.await('Renewed-Weed:server:getPlant', false, payload.id)

    if not plant then return end

    viewPlant(payload.id, plant)
end)

RegisterNetEvent('Renewed-Weed:client:viewPlant', function(id, plant)
    viewPlant(id, plant)
end)




-- ANIMATIONS --
local IsEntityPlayingAnim = IsEntityPlayingAnim
local Wait = Wait
lib.callback.register('Renewed-Weed:client:waterPlant', function()
    return progressBar({
		label = locale('water_plant'),
        position = 'bottom',
		duration = 6000,
		canCancel = true,
		disable = {
			move = true,
			combat = true,
		},
		anim = {
			dict = 'missfbi3_waterboard',
			clip = 'waterboard_loop_player',
		}
	})
end)

lib.callback.register('Renewed-Weed:client:harvestPlant', function()
    if lib.progressBar({
        duration = 6000,
        label = locale('harvesting_plant'),
        useWhileDead = false,
        canCancel = true,
        disable = {
            car = true,
            move = true,
            combat = true,
            mouse = false,
        },
        anim = {
            dict = 'bzzz_cutting_sickle',
            clip = 'bzzz_cutting_sickle',
        },
        prop = {
            model = 'bzzz_prop_sickle_a',
            bone = 57005,
            pos = {
                x = 0.1,
                y = 0.03,
                z = -0.01
            },
            rot = {
                x = -123.0,
                y = -52.0,
                z = -36.0
            }
        },
    }) then
        return true
    end
end)

lib.callback.register('Renewed-Weed:client:destroyPlant', function()
    if Config.clearPlantingAnim then
        SetTimeout(100, function()
            while lib.progressActive() do Wait(25) end
            ClearPedTasksImmediately(cache.ped)
        end)
    end

    return progressBar({
        duration = 6000,
        label = locale('destroying_plant'),
        useWhileDead = false,
        canCancel = true,
        position = 'bottom',
        disable = {
            car = true,
            move = true,
            combat = true
        },
        anim = {
            scenario = 'WORLD_HUMAN_GARDENER_PLANT',
        }
    })
end)

lib.callback.register('Renewed-Weed:client:feedPlant', function()
    return progressBar({
		label = locale('fertilizing_plant'),
        position = 'bottom',
		duration = 6000,
		canCancel = true,
		disable = {
			move = true,
			combat = true,
		},
		anim = {
			dict = 'weapon@w_sp_jerrycan',
			clip = 'fire',
		}
	})
end)

lib.callback.register('Renewed-Weed:client:craftBrick', function()
    return progressBar({
        label = locale('making_brick'),
        position = 'bottom',
        duration = 4500,
        canCancel = true,
        disable = {
            combat = true,
        },
        anim = {
			dict = 'mp_arresting',
			clip = 'a_uncuff',
		}
    })
end)

lib.callback.register('Renewed-Weed:client:insertSeed', function()

    SetTimeout(100, function()
        while lib.progressActive() do Wait(25) end
        ClearPedTasksImmediately(cache.ped)
    end)

    return progressBar({
		label = locale('inserting_seed'),
        position = 'bottom',
		duration = 6000,
		canCancel = true,
		disable = {
			move = true,
			combat = true,
		},
        anim = {
            scenario = 'WORLD_HUMAN_GARDENER_PLANT',
        }
	})
end)

RegisterNetEvent('Renewed-Weed:client:craftBag', function(driedSlot, bagSlot, amount)
    lib.requestAnimDict('mp_arresting')
    SetTimeout(100, function()
        while lib.progressActive() do
            if not IsEntityPlayingAnim(cache.ped, 'mp_arresting', 'a_uncuff', 3) then
                TaskPlayAnim(cache.ped, 'mp_arresting', 'a_uncuff', 1.0, 1.0, -1, 48, -1, 0, 0, 0)
            end
            Wait(0)
        end

        ClearPedTasks(cache.ped)
    end)

    local time = amount * 2000

    if progressBar({
        label = locale('inserting_weed'),
        position = 'bottom',
        duration = time > 20000 and 20000 or time,
        canCancel = true,
        disable = {
            combat = true,
        },
    }) then
        TriggerServerEvent('Renewed-Weed:server:craftBag', driedSlot, bagSlot, amount)
    end
end)

RegisterNetEvent('Renewed-Weed:client:craftMethBag', function(methSlot, bagSlot, amount, finalItem)
    lib.requestAnimDict('mp_arresting')
    SetTimeout(100, function()
        while lib.progressActive() do
            if not IsEntityPlayingAnim(cache.ped, 'mp_arresting', 'a_uncuff', 3) then
                TaskPlayAnim(cache.ped, 'mp_arresting', 'a_uncuff', 1.0, 1.0, -1, 48, -1, 0, 0, 0)
            end
            Wait(0)
        end

        ClearPedTasks(cache.ped)
    end)

    local time = amount * 2000

    if progressBar({
        label = 'Bagging Meth...',
        position = 'bottom',
        duration = time > 20000 and 20000 or time,
        canCancel = true,
        disable = {
            combat = true,
        },
    }) then
        TriggerServerEvent('Renewed-Weed:server:craftMethBag', methSlot, bagSlot, amount, finalItem)
    end
end)


RegisterNetEvent('Renewed-Weed:client:craftCokeBag', function(cokeSlot, bagSlot, amount)
    lib.requestAnimDict('mp_arresting')
    SetTimeout(100, function()
        while lib.progressActive() do
            if not IsEntityPlayingAnim(cache.ped, 'mp_arresting', 'a_uncuff', 3) then
                TaskPlayAnim(cache.ped, 'mp_arresting', 'a_uncuff', 1.0, 1.0, -1, 48, -1, 0, 0, 0)
            end
            Wait(0)
        end

        ClearPedTasks(cache.ped)
    end)

    local time = amount * 2000

    if progressBar({
        label = 'Bagging Cocaine...',
        position = 'bottom',
        duration = time > 20000 and 20000 or time,
        canCancel = true,
        disable = {
            combat = true,
        },
    }) then
        TriggerServerEvent('Renewed-Weed:server:craftCokeBag', cokeSlot, bagSlot, amount)
    end
end)

RegisterNetEvent('Renewed-Weed:client:craftJoint', function(driedSlot, bagSlot, amount)
    lib.requestAnimDict('mp_arresting')
    SetTimeout(100, function()
        while lib.progressActive() do
            if not IsEntityPlayingAnim(cache.ped, 'mp_arresting', 'a_uncuff', 3) then
                TaskPlayAnim(cache.ped, 'mp_arresting', 'a_uncuff', 1.0, 1.0, -1, 48, -1, 0, 0, 0)
            end
            Wait(0)
        end

        ClearPedTasks(cache.ped)
    end)

    local time = amount * 1000

    if progressBar({
        label = locale('making_joint'),
        position = 'bottom',
        duration = time > 20000 and 20000 or time,
        canCancel = true,
        disable = {
            combat = true,
        },
    }) then
        TriggerServerEvent('Renewed-Weed:server:craftJoint', driedSlot, bagSlot, amount)
    end
end)


-- load/delete/update plants --
RegisterNetEvent('Renewed-Weed:client:deleteWeed', function(sendWeed)
    if not next(cachedWeed) then return end
    if not sendWeed or type(sendWeed) ~= 'table' then return end

    for i = 1, #sendWeed do
        local id = sendWeed[i]
        local plant = id and cachedWeed[sendWeed[i]]

        if plant then
            utils.removeObject(('Renewed-Weed-%s'):format(id))
            cachedWeed[id] = nil
        end
    end
end)

RegisterNetEvent('Renewed-Weed:client:updateStages', function(payload)
    if not next(cachedWeed) then return end
    if not payload or type(payload) ~= 'table' then return end

    for i = 1, #payload do
        local plant = payload[i]
        local plantStrain = plant and plant.strain
        local newStage = plant and Config.strainProps[plantStrain][plant.stage]
        local coords = plant and cachedWeed[plant.id]
        local objOffset = Config.objectOffsets[plant.stage]

        if newStage and coords then
            utils.changeObject(('Renewed-Weed-%s'):format(plant.id), newStage, coords + objOffset.offset)
        end
    end
end)

local function loadPlants()
    local Plants = lib.callback.await('Renewed-Weed:server:getPlants', false)

    if not next(Plants) then return end

    local createdWeed = {}
    local createdAmt = 0
    for k, v in pairs(Plants) do
        local coords = vec3(v.coords.x, v.coords.y, v.coords.z)
        cachedWeed[k] = coords
        createdAmt += 1

        local weedProp = Config.strainProps[v.strain]
        local offSet = Config.objectOffsets[v.stage]

        local id = ('Renewed-Weed-%s'):format(k)
        createdWeed[createdAmt] = getTargetData({
            object = weedProp[v.stage],
            coords = v.stage == 1 and coords or coords + offSet.offset,
            heading = v.coords.w,
            canClimb = Config.canClimb,
            freeze = true,
            instance = v.instance,
            dist = Config.Distance,
            id = id,
            target = {
                {
                    event = 'Renewed-Weed:client:inspectPlant',
                    label = locale('inspect_plant'),
                    icon = 'fa-solid fa-magnifying-glass',
                    name = id,
                    id = k,
                    distance = 1.2
                }
            }
        }, vec3(0.0, 0.0, 0.8))
    end

    utils.createWeed(createdWeed)
end

local function makeBrick(slot)
    local items = slot and exports.ox_inventory:GetPlayerItems()
    if not items then return end

    local count = items[slot].count

    count = count > Config.maxWeed and Config.maxWeed or count

    if count < Config.minWeed then
        return utils.notify('error', locale('missing_bricks'):format(Config.minWeed))
    end

    if exports.ox_inventory:GetItemCount(Config.Items.scale) > 0 then
        exports.ox_inventory:closeInventory()

        local input = lib.inputDialog(locale('scale_weed'), {
            {
                label = locale('brick_weight'),
                type = 'slider',
                min = Config.minWeed * Config.driedWeight,
                max = count * Config.driedWeight,
                step = Config.driedWeight,
                default = Config.minWeed,
                required = true,
            },
        })

        if not input or not input[1] then return end

        TriggerServerEvent('Renewed-Weed:server:craftBrick', slot, input[1] / Config.driedWeight)
    else
        TriggerServerEvent('Renewed-Weed:server:craftBrick', slot, count)
    end

end exports('makeBrick', makeBrick)



-- Player Load --
CreateThread(function()
    loadPlants()
end)