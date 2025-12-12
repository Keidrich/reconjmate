local Config = require 'shared.Weedruns'

if Config.disable then return end

local utils = require 'client.utils'
local pedBlip
local target

local useInteract = GetConvar('renewed_useinteract', 'false') == 'true'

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



RegisterNetEvent('Renewed-Weed:client:startRun', function(Location)
    local coords = Location.coords

    if target then target = nil end

    pedBlip = AddBlipForCoord(coords.x, coords.y, coords.z)
    SetBlipSprite(pedBlip, Config.blipSettings.sprite)
    SetBlipAsShortRange(pedBlip, true)
    SetBlipScale(pedBlip, Config.blipSettings.scale)
    SetBlipColour(pedBlip, Config.blipSettings.color)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentSubstringPlayerName(locale('drop_off'))
    EndTextCommandSetBlipName(pedBlip)
    SetBlipRoute(pedBlip, true)

    while pedBlip do
        Wait(1000)

        if #(GetEntityCoords(cache.ped) - vec3(coords.x, coords.y, coords.z)) < 200 then
            TriggerServerEvent('Renewed-Weed:server:spawnPed')
            break
        end
    end
end)

local IsEntityPlayingAnim = IsEntityPlayingAnim
utils.stateBagWrapper('weedRun', function(entity, value)
    if value and value.source == cache.serverId then
        target = PedToNet(entity)
        if useInteract then
            exports.interact:AddEntityInteraction({
                netId = target,
                id = 'Renewed-Weedruns:ped'..target,
                distance = 3.0,
                interactDst = 1.3,
                options = {
                    label = locale('deliver_package'),
                    action = function()
                        if exports.ox_inventory:GetItemCount('weedbrick') == 0 then return utils.alert('error', locale('no_item')) end

                        utils.alertPolice()

                        lib.RequestAnimDict('mp_safehouselost@', 1000)
                        TaskPlayAnim(cache.ped, 'mp_safehouselost@', 'package_dropoff', 8.0, 8.0, -1, 0, 0, false, false, false)

                        Wait(300)

                        TriggerServerEvent('Renewed-Weed:server:deliverWeed', value.index)
                    end,
                    canInteract = function(ped)
                        return IsEntityPlayingAnim(ped, 'mp_safehouselost@', 'package_dropoff', 3) and false or IsEntityPlayingAnim(cache.ped, 'mp_safehouselost@', 'package_dropoff', 3) and false or not cache.vehicle
                    end,
                }
            })
        else
            exports.ox_target:addEntity(target, {{
                label = locale('deliver_package'),
                icon = 'fas fa-cannabis',
                name = 'Renewed-Weedruns:client:DeliverWeed',
                onSelect = function()
                    if exports.ox_inventory:GetItemCount('weedbrick') == 0 then return utils.alert('error', locale('no_item')) end

                    utils.alertPolice()

                    lib.RequestAnimDict('mp_safehouselost@', 1000)
                    TaskPlayAnim(cache.ped, 'mp_safehouselost@', 'package_dropoff', 8.0, 8.0, -1, 0, 0, false, false, false)

                    Wait(300)

                    TriggerServerEvent('Renewed-Weed:server:deliverWeed', value.index)
                end,
                canInteract = function(ped)
                    return IsEntityPlayingAnim(ped, 'mp_safehouselost@', 'package_dropoff', 3) and false or IsEntityPlayingAnim(cache.ped, 'mp_safehouselost@', 'package_dropoff', 3) and false or not cache.vehicle
                end,
                distance = 2.0,
            }})
        end
    end
end)

utils.stateBagWrapper('entityLock', function(entity, value)
    if value and NetworkGetEntityOwner(entity) == cache.playerId then
        FreezeEntityPosition(entity, true)
        SetEntityInvincible(entity, true)
        SetBlockingOfNonTemporaryEvents(entity, true)
        TaskStartScenarioInPlace(entity, Config.scenarios[math.random(1, #Config.scenarios)], 0, true)

        Entity(entity).state:set('entityLock', false, true)
    end
end)

RegisterNetEvent('Renewed-Weed:client:dropAnimation', function(netId)
    local entity = NetToPed(netId)

    ClearPedTasksImmediately(entity)

    lib.RequestAnimDict('mp_safehouselost@', 1000)
    TaskPlayAnim(entity, 'mp_safehouselost@', 'package_dropoff', 8.0, 8.0, -1, 0, 0, false, false, false)

    Wait(100)

    while IsEntityPlayingAnim(entity, 'mp_safehouselost@', 'package_dropoff', 3) do
        Wait(100)
    end

    FreezeEntityPosition(entity, false)
    SetEntityInvincible(entity, false)
    TaskWanderStandard(entity, 10.0, 10)
end)



local function finishRun()
    if pedBlip then
        SetBlipRoute(pedBlip, false)
        RemoveBlip(pedBlip)
        pedBlip = nil
    end

    if target then
        if useInteract then
            exports.interact:RemoveEntityInteraction(target, 'Renewed-Weedruns:ped'..target)
        else
            exports.ox_target:removeEntity(target, 'Renewed-Weedruns:client:DeliverWeed')
        end
        target = nil
    end
end

RegisterNetEvent('Renewed-Weed:client:cancelRun', finishRun)
RegisterNetEvent('Renewed-Weed:client:finishRun', finishRun)

lib.registerContext({
    id = 'weedrun_menu',
    title = locale('npc_title'),
    options = {
        {
            title = locale('request_job'),
            serverEvent = 'Renewed-Weed:server:startRun',
        }
    }
})

CreateThread(function()
    utils.addPed(getTargetData({
        model = Config.pedModel,
        dist = 300,
        coords = vec3(Config.pedCoords.x, Config.pedCoords.y, Config.pedCoords.z),
        heading = Config.pedCoords.w,
        scenario = Config.scenario,
        freeze = true,
        invincible = true,
        tempevents = true,
        id = 'Renewed-Weedruns',
        target = {
            {
                name = 'Renewed-Weedruns',
                icon = 'fas fa-cannabis',
                label = locale('npc_interact'),
                id = 'Renewed-Weedruns',
                onSelect = function()
                    lib.showContext('weedrun_menu')
                end,
                canInteract = function()
                    return not cache.vehicle
                end,
                distance = 2.0
            }
        }
    }))
end)