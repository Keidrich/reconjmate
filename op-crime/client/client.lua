isUiLanguageLoaded = false
playerOrganisationData = {
  isInOrg = false,
  dataSet = false
}
isInInterior = {
  state = false, 
  invitedToInterior = false,
  jobId = nil,
  leaveCoords = vec4(0.0,0.0,0.0,0.0),
}
visitedOrgData = {}

_G.BlackMedic = {}
_G.interiorsCfg = {}
_G.Zones = {}
_G.vehiclesCfg = {}
_G.Garages = {}
_G.racketeering = {}
_G.turf = {}

currentTab = "none"

DisableIdleCamera(true)

blips = {}

while Framework == nil do Wait(5) end
-----------------------------------------------
-- LANGUAGE AND LOADING SCRIPT FUNCTIONS
-----------------------------------------------

RegisterNetEvent('op-crime:jobChanged', function(jobId, jobLabel, rankName)

end)

AddEventHandler('hospital:client:RespawnAtHospital', function()
  while Framework == nil do Wait(5) end
  leaveJobInterior()
end)

Citizen.CreateThread(function()
  local scriptName = GetCurrentResourceName()
  if scriptName ~= "op-crime" then return print('[OTHERPLANET.DEV] Change script name to op-crime!!') end
  while not isUiLanguageLoaded do
    Wait(0)
    local loc = string.lower(Config.Locale)
    SendReactMessage('setLanguage', {locale = Locales[loc]})
    SendReactMessage('setCurrency', {
      currency = Config.CurrencySettings.currency,
      style = Config.CurrencySettings.style,
      format = Config.CurrencySettings.format,
    })
  end
end)

AddEventHandler('onResourceStart', function(resourceName)
  if (GetCurrentResourceName() ~= resourceName) then return end
  local scriptName = GetCurrentResourceName()
  if scriptName ~= "op-crime" then return print('[OTHERPLANET.DEV] Change script name to op-crime!!') end
  
  while not isUiLanguageLoaded do Wait(0) end

  if Config.AdditionalScripts.kq_shellcreator then
    local start = GetGameTimer()
    while not HasCollisionLoadedAroundEntity(PlayerPedId()) and (GetGameTimer() - start) < 5000 do
        Wait(0)
    end

    if not HasCollisionLoadedAroundEntity(PlayerPedId()) then
        print("Collision around player has still not loaded..")
    end
  end

  Wait(5000)
  loadPlayerOrg()
  loadAdminData()
end)

RegisterNetEvent(Fr.PlayerLoaded)
AddEventHandler(Fr.PlayerLoaded, function()
    local scriptName = GetCurrentResourceName()
    if scriptName ~= "op-crime" then return print('[OTHERPLANET.DEV] Change script name to op-crime!!') end

    if Config.AdditionalScripts.kq_shellcreator then
      local start = GetGameTimer()
      while not HasCollisionLoadedAroundEntity(PlayerPedId()) and (GetGameTimer() - start) < 5000 do
          Wait(0)
      end

      if not HasCollisionLoadedAroundEntity(PlayerPedId()) then
          print("Collision around player has still not loaded..")
      end
    end

    TriggerServerEvent('op-crime:PlayerLoaded')
    Wait(5000)
    loadPlayerOrg()
    loadAdminData()
end)

function loadAdminData()
    Fr.TriggerServerCallback('op-crime:setAdminData', function(admin)
      if admin.error then return print('Unable to get Server-Side data') end
      adminData = admin
    end)
end

-----------------------------------------------
-- FUNCTION TO LOAD PLAYER ORG STATES
-----------------------------------------------

function loadPlayerOrg()
  while Framework == nil do Wait(5) end
  local playerInterior = GetResourceKvpString('orgInterior')
  local vData = GetResourceKvpString('visitedOrgData')

  if vData ~= nil and vData ~= "null" then
    visitedOrgData = json.decode(vData)
  end

  if playerInterior ~= nil and playerInterior ~= "null" then
    isInInterior = json.decode(playerInterior)
  end

  while (Fr.GetPlayerData() == nil or Fr.GetPlayerData()[Fr.identificatorTable] == nil) do
    Wait(100)
  end

  local playerData = Fr.GetPlayerData()
  local identifier = trim(playerData[Fr.identificatorTable])

  searchPlayerJob(identifier, false, function(org)
    if org and org.job then 
      Fr.TriggerServerCallback('op-crime:loadConfigurationFiles', function(res)
        if res.error then return print('Unable to get Server-Side data') end
        if res then
          BlackMedic = res.medics
          Zones = res.zones
          vehiclesCfg = res.vehiclesConfig
          Garages = res.garages
          racketeering = res.racketeering
          turf = res.turf

          playerOrganisationData = org
          playerOrganisationData.isInOrg = true
          playerOrganisationData.dataSet = true
          local coords = org.job and org.job.dataCoords and org.job.dataCoords.entranceCoords
          if coords and coords.x and coords.y and coords.z then
            local blipCoords = vec3(tonumber(coords.x) or 0, tonumber(coords.y) or 0, tonumber(coords.z) or 0)
            blips.organisation = SH.addBlip(blipCoords, Config.Blips.Organisation.blipId, Config.Blips.Organisation.blipColor, TranslateIt('blip_label_organisation', tostring(org.job.label)))
          end

          reLoadMedics()
          createMoneyLaundryData()
          setupTargetMenu()
          reloadGarages()
          loadTurfs()
          RegisterRacketeerings()
          if isInInterior.state then
            enterJobInterior(isInInterior.jobId, isInInterior.invitedToInterior)
          end
          playerOrgRegisterLocations()

          if res.airDrop.airDrop then 
            if res.airDrop.airDropOnGround then 
              TriggerEvent('op-crime:airDropWillStartSoon', res.airDrop.airDropCoords)
              Wait(500)
              TriggerEvent('op-crime:startAirDrop', res.airDrop.airDropCoords, true)
            else
              TriggerEvent('op-crime:airDropWillStartSoon', res.airDrop.airDropCoords)
            end
          end
        end
      end)
    else
      playerOrganisationData.dataSet = true
    end
  end)
end

-----------------------------------------------
-- DRAWING INTERIOR MARKERS/TARGETS
-----------------------------------------------

function addGarageMarker()
  if Config.Misc.disableGarage then return end
  if Config.GarageDisableMarker() then return end

  if playerOrganisationData.isInOrg then
    local coordsTable = playerOrganisationData.job and playerOrganisationData.job.dataCoords
    if coordsTable and coordsTable.garageCoords then
        local gx = tonumber(coordsTable.garageCoords.x) or 0
        local gy = tonumber(coordsTable.garageCoords.y) or 0
        local gz = tonumber(coordsTable.garageCoords.z) or 0

        local garageCoords = vec3(gx, gy, gz)

        if blips.orgGarage then
          SetBlipDisplay(blips.orgGarage, 0)
          RemoveBlip(blips.orgGarage)
      
          blips.orgGarage = nil
        end

        if playerOrganisationData.garageMarker then
          SH.RemoveMarkedCoords(playerOrganisationData.garageMarker)
        end

        local additionalData = {
          name = "organisation_garage",
          label = TranslateIt('target_garage'),
          icon = TranslateIt('target_garage_icon')
        }

        blips.orgGarage = SH.addBlip(garageCoords, Config.Blips.Garage.blipId, Config.Blips.Garage.blipColor, TranslateIt('blip_label_garage', tostring(playerOrganisationData.job.label)))
        playerOrganisationData.garageMarker = SH.MarkNewCoords(garageCoords, {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
        function()
            -- Nothing 
        end, function()
          openOrgGarage()
        end, additionalData)
    end
  end
end

function deleteOldOrgLocations()
  if playerOrganisationData then
    if playerOrganisationData.LocationbossmenuCoords then
      SH.RemoveMarkedCoords(playerOrganisationData.LocationbossmenuCoords)
    end
    if playerOrganisationData.LocationstashCoords then
      SH.RemoveMarkedCoords(playerOrganisationData.LocationstashCoords)
    end
    if playerOrganisationData.LocationcloakRoomCoords then
      SH.RemoveMarkedCoords(playerOrganisationData.LocationcloakRoomCoords)
    end
  end
end

function playerOrgRegisterLocations()
  if playerOrganisationData then
    if playerOrganisationData.job then 
      if not playerOrganisationData.job.isInteriorMode then
        playerOrganisationData.LocationbossmenuCoords = SH.MarkNewCoords(playerOrganisationData.job.bossmenuCoords, {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
        function()
        end, function()
          openBossMenu(false, playerOrganisationData.jobId)
        end, {
          name = "org_withoutinterior_bossmenu_" .. playerOrganisationData.jobId,
          label = TranslateIt('target_bossmenu'),
          icon = TranslateIt('target_bossmenu_icon')
        })

        playerOrganisationData.LocationstashCoords = SH.MarkNewCoords(playerOrganisationData.job.stashCoords, {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
        function()
        end, function()
          openStash(playerOrganisationData.jobId)
        end, {
          name = "org_withoutinterior_stash_" .. playerOrganisationData.jobId,
          label = TranslateIt('target_stash'),
          icon = TranslateIt('target_stash_icon')
        })

        playerOrganisationData.LocationcloakRoomCoords = SH.MarkNewCoords(playerOrganisationData.job.cloakRoomCoords, {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
        function()
        end, function()
          openCloakRoom(playerOrganisationData.jobId)
        end, {
          name = "org_withoutinterior_locker_" .. playerOrganisationData.jobId,
          label = TranslateIt('target_locker'),
          icon = TranslateIt('target_locker_icon')
        })
      end
    end
  end
end

function addInteriorEntranceDoor()
  if not playerOrganisationData then return end 

  if playerOrganisationData.isInOrg then
    if playerOrganisationData.job and playerOrganisationData.job.isInteriorMode then
      local coordsTable = playerOrganisationData.job and playerOrganisationData.job.dataCoords
      if coordsTable and coordsTable.entranceCoords then
          local ex = tonumber(coordsTable.entranceCoords.x) or 0
          local ey = tonumber(coordsTable.entranceCoords.y) or 0
          local ez = tonumber(coordsTable.entranceCoords.z) or 0

          local entranceCoords = vec3(ex, ey, ez)

          local additionalData = {
            name = "organisation_entrance",
            label = TranslateIt('target_interiorEnter'),
            icon = TranslateIt('target_interiorEnter_icon')
          }

          playerOrganisationData.entranceMarker = SH.MarkNewCoords(entranceCoords, {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
          function()
          end, function()
            showModalWithPeople()
          end, additionalData)
      end
    end
  end
end

Citizen.CreateThread(function()
  while not isUiLanguageLoaded do Wait(50) end
  while not playerOrganisationData.dataSet do Wait(50) end

  addInteriorEntranceDoor()
  addGarageMarker()

  Fr.TriggerServerCallback('op-crime:getInteriorsList', function(data)
    interiorsCfg = data.interiors
    spraysList = data.sprays
    createSpraysBlips()
    LoadInteriors()
  end)
end)

-----------------------------------------------
-- ENTER JOB INTERIOR 
-----------------------------------------------

nearbyInteriorEntrance = {}

function updateKVP()
  SetResourceKvp('orgInterior', json.encode(isInInterior))
  SetResourceKvp('visitedOrgData', json.encode(visitedOrgData))
end

RegisterNetEvent('op-crime:enterAlone')
AddEventHandler('op-crime:enterAlone', function()
  enterJobInterior(playerOrganisationData.jobId, false)
end)

RegisterNetEvent('op-crime:enterStrangers')
AddEventHandler('op-crime:enterStrangers', function()
  enterJobInterior(playerOrganisationData.jobId, false)

  if type(nearbyInteriorEntrance) ~= "table" then
      print('[error] - nearbyInteriorEntrance type is not table!! (client.lua:262) ', type(nearbyInteriorEntrance))
  else
    for k, v in pairs(nearbyInteriorEntrance) do
      TriggerServerEvent('op-crime:enterToOtherOrg', v.source, playerOrganisationData.jobId)
    end
  end
end)

RegisterNetEvent('op-crime:acceptInviteToVisitOrg')
AddEventHandler('op-crime:acceptInviteToVisitOrg', function(orgId, orgData)
  if orgData.job then
    visitedOrgData = orgData
    enterJobInterior(orgId, true)
  end
end)

function showModalWithPeople()
  local nearbyPlayers = ScriptFunctions.GetClosestPlayers(10)

  if not playerOrganisationData.isInOrg then return end

  if #nearbyPlayers > 0 then
    Fr.TriggerServerCallback('op-crime:fetchNearbyPlayersNames', function(playersTable)
      nearbyInteriorEntrance = {}

      if type(nearbyInteriorEntrance) ~= "table" then
        print('[error] - nearbyInteriorEntrance type is not table!! (client.lua:288) ', type(nearbyInteriorEntrance))
      else
        for k, v in pairs(playersTable) do
          if playerOrganisationData.jobId ~= v.jobId then
            table.insert(nearbyInteriorEntrance, v)
          end
        end
      end

      if #nearbyInteriorEntrance > 0 then
        local options = {
          {
              title = TranslateIt('organisationModalEntrance_alone'),
              description = TranslateIt('organisationModalEntrance_alone_desc'),
              onSelect = function()
                TriggerEvent('op-crime:enterAlone')
              end
          },
          {
              title = TranslateIt('organisationModalEntrance_strangers'),
              description = TranslateIt('organisationModalEntrance_strangers_desc'),
              onSelect = function()
                TriggerEvent('op-crime:enterStrangers')
              end
          },
        }

        lib.registerContext({
          id = 'organisationDoor_header',
          title = TranslateIt('organisationDoor_header'),
          options = options
        })
    
        lib.showContext('organisationDoor_header')
      else
        enterJobInterior(playerOrganisationData.jobId, false)
      end
    end, nearbyPlayers)
  else 
    enterJobInterior(playerOrganisationData.jobId, false)
  end
end

function leaveJobInterior()
  if isInInterior.state then
    TriggerServerEvent('op-crime:leaveOrgBucket', isInInterior.jobId)
    DoScreenFadeOut(500)

    Wait(800)
    local playerPed = PlayerPedId()

    if isInInterior and isInInterior.leaveCoords then
        local x = tonumber(isInInterior.leaveCoords.x) or 0
        local y = tonumber(isInInterior.leaveCoords.y) or 0
        local z = tonumber(isInInterior.leaveCoords.z) or 0
        local w = tonumber(isInInterior.leaveCoords.w) or 0

        SetEntityCoords(playerPed, x, y, z)
        SetEntityHeading(playerPed, w)
    end

    isInInterior = {
      state = false, 
      invitedToInterior = false,
      jobId = nil,
      leaveCoords = vec4(0.0,0.0,0.0,0.0),
    }

    updateKVP()
    Wait(2200)
    DoScreenFadeIn(1000)
  end
end

RegisterNetEvent('op-crime:interiorUpdated')
AddEventHandler('op-crime:interiorUpdated', function(interiorData)
  if interiorData then
    if isInInterior.state == true then
      DoScreenFadeOut(500)
      Wait(800)
      
      local playerPed = PlayerPedId()

      local invited = isInInterior.invitedToInterior
      if not invited then
        playerOrganisationData.job.interior = interiorData.index
        orgInteriorIndex = interiorData.index
        leaveCoordsTable = playerOrganisationData.job.dataCoords
      else
        visitedOrgData.job.interior = interiorData.index
        orgInteriorIndex = interiorData.index
        leaveCoordsTable = visitedOrgData.job.dataCoords
      end

      local interiorConfig = interiorsCfg[tostring(orgInteriorIndex)]
      local coordsTable = interiorConfig.coords and interiorConfig.coords.entrance

      if coordsTable then
          local x = tonumber(coordsTable.x) or 0
          local y = tonumber(coordsTable.y) or 0
          local z = tonumber(coordsTable.z) or 0
          local w = tonumber(coordsTable.w) or 0

          SetEntityCoords(playerPed, x, y, z)
          SetEntityHeading(playerPed, w)
      end

      updateKVP()

      Wait(2200)
      DoScreenFadeIn(1000)
    end
  end
end)

function enterJobInterior(jobId, invited)
  isInInterior.state = true
  isInInterior.jobId = jobId
  isInInterior.invitedToInterior = invited

  TriggerServerEvent('op-crime:enterOrgBucket', jobId)
  DoScreenFadeOut(500)
  Wait(800)

  local orgInteriorIndex, leaveCoordsTable

  if not invited then
    if playerOrganisationData then
      if playerOrganisationData.job then
        orgInteriorIndex = playerOrganisationData.job.interior
        leaveCoordsTable = playerOrganisationData.job.dataCoords
      else 
        DoScreenFadeIn(1000)
        TriggerServerEvent('op-crime:leaveOrgBucket', jobId)
        isInInterior = {
          state = false, 
          invitedToInterior = false,
          jobId = nil,
          leaveCoords = vec4(0.0,0.0,0.0,0.0),
        }
        return
      end
    else
      DoScreenFadeIn(1000)
      TriggerServerEvent('op-crime:leaveOrgBucket', jobId)
      isInInterior = {
        state = false, 
        invitedToInterior = false,
        jobId = nil,
        leaveCoords = vec4(0.0,0.0,0.0,0.0),
      }
      return
    end
  else
    if visitedOrgData then 
      if visitedOrgData.job then
        orgInteriorIndex = visitedOrgData.job.interior
        leaveCoordsTable = visitedOrgData.job.dataCoords
      else
        DoScreenFadeIn(1000)
        TriggerServerEvent('op-crime:leaveOrgBucket', jobId)
        isInInterior = {
          state = false, 
          invitedToInterior = false,
          jobId = nil,
          leaveCoords = vec4(0.0,0.0,0.0,0.0),
        }
        return
      end
    else
      DoScreenFadeIn(1000)
      TriggerServerEvent('op-crime:leaveOrgBucket', jobId)
      isInInterior = {
        state = false, 
        invitedToInterior = false,
        jobId = nil,
        leaveCoords = vec4(0.0,0.0,0.0,0.0),
      }
      return
    end
  end

  local interiorConfig = interiorsCfg[tostring(orgInteriorIndex)]
  local coordsTable = interiorConfig.coords.entrance
  local playerPed = PlayerPedId()
  local leave = leaveCoordsTable.entranceCoords
  local leaveCoords = vec4(
      tonumber(leave and leave.x) or 0,
      tonumber(leave and leave.y) or 0,
      tonumber(leave and leave.z) or 0,
      tonumber(leave and leave.w) or 0
  )

  isInInterior.leaveCoords = leaveCoords

  SetEntityCoords(
  playerPed, 
    tonumber(coordsTable.x), 
    tonumber(coordsTable.y), 
    tonumber(coordsTable.z)
  )
  SetEntityHeading(
    playerPed, 
    tonumber(coordsTable.w)
  )

  updateKVP()

  Wait(2200)
  DoScreenFadeIn(1000)
end

-----------------------------------------------
-- HIRE FUNCTION
-----------------------------------------------

RegisterNetEvent('op-crime:updateHiredPlayerClientInfoAdminMenu')
AddEventHandler('op-crime:updateHiredPlayerClientInfoAdminMenu', function(data)
  while (Fr.GetPlayerData() == nil) do
		Wait(100)
	end

  if playerOrganisationData.garageMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.garageMarker)
  end

  deleteOldOrgLocations()
  if playerOrganisationData.entranceMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.entranceMarker)
  end

  if blips.organisation then
    SetBlipDisplay(blips.organisation, 0)
    RemoveBlip(blips.organisation)

    blips.organisation = nil
  end
  
  Wait(1500)
  local playerData = Fr.GetPlayerData()
  local identifier = trim(playerData[Fr.identificatorTable])
  searchPlayerJob(identifier, false, function(org)
    if org then 
      Fr.TriggerServerCallback('op-crime:loadConfigurationFiles', function(res)
        BlackMedic = res.medics
        Zones = res.zones
        vehiclesCfg = res.vehiclesConfig
        Garages = res.garages
        racketeering = res.racketeering
        turf = res.turf

        playerOrganisationData = org
        playerOrganisationData.isInOrg = true
        playerOrganisationData.dataSet = true
        local blipCoords = vec3(0, 0, 0)
        if org.job and org.job.dataCoords and org.job.dataCoords.entranceCoords then
            local c = org.job.dataCoords.entranceCoords
            blipCoords = vec3(
                tonumber(c.x) or 0,
                tonumber(c.y) or 0,
                tonumber(c.z) or 0
            )
            blips.organisation = SH.addBlip(blipCoords, Config.Blips.Organisation.blipId, Config.Blips.Organisation.blipColor, TranslateIt('blip_label_organisation', tostring(org.job.label)))
        end

        addInteriorEntranceDoor()
        playerOrgRegisterLocations()
        reLoadMedics()
        createMoneyLaundryData()
        setupTargetMenu()
        loadTurfs()
        reloadGarages()
        RegisterRacketeerings()
        addGarageMarker()
        updateKVP()
        createZones()
      end)
    end
  end)
end)

RegisterNetEvent('op-crime:updateHiredPlayerClientInfo')
AddEventHandler('op-crime:updateHiredPlayerClientInfo', function(data)
  if blips.organisation then
    SetBlipDisplay(blips.organisation, 0)
    RemoveBlip(blips.organisation)

    blips.organisation = nil
  end

  if playerOrganisationData.entranceMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.entranceMarker)
  end

  deleteOldOrgLocations()

  while (Fr.GetPlayerData() == nil) do
		Wait(100)
	end

  local playerData = Fr.GetPlayerData()
  local identifier = trim(playerData[Fr.identificatorTable])
  searchPlayerJob(identifier, false, function(org)
    if org then 
      Fr.TriggerServerCallback('op-crime:loadConfigurationFiles', function(res)
        BlackMedic = res.medics
        Zones = res.zones
        vehiclesCfg = res.vehiclesConfig
        Garages = res.garages
        racketeering = res.racketeering
        turf = res.turf

        playerOrganisationData = org
        playerOrganisationData.isInOrg = true
        playerOrganisationData.dataSet = true
        local blipCoords = vec3(0, 0, 0)

        if org.job and org.job.dataCoords and org.job.dataCoords.entranceCoords then
            local c = org.job.dataCoords.entranceCoords
            blipCoords = vec3(
                tonumber(c.x) or 0,
                tonumber(c.y) or 0,
                tonumber(c.z) or 0
            )
            blips.organisation = SH.addBlip(blipCoords, Config.Blips.Organisation.blipId, Config.Blips.Organisation.blipColor, TranslateIt('blip_label_organisation', tostring(org.job.label)))
        end

        if playerOrganisationData.job.isInteriorMode then
          isInInterior.state = true
          isInInterior.invitedToInterior = false
          isInInterior.jobId = data.jobId
          visitedOrgData = {}
        end

        addInteriorEntranceDoor()
        playerOrgRegisterLocations()
        reLoadMedics()
        createMoneyLaundryData()
        setupTargetMenu()
        loadTurfs()
        reloadGarages()
        RegisterRacketeerings()
        addGarageMarker()
        updateKVP()
        createZones()
      end)
    else
      print('No org')
    end
  end)
end)

RegisterNetEvent('op-crime:showHireModal')
AddEventHandler('op-crime:showHireModal', function(jobId, rankName)
  SetNuiFocus(true, true)
  SendReactMessage('showOrgInvite', {
    job = jobId,
    rank = rankName
  })
end)

RegisterNetEvent('op-crime:notifyBossMenuHirer')
AddEventHandler('op-crime:notifyBossMenuHirer', function(state, data)
  if state == false then
    SendReactMessage('playerHireRejected', {name = data.name})
  else
    SendReactMessage('playerHireConfirmation', {
      index = data.identificator,
      rank = data.rankName, 
      name = data.name
    })
  end
end)

-----------------------------------------------
-- HANDLE ORGANISATION COORDS CHANGE
-----------------------------------------------

RegisterNetEvent('op-crime:updateOrgCoords')
AddEventHandler('op-crime:updateOrgCoords', function(newCoordsTable, org)
  deleteOldOrgLocations()
  if playerOrganisationData.entranceMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.entranceMarker)
  end

  if playerOrganisationData.garageMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.garageMarker)
  end

  if blips.organisation then
    SetBlipDisplay(blips.organisation, 0)
    RemoveBlip(blips.organisation)

    blips.organisation = nil
  end

  local blipCoords = vec3(0, 0, 0)

  if newCoordsTable and newCoordsTable.entranceCoords then
      local c = newCoordsTable.entranceCoords
      blipCoords = vec3(
          tonumber(c.x) or 0,
          tonumber(c.y) or 0,
          tonumber(c.z) or 0
      )
      blips.organisation = SH.addBlip(blipCoords, Config.Blips.Organisation.blipId, Config.Blips.Organisation.blipColor, TranslateIt('blip_label_organisation', tostring(org.label)))
  end

  if blips.orgGarage then
    SetBlipDisplay(blips.orgGarage, 0)
    RemoveBlip(blips.orgGarage)

    blips.orgGarage = nil
  end

  --local garageCoords =  vec3(newCoordsTable.garageCoords.x, newCoordsTable.garageCoords.y, newCoordsTable.garageCoords.z)
  --blips.orgGarage = SH.addBlip(garageCoords, Config.Blips.Garage.blipId, Config.Blips.Garage.blipColor, TranslateIt('blip_label_garage', tostring(org.label)))

  if playerOrganisationData.job then
    playerOrganisationData.job.dataCoords = newCoordsTable
  else
    playerOrganisationData.job = {
      dataCoords = newCoordsTable
    }
  end

  addInteriorEntranceDoor()
  --addGarageMarker()
end)  

-----------------------------------------------
-- HANDLE PLAYER FIRE
-----------------------------------------------

RegisterNetEvent('op-crime:playerFiredORGDELETED')
AddEventHandler('op-crime:playerFiredORGDELETED', function()
  if playerOrganisationData.entranceMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.entranceMarker)
  end

  if playerOrganisationData.garageMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.garageMarker)
  end

  deleteZones()

  if blips.organisation then
    SetBlipDisplay(blips.organisation, 0)
    RemoveBlip(blips.organisation)

    blips.organisation = nil
  end

  if blips.orgGarage then
    SetBlipDisplay(blips.orgGarage, 0)
    RemoveBlip(blips.orgGarage)

    blips.orgGarage = nil
  end

  deleteOldOrgLocations()

  if isInInterior.state then
    leaveJobInterior()
  else
    isInInterior = {
      state = false, 
      invitedToInterior = false,
      jobId = nil,
      leaveCoords = vec4(0.0,0.0,0.0,0.0),
    }
    visitedOrgData = {}
  end

  playerOrganisationData = {
    isInOrg = false,
    dataSet = true
  }

  updateKVP()
  removeTargetMenus()
  deleteGaragesAndMedic()
  deleteMoneyLaundryPoints()
  destroyTurfs()
end)


RegisterNetEvent('op-crime:playerFired')
AddEventHandler('op-crime:playerFired', function(jobData)
  if playerOrganisationData.entranceMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.entranceMarker)
  end

  if playerOrganisationData.garageMarker then
    SH.RemoveMarkedCoords(playerOrganisationData.garageMarker)
  end

  deleteZones()
  deleteOldOrgLocations()

  if blips.organisation then
    SetBlipDisplay(blips.organisation, 0)
    RemoveBlip(blips.organisation)

    blips.organisation = nil
  end

  if blips.orgGarage then
    SetBlipDisplay(blips.orgGarage, 0)
    RemoveBlip(blips.orgGarage)

    blips.orgGarage = nil
  end

  playerOrganisationData = {
    isInOrg = false,
    dataSet = true
  }

  if isInInterior.state then
    isInInterior.invitedToInterior = true
    visitedOrgData = jobData
  else
    isInInterior = {
      state = false, 
      invitedToInterior = false,
      jobId = nil,
      leaveCoords = vec4(0.0,0.0,0.0,0.0),
    }
    visitedOrgData = {}
  end

  updateKVP()
  deleteGaragesAndMedic()
  deleteMoneyLaundryPoints()
  removeTargetMenus()
  destroyTurfs()
end)

-----------------------------------------------
-- OPEN BOSSMENU FUNCTIONS
-----------------------------------------------

function searchPlayerJob(identifier, data, cb, data2)
  if data and data2 then
    if type(data) ~= "table" then
      print('[error] - data type is not table!! (client.lua:839) ', type(data))
    else
      for k, v in pairs(data) do
          local jobIdentifier = v.identificator and trim(v.identificator) or ""
          if identifier == jobIdentifier then
              v.job = data2[tostring(v.jobId)]
              return cb(v) 
          end
      end
      cb(nil) 
    end
  else
      Fr.TriggerServerCallback('op-crime:getOrgsData', function(res)
        if res.status == false then return cb(nil) end

        if type(res.playersJobs) ~= "table" then
          print('[error] - res.playersJobs type is not table!! (client.lua:853) ', type(res.playersJobs))
        else
          for k, v in pairs(res.playersJobs) do
              local jobIdentifier = v.identificator and trim(v.identificator) or ""
              if identifier == jobIdentifier then
                  v.job = res.data[tostring(v.jobId)]
                  return cb(v) 
              end
          end
          cb(nil) 
        end
      end)
  end
end

function openBossMenu(isUpdate, orgId)
  if playerOrganisationData.isInOrg then
    if playerOrganisationData.jobId then
      if orgId then
        if playerOrganisationData.jobId ~= orgId then
          return print('not yours organization.')
        end
      end

        Fr.TriggerServerCallback('op-crime:openBossMenu', function(response)
          if response then
            if response.status then
              local playerData = Fr.GetPlayerData()
              local identifier = trim(playerData[Fr.identificatorTable])
            
              local intDisable = false
              if not response.isInteriorMode then
                intDisable = true
              end

              local interiors = {}
              for k, v in pairs(interiorsCfg) do 
                table.insert(interiors, v)
              end

              local isGarageDisabled = Config.GarageDisableMarker() or Config.Misc.disableGarage
            
              local bossMenuData = {
                garageDisabled = isGarageDisabled,
                stashCapacityUpgradePer = Config.Misc.stashCapacityUpgradePer,
                ranksLimit = Config.Misc.ranksLimit,
                membersLimit = Config.Misc.membersLimit,
                disableMedic = Config.Medic.Disable,
                disableLaundry = Config.MoneyLaundry.Disable,
                player = {
                  name = response.name,
                  rank = response.rank,
                  status = "Online",
                  identificator = response.identificator,
                  startDate = response.startDate,
                  totalTime = response.totalTime,
                  actionsHistory = response.actionsHistory
                },
                membersList = response.membersList,
                org = {
                  name = response.label,
                  lvl = response.lvl,
                  totalExp = response.exp,
                  lastLvlExp = (response.lvl * 500) - 500,
                  newLvlExp = response.lvl * 500,
                  totalMembers = 0,
                  totalVehicles = 0,
                  totalOnline = 0,
                  dailyTaks = {}
                },
                ranks = response.ranks,
                permissionsList = {
                  {name = "bossmenu_access"},
                  {name = "garage_access"},
                  {name = "storage_access"},
                  {name = "blackmedic_access"},
                  {name = "moneylaundry_access"}
                },
                finances = response.finances,
                vehicles = response.vehicles,
                vehicleStore = {},
                battlePass = {
                  freeRewards = {},
                  premiumRewards = {},
                  ownPremium = false,
                  pricePremium = 0,
                  timer = "",
                  BattlePassProgress = {},
                  freeBattlePassProgress = {},
                },
                upgrades = response.upgrades,
                zones = {},
                garages = {},
                blackmedicLocations = {},
                missions = {},
                interiors = interiors,
                playerOrgCoords = vec4(0.0, 0.0, 0.0, 0.0),
                moneyLaundryCoords = Config.MoneyLaundry.laundryMisc.location,
                battlePassDisabled = Config.Tablet.DisableSeasonPass,
                interiorsDisabled = intDisable,
                orgColor = playerOrganisationData.job.color
              }
            
              SendReactMessage('setBossMenuData', bossMenuData)
              SendReactMessage('setBossMenuVisible', true)
              CurrentFrame = "setBossMenuVisible"
              SetNuiFocus(true, true)
            else
              sendNotify(TranslateIt('someoneinbossmenu'), "error", 5)
            end
          else
            sendNotify(TranslateIt('bossmenu_nopermissions'), "error", 5)
          end
        end)
    end
  end
end