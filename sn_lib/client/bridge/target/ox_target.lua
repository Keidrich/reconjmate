if Config.target ~= 'ox_target' then return end
local ox_target = exports.ox_target

function convertTargetOptions(options)
    for i, option in pairs(options) do
        options[i].groups = option.job or option.gang
    end
    return options
end

function disableTarget(boolean)
    ox_target:disableTargeting(boolean)
end

function addTargetEntity(entity, options)
    ox_target:addLocalEntity(entity, options)
end

function addTargetBox(id, coords, size, options)
    return ox_target:addBoxZone({
        name = id,
        coords = coords.xyz,
        size = size,
        rotation = coords.w,
        debug = Config.debug,
        options = options
    })
end

function addTargetModel(models, options)
    ox_target:addModel(models, options)
end

function addTargetGlobalPlayer(options)
    ox_target:addGlobalPlayer(options)
end

function addTargetGlobalObject(options)
    ox_target:addGlobalObject(options)
end

function removeTargetZone(id)
    ox_target:removeZone(id)
end

function removeTargetModel(models, options)
    ox_target:removeModel(models, options)
end

function removeTargetGlobalPlayer(options)
    ox_target:removeGlobalPlayer(options)
end

function removeTargetGlobalObject(options)
    ox_target:removeGlobalObject(options)
end