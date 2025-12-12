lib.locale()
local config = require 'config.general'

local function Notify(Title, Desc, Type)
    if config.Notify == 'ox' then
        lib.notify({
            title = Title,
            description = Desc,
            type = Type
        })
    elseif config.Notify == 'qb' then
        local QBCore = exports['qb-core']:GetCoreObject()
        QBCore.Functions.Notify(Title, Type)
    else
        ESX.ShowNotification(Title)
    end
end

local function HasShopKeys(ShutterID)
    local itemName
    if config.UseSpecificItems then
        itemName = config.IndividualKeys[ShutterID]
    else
        itemName = config.GlobalKeyItem
    end
    if config.Inventory == 'ox' then
        local itemCount = exports.ox_inventory:GetItemCount(itemName)
        if itemCount < 1 then
            Notify(locale('no_keys'), nil, 'error')
            return false
        else
            return true
        end
    elseif config.Inventory == 'qb' then
        local itemCount = exports['qb-inventory']:HasItem(itemName, 1)
        if not itemCount then
            Notify(locale('no_keys'), nil, 'error')
            return false
        else
            return true
        end
    elseif config.Inventory == 'tgiann' then
        local itemCount = exports["tgiann-inventory"]:HasItem(itemName, 1)
        if not itemCount then
            Notify(locale('no_keys'), nil, 'error')
            return false
        else
            return true
        end
    end
end

local function ProgressB1(text)
    if not lib.progressBar({
        duration = 1000,
        label = text,
        anim = {
            dict = 'mini@sprunk',
            clip = 'plyr_buy_drink_pt1'
        },
        useWhileDead = false,
        canCancel = false,
        disable = { car = true, combat = true, move = true }
    }) then return false end
    return true
end

local function ProgressB2(text) -- When player use remote keys
    if not lib.progressBar({
        duration = 200,
        label = text,
        anim = {
            dict = 'anim@mp_player_intmenu@key_fob@',
            clip = 'fob_click'
        },
        prop = {
            model = prop_cuff_keys_01,
            pos = vec3(0.12, 0.0, -0.02),
            rot = vec3(0.0, 0.0, 30.0),
            bone = 57005
        },
        useWhileDead = false,
        canCancel = false,
        disable = { car = true, combat = true, move = false }
    }) then return false end
    return true
end

local function ProgressB3(text, toggle) -- When player use manual Keys
    if not lib.progressBar({
        duration = 2000,
        label = locale('searching_keys'),
        anim = {
            scenario = 'PROP_HUMAN_PARKING_METER'
        },
        prop = {
            model = `prop_cuff_keys_01`,
            pos = vec3(0.03, -0.01, -0.02),
            rot = vec3(0.0, 0.0, 20.0),
            bone = 6286
        },
        useWhileDead = false,
        canCancel = toggle,
        disable = { car = true, combat = true, move = false }
    }) then return false end
    if not lib.progressBar({
        duration = 4000,
        label = text,
        anim = {
            dict = 'anim@amb@clubhouse@tutorial@bkr_tut_ig3@',
            clip = 'machinic_loop_mechandplayer',
            flag = 0
        },
        prop = {
            model = `prop_cuff_keys_01`,
            pos = vec3(0.03, -0.01, -0.02),
            rot = vec3(0.0, 0.0, 20.0),
            bone = 6286
        },
        useWhileDead = false,
        canCancel = toggle,
        disable = { car = true, combat = true, move = true }
    }) then return false end
    return true
end

local function ShutterDispatch() --Examples of the most used dispatches, add your own or configure it to your liking.
    local pcoords = GetEntityCoords(cache.ped)
    if config.Dispatch == 'origen' then
        TriggerServerEvent("SendAlert:police", {
            coords = pcoords,
            title = 'Store robbery',
            type = 'GENERAL',
            message = 'A person is trying to gain illegal access to a store!',
            job = 'police'
        })
    elseif config.Dispatch == 'ps' then  
        exports['ps-dispatch']:StoreRobbery()
    elseif config.Dispatch == 'codesign' then
        local data = exports['cd_dispatch']:GetPlayerInfo()
        TriggerServerEvent('cd_dispatch:AddNotification', {
            job_table = {'police', }, 
            coords = pcoords,
            title = '10-64 - Store robbery',
            message = 'Store robbery', 
            flash = 0,
            unique_id = data.unique_id,
            sound = 1,
            blip = {
                sprite = 161, 
                scale = 1.0, 
                colour = 3,
                flashes = false, 
                text = '911 - Store robbery',
                time = 5,
                radius = 0,
            }
        })
    elseif config.Dispatch == 'rcore' then
        local data = {
            code = '10-64',
            default_priority = 'medium',
            coords = pcoords,
            job = 'police',
            text = 'A person is trying to gain illegal access to a store!',
            type = 'alerts',
            blip_time = 5,
            blip = {
                sprite = 161,
                colour = 3,
                scale = 1.0,
                text = 'Store robbery',
                flashes = false,
                radius = 0,
            }
        }
        TriggerServerEvent('rcore_dispatch:server:sendAlert', data)
    end
end

local function LockpickMinigame()
    local difficulty = {areaSize = 20, speedMultiplier = 0.2}
    local success = lib.skillCheck({difficulty, difficulty, difficulty, difficulty}, {'w', 'a', 's', 'd'})
    if success then
        ShutterDispatch()
        return true
    else
        return false
    end
end

local BlacklistRooms = {
    -1659520475, -- All LTD
    1569794095,  -- All 24/7
    -278510267,  -- All Normal Liquor Store
    -1621784842, -- Paleto Liquor Store
    
    --[[
    -1334854359, -- Snr.Buns Interior 1
    -170290476, -- Snr.Buns Interior 2
    -776986829, -- Snr.Buns Interior 3
    1527797286, -- Snr.Buns Interior 4
    -536962530, -- Snr.Buns Interior 5
    1479858895, -- Snr.Buns Interior 6
    1269051633, -- Snr.Buns Interior 7
    -368237139, -- Snr.Buns Interior 8
    -1651675909, -- Snr.Buns Interior 9
    -384787775 -- Snr.Buns Interior 10
    ]]
}

local function isPlayerInRoom(playerId) -- This checks if the player is in a room, and if so will deny the Shutter to be opened. (Modify it as you wish if you know what you are doing)
    local playerPed = GetPlayerPed(playerId)
    local currentRoomHash = GetRoomKeyFromEntity(playerPed)
    for _, roomHash in ipairs(BlacklistRooms) do
        if currentRoomHash == roomHash then
            return true
        end
    end
    return false
end

--[[
RegisterCommand("roomhash", function() -- UNCOMMENT THIS IF YOU NEED GET THE ROOM HASH
    local playerId = PlayerId()
    local playerPed = GetPlayerPed(playerId)
    local currentRoomHash = GetRoomKeyFromEntity(playerPed)
    print("Hash: " .. currentRoomHash)
    lib.setClipboard(currentRoomHash)
end, false)
]]

if config.Framework == 'esx' then
    CreateThread(function()
        while true do
            local IsLoaded = ESX.IsPlayerLoaded()
            if IsLoaded then
                Wait(5000)
                LoadShutters()
                break
            end
            Wait(1000)
        end
    end)
else
    RegisterNetEvent('QBCore:Client:OnPlayerLoaded', function()
        Wait(5000)
        LoadShutters()
    end)
end

CreateThread(function()
    LoadShutters()
end)

return {
    Notify = Notify,
    HasShopKeys = HasShopKeys,
    ProgressB1 = ProgressB1,
    ProgressB2 = ProgressB2,
    ProgressB3 = ProgressB3,
    LockpickMinigame = LockpickMinigame,
    isPlayerInRoom = isPlayerInRoom
}