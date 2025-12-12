local wasabi_uikit, uikitFound = GetResourceState('wasabi_uikit'), false
if wasabi_uikit == 'started' or wasabi_uikit == 'starting' then uikitFound = true end

-- Notifications
function WSB.showNotification(title, desc, style, icon, id)
    if GetResourceState('ox_lib') == 'started' then
        if style == 'info' then style = 'inform' end
        exports.ox_lib:notify({
            title = title,
            description = desc or false,
            id = id or false,
            position = 'top-right',
            icon = icon or false,
            duration = 3500,
            type = style or 'inform'
        })
        return
    end                                                     --

    return ShowNotification(title, desc, style, icon, id)
end

RegisterNetEvent('wasabi_bridge:notify', function(title, desc, style, icon, id)
    return WSB.showNotification(title, desc, style, icon, id)
end)

exports('showNotification', WSB.showNotification) -- Export for use in other scripts
