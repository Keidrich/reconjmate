------------------------------------------------------------------
-- TARGETS FUNCTIONS, YOU CAN CONNECT YOUR OWN SYSTEM TO THIS ----
------------------------------------------------------------------


function removeTarget(target)
    if Config.Misc.AccessMethod == "ox-target" then
        exports.ox_target:removeZone(target)
    elseif Config.Misc.AccessMethod == "qb-target" then
        exports['qb-target']:RemoveZone(target)
    end
end

function addTargetTyped(name, coords, size, icon, label, onselect)
    if Config.Misc.AccessMethod == "ox-target" then
        return exports.ox_target:addBoxZone({
            name = name,
            coords = coords,
            size = size,
            options = {
                {
                    icon = icon,
                    label = label,
                    onSelect = function() onselect() end
                }
            }
        })
    elseif Config.Misc.AccessMethod == "qb-target" then
        exports['qb-target']:AddCircleZone(name, coords, size.x, {name = name, debugPoly = false}, {
            options = {
                {icon = icon, label = label, action = function()
                    onselect()
                end}
            }
        })
        return name
    end
end

function removeTargetEntity(data)
    if Config.Misc.AccessMethod == "ox-target" then
        exports.ox_target:removeEntity(data.id)
    elseif Config.Misc.AccessMethod == "qb-target" then
        exports['qb-target']:RemoveTargetEntity(data.id, data.name)
    end
end

function addTargetTypedEntity(name, coords, size, icon, label, onselect, entity)
    if Config.Misc.AccessMethod == "ox-target" then
        local networkId = NetworkGetNetworkIdFromEntity(entity)
        exports.ox_target:addEntity(networkId, {
            icon = icon,
            label = label,
            onSelect = function() onselect() end
        })
        return {name = name, id = networkId}
    elseif Config.Misc.AccessMethod == "qb-target" then
        exports['qb-target']:AddTargetEntity(entity, {
            options = {
                {icon = icon, label = label, action = function()
                    onselect()
                end}
            },
            distance = size.x
        })
        return {name = label, id = entity}
    end
end

function removeTargetPlayer(data)
    if Config.Misc.AccessMethod == "ox-target" then
        exports.ox_target:removeGlobalPlayer(data)
    elseif Config.Misc.AccessMethod == "qb-target" then
        exports['qb-target']:RemoveGlobalPlayer(data)
    end
end

function addTargetPlayer(name, icon, label, onselect)
    if Config.Misc.AccessMethod == "ox-target" then
        exports.ox_target:addGlobalPlayer({
            size = vec3(5.0, 5.0, 5.0),
            icon = icon,
            label = label,
            onSelect = function() onselect() end
        })
        return label
    elseif Config.Misc.AccessMethod == "qb-target" then
        exports['qb-target']:AddGlobalPlayer({
            options = {
                {
                num = 1,
                type = "client",
                icon = icon,
                label = label,
                action = function(entity)
                    onselect()
                end,
                canInteract = function(entity)
                    return IsPedAPlayer(entity)
                end
                }
            },
            distance = 2.5
        })
        return label
    end
end

function addTargetVehicle(name, icon, label, onselect)
    if Config.Misc.AccessMethod == "ox-target" then
        exports.ox_target:addGlobalVehicle({
            size = vec3(5.0, 5.0, 5.0),
            icon = icon,
            label = label,
            onSelect = function() onselect() end
        })
        return label
    elseif Config.Misc.AccessMethod == "qb-target" then
        exports['qb-target']:AddGlobalVehicle({
            options = {
                {
                num = 1,
                type = "client",
                icon = icon,
                label = label,
                action = function(entity)
                    onselect()
                end,
                canInteract = function(entity)
                    return IsPedAPlayer(entity)
                end
                }
            },
            distance = 2.5
        })
        return label
    end
end

function removeTargetVehicle(data)
    if Config.Misc.AccessMethod == "ox-target" then
        exports.ox_target:removeGlobalVehicle(data)
    elseif Config.Misc.AccessMethod == "qb-target" then
        exports['qb-target']:RemoveGlobalVehicle(data)
    end
end