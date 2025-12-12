if SNLib.framework ~= 'qb' then return end

local QBCore = exports['qb-core']:GetCoreObject()
local playersLoaded = {}

---=============== [[ FUNCTIONS ]] ===============---

function getCharacters(source)
    local characters = {}
    local license, license2 = GetPlayerIdentifierByType(source, 'license'), GetPlayerIdentifierByType(source, 'license2')
    local result = MySQL.query.await('SELECT citizenid, charinfo, money, job, gang, position FROM players WHERE license = ? OR license = ? ORDER BY cid', {license, license2}) or {}
    for i = 1, #result do
        local plr = result[i]
        plr.charinfo = json.decode(plr.charinfo)
        plr.money = json.decode(plr.money)
        plr.job = plr.job and json.decode(plr.job)
        plr.gang = plr.gang and json.decode(plr.gang)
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
    if QBCore.Player.Login(src, false, newData) then
        repeat Wait(10) until playersLoaded[src]
        local usingQBHouses = GetResourceState('qb-houses') == 'started'
        QBCore.Commands.Refresh(src)
        if GetResourceState('qb-houses') == 'started' then
            loadQBHouses(src)
        end
        if GetResourceState('qb-apartments') == 'started' then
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
    QBCore.Player.DeleteCharacter(src, character.citizenid)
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
    local Player = QBCore.Functions.GetPlayer(src)
    for _, data in pairs(QBCore.Shared.StarterItems) do
        local info = {}
        if data.item == 'id_card' then
            info.citizenid = Player.PlayerData.citizenid
            info.firstname = Player.PlayerData.charinfo.firstname
            info.lastname = Player.PlayerData.charinfo.lastname
            info.birthdate = Player.PlayerData.charinfo.birthdate
            info.gender = Player.PlayerData.charinfo.gender
            info.nationality = Player.PlayerData.charinfo.nationality
        elseif data.item == 'driver_license' then
            info.firstname = Player.PlayerData.charinfo.firstname
            info.lastname = Player.PlayerData.charinfo.lastname
            info.birthdate = Player.PlayerData.charinfo.birthdate
            info.type = 'Class C Driver License'
        end
        SNLib.addItem(src, data.item, data.amount, nil, info)
    end
end

function loadCharacter(src, character) -- server
    QBCore.Player.Login(src, character.citizenid)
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