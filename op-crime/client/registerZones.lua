createdZones = {}
zonesBlips = {}

CurrentPlayerZoneInside = false

zonesNotifications = {}
zoneUnderAttackRadiusBlip = {}

while Framework == nil do Wait(5) end
while not isUiLanguageLoaded do Wait(0) end
while not playerOrganisationData.dataSet do Wait(50) end

function createZones()
    if Config.ZonesMisc.Disable then return end

    if type(createdZones) ~= "table" then
        print('[error] - createdZones type is not table!! (registerZones.lua:16) ', type(createdZones))
    else
        for k, v in pairs(createdZones) do
            v:destroy()
        end
    end

    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then 
            if type(Config.Zones) ~= "table" then
                print('[error] - Config.Zones type is not table!! (registerZones.lua:26) ', type(Config.Zones))
            else
                Fr.TriggerServerCallback('op-crime:getZonesOrgs', function(organisations)
                    for _, zone in pairs(Config.Zones) do 
                        createdZones[zone.index] = zone.Zone()
        
                        local coords = zone.coords
                        local zoneGlobal = GlobalState.Zones[tostring(zone.index)]
        
                        local orgLabel = TranslateIt('zone_notcaptured')
                        if zoneGlobal.orgId ~= 0 then
                            orgLabel = organisations[tostring(zoneGlobal.orgId)] and organisations[tostring(zoneGlobal.orgId)].label or TranslateIt('zone_notcaptured')
                        end
        
                        local label = TranslateIt('blip_zone', zone.label, orgLabel)
                        
                        if Config.Blips.ZonesShowBlipsOnMap then
                            if zonesBlips[zone.index] then
                                SetBlipDisplay(zonesBlips[zone.index], 0)
                                RemoveBlip(zonesBlips[zone.index])
                            end
                            zonesBlips[zone.index] = SH.addBlip(coords, Config.Blips.Zone.blipId, Config.Blips.Zone.blipColor, label)
                        end
        
                        createdZones[zone.index]:onPointInOut(PolyZone.getPlayerPosition,
                        function(isPointInside, point)
                            if isPointInside then
                                onZoneInside(zone)                
                            else
                                onZoneOutSide(zone)
                            end
                        end)
                    end
                end, playerOrganisationData.jobId)
            end
        end
    end
end

createZones()

function deleteZones()
    if Config.ZonesMisc.Disable then return end
    if type(Config.Zones) ~= "table" then
        print('[error] - Config.Zones type is not table!! (registerZones.lua:65) ', type(Config.Zones))
    else
        for _, zone in pairs(Config.Zones) do 
            if zonesBlips[zone.index] then
                SetBlipDisplay(zonesBlips[zone.index], 0)
                RemoveBlip(zonesBlips[zone.index])
            end
        end
    end
end

function checkIfcanProceed(zone, cb)
    if Config.ZonesMisc.Disable then return end
    if zone.orgId == playerOrganisationData.jobId then
        return cb(true)  
    else
        local zoneGlobal = GlobalState.Zones[tostring(zone.index)]
        if zoneGlobal.Timer then
            Fr.TriggerServerCallback('op-crime:getTime', function(currentTime)
                local timeDifference = currentTime - zoneGlobal.Timer

                if timeDifference >= Config.ZonesMisc.ZonesCooldown * 60 then
                    return cb(true)  
                else
                    sendNotify(TranslateIt('zone_recentlyCaptured'), "info", 5)
                end
            end)
        else 
            return cb(true)  
        end
    end  

    cb(false)
end

function onZoneInside(zone)
    if Config.ZonesMisc.Disable then return end
    checkIfcanProceed(zone, function(canProceed)
        if canProceed then
            CurrentPlayerZoneInside = GlobalState.Zones[tostring(zone.index)]
            TriggerServerEvent('op-crime:playerJoinedZone', zone.index)

            if CurrentPlayerZoneInside.orgId == playerOrganisationData.jobId then
                sendNotify(TranslateIt('enteredYourOrg'), "info", 5)
            else
                local zoneData = {
                    zoneName = zone.label,
                    zoneProgressPercentage = 0,
                }
                SendReactMessage('setZoneData', zoneData)

                sendNotify(TranslateIt('startedZoneCapture'), "info", 5)
                SendReactMessage('setZoneCaptureVisible', true)
            end
        end
    end)
end

function onZoneOutSide(zone)
    if Config.ZonesMisc.Disable then return end
    CurrentPlayerZoneInside = false
    TriggerServerEvent('op-crime:playerOutZone', zone.index)
    SendReactMessage('setZoneCaptureVisible', false)
end

AddStateBagChangeHandler('Zones', 'global', function(name, key, value)
    if type(value) ~= "table" then
        print('[error] - value type is not table!! (registerZones.lua:130) ', type(value))
    else
        for k, v in pairs(value) do
            --if v.orgId ~= playerOrganisationData.jobId then
                local attactOrgPlayers = {}

                if type(v.playersInZone) ~= "table" then
                    print('[error] - v.playersInZone type is not table!! (registerZones.lua:137) ', type(v.playersInZone))
                else
                    for _, player in pairs(v.playersInZone) do
                        if player.jobId ~= v.orgId then
                            table.insert(attactOrgPlayers, player)
                        end
                    end
                end

                if not zonesNotifications[tostring(v.index)] then
                    if #attactOrgPlayers > 0 then
                        zonesNotifications[tostring(v.index)] = true

                        local blip = AddBlipForCoord(v.zoneConfig.coords.x, v.zoneConfig.coords.y, v.zoneConfig.coords.z)
                        SetBlipSprite(blip, 161) 
                        SetBlipScale(blip, 1.0)
                        SetBlipColour(blip, 1)          
                        SetBlipDisplay(blip, 8)         
                        SetBlipAsShortRange(blip, false)
                        BeginTextCommandSetBlipName("STRING")
                        AddTextComponentString("Capturing Zone")
                        EndTextCommandSetBlipName(blip)
                        zoneUnderAttackRadiusBlip[tostring(v.index)] = blip

                        Fr.TriggerServerCallback('op-crime:getOrganisationsObject', function(organisations)
                            local orgLabel = organisations[tostring(attactOrgPlayers[1].jobId)].label
                            sendNotify(TranslateIt('zone_capture_byEnemy', orgLabel, v.zoneConfig.label), "info", 5)
                            SetBlipAsShortRange(zonesBlips[tostring(v.index)], false)
                        end, playerOrganisationData.jobId)
                    end
                else
                    if #attactOrgPlayers < 1 then
                        zonesNotifications[tostring(v.index)] = false

                        if zoneUnderAttackRadiusBlip[tostring(v.index)] then
                            SetBlipDisplay(zoneUnderAttackRadiusBlip[tostring(v.index)], 0)
                            RemoveBlip(zoneUnderAttackRadiusBlip[tostring(v.index)])
                        end

                        zoneUnderAttackRadiusBlip[tostring(v.index)] = nil
                        SetBlipAsShortRange(zonesBlips[tostring(v.index)], true)
                    end
                end
            --end
        end
    end

    if CurrentPlayerZoneInside then
        if Config.ZonesMisc.Disable then return end
        local zone = value[tostring(CurrentPlayerZoneInside.index)]
        local zoneData = {
            zoneName = zone.zoneConfig.label,
            zoneProgressPercentage = zone.zoneCapturePercentage,
        }
        SendReactMessage('setZoneData', zoneData)

        if zone.zoneCapturePercentage == 100 then
            SendReactMessage('setZoneCaptureVisible', false)
            sendNotify(TranslateIt('orgCapturedZone'), "success", 5)

            TriggerEvent('op-crime:zoneCaptured')

            if zonesBlips[tostring(zone.index)] then
                SetBlipDisplay(zonesBlips[tostring(zone.index)], 0)
                RemoveBlip(zonesBlips[tostring(zone.index)])
            end
            
            Fr.TriggerServerCallback('op-crime:getOrganisationsObject', function(organisations)
                local coords = zone.zoneConfig.coords
                local orgLabel = organisations[tostring(zone.orgId)].label
                local label = TranslateIt('blip_zone', zone.zoneConfig.label, orgLabel)

                if Config.Blips.ZonesShowBlipsOnMap then 
                    zonesBlips[tostring(zone.index)] = SH.addBlip(coords, Config.Blips.Zone.blipId, Config.Blips.Zone.blipColor, label)
                end
            end, playerOrganisationData.jobId)
        end
    end
end)
