function SetVehicleFuel(vehicle, spawnName)
    if not Config.UseFuel then return end

    local vehicleClass = GetVehicleClass(vehicle)
    exports["cdn-fuel"]:SetFuel(vehicle, 100)
end


function cl_GiveVehicleKeys(vehicle, spawnName, model, displayName, plate, vehNetId)
    if Config.KeyGiveSide == "client" then
    print(vehicle, spawnName, model, displayName, plate, vehNetId)

    -- add your exports here
    end
end


