if Link.dispatch.system ~= 'standalone' then return end

function SendDispatchMessage(data)
    local dispatchData = {
        title = data.message or "Unknown",
        code = data.code or "Unknown",
        description = data.description or "No description provided.",
        location = data.location or "Unknown Location",
        sound = "dispatch", 
        x = data.coords.x,
        y = data.coords.y,
        z = data.coords.z,
        type = "Alert",
        blip = {
            radius = 25.0,
            sprite = data.blip.sprite or 60,
            color = data.blip.color or 3,
            scale = data.blip.scale or 1.0,
            length = 1 -- in minutes
        },
        jobs = {
            police = true,
        }
    }

    TriggerServerEvent('kartik-mdt:server:sendDispatchNotification', dispatchData)
end
