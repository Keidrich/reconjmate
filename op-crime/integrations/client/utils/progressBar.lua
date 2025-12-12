--------------------
-- PROGRESS BAR ----
--------------------

function useProgressBar(text, time, animation, freeze, onFinish, onCancel, prop)
    if ESX then
        local data = {
            anim = animation,
            prop = prop,
            duration = time,
            label = text,
            useWhileDead = true,
            disable = {
                move = true,
            }
        }
        if lib.progressBar(data) then
            onFinish()
        else 
            onCancel()
        end
    elseif QBCore then
        local data = {
            anim = animation,
            prop = prop,
            duration = time,
            label = text,
            useWhileDead = true,
            disable = {
                move = true,
            }
        }
        if lib.progressBar(data) then
            onFinish()
        else 
            onCancel()
        end
    elseif QBox then
        local data = {
            anim = animation,
            prop = prop,
            duration = time, 
            label = text,
            canCancel = true,
            disable = {
                move = true,
                car = true,
                mouse = true,
                combat = true, 
                sprint = true
            }
        }
        if lib.progressBar(data) then onFinish() else onCancel() end
    end
end