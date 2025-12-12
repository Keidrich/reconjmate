function revivePlayer()
    local ped = C.ped
    local coords = GetEntityCoords(ped, true)
    NetworkResurrectLocalPlayer(coords.x, coords.y, coords.z, GetEntityHeading(ped), true, false)
    if Config.ambulance == 'qb-ambulancejob' then
        TriggerEvent('hospital:client:Revive')
    elseif Config.ambulance == 'qbx_medical' then
        TriggerEvent('qbx_medical:client:playerRevived')
    elseif Config.ambulance == 'esx_ambulancejob' then
        TriggerEvent('esx_ambulancejob:revive')
    elseif Config.ambulance == 'randol_medical' then
        exports.randol_medical:RevivePlayer()
    else
        TriggerEvent('hospital:client:Revive')
    end
end