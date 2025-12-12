RegisterNetEvent('op-crime:addNewRacketeering', function(data)
    racketeering[tostring(data.index)] = data
    RegisterRacketeering(data)
end)

RegisterNetEvent('op-crime:editedRacketUpdate', function(data)
    racketeering[tostring(data.index)] = data
    RegisterRacketeering(data)
end)

RegisterNetEvent('op-crime:deleteRacketeering', function(index)
    racketeering[tostring(index)] = nil
    deRegisterRacketeering(index)
end)

registeredRacketeerings = {}
registeredRacketeeringsBlips = {}

function RegisterRacketeerings()
    for k, v in pairs(racketeering) do 
        RegisterRacketeering(v)
    end
end

function RegisterRacketeering(data)
    if registeredRacketeerings[tostring(data.index)] then
        SH.RemoveMarkedCoords(registeredRacketeerings[tostring(data.index)])
    end

    if registeredRacketeeringsBlips[tostring(data.index)] then 
        SetBlipDisplay(registeredRacketeeringsBlips[tostring(data.index)], 0)
        RemoveBlip(registeredRacketeeringsBlips[tostring(data.index)])
    end

    registeredRacketeerings[tostring(data.index)] = SH.MarkNewCoords(data.coords, {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
    function()
    end, function()
        racketStore(data.index)
    end, {
        name = "racketeering_" .. data.index,
        label = TranslateIt('racketeergin_target_label'),
        icon = TranslateIt('racketeergin_target_icon')
    })

    registeredRacketeeringsBlips[tostring(data.index)] = SH.addBlip(vec3(tonumber(data.coords.x), tonumber(data.coords.x), tonumber(data.coords.x)), Config.Racketeering.Blip.BlipId, Config.Racketeering.Blip.BlipColor, TranslateIt('blip_label_racketeering', tostring(data.label)))
end

function deRegisterRacketeering(index)
    if registeredRacketeerings[tostring(index)] then
        SH.RemoveMarkedCoords(registeredRacketeerings[tostring(index)])
    end
    if registeredRacketeeringsBlips[tostring(index)] then 
        SetBlipDisplay(registeredRacketeeringsBlips[tostring(index)], 0)
        RemoveBlip(registeredRacketeeringsBlips[tostring(index)])
    end
    if racketeering[tostring(index)] then racketeering[tostring(index)] = nil end
end

function racketStore(index)
    Fr.TriggerServerCallback('op-crime:racketStore', function(res)
        if res.status == true then 
            sendNotify(TranslateIt('success_store_racket', res.label, res.amount), "success", 5)
        else
            if res.reason == "alreadyracket" then
                sendNotify(TranslateIt('error_store_racket_cooldown', res.time), "error", 5)
            else
                sendNotify(TranslateIt('error_store_racket_notowner'), "error", 5)
            end
        end
    end, index, currentTurf)
end