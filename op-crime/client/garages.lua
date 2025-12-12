registeredGaragesLocations = {}
isTowing = false
isInGarage = false

function deleteBlipsGarage()
    if blips.crimeGarages then
        for k, v in pairs(blips.crimeGarages) do 
            RemoveBlip(v)
        end
    end
    blips.crimeGarages = {}
end

function reloadGarages()
    if Config.Misc.disableGarage then return end
    if Config.GarageDisableMarker() then return end
    deleteBlipsGarage()

    if type(Garages) ~= "table" then
        print('[error] - Garages type is not table!! (garages.lua:11) ', type(Garages))
    else
        for k, v in pairs(Garages) do
            local coords = vector3(
                tonumber(v.coords.x),
                tonumber(v.coords.y),
                tonumber(v.coords.z)
            )

            local additionalData = {
                name = "garage_" .. v.index,
                label = TranslateIt('target_garage'),
                icon = TranslateIt('target_garage_icon')
            }

            if Config.Blips.ShowBlipsOnMap then
                blips.crimeGarages[tostring(v.index)] = SH.addBlip(coords, Config.Blips.Garage.blipId, Config.Blips.Garage.blipColor, TranslateIt('blip_label_sharedGarage'))
            end

            registeredGaragesLocations[tostring(v.index)] = SH.MarkNewCoords(coords, true, {}, false, function()
            end, function()
                openOrgGarage(v.index) 
            end, additionalData)
        end
    end
end

RegisterNetEvent('op-crime:createGarage')
AddEventHandler('op-crime:createGarage', function(garageData)
    if Config.Misc.disableGarage then return end
    if Config.GarageDisableMarker() then return end

    local found = false
    local newGarages = {}
    for k, v in pairs(Garages) do
        if v.index == garageData.index then
            found = true
            table.insert(newGarages, garageData)
        else 
            table.insert(newGarages, v)
        end
    end

    if not found then 
        table.insert(newGarages, garageData)
    end
    Garages = newGarages

    local coords = vector3(
        tonumber(garageData.coords.x),
        tonumber(garageData.coords.y),
        tonumber(garageData.coords.z)
    )

    local additionalData = {
        name = "garage_" .. garageData.index,
        label = TranslateIt('target_garage'),
        icon = TranslateIt('target_garage_icon')
    }

    if Config.Blips.ShowBlipsOnMap then
        blips.crimeGarages[tostring(garageData.index)] = SH.addBlip(coords, Config.Blips.Garage.blipId, Config.Blips.Garage.blipColor, TranslateIt('blip_label_sharedGarage'))
    end
        
    registeredGaragesLocations[tostring(garageData.index)] = SH.MarkNewCoords(coords, true, {}, false, function()
    end, function()
        openOrgGarage(garageData.index) 
    end, additionalData)
end)

RegisterNetEvent('op-crime:updateGarage')
AddEventHandler('op-crime:updateGarage', function(garageData)
    if Config.Misc.disableGarage then return end
    if Config.GarageDisableMarker() then return end
    SH.RemoveMarkedCoords(registeredGaragesLocations[tostring(garageData.index)])

    if blips.crimeGarages[tostring(garageData.index)] then
        SetBlipDisplay(blips.crimeGarages[tostring(garageData.index)], 0)
        RemoveBlip(blips.crimeGarages[tostring(garageData.index)])
    
        blips.crimeGarages[tostring(garageData.index)] = nil
    end

    TriggerEvent('op-crime:createGarage', garageData)
end)

RegisterNetEvent('op-crime:deleteGarage')
AddEventHandler('op-crime:deleteGarage', function(garageData)
    if Config.Misc.disableGarage then return end
    if Config.GarageDisableMarker() then return end
    if blips.crimeGarages[tostring(garageData.index)] then
        SetBlipDisplay(blips.crimeGarages[tostring(garageData.index)], 0)
        RemoveBlip(blips.crimeGarages[tostring(garageData.index)])
        blips.crimeGarages[tostring(garageData.index)] = nil
    end
    SH.RemoveMarkedCoords(registeredGaragesLocations[tostring(garageData.index)])
end)

function openOrgGarage(location) 
    if Config.Misc.disableGarage then return end
    if Config.GarageDisableMarker() then return end
    if playerOrganisationData.isInOrg then
        SH.CheckPermission("garage_access", function(canOpen)
            if not canOpen then
                return sendNotify(TranslateIt('garage_no_permissions'), "error", 5)
            end

            if Config.GarageScript == "none" then
                Fr.TriggerServerCallback('op-crime:getOrganisationsObject', function(organisations)
                    if location then
                        canOpen = organisations[tostring(playerOrganisationData.jobId)].upgrades.garageStatus
                    end

                    if canOpen then
                        local playerPed = PlayerPedId()
                        local vehicle = GetVehiclePedIsUsing(playerPed)
                        if IsPedInAnyVehicle(playerPed) then
                            hideCurrentVehicle()
                        else
                            local newVehiclesTable = {}
                            isInGarage = true
                            if type(organisations[tostring(playerOrganisationData.jobId)].vehicles) ~= "table" then
                                print('[error] - type is not table!! (garages.lua:135) ', type(organisations[tostring(playerOrganisationData.jobId)].vehicles))
                            else
                                for k, v in pairs(organisations[tostring(playerOrganisationData.jobId)].vehicles) do 
                                    local object = {
                                        label = v.label,
                                        plate = v.plate,
                                        state = v.state,
                                        img = v.img,
                                        isTowing = v.isTowing or false
                                    }
                                    table.insert(newVehiclesTable, object)
                                end
                            end

                            SendReactMessage('setGarageData', {vehicles = newVehiclesTable})
                            CurrentFrame = "setGarageMenuVisible"
                            SendReactMessage('setGarageMenuVisible', true)
                            SetNuiFocus(true, true)
                        end
                    else
                        return sendNotify(TranslateIt('garage_no_upgrade'), "error", 5)
                    end
                end, playerOrganisationData.jobId)
            else
                openGangGarage()
            end
        end)
    end
end

RegisterNUICallback('takeOutVehicle', function(data, cb)
    print('Taking out vehicle')
    spawnCar(data.vehicleData.plate) 
    cb(true)
end)

RegisterNUICallback('impoundVehicle', function(data, cb)
    towCar(data.vehicleData.plate)
    cb(true)
end)

function spawnCar(plate) 
    if Config.Misc.disableGarage then return end
    if Config.GarageDisableMarker() then return end
    if playerOrganisationData.isInOrg then
        Fr.TriggerServerCallback('op-crime:takeOutCar', function(vehicleData)
            if vehicleData then
                local playerPed = PlayerPedId()
                local coords = GetEntityCoords(playerPed)
                local heading = GetEntityHeading(playerPed)
                Fr.SpawnVehicle(vehicleData.model, coords,
                heading, true, function(vehicle)
                    if not DoesEntityExist(vehicle) then
                        print("Failed to spawn vehicle for plate: ", plate)
                        return
                    end

                    SetEntityAlpha(vehicle, 0, false)
                    SetVehicleOnGroundProperly(vehicle)
                    SetVehicleDoorsLocked(vehicle, 0)

                    local vehicleEncode = vehicleData.vehicle
                    TaskWarpPedIntoVehicle(playerPed, vehicle, -1)
                    if type(vehicleEncode) == "string" then
                        vehicleEncode = json.decode(vehicleEncode)
                    end

                    if vehicleEncode then
                        Fr.SetVehicleProperties(vehicle, vehicleEncode)
                    else
                        print('No vehicle encode!')
                        print(vehicleEncode)
                    end

                    SetNuiFocus(false, false)
                    SendReactMessage(CurrentFrame, false)

                    SetVehicleNumberPlateText(vehicle, vehicleData.plate)

                    setFuel(vehicle, vehicleEncode.fuelLevel)
                    giveKeys(vehicle, vehicleData.model, vehicleData.plate)

                    SH.fadeInEntity(vehicle, FALSE)

                    local networkid = NetworkGetNetworkIdFromEntity(vehicle)

                    if networkid then
                        TriggerServerEvent("op-crime:removeCarFromParking", plate, networkid, playerOrganisationData.jobId)
                    else
                        print("Failed to remove car from parking. Invalid network ID for plate: ", plate)
                    end

                end)
            end
        end, plate)
    end
end

function hideCurrentVehicle()
    if Config.Misc.disableGarage then return end
    if Config.GarageDisableMarker() then return end
    local playerPed = GetPlayerPed(-1)
    local vehicle = GetVehiclePedIsIn(playerPed, false)

    if vehicle == 0 or not DoesEntityExist(vehicle) then
        print("No valid vehicle detected or vehicle does not exist.")
        return
    end

    local vehicleProps = Fr.GetVehicleProperties(vehicle)
    if not vehicleProps then
        print("Failed to get vehicle properties.")
        return
    end

    local vehicleProps = Fr.GetVehicleProperties(vehicle)
    local plate = vehicleProps.plate
    local vehfuel = getFuel(vehicle)
    vehicleProps.fuelLevel = vehfuel
    local modelHash = GetEntityModel(vehicle)

    if Config.Debug then
        if type(vehicleProps) == "table" then
            print("Vehicle data: " .. json.encode(vehicleProps))
        else
            print("Vehicle data: " .. tostring(vehicleProps))
        end
        print("Plate: ", plate)
        print("Fuel: ", vehfuel)
        print("ModelHash: ", modelHash)
    end

    TaskLeaveVehicle(PlayerPedId(), vehicle, 1)
    while not IsVehicleSeatFree(vehicle, -1) do
        Wait(100)
    end
    removeKeys(vehicle, modelHash, plate)
    Wait(1000)
    SH.fadeOutEntity(vehicle, false)
    Wait(1000)
    Fr.DeleteVehicle(vehicle)
    TriggerServerEvent('op-crime:hideVehicle', vehicleProps.plate, vehicleProps, playerOrganisationData.jobId)
end

function towCar(plate)
    if Config.Misc.disableGarage then return end
    if Config.GarageDisableMarker() then return end
    if not isTowing then
        Fr.TriggerServerCallback('op-crime:towVehicle', function(id)
                if id == "alreadyTowing" then
                    return sendNotify(TranslateIt('cant_impound'), "error", 5)
                end

                isTowing = true
                if id ~= nil then
                    local entity = NetworkGetEntityFromNetworkId(tonumber(id))
                    sendNotify(TranslateIt('checking_veh'), "info", 5)
                    Citizen.Wait(Config.Misc.TowingTime * 1000)
                    if entity == 0 then
                        TriggerServerEvent('op-crime:updateState', plate, playerOrganisationData.jobId)
                        isTowing = false
                        sendNotify(TranslateIt('veh_impounded', plate), "success", 5)
                    elseif entity ~= 0 and GetVehicleNumberOfPassengers(entity) > 0 then
                        sendNotify(TranslateIt('cant_impound'), "error", 5)
                        isTowing = false
                    else
                        TriggerServerEvent('op-crime:updateState', plate, playerOrganisationData.jobId)
                        sendNotify(TranslateIt('veh_impounded', plate), "success", 5)
                        if entity ~= 0 then
                            Fr.DeleteVehicle(entity)
                        end
                        isTowing = false
                    end
                else
                    sendNotify(TranslateIt('checking_veh'), "info", 5)
                    Citizen.Wait(Config.Misc.TowingTime * 1000)
                    TriggerServerEvent('op-crime:updateState', plate, playerOrganisationData.jobId)
                    isTowing = false
                    sendNotify(TranslateIt('veh_impounded', plate), "success", 5)
                end
        end, plate, playerOrganisationData.jobId)
    end
end