local PlayerJob = nil
local robbingPlayer = false
local currentTargetId = nil

local blacklistedJobs = {
    police = true,
    ambulance = true,
    doj = true,
}

AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    Wait(2000)
    PlayerJob = QBX.PlayerData.job.name
end)

RegisterNetEvent('QBCore:Client:OnJobUpdate', function(job)
    PlayerJob = job.name
end)

local function startRobDistanceThread()
    CreateThread(function()
        while robbingPlayer do
            Wait(250)

            local playerPed = cache.ped
            local targetPlayer = GetPlayerFromServerId(currentTargetId)
            local targetPed = GetPlayerPed(targetPlayer)

            if not targetPlayer or targetPlayer == -1 then
                exports.ox_inventory:closeInventory()
                robbingPlayer = false
                currentTargetId = nil
                break
            end

            if not targetPed or not DoesEntityExist(targetPed) then
                exports.ox_inventory:closeInventory()
                robbingPlayer = false
                currentTargetId = nil
                break
            end

            local playerCoords = GetEntityCoords(playerPed)
            local targetCoords = GetEntityCoords(targetPed)

            local distance = #(playerCoords - targetCoords)

            if distance > 3.0 then
                exports.ox_inventory:closeInventory()
                robbingPlayer = false
                currentTargetId = nil
            end
        end
    end)
end

local function robPlayer(targetId)
    if not targetId then return end

    if lib.progressBar({
        duration = 4000,
        label = 'Robbing Player...',
        useWhileDead = false,
        canCancel = true,
        disable = {
            car = true,
            move = true,
            combat = true,
            mouse = false,
        },
        anim = {
            dict = 'random@shop_robbery',
            clip = 'robbery_action_b',
        },
    }) then
        Wait(500)
        TriggerServerEvent('crp-police:server:forceOpenInventory', targetId)
        robbingPlayer = true
        currentTargetId = targetId
        startRobDistanceThread()
    else
        robbingPlayer = false
        currentTargetId = nil
    end
end


exports.ox_target:addGlobalPlayer({
    label = 'Rob player',
    name = 'rob_player_target',
    icon = 'fa-solid fa-people-robbery',
    distance = 2.0,
    canInteract = function(entity, distance, coords, name, bone)
        if PlayerJob == nil then return false end
        if blacklistedJobs[PlayerJob] then return false end

        local handsUp = IsEntityPlayingAnim(entity, 'missminuteman_1ig_2', 'handsup_base', 3) 
            or IsEntityPlayingAnim(entity, 'missminuteman_1ig_2', 'handsup_enter', 3)
            or IsEntityPlayingAnim(entity, 'random@mugging3', 'handsup_standing_base', 3)

        local cuffed = IsEntityPlayingAnim(entity, 'mp_arresting', 'idle', 3)

        local targetDead = IsEntityPlayingAnim(entity, 'mini@cpr@char_b@cpr_def', 'cpr_pumpchest_idle', 3)

        if not (handsUp or cuffed or targetDead) then return false end
        return true
    end,
    onSelect = function(data)
        local target = NetworkGetPlayerIndexFromPed(data.entity)
        if not target or target == -1 then return end

        local targetId = GetPlayerServerId(target)
        if not targetId or targetId == 0 then return end
        
        robPlayer(targetId)
    end
})