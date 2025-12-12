local config = require 'config.general'
local utils = require 'client.utils'
local shutters = require 'config.locations'
local keypads = require 'config.keypads'
local Core = nil

local ShutterHandles = {}
local KeypadHandles = {}
lib.locale()

if config.Framework == 'esx' then
    if config.NewESX then
        Core = exports["es_extended"]:getSharedObject()
    else
        CreateThread(function()
            while Core == nil do
                TriggerEvent("esx:getSharedObject", function(obj) Core = obj end)
                Wait(100)
            end
        end)
    end
else
    Core = exports['qb-core']:GetCoreObject()
end

local function GetJobFramework()
    if config.Framework == 'qb' then
        return Core.Functions.GetPlayerData()
    elseif config.Framework == 'esx' then
        return ESX.GetPlayerData()
    end
end

local function isJobAllowed(playerJob, allowedJobs)
    for _, job in ipairs(allowedJobs) do
        if playerJob == job then
            return true
        end
    end
    return false
end

local function PlayShutterAnim(player, dict, anim, vel, duration)
    lib.playAnim(player, dict, anim, vel, 2.0, duration, 1, 0.0, 0, 0, 0)
end

local function TableContains(table, element)
    for _, value in pairs(table) do
        if value == element then
            return true
        end
    end
    return false
end

---------------------------------------------------------------------------------------------------------------------------------------------------------------

-- USAR MANDO A DISTANCIA
local function OpenShutterRemote()
    local jugador = cache.ped
    local playerCoords = GetEntityCoords(jugador)
    local id = nil
    local closestDistance = nil
    local playerJob = GetJobFramework()
    for i, p in ipairs(shutters) do
        local isAllowed = not p.job or (playerJob.job and TableContains(p.job, playerJob.job.name))
        if isAllowed then
            local distance = #(playerCoords - p.coords)
            if not closestDistance or distance < closestDistance then
                closestDistance = distance
                id = p.number
            end
        end
    end
    if closestDistance > config.RemoteDistance then
        return utils.Notify(locale('door_too_far'), '', 'error')
    end
    local door = shutters[id]
    if door.isMoving then return utils.Notify(locale('shutter_on_cooldown'), '', 'error') end
    if not utils.HasShopKeys(id) then return end
    if not utils.ProgressB2(locale('using_remote_keys')) then return end
    if config.RemoteControlSound then TriggerServerEvent("InteractSound_SV:PlayOnSource", config.RemoteControlSoundName, config.RemoteControlVolume) end
    if config.KeyBattery then
        lib.callback('usarLlaveNegocio', false, function(isDurabilityValid)
            if isDurabilityValid then
                TriggerServerEvent('moveShutter', id, config.RemoteSpeed)
            else
                utils.Notify(locale('no_battery_Title'), locale('no_battery_Desc'), 'error')
            end
        end)
    else
        TriggerServerEvent('moveShutter', id, config.RemoteSpeed)
    end
    return
end
-- USAR MANDO A DISTANCIA

-- ABRIR MANUALMENTE
local function OpenShutterManual(player, cfg)
    local id = cfg.number
    local door = shutters[id]
    if door.isMoving then utils.Notify(locale('shutter_on_cooldown'), '', 'error') return end
    if not utils.HasShopKeys(id) then return end
    if utils.isPlayerInRoom(cache.playerId) then
        utils.Notify(locale('cant_open_inside_Title'), locale('cant_open_inside_Desc'), 'error')
        return
    end
    local handle = ShutterHandles[id]
    local shutter = GetEntityCoords(handle)
    local opencoordxyz = cfg.openshutterpos.xyz
    local opencoordw = cfg.openshutterpos.w

    if not (shutter.z == door.coords.z) then
        -- CERRAR SHUTTER
        TaskGoStraightToCoord(player, opencoordxyz, 2.0, 2000, opencoordw, 0.0)
        Wait(2000)
        SetEntityHeading(player, opencoordw)
        PlayShutterAnim(player, "amb@prop_human_movie_bulb@idle_a", "idle_a", 1.8, 1000)
        Wait(600)
        TriggerServerEvent('moveShutter', id, config.ManualSpeed)
        if not utils.ProgressB3(locale('closing_shop'), false) then return end
        return
    end
    -- ABRIR SHUTTER
    TaskGoStraightToCoord(player, opencoordxyz, 2.0, 2500, opencoordw, 0.0)
    Wait(2500)
    SetEntityHeading(player, opencoordw)
    if not utils.ProgressB3(locale('opening_shop'), true) then return end
    PlayShutterAnim(player, "rcmnigel3_trunk", "out_trunk_trevor", 8.0, 1200)
    Wait(900)
    TriggerServerEvent('moveShutter', id, config.ManualSpeed)
end
-- ABRIR MANUALMENTE

local function PlayShutterSound(coords)
    local NSound = GetSoundId()
    for i = 1, 3 do
        PlaySoundFromCoord(NSound, "Metal_Detector_Big_Guns", coords, "dlc_ch_heist_finale_security_alarms_sounds", true, 0)
        Wait(4300)
        StopSound(NSound)
        Wait(1000)
    end
    ReleaseSoundId(NSound)
end

-- GANZUAR EL SHUTTER
local function LockpickShutter(player, cfg)
    local id = cfg.number
    local door = shutters[id]
    if door.isMoving then utils.Notify(locale('shutter_on_cooldown'), '', 'error') return end
    if utils.isPlayerInRoom(cache.playerId) then
        utils.Notify(locale('cant_open_inside_Title'), locale('cant_open_inside_Desc'), 'error')
        return
    end
    local handle = ShutterHandles[id]
    local opencoord = cfg.openshutterpos

    -- ABRIR SHUTTER
    TaskGoStraightToCoord(player, opencoord.xyz, 2.0, 2500, opencoord.w, 0.0)
    Wait(2500)
    SetEntityHeading(player, opencoord.w)
    PlayShutterAnim(player, "missheistfbisetup1", "hassle_intro_loop_f", 1.0, -1)
    if not utils.LockpickMinigame() then return ClearPedTasks(player) end
    local shutter = GetEntityCoords(handle)
    ClearPedTasks(player)
    Wait(600)
    PlayShutterAnim(player, "rcmnigel3_trunk", "out_trunk_trevor", 8.0, 1200)
    Wait(900)
    TriggerServerEvent('moveShutter', id, config.ManualSpeed)

    PlayShutterSound(shutter)
end
-- GANZUAR EL SHUTTER

-- USAR KEYPAD 
local function KeypadShutterSelected(group) -- SHUTTER INDIVIDUAL SELECCIONADO
    local ShuttID = group.ShutterID
    local door = shutters[ShuttID]
    if door.isMoving then utils.Notify(locale('shutter_on_cooldown'), '', 'error') return end
    local shutterstate = door.shutterup
    lib.registerContext({
        id = ShuttID,
        menu = 'KeypadShutters',
        title = locale('keypad_title'),
        options = {
            {
                title = locale('keypad_open_shutter'),
                icon = config.Icons.Open,
                disabled = shutterstate,
                onSelect = function()
                    if door.isMoving then utils.Notify(locale('shutter_on_cooldown'), '', 'error') return end
                    if not utils.ProgressB1(locale('opening_shop')) then return end
                    TriggerServerEvent('moveShutter', ShuttID, config.RemoteSpeed)
                end
            },
            {
                title = locale('keypad_close_shutter'),
                icon = config.Icons.Close,
                disabled = not shutterstate,
                onSelect = function()
                    if door.isMoving then utils.Notify(locale('shutter_on_cooldown'), '', 'error') return end
                    if not utils.ProgressB1(locale('closing_shop')) then return end
                    TriggerServerEvent('moveShutter', ShuttID, config.RemoteSpeed)
                end
            },
        }
    })
    lib.showContext(ShuttID)
end

local function CanMoveShutters(cfg)
    for _, group in ipairs(cfg.GroupsID) do
        if shutters[group.ShutterID].isMoving then
            utils.Notify(locale('shutter_on_cooldown'), '', 'error')
            return false
        end
    end
    return true
end

local function ToggleAllShutters(cfg, open)
    if not CanMoveShutters(cfg) then return end
    if not utils.ProgressB1(locale('closing_shop')) then return end

    for _, group in ipairs(cfg.GroupsID) do
        local door = shutters[group.ShutterID]
        if (open and not door.shutterup) or (not open and door.shutterup) then
            TriggerServerEvent('moveShutter', group.ShutterID, config.RemoteSpeed)
        end
    end
end

local function OpenShutterKeypad(cfg)
    local options = {}

    for index, group in ipairs(cfg.GroupsID) do
        table.insert(options, {
            title = group.Label,
            description = group.Description,
            icon = group.Icon,
            onSelect = function()
                KeypadShutterSelected(group)
            end
        })
    end
    table.insert(options, {
        title = locale('keypad_global'),
        icon = 'fa-solid fa-layer-group',
        onSelect = function()
            lib.registerContext({
                id = 'allshutters',
                menu = 'KeypadShutters',
                title = locale('keypad_title'),
                options = {
                    {
                        title = locale('keypad_openall'),
                        icon = config.Icons.Open,
                        onSelect = function() ToggleAllShutters(cfg, true) end
                    },
                    {
                        title = locale('keypad_closeall'),
                        icon = config.Icons.Close,
                        onSelect = function() ToggleAllShutters(cfg, false) end
                    },
                }
            })
            lib.showContext('allshutters')
        end
    })
    lib.registerContext({
        id = 'KeypadShutters',
        title = locale('keypad_title'),
        options = options
    })
    lib.showContext('KeypadShutters')
end
-- USAR KEYPAD

local function SetTargetKeypad(handle, cfg)
    if not keypads.EnableKeypads then return end
    if config.Target == 'ox' then
        exports.ox_target:addLocalEntity(handle, {
            name = "remotom_puerta",
            label = locale('keypad_title'),
            icon = config.Icons.KeypadLogs,
            distance = config.InteractionsDist,
            groups = cfg.job,
            onSelect = function()
                OpenShutterKeypad(cfg)
            end
        })
    elseif config.Target == 'qb' then
        exports['qb-target']:AddTargetEntity(handle, {
            options = {
                {
                    type = "client",
                    icon = config.Icons.KeypadLogs,
                    label = locale('keypad_title'),
                    job = cfg.job,
                    action = function()
                        OpenShutterKeypad(cfg)
                    end
                }
            },
            distance = config.InteractionsDist
        })
    end
end

local function SetTargetShutter(handle, cfg)
    if config.Target == 'ox' then
        exports.ox_target:removeLocalEntity(handle, handle)
        exports.ox_target:removeLocalEntity(handle, handle .. 'l')
    elseif config.Target == 'qb' then
        exports['qb-target']:RemoveTargetEntity(handle)
    end
    if not cfg.shutterup then
        if config.Target == 'ox' then
            exports.ox_target:addLocalEntity(handle, {
                name = handle,
                label = locale('open_shop_label'),
                icon = config.Icons.Open,
                distance = config.ShutterInteractDist,
                groups = cfg.job,
                onSelect = function()
                    OpenShutterManual(cache.ped, cfg)
                end
            })
            if config.EnableLockpick and not cfg.disablelockpick then
                exports.ox_target:addLocalEntity(handle, {
                    name = handle .. 'l',
                    label = locale('lockpick'),
                    icon = config.Icons.Lockpick,
                    distance = config.ShutterInteractDist,
                    items = config.LockpickItem,
                    onSelect = function()
                        LockpickShutter(cache.ped, cfg)
                    end
                })
            end
        elseif config.Target == 'qb' then
            exports['qb-target']:AddTargetEntity(handle, {
                options = {
                    {
                        type = "client",
                        icon = config.Icons.Open,
                        label = locale('open_shop_label'),
                        --job = cfg.job,
                        canInteract = function()
                            local playerJob = GetJobFramework()
                            if not playerJob.job then return false end
                            return isJobAllowed(playerJob.job.name, cfg.job)
                        end,
                        action = function()
                            OpenShutterManual(cache.ped, cfg)
                        end
                    }
                },
                distance = config.ShutterInteractDist
            })
            if config.EnableLockpick and not cfg.disablelockpick then
                exports['qb-target']:AddTargetEntity(handle, {
                    options = {
                        {
                            type = "client",
                            icon = config.Icons.Lockpick,
                            label = locale('lockpick'),
                            item = config.LockpickItem,
                            action = function()
                                LockpickShutter(cache.ped, cfg)
                            end
                        }
                    },
                    distance = config.ShutterInteractDist
                })
            end
        end
    else
        if config.Target == 'ox' then
            exports.ox_target:addLocalEntity(handle, {
                name = handle,
                label = locale('close_shop_label'),
                icon = config.Icons.Close,
                distance = config.ShutterInteractDist,
                groups = cfg.job,
                onSelect = function()
                    OpenShutterManual(cache.ped, cfg)
                end
            })
        elseif config.Target == 'qb' then
            exports['qb-target']:AddTargetEntity(handle, {
                options = {
                    {
                        type = "client",
                        icon = config.Icons.Close,
                        label = locale('close_shop_label'),
                        canInteract = function()
                            local playerJob = GetJobFramework()
                            if not playerJob.job then return false end
                            return isJobAllowed(playerJob.job.name, cfg.job)
                        end,
                        action = function()
                            OpenShutterManual(cache.ped, cfg)
                        end
                    }
                },
                distance = config.ShutterInteractDist
            })
        end
    end
end

local function LoadKeypadProp()
    local keypadcfg = keypads.KeypadSpawns
    for i, cfg in ipairs(keypadcfg) do
        local modelHash = cfg.model
        lib.requestModel(modelHash, 60000)
        local handle = CreateObjectNoOffset(modelHash, cfg.coords.xyz, false, true, true)
        SetEntityHeading(handle, cfg.heading)
        FreezeEntityPosition(handle, true)
        KeypadHandles[i] = handle
        SetModelAsNoLongerNeeded(modelHash)
        SetTargetKeypad(handle, cfg)
    end
end

local function LoadShutterProp()
    for i, cfg in ipairs(shutters) do
        local modelHash = cfg.model
        lib.requestModel(modelHash, 60000)
        local handle = CreateObjectNoOffset(modelHash, cfg.coords.xyz, false, true, true)
        SetEntityHeading(handle, cfg.heading)
        FreezeEntityPosition(handle, true)
        ShutterHandles[i] = handle
        SetModelAsNoLongerNeeded(modelHash)
        SetTargetShutter(handle, cfg)
    end
    TriggerServerEvent('RequestShuttersInfo')
end

RegisterNetEvent('SyncShutters', function(shutterStates)
    for index, z in pairs(shutterStates) do
        local handle = ShutterHandles[index]
        local coords = GetEntityCoords(handle)
        SetEntityCoords(handle, coords.x, coords.y, z, false, false, false, true)
    end
end)

local started = false
function LoadShutters()
    if started then return end
    started = true
    LoadShutterProp()
    if keypads.EnableKeypads then
        LoadKeypadProp()
    end
end

local function DeleteHandles(handles)
    for i, handle in ipairs(handles) do
        if handle and DoesEntityExist(handle) then
            DeleteObject(handle)
        end
    end
end

AddEventHandler('onResourceStop', function(resource)
    if resource == GetCurrentResourceName() then
        DeleteHandles(ShutterHandles)
        DeleteHandles(KeypadHandles)
    end
end)

RegisterNetEvent('moveShutterClient', function(i, state, targetZ, movementStep)
    CreateThread(function()
        local door = shutters[i]
        local handle = ShutterHandles[i]
        local targetCoords = vector3(door.coords.x, door.coords.y, targetZ)
        door.shutterup = state
        local playerdist = #(GetEntityCoords(cache.ped) - targetCoords)
        if config.DistanceOptimizer and playerdist > config.DistanceOptimizer then
            SetEntityCoords(handle, targetCoords.x, targetCoords.y, targetCoords.z, false, false, false, true)
            return
        end
        door.isMoving = true
        local sound = GetSoundId()
        PlaySoundFromEntity(sound, "OPENING", handle, "DOOR_GARAGE", false, 0)

        local shutterdist = #(GetEntityCoords(handle) - targetCoords)
        local duration = shutterdist / movementStep
        local initialPos = GetEntityCoords(handle)

        local shutterdist = #(GetEntityCoords(handle) - targetCoords)

        SetTargetShutter(handle, door)
        local elapsed, dz = 0.0, targetCoords.z - initialPos.z

        while elapsed < duration do
            elapsed += GetFrameTime()
            local time = math.min(elapsed / duration, 1.0)
            local newZ = initialPos.z + dz * time
            SetEntityCoords(handle, targetCoords.x, targetCoords.y, newZ, false, false, false, true)
            Wait(5)
        end
        SetEntityCoords(handle, targetCoords.x, targetCoords.y, targetCoords.z, false, false, false, true)
        StopSound(sound)
        ReleaseSoundId(sound)
        door.isMoving = false
    end)
end)



--=============================== [EXPORTS] ===============================--

------------- USAR LLAVE REMOTAMENTE -------------
local function UseShutterKey()
    OpenShutterRemote()
end
exports('UseShutterKey', UseShutterKey)

------------- OBTENER ESTADO DE SHUTTER -------------
local function GetShutterState(id)
    local cfg = shutters[id]
    return cfg.shutterup == true
end
exports('GetShutterState', GetShutterState)

------------- OBTENER SI EL SHUTTER SE ESTÁ MOVIENDO -------------
local function IsShutterMoving(id)
    local cfg = shutters[id]
    return cfg.isMoving == true
end
exports('IsShutterMoving', IsShutterMoving)

--=============================== [EXPORTS] ===============================--