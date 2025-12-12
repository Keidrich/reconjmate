RegisterNetEvent('op-crime:addNewZone', function(data)
    turf[tostring(data.index)] = data
    CreateZone(data)
end)

RegisterNetEvent('op-crime:editedZoneUpdate', function(data)
    local turfObj = registeredTurfs[tostring(data.index)]

    if turfObj then
        turfObj:destroy()
        turf[tostring(data.index)] = data
        CreateZone(data)
        debugPrint("Updated Turf zone with index:", data.index)
    else
        debugPrint("Unable to delete zone with index:", data.index)
    end
end)

RegisterNetEvent('op-crime:deleteTurfZone', function(index)
    local turfObj = registeredTurfs[tostring(index)]

    if turfObj then
        turfObj:destroy()
        turf[tostring(index)] = nil
        debugPrint("Deleted Turf zone with index:", index)
    else
        debugPrint("Unable to delete zone with index:", index)
    end
end)

registeredTurfs = {}

function destroyTurfs()
    if registeredTurfs then
        for zoneIndex, zoneObj in pairs(registeredTurfs) do
            zoneObj:destroy()
        end
    end

    registeredTurfs = {}
end

function loadTurfs()
    if Config.DisableTurfZones then return end
    destroyTurfs()
    for _, turfZone in pairs(turf) do
        CreateZone(turfZone)
    end
end

currentTurf = nil

function isInTurfZone()
    return currentTurf
end
exports('isInTurfZone', isInTurfZone)

function CreateZone(turfZone)
    local vectors = {}

    for k, v in pairs(turfZone.coordsList) do 
        table.insert(vectors, vector2(tonumber(v.x), tonumber(v.y)))
    end

    registeredTurfs[tostring(turfZone.index)] = PolyZone:Create(vectors, {
        name = "turfzone_" .. turfZone.index,
        debugPoly = Config.Debug
    })

    debugPrint("Created Zone with name:", turfZone.label)

    Citizen.CreateThread(function()
        registeredTurfs[tostring(turfZone.index)]:onPointInOut(PolyZone.getPlayerPosition,
        function(isPointInside, point)
            if isPointInside then
                debugPrint('Entered Turf Zone:', turfZone.index)
                Wait(2000)
                currentTurf = turfZone.index    
                TriggerServerEvent('op-crime:playerEnteredTurf', currentTurf)
                if not Config.DisableEnterNotifications then
                    sendNotify(TranslateIt('entered_turf', turf[tostring(currentTurf)].label), "info", 5) 
                end
            else
                debugPrint('Leaved Turf Zone:', turfZone.index)
                if not Config.DisableEnterNotifications then
                    sendNotify(TranslateIt('leaved_turf', turf[tostring(turfZone.index)].label), "info", 5) 
                end
                currentTurf = nil
                TriggerServerEvent('op-crime:playerLeavedTurf')
            end
        end)
    end)
end

RegisterNetEvent('op-crime:rivalryStarted', function(zoneName, orgLabel)
    sendNotify(TranslateIt('rivalryStarted', orgLabel, zoneName), "info", 10)
end)

RegisterNetEvent('op-crime:turfZoneNotification', function(notifyType, zoneName)
    sendNotify(TranslateIt('turfZones_notify_' .. notifyType, zoneName), "info", 10)
end)