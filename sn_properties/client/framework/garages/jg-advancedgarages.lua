if Config.garage ~= 'jg-advancedgarages' then return end
function onGarageEnter(property)
    if IsPedInAnyVehicle(PlayerPedId(), true) then
        SNLib.showTextUI('[E] Park vehicle in the garage')
    else 
        SNLib.showTextUI('[E] Open garage')
    end
end

function onGarageExit(property)
    SNLib.hideTextUI()
end

function insideGarage(property)
    if IsControlJustReleased(0, 38) then
        Wait(100)
        if IsPedInAnyVehicle(PlayerPedId(), true) then
            TriggerEvent('jg-advancedgarages:client:store-vehicle', property.label, 'car')
        else
            TriggerEvent('jg-advancedgarages:client:open-garage', property.label, 'car', vec4(property.garage_zone.x, property.garage_zone.y, property.garage_zone.z, property.garage_zone.w))
        end
    end
end