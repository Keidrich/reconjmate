isInLaundry = false
laundryVehicle = nil
lastStop = nil
laundryData = {}
playerOutfit = {}
generatedStopCurrent = nil

moneyLaundryBlip = nil
moneyLaundryAccessPoint = nil


function createMoneyLaundryData()
    if not Config.MoneyLaundry.Disable then
        deleteMoneyLaundryPoints()
        
        if Config.Blips.ShowBlipsOnMap then
            local blipLabel = TranslateIt('moneyLaundryBlip')
            moneyLaundryBlip = SH.addBlip(Config.MoneyLaundry.laundryMisc.location.xyz, Config.Blips.MoneyLaundry.blipId, Config.Blips.MoneyLaundry.blipColor, blipLabel)
        end

        local laundryPed = Config.MoneyLaundry.Ped
        laundryPed.heading = Config.MoneyLaundry.laundryMisc.location.w

        moneyLaundryAccessPoint = SH.MarkNewCoords(Config.MoneyLaundry.laundryMisc.location, {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, laundryPed,
            function()
                -- Nothing 
            end, function()
                openLaundryBox()
            end, {
                name = "moneyLaundry",
                label = TranslateIt('target_moneyLaundryLabel'),
                icon = TranslateIt('target_moneyLaundryIcon')
        })
    end
end

function deleteMoneyLaundryPoints()
    if moneyLaundryAccessPoint then 
        SH.RemoveMarkedCoords(moneyLaundryAccessPoint)
        moneyLaundryAccessPoint = nil
    end
    if moneyLaundryBlip then 
        RemoveBlip(moneyLaundryBlip)
        moneyLaundryBlip = nil
    end
end

Citizen.CreateThread(function()
    while Framework == nil do Wait(5) end

    while true do 
        local sleep = 5000
        if generatedStopCurrent and isInLaundry then
            local ped = PlayerPedId()
            local coords = vec3(generatedStopCurrent.coords.x, generatedStopCurrent.coords.y, generatedStopCurrent.coords.z)
            local playerCoords = GetEntityCoords(ped)
            local dist = #(coords - playerCoords)

            if dist < 35.0 then
                sleep = 0

                if coords then 
                    local tick = GetGameTimer() / 500.0
                    local offsetZ = math.sin(tick) * 0.5

                    DrawMarker(3, coords.x, coords.y, coords.z + 3 + offsetZ, 0.0, 0.0, 0.0, 0.0, 180.0, 0.0, 2.0, 2.0, 2.0, 255, 255, 255, 50, false, true, 2, nil, nil, false)
                end
            end
        end
        Wait(sleep)
    end
end)

function openLaundryBox()
    if not Config.MoneyLaundry.Disable then
        if playerOrganisationData.isInOrg then
            Fr.TriggerServerCallback('op-crime:getOrganisationsObject', function(organisations)
                if organisations[tostring(playerOrganisationData.jobId)].upgrades.moneyLaundryStatus then
                    if not isInLaundry then
                        Fr.TriggerServerCallback('op-crime:getPlayerMoneyForLaundry', function(dirtyMoney)

                            if tonumber(dirtyMoney) == 0 then
                                return sendNotify(TranslateIt('noDirtyMoney'), "error", 5)
                            end

                            if Config.LaundryClothing.enable then
                                getPlayerClothes(function(outfit)
                                    playerOutfit = outfit
                                end)

                                setPlayerClothes(Config.LaundryClothing.playerOutFit)
                            end
                            isInLaundry = true
                            local coords = vec3(Config.MoneyLaundry.laundryMisc.vehicleSpawnCoords.x, Config.MoneyLaundry.laundryMisc.vehicleSpawnCoords.y, Config.MoneyLaundry.laundryMisc.vehicleSpawnCoords.z)
                            
                            local modelHash = (type(Config.MoneyLaundry.laundryMisc.vehicleModel) == 'number' and Config.MoneyLaundry.laundryMisc.vehicleModel or joaat(Config.MoneyLaundry.laundryMisc.vehicleModel))
                            if not HasModelLoaded(modelHash) and IsModelInCdimage(modelHash) then
                                RequestModel(modelHash)
                        
                                while not HasModelLoaded(modelHash) do
                                    Wait(100)
                                end
                            end

                            local vehicle = CreateVehicle(modelHash, coords.x, coords.y, coords.z, Config.MoneyLaundry.laundryMisc.vehicleSpawnCoords.w, true, false)

                            if not DoesEntityExist(vehicle) then return print('Vehicle not exist') end
                            laundryVehicle = vehicle

                            sendNotify(TranslateIt('startedLaundry'), "success", 5)
            
                            SetEntityAlpha(vehicle, 0, false)
                            SetVehicleOnGroundProperly(vehicle)
                            SetVehicleDoorsLocked(vehicle, 0)
                            SetVehicleHasBeenOwnedByPlayer(vehicle, true)
                            SetVehicleNeedsToBeHotwired(vehicle, false)
                            SetVehRadioStation(vehicle, 'OFF')        

                            local vehicleProps = Fr.GetVehicleProperties(vehicle)
                            
                            setFuel(vehicle, 100.0)
                            giveKeys(vehicle, Config.MoneyLaundry.laundryMisc.vehicleModel, vehicleProps.plate)
                            
                            local playerPed = PlayerPedId()
                            TaskWarpPedIntoVehicle(playerPed, vehicle, -1)

                            SH.fadeInEntity(vehicle, false)

                            laundryData = {
                                moneyToLaundry = tonumber(dirtyMoney),
                                laundryPerStop = Config.MoneyLaundry.laundryAmountPerOneStop,
                                laundryPercentage = Config.MoneyLaundry.laundryPercentage,
                                laundredMoney = 0,
                            }

                            local laundryStepsTotal, laundryStepsDone = countThis()

                            laundryData.laundryStepsTotal = laundryStepsTotal
                            laundryData.laundryStepsDone = laundryStepsDone

                            SendReactMessage('setmoneyLaundry', laundryData)
                            SendReactMessage("setLaundryVisible", true)

                            setupStop()
                        end)
                    else
                        laundryBackAtStation()
                    end
                else
                    sendNotify(TranslateIt('laundry_no_upgrade'), "error", 5)
                end
            end, playerOrganisationData.jobId)
        end
    end
end

stopBlip = nil
stopBlip2 = nil
stopRegister = nil

function laundryBackAtStation()
    if Config.LaundryClothing.enable then
        setPlayerClothes(playerOutfit)
    end
    laundryEnd() 

    local playerPed = PlayerPedId()
    TaskLeaveVehicle(playerPed, laundryVehicle, 1)
    SH.fadeOutEntity(laundryVehicle, false)
    removeKeys(laundryVehicle, Config.MoneyLaundry.laundryMisc.vehicleModel, plate)
    Wait(1200)
    local plate = GetVehicleNumberPlateText(laundryVehicle)
    Fr.DeleteVehicle(laundryVehicle)

    sendNotify(TranslateIt('laundryVehReturned'), "success", 5)
    isInLaundry = false
    laundryVehicle = nil
end

function setupStop()
    local generatedStop = generateStop()
    generatedStopCurrent = generatedStop

    if stopBlip then
        SetBlipDisplay(stopBlip, 0)
        RemoveBlip(stopBlip)
    end

    if stopBlip2 then
        SetBlipDisplay(stopBlip2, 0)
        RemoveBlip(stopBlip2)
    end

    if stopRegister then
        SH.RemoveMarkedCoords(stopRegister)
    end

    stopBlip2 = AddBlipForRadius(generatedStop.coords.x, generatedStop.coords.y, generatedStop.coords.z, Config.Blips.LaundryLocationRadiusBlip.Radius)
    SetBlipColour(stopBlip2, Config.Blips.LaundryLocationRadiusBlip.Color)
    SetBlipAlpha(stopBlip2, Config.Blips.LaundryLocationRadiusBlip.Alpha)

    local blipLabel = TranslateIt('blip_laundryStop')
    stopBlip = SH.addBlip(generatedStop.coords.xyz, Config.Blips.MoneyLaundryLocation.blipId, Config.Blips.MoneyLaundryLocation.blipColor, blipLabel)
    SetBlipAsShortRange(stopBlip, false)

    SetNewWaypoint(generatedStop.coords.x, generatedStop.coords.y)

    stopRegister = SH.MarkNewCoords(generatedStop.coords.xyz, {type = 6, size = vec3(5.0, 5.0, 5.0), color = Config.Misc.zoneColor}, false, false,
    function()
        -- Nothing 
    end, function()
        laundryAtDestination()
    end, {
        name = "moneyLaundry_destinationPoint",
        label = TranslateIt('target_moneyLaundryLabelDestination'),
        icon = TranslateIt('target_moneyLaundryIconDestination')
    })
end

local isLaunderingCurrent = false

function laundryAtDestination()
    local moneyToLaundry = getAmountToLaundryThisStop()
    local playerPed = PlayerPedId()
    local vehicle = GetVehiclePedIsIn(playerPed, true)

    if laundryVehicle ~= vehicle then 
        return sendNotify(TranslateIt('laundry_notInLaundryVeh'), "error", 5)
    end

    if not moneyToLaundry then return end
    if isLaunderingCurrent then return end
    isLaunderingCurrent = true

    Fr.TriggerServerCallback('op-crime:laundryMoney', function()
        laundryData.laundryStepsDone = laundryData.laundryStepsDone + 1
        laundryData.laundredMoney = laundryData.laundredMoney + moneyToLaundry

        if laundryData.laundryStepsDone == laundryData.laundryStepsTotal then
            laundryEnd()
            sendNotify(TranslateIt('laundryEnd'), "success", 5)
        else
            SendReactMessage('setmoneyLaundry', laundryData)
            setupStop()
            sendNotify(TranslateIt('anotherStop'), "success", 5)
        end

        Citizen.CreateThread(function()
            Wait(5000)
            isLaunderingCurrent = false
        end)

    end, moneyToLaundry)
end

function laundryEnd() 
    if stopBlip then
        SetBlipDisplay(stopBlip, 0)
        RemoveBlip(stopBlip)
        stopBlip = nil
    end

    if stopBlip2 then
        SetBlipDisplay(stopBlip2, 0)
        RemoveBlip(stopBlip2)
        stopBlip2 = nil
    end

    if stopRegister then
        SH.RemoveMarkedCoords(stopRegister)
        stopRegister = nil
    end

    laundryData = nil
    generatedStopCurrent = nil

    SetNewWaypoint(Config.MoneyLaundry.laundryMisc.location.x, Config.MoneyLaundry.laundryMisc.location.y)
    SendReactMessage("setLaundryVisible", false)
end

function getAmountToLaundryThisStop()
    if laundryData then
        if laundryData.laundryStepsTotal ~= laundryData.laundryStepsDone then
            local isLastStop = laundryData.laundryStepsTotal - laundryData.laundryStepsDone

            if isLastStop == 1 then
                return tonumber(laundryData.moneyToLaundry) - tonumber(laundryData.laundredMoney)
            else
                return Config.MoneyLaundry.laundryAmountPerOneStop 
            end
        else
            return false
        end
    else
        return false
    end
end

function generateStop()
    local stopsList = Config.MoneyLaundry.laundryLocations
    if #stopsList == 0 then return nil end

    local randomIndex = math.random(1, #stopsList)
    local randomStop = stopsList[randomIndex]

    if randomStop.coords == lastStop then
        return generateStop()
    end

    lastStop = randomStop.coords
    return randomStop
end

function countThis()
    local laundryPerStop = Config.MoneyLaundry.laundryAmountPerOneStop
    
    local moneyToLaundry = laundryData.moneyToLaundry
    local laundredMoney = laundryData.laundredMoney

    local laundryStepsTotal = math.ceil(moneyToLaundry / laundryPerStop)
    local laundryStepsDone = math.floor(laundredMoney / laundryPerStop)
    
    if moneyToLaundry == laundredMoney or moneyToLaundry < laundredMoney then
        laundryStepsDone = laundryStepsTotal
    end

    return laundryStepsTotal, laundryStepsDone
end

RegisterCommand('getmyoutfit', function()
    getPlayerClothes(function(outfit)
        print(json.encode(outfit))
    end)
end)