local mythicMenus = {}

function addRadialItem(id, data)
    if Config.radial == 'mythic' then
        if mythicMenus[id] then mythicMenus[id].canShow = true return end
        mythicMenus[id] = {canShow = true}
        local mythicRadial = exports['mythic-base']:FetchComponent('Interaction')
        mythicRadial:RegisterMenu(id, data.label, data.icon, function()
            mythicRadial:Hide()
            TriggerEvent(data.event, data)
        end, function()
            return mythicMenus[id].canShow
        end)
    elseif Config.radial == 'ox_lib' then
        data.onSelect = function()
            TriggerEvent(data.event, data)
        end
        exports.ox_lib:addRadialItem(data)
    elseif Config.radial == 'qb-radialmenu' then
        data.title = data.label
        exports['qb-radialmenu']:AddOption(data, id)
    end
end

function removeRadialItem(id)
    if Config.radial == 'mythic' then
        if not mythicMenus[id] then return end
        mythicMenus[id] = {canShow = false}
    elseif Config.radial == 'ox_lib' then
        exports.ox_lib.removeRadialItem(id)
    elseif Config.radial == 'qb-radialmenu' then
        exports['qb-radialmenu']:RemoveOption(id)
    end
end