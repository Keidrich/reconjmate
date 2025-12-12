if Config.garage ~= 'zerio-garage' then return end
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
            TriggerEvent('zerio-garage:client:PutBackHouseVehicle', property.label, 'sn_properties')
        else
            TriggerEvent('zerio-garage:client:OpenHousingGarage', property.label, 'sn_properties')
        end
    end
end