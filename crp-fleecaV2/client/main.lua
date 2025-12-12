local laptopZone = nil
local officeZone = nil
local gateZone = nil
local thermiteZone1 = nil
local thermiteZone2 = nil
local pickingLock = false
local isDrilling = false
local isGrabbing = false
local animDict = 'anim@heists@ornate_bank@hack'

local fleecaZones = {
    laptop = {},
    gate = {},
    thermite = {},
}

local fleecaLockers = {}
local fleecaPc = nil

------------
-- Functions
------------

function AddTrolleyTarget(trolley, event, bankId, idx)
    local trolleyNetId = NetworkGetNetworkIdFromEntity(trolley)
    TriggerServerEvent('crp-fleeca:server:addTrolleyTarget', trolleyNetId, event, bankId, idx)
end

local function secureFleecaBank(bankId)
    if not bankId then return end

    if lib.progressBar({
        duration = 10000,
        label = 'Securing Fleeca Bank',
        useWhileDead = false,
        canCancel = true,
        anim = {
            dict = 'amb@code_human_police_investigate@idle_a',
            clip = 'idle_b',
        },
        disable = {
            move = true,
            car = true,
            combat = true,
        },
    }) then
        TriggerServerEvent('crp-fleeca:server:secureFleeca', bankId)
        lib.notify({ type = 'success', description = 'Fleeca secured.' })
    end
end

local function setupFleecaZones(bankId)
    fleecaZones.laptop[bankId] = lib.zones.box({
        name = 'fleeca_'..bankId..'_laptop',
        coords = Config.Fleecas[bankId].vaultcoords,
        size = vec3(1, 1, 2),
        rotation = Config.Fleecas[bankId].heading.closed,
        debug = false,
        onEnter = function()
            laptopZone = bankId
        end,
        onExit = function()
            laptopZone = nil
        end
    })

    fleecaZones.gate[bankId] = lib.zones.box({
        name = 'fleeca_gate_'..bankId,
        coords = Config.Fleecas[bankId].gate.coords,
        size = Config.Fleecas[bankId].gate.size,
        rotation = Config.Fleecas[bankId].gate.rotation,
        debug = false,
        onEnter = function()
            gateZone = bankId
        end,
        onExit = function()
            gateZone = nil
        end
    })

    fleecaZones.thermite[bankId] = fleecaZones.thermite[bankId] or {}
    for j = 1, #Config.Fleecas[bankId].thermite do
        fleecaZones.thermite[bankId][j] = lib.zones.box({
            name = 'fleeca_thermite_'.. bankId ..'_'.. j,
            coords = Config.Fleecas[bankId].thermite[j].coords,
            size = Config.Fleecas[bankId].thermite[j].size,
            rotation = Config.Fleecas[bankId].thermite[j].rotation,
            debug = false,
            onEnter = function()
                thermiteZone1 = bankId
                thermiteZone2 = j
            end,
            onExit = function()
                thermiteZone1 = nil
                thermiteZone2 = nil
            end
        })
    end
end

RegisterNetEvent('crp-fleeca:client:removeFleecaZones', function(bankId)
    if not bankId then return end

    local lz = fleecaZones.laptop[bankId]
    if lz then
        lz:remove()
        fleecaZones.laptop[bankId] = nil
    end

    local gz = fleecaZones.gate[bankId]
    if gz then
        gz:remove()
        fleecaZones.gate[bankId] = nil
    end

    if fleecaZones.thermite[bankId] then
        for j, tz in pairs(fleecaZones.thermite[bankId]) do
            if tz then
                tz:remove()
                fleecaZones.thermite[bankId][j] = nil
            end
        end
        fleecaZones.thermite[bankId] = nil
    end

    laptopZone = nil
    officeZone = nil
    gateZone = nil
    thermiteZone1 = nil
    thermiteZone2 = nil
end)

------------
-- Callbacks
------------

lib.callback.register('crp-fleeca:checkZone', function(zone)
    if zone == "office" then
        if officeZone ~= nil then
            return officeZone
        end
    elseif zone == "gate" then
        if gateZone ~= nil then
            return gateZone
        end
    elseif zone == "vault" then
        if laptopZone ~= nil then
            return laptopZone
        end
    elseif zone == "thermite" then
        if thermiteZone1 ~= nil and thermiteZone2 ~= nil then
            return thermiteZone1
        end
    end
end)

lib.callback.register('crp-fleeca:tryOfficePicklock', function()
    if officeZone ~= nil then
        if pickingLock then return false end
        pickingLock = true
        local pedCoords = GetEntityCoords(cache.ped)
        local entity = GetClosestObjectOfType(pedCoords.x, pedCoords.y, pedCoords.z, 2.0, 59387606, false)
        TaskTurnPedToFaceEntity(cache.ped, entity, 1000)
        Wait(500)
        local animDict = lib.requestAnimDict('mp_common_heist')
        TaskPlayAnim(cache.ped, animDict, 'pick_door', 3.0, 1.0, -1, 49, 0, true, true, true)
        local success = lib.skillCheck({'easy', 'easy', {areaSize = 60, speedMultiplier = 2}, 'easy'}, {'w'})
        local rand = math.random(1, success and 100 or 5)

        if not success and rand == 1 then
            TriggerServerEvent('crp-fleeca:removeItem', 1)
            lib.notify({ type = 'error', description = 'Your lockpick broke!' })
        end

        if success then
            TriggerServerEvent('crp-fleeca:openDoor', 'fleeca_office'..officeZone)
            lib.notify({ type = 'success', description = 'You successfully lockpicked the office door.' })
        end

        StopEntityAnim(cache.ped, 'pick_door', animDict, 0)
        RemoveAnimDict(animDict)
        pickingLock = false

        return success
    end
end)

lib.callback.register('crp-fleeca:tryHackPc', function(bankId)
    local success = exports.bl_ui:PathFind(3, {
        numberOfNodes = 3,
        duration = 5000,
    })

    local rand = math.random(1, success and 100 or 5)

    if success then
        setupFleecaZones(bankId)
        return true
    end

    return false
end)

lib.callback.register('crp-fleeca:trySwipeCard', function()
    if gateZone ~= nil then
        SetEntityHeading(cache.ped, Config.Fleecas[gateZone].gate.heading)
        
        local aDict = lib.requestAnimDict('amb@prop_human_parking_meter@male@base')
        TaskPlayAnim(cache.ped, aDict, 'base', 3.0, 1.0, -1, 49, 0, true, true, true)
        Wait(500)
        TriggerServerEvent('crp-fleeca:openDoor', 'fleeca_gate'..gateZone)
        StopEntityAnim(cache.ped, 'base', aDict, 0)
        RemoveAnimDict(aDict)
        TriggerServerEvent('crp-fleeca:removeItem', 3)

        return true
    end
end)

lib.callback.register('crp-fleeca:tryOpenVault', function()
    if laptopZone ~= nil then
        local player = cache.ped
        local pCoords = GetEntityCoords(player)
        local lCoords = Config.Fleecas[laptopZone].laptop
        local emote = lib.requestAnimDict(animDict)

        local zone = laptopZone

        ClearPedTasks(player)
        Wait(50)
        TaskGoStraightToCoord(player, vec3(lCoords.x, lCoords.y, lCoords.z), 2.0, -1, lCoords.w)
        Wait(0)
        while GetIsTaskActive(player, 35) do
            Wait(0)
        end
        ClearPedTasks(player)
        Wait(50)
        TaskPlayAnimAdvanced(player, emote, 'hack_enter', vec3(lCoords.x, lCoords.y, lCoords.z), 0, 0, lCoords.w, 1.0, 0.0, 8300, 0, 0.3, false, false, false)
        Wait(0)
        while IsEntityPlayingAnim(player, emote, 'hack_enter', 3) do
            Wait(0)
        end
        local laptop = CreateObject(`hei_prop_hst_laptop`, GetOffsetFromEntityInWorldCoords(player, 0.2, 0.6, 0.0), 1, 1, 0)
        Wait(0)
        SetEntityRotation(laptop, GetEntityRotation(player, 2), 2, true)
        PlaceObjectOnGroundProperly(laptop)
        Wait(0)
        TaskPlayAnim(player, emote, 'hack_loop', 1.0, 0.0, -1, 1, 0, false, false, false)

        Wait(1000)

        local success = exports.bl_ui:PathFind(3, {
            numberOfNodes = 3,
            duration = 5000,
        })

        local rand = math.random(1, success and 100 or 5)

        if rand == 1 then
            TriggerServerEvent('crp-fleeca:removeItem', 4)
            lib.notify({ type = 'error', description = 'The fleeca card got corrupted!' })
        end

        if success then
            ClearPedTasks(player)
            Wait(50)
            
            if IsEntityPlayingAnim(player, emote, 'hack_loop', 3) then
                StopEntityAnim(player, 'hack_loop', emote, 0)
            end
            
            RemoveAnimDict(emote)
            DeleteObject(laptop)

            TriggerEvent('crp-fleeca:client:spawnTrolleys', zone)
            return true
        end

        ClearPedTasks(player)
        Wait(50)
        
        if IsEntityPlayingAnim(player, emote, 'hack_loop', 3) then
            StopEntityAnim(player, 'hack_loop', emote, 0)
        end

        RemoveAnimDict(emote)
        DeleteObject(laptop)

        return false
    end
end)

lib.callback.register('crp-fleeca:tryThermite', function()
    if thermiteZone1 ~= nil and thermiteZone2 ~= nil then
        local ped = cache.ped
        local tCfg = Config.Fleecas[thermiteZone1].thermite[thermiteZone2]
        local tCoords = tCfg.pos
        local animDict = lib.requestAnimDict('anim@heists@ornate_bank@thermal_charge')
        local t1, t2 = thermiteZone1, thermiteZone2

        SetEntityHeading(ped, tCoords.w)
        Wait(100)

        local rotx, roty, rotz = table.unpack(GetEntityRotation(ped))
        local scene = NetworkCreateSynchronisedScene(
            tCoords.x, tCoords.y, tCoords.z, rotx, roty, rotz+0.0, 2, false, false, 1065353216, 0, 1.3
        )
        NetworkAddPedToSynchronisedScene(ped, scene, animDict, 'thermal_charge', 1.5, -4.0, 1, 16, 1148846080, 0)
        NetworkStartSynchronisedScene(scene)
        Wait(1500)

        local model = `hei_prop_heist_thermite`
        lib.requestModel(model)

        local x, y, z = table.unpack(GetEntityCoords(ped))
        local thermite = CreateObject(model, x, y, z + 0.20, true, true, true)
        SetEntityAsMissionEntity(thermite, true, false)
        SetEntityCollision(thermite, false, true)

        if not NetworkGetEntityIsNetworked(thermite) then
            NetworkRegisterEntityAsNetworked(thermite)
        end

        local tries, netId = 0, 0
        while tries < 100 do
            if NetworkGetEntityIsNetworked(thermite) then
                netId = NetworkGetNetworkIdFromEntity(thermite)
                if netId and netId ~= 0 then break end
            end
            tries = tries + 1
            Wait(0)
        end
        if netId == 0 then
            print("^1[crp-fleeca] Failed to get netId for thermite^0")
            DeleteEntity(thermite)
            RemoveAnimDict(animDict)
            SetModelAsNoLongerNeeded(model)
            return false
        end

        SetNetworkIdExistsOnAllMachines(netId, true)
        SetNetworkIdCanMigrate(netId, true)

        AttachEntityToEntity(
            thermite, ped, GetPedBoneIndex(ped, 28422),
            0.0, 0.0, 0.0, 0.0, 0.0, 200.0, true, true, false, true, 1, true
        )

        Wait(3500)
        DetachEntity(thermite, true, true)
        FreezeEntityPosition(thermite, true)
        NetworkStopSynchronisedScene(scene)

        local delay = 7000
        TriggerServerEvent('crp-fleeca:startThermiteFx', delay, netId, t1, t2)

        TaskPlayAnim(ped, animDict, 'cover_eyes_intro', 8.0, 8.0, 1000, 36, 1, 0, 0, 0)
        TaskPlayAnim(ped, animDict, 'cover_eyes_loop', 8.0, 8.0, 6000, 49, 1, 0, 0, 0)
        Wait(2000)
        ClearPedTasks(ped)

        RemoveAnimDict(animDict)
        SetModelAsNoLongerNeeded(model)

        return true
    end

    return false
end)

---------
-- Events
---------

RegisterNetEvent('crp-fleeca:client:removeTarget', function(targetName, trolleyNetId, lockers, pc)
    if targetName then
        if lockers then
            for k, v in ipairs(fleecaLockers) do
                if v == targetName then
                    exports.ox_target:removeZone(v)
                    table.remove(fleecaLockers, k)
                    break
                end
            end
        end

        if pc then
            if fleecaPc == targetName then
                exports.ox_target:removeZone(fleecaPc)
                fleecaPc = nil
            end
        end
    end

    if trolleyNetId then
        exports.ox_target:removeEntity(trolleyNetId)
    end
end)

RegisterNetEvent('crp-fleeca:client:addTargets', function(bankId)
    if not bankId or not Config.Fleecas[bankId] then return end

    local bankConfig = Config.Fleecas[bankId]

    exports.ox_target:addBoxZone({
        name = 'fleeca_pc_'..bankId,
        coords = bankConfig.pc.coords,
        size = bankConfig.pc.size,
        rotation = bankConfig.pc.rotation,
        debug = false,
        options = {
            {
                icon = 'fa-solid fa-laptop',
                label = 'Hack PC',
                distance = 2.5,
                onSelect = function()
                    TriggerServerEvent('crp-fleeca:server:hackPc', bankId)
                end,
            }
        }
    })

    fleecaPc = 'fleeca_pc_'..bankId

    for id, locker in pairs(bankConfig.lockers) do
        exports.ox_target:addBoxZone({
            name = 'fleeca_locker_'..bankId..'_'..id,
            coords = locker.coords,
            size = locker.size,
            rotation = locker.rotation,
            debug = false,
            options = {
                {
                    icon = 'fa-solid fa-box-open',
                    label = 'Open Locker',
                    distance = 2.5,
                    onSelect = function()
                        local locker = Config.Fleecas[bankId].lockers[id]
                        TriggerEvent('crp-fleeca:client:openLocker', bankId, id)
                    end,
                }
            }
        })

        table.insert(fleecaLockers, 'fleeca_locker_'..bankId..'_'..id)
    end
end)

RegisterNetEvent('crp-fleeca:client:startThermiteFx', function(delay, netId, zone1, zone2)
    local bombObj = NetworkGetEntityFromNetworkId(netId)
    if bombObj ~= 0 and DoesEntityExist(bombObj) then
        if not HasNamedPtfxAssetLoaded("scr_ornate_heist") then
            RequestNamedPtfxAsset("scr_ornate_heist")
            while not HasNamedPtfxAssetLoaded("scr_ornate_heist") do Wait(0) end
        end

        UseParticleFxAssetNextCall("scr_ornate_heist")
        local effect1 = StartNetworkedParticleFxLoopedOnEntity("scr_heist_ornate_thermal_burn", bombObj, 0,1.0,0, 0,0,0, 1.0, false,false,false)
        local effect2 = StartNetworkedParticleFxLoopedOnEntity("scr_heist_ornate_thermal_sparks", bombObj, 0,1.0,0, 0,0,0, 1.0, false,false,false)
        local effect3 = StartNetworkedParticleFxLoopedOnEntity("scr_heist_ornate_thermal_glow", bombObj, 0,1.0,0, 0,0,0, 1.0, false,false,false)
        local effect4 = StartNetworkedParticleFxLoopedOnEntity("sp_fbi_fire_trail_smoke", bombObj, 0,1.0,0, 0,0,0, 1.0, false,false,false)
        RemoveNamedPtfxAsset("scr_ornate_heist")

        Wait(delay or 13000)

        StopParticleFxLooped(effect1, 0)
        StopParticleFxLooped(effect2, 0)
        StopParticleFxLooped(effect3, 0)
        StopParticleFxLooped(effect4, 0)
    end

    DeleteEntity(bombObj)

    TriggerServerEvent('crp-fleeca:openDoor', 'fleeca_thermite'..zone1..'_'..zone2)
end)

local function removeLockerRef(bankId, lockerId)
    for k, v in ipairs(fleecaLockers) do
        if v == 'fleeca_locker_'..bankId..'_'..lockerId then
            table.remove(fleecaLockers, k)
            break
        end
    end
end

AddEventHandler('crp-fleeca:client:openLocker', function(bankId, lockerId)
    if not bankId or not lockerId then return end
    local lockerCfg = Config.Fleecas[bankId].lockers[lockerId]
    if not lockerCfg or isDrilling then return end

    local hasItem = exports.ox_inventory:Search('count', 'drill') > 0
    if not hasItem then
        lib.notify({ type = 'error', description = 'You are missing something to drill the locker.' })
        return
    end

    local locker = lib.callback.await('crp-fleeca:server:reserveLocker', false, bankId, lockerId)
    if locker and locker.isBusy then
        lib.notify({ type = 'error', description = 'Someone else is already opening that locker.' })
        return
    end

    isDrilling = true

    local ped = cache.ped
    ClearPedTasksImmediately(ped)
    Wait(0)
    TaskGoStraightToCoord(ped, vec3(lockerCfg.pos.x, lockerCfg.pos.y, lockerCfg.pos.z), 2.0, -1, lockerCfg.pos.w)
    Wait(0)
    while GetIsTaskActive(ped, 35) do
        Wait(0)
    end
    ClearPedTasksImmediately(ped)
    Wait(0)

    Drilling.Start(function(success)
        if success then
            isDrilling = false
            removeLockerRef(bankId, lockerId)
            TriggerServerEvent('crp-fleeca:server:finalizeOpenLocker', bankId, lockerId)
        else
            isDrilling = false
            TriggerServerEvent('crp-fleeca:server:releaseLocker', bankId, lockerId)
        end
    end)
end)

RegisterNetEvent('crp-fleeca:client:setLockerState', function(bankId, lockerId, stateKey, value)
    if not bankId or not lockerId or not stateKey then return end
    if Config.Fleecas[bankId].lockers[lockerId] then
        Config.Fleecas[bankId].lockers[lockerId][stateKey] = value
    end

    if stateKey == 'isOpened' and value == true then
        exports.ox_target:removeZone('fleeca_locker_'..bankId..'_'..lockerId)
    end
end)

RegisterNetEvent('crp-fleeca:client:spawnTrolleys', function(bankId)
    local tConfig = Config.Fleecas[bankId].trolleys
    if not tConfig then return end

    lib.requestModel(`hei_prop_hei_cash_trolly_01`)
    lib.requestModel(2007413986)

    local luck = math.random(1, 3)

    if luck == 1 then 
        Trolley1 = CreateObject(`hei_prop_hei_cash_trolly_01`, tConfig[1].coords.x, tConfig[1].coords.y, tConfig[1].coords.z, true, true, false)
        Trolley2 = CreateObject(2007413986, tConfig[2].coords.x, tConfig[2].coords.y, tConfig[2].coords.z, true, true, false)
    elseif luck == 2 then
        Trolley1 = CreateObject(`hei_prop_hei_cash_trolly_01`, tConfig[1].coords.x, tConfig[1].coords.y, tConfig[1].coords.z, true, true, false)
        Trolley2 = CreateObject(`hei_prop_hei_cash_trolly_01`, tConfig[2].coords.x, tConfig[2].coords.y, tConfig[2].coords.z, true, true, false)
    elseif luck == 3 then
        Trolley1 = CreateObject(2007413986, tConfig[1].coords.x, tConfig[1].coords.y, tConfig[1].coords.z, true, true, false)
        Trolley2 = CreateObject(2007413986, tConfig[2].coords.x, tConfig[2].coords.y, tConfig[2].coords.z, true, true, false)
    end

    Wait(100)

    local e1, e2

    if luck == 1 then
        e1 = 'crp-fleeca:grabCash'
        e2 = 'crp-fleeca:grabGold'
    elseif luck == 2 then
        e1 = 'crp-fleeca:grabCash'
        e2 = 'crp-fleeca:grabCash'
    else
        e1 = 'crp-fleeca:grabGold'
        e2 = 'crp-fleeca:grabGold'
    end

    if DoesEntityExist(Trolley1) then
        SetEntityHeading(Trolley1, tConfig[1].heading)
        AddTrolleyTarget(Trolley1, e1, bankId, 1)
    end

    if DoesEntityExist(Trolley2) then
        SetEntityHeading(Trolley2, tConfig[2].heading)
        AddTrolleyTarget(Trolley2, e2, bankId, 2)
    end
end)

RegisterNetEvent('crp-fleeca:client:addTrolleyTarget', function(netId, eventName, bankId, idx)
    local trolley = NetworkGetEntityFromNetworkId(netId)
    if not DoesEntityExist(trolley) then return end

    exports.ox_target:addEntity(netId, {            
        name = 'fleeca_trolley_'..netId,
        icon = 'fa-solid fa-hand-holding-dollar',
        label = eventName == 'crp-fleeca:grabCash' and 'Grab Cash' or 'Grab Gold',
        distance = 2.0,
        onSelect = function()
            TriggerEvent(eventName, netId, bankId, idx)
        end,
    })
end)

RegisterNetEvent('crp-fleeca:client:removeTrolley', function(netId)
    local trolley = NetworkGetEntityFromNetworkId(netId)
    if not DoesEntityExist(trolley) then return end

    exports.ox_target:removeEntity(netId, 'fleeca_trolley_'..netId)
end)

-----------------------------------------
-- Event handlers to grab cash/gold from trolleys
-----------------------------------------

AddEventHandler('crp-fleeca:grabCash', function(name, bankId, idx)
    local reserveTrolley = lib.callback.await('crp-fleeca:server:getTrolleyStatus', false, bankId, idx)
    if reserveTrolley and reserveTrolley.inProgress then
        lib.notify({ type = 'error', description = 'Are you fucking blind?' })
        return
    end

    if isGrabbing then return end
    isGrabbing = true

    local ped = cache.ped
    lib.requestModel(`hei_prop_heist_cash_pile`)

    local trolleyObj = GetClosestObjectOfType(GetEntityCoords(ped), 1.0, `hei_prop_hei_cash_trolly_01`, false, false, false)
    if not DoesEntityExist(trolleyObj) then
        lib.notify({ type = 'error', description = 'There is no trolley nearby.' })
        isGrabbing = false
        return
    end

    local trolleyNetId = NetworkGetNetworkIdFromEntity(trolleyObj)
    local trolleyCoords = GetEntityCoords(trolleyObj)
    local trolleyRot = GetEntityRotation(trolleyObj)

    local CashAppear = function()
        local pCoords = GetEntityCoords(ped)
        local propModel = `hei_prop_heist_cash_pile`
        local cashProp = CreateObject(propModel, pCoords.x, pCoords.y, pCoords.z - 5.0, true, true, false)

        SetEntityInvincible(cashProp, true)
        SetEntityNoCollisionEntity(cashProp, ped)
        SetEntityVisible(cashProp, false, false)
        AttachEntityToEntity(cashProp, ped, GetPedBoneIndex(ped, 60309), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, false, false, false, false, 0, true)

        local startedGrabbing = GetGameTimer()

        Citizen.CreateThread(function()
            while GetGameTimer() - startedGrabbing < 37000 do
                Citizen.Wait(1)
                DisableControlAction(0, 73, true)
                if HasAnimEventFired(ped, `CASH_APPEAR`) then
                    if not IsEntityVisible(cashProp) then
                        SetEntityVisible(cashProp, true, false)
                    end
                end
                if HasAnimEventFired(ped, `RELEASE_CASH_DESTROY`) then
                    if IsEntityVisible(cashProp) then
                        SetEntityVisible(cashProp, false, false)
                    end
                end
            end
            if DoesEntityExist(cashProp) then
                DeleteObject(cashProp)
            end
        end)
    end

    local emptyObj = `hei_prop_hei_cash_trolly_03`
    local bagHash = `hei_p_m_bag_var22_arm_s`

    lib.requestAnimDict("anim@heists@ornate_bank@grab_cash")
    lib.requestModel(bagHash)
    lib.requestModel(emptyObj)
    while not HasAnimDictLoaded("anim@heists@ornate_bank@grab_cash") or not HasModelLoaded(bagHash) or not HasModelLoaded(emptyObj) do
        Wait(100)
    end

    local controlTries = 0
    while not NetworkHasControlOfEntity(trolleyObj) and controlTries < 500 do
        NetworkRequestControlOfEntity(trolleyObj)
        controlTries = controlTries + 1
        Wait(1)
    end
    if not NetworkHasControlOfEntity(trolleyObj) then
        print("^1[crp-fleeca] Failed to gain control of trolley entity^0")
        lib.notify({ type = 'error', description = 'Could not control the trolley. Try again.' })
        isGrabbing = false
        return
    end

    local bag = CreateObject(bagHash, GetEntityCoords(ped), true, false, false)
    local scene1 = NetworkCreateSynchronisedScene(trolleyCoords, trolleyRot, 2, false, false, 1065353216, 0, 1.3)

    NetworkAddPedToSynchronisedScene(ped, scene1, "anim@heists@ornate_bank@grab_cash", "intro", 1.5, -4.0, 1, 16, 1148846080, 0)
    NetworkAddEntityToSynchronisedScene(bag, scene1, "anim@heists@ornate_bank@grab_cash", "bag_intro", 4.0, -8.0, 1)
    SetPedComponentVariation(ped, 5, 0, 0, 0)
    NetworkStartSynchronisedScene(scene1)
    Citizen.Wait(1500)

    CashAppear()

    local scene2 = NetworkCreateSynchronisedScene(trolleyCoords, trolleyRot, 2, false, false, 1065353216, 0, 1.3)
    NetworkAddPedToSynchronisedScene(ped, scene2, "anim@heists@ornate_bank@grab_cash", "grab", 1.5, -4.0, 1, 16, 1148846080, 0)
    NetworkAddEntityToSynchronisedScene(bag, scene2, "anim@heists@ornate_bank@grab_cash", "bag_grab", 4.0, -8.0, 1)
    NetworkAddEntityToSynchronisedScene(trolleyObj, scene2, "anim@heists@ornate_bank@grab_cash", "cart_cash_dissapear", 4.0, -8.0, 1)
    NetworkStartSynchronisedScene(scene2)
    Citizen.Wait(37000)

    local scene3 = NetworkCreateSynchronisedScene(trolleyCoords, trolleyRot, 2, false, false, 1065353216, 0, 1.3)
    NetworkAddPedToSynchronisedScene(ped, scene3, "anim@heists@ornate_bank@grab_cash", "exit", 1.5, -4.0, 1, 16, 1148846080, 0)
    NetworkAddEntityToSynchronisedScene(bag, scene3, "anim@heists@ornate_bank@grab_cash", "bag_exit", 4.0, -8.0, 1)
    NetworkStartSynchronisedScene(scene3)

    TriggerEvent('crp-fleeca:client:removeTrolley', trolleyNetId)

    DeleteObject(trolleyObj)

    Citizen.Wait(1800)
    if DoesEntityExist(bag) then DeleteObject(bag) end

    RemoveAnimDict("anim@heists@ornate_bank@grab_cash")
    SetModelAsNoLongerNeeded(emptyObj)
    SetModelAsNoLongerNeeded(bagHash)

    TriggerServerEvent('crp-fleeca:server:trolleyReward', bankId, 1)

    isGrabbing = false
end)

AddEventHandler('crp-fleeca:grabGold', function(name, bankId, idx)
    local reserveTrolley = lib.callback.await('crp-fleeca:server:getTrolleyStatus', false, bankId, idx)
    if reserveTrolley and reserveTrolley.inProgress then
        lib.notify({ type = 'error', description = 'Are you fucking blind?' })
        return
    end

    if isGrabbing then return end
    isGrabbing = true

    local ped = cache.ped
    lib.requestModel(`ch_prop_gold_bar_01a`)

    local trolleyObj = GetClosestObjectOfType(GetEntityCoords(ped), 1.0, 2007413986, false, false, false)
    if not DoesEntityExist(trolleyObj) then
        lib.notify({ type = 'error', description = 'There is no trolley nearby.' })
        isGrabbing = false
        return
    end

    local trolleyNetId = NetworkGetNetworkIdFromEntity(trolleyObj)
    local trolleyCoords = GetEntityCoords(trolleyObj)
    local trolleyRot = GetEntityRotation(trolleyObj)

    local CashAppear = function()
        local pCoords = GetEntityCoords(ped)
        local propModel = `ch_prop_gold_bar_01a`
        local goldProp = CreateObject(propModel, pCoords.x, pCoords.y, pCoords.z - 5.0, true, true, false)

        SetEntityInvincible(goldProp, true)
        SetEntityNoCollisionEntity(goldProp, ped)
        SetEntityVisible(goldProp, false, false)
        AttachEntityToEntity(goldProp, ped, GetPedBoneIndex(ped, 60309), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, false, false, false, false, 0, true)

        local startedGrabbing = GetGameTimer()

        Citizen.CreateThread(function()
            while GetGameTimer() - startedGrabbing < 37000 do
                Citizen.Wait(1)
                DisableControlAction(0, 73, true)
                if HasAnimEventFired(ped, `CASH_APPEAR`) then
                    if not IsEntityVisible(cashProp) then
                        SetEntityVisible(cashProp, true, false)
                    end
                end
                if HasAnimEventFired(ped, `RELEASE_CASH_DESTROY`) then
                    if IsEntityVisible(cashProp) then
                        SetEntityVisible(cashProp, false, false)
                    end
                end
            end
            if DoesEntityExist(goldProp) then
                DeleteObject(goldProp)
            end
        end)
    end

    local emptyObj = `hei_prop_hei_cash_trolly_03`
    local bagHash = `hei_p_m_bag_var22_arm_s`

    lib.requestAnimDict("anim@heists@ornate_bank@grab_cash")
    lib.requestModel(bagHash)
    lib.requestModel(emptyObj)
    while not HasAnimDictLoaded("anim@heists@ornate_bank@grab_cash") or not HasModelLoaded(bagHash) or not HasModelLoaded(emptyObj) do
        Wait(100)
    end

    local controlTries = 0
    while not NetworkHasControlOfEntity(trolleyObj) and controlTries < 500 do
        NetworkRequestControlOfEntity(trolleyObj)
        controlTries = controlTries + 1
        Wait(1)
    end
    if not NetworkHasControlOfEntity(trolleyObj) then
        print("^1[crp-fleeca] Failed to gain control of trolley entity^0")
        lib.notify({ type = 'error', description = 'Could not control the trolley. Try again.' })
        isGrabbing = false
        return
    end

    local bag = CreateObject(bagHash, GetEntityCoords(ped), true, false, false)
    local scene1 = NetworkCreateSynchronisedScene(trolleyCoords, trolleyRot, 2, false, false, 1065353216, 0, 1.3)

    NetworkAddPedToSynchronisedScene(ped, scene1, "anim@heists@ornate_bank@grab_cash", "intro", 1.5, -4.0, 1, 16, 1148846080, 0)
    NetworkAddEntityToSynchronisedScene(bag, scene1, "anim@heists@ornate_bank@grab_cash", "bag_intro", 4.0, -8.0, 1)
    SetPedComponentVariation(ped, 5, 0, 0, 0)
    NetworkStartSynchronisedScene(scene1)
    Citizen.Wait(1500)

    CashAppear()

    local scene2 = NetworkCreateSynchronisedScene(trolleyCoords, trolleyRot, 2, false, false, 1065353216, 0, 1.3)
    NetworkAddPedToSynchronisedScene(ped, scene2, "anim@heists@ornate_bank@grab_cash", "grab", 1.5, -4.0, 1, 16, 1148846080, 0)
    NetworkAddEntityToSynchronisedScene(bag, scene2, "anim@heists@ornate_bank@grab_cash", "bag_grab", 4.0, -8.0, 1)
    NetworkAddEntityToSynchronisedScene(trolleyObj, scene2, "anim@heists@ornate_bank@grab_cash", "cart_cash_dissapear", 4.0, -8.0, 1)
    NetworkStartSynchronisedScene(scene2)
    Citizen.Wait(37000)

    local scene3 = NetworkCreateSynchronisedScene(trolleyCoords, trolleyRot, 2, false, false, 1065353216, 0, 1.3)
    NetworkAddPedToSynchronisedScene(ped, scene3, "anim@heists@ornate_bank@grab_cash", "exit", 1.5, -4.0, 1, 16, 1148846080, 0)
    NetworkAddEntityToSynchronisedScene(bag, scene3, "anim@heists@ornate_bank@grab_cash", "bag_exit", 4.0, -8.0, 1)
    NetworkStartSynchronisedScene(scene3)

    TriggerEvent('crp-fleeca:client:removeTrolley', trolleyNetId)

    DeleteObject(trolleyObj)

    Citizen.Wait(1800)
    if DoesEntityExist(bag) then DeleteObject(bag) end

    RemoveAnimDict("anim@heists@ornate_bank@grab_cash")
    SetModelAsNoLongerNeeded(emptyObj)
    SetModelAsNoLongerNeeded(bagHash)

    TriggerServerEvent('crp-fleeca:server:trolleyReward', bankId, 2)

    isGrabbing = false
end)

------------------
-- Zones & Targets
------------------

for k, v in pairs(Config.Fleecas) do
    lib.zones.box({
        name = 'fleeca_office_'..k,
        coords = Config.Fleecas[k].officecoords,
        size = vec3(1, 1, 2),
        rotation = Config.Fleecas[k].officecoords.w or 0.0,
        debug = false,
        onEnter = function()
            officeZone = k
        end,
        onExit = function()
            officeZone = nil
        end
    })

    exports.ox_target:addBoxZone({
        name = 'fleeca_secure' .. k,
        coords = v.secure.coords,
        size = v.secure.size,
        rotation = v.secure.rotation,
        debug = false,
        options = {
            {
                icon = 'fa-solid fa-lock',
                label = 'Secure Fleeca Bank',
                distance = 2.5,
                groups = "police",
                onSelect = function()
                    secureFleecaBank(k)
                end,
            }
        }
    })
end

for k, v in pairs(Config.Fleecas) do
    local centerPoint = vec3(v.vaultcoords.x, v.vaultcoords.y, v.vaultcoords.z)
    local radius = 30.0

    AddScenarioBlockingArea(centerPoint - radius, centerPoint + radius, false, true, true, true)
    AddPopMultiplierArea(centerPoint - radius, centerPoint + radius, 0.0, 0.0, false)
    SetPedNonCreationArea(centerPoint - radius, centerPoint + radius)
end
