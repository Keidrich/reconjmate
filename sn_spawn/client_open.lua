ESX = Config.framework == 'esx' and exports['es_extended']:getSharedObject()
QBCore = Config.framework == 'qb' and exports['qb-core']:GetCoreObject()

function toggleWeather(boolean)
    if boolean then
        if (GetResourceState('qb-weathersync') == 'started') or (GetResourceState('qbx_weathersync') == 'started') then
            TriggerEvent('qb-weathersync:client:EnableSync')
        elseif GetResourceState('weathersync') == 'started' then
            TriggerEvent('weathersync:toggleSync')
        elseif GetResourceState('cd_easytime') == 'started' then
            TriggerEvent('cd_easytime:PauseSync', true)
        elseif (GetResourceState('vSync') == 'started' or GetResourceState('Renewed-Weathersync') == 'started') then
            TriggerEvent('vSync:toggle', true)
        end
    else
        if (GetResourceState('qb-weathersync') == 'started') or (GetResourceState('qbx_weathersync') == 'started') then
            TriggerEvent('qb-weathersync:client:DisableSync')
        elseif GetResourceState('weathersync') == 'started' then
            TriggerEvent('weathersync:toggleSync')
        elseif GetResourceState('cd_easytime') == 'started' then
            TriggerEvent('cd_easytime:PauseSync', false)
        elseif (GetResourceState('vSync') == 'started' or GetResourceState('Renewed-Weathersync') == 'started') then
            TriggerEvent('vSync:toggle', false)
        end
    end
end

function getPlayerData()
    if QBCore then
        return QBCore.Functions.GetPlayerData()
    elseif ESX then
        return ESX.GetPlayerData()
    end
end

function GetIdentifier()
    if QBCore then
        return QBCore.Functions.GetPlayerData().citizenid
    elseif ESX then
        return ESX.GetPlayerData().identifier
    end
end

function loadPlayerClothing()
    lib.callback('sn_spawn:callback:getClothing', false, function(model, skin)
        -- We don't set any model here. We just force SN_appearance to reload the saved skin,
        -- repeatedly, so it wins over whatever the spawn script does.

        CreateThread(function()
            -- 3 fast passes so we beat any late SetPlayerModel calls
            Wait(400)
            ExecuteCommand('reloadskin')

            Wait(900)
            ExecuteCommand('reloadskin')

            Wait(1500)
            ExecuteCommand('reloadskin')
        end)
    end, GetIdentifier())
end


function createNewApartment(data)
    print('createNewApartment')
    if Config.apartmentSystem == 'sn_appartments' then
        TriggerEvent('sn_apartment:client:createStarterApartment')
    end
end

function spawnAtApartment(data)
    if Config.housingSystem == 'qb' then
        SetEntityCoords(PlayerPedId(), data.coords.x, data.coords.y, data.coords.z)
        TriggerEvent('qb-apartments:client:LastLocationHouse', data.name, data.label)
    elseif Config.housingSystem == 'ps-housing' then
        TriggerServerEvent('ps-housing:server:enterProperty', tostring(data.property_id))
    end
end

function spwanAtHouse(data)
    SetEntityCoords(PlayerPedId(), data.coords.x, data.coords.y, data.coords.z)
    if Config.housingSystem == 'qb' then
        TriggerEvent('qb-houses:client:enterOwnedHouse', data.house)
    elseif Config.housingSystem == 'ps-housing' then
        TriggerServerEvent('ps-housing:server:enterProperty', tostring(data.property_id))
    end
end

function spwanAtLastLocation(data)
    local ped = PlayerPedId()
    SetEntityCoords(ped, data.coords.x, data.coords.y, data.coords.z)
    if data.coords.w then SetEntityHeading(ped, data.coords.w) end
    PlaceObjectOnGroundProperly(ped)
    local insideMeta = {}
    if Config.framework == 'qb' then
        local playerData = QBCore.Functions.GetPlayerData()
        insideMeta = playerData.metadata["inside"]
    end
    if Config.apartmentSystem == 'sn_apartments' or GetResourceState('sn_properties') == 'started' then
        local plrData = exports.sn_lib:getPlayerData()
        if not plrData then return end
        local SNPlayer = exports.sn_lib:getSNPlayerData(plrData.identifier)
        if SNPlayer and SNPlayer.interior then
            local interiorData = SNPlayer.interior
            if interiorData.property then
                print('enter House?')
            elseif interiorData.apartment then
                TriggerEvent('sn_apartment:client:enterApartment', interiorData.apartment, interiorData.room)
            end
        end
    else
        TriggerServerEvent('qb-houses:server:SetInsideMeta', 0, false)
        TriggerServerEvent('qb-apartments:server:SetInsideMeta', 0, 0, false)
        TriggerServerEvent('ps-housing:server:resetMetaData')
        TriggerServerEvent('sn_lib:server:updatePlayer', 'interior')
    end
end


function spwanAtCoords(data)
    local ped = PlayerPedId()
    SetEntityCoords(ped, data.coords.x, data.coords.y, data.coords.z)
    if data.coords.w then SetEntityHeading(ped, data.coords.w) end
    PlaceObjectOnGroundProperly(ped)
    TriggerServerEvent('qb-houses:server:SetInsideMeta', 0, false)
    TriggerServerEvent('qb-apartments:server:SetInsideMeta', 0, 0, false)
    TriggerServerEvent('ps-housing:server:resetMetaData')
end