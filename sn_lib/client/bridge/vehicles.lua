function getFuel(vehicle)
    if (Config.fuelSystem == 'LegacyFuel' or Config.fuelSystem == 'cdn-fuel' or Config.fuelSystem == 'ps-fuel' or Config.fuelSystem == 'lj-fuel') then
        return exports[Config.fuelSystem]:GetFuel(vehicle)
    end
    return GetVehicleFuelLevel(vehicle) -- ox_fuel/Renewed-Fuel/native
end

function setFuel(vehicle, amount)
    if (Config.fuelSystem == 'LegacyFuel' or Config.fuelSystem == 'cdn-fuel' or Config.fuelSystem == 'ps-fuel' or Config.fuelSystem == 'lj-fuel') then
        exports[Config.fuelSystem]:SetFuel(vehicle, amount)
    elseif Config.fuelSystem == 'Renewed-Fuel' then
        local fuelType = Entity(vehicle).state.fuelType
        exports['Renewed-Fuel']:SetFuel(vehicle, amount, fuelType)
    elseif Config.fuelSystem == 'ox_fuel' then
        Entity(vehicle).state.fuel = amount
    end
end

function giveVehicleKeys(vehicle, plate)
    if Config.vehicleKeys == 'Renewed-Vehiclekeys' then
        exports['Renewed-Vehiclekeys']:addKey(plate)
    end
end

function removeVehicleKeys(vehicle, plate)
    if Config.vehicleKeys == 'Renewed-Vehiclekeys' then
        exports['Renewed-Vehiclekeys']:removeKey(plate)
    end
end