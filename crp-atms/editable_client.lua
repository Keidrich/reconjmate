Framework = nil
PlayerData = {}
madCore = {}

Citizen.CreateThread(function()
    if Config.framework.name == "ESX" then
        while not Framework do
            pcall(function() Framework = exports[Config.framework.scriptName]:getSharedObject() end)
            if not Framework then
                TriggerEvent(Config.framework.eventName, function(library)
                    Framework = library
                end)
            end
            Citizen.Wait(1)
        end
    elseif Config.framework.name == "QB" then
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

madCore.TriggerCallback = function(cbName, cb, data)
    if Config.framework.name == "ESX" then
        Framework.TriggerServerCallback(cbName, function(data)
            if cb then cb(data) else return data end
        end, data)
    elseif Config.framework.name == "QB" then
        Framework.Functions.TriggerCallback(cbName, function(data)
            if cb then cb(data) else return data end
        end, data)
    end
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

madCore.policeAlert = function(coords)
    local area = GetLabelText(GetNameOfZone(coords.x, coords.y, coords.z))

    local dispatchData = {
        title = "ATM Robbery",
        code = "10-33",
        description = "ATM Robbery in Progress",
        location = area,
        sound = "dispatch", 
        x = coords.x,
        y = coords.y,
        z = coords.z,
        type = "Alert",
        blip = {
            radius = 25.0,
            sprite = 161,
            color = 1,
            scale = 1.2,
            length = 2 -- in minutes
        },
        jobs = {
            police = true,
        }
    }

    TriggerServerEvent('kartik-mdt:server:sendDispatchNotification', dispatchData)
end

madCore.getPhrase = function(str)
    return Strings[str] or ('locale not found: %s'):format(str)
end


function ShowHelpNotification(text)
    SetTextComponentFormat("STRING")
    AddTextComponentString(text)
    DisplayHelpTextFromStringLabel(0, 0, 1, 50)
end

function ShowNotification(msg)
    if Config.framework.name == 'ESX' then
        return Framework.ShowNotification(msg)
    elseif Config.framework.name == 'QB' then
        return Framework.Functions.Notify(msg)
    end
end

madCore.getClosestVehicle = function(coords)
    if Config.framework.name == 'ESX' then
        return Framework.Game.GetClosestVehicle(coords)
    elseif Config.framework.name == 'QB' then
        return Framework.Functions.GetClosestVehicle(coords)
    end
end


RegisterNetEvent("atmrobbery:client:showNotification", function(notify)
    ShowNotification(notify)
end)
