if SNLib.appearance ~= 'qb-clothing' then return end

function getAppearance(identifier)
    local ped = MySQL.single.await('SELECT * FROM playerskins WHERE citizenid = ? AND active = 1', {identifier})
    if not ped then return end
    return tonumber(ped.model), json.decode(ped.skin)
end

function setAppearance(ped, skin)
    TriggerEvent('qb-clothing:client:loadPlayerClothing', skin, ped)
    Wait(500) -- set this higer for slower pcs
end