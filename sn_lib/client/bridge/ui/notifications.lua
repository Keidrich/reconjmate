function notification(text, nType, duration)
    if Config.notification == 'mythic' then
        if nType == 'success' then
            exports['mythic-base']:FetchComponent('Notification'):Success(text, duration) -- why not have a check for type mythic...??
        elseif nType == 'error' then
            exports['mythic-base']:FetchComponent('Notification'):Error(text, duration) -- why not have a check for type mythic...??
        else
            exports['mythic-base']:FetchComponent('Notification'):Standard(text, duration) -- why not have a check for type mythic...??
        end
    elseif Config.notification == 'ox_lib' then
        exports.ox_lib:notify({description = text, duration = duration, type = nType})
    elseif Config.notification == 'qb-core' then
        TriggerEvent('QBCore:Notify', text, nType, duration)
    elseif Config.notification == 'okokNotify' then
        TriggerEvent('okokNotify:Alert', '', text, duration or 5000, nType)
    else 
        SetNotificationTextEntry("STRING")
        AddTextComponentString(text)
        DrawNotification(0,1)
    end
end