local fuelEvent = nil

function RefuelVehicle(vehicle)
    if GetResourceState('ox_fuel') ~= 'started' then
      exports[fuelEvent]:SetFuel(vehicle, 100)
      return
    elseif GetResourceState('ox_fuel') == 'started' then
      Entity(vehicle).state.fuel = 100.0
      return
    end
    print('ERROR: No Fuel Resource Detected')
    fuelEvent = nil
end

function CustomVehicleFunction(vehicle, model)
    if model == "policet" then
        -- Custom Vehicle Function Here
    elseif model == "pbus" then
        -- Custom Vehicle Function Here
    elseif model == "police" then
        -- Custom Vehicle Function Here
    elseif model == "riot" then
        -- Custom Vehicle Function Here
    end
end

CreateThread(function()
    if GetResourceState('LegacyFuel') == 'started' then
       fuelEvent = 'LegacyFuel'
       return
    end
    if GetResourceState('cdn-fuel') == 'started' then
      fuelEvent = 'cdn-fuel'
      return
    end
    if GetResourceState('BigDaddy-Fuel') == 'started' then
      fuelEvent = 'BigDaddy-Fuel'
      return
    end
    if GetResourceState('ps-fuel') == 'started' then
      fuelEvent = 'ps-fuel'
      return
    end
    if GetResourceState('okokGasStation') == 'started' then
      fuelEvent = 'okokGasStation'
      return
    end
    if GetResourceState('lc_fuel') == 'started' then
        fuelEvent = 'lc_fuel'
        return
    end
end)

function Notify(text, type, time)
    if Config.Notify == "ox_lib" then
        lib.notify({
            description = text,
            type = type,
            duration = time
        })
    end
end

function ResetClothing()
    ExecuteCommand("reloadskin")
end

function CallPolice(message)
    local player = PlayerPedId()
    local pCoords = GetEntityCoords(player)

    local dispatchData = {
        title = "PRISON ESCAPE ALERT",
        code = "10-71",
        description = message,
        location = "Bolingbroke Penitentiary",
        sound = "dispatch", 
        x = pCoords.x,
        y = pCoords.y,
        z = pCoords.z,
        type = "Alert",
        blip = {
            radius = 25.0,
            sprite = 161,
            color = 1,
            scale = 1.2,
            length = 5
        },
        jobs = {
            police = true,
        }
    }

    TriggerServerEvent('kartik-mdt:server:sendDispatchNotification', dispatchData)
end

function GiveKeys(plate)
    if Config.VehicleKeys == 'Renewed-Vehiclekeys' then
        exports['Renewed-Vehiclekeys']:addKey(plate)
    end
end

function WorkoutMinigame(info)
    local success = lib.skillCheck({'medium'}, {'w', 'a', 's', 'd'})
    if success then
        TriggerEvent("DHS-PrisonSim:client:WorkoutSuccess", info)
    else
        TriggerEvent("DHS-PrisonSim:client:WorkoutFailed")
    end
end

function GateDoorMinigame()
    local success = lib.skillCheck({'easy', 'easy', 'easy', 'easy'}, {'w', 'a', 's', 'd'})
    if success then
        return true
    else
        return false
    end
end

function CustomMedicalFunction()
    if Config.MedicalSystem == 'wasabi' then
        exports.wasabi_ambulance:clearPlayerInjury(clearVitals)
        exports.wasabi_ambulance:healTarget()
    end
end

function OnConvoyStart()
    -- Triggers When The Convoy Starts
end

function PrisonerInConvoyVehicle()
    -- Probabaly Some Seatbelt Function or Something
end

function OnConvoyEnd()
    -- Triggers When The Convoy Ends
end

function OnPrisonerSentenced(prisonerId,sentenceTime)
    print("Prisoner: " .. prisonerId .. " Sentenced For: " .. sentenceTime .. " Minutes")
    -- Triggers When The Prisoner Is Sentenced
end

RegisterNetEvent("DHS-PrisonSim:client:UsePayphone", function()
    if Config.Phone == "lb-phone" then
        local phoneNumber = lib.inputDialog("Enter Phone Number", {
            { type = "input", label = "Phone Number", default = "1234567890" }
        })
        if phoneNumber then
            TriggerServerEvent("DHS-PrisonSim:server:UsePayphoneLB", phoneNumber)
        end
    elseif Config.Phone == "custom" then
        -- Custom Phone Function Here
    end
end)

RegisterNetEvent("DHS-PrisonSim:client:MedicalEvent", function()
    if Config.UseBuiltInMedicalSystem then
        TriggerEvent("DHS-PrisonSim:client:PrisonHealthCare")
    else
        TriggerEvent("DHS-PrisonSim:client:CustomMedicalFunction")
    end
end)

if Config.AlternateObjectTurnIn == 'radial' then
    if Config.RadialMenu == "qb-radialmenu" then
        RegisterNetEvent('qb-radialmenu:client:onRadialmenuOpen', function()
            local ped = cache.ped
            MenuItemId1 = exports['qb-radialmenu']:AddOption({
                id = 'deposit_work_objects',
                title = Config.Lang.radialmenu.depositWorkObjects,
                icon = 'fas fa-box',
                type = 'client',
                event = 'DHS-PrisonSim:server:DepositWorkObjects',
                shouldClose = true
            }, MenuItemId1)
        end)
    else
        if Config.RadialMenu == "ox_lib" then
            lib.addRadialItem({
                {
                    id = 'deposit_work_objects',
                    label = Config.Lang.radialmenu.depositWorkObjects,
                    icon = 'fas fa-box',
                    onSelect = function()
                        TriggerEvent("DHS-PrisonSim:server:DepositWorkObjects")
                    end
                }
            })
        end
    end
end
