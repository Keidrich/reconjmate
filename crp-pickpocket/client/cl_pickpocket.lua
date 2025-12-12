local Config = lib.load('config')
local cooldownActive = false
local PlayerJob = nil
local isDoingAction = false
local watcherActive = false

AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    Wait(1000)
    PlayerJob = QBX.PlayerData.job.name
end)

RegisterNetEvent('QBCore:Client:OnJobUpdate', function(job)
    PlayerJob = job.name
end)

local function alertPolice(playerCoords)
    if math.random(100) > Config.AlertChance then return end

    exports['kartik-mdt']:CustomAlert({
        title = "Pickpocketing Suspicion",
        code = "10-12",
        description = "A person is attempting to pickpocket a pedestrian.",
        type = "Alert",
        sound = "dispatch",
        coords = playerCoords,
        blip = {
            radius = 25.0,
            sprite = 161,
            color = 1,
            scale = 1.1,
            length = 1
        },
        jobs = {
            police = true,
        }
    })
end

local function canPickpocket(ped)
    local player = cache.ped

    return not IsPedAPlayer(ped)
    and not IsPedInAnyVehicle(ped, false)
    and GetPedType(ped) ~= 28 
    and NetworkGetEntityIsNetworked(ped)
    and not Entity(ped).state.pickPocketed
    and not IsPedFacingPed(ped, cache.ped, 90.0)
    and IsPedFacingPed(cache.ped, ped, 90.0)
    and not cooldownActive
    and not Config.BlacklistedJobs[PlayerJob]
    and not IsPedInAnyVehicle(player, false)
end

local function checkWhilePickpocketing(ped)
    if watcherActive then return end
    watcherActive = true
    CreateThread(function()
        while isDoingAction do
            local coords = GetEntityCoords(ped)
            local pos = GetEntityCoords(cache.ped)
            local distance = #(coords - pos)

            if distance > 6.0 or IsPedRunning(ped) or IsPedSprinting(ped) or IsPedFleeing(ped) then
                if lib.progressActive() then
                    lib.cancelProgress()
                    lib.notify({
                        description = 'Pickpocketing cancelled.',
                        type = 'error'
                    })
                    
                    isDoingAction = false
                end
            end

            Wait(100)
        end

        watcherActive = false
    end)
end

local function pickPocket(data)
    isDoingAction = true
    checkWhilePickpocketing(data.entity)
    alertPolice(GetEntityCoords(cache.ped))

    if lib.progressBar({
        duration = Config.ProgressTime,
        label = 'Pickpocketing..',
        useWhileDead = false,
        canCancel = true,
        disable = { move = false, car = true, mouse = false, combat = true, },
        anim = { dict = 'anim@heists@prison_heiststation@heels', clip = 'pickup_bus_schedule', flag = 49},
    })
    then
        isDoingAction = false
        TriggerServerEvent('crp-pickpocket:server:pickPocketNpc', NetworkGetNetworkIdFromEntity(data.entity))
        if Config.Cooldown.enable then
            cooldownActive = true
            SetTimeout(Config.Cooldown.time * 1000, function()
                cooldownActive = false
            end)
        end
    end
end

exports.ox_target:addGlobalPed({
    icon = 'fa-solid fa-hand-holding-dollar',
    label = 'Pickpocket',
    onSelect = pickPocket,
    canInteract = canPickpocket,
    distance = 2.5,
})


lib.callback.register('crp-pickpocket:client:getZoneName', function(coords)
    return GetNameOfZone(coords.x, coords.y, coords.z)
end)

local pedShotCount = {}

RegisterNetEvent('crp-pickpocket:client:failedPickpocket', function(netId)
    if GetInvokingResource() then return end
    local entity = NetworkGetEntityFromNetworkId(netId)
    if not DoesEntityExist(entity) or IsEntityDead(entity) then return end

    local pedId = NetworkGetNetworkIdFromEntity(entity)

    if not pedShotCount[pedId] then
        pedShotCount[pedId] = 0
    end

    ClearPedTasksImmediately(entity)
    GiveWeaponToPed(entity, `WEAPON_STUNGUN`, 255, false, false)
    SetPedDropsWeaponsWhenDead(entity, false)
    TaskCombatPed(entity, cache.ped, 0, 16)

    lib.notify({
        description = 'The person noticed you!',
        type = 'error'
    })

    CreateThread(function()
        while pedShotCount[pedId] < Config.npcShotsToFlee and DoesEntityExist(entity) and not IsEntityDead(entity) do
            Wait(0)

            if IsPedShooting(entity) then
                pedShotCount[pedId] = pedShotCount[pedId] + 1
                Wait(300)
            end

            if pedShotCount[pedId] >= Config.npcShotsToFlee then
                ClearPedTasks(entity)
                TaskSmartFleePed(entity, cache.ped, 100.0, -1, false, false)
                pedShotCount[pedId] = nil -- Reset for cleanup
                break
            end
        end
    end)
end)


-- LIFECYCLE EVENTS
AddEventHandler('onResourceStart', function(res)
    if res ~= GetCurrentResourceName() then return end
    PlayerJob = QBX.PlayerData.job.name
end)
