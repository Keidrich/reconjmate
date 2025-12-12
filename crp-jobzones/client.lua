local createdZones = {}

for _, zone in ipairs(Config.Zones) do
    createdZones[#createdZones+1] = lib.zones.poly({
        points = zone.points,
        name = zone.name,
        onEnter = function ()
            if (QBX.PlayerData.job.name == zone.job) and not QBX.PlayerData.job.onduty then TriggerServerEvent("QBCore:ToggleDuty") end
        end,
        onExit = function ()
            if (QBX.PlayerData.job.name == zone.job) then TriggerServerEvent("QBCore:ToggleDuty") end
        end,
        thickness = zone.thickness,
    })
end

AddEventHandler('onResourceStop', function(resourceName)
    if resourceName == GetCurrentResourceName() then
        for _, zone in ipairs(createdZones) do
            zone:remove()
        end
    end
end)