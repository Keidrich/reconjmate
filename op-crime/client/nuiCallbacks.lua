CurrentFrame = ""

RegisterNUICallback('hideFrame', function(_, cb)
    SetNuiFocus(false, false)
    SendReactMessage(CurrentFrame, false)

    if CurrentFrame == "setGarageMenuVisible" then
        isInGarage = false
    elseif CurrentFrame == "setTabletVisible" then
        isInTablet = false
    elseif CurrentFrame == "setBossMenuVisible" then
        if Config.Misc.limitBossMenu then
            if playerOrganisationData.isInOrg then
                if playerOrganisationData.jobId then
                    TriggerServerEvent('op-crime:removeFromBossmenu', playerOrganisationData.jobId)
                end
            end
        end
    end

    SH.stopAnim("player")

    cb({})
end)
  
RegisterNUICallback('getClientData', function(data, cb)
    local curCoords = GetEntityCoords(PlayerPedId())

    local retData <const> = { x = curCoords.x, y = curCoords.y, z = curCoords.z }
    cb(retData)
end)

RegisterNUICallback('languageConfirmation', function(_, cb)
    cb(true)
    isUiLanguageLoaded = true
end)

RegisterNUICallback('requestActionUpgrade', function(data, cb)
    Fr.TriggerServerCallback('op-crime:requestActionUpgrade', function(status)
        cb({status = status})
    end, data.actionType)
end)

RegisterNUICallback('getNearbyPlayers', function(data, cb)
    local closestPlayers = ScriptFunctions.GetClosestPlayers(10)
    Fr.TriggerServerCallback('op-crime:fetchNearbyPlayersNames', function(playersTable)
        cb({data = playersTable})
    end, closestPlayers)
end)

RegisterNUICallback('RankCreateRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:newRank', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('saveRankSettings', function(data, cb)
    Fr.TriggerServerCallback('op-crime:updateRank', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('rankDeleteRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:deleteRank', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('updateRanksId', function(data, cb)
    Fr.TriggerServerCallback('op-crime:updateRanks', function (retData)
        cb({status = retData})
    end, data.newTable)
end)

RegisterNUICallback('depositMoneyRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:depositMoney', function (retData)
        cb({status = retData})
    end, data.amount)
end)

RegisterNUICallback('depositDirtyMoneyRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:depositDirtyMoney', function (retData)
        cb({status = retData})
    end, data.amount)
end)

RegisterNUICallback('withdrawMoneyRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:withdrawMoney', function (retData)
        cb({status = retData})
    end, data.amount)
end)

RegisterNUICallback('withdrawDirtyMoneyRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:withdrawDirtyMoney', function (retData)
        cb({status = retData})
    end, data.amount)
end)

RegisterNUICallback('fireMemberRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:fireMember', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('updateRankRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:updateMemberRank', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('requestUnlockBattlePass', function(data, cb)
    Fr.TriggerServerCallback('op-crime:unlockBattlePass', function(retData)
        cb({status = retData})
    end)
end)

RegisterNUICallback('purchaseVehicleRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:purchaseVehicle', function(retData)
        cb(retData)
    end, data)
end)

RegisterNUICallback('vehicleSellRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:vehicleSell', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('hirePlayerRequest', function(data, cb)
    cb(true)
    TriggerServerEvent('op-crime:sendJobInquiry', data.index, data.rank)
end)

RegisterNUICallback('jobInviteAnswer', function(data, cb)
    cb(true)
    SetNuiFocus(false, false)
    TriggerServerEvent('op-crime:jobInquiryActioned', data.state)
end)

RegisterNUICallback('requestInteriorPurchase', function(data, cb)
    Fr.TriggerServerCallback('op-crime:InteriorPurchase', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('requestSetCurrentInterior', function(data, cb)
    Fr.TriggerServerCallback('op-crime:SetCurrentInterior', function(retData)
        cb({status = retData})

        if retData then
            TriggerEvent('op-crime:interiorUpdated', data.interior)
        end
    end, data)
end)

RegisterNUICallback('claimReward', function(data, cb)
    Fr.TriggerServerCallback('op-crime:claimReward', function(retData)
        cb({status = retData})
    end, data)
end)

--------------------------------------
------ ADMIN MENU ORGS ---------------
--------------------------------------

RegisterNUICallback('editOrg', function(data, cb)
    Fr.TriggerServerCallback('op-crime:editOrg', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('CreateNewOrg', function(data, cb)
    Fr.TriggerServerCallback('op-crime:createORG', function(retData)
        cb(retData)
    end, data)
end)

RegisterNUICallback('deleteOrganisation', function(data, cb)
    Fr.TriggerServerCallback('op-crime:deleteOrganisation', function(retData)
        cb({status = retData})
    end, data.orgData)
end)

RegisterNUICallback('openCoordSelectionMarker', function(data, cb)
    local playerped = PlayerPedId()
    local playerCoords = GetEntityCoords(playerped)
    local heading = GetEntityHeading(playerped)

    if Config.Misc.AccessMethod == "none" then
        cb({coords = {x = playerCoords.x, y = playerCoords.y, z = playerCoords.z - 1.0, w = heading}})
    else
        cb({coords = {x = playerCoords.x, y = playerCoords.y, z = playerCoords.z, w = heading}})
    end
end)

--------------------------------------------
------ ADMIN MENU INTERIORS ----------------
--------------------------------------------

RegisterNUICallback('updateInterior', function(data, cb)
    Fr.TriggerServerCallback('op-crime:updateInterior', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('createNewInterior', function(data, cb)
    Fr.TriggerServerCallback('op-crime:createNewInterior', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('toggleInteriorVisilibity', function(data, cb)
    Fr.TriggerServerCallback('op-crime:toggleInteriorVisilibity', function(retData)
        cb({status = retData})
    end, data.interiorData)
end)

--------------------------------------------
------ ADMIN MENU VEHICLES -----------------
--------------------------------------------

RegisterNUICallback('editVehicle', function(data, cb)
    Fr.TriggerServerCallback('op-crime:editVehicle', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('createNewVehicleRequest', function(data, cb)
    Fr.TriggerServerCallback('op-crime:createNewVehicleRequest', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('toggleVehicleVisilibity', function(data, cb)
    Fr.TriggerServerCallback('op-crime:toggleVehicleVisilibity', function(retData)
        cb({status = retData})
    end, data.vehData)
end)

--------------------------------------------
------------- SEASON PASS ------------------
--------------------------------------------

RegisterNUICallback('createSeasonPassReward', function(data, cb)
    Fr.TriggerServerCallback('op-crime:createSeasonPassReward', function(retData)
        cb({status = retData})
    end, data.data)
end)

RegisterNUICallback('editSeasonPassReward', function(data, cb)
    Fr.TriggerServerCallback('op-crime:editSeasonPassReward', function(retData)
        cb({status = retData})
    end, data.data)
end)

RegisterNUICallback('updateSeasonPassTime', function(data, cb)
    Fr.TriggerServerCallback('op-crime:updateSeasonPassTime', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('updateSeasonPassPrice', function(data, cb)
    Fr.TriggerServerCallback('op-crime:updateSeasonPassPrice', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('resetOrgsLevels', function(data, cb)
    Fr.TriggerServerCallback('op-crime:resetOrgsLevels', function(retData)
        cb({status = retData})
    end)
end)

RegisterNUICallback('deleteReward', function(data, cb)
    Fr.TriggerServerCallback('op-crime:deleteReward', function(retData)
        cb({status = retData})
    end, data.rewardData)
end)

--------------------------------------------
------------- BLACK MEDIC ------------------
--------------------------------------------

RegisterNUICallback('createNewMedic', function(data, cb)
    Fr.TriggerServerCallback('op-crime:createNewMedic', function(retData)
        cb(retData)
    end, data)
end)

RegisterNUICallback('editMedic', function(data, cb)
    Fr.TriggerServerCallback('op-crime:editMedic', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('medicDelete', function(data, cb)
    Fr.TriggerServerCallback('op-crime:medicDelete', function(retData)
        cb({status = retData})
    end, data)
end)

--------------------------------------------
--------------- GARAGES --------------------
--------------------------------------------

RegisterNUICallback('createGarage', function(data, cb)
    Fr.TriggerServerCallback('op-crime:createGarage', function(retData)
        cb(retData)
    end, data)
end)

RegisterNUICallback('editGarage', function(data, cb)
    Fr.TriggerServerCallback('op-crime:editGarage', function(retData)
        cb({status = retData})
    end, data)
end)

RegisterNUICallback('garageDelete', function(data, cb)
    Fr.TriggerServerCallback('op-crime:garageDelete', function(retData)
        cb({status = retData})
    end, data)
end)

--------------------------------------------
--------------- UPGRADES -------------------
--------------------------------------------

RegisterNUICallback('updateUpgradesPrices', function(data, cb)
    Fr.TriggerServerCallback('op-crime:updateUpgradesPrices', function(retData)
        cb({status = retData})
    end, data)
end)

--------------------------------------------
--------------- DARK CHAT ------------------
--------------------------------------------

RegisterNUICallback('sendMessage', function(data, cb)
    Fr.TriggerServerCallback('op-crime:sendMessage', function(retData)
        cb({status = retData})
    end, data.content)
end)

--------------------------------------------
--------------- MISSION START --------------
--------------------------------------------

RegisterNUICallback('startMission', function(data, cb)
    Fr.TriggerServerCallback('op-crime:startMission', function(retData)
        cb({status = retData})

        if retData == true then
            local mission = Config.Missions[data.missionIndex]

            if mission then
                mission.OnMissionStart()
            else
                print('[ERROR] Invalid mission index, not found in config!')
            end
        end
    end, data.missionIndex)
end)

RegisterNUICallback('getSearchPlayersList', function(data, cb)
    Fr.TriggerServerCallback('op-crime:searchResult', function(retData)
        cb(retData)
    end, data.words)
end)

local function normVec(v)
  if type(v) == "table" then
    return { x = v.x, y = v.y, z = v.z, w = v.w }
  end
  if v and v.x ~= nil and v.y ~= nil and v.z ~= nil then
    return { x = v.x + 0.0, y = v.y + 0.0, z = v.z + 0.0, w = (v.w or 0.0) + 0.0 }
  end
  return nil
end

local function shallowCopy(t)
  local r = {}
  for k,v in pairs(t) do r[k] = v end
  return r
end

local function normalizeOrg(org)
  local o = shallowCopy(org)
  o.entranceCoords  = normVec(o.entranceCoords)
  o.garageCoords    = normVec(o.garageCoords)
  o.bossmenuCoords  = normVec(o.bossmenuCoords)
  o.cloakRoomCoords = normVec(o.cloakRoomCoords)
  o.stashCoords     = normVec(o.stashCoords)
  return o
end

local function normalizePayload(retData, typ)
  if typ == 'orgById' then
    return normalizeOrg(retData)
  elseif typ == 'orgs' and type(retData) == 'table' then
    local list = {}
    for i=1, #retData do
      list[i] = normalizeOrg(retData[i])
    end
    return list
  end
  return retData
end

RegisterNUICallback('fetchCrimeAdminData', function(data, cb)
  Fr.TriggerServerCallback('op-crime:fetchCrimeAdminData', function(retData)
    local cleaned = normalizePayload(retData, data.type)
    cb(cleaned)
  end, data.type, data.orgId)
end)

RegisterNUICallback('fetchBossMenuData', function(data, cb)
  Fr.TriggerServerCallback('op-crime:fetchBossMenuData', function(retData)
    cb(retData)
  end, data.type, data.ident)
end)

RegisterNUICallback('createNewTurfZone', function(data, cb)
  Fr.TriggerServerCallback('op-crime:createNewTurfZone', function(res)
    cb(res)
  end, data)
end)

RegisterNUICallback('editTurfZone', function(data, cb)
  Fr.TriggerServerCallback('op-crime:editTurfZone', function(res)
    cb(res)
  end, data)
end)

RegisterNUICallback('deleteTurfZone', function(data, cb)
  Fr.TriggerServerCallback('op-crime:deleteTurfZone', function(res)
    cb(res)
  end, data)
end)

RegisterNUICallback('fetchTabletData', function(data, cb)
  Fr.TriggerServerCallback('op-crime:fetchTabletData', function(retData)
    cb(retData)
  end, data.type)
end)

RegisterNUICallback('createNewRacketeering', function(data, cb)
  Fr.TriggerServerCallback('op-crime:createNewRacketeering', function(res)
    cb(res)
  end, data)
end)

RegisterNUICallback('editRacket', function(data, cb)
  Fr.TriggerServerCallback('op-crime:editRacket', function(res)
    cb(res)
  end, data)
end)

RegisterNUICallback('racketDelete', function(data, cb)
  Fr.TriggerServerCallback('op-crime:racketDelete', function(res)
    cb(res)
  end, data)
end)

RegisterNUICallback('startRivalry', function(data, cb)
  Fr.TriggerServerCallback('op-crime:startRivalry', function(res)
    cb(res)
  end, data.zoneIndex)
end)

local isMinimalized = false

RegisterNUICallback('minimalizeToggle', function(data, cb)
    cb('ok')
    if not data.currentState then 
        SetNuiFocus(false, false)
        isMinimalized = true
    end
end)

RegisterCommand('+toggleMini', function()
    if isMinimalized then
        SetNuiFocus(true, true)
        isMinimalized = false
        SendReactMessage('minimalizeOff', false)
    end
end, false)

RegisterCommand('-toggleMini', function() end, false)
RegisterKeyMapping('+toggleMini', 'OP Admin: Toggle minimize', 'keyboard', 'RSHIFT')