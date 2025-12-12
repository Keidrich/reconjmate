gg = gg or {} gg.fuel = gg.fuel or {} gg.keys = gg.keys or {}


-- MARK: Get Fuel
---@param veh number Vehicle Entity Id
gg.fuel.getFuel = function(veh)
    if type(veh) ~= "number" or veh == 0 or not DoesEntityExist(veh) then return end

    if GetResourceState('bigDaddy-Fuel') == 'started' then
        return exports['BigDaddy-Fuel']:GetFuel(veh)
    elseif GetResourceState('cdn-fuel') == 'started' then
        return exports['cdn-fuel']:GetFuel(veh)
    elseif GetResourceState('esx-sna-fuel') == 'started' then
        return exports['esx-sna-fuel']:GetFuel(veh)
    elseif GetResourceState('frkn-fuelstationv4') == 'started' then
        return exports['frkn-fuelstationv4']:GetFuel(veh)
    elseif GetResourceState('lc_fuel') == 'started' then
        return exports['lc_fuel']:GetFuel(veh)
    elseif GetResourceState('LegacyFuel') == 'started' then
        return exports['LegacyFuel']:GetFuel(veh)
    elseif GetResourceState('okokGasStation') == 'started' then
        return exports['okokGasStation']:GetFuel(veh)
    elseif GetResourceState('ox_fuel') == 'started' then
        return Entity(veh).state.fuel
    elseif GetResourceState('ps-fuel') == 'started' then
        return exports['ps-fuel']:GetFuel(veh)
    elseif GetResourceState('qb-fuel') == 'started' then
        return exports['qb-fuel']:GetFuel(veh)
    elseif GetResourceState('qs-fuelstations') == 'started' then
        return exports['qs-fuelstations']:GetFuel(veh)
    elseif GetResourceState('rcore_fuel') == 'started' then
        return exports['rcore_fuel']:GetVehicleFuelLiters(veh)
    elseif GetResourceState('Renewed-Fuel') == 'started' then
        return exports['Renewed-Fuel']:GetFuel(veh)
    elseif GetResourceState('ti_fuel') == 'started' then
        return exports['ti_fuel']:getFuel(veh)
    elseif GetResourceState('x-fuel') == 'started' then
        return exports['x-fuel']:GetFuel(veh)
    else
        return GetVehicleFuelLevel(veh)
    end
end

-- MARK: Set Fuel
---@param veh number Vehicle Entity Id
---@param val number Fuel level
gg.fuel.setFuel = function(veh, val)
    if type(veh) ~= "number" or veh == 0 or not DoesEntityExist(veh) then return end
    if type(val) ~= "number" then val = 100.0 end

    if GetResourceState('cdn-fuel') == 'started' then
        return exports['cdn-fuel']:SetFuel(veh, val)
    end
end

-- MARK: Add Keys
---@param veh number Vehicle Entity Id
gg.keys.AddKeys = function(veh)
    if type(veh) ~= "number" or veh == 0 or not DoesEntityExist(veh) then return end

    local plate = GetVehicleNumberPlateText(veh)
    local model = GetEntityModel(veh)
    local displayName = GetDisplayNameFromVehicleModel(model)

    if GetResourceState('Renewed-Vehiclekeys') == 'started' then
        exports['Renewed-Vehiclekeys']:addKey(plate)
        return true
    end
end

-- MARK: Remove Keys
---@param veh number Vehicle Entity Id
gg.keys.RemoveKeys = function(veh)
    if type(veh) ~= "number" or veh == 0 or not DoesEntityExist(veh) then return end

    local plate = GetVehicleNumberPlateText(veh)
    local model = GetEntityModel(veh)
    local displayName = GetDisplayNameFromVehicleModel(model)

    if GetResourceState('Renewed-Vehiclekeys') == 'started' then
        return exports['Renewed-Vehiclekeys']:removeKey(plate)
    end
end
