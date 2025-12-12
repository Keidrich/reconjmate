local cam = nil
local isCamActive = false
local camPos = vector3(0.0, 0.0, 0.0)
local camRot = vector3(0.0, 0.0, 0.0)
local camFov = 50.0
local moveSpeed = cameraMode["moveSpeed"]
local rotSpeed = cameraMode["rotSpeed"]
local zoomSpeed = cameraMode["zoomSpeed"]
local mouseSpeed = cameraMode["mouseSpeed"]
local currentFilter = 0
local isBlurred = false
local filters = nil
local currentFilterIndex = 0
local hudShown = false
local areaSize = cameraMode["areaSize"]
local areaCenter = vector3(0.0, 0.0, 0.0)

local lastUpdateTime = 0
local updateInterval = 0

local filter = LoadResourceFile(GetCurrentResourceName(), 'client/timecycles.lua')
filters = load(filter)()

local function CycleNextFilter()
    if isCamActive then
        currentFilterIndex = (currentFilterIndex % #filters) + 1
        SetTimecycleModifier(filters[currentFilterIndex])
        SetTimecycleModifierStrength(1.0)
    end
end

local function CyclePreviousFilter()
    if isCamActive then
        currentFilterIndex = ((currentFilterIndex - 2 + #filters) % #filters) + 1
        SetTimecycleModifier(filters[currentFilterIndex])
        SetTimecycleModifierStrength(1.0)
    end
end

local function ActivateFreecam()
    if not isCamActive then
        local playerPed = PlayerPedId()
        local playerPos = GetEntityCoords(playerPed)
        camPos = GetGameplayCamCoord()
        camRot = GetGameplayCamRot(2)

        areaCenter = playerPos
        
        cam = CreateCam("DEFAULT_SCRIPTED_CAMERA", true)
        SetCamActive(cam, true)
        RenderScriptCams(true, false, 0, true, true)
        
        SetCamCoord(cam, camPos.x, camPos.y, camPos.z)
        SetCamRot(cam, camRot.x, camRot.y, camRot.z, 2)
        SetCamFov(cam, camFov)
        
        isCamActive = true
        hudShown = true
        SetNuiFocus(false, false)
        SendNUIMessage({type = "toggleUI", show = true})
        
        FreezeEntityPosition(playerPed, true)
    end
end

local function DeactivateFreecam()
    if isCamActive then
        SetCamActive(cam, false)
        RenderScriptCams(false, false, 0, true, true)
        DestroyCam(cam, true)
        cam = nil
        camFov = 50.0
        isCamActive = false
        hudShown = false
        SetNuiFocus(false, false)
        SendNUIMessage({type = "toggleUI", show = false})
        
        ClearTimecycleModifier()
        SetTimecycleModifierStrength(0.0)
        currentFilterIndex = 0
        isBlurred = false

        local playerPed = PlayerPedId()
        FreezeEntityPosition(playerPed, false)
        for _, control in ipairs({30, 31, 32, 33, 0}) do
            EnableControlAction(0, control, true)
        end
    end
end

local function UpdateCamera()
    if isCamActive then
        local mouseX = GetDisabledControlNormal(0, 1)
        local mouseY = GetDisabledControlNormal(0, 2)
        
        local rotX = -mouseY * rotSpeed * mouseSpeed
        local rotZ = -mouseX * rotSpeed * mouseSpeed
        
        camRot = camRot + vector3(rotX, 0.0, rotZ)
        
        if camRot.x > 89.0 then camRot = vector3(89.0, camRot.y, camRot.z)
        elseif camRot.x < -89.0 then camRot = vector3(-89.0, camRot.y, camRot.z)
        end

        if IsDisabledControlPressed(0, cameraMode["tiltLeftKey"]) then
            camRot = camRot + vector3(0.0, -rotSpeed, 0.0)
        elseif IsDisabledControlPressed(0, cameraMode["tiltRightKey"]) then
            camRot = camRot + vector3(0.0, rotSpeed, 0.0)
        end

        if IsControlJustPressed(0, cameraMode["tiltResetKey"]) then
            camRot = vector3(camRot.x, 0.0, camRot.z)
        end
        
        local rotMat = GenerateRotationMatrix(camRot)
        local forwardVec = RotateVector(vector3(0.0, 1.0, 0.0), rotMat)
        local rightVec = RotateVector(vector3(1.0, 0.0, 0.0), rotMat)
        
        forwardVec = vector3(forwardVec.x, forwardVec.y, 0.0)
        rightVec = vector3(rightVec.x, rightVec.y, 0.0)
        
        forwardVec = forwardVec / #forwardVec
        rightVec = rightVec / #rightVec
        
        local newPos = camPos

        if IsDisabledControlPressed(0, cameraMode["moveForwardKey"]) then
            newPos = newPos + forwardVec * moveSpeed
        end
        
        if IsDisabledControlPressed(0, cameraMode["moveBackwardKey"]) then
            newPos = newPos - forwardVec * moveSpeed
        end

        if IsDisabledControlPressed(0, cameraMode["moveLeftKey"]) then
            newPos = newPos - rightVec * moveSpeed
        end

        if IsDisabledControlPressed(0, cameraMode["moveRightKey"]) then
            newPos = newPos + rightVec * moveSpeed
        end

        local playerPed = PlayerPedId()
        local playerPos = GetEntityCoords(playerPed)
        
        if IsDisabledControlPressed(0, cameraMode["moveUpKey"]) then
            newPos = newPos + vector3(0, 0, moveSpeed)
        elseif IsDisabledControlPressed(0, cameraMode["moveDownKey"]) then
            newPos = newPos - vector3(0, 0, moveSpeed)
        end

        newPos = vector3(
            math.max(areaCenter.x - areaSize/2, math.min(newPos.x, areaCenter.x + areaSize/2)),
            math.max(areaCenter.y - areaSize/2, math.min(newPos.y, areaCenter.y + areaSize/2)),
            math.max(playerPos.z - 0.88, math.min(newPos.z, areaCenter.z + areaSize/2))
        )

        camPos = newPos
        
        if IsDisabledControlPressed(0, cameraMode["zoomInKey"]) then
            camFov = math.max(camFov - zoomSpeed, 0.0)
        elseif IsDisabledControlPressed(0, cameraMode["zoomOutKey"]) then
            camFov = math.min(camFov + zoomSpeed, 120.0)
        end
        
        if IsDisabledControlJustReleased(0, cameraMode["nextFilterKey"]) then
            CycleNextFilter()
        elseif IsDisabledControlJustReleased(0, cameraMode["previousFilterKey"]) then
            CyclePreviousFilter()
        end
        
        SetCamCoord(cam, camPos.x, camPos.y, camPos.z)
        SetCamRot(cam, camRot.x, camRot.y, camRot.z, 2)
        SetCamFov(cam, camFov)
    end
end

local function ChangeFilter(index)
    if isCamActive then
        if index >= 1 and index <= #filters then
            currentFilter = index
            SetTimecycleModifier(filters[index])
        elseif index == 0 then
            currentFilter = 0
            ClearTimecycleModifier()
        end
    end
end

local function ToggleBlur()
    if isCamActive then
        isBlurred = not isBlurred
        if isBlurred then
            SetCamUseShallowDofMode(cam, true)
            SetCamNearDof(cam, 1.5)
            SetCamFarDof(cam, 30.0)
            SetCamDofStrength(cam, 2.0)
        else
            SetCamUseShallowDofMode(cam, false)
        end
    end
end

Citizen.CreateThread(function()
    while true do
        if isCamActive then
            Citizen.Wait(0)
            local currentTime = GetGameTimer()
            
            for _, control in ipairs({30, 31, 32, 33, 0}) do
                DisableControlAction(0, control, true)
            end

            if currentTime - lastUpdateTime >= updateInterval then
                UpdateCamera()
                lastUpdateTime = currentTime
            end

            if isBlurred then
                SetUseHiDof()
            end

            if IsControlJustPressed(0, cameraMode["on_offDOF"]) then
                ToggleBlur()
            end

            if IsControlJustPressed(0, cameraMode["show_hideUI"]) then
                hudShown = not hudShown
                SetNuiFocus(false, false)
                SendNUIMessage({type = "toggleUI", show = hudShown})
            end
        else
            Citizen.Wait(1000)
        end
    end
end)

function GenerateRotationMatrix(rot)
    local radX, radY, radZ = math.rad(rot.x), math.rad(rot.y), math.rad(rot.z)
    local sinX, cosX = math.sin(radX), math.cos(radX)
    local sinY, cosY = math.sin(radY), math.cos(radY)
    local sinZ, cosZ = math.sin(radZ), math.cos(radZ)
    
    return {
        {
            cosY * cosZ,
            cosX * sinZ + sinX * sinY * cosZ,
            sinX * sinZ - cosX * sinY * cosZ
        },
        {
            -cosY * sinZ,
            cosX * cosZ - sinX * sinY * sinZ,
            sinX * cosZ + cosX * sinY * sinZ
        },
        {
            sinY,
            -sinX * cosY,
            cosX * cosY
        }
    }
end

function RotateVector(vec, rotMat)
    return vector3(
        vec.x * rotMat[1][1] + vec.y * rotMat[2][1] + vec.z * rotMat[3][1],
        vec.x * rotMat[1][2] + vec.y * rotMat[2][2] + vec.z * rotMat[3][2],
        vec.x * rotMat[1][3] + vec.y * rotMat[2][3] + vec.z * rotMat[3][3]
    )
end

if cameraMode["useCommandToOpen"] then
    RegisterCommand(cameraMode["commandToOpen"], function()
        if isCamActive then
            DeactivateFreecam()
        else
            ActivateFreecam()
        end
    end, false)
end

if cameraMode["useKeyToOpen"] then
    RegisterKeyMapping(cameraMode["commandToOpen"], 'Toggle Camera Mode', 'keyboard', cameraMode["open_closeCamKey"])
end