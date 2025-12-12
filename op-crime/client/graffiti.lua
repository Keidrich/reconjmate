editing = false
ActivePosters = {}
CurrentPoster = {}
GLOBAL_COORDS = nil
duiReady = false
_G.spraysList = {}

GetCoordsInFrontOfCam = function(...)   
	local unpack = table.unpack   
	local coords,direction = GetGameplayCamCoord(), RotationToDirection()   
	local inTable  = {...}   
	local retTable = {}    
	if (#inTable == 0) or (inTable[1] < 0.000001) then
		inTable[1] = 0.000001
	end    
	for k,distance in pairs(inTable) do     
		if (type(distance) == "number") then       
			if (distance == 0) then         
				retTable[k] = coords       
			else         
				retTable[k] = vector3(coords.x + (distance * direction.x), coords.y + (distance * direction.y), coords.z + (distance * direction.z))  
			end     
		end   
	end   
	return unpack(retTable)
end

RotationToDirection = function(rot)
	rot = rot or GetGameplayCamRot(2)
	local rotZ = rot.z  * ( 3.141593 / 180.0 )
	local rotX = rot.x  * ( 3.141593 / 180.0 )
	local c = math.cos(rotX)
	local multXY = math.abs(c)   
	local res = vector3((math.sin(rotZ) * -1) * multXY, math.cos(rotZ) * multXY, math.sin(rotX)) 
	return res 
end

function DrawSelectedArea(PointA, PointB, minZ, maxZ, r, g, b, a)
    if minZ > maxZ then 
        DrawPoly(PointB.x, PointB.y, maxZ, PointB.x, PointB.y, minZ, PointA.x, PointA.y, minZ, r, g, b, a)
        DrawPoly(PointB.x, PointB.y, maxZ, PointA.x, PointA.y, minZ, PointA.x, PointA.y, maxZ, r, g, b, a)
    else
        DrawPoly(PointB.x, PointB.y, minZ, PointB.x, PointB.y, maxZ, PointA.x, PointA.y, maxZ, r, g, b, a)
        DrawPoly(PointB.x, PointB.y, minZ, PointA.x, PointA.y, maxZ, PointA.x, PointA.y, minZ, r, g, b, a)
    end
end

function DrawImageOnArea(PointA, PointB, minZ, maxZ, r, g, b, a, texture, dict)
    if minZ > maxZ then 
        DrawSpritePoly(PointB.x, PointB.y, maxZ, PointB.x, PointB.y, minZ, PointA.x, PointA.y, minZ, r, g, b, a, texture, dict, 1.0, 1.0, 1.0, 1.0, 0.0, 1.0, 0.0, 0.0, 1.0)
	    DrawSpritePoly(PointA.x, PointA.y, minZ, PointA.x, PointA.y, maxZ, PointB.x, PointB.y, maxZ, r, g, b, a, texture, dict, 0.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 1.0, 1.0)
    else
        DrawSpritePoly(PointB.x, PointB.y, minZ, PointB.x, PointB.y, maxZ, PointA.x, PointA.y, maxZ, r, g, b, a, texture, dict, 1.0, 1.0, 1.0, 1.0, 0.0, 1.0, 0.0, 0.0, 1.0)
	    DrawSpritePoly(PointA.x, PointA.y, maxZ, PointA.x, PointA.y, minZ, PointB.x, PointB.y, minZ, r, g, b, a, texture, dict, 0.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 1.0, 1.0)
    end
end

CreateThread(function()
    while true do
        local sleep = 1500
        for k,v in pairs(ActivePosters) do
            if #(GLOBAL_COORDS - v.pointA) < Config.Graffiti.RenderDistance or #(GLOBAL_COORDS - v.pointB) < Config.Graffiti.RenderDistance then
                sleep = 0
                DrawImageOnArea(v.pointA, v.pointB, v.pointA.z, v.pointB.z, 255, 255, 255, 255, v.txd, v.txn)
            end
        end
        Wait(sleep)
    end
end)

RegisterNUICallback('onDuiReady', function(data, cb)
    cb(true)
    duiReady = true
end)

local previewDui = nil

function setupPreviewDui()
    if previewDui then 
        destroyPreviewDui()
    end 

    duiReady = false
    previewDui = {}

    local pxW = 1920
    local pxH = 1080

    previewDui.duiObject = CreateDui(
        string.format("https://cfx-nui-%s/dui/dui.html", GetCurrentResourceName()),
        pxW, pxH
    )
    previewDui.duiHandle = GetDuiHandle(previewDui.duiObject)

    local txdName = 'dui_texture_preview'
    local txnName = 'dui_render_preview'

    local txd = CreateRuntimeTxd(txdName)
    CreateRuntimeTextureFromDuiHandle(txd, txnName, previewDui.duiHandle)

    previewDui = {
        duiHandle = previewDui.duiHandle,
        duiObject = previewDui.duiObject,
        txd = txdName,   
        txn = txnName,   
    }

    while not duiReady do Wait(50) end
    SendDuiMessage(previewDui.duiObject, json.encode({
        action   = "setGangName",
        gangName = LocalPlayer.state.gangName,
        color    = playerOrganisationData.job.color
    }))
end

function destroyPreviewDui()
    DestroyDui(previewDui.duiObject)
    previewDui = nil
end

function getClosestGraffiti()
    local playerPed = PlayerPedId()
    local playerCoords = GetEntityCoords(playerPed)

    local nearestId = nil
    local nearestDist = nil
    
    for k, v in pairs(ActivePosters) do
        local dist = #(playerCoords - v.center)
        if nearestId and nearestDist then
            if nearestDist > dist then 
                nearestId = v.id
                nearestDist = dist
            end
        else
            nearestId = v.id
            nearestDist = dist
        end
    end

    if nearestDist and nearestDist < 3.0 then
        return nearestId
    else
        return false
    end
end

function PlaceImage(index)
    editing = true
    CurrentPoster = {}

    local aspect = 2.5 
    local scale = 1.0

    showTextUi(TranslateIt('graffiti_helpmenu'), 'left-center', false, true)

    setupPreviewDui()
    local maxWidth = false
    local minWidth = false

    while editing do
        DisableControlAction(0, 38, true) 
        DisableControlAction(0, 15, true) 
        DisableControlAction(0, 14, true) 

        local change = 0.0
        local fast = IsControlPressed(0, 21) 
        
        if IsControlPressed(0, 73) then
            hideTextUI()
            destroyPreviewDui()
            editing = false
            return
        end

        if IsDisabledControlPressed(0, 15) then 
            if not maxWidth then 
                change = fast and 0.05 or 0.01
            end
        elseif IsDisabledControlPressed(0, 14) then 
            if not minWidth then
                change = fast and -0.05 or -0.01
            end
        end

        scale = math.max(0.1, scale + change)
        local width = aspect * scale
        local height = scale

        if width >= Config.Graffiti.Settings.MaxSize then 
            maxWidth = true
        else
            maxWidth = false
        end

        if width <= Config.Graffiti.Settings.MinSize then 
            minWidth = true
        else
            minWidth = false
        end

        local start, fin = GetCoordsInFrontOfCam(0, 5000)
        local ray = StartShapeTestRay(start.x, start.y, start.z, fin.x, fin.y, fin.z, 4294967295, cache.ped, 5000)
        local retval, hit, hitPos, hitNormal, materialHash, entityHit = GetShapeTestResultIncludingMaterial(ray)

        if hit then
            local ped = PlayerPedId()
            local pedCoords = GetEntityCoords(ped)

            local distance = #(pedCoords - hitPos)
            if distance > 3.0 then
                showTextUi(TranslateIt('graffiti_spraying_toofar'), 'ban', false, true)
                Wait(500)
                hideTextUI()
                goto continue_loop 
            end

            if entityHit and entityHit ~= 0 then
                if IsEntityAVehicle(entityHit) 
                or IsEntityAPed(entityHit) 
                or IsPedAPlayer(entityHit) then
                    showTextUi(TranslateIt('graffiti_spraying_notpossible'), 'triangle-exclamation', false, true)
                    Wait(500)
                    hideTextUI()
                    goto continue_loop
                end
            end

            if Config.GraffitiForbiddenMaterials[materialHash] then
                showTextUi(TranslateIt('graffiti_spraying_notpossible'), 'triangle-exclamation', false, true)
                Wait(500)
                hideTextUI()
                goto continue_loop
            end

            showTextUi(TranslateIt('graffiti_helpmenu'), 'left-center', false, true)
            local right = vector3(-hitNormal.y, hitNormal.x, 0.0)
            local up = vector3(0.0, 0.0, 1.0)

            local hw = width / 2
            local hh = height / 2

            local p1 = hitPos - right * hw - up * hh -- lewy dolny
            local p2 = hitPos + right * hw - up * hh -- prawy dolny
            local p3 = hitPos + right * hw + up * hh -- prawy górny
            local p4 = hitPos - right * hw + up * hh -- lewy górny

            if Config.Debug then
                DrawSphere(hitPos, 0.05, 0, 255, 0, 0.5)
                DrawLine(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z, 0, 255, 0, 255)
                DrawLine(p2.x, p2.y, p2.z, p3.x, p3.y, p3.z, 0, 255, 0, 255)
                DrawLine(p3.x, p3.y, p3.z, p4.x, p4.y, p4.z, 0, 255, 0, 255)
                DrawLine(p4.x, p4.y, p4.z, p1.x, p1.y, p1.z, 0, 255, 0, 255)
            end

            DrawImageOnArea(p1, p3, p1.z, p3.z, 255, 255, 255, 255, previewDui.txd, previewDui.txn)

            if IsDisabledControlJustReleased(0, 38) then
                editing = false
                CurrentPoster.pointA = p1
                CurrentPoster.pointB = p3
                CurrentPoster.index = index
                CurrentPoster.width = width * 1000
                CurrentPoster.height = height * 1000
                CurrentPoster.gangName = playerOrganisationData.job.label
                CurrentPoster.color = playerOrganisationData.job.color
                CurrentPoster.center = hitPos

                local nearbyGraffiti = getClosestGraffiti()

                if nearbyGraffiti then 
                    hideTextUI()
                    destroyPreviewDui()
                    return sendNotify(TranslateIt('graffiti_spraying_notpossible'), 'error', 5)
                end
                
                local ped = PlayerPedId()
                hideTextUI()
                destroyPreviewDui()
                TaskTurnPedToFaceCoord(ped, hitPos.x, hitPos.y, hitPos.z, 600)
                TaskLookAtCoord(ped, hitPos.x, hitPos.y, hitPos.z, 10000, 2048, 3)
                Wait(350)
                SprayAnimation()
                TriggerServerEvent('op-crime:finalizeGraffitiSpray', CurrentPoster, currentTurf)
                graffitiPainted()
            end
        end

        ::continue_loop::
        Wait(0)
    end
end

graffitisDuiList = {}
graffitisBlipsList = {}

local function HexToInt_RRGGBBAA(hex)
    hex = hex:gsub("#","")
    if #hex == 6 then hex = hex .. "FF" end
    local r = tonumber(hex:sub(1,2),16)
    local g = tonumber(hex:sub(3,4),16)
    local b = tonumber(hex:sub(5,6),16)
    local a = tonumber(hex:sub(7,8),16)
    return r*0x1000000 + g*0x10000 + b*0x100 + a
end

RegisterNetEvent('op-crime:addNewGraffiti', function(graffitiData)
    spraysList[tostring(graffitiData.index)] = graffitiData

    if Config.Graffiti.Blip and Config.Graffiti.Blip.Enable then 
        local x, y, z = graffitiData.center.x, graffitiData.center.y, graffitiData.center.z
        local r = tonumber(Config.Graffiti.Blip.Radius) or 50.0
        if r < 25.0 then r = 25.0 end
        
        local argdaw = HexToInt_RRGGBBAA(graffitiData.color)
        local blip = AddBlipForRadius(x, y, z, r)
        SetBlipHighDetail(blip, true)
        SetBlipAsShortRange(blip, false)
        SetBlipAlpha(blip, 124)
        SetBlipColour(blip, argdaw)

        graffitisBlipsList[tostring(graffitiData.index)] = blip
    end
end)

CreateThread(function()
    while true do
        GLOBAL_COORDS = GetEntityCoords(PlayerPedId())

        for k, v in pairs(spraysList) do 
            local dist = #(v.center - GLOBAL_COORDS)
            if dist < Config.Graffiti.RenderDistance then 
                if not ActivePosters[tostring(v.index)] then
                    createDUI(v)
                end
            else 
                if ActivePosters[tostring(v.index)] then
                    deleteDUI(v.index)
                end
            end
        end
        Wait(1100)
    end
end)

function createSpraysBlips()
    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then
            if Config.Graffiti.Blip and Config.Graffiti.Blip.Enable then 
                for k, data in pairs(spraysList) do
                    local x, y, z = data.center.x, data.center.y, data.center.z
                    local r = tonumber(Config.Graffiti.Blip.Radius) or 50.0
                    if r < 25.0 then r = 25.0 end
                    
                    local argdaw = HexToInt_RRGGBBAA(data.color)
                    local blip = AddBlipForRadius(x, y, z, r)
                    SetBlipHighDetail(blip, true)
                    SetBlipAsShortRange(blip, false)
                    SetBlipAlpha(blip, 124)
                    SetBlipColour(blip, argdaw)

                    graffitisBlipsList[tostring(data.index)] = blip
                end
            end
        end
    end
end

function deleteDUI(index)
    if ActivePosters[tostring(index)] then 
        debugPrint('Deleted DUI:', index)
        DestroyDui(ActivePosters[tostring(index)].duiObject)
        ActivePosters[tostring(index)] = nil
    end
end

function createDUI(data)
    debugPrint('creating dui', data.index)

    duiReady = false
    graffitisDuiList[data.index] = {}
    local pxW = 1920
    local pxH = 1080

    graffitisDuiList[data.index].duiObject = CreateDui(
        string.format("https://cfx-nui-%s/dui/dui.html", GetCurrentResourceName()),
        pxW, pxH
    )
    graffitisDuiList[data.index].duiHandle = GetDuiHandle(graffitisDuiList[data.index].duiObject)

    local txdName = 'dui_texture_' .. data.index
    local txnName = 'dui_render_'  .. data.index

    local txd = CreateRuntimeTxd(txdName)
    CreateRuntimeTextureFromDuiHandle(txd, txnName, graffitisDuiList[data.index].duiHandle)

    ActivePosters[tostring(data.index)] = {
        id = data.index,
        width   = data.width,
        height  = data.height,
        pointA = data.pointA,
        pointB = data.pointB,
        txd = txdName,   
        txn = txnName,   
        gangName = data.gangName,
        color = data.color,
        center = data.center,
        duiObject = graffitisDuiList[data.index].duiObject
    }

    while not duiReady do Wait(50) end
    SendDuiMessage(graffitisDuiList[data.index].duiObject, json.encode({
        action   = "setGangName",
        gangName = data.gangName,
        color    = data.color
    }))
end

function SprayAnimation()
    local ped = PlayerPedId()
    local isCancelled = false

    Citizen.CreateThread(function()
        Wait(2000)
        while not isCancelled do
            SprayEffects()
            Wait(5000)
        end
    end)

    useProgressBar(TranslateIt('progress_bar_spraying'), 10000, {
        dict = "anim@scripted@freemode@postertag@graffiti_spray@male@",
        clip = "spray_can_var_01_male"
    }, true, function()
        ClearPedTasks(ped)
        DeleteObject(canObj)
        isCancelled = true
    end, function()
        ClearPedTasks(ped)
        DeleteObject(canObj)
        isCancelled = true
    end, {
        model = "prop_cs_spray_can",
        bone = 28422,
        pos = {
            x = 0.0,
            y = 0.0,
            z = 0.0700,
        },
        rot = {
            x = 0.0017365,
            y = 0.0,
            z = 0.0,
        }
    })
end

function SprayEffects()
    local dict = "scr_recartheft"
    local name = "scr_wheel_burnout"

    local ped = PlayerPedId()
    local fwd = GetEntityForwardVector(ped)
    local coords = GetEntityCoords(ped) + fwd * 0.5 + vector3(0.0, 0.0, -0.5)

	RequestNamedPtfxAsset(dict)
    while not HasNamedPtfxAssetLoaded(dict) do
        Citizen.Wait(0)
	end

	local pointers = {}
    local color = HexToRGB(playerOrganisationData.job.color)
    local heading = GetEntityHeading(ped)

    UseParticleFxAssetNextCall(dict)
    SetParticleFxNonLoopedColour(color[1] / 255, color[2] / 255, color[3] / 255)
    SetParticleFxNonLoopedAlpha(1.0)
    local ptr = StartNetworkedParticleFxNonLoopedAtCoord(
        name,
        coords.x, coords.y, coords.z + 2.0,
        0.0, 0.0, heading,
        0.7,
        0.0, 0.0, 0.0
    )
    RemoveNamedPtfxAsset(dict)
end

RegisterNetEvent('op-crime:useSpray', function()
    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then
            Fr.TriggerServerCallback('op-crime:paintGraffiti', function(res)
                if res.additional == "timeout" then 
                    return sendNotify(TranslateIt('spray_cooldown'), "error", 5)
                end

                if res.status then
                    PlaceImage(res.id)
                else
                    sendNotify(TranslateIt('nograffiti'), "error", 5)
                end
            end)
        else
            sendNotify(TranslateIt('notinorg'), "error", 5)
        end
    else
        sendNotify(TranslateIt('notinorg'), "error", 5)
    end
end)

RegisterNetEvent('op-crime:useRemover', function()
    local closest = getClosestGraffiti()
    if closest then
        Fr.TriggerServerCallback('op-crime:useRemover', function(res)
            if res.additional == "timeout" then 
                return sendNotify(TranslateIt('spray_cooldown'), "error", 5)
            end
            
            if res.status then
                startRemovingGraffiti(closest)
            else
                sendNotify(TranslateIt('noremover'), "error", 5)
            end
        end)
    else 
        sendNotify(TranslateIt('noclosestgraffiti'), "error", 5)
    end
end)

function startRemovingGraffiti(graffitiIndex)
    local ped = PlayerPedId()
    useProgressBar(TranslateIt('progress_bar_removing'), 10000, {
        dict = "amb@world_human_maid_clean@",
        clip = "base"
    }, true, function()
        TriggerServerEvent('op-crime:finalizeGraffitiRemove', graffitiIndex, currentTurf)
        graffitiRemoved()
        ClearPedTasks(ped)
    end, function()
        ClearPedTasks(ped)
    end, {
        model = "prop_sponge_01",
        bone = 28422,
        pos = {
            x = 0.0,
            y = 0.0,
            z = -0.01,
        },
        rot = {
            x = 90.0,
            y = 0.0,
            z = 0.0,
        }
    })
end

RegisterNetEvent('op-crime:removeGraffiti', function(graffitiIndex)
    spraysList[tostring(graffitiIndex)] = nil
    if ActivePosters[tostring(graffitiIndex)] then 
        DestroyDui(ActivePosters[tostring(graffitiIndex)].duiObject)
        ActivePosters[tostring(graffitiIndex)] = nil
    end

    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then
            if Config.Graffiti.Blip and Config.Graffiti.Blip.Enable then 
                if graffitisBlipsList[tostring(graffitiIndex)] then 
                    RemoveBlip(graffitisBlipsList[tostring(graffitiIndex)])
                end
            end
        end
    end
end)

function HexToRGB(hex)
    hex = hex:gsub("#", "")

    local r = tonumber(hex:sub(1, 2), 16)
    local g = tonumber(hex:sub(3, 4), 16)
    local b = tonumber(hex:sub(5, 6), 16)

    return {r, g, b}
end