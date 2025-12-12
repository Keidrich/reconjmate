local prevVehCam    = nil
local threadRunning = false
local forcedFP      = false
local burstUntil    = 0
local lastAimAt     = 0
local RELEASE_MS    = 400

local CTX_IN_VEHICLE = 1
local CTX_ON_BIKE    = 2
local CTX_IN_BOAT    = 3
local CTX_IN_AIR     = 4
local CTX_IN_HELI    = 6
local VEHICLE_CONTEXTS = {CTX_IN_VEHICLE, CTX_ON_BIKE, CTX_IN_BOAT, CTX_IN_AIR, CTX_IN_HELI}

local function setContextFP()
    for i = 1, #VEHICLE_CONTEXTS do
        local ctx = VEHICLE_CONTEXTS[i]
        if GetCamViewModeForContext(ctx) ~= 4 then
            SetCamViewModeForContext(ctx, 4)
        end
    end
end

local function enableFP()
    if prevVehCam == nil then
        prevVehCam = GetFollowVehicleCamViewMode()
    end
    if GetFollowVehicleCamViewMode() ~= 4 then
        SetFollowVehicleCamViewMode(4)
    end
    setContextFP()
    forcedFP = true
end

local function disableFP()
    if prevVehCam ~= nil then
        SetFollowVehicleCamViewMode(prevVehCam)
        prevVehCam = nil
    end
    forcedFP = false
end

local function isAimingNow(ped)
    return IsAimCamActive() or IsFirstPersonAimCamActive() or IsPlayerFreeAiming(PlayerId()) or IsPedDoingDriveby(ped)
end

local function startVehicleLoop()
    if threadRunning then return end
    threadRunning = true
    forcedFP = false
    burstUntil = 0
    lastAimAt = 0

    CreateThread(function()
        while IsPedInAnyVehicle(PlayerPedId(), false) do
            local now = GetGameTimer()
            local ped = PlayerPedId()
            local veh = GetVehiclePedIsIn(ped, false)

            if veh ~= 0 then
                local armed  = IsPedArmed(ped, 4)
                local aiming = armed and isAimingNow(ped)

                if aiming then
                    lastAimAt = now
                    if not forcedFP then
                        enableFP()
                        burstUntil = now + 300
                    end

                    if now < burstUntil then
                        DisableAimCamThisUpdate()
                        enableFP()
                        Wait(0)
                    else
                        Wait(120)
                    end
                else
                    if forcedFP and (now - lastAimAt) >= RELEASE_MS then
                        disableFP()
                    end
                    Wait(180)
                end
            else
                Wait(250)
            end
        end

        disableFP()
        threadRunning = false
    end)
end

lib.onCache('vehicle', function(veh, oldVeh)
    if veh then
        startVehicleLoop()
    elseif oldVeh then
        disableFP()
    end
end)
