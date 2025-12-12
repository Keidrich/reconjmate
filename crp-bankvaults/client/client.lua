local QBCore = exports['qb-core']:GetCoreObject()
local progress = false
local detonate = true
local moneyTaking = false
local syncRope = false
local heistReset = false
local buyerPos = nil
local myOrder = nil
local heist = {
    started = false,
    players = {},
    vehicle_1 = nil,
    vehicle_2 = nil,
    vehicle_3 = nil,
    vault = nil,
    rope_1 = nil,
    rope_2 = nil,
    vehicle_1_idle = false,
    vehicle_2_idle = false,
    bomb = false,
    player_1_ready = false,
    player_2_ready = false,
    vaultIdle = false,
    taken = false,
    objectMoney = nil,
    objectDoor = nil,
}

TrollyAnimation = {
    ['objects'] = {
        'hei_p_m_bag_var22_arm_s',
    },
    ['animations'] = {
        { 'intro', 'bag_intro' },
        { 'grab',  'bag_grab', 'cart_cash_dissapear' },
        { 'exit',  'bag_exit' },
    },
    ['scenes'] = {},
    ['scenesObjects'] = {},
}
LaptopAnimation = {
    ['objects'] = {
        'hei_p_m_bag_var22_arm_s',
        'hei_prop_hst_laptop',
        'hei_prop_heist_card_hack_02',
    },
    ['animations'] = {
        { 'hack_enter', 'hack_enter_bag', 'hack_enter_laptop', 'hack_enter_card' },
        { 'hack_loop',  'hack_loop_bag',  'hack_loop_laptop',  'hack_loop_card' },
        { 'hack_exit',  'hack_exit_bag',  'hack_exit_laptop',  'hack_exit_card' },
    },
    ['scenes'] = {},
    ['sceneObjects'] = {},
}

Citizen.CreateThread(function()
    madCore.requestModel(Config.setup.lester.pedModel)
    local lesterPed = CreatePed(4, Config.setup.lester.pedModel, Config.setup.lester.position.xyz, Config.setup.lester.position.w, false, false)
    SetPedDiesWhenInjured(lesterPed, false)
    SetEntityInvincible(lesterPed, true)
    FreezeEntityPosition(lesterPed, true)
    TaskSetBlockingOfNonTemporaryEvents(lesterPed, true)
    SetBlockingOfNonTemporaryEvents(lesterPed, true)
    Config.setup.lester.handle = lesterPed
    if Config.framework.targetScript == 'qtarget' or Config.framework.targetScript == 'qb-target' then
        exports[Config.framework.targetScript]:AddBoxZone(('VaultHeist_lester_%s'), Config.setup.lester.position.xyz, 2.5, 2.5,
            {
                name = ('VaultHeist_lester_%s'),
                heading = Config.setup.lester.position.w,
                debugPoly = false,
                minZ = Config.setup.lester.position.z - 0.3,
                maxZ = Config.setup.lester.position.z + 2,
            },
            {
                options = {
                    {
                        icon = 'fa-solid fa-hand',
                        label = madCore.getPhrase('start_heist'),
                        job = 'all',
                        config = { vector3(Config.setup.lester.position.xyz), Config.setup.lester.position.w },
                        canInteract = function()
                            FetchPlayerLevel() -- Re-fetch the level every interaction attempt

                                if playerCrimLevel == nil then
                                    return false -- Block interaction while waiting for the server
                                end
            
                                return playerCrimLevel >= Config.RequiredLevel
                        end,
                        action = function()
                            TriggerServerEvent('vaultheist:server:startHeist')
                        end,
                    },
                    {
                        icon = 'fa-solid fa-hand',
                        label = madCore.getPhrase('join_heist'),
                        job = 'all',
                        config = { vector3(Config.setup.lester.position.xyz), Config.setup.lester.position.w },
                        canInteract = function()
                            FetchPlayerLevel()

                            if playerCrimLevel == nil then
                                return false -- Block interaction while waiting for the server
                            end

                            for index, id in pairs(heist.players) do
                                if GetPlayerServerId(PlayerId()) == id then
                                    return false
                                end
                            end

                            return playerCrimLevel >= (Config.RequiredLevel - 1)
                        end,
                        action = function()
                            TriggerServerEvent('vaultheist:server:sync', 'join')
                        end,
                    },
                    {
                        icon = 'fa-solid fa-hand',
                        label = madCore.getPhrase('exit_heist'),
                        job = 'all',
                        config = { vector3(Config.setup.lester.position.xyz), Config.setup.lester.position.w },
                        canInteract = function()
                            return true
                        end,
                        action = function()
                            TriggerServerEvent('vaultheist:server:sync', 'exit')
                        end,
                    },
                },
                distance = 3.0,
            }
        )
    elseif Config.framework.targetScript == 'ox_target' then
        exports[Config.framework.targetScript]:addBoxZone({
            coords = Config.setup.lester.position.xyz,
            size = vec3(2, 2, 4),
            rotation = Config.setup.lester.position.w,
            debug = false,
            options = {
                {
                    name = ('VaultHeist_Lester_Start_%s'),
                    icon = 'fa-solid fa-hand',
                    label = madCore.getPhrase('start_heist'),
                    config = { vector3(Config.setup.lester.position.xyz), Config.setup.lester.position.w },
                    canInteract = function()
                        return true
                    end,
                    onSelect = function()
                        TriggerServerEvent('vaultheist:server:startHeist')
                    end,
                },
                {
                    name = ('VaultHeist_Lester_Join_%s'),
                    icon = 'fa-solid fa-hand',
                    label = madCore.getPhrase('join_heist'),
                    config = { vector3(Config.setup.lester.position.xyz), Config.setup.lester.position.w },
                    canInteract = function()
                        return true
                    end,
                    onSelect = function()
                        TriggerServerEvent('vaultheist:server:sync', 'join')
                    end,
                },
                {
                    name = ('VaultHeist_Lester_Exit_%s'),
                    icon = 'fa-solid fa-hand',
                    label = madCore.getPhrase('exit_heist'),
                    config = { vector3(Config.setup.lester.position.xyz), Config.setup.lester.position.w },
                    canInteract = function()
                        return true
                    end,
                    onSelect = function()
                        TriggerServerEvent('vaultheist:server:sync', 'exit')
                    end,
                },
            },
        })
    elseif Config.framework.targetScript == 'default' then
        while true do
            local sleep = 1000
            local playerPed = PlayerPedId()
            local pCoords = GetEntityCoords(playerPed)
            local dst = #(pCoords - Config.setup.lester.position.xyz)
            local found = false
            if dst <= 10 then
                sleep = 1
            end
            if dst <= 3 then
                ShowHelpNotification(madCore.getPhrase('heist_text'))
                if IsControlJustPressed(0, 74) and not progess then
                    progress = true
                    TriggerServerEvent('vaultheist:server:startHeist')
                    progress = false
                end
                for index, id in pairs(heist.players) do
                    if GetPlayerServerId(PlayerId()) == id then
                        found = true
                    end
                end
                if not found then
                    if IsControlJustPressed(0, 38) and not progess then
                        progress = true
                        TriggerServerEvent('vaultheist:server:sync', 'join')
                        progress = false
                    end
                else
                    if IsControlJustPressed(0, 47) and not progess then
                        progress = true
                        TriggerServerEvent('vaultheist:server:sync', 'exit')
                        progress = false
                    end
                end
            end
            Citizen.Wait(sleep)
        end
    end
end)

RegisterNetEvent('vaultheist:client:vehicleLoop', function()
    Citizen.CreateThread(function()
        while true do
            if heistReset then
                break
            end
            local playerPed = PlayerPedId()
            local pCoords = GetEntityCoords(playerPed)
            local dst = #(pCoords - Config.setup.vehicles[1].position.xyz)
            if dst <= 15 then
                if NetworkDoesEntityExistWithNetworkId(heist['vehicle_' .. myOrder]) then
                    local vehCoords = GetEntityCoords(NetToVeh(heist['vehicle_' .. myOrder]))
                    DrawMarker(0, vehCoords.xy, vehCoords.z + 1.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.5, 0.5, 0.5, 255, 0, 0, 100, true, false, 2, false, false, false, false)
                end
            end
            if IsPedInAnyVehicle(playerPed) then
                local vehicle = GetVehiclePedIsIn(playerPed)
                local vehicleId = VehToNet(vehicle)
                if vehicleId == heist.vehicle_1 or vehicleId == heist.vehicle_2 or vehicleId == heist.vehicle_3 then
                    TriggerServerEvent('vaultheist:server:sync', 'lock', { vehicle = VehToNet(vehicle), status = 1 })
                    break
                end
            end
            Citizen.Wait(1)
        end
        local playerPed = PlayerPedId()
        if IsPedInAnyVehicle(playerPed) then
            local vehicle = GetVehiclePedIsIn(playerPed)
            SetVehicleEngineOn(vehicle, false, false, true)
            Citizen.Wait(1500)
            if Config.setup.vehicles[myOrder].minigame == 'none' then
                return SetVehicleEngineOn(vehicle, true, true, false)
            elseif Config.setup.vehicles[myOrder].minigame == 'default' then
                StartHotwire(function(status)
                    if status then
                        SetVehicleEngineOn(vehicle, true, true, false)
                    end
                end)
            else
                local minigameStatus = false
                repeat
                    minigameStatus = madCore.startMinigame(Config.setup.vehicles[myOrder].minigame)
                    Citizen.Wait(2500)
                until minigameStatus
                SetVehicleEngineOn(vehicle, true, true, false)
            end
        end
    end)
end)

text = function(text, duration)
    ClearPrints()
    BeginTextCommandPrint('STRING')
    AddTextComponentSubstringPlayerName(text)
    EndTextCommandPrint(duration, 1)
end

taskGoToPosition = function(ped, entityPos, heading)
    TaskGoStraightToCoord(ped, entityPos, 1.0, 20000, heading, 0.1)

    local timeout = GetGameTimer() + 7500
    while #(entityPos - GetEntityCoords(ped)) > 0.25 and GetGameTimer() < timeout do
        Wait(250)
    end
end

taskTurnPedToFacePosition = function(ped, position, duration)
    TaskTurnPedToFaceCoord(ped, position, duration)

    while GetScriptTaskStatus(ped, 0x574BB8F5) ~= 7 do
        Wait(0)
    end

    return true
end

placeBigBomb = function()
    madCore.TriggerCallback('vaultheist:cb:hasItem', function(retval)
        if not retval.status then
            return
        end

        if Config.requiredItems['bomb'].shouldRemove then
            TriggerServerEvent('vaultheist:server:removeItem', Config.requiredItems['bomb'].itemName)
        end

        TriggerServerEvent('vaultheist:server:sync', 'bomb', nil)

        local ped = PlayerPedId()
        local pedCo, pedRotation = GetEntityCoords(ped), GetEntityRotation(ped)
        local animDict = 'anim@scripted@heist@ig11_bomb_plant@male@'
        madCore.requestAnim(animDict)
        madCore.requestModel('hei_p_m_bag_var22_arm_s')
        madCore.requestModel('h4_prop_h4_ld_bomb_01a')

        bag = CreateObject(GetHashKey('hei_p_m_bag_var22_arm_s'), pedCo, 1, 1, 0)
        bomb = CreateObject(GetHashKey('h4_prop_h4_ld_bomb_01a'), pedCo, 1, 1, 0)

        scenePos = Config.setup.vault.position
        sceneRot = vector3(0.0, 0.0, 180.0)

        scene = NetworkCreateSynchronisedScene(scenePos, sceneRot, 2, false, false, 1065353216, 0, 1.0)
        NetworkAddPedToSynchronisedScene(ped, scene, animDict, 'enter', 1.5, -4.0, 1, 16, 1148846080, 0)
        NetworkAddEntityToSynchronisedScene(bag, scene, animDict, 'enter_bag', 4.0, -8.0, 1)
        NetworkAddEntityToSynchronisedScene(bomb, scene, animDict, 'enter_bomb', 4.0, -8.0, 1)

        NetworkStartSynchronisedScene(scene)

        Wait(GetAnimDuration(animDict, 'enter') * 1000 - 500)

        DeleteObject(bag)
        FreezeEntityPosition(bomb, true)
        ClearPedTasks(ped)

        progressBar(10, 'DETONATE', function(status)
            detonateWall('bomb')
            DeleteObjectSync(bomb)
        end)
    end, { itemName = Config.requiredItems['bomb'].itemName })
end

detonateWall = function(typ)
    madCore.policeAlert(GetEntityCoords(PlayerPedId()))
    TriggerServerEvent('vaultheist:server:sync', 'wall', { typ = typ })
    setupVault()
end

RegisterNetEvent('vaultheist:client:sync', function(data, typ)
    if typ == 'resetHeist' then
        if DoesRopeExist(heist.rope_1) then
            DeleteRope(heist.rope_1)
            heist.rope_1 = nil
        end
        if DoesRopeExist(heist.rope_2) then
            DeleteRope(heist.rope_2)
            heist.rope_2 = nil
        end
        Citizen.SetTimeout(60 * 1000, function()
            heistReset = false
        end)
        Citizen.SetTimeout(5000, function()
            syncRope = false
            heistReset = true
        end)
    end
    heist = data
    if typ == 'vehicle' then
        Citizen.CreateThread(function()
            local modiff = false
            while true do
                local playerPed = PlayerPedId()
                local pCoords = GetEntityCoords(playerPed)
                if heistReset then
                    break
                end
                if heist.vehicle_1 and heist.vehicle_2 and heist.vehicle_3 then
                    local dst = #(pCoords - Config.setup.vehicles[1].position.xyz)
                    if dst <= 30 then
                        if NetworkDoesEntityExistWithNetworkId(heist.vehicle_1) and NetworkDoesEntityExistWithNetworkId(heist.vehicle_2) and NetworkDoesEntityExistWithNetworkId(heist.vehicle_3) then
                            local vehicle_1 = NetToVeh(heist.vehicle_1)
                            local vehicle_2 = NetToVeh(heist.vehicle_2)
                            local vehicle_3 = NetToVeh(heist.vehicle_3)
                            if DoesEntityExist(myOrder == 1 and vehicle_1 or myOrder == 2 and vehicle_2 or myOrder == 3 and vehicle_3) then
                                local dst = #(pCoords - GetEntityCoords(vehicle_1))
                                if dst <= 100 and not modiff then
                                    modiff = true
                                    local entityVehicle = myOrder == 1 and vehicle_1 or myOrder == 2 and vehicle_2 or myOrder == 3 and vehicle_3
                                    Config.setup.vehicles[myOrder].setVehicleProperties(entityVehicle)
                                    madCore.giveVehicleKey(entityVehicle)
                                end
                                if dst <= 30 then
                                    if myOrder == 1 then
                                        SetEntityAsMissionEntity(vehicle_1, true, true)
                                    elseif myOrder == 2 then
                                        SetEntityAsMissionEntity(vehicle_2, true, true)
                                    elseif myOrder == 3 then
                                        SetEntityAsMissionEntity(vehicle_3, true, true)
                                    end
                                    SetVehicleDoorsLocked(vehicle_1, 4)
                                    SetVehicleDoorsLocked(vehicle_2, 4)
                                    SetVehicleDoorsLocked(vehicle_3, 4)
                                    break
                                end
                            end
                        end
                    end
                end
                Citizen.Wait(sleep)
            end
        end)
    end
end)

RegisterNetEvent('vaultheist:client:detonateWall', function(typ)
    detonate = true
    CreateModelSwap(Config.setup.vault.position, 5.0, GetHashKey('k4mb1_vaultheist_wall'), GetHashKey('k4mb1_vaultheist_wall2'))
    madCore.loadPtfxAsset('scr_josh3')
    madCore.loadPtfxAsset('core')
    UseParticleFxAssetNextCall('scr_josh3')
    StartNetworkedParticleFxNonLoopedAtCoord('scr_josh3_explosion', Config.setup.vault.position, 0.0, 0.0, 0.0, 3.0, false, false, false, 0)
    UseParticleFxAssetNextCall('core')
    StartNetworkedParticleFxNonLoopedAtCoord('ent_dst_concrete_large', Config.setup.vault.position, 0.0, 0.0, 0.0, 15.0, false, false, false, 0)
    PlaySoundFromCoord(-1, 'SNIPER_SHOT_SPRAY', Config.setup.vault.position, 0, true, 10.0, 0)
end)

RegisterNetEvent('vaultheist:client:startHeist', function(order, bPos)
    buyerPos = bPos
    local ped = PlayerPedId()
    local camPos, camRot, newCamPos, newCamRot
    madCore.requestModel('p_planning_board_01')
    local boardObject = CreateObject('p_planning_board_01', Config.setup.heist_board.position.xyz, false, false, false)
    SetEntityHeading(boardObject, Config.setup.heist_board.position.w)
    PlaceObjectOnGroundProperly(boardObject)
    camPos = GetOffsetFromEntityInWorldCoords(boardObject, 0.0, -7.0, 3.0)
    camRot = vector3(-15.0, 0.0, GetEntityHeading(boardObject))
    newCamPos = GetOffsetFromEntityInWorldCoords(boardObject, 0.0, -2.5, 0.0) -- 1.25 toggle zoom
    newCamRot = vector3(0.0, 0.0, GetEntityHeading(boardObject))

    local duiLong = CreateDui(Config.setup.heist_board.images[1], 3840, 2160)
    local dui = GetDuiHandle(duiLong)
    local txd, txn = 32, 32
    CreateRuntimeTextureFromDuiHandle(CreateRuntimeTxd(txd), txn, dui)
    AddReplaceTexture('prop_planning_b1', 'prop_new_heist_01', txd, txn)

    cam.create('First_Cam')
    cam.setPos('First_Cam', camPos)
    cam.rotation('First_Cam', camRot)
    cam.setFov('First_Cam', 75.0)

    cam.create('Second_Cam')
    cam.setPos('Second_Cam', newCamPos)
    cam.rotation('Second_Cam', newCamRot)

    cam.setActive('First_Cam', true)
    cam.render('First_Cam', true, false, 0)

    cam.switchToCam('Second_Cam', 'First_Cam', 5000)
    Citizen.CreateThread(function()
        SetPlayerControl(PlayerId(), false)
        FreezeEntityPosition(Config.setup.lester.handle, false)
        ClearPedTasks(Config.setup.lester.handle)
        taskGoToPosition(Config.setup.lester.handle, Config.setup.lester.walkPosition, GetEntityHeading(Config.setup.lester.handle))
        taskTurnPedToFacePosition(Config.setup.lester.handle, GetEntityCoords(boardObject), 1000)
        madCore.requestAnim('mp_facial')
        PlayFacialAnim(Config.setup.lester.handle, 'mic_chatter', 'mp_facial')
    end)

    detonate = false

    if order == 1 then
        taskGoToPosition(ped, Config.setup.heist_board.walkPosition.player1, GetEntityHeading(ped))
        taskTurnPedToFacePosition(ped, GetEntityCoords(boardObject), 1000)
    elseif order == 2 then
        taskGoToPosition(ped, Config.setup.heist_board.walkPosition.player2, GetEntityHeading(ped))
        taskTurnPedToFacePosition(ped, GetEntityCoords(boardObject), 1000)
    elseif order == 3 then
        taskGoToPosition(ped, Config.setup.heist_board.walkPosition.player3, GetEntityHeading(ped))
        taskTurnPedToFacePosition(ped, GetEntityCoords(boardObject), 1000)
        Citizen.CreateThread(function()
            local oldVehicleSpeed, vehicleSpeed = 0.0, 0.0
            while true do
                local playerPed = PlayerPedId()
                local pCoords = GetEntityCoords(playerPed)
                local vehicle = GetVehiclePedIsIn(playerPed, false)
                local dist = #(pCoords - Config.setup.vault.position)

                if heistReset then
                    break
                end

                if not detonate and not heist.bomb then
                    if dist < 5 then
                        if DoesEntityExist(vehicle) and vehicle == NetworkGetEntityFromNetworkId(heist.vehicle_3) then
                            oldVehicleSpeed = vehicleSpeed
                            vehicleSpeed = GetEntitySpeed(vehicle) * 3.6
                            if (oldVehicleSpeed - vehicleSpeed) >= 40 then
                                detonateWall('wall')
                                break
                            end
                        end
                    end
                end

                Citizen.Wait(1)
            end
        end)
    end

    myOrder = order

    text(madCore.getPhrase('lester_1'), 5000)
    Wait(5000)
    text(madCore.getPhrase('lester_2'), 5000)
    Wait(5000)
    text(madCore.getPhrase('lester_3'), 5000)
    Wait(5000)
    text(madCore.getPhrase('lester_4'), 5000)
    Wait(5000)
    text(madCore.getPhrase('lester_5'), 5000)
    Wait(5000)
    text(madCore.getPhrase('lester_6'), 5000)
    Wait(5000)
    text(madCore.getPhrase('lester_7'), 5000)
    Wait(5000)
    text(madCore.getPhrase('lester_8'), 5000)
    Wait(5000)

    cam.delete('Second_Cam')
    cam.delete('First_Cam')
    SetPlayerControl(PlayerId(), true)

    SetEntityCoords(Config.setup.lester.handle, Config.setup.lester.position.xyz)
    SetEntityHeading(Config.setup.lester.handle, Config.setup.lester.position.w)
    FreezeEntityPosition(Config.setup.lester.handle, true)
    if IsDuiAvailable(duiLong) then
        DestroyDui(duiLong)
    end
    if DoesEntityExist(boardObject) then
        DeleteEntity(boardObject)
    end
    RemoveReplaceTexture('prop_planning_b1', 'prop_new_heist_01')

    local myBlip = nil
    myBlip = madCore.createBlip(Config.setup.vehicles[order].position, 'Vehicle')

    Citizen.CreateThread(function()
        local destination = Config.setup.vehicles[order].position
        local stage = 1
        while true do
            if heistReset then
                if DoesBlipExist(myBlip) then
                    RemoveBlip(myBlip)
                end
                break
            end
            local playerPed = PlayerPedId()
            local pCoords = GetEntityCoords(playerPed)
            local dst = #(pCoords - destination.xyz)
            if dst <= 10 then
                if DoesBlipExist(myBlip) then
                    RemoveBlip(myBlip)
                    stage = stage + 1
                    if stage > 2 then
                        break
                    end
                    text(madCore.getPhrase('lester_9'), 5000)
                    destination = Config.setup.vault.position
                    myBlip = madCore.createBlip(destination, 'Vault')
                end
            end
            Citizen.Wait(1000)
        end
    end)
end)

RegisterNetEvent('vaultheist:client:takeHook', function(hookProp, pCoords, order)
    heist['vehicle_' .. order .. 'idle'] = true
    RopeLoadTextures()
    while not RopeAreTexturesLoaded() do Citizen.Wait(10) end

    local rope = AddRope(pCoords, 0.0, 0.0, 0.0, 2.0, 1, 19.0, 0.1, 10.0, true, false, true, 1.0, false)
    while not rope do Citizen.Wait(0) end

    local hookProp = NetworkGetEntityFromNetworkId(hookProp)

    local hookPropCoords = GetOffsetFromEntityInWorldCoords(hookProp, 0.0, 0.0, 0.0)
    AttachEntitiesToRope(rope, NetworkGetEntityFromNetworkId(heist['vehicle_' .. order]), hookProp, GetEntityCoords(NetworkGetEntityFromNetworkId(heist['vehicle_' .. order])), hookPropCoords.x, hookPropCoords.y, hookPropCoords.z, 10.0, false, false, nil, nil)
    heist['rope_' .. order] = rope
end)

attachVehicle = function(hookProp, order, vehicle)
    if myOrder == 3 then
        return
    end
    local playerPed = PlayerPedId()
    local animDict = 'anim@gangops@facility@servers@'
    madCore.requestAnim(animDict)

    TaskTurnPedToFaceEntity(playerPed, NetToObj(heist.vault), 1000)
    TaskPlayAnim(playerPed, animDict, 'hotwire', 8.0, 8.0, -1, 49, 0, false, false, false)
    FreezeEntityPosition(playerPed, true)
    Citizen.Wait(3500)
    FreezeEntityPosition(playerPed, false)
    ClearPedTasks(playerPed)

    DetachEntity(hookProp, true, true)
    if DoesEntityExist(hookProp) then
        DeleteEntity(hookProp)
    end

    TriggerServerEvent('vaultheist:server:attachVehicle', { vehicle = vehicle, order = order, rope = heist['rope_' .. order] })

    Citizen.CreateThread(function()
        local attachCount = 0
        while true do
            if heistReset then
                break
            end
            if heist.vehicle_1 and heist.vehicle_2 and heist.vault then
                if NetworkDoesEntityExistWithNetworkId(heist.vehicle_1) and NetworkDoesEntityExistWithNetworkId(heist.vehicle_2) and NetworkDoesEntityExistWithNetworkId(heist.vault) then
                    local vault = NetToObj(heist.vault)
                    local pVehicle = NetToVeh(vehicle)

                    if IsEntityPositionFrozen(vault) then
                        local currentRPM = GetVehicleCurrentRpm(pVehicle)
                        if not IsVehicleSeatFree(pVehicle, -1) and currentRPM > 0.5 then
                            attachCount = attachCount + 0.1
                            if attachCount >= 100.0 then
                                FreezeEntityPosition(vault, false)
                                break
                            end
                        end
                    else
                        break
                    end
                end
            end
            Citizen.Wait(1)
        end
        text(madCore.getPhrase('lester_10'), 5000)
        local myBlip = nil
        myBlip = madCore.createBlip(buyerPos, 'Destination')
        local destination = buyerPos
        while true do
            if heistReset then
                if DoesBlipExist(myBlip) then
                    RemoveBlip(myBlip)
                end
                break
            end
            local playerPed = PlayerPedId()
            local pCoords = GetEntityCoords(playerPed)
            local dst = #(pCoords - destination.xyz)
            if dst <= 10 then
                if DoesBlipExist(myBlip) then
                    RemoveBlip(myBlip)
                end
                ShowHelpNotification(madCore.getPhrase('drop_hook'))
                if IsControlJustPressed(0, 38) and not progess then
                    progress = true
                    TriggerServerEvent('vaultheist:server:sync', 'remove', { order = order })
                    break
                    progress = false
                end
            end
            Citizen.Wait(0)
        end
    end)
end

RegisterNetEvent('vaultheist:client:attachVehicle', function(vehicle, order)
    if DoesRopeExist(heist['rope_' .. order]) then
        DeleteRope(heist['rope_' .. order])
        heist['rope_' .. order] = nil
    end

    local vehicle = NetworkGetEntityFromNetworkId(vehicle)
    local vehicleCo = GetEntityCoords(vehicle)
    local vehicleBoneCo = GetWorldPositionOfEntityBone(vehicle, GetEntityBoneIndexByName(vehicle, 'chassis_dummy'))
    local objectCo = GetOffsetFromEntityInWorldCoords(NetToObj(heist.vault), 0.0, -1.5, 0.5)
    local ropeLength = #(GetEntityCoords(NetToObj(heist.vault)) - vehicleCo)

    RopeLoadTextures()
    while not RopeAreTexturesLoaded() do Citizen.Wait(10) end

    heist['rope_' .. order] = AddRope(vehicleCo, 0.0, 0.0, 0.0, ropeLength, 1, ropeLength, 0.1, 10.0, true, false, true, 1.0, false)
    while not heist['rope_' .. order] do Citizen.Wait(0) end

    AttachEntitiesToRope(heist['rope_' .. order], vehicle, NetToObj(heist.vault), vehicleBoneCo, objectCo.x, objectCo.y, objectCo.z, ropeLength, false, false, nil, nil)
end)

takeHook = function(order)
    if Config.requiredItems['rope'].shouldRemove then
        TriggerServerEvent('vaultheist:server:removeItem', Config.requiredItems['rope'].itemName)
    end
    local playerPed = PlayerPedId()
    local animDict = 'anim@gangops@facility@servers@'
    madCore.requestAnim(animDict)

    TaskPlayAnim(playerPed, animDict, 'hotwire', 8.0, 8.0, -1, 49, 0, false, false, false)
    FreezeEntityPosition(playerPed, true)
    Citizen.Wait(3500)
    FreezeEntityPosition(playerPed, false)
    ClearPedTasks(playerPed)

    local pCoords = GetEntityCoords(playerPed)
    madCore.requestModel('prop_rope_hook_01')
    local hookProp = CreateObjectNoOffset('prop_rope_hook_01', pCoords, true, false, false)
    while not DoesEntityExist(hookProp) or not NetworkDoesNetworkIdExist(NetworkGetNetworkIdFromEntity(hookProp)) do Citizen.Wait(10) end

    SetNetworkIdExistsOnAllMachines(NetworkGetNetworkIdFromEntity(hookProp), true)
    NetworkSetNetworkIdDynamic(NetworkGetNetworkIdFromEntity(hookProp), true)
    SetNetworkIdCanMigrate(NetworkGetNetworkIdFromEntity(hookProp), false)
    AttachEntityToEntity(hookProp, playerPed, GetPedBoneIndex(playerPed, 57005), 0.13, 0.1, 0.02, 120.0, 0.0, 0.0, true, true, false, false, 1, true)


    Citizen.SetTimeout(250, function()
        TriggerServerEvent('vaultheist:server:takeHook', { prop = NetworkGetNetworkIdFromEntity(hookProp), coords = pCoords, order = order })
    end)

    Citizen.CreateThread(function()
        while true do
            local sleep = 1000
            if heistReset then
                break
            end
            if heist.vault and NetworkDoesNetworkIdExist(heist.vault) then
                local playerPed = PlayerPedId()
                local pCoords = GetEntityCoords(playerPed)
                local vaultCoords = GetEntityCoords(NetworkGetEntityFromNetworkId(heist.vault))
                local dst = #(pCoords - vaultCoords)
                if dst <= 10 then
                    sleep = 1
                    if dst <= 3.5 then
                        ShowHelpNotification(madCore.getPhrase('attach_hook'))
                        if IsControlJustPressed(0, 38) and not progress then
                            progess = true
                            attachVehicle(hookProp, order, heist['vehicle_' .. order])
                            progess = false
                            break
                        end
                    end
                end
            end
            Citizen.Wait(sleep)
        end
    end)
end

RegisterNetEvent('vaultheist:client:ropeSync', function()
    if syncRope then
        return
    end

    syncRope = true

    Citizen.CreateThread(function()
        if DoesRopeExist(heist.rope_1) then
            DeleteRope(heist.rope_1)
            heist.rope_1 = nil
        end
        if DoesRopeExist(heist.rope_2) then
            DeleteRope(heist.rope_2)
            heist.rope_2 = nil
        end

        local dRope_1, dRope_2 = nil, nil

        while true do
            if heistReset then
                if DoesRopeExist(heist.rope_1) and DoesRopeExist(heist.rope_2) then
                    DeleteRope(heist.rope_1)
                    DeleteRope(heist.rope_2)
                end
                if dRope_1 and dRope_2 and DoesRopeExist(dRope_1) and DoesRopeExist(dRope_2) then
                    DeleteRope(dRope_1)
                    DeleteRope(dRope_2)
                end
                break
            end
            if heist.vehicle_1 and heist.vehicle_2 and heist.vault then
                if NetworkDoesEntityExistWithNetworkId(heist.vehicle_1) and NetworkDoesEntityExistWithNetworkId(heist.vehicle_2) and NetworkDoesEntityExistWithNetworkId(heist.vault) then
                    local vault = NetToObj(heist.vault)
                    local vehicle_1 = NetToVeh(heist.vehicle_1)
                    local vehicle_2 = NetToVeh(heist.vehicle_2)
                    local sleep = 15000

                    local vaultCoords = GetEntityCoords(vault)
                    local vehicleCo = GetEntityCoords(vehicle_1)
                    local vehicleCo_2 = GetEntityCoords(vehicle_2)
                    local vehicleBoneCo = GetWorldPositionOfEntityBone(vehicle_1, GetEntityBoneIndexByName(vehicle_1, 'chassis_dummy'))
                    local vehicleBoneCo_2 = GetWorldPositionOfEntityBone(vehicle_2, GetEntityBoneIndexByName(vehicle_2, 'chassis_dummy'))
                    local objectCo = GetOffsetFromEntityInWorldCoords(vault, 0.0, -1.5, 0.5)

                    if dRope_1 and dRope_2 and DoesRopeExist(dRope_1) and DoesRopeExist(dRope_2) then
                        DeleteRope(dRope_1)
                        DeleteRope(dRope_2)
                    end

                    while not RopeAreTexturesLoaded() do
                        RopeLoadTextures()
                        Wait(10)
                    end

                    local ropeLength = #(vaultCoords - vehicleCo)
                    local ropeLength_2 = #(vaultCoords - vehicleCo_2)

                    if ropeLength <= 10.0 or ropeLength > 12.0 then
                        ropeLength = 12.0
                    end

                    if ropeLength_2 <= 10.0 or ropeLength_2 > 12.0 then
                        ropeLength_2 = 12.0
                    end

                    if not heist.player_1_ready and not heist.player_2_ready then
                        dRope_1 = AddRope(vehicleCo, 0.0, 0.0, 0.0, ropeLength, 1, ropeLength, 0.1, 0.0, true, false, true, 1.0, false)
                        AttachEntitiesToRope(dRope_1, vehicle_1, vault, vehicleBoneCo, objectCo.x - 0.8, objectCo.y, objectCo.z, ropeLength, false, false, nil, nil)

                        dRope_2 = AddRope(vehicleCo_2, 0.0, 0.0, 0.0, ropeLength_2, 1, ropeLength_2, 0.1, 0.0, true, false, true, 1.0, false)
                        AttachEntitiesToRope(dRope_2, vehicle_2, vault, vehicleBoneCo_2, objectCo.x, objectCo.y, objectCo.z, ropeLength_2, false, false, nil, nil)
                    end

                    if heist.player_1_ready and heist.player_2_ready then
                        syncRope = false
                        local retval, ropeExist_1 = DoesRopeExist(dRope_1)
                        local retval_2, ropeExist_2 = DoesRopeExist(dRope_2)
                        while retval do
                            retval, ropeExist_1 = DoesRopeExist(dRope_1)
                            DeleteRope(ropeExist_1)
                            dRope_1 = nil
                            Citizen.Wait(50)
                        end
                        while retval_2 do
                            retval_2, ropeExist_2 = DoesRopeExist(dRope_2)
                            DeleteRope(ropeExist_2)
                            dRope_2 = nil
                            Citizen.Wait(50)
                        end
                        break
                    end

                    Citizen.Wait(sleep)
                end
            end
            Wait(1)
        end
    end)
end)

RegisterNetEvent('vaultheist:client:hookRemove', function()
    if not NetworkDoesEntityExistWithNetworkId(heist.vault) then
        return
    end

    local vaultObject = NetToObj(heist.vault)
    FreezeEntityPosition(vaultObject, true)

    local vaultCoords = GetEntityCoords(vaultObject)

    if Config.framework.targetScript == 'qtarget' or Config.framework.targetScript == 'qb-target' then
        exports[Config.framework.targetScript]:AddBoxZone(('vault_open'), vaultCoords, 3.0, 3.0,
            {
                name = 'vault_open',
                heading = 0.0,
                debugPoly = false,
                minZ = vaultCoords - 0.3,
                maxZ = vaultCoords + 2,
            },
            {
                options = {
                    {
                        icon = 'fa-solid fa-hand',
                        label = madCore.getPhrase('open_vault'),
                        job = 'all',
                        canInteract = function()
                            if heist.vaultIdle then
                                return false
                            end

                            return true
                        end,
                        action = function()
                            openVault()
                        end,
                    },
                },
                distance = 3.0,
            }
        )
    elseif Config.framework.targetScript == 'ox_target' then
        exports[Config.framework.targetScript]:addBoxZone({
            coords = vaultCoords,
            size = vec3(3, 3, 3),
            rotation = 0.0,
            debug = false,
            options = {
                {
                    name = ('vault_open'),
                    icon = 'fa-solid fa-hand',
                    label = madCore.getPhrase('open_vault'),
                    canInteract = function()
                        if heist.vaultIdle then
                            return false
                        end

                        return true
                    end,
                    onSelect = function()
                        openVault()
                    end,
                },
            },
        })
    elseif Config.framework.targetScript == 'default' then
        Citizen.CreateThread(function()
            while true do
                if heistReset then
                    break
                end
                local sleep = 1000
                local playerPed = PlayerPedId()
                local pCoords = GetEntityCoords(playerPed)
                local dst = #(pCoords - vaultCoords)
                if dst <= 3 and not progress then
                    progress = true
                    openVault()
                    progress = false
                end
                Citizen.Wait(sleep)
            end
        end)
    end
end)

RegisterNetEvent('vaultheist:client:ropeLoop', function(order)
    Citizen.CreateThread(function()
        local done = false
        while true do
            local sleep = 1000
            local playerPed = PlayerPedId()
            local pCoords = GetEntityCoords(playerPed)
            local vehicle, vehicleDist = madCore.getClosestVehicle(pCoords)
            if heistReset then
                break
            end
            if done then
                break
            end
            if DoesEntityExist(vehicle) then
                if vehicleDist <= 4.0 then
                    if vehicle == NetworkGetEntityFromNetworkId(heist.vehicle_1) and not heist.vehicle_1_idle then
                        sleep = 1
                        ShowHelpNotification(madCore.getPhrase('take_hook'))
                        if IsControlJustPressed(0, 38) and not progress then
                            madCore.TriggerCallback('vaultheist:cb:hasItem', function(retval)
                                if not retval.status then
                                    return
                                end
                                progess = true
                                takeHook(order)
                                done = true
                                progess = false
                            end, { itemName = Config.requiredItems['rope'].itemName })
                        end
                    elseif vehicle == NetworkGetEntityFromNetworkId(heist.vehicle_2) and not heist.vehicle_2_idle then
                        sleep = 1
                        ShowHelpNotification(madCore.getPhrase('take_hook'))
                        if IsControlJustPressed(0, 38) and not progress then
                            madCore.TriggerCallback('vaultheist:cb:hasItem', function(retval)
                                if not retval.status then
                                    return
                                end
                                progess = true
                                takeHook(order)
                                done = true
                                progess = false
                            end, { itemName = Config.requiredItems['rope'].itemName })
                        end
                    end
                end
            end
            Citizen.Wait(sleep)
        end
    end)
end)

setupVault = function()
    madCore.requestModel('k4mb1_vault_heist3')
    local dummy = CreateObject('k4mb1_vault_heist3', Config.setup.vault.propPosition, true, true, true)
    SetEntityHeading(dummy, Config.setup.vault.propPosition.w)
    PlaceObjectOnGroundProperly(dummy)
    FreezeEntityPosition(dummy, true)
    TriggerServerEvent('vaultheist:server:sync', 'vault', { vault = ObjToNet(dummy) })
end

Citizen.CreateThread(function()
    if Config.framework.targetScript == 'qtarget' or Config.framework.targetScript == 'qb-target' then
        exports[Config.framework.targetScript]:AddBoxZone(('vault_bomb'), Config.setup.vault.position, 3.0, 3.0,
            {
                name = 'vault_bomb',
                heading = 0.0,
                debugPoly = false,
                minZ = Config.setup.vault.position - 0.3,
                maxZ = Config.setup.vault.position + 2,
            },
            {
                options = {
                    {
                        icon = 'fa-solid fa-hand',
                        label = madCore.getPhrase('plant_bomb_target'),
                        job = 'all',
                        canInteract = function()
                            if detonate then
                                return false
                            end

                            if heist.bomb then
                                return false
                            end

                            return true
                        end,
                        action = function()
                            placeBigBomb()
                        end,
                    },
                },
                distance = 3.0,
            }
        )
    elseif Config.framework.targetScript == 'ox_target' then
        exports[Config.framework.targetScript]:addBoxZone({
            coords = Config.setup.vault.position,
            size = vec3(2, 2, 2),
            rotation = 0.0,
            debug = false,
            options = {
                {
                    name = ('vault_bomb'),
                    icon = 'fa-solid fa-hand',
                    label = madCore.getPhrase('plant_bomb_target'),
                    canInteract = function()
                        if detonate then
                            return false
                        end

                        if heist.bomb then
                            return false
                        end

                        return true
                    end,
                    onSelect = function()
                        placeBigBomb()
                    end,
                },
            },
        })
    elseif Config.framework.targetScript == 'default' then
        Citizen.CreateThread(function()
            local oldVehicleSpeed, vehicleSpeed = 0.0, 0.0
            while true do
                local playerPed = PlayerPedId()
                local pCoords = GetEntityCoords(playerPed)
                local vehicle = GetVehiclePedIsIn(playerPed, false)
                local dist = #(pCoords - Config.setup.vault.position)

                if heistReset then
                    break
                end

                if not detonate and not heist.bomb then
                    if dist < 2 then
                        ShowHelpNotification(madCore.getPhrase('plant_bomb'))
                        if IsControlJustPressed(0, 38) and not IsPedInAnyVehicle(playerPed) then
                            placeBigBomb()
                            break
                        end
                    end
                end

                Citizen.Wait(1)
            end
        end)
    end
end)

openVault = function()
    if heist.vaultIdle then
        return
    end

    madCore.TriggerCallback('vaultheist:cb:hasItem', function(retval)
        if not retval.status then
            return
        end

        local ped = PlayerPedId()
        local pedCo, pedRotation = GetEntityCoords(ped), GetEntityRotation(ped)
        local vaultCoords = pedCo
        local vaultRotation = pedRotation

        if NetworkDoesEntityExistWithNetworkId(heist.vault) then
            local vault = NetToObj(heist.vault)
            if DoesEntityExist(vault) then
                vaultCoords = GetEntityCoords(vault)
                vaultRotation = GetEntityRotation(vault)
                TriggerServerEvent('vaultheist:server:vaultRemove')
            end
        end

        local dummyVault = GetClosestObjectOfType(pedCo, 7.0, GetHashKey('k4mb1_vault_heist5'), 0, 0, 0)
        local dummyMoney = GetClosestObjectOfType(pedCo, 7.0, GetHashKey('k4mb1_vault_heist_money'), 0, 0, 0)
        local dummyDoor = GetClosestObjectOfType(pedCo, 7.0, GetHashKey('k4mb1_vault_heist_door2'), 0, 0, 0)

        if DoesEntityExist(dummyVault) then
            vaultCoords = GetEntityCoords(dummyVault)
            vaultRotation = GetEntityRotation(dummyVault)
            DeleteEntity(dummyVault)
        end

        if DoesEntityExist(dummyMoney) then
            DeleteEntity(dummyMoney)
        end

        if DoesEntityExist(dummyDoor) then
            DeleteEntity(dummyDoor)
        end

        TriggerServerEvent('vaultheist:server:sync', 'vaultIdle', { status = true })

        local animDict = 'mp_missheist_ruralbank'
        local animDict2 = 'anim@heists@ornate_bank@hack'

        madCore.requestAnim(animDict)
        madCore.requestAnim('anim@heists@ornate_bank@hack')
        madCore.requestModel('k4mb1_vault_heist_door2')
        madCore.requestModel('k4mb1_vault_heist5')
        madCore.requestModel('k4mb1_vault_heist_money')

        local sceneObject = CreateObject(GetHashKey('k4mb1_vault_heist5'), vaultCoords, true, true, false)
        local moneyObject = CreateObject(GetHashKey('k4mb1_vault_heist_money'), vaultCoords, true, true, false)

        SetEntityRotation(sceneObject, vaultRotation)
        SetEntityRotation(moneyObject, vaultRotation)
        PlaceObjectOnGroundProperly(sceneObject)
        PlaceObjectOnGroundProperly(moneyObject)
        FreezeEntityPosition(sceneObject, true)
        FreezeEntityPosition(moneyObject, true)

        local doorSpawnCo = GetOffsetFromEntityInWorldCoords(sceneObject, -0.9879528880119324, -1.4694550037384033, 1.3395963907241821)
        local doorObject = CreateObject(GetHashKey('k4mb1_vault_heist_door2'), doorSpawnCo, true, true, true)
        SetEntityHeading(doorObject, GetEntityHeading(sceneObject))
        SetEntityCoords(doorObject, doorSpawnCo)
        FreezeEntityPosition(doorObject, true)

        TriggerServerEvent('vaultheist:server:sync', 'vaultObj', { vault = ObjToNet(sceneObject), door = ObjToNet(doorObject), money = ObjToNet(moneyObject) })

        local scenePos = GetOffsetFromEntityInWorldCoords(sceneObject, 0.0, -2.0694550037384033, 1.3395963907241821)
        local sceneRot = GetEntityRotation(sceneObject)

        local scenePos2 = GetOffsetFromEntityInWorldCoords(sceneObject, 0.5, -1.4694550037384033, 1.3995963907241821)
        local sceneRot2 = GetEntityRotation(sceneObject)

        for k, v in pairs(LaptopAnimation['objects']) do
            madCore.requestModel(GetHashKey(v))
            LaptopAnimation['sceneObjects'][k] = CreateObject(GetHashKey(v), pedCo, 1, 1, 0)
            SetEntityCollision(LaptopAnimation['sceneObjects'][k], false, false)
        end

        for i = 1, #LaptopAnimation['animations'] do
            LaptopAnimation['scenes'][i] = NetworkCreateSynchronisedScene(scenePos2, sceneRot2, 2, true, false, 1065353216, 0, 1.3)
            NetworkAddPedToSynchronisedScene(ped, LaptopAnimation['scenes'][i], animDict2, LaptopAnimation['animations'][i][1], 1.5, -4.0, 1, 16, 1148846080, 0)
            NetworkAddEntityToSynchronisedScene(LaptopAnimation['sceneObjects'][1], LaptopAnimation['scenes'][i], animDict2, LaptopAnimation['animations'][i][2], 4.0, -8.0, 1)
            NetworkAddEntityToSynchronisedScene(LaptopAnimation['sceneObjects'][2], LaptopAnimation['scenes'][i], animDict2, LaptopAnimation['animations'][i][3], 4.0, -8.0, 1)
            NetworkAddEntityToSynchronisedScene(LaptopAnimation['sceneObjects'][3], LaptopAnimation['scenes'][i], animDict2, LaptopAnimation['animations'][i][4], 4.0, -8.0, 1)
        end

        NetworkStartSynchronisedScene(LaptopAnimation['scenes'][1])
        Wait(6300)
        NetworkStartSynchronisedScene(LaptopAnimation['scenes'][2])
        Citizen.Wait(3000)
        Wait(200)

        StartFingerprint(function(status)
            if status then
                if Config.requiredItems['hack'].shouldRemove then
                    TriggerServerEvent('vaultheist:server:removeItem', Config.requiredItems['hack'].itemName)
                end
                NetworkStartSynchronisedScene(LaptopAnimation['scenes'][3])
                Wait(5000)
                ClearPedTasksImmediately(ped)

                DeleteObject(LaptopAnimation['sceneObjects'][1])
                DeleteObject(LaptopAnimation['sceneObjects'][2])
                DeleteObject(LaptopAnimation['sceneObjects'][3])

                TaskPedSlideToCoord(ped, scenePos.x, scenePos.y, scenePos.z - 1.0, sceneRot.z, 2500)

                Wait(2500)

                TaskPlayAnimAdvanced(ped, animDict, 'heist_ruralbank_male', scenePos.x, scenePos.y, scenePos.z - 0.9, sceneRot.x, sceneRot.y, sceneRot.z, 8.0, 8.0, -1, 47, 0.64)
                Wait(4500)

                TriggerServerEvent('vaultheist:server:vaultDoor')

                Citizen.CreateThread(function()
                    while true do
                        local animTime = GetEntityAnimCurrentTime(ped, animDict, 'heist_ruralbank_male')
                        if animTime >= 0.77 then
                            StopAnimTask(ped, animDict, 'heist_ruralbank_male', 0.5)
                            break
                        end
                        Wait(1)
                    end
                end)

                Citizen.Wait(5000)
                TriggerServerEvent('vaultheist:server:sync', 'money', { object = ObjToNet(sceneObject) })
            else
                ClearPedTasksImmediately(ped)
                DeleteObject(LaptopAnimation['sceneObjects'][1])
                DeleteObject(LaptopAnimation['sceneObjects'][2])
                DeleteObject(LaptopAnimation['sceneObjects'][3])
                TriggerServerEvent('vaultheist:server:sync', 'vaultIdle', { status = false })
            end
        end)
    end, { itemName = Config.requiredItems['hack'].itemName })
end

RegisterNetEvent('vaultheist:client:vaultDoor', function()
    Citizen.CreateThread(function()
        if NetworkDoesEntityExistWithNetworkId(heist.objectDoor) then
            local doorObject = NetToObj(heist.objectDoor)
            if DoesEntityExist(doorObject) then
                local playerPed = PlayerPedId()
                local pCoords = GetEntityCoords(playerPed)
                local dst = #(pCoords - GetEntityCoords(doorObject))
                if dst <= 300 then
                    local heading = GetEntityHeading(doorObject)
                    while true do
                        if math.abs(heading - GetEntityHeading(doorObject)) < 90.0 then
                            SetEntityHeading(doorObject, GetEntityHeading(doorObject) - 0.5)
                        else
                            break
                        end
                        Citizen.Wait(20)
                    end
                end
            end
        end
    end)
end)

collectMoney = function()
    madCore.TriggerCallback('vaultheist:cb:hasItem', function(retval)
        if not retval.status then
            return
        end

        if Config.requiredItems['bag'].shouldRemove then
            TriggerServerEvent('vaultheist:server:removeItem', Config.requiredItems['bag'].itemName)
        end

        moneyTaking = true
        local ped = PlayerPedId()
        local pedCo, pedRotation = GetEntityCoords(ped), vector3(0.0, 0.0, 0.0)
        local grabModel = 'ch_prop_ch_cash_trolly_01b'
        local animDict = 'anim@heists@ornate_bank@grab_cash'
        grabModel = 'hei_prop_heist_cash_pile'
        madCore.requestAnim(animDict)
        madCore.requestModel('hei_p_m_bag_var22_arm_s')

        bag = CreateObject(GetHashKey('hei_p_m_bag_var22_arm_s'), pedCo, true, true, false)

        local sceneCoords, sceneRot = GetEntityCoords(bag), GetEntityRotation(ped)
        sceneRot = sceneRot + vector3(0.0, 0.0, 180.0)

        for i = 1, #TrollyAnimation['animations'] do
            TrollyAnimation['scenes'][i] = NetworkCreateSynchronisedScene(sceneCoords.x, sceneCoords.y, sceneCoords.z - 0.6, sceneRot, 2, true, false, 1065353216, 0, 1.3)
            NetworkAddPedToSynchronisedScene(ped, TrollyAnimation['scenes'][i], animDict, TrollyAnimation['animations'][i][1], 1.5, -4.0, 1, 16, 1148846080, 0)
            NetworkAddEntityToSynchronisedScene(bag, TrollyAnimation['scenes'][i], animDict, TrollyAnimation['animations'][i][2], 4.0, -8.0, 1)
        end

        SetPedComponentVariation(PlayerPedId(), 5, 0, 0, 0)
        NetworkStartSynchronisedScene(TrollyAnimation['scenes'][1])
        Wait(1750)
        CashAppear(grabModel)
        NetworkStartSynchronisedScene(TrollyAnimation['scenes'][2])
        Wait(Config.moneyGrabTime)
        NetworkStartSynchronisedScene(TrollyAnimation['scenes'][3])
        Wait(2000)
        SetPedComponentVariation(PlayerPedId(), 5, Config.bagClothesID, 0, 0)
        DeleteObject(bag)
        ClearPedTasks(ped)
        moneyTaking = false
    end, { itemName = Config.requiredItems['bag'].itemName })
end

RegisterNetEvent('vaultheist:client:money', function(vaultObj)
    local vaultEntity = NetToObj(vaultObj)

    if not DoesEntityExist(vaultEntity) then
        return
    end

    if Config.framework.targetScript == 'qtarget' or Config.framework.targetScript == 'qb-target' then
        exports[Config.framework.targetScript]:AddTargetEntity(vaultEntity, {
            options = {
                {
                    icon = 'fa-solid fa-hand',
                    label = madCore.getPhrase('collect_money'),
                    canInteract = function()
                        if not DoesEntityExist(vaultEntity) then
                            return false
                        end

                        if not heist.taken then
                            return false
                        end

                        if moneyTaking then
                            return false
                        end

                        return true
                    end,
                    action = function()
                        collectMoney()
                    end,
                },
            },
            distance = 4.0,
        })
    elseif Config.framework.targetScript == 'ox_target' then
        exports[Config.framework.targetScript]:addLocalEntity(vaultEntity, {
            {
                icon = 'fa-solid fa-hand',
                label = madCore.getPhrase('collect_money'),
                canInteract = function()
                    if not DoesEntityExist(vaultEntity) then
                        return false
                    end

                    if not heist.taken then
                        return false
                    end

                    if moneyTaking then
                        return false
                    end

                    return true
                end,
                onSelect = function()
                    collectMoney()
                end,
                distance = 3.0,
            },
        })
    elseif Config.framework.targetScript == 'default' then
        Citizen.CreateThread(function()
            while not heist.taken do
                local playerPed = PlayerPedId()
                local pCoords = GetEntityCoords(playerPed)
                local vaultCoords = GetEntityCoords(vaultEntity)
                local dist = #(pCoords - vaultCoords)

                if heistReset then
                    break
                end

                if dist < 2 then
                    ShowHelpNotification(madCore.getPhrase('grab_money'))
                    if IsControlJustPressed(0, 38) and not IsPedInAnyVehicle(playerPed) then
                        collectMoney()
                        break
                    end
                end

                Citizen.Wait(1)
            end
        end)
    end
end)

function DeleteObjectSync(entity)
    TriggerServerEvent('vaultheist:server:objectSync', NetworkGetNetworkIdFromEntity(entity))
end

RegisterNetEvent('vaultheist:client:objectSync', function(e)
    local entity = NetworkGetEntityFromNetworkId(e)
    DeleteEntity(entity)
end)

CashAppear = function(grabModel)
    local ped = PlayerPedId()
    local pedCoords = GetEntityCoords(ped)

    local grabmodel = GetHashKey(grabModel)

    madCore.requestModel(grabmodel)
    local grabobj = CreateObject(grabmodel, pedCoords, true)

    FreezeEntityPosition(grabobj, true)
    SetEntityInvincible(grabobj, true)
    SetEntityNoCollisionEntity(grabobj, ped)
    SetEntityVisible(grabobj, false, false)
    AttachEntityToEntity(grabobj, ped, GetPedBoneIndex(ped, 60309), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, false, false, false, false, 0, true)
    local startedGrabbing = GetGameTimer()

    Citizen.CreateThread(function()
        TriggerServerEvent('vaultheist:server:reward')
        while GetGameTimer() - startedGrabbing < Config.moneyGrabTime do
            Citizen.Wait(1)
            DisableControlAction(0, 73, true)
            if HasAnimEventFired(ped, GetHashKey('CASH_APPEAR')) then
                if not IsEntityVisible(grabobj) then
                    SetEntityVisible(grabobj, true, false)
                end
            end
            if HasAnimEventFired(ped, GetHashKey('RELEASE_CASH_DESTROY')) then
                if IsEntityVisible(grabobj) then
                    SetEntityVisible(grabobj, false, false)
                end
            end
        end
        DeleteObject(grabobj)
    end)
end

RegisterNetEvent('vaultheist:client:failed', function()
    text(madCore.getPhrase('lester_11'), 5000)
end)
