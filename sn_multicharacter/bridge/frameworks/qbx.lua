if SNLib.framework ~= 'qbx' then return end

local QBX = exports.qbx_core
local playersLoaded = {}

---=============== [[ FUNCTIONS ]] ===============---

function getCharacters(source)
    local characters = {}
    local license, license2 = GetPlayerIdentifierByType(source, 'license'), GetPlayerIdentifierByType(source, 'license2')
    local result = MySQL.query.await('SELECT citizenid, charinfo, money, job, gang, position, metadata, UNIX_TIMESTAMP(last_logged_out) AS lastLoggedOutUnix FROM players WHERE license = ? OR license = ? ORDER BY cid', {license, license2})
    for i = 1, #result do
        local plr = result[i]
        plr.charinfo = json.decode(plr.charinfo)
        plr.money = json.decode(plr.money)
        plr.job = plr.job and json.decode(plr.job)
        plr.gang = plr.gang and json.decode(plr.gang)
        plr.metadata = json.decode(plr.metadata)
        plr.lastLoggedOut = plr.lastLoggedOutUnix
        local model, skin = getAppearance(plr.citizenid)
        plr.sn_data = {
            name = plr.charinfo.firstname..' '..plr.charinfo.lastname,
            job = plr.job and plr.job.label,
            appearance = {model = model, skin = skin}
        }
        characters[#characters+1] = plr
    end
    return characters
end

function createCharacter(src, data)
    local newData = {}
    newData.cid = data.id
    newData.charinfo = {
        cid = data.id,
        firstname = data.first,
        lastname = data.last,
        gender = data.gender == 'male' and 0 or 1,
        birthdate = data.birthdate,
        nationality = data.nationality,
    }
    if QBX:Login(src, false, newData) then
        repeat Wait(10) until playersLoaded[src]
        local usingQBHouses = GetResourceState('qb-houses') == 'started'
        if GetResourceState('qb-houses') == 'started' then
            loadQBHouses(src)
        end
        if GetResourceState('sn_apartments') == 'started' then
            SetPlayerRoutingBucket(src, src)
            TriggerClientEvent('sn_apartment:client:createStarterApartmentQBX', src)
        elseif GetResourceState('qb-apartments') == 'started' then
            SetPlayerRoutingBucket(src, src)
            TriggerClientEvent('apartments:client:setupSpawnUI', src, newData)
        elseif GetResourceState('qbx_properties') == 'started' then
            SetPlayerRoutingBucket(src, src)
            TriggerClientEvent('apartments:client:setupSpawnUI', src, newData)
        else
            TriggerClientEvent('sn_multicharacter:client:defaultSpawn', src, true)
            SetPlayerRoutingBucket(src, 0)
        end
        giveStarterItems(src)
    end
end

function deleteCharacter(src, character)
    if not (character and character.citizenid) then return print('no delete char data?') end
    QBX:DeleteCharacter(character.citizenid)
end

function loadQBHouses(src)
    local garages = {}
    local houses = {}
    local result = MySQL.query.await('SELECT * FROM houselocations', {})
    if result[1] ~= nil then
        for _, data in pairs(result) do
            local owned = false
            if tonumber(data.owned) == 1 then
                owned = true
            end
            local garage = data.garage ~= nil and json.decode(data.garage) or {}
            houses[data.name] = {
                coords = json.decode(data.coords),
                owned = owned,
                price = data.price,
                locked = true,
                adress = data.label,
                tier = data.tier,
                garage = garage,
                decorations = {},
            }
            garages[data.name] = {
                label = data.label,
                takeVehicle = garage,
            }
        end
    end
    TriggerClientEvent('qb-garages:client:houseGarageConfig', src, garages)
    TriggerClientEvent('qb-houses:client:setHouseConfig', src, houses)
end

function giveStarterItems(src)
    print('Giving starter items to', src)
    
    local items = {
        { name = 'phone', amount = 1 },
        { name = 'sandwich', amount = 5 },
        { name = 'water_bottle', amount = 5 },
    }

    for i = 1, #items do
        local item = items[i]
        exports.ox_inventory:AddItem(src, item.name, item.amount)
    end
end

function loadCharacter(src, character) -- server
    QBX:Login(src, character.citizenid)
    repeat Wait(10) until playersLoaded[src]
    if Config.skipSpawn then
        if character.position then character.position = json.decode(character.position) end
        TriggerClientEvent('sn_multicharacter:client:defaultSpawn', src, nil, character.position)
    else
        if GetResourceState('ps-housing') == 'started' then
            TriggerClientEvent('ps-housing:client:setupSpawnUI', src, character)
        elseif GetResourceState('qb-apartments') == 'started' then
            TriggerClientEvent('apartments:client:setupSpawnUI', src, character)
        else
            TriggerClientEvent('qb-spawn:client:setupSpawns', src, character, false, nil)
            TriggerClientEvent('qb-spawn:client:openUI', src, true)
            TriggerClientEvent('um-spawn:client:startSpawnUI', src)
        end
    end
end

function loadPlayer(resetLastSave) -- client
    TriggerServerEvent('QBCore:Server:OnPlayerLoaded')
    TriggerEvent('QBCore:Client:OnPlayerLoaded')
    if resetLastSave then
        TriggerServerEvent('qb-houses:server:SetInsideMeta', 0, false)
        TriggerServerEvent('qb-apartments:server:SetInsideMeta', 0, 0, false)
        TriggerServerEvent('ps-housing:server:resetMetaData')
    end
end

---=============== [[ EVENTS ]] ===============---

AddEventHandler('QBCore:Server:PlayerLoaded', function(player)
    Wait(1000)
    playersLoaded[player.PlayerData.source] = true
end)

AddEventHandler('QBCore:Server:OnPlayerUnload', function(src)
    playersLoaded[src] = false
end)