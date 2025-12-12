if SNLib.appearance ~= 'illenium-appearance' then return end

function getAppearance(identifier)
    local ped = MySQL.single.await('SELECT * FROM playerskins WHERE citizenid = ? AND active = 1', {identifier})
    if not ped then return end
    return ped.model and joaat(ped.model), json.decode(ped.skin)
end

function setAppearance(ped, skin)
    exports['illenium-appearance']:setPedAppearance(ped, skin)
    Wait(500) -- set this higer for slower pcs
end