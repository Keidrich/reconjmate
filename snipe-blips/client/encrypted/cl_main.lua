blipsRunning = false
local PlayerBlips = {}
local hasFlashingColor = false

function GetBlipPerVehicle(ped)
    local veh = GetVehiclePedIsIn(ped, false)
    if IsPedInAnyBoat(ped) then
        return Config.Sprites.boat
    elseif IsPedInAnyHeli(ped) then
        return Config.Sprites.heli
    elseif IsPedInAnyPlane(ped) then
        return Config.Sprites.plane
    elseif IsPedInAnyVehicle(ped) and not IsPedOnAnyBike(ped) then
        return Config.Sprites.car
    elseif IsPedInAnyVehicle(ped) and IsPedOnAnyBike(ped) then
        return Config.Sprites.bike
    end
    return Config.Sprites.foot
end

local function IsCarSirenOn(veh)
    if GetVehicleClass(veh) == 18 then
        return IsVehicleSirenOn(veh)
    end
end

local function FlashBlipColor(blip, label, job)
    CreateThread(function()
        local i = 2000/Config.FlashingBlipsTimer
        while i > 0 do
            SetBlipColour(blip, Config.Blips[job].flashing_color or 1)
            BeginTextCommandSetBlipName('STRING')
            AddTextComponentString(label)
            EndTextCommandSetBlipName(blip)
            Wait(Config.FlashingBlipsTimer)
            SetBlipColour(blip, Config.Blips[job].color)
            BeginTextCommandSetBlipName('STRING')
            AddTextComponentString(label)
            EndTextCommandSetBlipName(blip)
            Wait(Config.FlashingBlipsTimer)
            i = i - 1
        end
    end)
end


local function CreatePlayerBlips(id, label, coords, heading, blipId, radio, sirenOn, job, playerId)
    -- check if the same player id 
    if playerId == GetPlayerServerId(PlayerId()) and not Config.ShowOwnBlip  then
        return
    end
    local id = tonumber(id)
    if not PlayerBlips[playerId] then
        PlayerBlips[playerId] = {}
    end
    if not heading then
        return
    end
    local color = nil
    
    if job and Config.Blips[job] then
        color = Config.Blips[job].color
        hasFlashingColor = true
    elseif Config.GangBlips[variable] then
        color = Config.GangBlips[variable].color
    end
    local ped = GetPlayerPed(id)
    local blip = GetBlipFromEntity(ped)
    -- if not DoesBlipExist(blip) then
    if NetworkIsPlayerActive(id) and not DoesBlipExist(blip) then
        if PlayerBlips[playerId] and PlayerBlips[playerId].blip then
            RemoveBlip(PlayerBlips[playerId].blip)
        end
        blip = AddBlipForEntity(ped)
        SetBlipSprite(blip, GetBlipPerVehicle(ped))
        if Config.FlashingBlips and IsCarSirenOn(GetVehiclePedIsIn(ped, false)) and hasFlashingColor then
            FlashBlipColor(blip, label, job)
        else
            SetBlipColour(blip, color)
        end
        PlayerBlips[playerId].entity = true
    elseif not NetworkIsPlayerActive(id) and PlayerBlips[playerId] and PlayerBlips[playerId].entity then
        RemoveBlip(PlayerBlips[playerId].blip)
        PlayerBlips[playerId] = nil
        blip = AddBlipForCoord(coords.x, coords.y, coords.z)
        SetBlipSprite(blip, blipId)
        if Config.FlashingBlips and sirenOn and hasFlashingColor then
            FlashBlipColor(blip, label, job)
        else
            SetBlipColour(blip, color)
        end
    elseif PlayerBlips[playerId] and PlayerBlips[playerId].blip then
        SetBlipCoords(PlayerBlips[playerId].blip, coords.x, coords.y, coords.z)
        SetBlipSprite(PlayerBlips[playerId].blip, blipId)
        if Config.FlashingBlips and sirenOn and hasFlashingColor then
            FlashBlipColor(PlayerBlips[playerId].blip, label, job)
        else
            SetBlipColour(PlayerBlips[playerId].blip, color)
        end
        blip = PlayerBlips[playerId].blip
        -- goto continue
    else
        blip = AddBlipForCoord(coords.x, coords.y, coords.z)
        SetBlipSprite(blip, blipId)
        if Config.FlashingBlips and sirenOn and hasFlashingColor then
            FlashBlipColor(blip, label, job)
        else
            SetBlipColour(blip, color)
        end
    end
    SetBlipCategory(blip, 7)
    ShowHeadingIndicatorOnBlip(blip, true)
    SetBlipShowCone(
        blip --[[ Blip ]], 
        Config.ShowCone --[[ boolean ]]
    )
    SetBlipRotation(blip, math.ceil(heading))
    SetBlipScale(blip, Config.BlipsData.scale)
    SetBlipAsShortRange(blip, Config.ShortRangeBlips)
    BeginTextCommandSetBlipName('STRING')
    if Config.ShowRadioChannelOnBlip then
        ShowNumberOnBlip(blip , radio)
    end
    AddTextComponentString(label)
    EndTextCommandSetBlipName(blip)
    if not PlayerBlips[playerId] then
        PlayerBlips[playerId] = {}
    end
    PlayerBlips[playerId].blip = blip
end


function StartBlipThread()
    if blipsRunning then
        return
    end
    CreateThread(function()
        if not blipsRunning and hasTracker then
            blipsRunning = true
            while blipsRunning and hasTracker do
                lib.callback.await("snipe-blips:server:registerBlip", false, fetchGroup)
                local blips = lib.callback.await("snipe-blips:server:getBlipInfo", false, fetchGroup)
                for k, v in pairs(blips) do
                    local id = GetPlayerFromServerId(v.id)
                    CreatePlayerBlips(id, v.name, v.coords, v.heading, v.blip, v.radio, v.sirenOn, v.job, v.id)
                end
                Wait(math.random(3000, 5000))
            end
        else
            if PlayerBlips then
                for k, v in pairs(PlayerBlips) do
                    RemoveBlip(v.blip)
                    PlayerBlips[k] = nil
                end
            end
            blipsRunning = false
            Wait(100)
        end
    end)
end

function StopBlipThread()
    if PlayerBlips then
        for k, v in pairs(PlayerBlips) do
            RemoveBlip(v.blip)
            PlayerBlips[k] = nil
        end
    end
    blipsRunning = false
    gangBlipRunning = false
    fetchGroup = nil
end

RegisterNetEvent("snipe-blips:client:removeBlip", function(id)
    if PlayerBlips[id] then
        RemoveBlip(PlayerBlips[id].blip)
        PlayerBlips[id] = nil
    end
end)