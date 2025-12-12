airDropProp = nil
flarePtfx = nil
markedAirDrop = nil

while Framework == nil do Wait(5) end

AddEventHandler('onResourceStop', function(resourceName)
  if (GetCurrentResourceName() ~= resourceName) then
    return
  end
  if airDropProp then
    DeleteObject(airDropProp)
  end
  if fallingProp then 
    DeleteObject(fallingProp)
  end
end)

local flarePtfxHandle = nil
local flarePtfxDict = nil
local flareProp = nil
local falling = false
local GUARDS_GROUP = nil

local function loadModel(model)
    if type(model) == "string" then model = joaat(model) end
    if not IsModelInCdimage(model) then return false end
    RequestModel(model)
    local timeout = GetGameTimer() + 5000
    while not HasModelLoaded(model) do
        if GetGameTimer() > timeout then return false end
        Wait(0)
    end
    return true
end

local function unloadModel(model)
    if type(model) == "string" then model = joaat(model) end
    SetModelAsNoLongerNeeded(model)
end

local function createRelationshipGroup()
    if not GUARDS_GROUP then
        local _, group = AddRelationshipGroup("OP_AIRDROP_GUARDS")
        GUARDS_GROUP = group
        SetRelationshipBetweenGroups(1, GUARDS_GROUP, GUARDS_GROUP) 
        local PLAYER_GROUP = GetHashKey("PLAYER")
        SetRelationshipBetweenGroups(5, GUARDS_GROUP, PLAYER_GROUP) 
        SetRelationshipBetweenGroups(5, PLAYER_GROUP, GUARDS_GROUP) 
    end
end

local function setGuardCombatStats(ped)
    SetPedRelationshipGroupHash(ped, GUARDS_GROUP)
    SetPedCanSwitchWeapon(ped, true)
    SetPedDropsWeaponsWhenDead(ped, false)
    SetPedFleeAttributes(ped, 0, false) 
    SetPedCombatAttributes(ped, 46, true) 
    SetPedCombatAttributes(ped, 5, true)  
    SetPedCombatMovement(ped, 2)          
    SetPedCombatRange(ped, 2)            
    SetPedAlertness(ped, 3)
    SetPedAccuracy(ped, 35)               
    SetPedHearingRange(ped, 60.0)
    SetPedSeeingRange(ped, 90.0)
    SetPedArmour(ped, 25)
    SetEntityAsMissionEntity(ped, true, true)
end

local function giveGuardWeapon(ped)
    local pool = Config.AirDrop.Guards.weaponsList
    local choice = pool[math.random(#pool)]
    GiveWeaponToPed(ped, choice, 200, false, true)
    SetCurrentPedWeapon(ped, choice, true)
end

local function groundZ(x, y, zHint)
    local found, z = GetGroundZFor_3dCoord(x + 0.0, y + 0.0, (zHint or 50.0), true)
    return found and z or (zHint or 50.0)
end

local function spawnGuardAt(model, x, y, z, heading)
    if not loadModel(model) then return nil end
    z = groundZ(x, y, z)
    local ped = CreatePed(4, joaat(model), x, y, z, heading or 0.0, true, true)
    if not DoesEntityExist(ped) then return nil end
    setGuardCombatStats(ped)
    giveGuardWeapon(ped)
    SetPedKeepTask(ped, true)
    return ped
end

local function getCirclePosAround(coords, count, minR, maxR)
    local positions = {}
    local base = coords.xyz
    local heading = coords.w
    for i = 1, count do
        local angle = math.rad((i / count) * 360.0 + math.random(-10,10))
        local r = minR + (maxR - minR) * math.random()
        local x = base.x + math.cos(angle) * r
        local y = base.y + math.sin(angle) * r
        local z = base.z + 0.5
        positions[#positions+1] = {x=x, y=y, z=z, h=heading + math.deg(angle)}
    end
    return positions
end

local function taskGuards(peds)
    for _, ped in ipairs(peds) do
        if DoesEntityExist(ped) then
            TaskGuardCurrentPosition(ped, 10.0, 10.0, true)
        end
    end
end

local function TryAttachFlarePtfx(entity)
    local candidates = {
        { dict = "core",           fx = "exp_grd_flare",          scale = 1.2 },
        { dict = "scr_crate_drop", fx = "scr_crate_drop_flare",   scale = 1.0 },
        { dict = "proj_indep_firework", fx = "scr_indep_firework_trail", scale = 0.8 },
    }

    for _, c in ipairs(candidates) do
        RequestNamedPtfxAsset(c.dict)
        local deadline = GetGameTimer() + 2500
        while not HasNamedPtfxAssetLoaded(c.dict) and GetGameTimer() < deadline do
            Wait(0)
        end

        if HasNamedPtfxAssetLoaded(c.dict) then
            UseParticleFxAssetNextCall(c.dict)
            local handle = StartParticleFxLoopedOnEntity(
                c.fx, entity,
                0.0, 0.0, 0.05,   -- lekki offset nad skrzynią
                0.0, 0.0, 0.0,
                c.scale,
                false, false, false
            )
            if handle and handle ~= 0 then
                SetParticleFxLoopedColour(handle, 1.0, 0.2, 0.2)
                flarePtfxHandle = handle
                flarePtfxDict = c.dict
                return true
            end
        end
    end

    return false
end

local function AttachFallbackFlareProp(entity)
    local model = `prop_flare_01`
    RequestModel(model)
    local deadline = GetGameTimer() + 2500
    while not HasModelLoaded(model) and GetGameTimer() < deadline do
        Wait(0)
    end
    if HasModelLoaded(model) then
        flareProp = CreateObject(model, 0.0, 0.0, 0.0, false, false, false)
        if DoesEntityExist(flareProp) then
            AttachEntityToEntity(
                flareProp, entity, 0,
                0.0, 0.0, 0.32,
                0.0, 0.0, 0.0,
                true, true, false, true, 1, true
            )
        end
    end
end

local function CleanupFlare()
    if flarePtfxHandle then
        StopParticleFxLooped(flarePtfxHandle, 0)
        flarePtfxHandle = nil
    end
    if flarePtfxDict then
        RemoveNamedPtfxAsset(flarePtfxDict)
        flarePtfxDict = nil
    end
    if flareProp and DoesEntityExist(flareProp) then
        DeleteObject(flareProp)
        flareProp = nil
    end
end

fallingProp = nil

RegisterNetEvent('op-crime:taskPeds', function(startCoords)
    if not Config.AirDrop.Guards.enable then return end

    createRelationshipGroup()

    local guardModels = Config.AirDrop.Guards.guardModels
    local positions = getCirclePosAround(startCoords, Config.AirDrop.Guards.amount, 8.0, 16.0)
    local missionPeds = {}

    for i, pos in ipairs(positions) do
        local mdl = guardModels[(i % #guardModels) + 1]
        local ped = spawnGuardAt(mdl, pos.x, pos.y, pos.z, pos.h)
        if ped then
            table.insert(missionPeds, ped)
        end
        Wait(50)
    end

    taskGuards(missionPeds)
end)

RegisterNetEvent('op-crime:startAirDrop', function(startCoords, skipAnimation)
    local modelFall = `prop_drop_armscrate_01`
    local modelLanded = `prop_drop_armscrate_01b`
    
    if not IsModelValid(modelFall) or not IsModelValid(modelLanded) then
        print(("Invalid model(s): %s / %s"):format(modelFall, modelLanded))
        return
    end

    RequestModel(modelFall)  while not HasModelLoaded(modelFall) do Wait(0) end
    RequestModel(modelLanded) while not HasModelLoaded(modelLanded) do Wait(0) end

    local finalZ = startCoords.z
    local curZ   = startCoords.z + 150.0

    if not skipAnimation then
        fallingProp = CreateObject(modelFall, startCoords.x, startCoords.y, curZ, false, true, true)
        if not DoesEntityExist(fallingProp) then return end

        SetEntityDynamic(fallingProp, true)
        SetEntityAsMissionEntity(fallingProp, true, true)
        SetEntityLodDist(fallingProp, 1000)
        if SetEntityDistanceCullingRadius then SetEntityDistanceCullingRadius(fallingProp, 1000.0) end

        local ok = TryAttachFlarePtfx(fallingProp)
        if not ok then AttachFallbackFlareProp(fallingProp) end

        local falling = true
        CreateThread(function()
            while falling and DoesEntityExist(fallingProp) do
                local p = GetEntityCoords(fallingProp)
                DrawLightWithRange(p.x, p.y, p.z + 0.5, 255, 40, 40, 35.0, 2.0)
                Wait(0)
            end
        end)

        local speed, accel = 0.001, 0.000006
        while DoesEntityExist(fallingProp) and curZ > finalZ do
            speed = speed + accel
            curZ = curZ - speed
            if curZ < finalZ then curZ = finalZ end
            SetEntityCoordsNoOffset(fallingProp, startCoords.x, startCoords.y, curZ, false, false, false)
            Wait(0)
        end
        falling = false
        DeleteObject(fallingProp)
    end

    airDropProp = CreateObject(modelLanded, startCoords.x, startCoords.y, finalZ, false, true, true)
    PlaceObjectOnGroundProperly(airDropProp)
    FreezeEntityPosition(airDropProp, true)

    do
        local ok = TryAttachFlarePtfx(airDropProp)
        if not ok then AttachFallbackFlareProp(airDropProp) end
        local glowing = true
        CreateThread(function()
            while glowing and DoesEntityExist(airDropProp) do
                local p = GetEntityCoords(airDropProp)
                DrawLightWithRange(p.x, p.y, p.z + 0.5, 255, 40, 40, 35.0, 2.0)
                Wait(0)
            end
        end)
    end

    markedAirDrop = SH.MarkNewCoords(
        startCoords,
        { type = 6, size = vec3(Config.Misc.zoneSize, Config.Misc.zoneSize, Config.Misc.zoneSize), color = Config.Misc.zoneColor },
        false, false,
        function() end,
        function() openAirDrop() end,
        { name = "airdrop_claim", label = TranslateIt('airdrop_claim_target'), icon = TranslateIt('airdrop_claim_icon') }
    )

    sendNotify(TranslateIt('airdrop_landed'), "info", 15)

    RequestNamedPtfxAsset("core")
    while not HasNamedPtfxAssetLoaded("core") do Wait(0) end
    UseParticleFxAssetNextCall("core")
    StartNetworkedParticleFxNonLoopedAtCoord("ent_dst_wood_splinter", startCoords.x, startCoords.y, finalZ, 0.0, 0.0, 0.0, 1.0, false, false, false)
end)

airDropBlip = nil
airDropBlip2 = nil
airDropBlip3 = nil

RegisterNetEvent('op-crime:airDropWillStartSoon', function(coords)
    if Config.AirDrop.Blip.EnableRadiusBlip then
        airDropBlip = AddBlipForRadius(coords.x, coords.y, coords.z, 60.0)
        SetBlipColour(airDropBlip, 49)
        SetBlipAlpha(airDropBlip, 222)
        local blip = AddBlipForCoord(coords.x, coords.y, coords.z)
        SetBlipSprite(blip, 161) 
        SetBlipScale(blip, 1.0)
        SetBlipColour(blip, 1)          
        SetBlipDisplay(blip, 8)         
        SetBlipAsShortRange(blip, false)
        BeginTextCommandSetBlipName("STRING")
        AddTextComponentString("AIRDROP")
        EndTextCommandSetBlipName(blip)
        airDropBlip3 = blip
    end

    airDropBlip2 = SH.addBlip(coords.xyz, Config.AirDrop.Blip.Blip, Config.AirDrop.Blip.BlipColor, TranslateIt('airdrop_blip'))
    SetBlipAsShortRange(airDropBlip2, false)

    sendNotify(TranslateIt('airdrop_soon'), "info", 15)
end)

RegisterNetEvent('op-crime:airDropClaimed', function()
    sendNotify(TranslateIt('airdrop_claimed'), "info", 15)
    if Config.AirDrop.Blip.EnableRadiusBlip then
        RemoveBlip(airDropBlip)

        SetBlipDisplay(airDropBlip3, 0)
        RemoveBlip(airDropBlip3)
    end
    RemoveBlip(airDropBlip2)

    SH.RemoveMarkedCoords(markedAirDrop)

    markedAirDrop = nil
    airDropBlip2 = nil 
    airDropBlip3 = nil
    airDropBlip = nil
    DeleteObject(airDropProp)
    airDropProp = nil
    flarePtfxHandle = nil
    flarePtfxDict = nil
    flareProp = nil
    falling = false
end)

RegisterNetEvent('op-crime:airDropNotClaimed', function()
    if Config.AirDrop.Blip.EnableRadiusBlip then
        RemoveBlip(airDropBlip)

        SetBlipDisplay(airDropBlip3, 0)
        RemoveBlip(airDropBlip3)
    end
    RemoveBlip(airDropBlip2)

    SH.RemoveMarkedCoords(markedAirDrop)

    markedAirDrop = nil
    airDropBlip2 = nil 
    airDropBlip3 = nil
    airDropBlip = nil
    DeleteObject(airDropProp)
    airDropProp = nil
    flarePtfxHandle = nil
    flarePtfxDict = nil
    flareProp = nil
    falling = false
end)

local crouched = false
local function setCrouch(ped, state)
    if state then
        RequestAnimSet("move_ped_crouched")
        while not HasAnimSetLoaded("move_ped_crouched") do Wait(0) end

        RequestAnimSet("move_ped_crouched_strafing")
        while not HasAnimSetLoaded("move_ped_crouched_strafing") do Wait(0) end

        SetPedMovementClipset(ped, "move_ped_crouched", 0.25)
        SetPedStrafeClipset(ped, "move_ped_crouched_strafing") 
        SetPedStealthMovement(ped, true, "DEFAULT_ACTION")
        RequestAnimDict('anim@amb@drug_field_workers@weeding@male_a@idles')
        while not HasAnimDictLoaded('anim@amb@drug_field_workers@weeding@male_a@idles') do
            Wait(100)
        end
        TaskPlayAnim(ped, 'anim@amb@drug_field_workers@weeding@male_a@idles', 'idle_d', 1.0, 1.0, -1, 1, 0, 0, 0, 0)

    else
        ResetPedMovementClipset(ped, 0.25)
        ResetPedStrafeClipset(ped)
        SetPedStealthMovement(ped, false, "DEFAULT_ACTION")
        ClearPedTasks(ped)
        ClearPedSecondaryTask(ped)
    end
end

function openAirDrop()
    local ped = PlayerPedId()
    setCrouch(ped, true)
    local success = Config.AirDrop.SkillCheck()

    if success then 
        useProgressBar(TranslateIt('opening_airdrop'), Config.AirDrop.ProgressTime, false, true, function()
            Fr.TriggerServerCallback('op-crime:getRewardsAirDrop', function(res)
                if res then
                    sendNotify(TranslateIt('airdrop_claimed_byyou'), "success", 10)
                else
                    sendNotify(TranslateIt('airDropAlreadyOpened'), "error", 5)
                end
            end)
            setCrouch(ped, false)
            ClearPedTasks(ped)
        end, function()
            ClearPedTasks(ped)
        end)
    else 
        setCrouch(ped, false)
    end
end