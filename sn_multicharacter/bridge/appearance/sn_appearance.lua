if SNLib.appearance ~= 'sn_appearance' then return end

function getAppearance(identifier)
    local ped = MySQL.single.await('SELECT * FROM playerskins WHERE citizenid = ? AND active = 1', {identifier})
    if not ped then return end
    local skin = json.decode(ped.skin)
    return skin.model, skin
end

function setAppearance(ped, skin)
    exports.sn_appearance:setAppearance(skin, ped)
    Wait(500) -- set this higer for slower pcs
end