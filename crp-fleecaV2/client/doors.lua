local function norm360(a)
    a = a % 360.0
    if a < 0.0 then a = a + 360.0 end
    return a
end

local function angDiff(to, from)
    return ((to - from + 180.0) % 360.0) - 180.0
end

local function getDoor(v)
    local c = v.vaultcoords
    return GetClosestObjectOfType(c.x, c.y, c.z, 10.0, v.object, false, false, false)
end

local function isAnimating(v) return v._animating == true end
local function setAnimating(v, b) v._animating = b and true or false end

local function animateDoorTo(v, targetDeg, speedDeg, waitMs, epsilon, onDone)
    local obj = getDoor(v)
    if obj == 0 then return end

    FreezeEntityPosition(obj, true)

    targetDeg = norm360(targetDeg)
    speedDeg = speedDeg or 1.5
    waitMs = waitMs or 10
    epsilon = epsilon or 0.25

    v._animGen = (v._animGen or 0) + 1
    local myGen = v._animGen
    setAnimating(v, true)

    CreateThread(function()
        while v._animGen == myGen do
            local cur = norm360(GetEntityHeading(obj))
            local d = angDiff(targetDeg, cur)
            if math.abs(d) <= epsilon then
                SetEntityHeading(obj, targetDeg)
                setAnimating(v, false)
                if onDone then onDone() end
                break
            end

            local step = math.min(math.abs(d), speedDeg)
            if d > 0.0 then
                SetEntityHeading(obj, norm360(cur + step))
            else
                SetEntityHeading(obj, norm360(cur - step))
            end

            Wait(waitMs)
        end
    end)
end

local function applyFrozenState(v)
    local obj = getDoor(v)
    if obj ~= 0 then
        FreezeEntityPosition(obj, true)
        if not isAnimating(v) then
            local target = v.isOpened and v.heading.open or v.heading.closed
            local cur = GetEntityHeading(obj)
            if math.abs(angDiff(target, cur)) > 0.25 then
                SetEntityHeading(obj, target)
            end
        end
    end
end

function ResetAllFleecaDoors()
    for _, v in pairs(Config.Fleecas) do
        v.isOpened = v.isOpened or false
        setAnimating(v, false)
        v._animGen = 0
        local obj = getDoor(v)
        if obj ~= 0 then
            FreezeEntityPosition(obj, true)
            SetEntityHeading(obj, v.isOpened and v.heading.open or v.heading.closed)
        end
    end
end

function OpenFleecaDoor(bankId)
    local v = Config.Fleecas[bankId]; if not v then return end
    local target = v.heading.open
    animateDoorTo(v, target, 0.5, 10, 0.25, function()
        v.isOpened = true
        applyFrozenState(v)
    end)
end

function CloseFleecaDoor(bankId)
    local v = Config.Fleecas[bankId]; if not v then return end
    local target = v.heading.closed
    animateDoorTo(v, target, 1.5, 10, 0.25, function()
        v.isOpened = false
        applyFrozenState(v)
    end)
end

RegisterNetEvent('crp-fleeca:client:openMfVaultDoor', function(bankId)
    local c = Config.Fleecas[bankId].vaultcoords
    local pCoords = GetEntityCoords(cache.ped)
    local dist = #(pCoords - c)

    if dist < 30.0 then
        PlaySoundFrontend(-1, "TIMER_STOP", "HUD_MINI_GAME_SOUNDSET", 1)
        Wait(1000)
        PlaySoundFrontend(-1, "TIMER_STOP", "HUD_MINI_GAME_SOUNDSET", 1)
        Wait(1000)
        PlaySoundFrontend(-1, "TIMER_STOP", "HUD_MINI_GAME_SOUNDSET", 1)
        Wait(1000)
        PlaySoundFrontend(-1, "TIMER_STOP", "HUD_MINI_GAME_SOUNDSET", 1)
        Wait(2000)
    end

    OpenFleecaDoor(bankId)
end)

RegisterNetEvent('crp-fleeca:client:closeMfVaultDoor', function(bankId)
    CloseFleecaDoor(bankId)
end)

CreateThread(function()
    while true do
        for _, v in pairs(Config.Fleecas) do
            applyFrozenState(v)
        end
        Wait(1000)
    end
end)
