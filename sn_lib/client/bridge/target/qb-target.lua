if Config.target ~= 'qb-target' then return end
local qb_target = exports['qb-target']

function convertTargetOptions(options)
    for i,data in pairs(options) do
        options[i].action = data.onSelect
    end
    return options
end

function disableTarget(boolean)
    qb_target:AllowTargeting(not boolean)
end

function addTargetEntity(entity, options)
    qb_target:AddTargetEntity(entity, {
        options = options,
        distance = 2.5,
    })
end

function addTargetBox(id, coords, size, options)
    qb_target:AddBoxZone(id, coords.xyz, size.x, size.y, {
        name = id,
        heading = coords.w,
        debugPoly = Config.debug,
        minZ = coords.z - size.z/2,
        maxZ = coords.z + size.z/2,
    }, {
        options = options,
        distance = 2.5,
    })
    return id
end

function addTargetModel(models, options)
    qb_target:AddTargetModel(models, {
        options = options,
        distance = 2.0,
    })
end

function addTargetGlobalPlayer(options)
    qb_target:AddGlobalPlayer({
        options = options,
        distance = 2.5,
    })
end

function addTargetGlobalObject(options)
    qb_target:AddGlobalObject({options = options})
end

function removeTargetZone(id)
   qb_target:RemoveZone(id)
end

function removeTargetModel(models, options)
    qb_target:RemoveTargetModel(models, options)
end

function removeTargetGlobalPlayer(targetID)
    qb_target:RemoveGlobalPlayer(targetID)
end

function removeTargetGlobalObject(options)
    qb_target:RemoveGlobalObject(options)
end