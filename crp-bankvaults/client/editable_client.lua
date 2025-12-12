local QBCore = exports['qb-core']:GetCoreObject()
Framework = nil
PlayerData = {}
madCore = {}

Citizen.CreateThread(function()
    if Config.framework.name == 'ESX' then
        while not Framework do
            pcall(function() Framework = exports[Config.framework.scriptName]:getSharedObject() end)
            if not Framework then
                TriggerEvent(Config.framework.eventName, function(library)
                    Framework = library
                end)
            end
            Citizen.Wait(1)
        end
    elseif Config.framework.name == 'QB' then
        while not Framework do
            pcall(function() Framework = exports[Config.framework.scriptName]:GetCoreObject() end)
            if not Framework then
                pcall(function() Framework = exports[Config.framework.scriptName]:GetSharedObject() end)
            end
            if not Framework then
                TriggerEvent(Config.framework.eventName, function(obj) Framework = obj end)
            end
            Citizen.Wait(1)
        end
    end
end)

trim = function(value)
    return (string.gsub(value, '^%s*(.-)%s*$', '%1'))
end

madCore.giveVehicleKey = function(vehicle)
    local vehiclePlate = trim(GetVehicleNumberPlateText(vehicle))
    exports['Renewed-Vehiclekeys']:addKey(vehiclePlate)
    -- write your vehicle keys event
end

madCore.startMinigame = function(minigameId)
    if minigameId == "typingGame" then
        return exports[Config.framework.minigameScriptName]:typingGame()
    elseif minigameId == "timedLockpick" then
        return exports[Config.framework.minigameScriptName]:timedLockpick()
    elseif minigameId == "timedAction" then
        return exports[Config.framework.minigameScriptName]:timedAction()
    elseif minigameId == "quickTimeEvent" then
        return exports[Config.framework.minigameScriptName]:quickTimeEvent()
    elseif minigameId == "combinationLock" then
        return exports[Config.framework.minigameScriptName]:combinationLock()
    elseif minigameId == "buttonMashing" then
        return exports[Config.framework.minigameScriptName]:buttonMashing()
    elseif minigameId == "angledLockpick" then
        return exports[Config.framework.minigameScriptName]:angledLockpick()
    elseif minigameId == "fingerPrint" then
        return exports[Config.framework.minigameScriptName]:fingerPrint()
    elseif minigameId == "hackerMinigame" then
        return exports[Config.framework.minigameScriptName]:hackerMinigame()
    elseif minigameId == "safeCrack" then
        return exports[Config.framework.minigameScriptName]:safeCrack()
    end
end

madCore.policeAlert = function(coords)
    if Config.dispatch == "default" then
        TriggerServerEvent('vaultheist:server:policeAlert', coords)
    elseif Config.dispatch == "cd_dispatch" then
        local data = exports['cd_dispatch']:GetPlayerInfo()
        TriggerServerEvent('cd_dispatch:AddNotification', {
            job_table = Config.dispatchJobs, 
            coords = coords,
            title = 'Vault Heist',
            message = 'A '..data.sex..' robbing a Vault at '..data.street, 
            flash = 0,
            unique_id = data.unique_id,
            sound = 1,
            blip = {
                sprite = 431, 
                scale = 1.2, 
                colour = 3,
                flashes = false, 
                text = '911 - Vault Robbery',
                time = 5,
                radius = 0,
            }
        })
    elseif Config.dispatch == "qs-dispatch" then
        local playerData = exports['qs-dispatch']:GetPlayerInfo()
        TriggerServerEvent('qs-dispatch:server:CreateDispatchCall', {
            job = Config.dispatchJobs,
            callLocation = coords,
            callCode = { code = '<CALL CODE>', snippet = '<CALL SNIPPED EX: 10-10>' },
            message = " street_1: ".. playerData.street_1.. " street_2: ".. playerData.street_2.. " sex: ".. playerData.sex,
            flashes = false, 
            image = nil,
            blip = {
                sprite = 431, 
                scale = 1.2, 
                colour = 3, 
                flashes = false, 
                text = 'Vault Heist', 
                time = (20 * 1000), --blip fadeout time (1 * 60000) = 1 minute
            },
        })
    elseif Config.dispatch == "ps-dispatch" then
        local dispatchData = {
            message = "Vault Robbery",
            codeName = 'vault',
            code = '10-90M',
            icon = 'fas fa-store',
            priority = 2,
            coords = coords,
            gender = IsPedMale(PlayerPedId()) and 'Male' or 'Female',
            street = "Vault",
            camId = nil,
            jobs = Config.dispatchJobs,
        }
        TriggerServerEvent('ps-dispatch:server:notify', dispatchData)
    elseif Config.dispatch == "rcore_dispatch" then
        local data = {
            code = '10-64', -- string -> The alert code, can be for example '10-64' or a little bit longer sentence like '10-64 - Shop robbery'
            default_priority = 'high', -- 'low' | 'medium' | 'high' -> The alert priority
            coords = coords, -- vector3 -> The coords of the alert
            job = Config.dispatchJobs, -- string | table -> The job, for example 'police' or a table {'police', 'ambulance'}
            text = 'Vault Heist', -- string -> The alert text
            type = 'alerts', -- alerts | shop_robbery | car_robbery | bank_robbery -> The alert type to track stats
            blip_time = 5, -- number (optional) -> The time until the blip fades
            blip = { -- Blip table (optional)
                sprite = 431, -- number -> The blip sprite: Find them here (https://docs.fivem.net/docs/game-references/blips/#blips)
                colour = 3, -- number -> The blip colour: Find them here (https://docs.fivem.net/docs/game-references/blips/#blip-colors)
                scale = 1.2, -- number -> The blip scale
                text = 'Vault Heist', -- number (optional) -> The blip text
                flashes = false, -- boolean (optional) -> Make the blip flash
                radius = 0, -- number (optional) -> Create a radius blip instead of a normal one
            }
        }
        TriggerServerEvent('rcore_dispatch:server:sendAlert', data)
    elseif Config.dispatch == "sonoran_cad" then
        local pos = GetEntityCoords(PlayerPedId())
        local s1, s2 = GetStreetNameAtCoord(pos.x, pos.y, pos.z)
        local street1 = GetStreetNameFromHashKey(s1)
        local street2 = GetStreetNameFromHashKey(s2)
        local streetLabel = street1
        if street2 ~= nil then
            streetLabel = streetLabel .. ' ' .. street2
        end
        TriggerServerEvent('SonoranScripts::Call911', 'Bystander', streetLabel, 'A silent alarm has been triggered at ' .. streetLabel .. '.', exports['nearest-postal']:getPostal(), nil)
    end
end

--This event send to all police players
RegisterNetEvent('vaultheist:client:policeAlert', function(targetCoords)
    ShowNotification(Strings['police_alert'])
    local alpha = 250
    local blip = AddBlipForRadius(targetCoords.x, targetCoords.y, targetCoords.z, 50.0)

    SetBlipHighDetail(blip, true)
    SetBlipColour(blip, 1)
    SetBlipAlpha(blip, alpha)
    SetBlipAsShortRange(blip, true)

    while alpha ~= 0 do
        Citizen.Wait(500)
        alpha = alpha - 1
        SetBlipAlpha(blip, alpha)

        if alpha == 0 then
            RemoveBlip(blip)
            return
        end
    end
end)

madCore.createBlip = function(coords, name)
    local blip = AddBlipForCoord(coords)
    SetBlipSprite(blip, 1)
    SetBlipColour(blip, 5)
    SetBlipScale(blip, 0.9)
    SetBlipAsShortRange(blip, false)
    BeginTextCommandSetBlipName('STRING')
    AddTextComponentString(name)
    EndTextCommandSetBlipName(blip)
    SetBlipRoute(blip, true)
    return blip
end

madCore.TriggerCallback = function(cbName, cb, data)
    if Config.framework.name == 'ESX' then
        Framework.TriggerServerCallback(cbName, function(data)
            if cb then cb(data) else return data end
        end, data)
    elseif Config.framework.name == 'QB' then
        Framework.Functions.TriggerCallback(cbName, function(data)
            if cb then cb(data) else return data end
        end, data)
    end
end

madCore.getPhrase = function(str)
    return Strings[str] or ('locale not found: %s'):format(str)
end

madCore.requestModel = function(model)
    if HasModelLoaded(model) then
        return
    end

    RequestModel(model)
    while not HasModelLoaded(model) do
        Citizen.Wait(10)
    end
end

madCore.requestAnim = function(animDict)
    if HasAnimDictLoaded(animDict) then
        return
    end
    RequestAnimDict(animDict)
    while not HasAnimDictLoaded(animDict) do
        Citizen.Wait(10)
    end
end

madCore.loadPtfxAsset = function(ptfx)
    while not HasNamedPtfxAssetLoaded(ptfx) do
        RequestNamedPtfxAsset(ptfx)
        Citizen.Wait(50)
    end
end

madCore.getClosestVehicles = function(coords, maxDistance, ignoreEntities)
    local ped = PlayerPedId()
    ignoreEntities = ignoreEntities and ignoreEntities or {}
    coords = coords and (type(coords) == 'table' and vec3(coords.x, coords.y, coords.z) or coords) or GetEntityCoords(ped)
    local vehicles = GetGamePool('CVehicle')
    local maxDistance = maxDistance or 10
    local closestVehicles = {}
    for i = 1, #vehicles, 1 do
        local v = vehicles[i]
        if not ignoreEntities[v] then
            local vehicleCoords = GetEntityCoords(v)
            if maxDistance >= #(vehicleCoords - coords) then
                closestVehicles[#closestVehicles + 1] = v
            end
        end
    end
    return closestVehicles
end

madCore.getClosestVehicle = function(coords)
    local ped = PlayerPedId()
    ignoreEntities = ignoreEntities and ignoreEntities or {}
    coords = coords and (type(coords) == 'table' and vec3(coords.x, coords.y, coords.z) or coords) or GetEntityCoords(ped)
    local vehicles = madCore.getClosestVehicles(coords, 10, ignoreEntities)
    local closestDistance, closestVehicle = false
    for i = 1, #vehicles, 1 do
        local v = vehicles[i]
        if not ignoreEntities[v] then
            local vehicleCoords = GetEntityCoords(v)
            local distance = #(vehicleCoords - coords)
            if not closestDistance or closestDistance > distance then
                closestVehicle = v
                closestDistance = distance
            end
        end
    end
    return closestVehicle, closestDistance
end

loadTextureDict = function(dict, cb)
    if not HasStreamedTextureDictLoaded(dict) then
        RequestStreamedTextureDict(dict)

        while not HasStreamedTextureDictLoaded(dict) do
            Wait(1)
        end
    end

    if cb then cb() end
end

progressBar = function(time, str, cb)
    loadTextureDict('timerbars', function()
        local percent, width = 1700, 0.005
        local w = width * (percent / 100)
        local x = (0.95 - (width * (percent / 100)) / 2) - width / 2

        BeginTextCommandGetWidth('STRING')
        AddTextComponentSubstringPlayerName(str)
        SetTextScale(0.3, 0.3)
        SetTextCentre(true)
        local textWidth = EndTextCommandGetWidth(true)
        CreateThread(function()
            while true do
                percent = percent - (1700 / (time * 100))
                w = width * (percent / 100)
                x = (0.91 - (width * (percent / 100)) / 2) - width / 2
                -- DrawSprite('TimerBars', 'ALL_BLACK_bg', 0.95, 0.95, 0.15, 0.0305, 0.0, 255, 255, 255, 180)
                DrawSprite('timerbars', 'ALL_BLACK_bg', 0.96 - textWidth, 0.95, 0.2 + textWidth, 0.0305, 0.0, 255, 255, 255, 180)
                DrawRect(0.95, 0.95, 0.085, 0.0109, 255, 255, 255, 50)
                DrawRect(x + w, 0.95, w, 0.0109, 255, 255, 255, 255)
                SetTextColour(255, 255, 255, 255)
                SetTextFont(0)
                SetTextScale(0.3, 0.3)
                BeginTextCommandDisplayText('STRING')
                AddTextComponentSubstringPlayerName(str)
                EndTextCommandDisplayText(0.9 - textWidth, 0.938)
                if percent <= 0 then
                    if cb then cb(true) end
                    break
                end
                Wait(0)
            end
            SetStreamedTextureDictAsNoLongerNeeded('timerbars')
        end)
    end)
end

function ShowHelpNotification(text)
    SetTextComponentFormat('STRING')
    AddTextComponentString(text)
    DisplayHelpTextFromStringLabel(0, 0, 1, 50)
end

function ShowNotification(msg)
    QBCore.Functions.Notify(msg)
end

RegisterNetEvent('vaultheist:client:showNotification', function(notify)
    ShowNotification(notify)
end)

setVehicleProperties = function(vehicle, props)
	if DoesEntityExist(vehicle) and props then
        if props.extras then
            for id, enabled in pairs(props.extras) do
                if enabled then
                    SetVehicleExtra(vehicle, tonumber(id), 0)
                else
                    SetVehicleExtra(vehicle, tonumber(id), 1)
                end
            end
        end

        local colorPrimary, colorSecondary = GetVehicleColours(vehicle)
        local pearlescentColor, wheelColor = GetVehicleExtraColours(vehicle)
        SetVehicleModKit(vehicle, 0)
        if props.plate then
            SetVehicleNumberPlateText(vehicle, props.plate)
        end
        if props.plateIndex then
            SetVehicleNumberPlateTextIndex(vehicle, props.plateIndex)
        end
        if props.fuelLevel then
            SetVehicleFuelLevel(vehicle, props.fuelLevel + 0.0)
        end
        if props.dirtLevel then
            SetVehicleDirtLevel(vehicle, props.dirtLevel + 0.0)
        end
        if props.oilLevel then
            SetVehicleOilLevel(vehicle, props.oilLevel)
        end
        if props.color1 then
            if type(props.color1) == "number" then
                ClearVehicleCustomPrimaryColour(vehicle)
                SetVehicleColours(vehicle, props.color1, colorSecondary)
            else
                SetVehicleCustomPrimaryColour(vehicle, props.color1[1], props.color1[2], props.color1[3])
            end
        end
        if props.color2 then
            if type(props.color2) == "number" then
                ClearVehicleCustomSecondaryColour(vehicle)
                SetVehicleColours(vehicle, props.color1 or colorPrimary, props.color2)
            else
                SetVehicleCustomSecondaryColour(vehicle, props.color2[1], props.color2[2], props.color2[3])
            end
        end
        if props.pearlescentColor then
            SetVehicleExtraColours(vehicle, props.pearlescentColor, wheelColor)
        end
        if props.interiorColor then
            SetVehicleInteriorColor(vehicle, props.interiorColor)
        end
        if props.dashboardColor then
            SetVehicleDashboardColour(vehicle, props.dashboardColor)
        end
        if props.wheelColor then
            SetVehicleExtraColours(vehicle, props.pearlescentColor or pearlescentColor, props.wheelColor)
        end
        if props.wheels then
            SetVehicleWheelType(vehicle, props.wheels)
        end
        if props.windowTint then
            SetVehicleWindowTint(vehicle, props.windowTint)
        end
        if props.windowStatus then
            for windowIndex, smashWindow in pairs(props.windowStatus) do
                if not smashWindow then SmashVehicleWindow(vehicle, windowIndex) end
            end
        end
        if props.doorStatus then
            for doorIndex, breakDoor in pairs(props.doorStatus) do
                if breakDoor then
                    SetVehicleDoorBroken(vehicle, tonumber(doorIndex), true)
                end
            end
        end
        if props.neonEnabled then
            SetVehicleNeonLightEnabled(vehicle, 0, props.neonEnabled[1])
            SetVehicleNeonLightEnabled(vehicle, 1, props.neonEnabled[2])
            SetVehicleNeonLightEnabled(vehicle, 2, props.neonEnabled[3])
            SetVehicleNeonLightEnabled(vehicle, 3, props.neonEnabled[4])
        end
        if props.neonColor then
            SetVehicleNeonLightsColour(vehicle, props.neonColor[1], props.neonColor[2], props.neonColor[3])
        end
        if props.headlightColor then
            SetVehicleHeadlightsColour(vehicle, props.headlightColor)
        end
        if props.interiorColor then
            SetVehicleInteriorColour(vehicle, props.interiorColor)
        end
        if props.wheelSize then
            SetVehicleWheelSize(vehicle, props.wheelSize)
        end
        if props.wheelWidth then
            SetVehicleWheelWidth(vehicle, props.wheelWidth)
        end
        if props.tyreSmokeColor then
            SetVehicleTyreSmokeColor(vehicle, props.tyreSmokeColor[1], props.tyreSmokeColor[2], props.tyreSmokeColor[3])
        end
        if props.modSpoilers then
            SetVehicleMod(vehicle, 0, props.modSpoilers, false)
        end
        if props.modFrontBumper then
            SetVehicleMod(vehicle, 1, props.modFrontBumper, false)
        end
        if props.modRearBumper then
            SetVehicleMod(vehicle, 2, props.modRearBumper, false)
        end
        if props.modSideSkirt then
            SetVehicleMod(vehicle, 3, props.modSideSkirt, false)
        end
        if props.modExhaust then
            SetVehicleMod(vehicle, 4, props.modExhaust, false)
        end
        if props.modFrame then
            SetVehicleMod(vehicle, 5, props.modFrame, false)
        end
        if props.modGrille then
            SetVehicleMod(vehicle, 6, props.modGrille, false)
        end
        if props.modHood then
            SetVehicleMod(vehicle, 7, props.modHood, false)
        end
        if props.modFender then
            SetVehicleMod(vehicle, 8, props.modFender, false)
        end
        if props.modRightFender then
            SetVehicleMod(vehicle, 9, props.modRightFender, false)
        end
        if props.modRoof then
            SetVehicleMod(vehicle, 10, props.modRoof, false)
        end
        if props.modEngine then
            SetVehicleMod(vehicle, 11, props.modEngine, false)
        end
        if props.modBrakes then
            SetVehicleMod(vehicle, 12, props.modBrakes, false)
        end
        if props.modTransmission then
            SetVehicleMod(vehicle, 13, props.modTransmission, false)
        end
        if props.modHorns then
            SetVehicleMod(vehicle, 14, props.modHorns, false)
        end
        if props.modSuspension then
            SetVehicleMod(vehicle, 15, props.modSuspension, false)
        end
        if props.modArmor then
            SetVehicleMod(vehicle, 16, props.modArmor, false)
        end
        if props.modKit17 then
            SetVehicleMod(vehicle, 17, props.modKit17, false)
        end
        if props.modTurbo then
            ToggleVehicleMod(vehicle, 18, props.modTurbo)
        end
        if props.modKit19 then
            SetVehicleMod(vehicle, 19, props.modKit19, false)
        end
        if props.modSmokeEnabled then
            ToggleVehicleMod(vehicle, 20, props.modSmokeEnabled)
        end
        if props.modKit21 then
            SetVehicleMod(vehicle, 21, props.modKit21, false)
        end
        if props.modXenon then
            ToggleVehicleMod(vehicle, 22, props.modXenon)
        end
        if props.xenonColor then
            SetVehicleXenonLightsColor(vehicle, props.xenonColor)
        end
        if props.modFrontWheels then
            SetVehicleMod(vehicle, 23, props.modFrontWheels, false)
        end
        if props.modBackWheels then
            SetVehicleMod(vehicle, 24, props.modBackWheels, false)
        end
        if props.modCustomTiresF then
            SetVehicleMod(vehicle, 23, props.modFrontWheels, props.modCustomTiresF)
        end
        if props.modCustomTiresR then
            SetVehicleMod(vehicle, 24, props.modBackWheels, props.modCustomTiresR)
        end
        if props.modPlateHolder then
            SetVehicleMod(vehicle, 25, props.modPlateHolder, false)
        end
        if props.modVanityPlate then
            SetVehicleMod(vehicle, 26, props.modVanityPlate, false)
        end
        if props.modTrimA then
            SetVehicleMod(vehicle, 27, props.modTrimA, false)
        end
        if props.modOrnaments then
            SetVehicleMod(vehicle, 28, props.modOrnaments, false)
        end
        if props.modDashboard then
            SetVehicleMod(vehicle, 29, props.modDashboard, false)
        end
        if props.modDial then
            SetVehicleMod(vehicle, 30, props.modDial, false)
        end
        if props.modDoorSpeaker then
            SetVehicleMod(vehicle, 31, props.modDoorSpeaker, false)
        end
        if props.modSeats then
            SetVehicleMod(vehicle, 32, props.modSeats, false)
        end
        if props.modSteeringWheel then
            SetVehicleMod(vehicle, 33, props.modSteeringWheel, false)
        end
        if props.modShifterLeavers then
            SetVehicleMod(vehicle, 34, props.modShifterLeavers, false)
        end
        if props.modAPlate then
            SetVehicleMod(vehicle, 35, props.modAPlate, false)
        end
        if props.modSpeakers then
            SetVehicleMod(vehicle, 36, props.modSpeakers, false)
        end
        if props.modTrunk then
            SetVehicleMod(vehicle, 37, props.modTrunk, false)
        end
        if props.modHydrolic then
            SetVehicleMod(vehicle, 38, props.modHydrolic, false)
        end
        if props.modEngineBlock then
            SetVehicleMod(vehicle, 39, props.modEngineBlock, false)
        end
        if props.modAirFilter then
            SetVehicleMod(vehicle, 40, props.modAirFilter, false)
        end
        if props.modStruts then
            SetVehicleMod(vehicle, 41, props.modStruts, false)
        end
        if props.modArchCover then
            SetVehicleMod(vehicle, 42, props.modArchCover, false)
        end
        if props.modAerials then
            SetVehicleMod(vehicle, 43, props.modAerials, false)
        end
        if props.modTrimB then
            SetVehicleMod(vehicle, 44, props.modTrimB, false)
        end
        if props.modTank then
            SetVehicleMod(vehicle, 45, props.modTank, false)
        end
        if props.modWindows then
            SetVehicleMod(vehicle, 46, props.modWindows, false)
        end
        if props.modKit47 then
            SetVehicleMod(vehicle, 47, props.modKit47, false)
        end
        if props.modLivery then
            SetVehicleMod(vehicle, 48, props.modLivery, false)
            SetVehicleLivery(vehicle, props.modLivery)
        end
        if props.modKit49 then
            SetVehicleMod(vehicle, 49, props.modKit49, false)
        end
        if props.liveryRoof then
            SetVehicleRoofLivery(vehicle, props.liveryRoof)
        end
	end
end
