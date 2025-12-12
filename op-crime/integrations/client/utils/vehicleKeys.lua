function giveKeys(vehicle, model, plate)
    if Config.KeysDependency == "Renewed-Vehiclekeys" then
        exports['Renewed-Vehiclekeys']:addKey(plate)
    end
end

function removeKeys(vehicle, model, plate)
    if Config.KeysDependency == "Renewed-Vehiclekeys" then
        exports['Renewed-Vehiclekeys']:removeKey(plate)
    end
end