registeredMedicLocations = {}

function deleteBlipsMedic()
    if blips.illegalMedic then
        for k, v in pairs(blips.illegalMedic) do 
            RemoveBlip(v)
        end
    end
    blips.illegalMedic = {}
end

function reLoadMedics()
    if not Config.Medic.Disable then
        deleteBlipsMedic()
        if type(BlackMedic) ~= "table" then
            print('[error] - BlackMedic type is not table!! (blackMedic.lua:6) ', type(BlackMedic))
        else
            for k, v in pairs(BlackMedic) do
                local coords = vector3(
                    tonumber(v.coords.x),
                    tonumber(v.coords.y),
                    tonumber(v.coords.z)
                )
                local PED = Config.Medic.Ped
                PED.heading = v.coords.w

                local additionalData = {
                    name = "medic_" .. v.index,
                    label = TranslateIt('target_medic'),
                    icon = TranslateIt('target_medic_icon')
                }

                if Config.Blips.ShowBlipsOnMap then
                    blips.illegalMedic[tostring(v.index)] = SH.addBlip(coords, Config.Blips.Medic.blipId, Config.Blips.Medic.blipColor, TranslateIt('blip_label_medic'))
                end

                registeredMedicLocations[tostring(v.index)] = SH.MarkNewCoords(coords, true, {}, PED, function()
                end, function()
                    useMedic(v.index) 
                end, additionalData)
            end
        end
    end
end

function deleteGaragesAndMedic()
    for k, v in pairs(registeredMedicLocations) do
        if blips.illegalMedic[k] then
            SetBlipDisplay(blips.illegalMedic[k], 0)
            RemoveBlip(blips.illegalMedic[k])
            blips.illegalMedic[k] = nil
        end
        SH.RemoveMarkedCoords(k)
    end

    for k, v in pairs(registeredGaragesLocations) do
        if blips.crimeGarages[k] then
            SetBlipDisplay(blips.crimeGarages[k], 0)
            RemoveBlip(blips.crimeGarages[k])
            blips.crimeGarages[k] = nil
        end
        SH.RemoveMarkedCoords(k)
    end
end

RegisterNetEvent('op-crime:createMedic')
AddEventHandler('op-crime:createMedic', function(medicData)
    if not Config.Medic.Disable then
        local found = false
        local newMedics = {}
        for k, v in pairs(BlackMedic) do
            if v.index == medicData.index then
                found = true
                table.insert(newMedics, medicData)
            else 
                table.insert(newMedics, v)
            end
        end

        if not found then 
            table.insert(newMedics, medicData)
        end
        BlackMedic = newMedics

        local coords = vector3(
            tonumber(medicData.coords.x),
            tonumber(medicData.coords.y),
            tonumber(medicData.coords.z)
        )
        local PED = Config.Medic.Ped
        PED.heading = medicData.coords.w

        local additionalData = {
            name = "medic_" .. medicData.index,
            label = TranslateIt('target_medic'),
            icon = TranslateIt('target_medic_icon')
        }

        if Config.Blips.ShowBlipsOnMap then
            blips.illegalMedic[tostring(medicData.index)] = SH.addBlip(coords, Config.Blips.Medic.blipId, Config.Blips.Medic.blipColor, TranslateIt('blip_label_medic'))
        end

        registeredMedicLocations[tostring(medicData.index)] = SH.MarkNewCoords(coords, true, {}, PED, function()
        end, function()
            useMedic(medicData.index) 
        end, additionalData)
    end
end)

RegisterNetEvent('op-crime:updateMedic')
AddEventHandler('op-crime:updateMedic', function(medicData)
    if not Config.Medic.Disable then
        SH.RemoveMarkedCoords(registeredMedicLocations[tostring(medicData.index)])

        SetBlipDisplay(blips.illegalMedic[tostring(medicData.index)], 0)
        RemoveBlip(blips.illegalMedic[tostring(medicData.index)])

        blips.illegalMedic[tostring(medicData.index)] = nil

        TriggerEvent('op-crime:createMedic', medicData)
    end
end)

RegisterNetEvent('op-crime:deleteMedic')
AddEventHandler('op-crime:deleteMedic', function(medicData)
    if not Config.Medic.Disable then
        if blips.illegalMedic[tostring(medicData.index)] then
            SetBlipDisplay(blips.illegalMedic[tostring(medicData.index)], 0)
            RemoveBlip(blips.illegalMedic[tostring(medicData.index)])
        
            blips.illegalMedic[tostring(medicData.index)] = nil
        end
        SH.RemoveMarkedCoords(registeredMedicLocations[tostring(medicData.index)])
    end
end)

function useMedic(location) 
    if Config.Medic.Disable then return end
    
    if playerOrganisationData.isInOrg then
        Fr.TriggerServerCallback('op-crime:getOrganisationsObject', function(organisations)
            if organisations[tostring(playerOrganisationData.jobId)].upgrades.blackMedicStatus then
                useProgressBar(TranslateIt('progressbar_medic_header'), Config.Medic.HealingTime * 1000, {}, true, function()
                    TriggerServerEvent('op-crime:revivePlayer', location)
                end, function()
                    
                end)
            else
                sendNotify(TranslateIt('no_illegal_medic'), "error", 5)
            end
        end, playerOrganisationData.jobId)
    end
end