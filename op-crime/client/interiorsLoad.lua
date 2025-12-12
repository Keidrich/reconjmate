loadedInteriors = {}

RegisterNetEvent('op-crime:updateInteriors', function(data)
    LoadInteriors(data)
end)

function LoadInteriors(data)
    local dataToPairs
    if data then
        dataToPairs = data
    else 
        dataToPairs = interiorsCfg
    end

    if type(dataToPairs) ~= "table" then
        print('[error] - dataToPairs type is not table!! (interiorsLoad.lua:16) ', type(dataToPairs))
    else
        for k, v in pairs(dataToPairs) do
            if loadedInteriors[k] then
                SH.RemoveMarkedCoords(loadedInteriors[k].entrance)
                SH.RemoveMarkedCoords(loadedInteriors[k].bossmenu)
                SH.RemoveMarkedCoords(loadedInteriors[k].stash)
                SH.RemoveMarkedCoords(loadedInteriors[k].locker)
            else 
                loadedInteriors[k] = {}
            end

            local entrance = v.coords and v.coords.entrance
            local x = tonumber(entrance and entrance.x) or 0
            local y = tonumber(entrance and entrance.y) or 0
            local z = tonumber(entrance and entrance.z) or 0
            
            loadedInteriors[k].entrance = SH.MarkNewCoords(vec3(x, y, z), {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
            function()
                -- Nothing 
            end, function()
            leaveJobInterior()
            end, {
                name = "interior_entrance_" .. k,
                label = TranslateIt('taget_interiorLeave'),
                icon = TranslateIt('taget_interiorLeave_icon')
            })

            local bMenuCoords = v.coords and v.coords.bossmenu
            local x2 = tonumber(bMenuCoords and bMenuCoords.x) or 0
            local y2 = tonumber(bMenuCoords and bMenuCoords.y) or 0
            local z2 = tonumber(bMenuCoords and bMenuCoords.z) or 0
        
            loadedInteriors[k].bossmenu = SH.MarkNewCoords(vec3(x2, y2, z2), {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
            function()
                -- Nothing 
            end, function()
                if isInInterior and not isInInterior.invitedToInterior and playerOrganisationData.job.isInteriorMode then
                    openBossMenu()
                else
                    sendNotify(TranslateIt('invitedToOrg'), "error", 5)
                end
            end, {
                name = "interior_bossmenu_" .. k,
                label = TranslateIt('target_bossmenu'),
                icon = TranslateIt('target_bossmenu_icon')
            })

            local stashCoords = v.coords and v.coords.stash
            local x3 = tonumber(stashCoords and stashCoords.x) or 0
            local y3 = tonumber(stashCoords and stashCoords.y) or 0
            local z3 = tonumber(stashCoords and stashCoords.z) or 0

            loadedInteriors[k].stash = SH.MarkNewCoords(vec3(x3, y3, z3), {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
            function()
                -- Nothing 
            end, function()
                if isInInterior and not isInInterior.invitedToInterior and playerOrganisationData.job.isInteriorMode then
                    openStash()
                else
                    sendNotify(TranslateIt('invitedToOrg'), "error", 5)
                end
            end, {
                name = "interior_stash_" .. k,
                label = TranslateIt('target_stash'),
                icon = TranslateIt('target_stash_icon')
            })

            local lockerCoords = v.coords and v.coords.locker
            local x4 = tonumber(lockerCoords and lockerCoords.x) or 0
            local y4 = tonumber(lockerCoords and lockerCoords.y) or 0
            local z4 = tonumber(lockerCoords and lockerCoords.z) or 0

            loadedInteriors[k].locker = SH.MarkNewCoords(vec3(x4, y4, z4), {type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor}, false, false,
            function()
                -- Nothing 
            end, function()
                if isInInterior and not isInInterior.invitedToInterior and playerOrganisationData.job.isInteriorMode then
                    openCloakRoom()
                else
                    sendNotify(TranslateIt('invitedToOrg'), "error", 5)
                end
            end, {
                name = "interior_locker_" .. k,
                label = TranslateIt('target_locker'),
                icon = TranslateIt('target_locker_icon')
            })
        end
    end
end