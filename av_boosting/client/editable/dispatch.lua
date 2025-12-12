function sendDispatch(vehicle, plates, class) -- Receives vehicle object, plates and class (D, C, B, etc)
    local player = cache.ped
    local playerCoords = GetEntityCoords(player)
    local area = GetLabelText(GetNameOfZone(playerCoords.x, playerCoords.y, playerCoords.z))

    local primary, _ = GetVehicleColours(vehicle)
    local primaryColor = Config.Colors[primary] or "Unknown Color"
    local vehCoords = GetEntityCoords(vehicle)

    local dispatchData = {
        title = "Vehicle Theft",
        code = "10-61",
        description = "A " .. primaryColor .. " " .. class .. "Class vehicle with plate " .. plates .. " has been reported stolen.",
        location = area,
        sound = "dispatch", 
        x = vehCoords.x,
        y = vehCoords.y,
        z = vehCoords.z,
        type = "Alert", -- or "Call"
        vehicle = {
            plate = plates,
            class = class,
            color = primaryColor
        },
        blip = {
            radius = 25.0,
            sprite = 161,
            color = 1,
            scale = 1.2,
            length = 1 -- in minutes
        },
        jobs = {
            police = true
        }
    }

    TriggerServerEvent('kartik-mdt:server:sendDispatchNotification', dispatchData)
end