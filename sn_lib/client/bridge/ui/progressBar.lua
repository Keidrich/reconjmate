local progressBarResponse = false
local function progressBarWaiting()
    if progressBarResponse == nil then return end
    progressBarResponse = nil
    while progressBarResponse == nil do Wait(0) end
    return progressBarResponse
end

function progressBar(label, duration, useWhileDead, canCancel, disable, animation, prop)
    if Config.progressBar == 'ox_lib' then
        return exports.ox_lib:progressBar({
            duration = duration,
            label = label,
            useWhileDead = useWhileDead,
            canCancel = canCancel,
            disable = disable,
            anim = animation,
            prop = prop,
        })
    elseif Config.progressBar == 'progressbar' then
        if disable then
            if disable.move then disable.disableMovement = true end
            if disable.car then disable.disableCarMovement = true end
            if disable.mouse then disable.disableMouse = true end
            if disable.combat then disable.disableCombat = true end
        end
        if animation then
            if animation.dict then animation.animDict = animation.dict end
            if animation.clip then animation.anim = animation.clip end
            if animation.flag then animation.flags = animation.flag end
            if animation.scenario then animation.task = animation.scenario end
        end
        if prop then
            if prop.pos then prop.coords = prop.pos end
            if prop.rot then prop.rotation = prop.rot end
        end
        exports['progressbar']:Progress({
            name = label:lower(),
            duration = duration,
            label = label,
            useWhileDead = useWhileDead,
            canCancel = canCancel,
            controlDisables = disable,
            animation = animation,
            prop = prop,
        }, function(cancelled)
            if not cancelled then
                progressBarResponse = true
            else
                progressBarResponse = false
            end
        end)
        return progressBarWaiting()
    elseif Config.progressBar == 'mythic' then
        Progress = exports["mythic-base"]:FetchComponent("Progress")
        if disable then
            if disable.move then disable.disableMovement = true end
            if disable.car then disable.disableCarMovement = true end
            if disable.mouse then disable.disableMouse = true end
            if disable.combat then disable.disableCombat = true end
        end
        Progress:Progress({
            name = label:lower(),
            duration = duration,
            label = label,
            useWhileDead = useWhileDead,
            canCancel = canCancel,
            ignoreModifier = true,
            controlDisables = disable,
        }, function(cancelled)
            if not cancelled then
                return true
            else
                return false
            end
        end)
    end
end