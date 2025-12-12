RegisterNetEvent('QBCore:Client:OnPlayerLoaded', cleanData)
RegisterNetEvent('esx:playerLoaded', cleanData)

function applyNewComponents(id, components, saved)
    local ped = GetPlayerPed(-1)
    for compID, data in pairs(components) do 
        SetPedComponentVariation(ped, compID, data.drawableId, data.textureId, 0)
    end
end

function changeProp(id, propID, saved)
    local ped = GetPlayerPed(-1)
    if saved then
        SetPedPropIndex(ped, propID, saved.propIndex, saved.texture, true)
    else
        ClearPedProp(ped, propID)
    end
end