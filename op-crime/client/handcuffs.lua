local dragStatus = {}
isHandcuffed = false
dragStatus.isDragged = false
local isDragging = false
handcuffProp = nil
haveBagOnHead = false
bagObj = nil

function GetVehicles() 
    return GetGamePool("CVehicle")
end

function GetClosestEntity(entities, isPlayerEntities, coords, modelFilter)
    local closestEntity, closestEntityDistance, filteredEntities = -1, -1, nil

    if coords then
        coords = vector3(coords.x, coords.y, coords.z)
    else
        local playerPed = PlayerPedId()
        coords = GetEntityCoords(playerPed)
    end

    if modelFilter then
        filteredEntities = {}

        for currentEntityIndex = 1, #entities do
            if modelFilter[GetEntityModel(entities[currentEntityIndex])] then
                filteredEntities[#filteredEntities + 1] = entities[currentEntityIndex]
            end
        end
    end

    for k, entity in pairs(filteredEntities or entities) do
        local distance = #(coords - GetEntityCoords(entity))

        if closestEntityDistance == -1 or distance < closestEntityDistance then
            closestEntity, closestEntityDistance = isPlayerEntities and k or entity, distance
        end
    end

    return closestEntity, closestEntityDistance
end

function GetPeds(onlyOtherPeds)
    local pool = GetGamePool("CPed")

    if onlyOtherPeds then
        local myPed = PlayerPedId()
        for i = 1, #pool do
            if pool[i] == myPed then
                table.remove(pool, i)
                break
            end
        end
    end

    return pool
end

function GetClosestPed(coords, modelFilter)
    return GetClosestEntity(GetPeds(true), false, coords, modelFilter)
end

function GetClosestVehicle(coords, modelFilter)
    return GetClosestEntity(GetVehicles(), false, coords, modelFilter)
end

function setupTargetMenu()
    if not Config.Rope.Enable then return end
    if not Config.Rope.Target.Enable then return end
    local tar1 = addTargetPlayer("rope_menu_tieplayer", "fa-solid fa-hands-bound", TranslateIt('rope_menu_tieplayer'), function()
        tiePlayer()
    end)
    local tar2 = addTargetPlayer("rope_menu_search", "fa-solid fa-magnifying-glass", TranslateIt('rope_menu_search'), function()
        searchPlayer()
    end)
    local tar3 = addTargetPlayer("rope_menu_drag", "fa-solid fa-hand-fist", TranslateIt('rope_menu_drag'), function()
        dragPlayer()
    end)
    local tar4 = addTargetPlayer("rope_menu_putinvehicle", "fa-solid fa-car", TranslateIt('rope_menu_putinvehicle'), function()
        placeInVehicle()
    end)
    local tar5 = addTargetPlayer("rope_menu_outvehicle", "fa-solid fa-car", TranslateIt('rope_menu_outvehicle'), function()
        outVehicle()
    end)
    local tar6 = addTargetPlayer("rope_menu_putbag", "fa-solid fa-sack-xmark", TranslateIt('rope_menu_putbag'), function()
        putBag()
    end)
    local tar7 = addTargetVehicle("rope_menu_putinvehicle", "fa-solid fa-car", TranslateIt('rope_menu_putinvehicle'), function()
        placeInVehicle()
    end)
    local tar8 = addTargetVehicle("rope_menu_outvehicle", "fa-solid fa-car", TranslateIt('rope_menu_outvehicle'), function()
        outVehicle()
    end)
end

function removeTargetMenus()
    if not Config.Rope.Enable then return end
    if not Config.Rope.Target.Enable then return end
    removeTargetPlayer(tar1)
    removeTargetPlayer(tar2)
    removeTargetPlayer(tar3)
    removeTargetPlayer(tar4)
    removeTargetPlayer(tar5)
    removeTargetPlayer(tar6)
    removeTargetVehicle(tar7)
    removeTargetVehicle(tar8)
end

RegisterNetEvent('op-crime:openHandcuffsMenu', function()
    if not Config.Rope.Enable then return end
    if not Config.Rope.Item.Enable then return end
    OpenHandcuffsMenu()
end)

Citizen.CreateThread(function()
    if not Config.Rope.Keybind.Enable then return end
    RegisterKeyMapping('rope', "Rope", 'keyboard', Config.Rope.Keybind.Bind)
    RegisterCommand('rope', function() OpenHandcuffsMenu() end)
end)

function OpenHandcuffsMenu()
    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then
            local options = {
                {
                    title = TranslateIt('rope_menu_tieplayer'),
                    description = TranslateIt('rope_menu_tieplayer_desc'),
                    onSelect = function()
                        tiePlayer()
                    end
                },
                {
                    title = TranslateIt('rope_menu_search'),
                    description = TranslateIt('rope_menu_search_desc'),
                    onSelect = function()
                        searchPlayer()
                    end
                },
                {
                    title = TranslateIt('rope_menu_drag'),
                    description = TranslateIt('rope_menu_drag_desc'),
                    onSelect = function()
                        dragPlayer()
                    end
                },
                {
                    title = TranslateIt('rope_menu_putinvehicle'),
                    description = TranslateIt('rope_menu_putinvehicle_desc'),
                    onSelect = function()
                        placeInVehicle()
                    end
                },
                {
                    title = TranslateIt('rope_menu_outvehicle'),
                    description = TranslateIt('rope_menu_outvehicle_desc'),
                    onSelect = function()
                        outVehicle()
                    end
                },
                {
                    title = TranslateIt('rope_menu_putbag'),
                    description = TranslateIt('rope_menu_putbag_desc'),
                    onSelect = function()
                        putBag()
                    end
                },
            }

            lib.registerContext({
                id = 'tie_menu',
                title = TranslateIt('tie_menu_header'),
                options = options
            })

            lib.showContext('tie_menu')
        end
    end
end

AddEventHandler('onResourceStop', function(resourceName)
  if (GetCurrentResourceName() ~= resourceName) then
    return
  end
  if handcuffProp then
    DeleteObject(handcuffProp)
  end
  if bagObj then
    DeleteObject(bagObj)
  end
end)

RegisterNetEvent('op-crime:toggleBag', function()
    if not haveBagOnHead then
        haveBagOnHead = true
        SendReactMessage('setBagVisible', true)
        local playerPed = PlayerPedId()
        local x, y, z = table.unpack(GetEntityCoords(playerPed))
        bagObj = CreateObject(GetHashKey("prop_money_bag_01"), x, y, z + 0.2, true, true, true)

        AttachEntityToEntity(bagObj, playerPed, GetPedBoneIndex(playerPed, 12844), 
        0.2, 0.02, 0.0, 180.0, 90.0, 60.0,
        true, true, false, true, 1, true)
    else
        haveBagOnHead = false
        SendReactMessage('setBagVisible', false)
        DeleteObject(bagObj)
    end
end)

RegisterNetEvent('op-crime:handcuff')
AddEventHandler('op-crime:handcuff', function()
	local playerPed = PlayerPedId()
	if not isHandcuffed then
        ToggleHands()
		RequestAnimDict('mp_arresting')
		while not HasAnimDictLoaded('mp_arresting') do
			Wait(100)
		end
        TaskPlayAnim(playerPed, 'mp_arresting', 'arrested_spin_r_0', 1.0, 1.0, 2500, 1, 0, 0, 0, 0)
        Wait(2800)
		TaskPlayAnim(playerPed, 'mp_arresting', 'idle', 8.0, -8, -1, 49, 0, 0, 0, 0)
		RemoveAnimDict('mp_arresting')

        if not IsModelValid("bzzz_prop_gag_b") then
            debugPrint(tostring("bzzz_prop_gag_b") .. " is not a valid model!")
        end

        local x, y, z = table.unpack(GetEntityCoords(playerPed))
        handcuffProp = CreateObject(GetHashKey("bzzz_prop_gag_b"), x, y, z + 0.2, true, true, true)

        AttachEntityToEntity(handcuffProp, playerPed, GetPedBoneIndex(playerPed, 60309), 
        -0.044, 0.085, 0.035, 190.0, 108.0, 120.0,
        true, true, false, true, 1, true)

		SetEnableHandcuffs(playerPed, true)
		DisablePlayerFiring(playerPed, true)
		SetCurrentPedWeapon(playerPed, `WEAPON_UNARMED`, true) 
		SetPedCanPlayGestureAnims(playerPed, false)
		DisplayRadar(false)
        isHandcuffed = not isHandcuffed
	else
        RequestAnimDict('mp_arresting')
		while not HasAnimDictLoaded('mp_arresting') do
			Wait(100)
		end

        TaskPlayAnim(playerPed, 'mp_arresting', 'b_uncuff', 1.0, 1.0, 3000, 1, 0, 0, 0, 0)
        Wait(3100)
		RemoveAnimDict('mp_arresting')
        DeleteObject(handcuffProp)
        handcuffProp = nil

		ClearPedTasks(playerPed)
		SetEnableHandcuffs(playerPed, false)
		DisablePlayerFiring(playerPed, false)
		SetPedCanPlayGestureAnims(playerPed, true)
		DisplayRadar(true)
        isHandcuffed = not isHandcuffed
	end
end)

RegisterNetEvent('op-crime:drag')
AddEventHandler('op-crime:drag', function(copId)
    local playerPed = PlayerPedId()
	if isHandcuffed or LocalPlayer.state.dead or isPedDead(playerPed) then
        if dragStatus.isDragged then 
            ClearPedTasks(playerPed)
            ClearPedSecondaryTask(playerPed)
            DisablePlayerFiring(playerPed, false)
            SetPedCanPlayGestureAnims(playerPed, true)
            DetachEntity(playerPed, true, false)
            local x, y, z = table.unpack(GetEntityCoords(playerPed))
            handcuffProp = CreateObject(GetHashKey("bzzz_prop_gag_b"), x, y, z + 0.2, true, true, true)

            AttachEntityToEntity(handcuffProp, playerPed, GetPedBoneIndex(playerPed, 60309), 
            -0.044, 0.085, 0.035, 190.0, 108.0, 120.0,
            true, true, false, true, 1, true)
        else 
            ClearPedTasks(playerPed)
            ClearPedSecondaryTask(playerPed)
            DisablePlayerFiring(playerPed, false)
            SetPedCanPlayGestureAnims(playerPed, true)
            DeleteObject(handcuffProp)

            RequestAnimDict('nm')
            while not HasAnimDictLoaded('nm') do
                Wait(100)
            end
            TaskPlayAnim(playerPed, 'nm', 'firemans_carry', 1.0, 1.0, -1, 1, 0, 0, 0, 0)
            local targetPed = GetPlayerPed(GetPlayerFromServerId(copId))

            if DoesEntityExist(targetPed) then
                AttachEntityToEntity(
                    playerPed,
                    targetPed,
                    GetPedBoneIndex(targetPed, 40269),
                    -0.14,
                    0.15,
                    0.14,
                    0.0,
                    -59.0,
                    -4.5,
                    false,
                    false,
                    false,
                    true,
                    1,
                    true
                )
            end
        end

		dragStatus.isDragged = not dragStatus.isDragged
		dragStatus.CopId = copId
	end
end)

RegisterNetEvent('op-crime:putInVehicle')
AddEventHandler('op-crime:putInVehicle', function()
	if isHandcuffed then
		local playerPed = PlayerPedId()
		local vehicle, distance = GetClosestVehicle()

		if vehicle and distance < 5 then
			local maxSeats, freeSeat = GetVehicleMaxNumberOfPassengers(vehicle)

			for i=maxSeats - 1, 0, -1 do
				if IsVehicleSeatFree(vehicle, i) then
					freeSeat = i
					break
				end
			end

			if freeSeat then
				TaskWarpPedIntoVehicle(playerPed, vehicle, freeSeat)
				dragStatus.isDragged = false
                ClearPedTasks(playerPed)
                ClearPedSecondaryTask(playerPed)
                DisablePlayerFiring(playerPed, false)
                SetPedCanPlayGestureAnims(playerPed, true)
                DetachEntity(playerPed, true, false)
			end
		end
	end
end)

RegisterNetEvent('op-crime:OutVehicle')
AddEventHandler('op-crime:OutVehicle', function()
	if isHandcuffed then
		local GetVehiclePedIsIn = GetVehiclePedIsIn
		local IsPedSittingInAnyVehicle = IsPedSittingInAnyVehicle
		local TaskLeaveVehicle = TaskLeaveVehicle
        local playerPed = PlayerPedId()
		if IsPedSittingInAnyVehicle(playerPed) then
			local vehicle = GetVehiclePedIsIn(playerPed, false)
			TaskLeaveVehicle(playerPed, vehicle, 64)

            local x, y, z = table.unpack(GetEntityCoords(playerPed))
            handcuffProp = CreateObject(GetHashKey("bzzz_prop_gag_b"), x, y, z + 0.2, true, true, true)

            AttachEntityToEntity(handcuffProp, playerPed, GetPedBoneIndex(playerPed, 60309), 
            -0.044, 0.085, 0.035, 190.0, 108.0, 120.0,
            true, true, false, true, 1, true)
		end
	end
end)

CreateThread(function()
    local DisableControlAction = DisableControlAction
    local IsEntityPlayingAnim = IsEntityPlayingAnim
    while true do
        local Sleep = 1000

        if isHandcuffed then
            Sleep = 0
            DisableControlAction(0, 24, true) -- Attack
			DisableControlAction(0, 257, true) -- Attack 2
			DisableControlAction(0, 25, true) -- Aim
			DisableControlAction(0, 263, true) -- Melee Attack 1

			DisableControlAction(0, 45, true) -- Reload
			DisableControlAction(0, 22, true) -- Jump
			DisableControlAction(0, 44, true) -- Cover
			DisableControlAction(0, 37, true) -- Select Weapon
			DisableControlAction(0, 23, true) -- Also 'enter'?

			DisableControlAction(0, 288,  true) -- Disable phone
			DisableControlAction(0, 289, true) -- Inventory
			DisableControlAction(0, 170, true) -- Animations
			DisableControlAction(0, 167, true) -- Job

			DisableControlAction(0, 73, true) -- Disable clearing animation
			--DisableControlAction(2, 199, true) -- Disable pause screen

            if IsPedInAnyVehicle(PlayerPedId()) then
                DisableControlAction(0, 59, true) -- Disable steering in vehicle
                DisableControlAction(0, 71, true) -- Disable driving forward in vehicle
                DisableControlAction(0, 72, true) -- Disable reversing in vehicle
            end
            
			DisableControlAction(2, 36, true) -- Disable going stealth

			DisableControlAction(0, 47, true)  -- Disable weapon
			DisableControlAction(0, 264, true) -- Disable melee
			DisableControlAction(0, 257, true) -- Disable melee
			DisableControlAction(0, 140, true) -- Disable melee
			DisableControlAction(0, 141, true) -- Disable melee
			DisableControlAction(0, 142, true) -- Disable melee
			DisableControlAction(0, 143, true) -- Disable melee
			DisableControlAction(0, 75, true)  -- Disable exit vehicle
			DisableControlAction(27, 75, true) -- Disable exit vehicle

			DisableControlAction(0, 21, true) -- Sprint

            local ped = PlayerPedId()

            if not dragStatus.isDragged then
                if IsEntityPlayingAnim(ped, 'mp_arresting', 'idle', 3) ~= 1 then
                    RequestAnimDict('mp_arresting')
                    while not HasAnimDictLoaded('mp_arresting') do
                        Wait(100)
                    end
                    TaskPlayAnim(PlayerPedId(), 'mp_arresting', 'idle', 8.0, -8, -1, 49, 0, 0, 0, 0)
                    RemoveAnimDict('mp_arresting')
                end
            end
        end

        Wait(Sleep)
    end
end)

RegisterNetEvent('op-crime:tiePlayer', function()
    tiePlayer()
end)

RegisterNetEvent('op-crime:searchPlayer', function()
    searchPlayer()
end)

RegisterNetEvent('op-crime:dragPlayer', function()
    dragPlayer()
end)

RegisterNetEvent('op-crime:placeInVehicle', function()
    placeInVehicle()
end)

RegisterNetEvent('op-crime:outVehicle', function()
    outVehicle()
end)

RegisterNetEvent('op-crime:putBag', function()
    putBag()
end)

function tiePlayer()
    local player = nil
    local closestPed, closestDistance = GetClosestPed()
    local player = nil
    if closestPed ~= -1 and closestDistance <= 2.0 then
        if IsPedAPlayer(closestPed) then
            player = NetworkGetPlayerIndexFromPed(closestPed)
        end
        if player then
            Fr.TriggerServerCallback('op-crime:checkDeathStatus', function(res)
                if res or hasHandsUp() or IsEntityPlayingAnim(closestPed, handsupDictonary, handsupAnimation, 3) or IsPedCuffed(closestPed) or isPedDead(closestPed, true) or Player(GetPlayerServerId(player)).state.dead or IsPedBeingStunned(closestPed) then
                    local playerPed = PlayerPedId()
                    local target = closestPed
                    if not DoesEntityExist(target) then return end

                    local targetHeading = GetEntityHeading(target)
                    local back = GetOffsetFromEntityInWorldCoords(target, 0.0, -0.8, 0.0)

                    if not isPedDead(closestPed) or not res then 
                        ClearPedTasksImmediately(playerPed)
                        SetEntityCoordsNoOffset(playerPed, back.x, back.y, back.z, false, false, false)
                        SetEntityHeading(playerPed, targetHeading)
                    end

                    RequestAnimDict("mp_arresting")
                    while not HasAnimDictLoaded("mp_arresting") do Wait(0) end
                    TaskPlayAnim(playerPed, "mp_arresting", "a_uncuff", 1.0, 1.0, 1800, 1, 0.0, false, false, false)

                    TriggerServerEvent("op-crime:handcuff", GetPlayerServerId(player))
                else
                    sendNotify(TranslateIt('nohandsup'), 'error', 5)
                end
            end, GetPlayerServerId(player))
        end
    end
end

function searchPlayer()
    local player = nil
    local closestPed, closestDistance = GetClosestPed()
    local player = nil
    if closestPed ~= -1 and closestDistance <= 2.0 then
        if IsPedAPlayer(closestPed) then
            player = NetworkGetPlayerIndexFromPed(closestPed)
        end
        if player then
            local playerId = GetPlayerServerId(player)
            Fr.TriggerServerCallback('op-crime:checkDeathStatus', function(res)
                if not IsPedCuffed(closestPed) and not isPedDead(closestPed) and not res then return end

                local playerped = PlayerPedId()
                if isPedDead(closestPed) or res then 
                    RequestAnimSet("move_ped_crouched")
                    while not HasAnimSetLoaded("move_ped_crouched") do Wait(0) end
                    SetPedMovementClipset(playerped, "move_ped_crouched", 0.25)
                end

                local dict, clip = "anim@gangops@facility@servers@bodysearch@", "player_search"
                useProgressBar(TranslateIt('searching_player'), 6000, {
                    dict = dict,
                    clip = clip
                }, true, function()
                    ResetPedMovementClipset(playerped, 0.25)
                    Fr.TriggerServerCallback('op-crime:searchPlayer', function(res)
                        if res then
                            if type(res) == "table" then
                                local opt = {}
                                for k, v in pairs(res) do 
                                    local itemLabel = v.label or v.name
                                    local itemCount = v.count or v.amount
                                    local itemOption = {
                                        title = itemCount .. "x " .. itemLabel,
                                        onSelect = function()
                                            local input = lib.inputDialog('Confiscate Amount', {
                                                {type = 'slider', label = 'Confiscate Amount', min = 1, max = itemCount},
                                            })
                                            
                                            TriggerServerEvent('op-crime:confiscatePlayerItem', playerId, input[1], v.name)
                                        end
                                    }
                                    table.insert(opt, itemOption)
                                end

                                lib.registerContext({
                                    id = 'tie_menu_search',
                                    title = TranslateIt('tie_menu_header'),
                                    options = opt
                                })

                                lib.showContext('tie_menu_search')
                            else
                                searchPlayerClientSide(playerId)
                            end
                        end
                    end, playerId)
                end, function()
                    ResetPedMovementClipset(playerped, 0.25)
                end, false)
            end, playerId)
        end
    end
end

function dragPlayer()
    local player = nil
    local closestPed, closestDistance = GetClosestPed()
    local player = nil
    if closestPed ~= -1 and closestDistance <= 2.0 then
        if IsPedAPlayer(closestPed) then
            player = NetworkGetPlayerIndexFromPed(closestPed)
        end
        if player  then
            if not isDragging then
                if not IsPedCuffed(closestPed) and not isPedDead(closestPed) then return end
                isDragging = true
                RequestAnimDict('missfinale_c2mcs_1')
                while not HasAnimDictLoaded('missfinale_c2mcs_1') do
                    Wait(100)
                end
                TaskPlayAnim(PlayerPedId(), 'missfinale_c2mcs_1', 'fin_c2_mcs_1_camman', 8.0, -8, -1, 49, 0, 0, 0, 0)
            
                Citizen.CreateThread(function()
                    while isDragging do
                        Wait(0)
                        if IsControlJustReleased(0, 73) then
                            dragPlayer()
                        end
                    end
                end)
            else 
                ClearPedTasks(PlayerPedId())
                ClearPedSecondaryTask(PlayerPedId())
                DisablePlayerFiring(PlayerPedId(), false)
                SetPedCanPlayGestureAnims(PlayerPedId(), true)
                isDragging = false
            end
            TriggerServerEvent('op-crime:drag', GetPlayerServerId(player))
        end
    end
end

function placeInVehicle()
    local player = nil
    local closestPed, closestDistance = GetClosestPed()
    if closestPed ~= -1 and closestDistance <= 2.0 then
        local player = nil
        if IsPedAPlayer(closestPed) then
            player = NetworkGetPlayerIndexFromPed(closestPed)
        end
        if player then
            TriggerServerEvent('op-crime:putInVehicle', GetPlayerServerId(player))
            if isDragging then
                ClearPedTasks(PlayerPedId())
                ClearPedSecondaryTask(PlayerPedId())
                DisablePlayerFiring(PlayerPedId(), false)
                SetPedCanPlayGestureAnims(PlayerPedId(), true)
                isDragging = false
            end
        end
    end
end

function outVehicle()
    local player = nil
    local closestPed, closestDistance = GetClosestPed()
    if closestPed ~= -1 and closestDistance <= 2.0 then
        if IsPedAPlayer(closestPed) then
            player = NetworkGetPlayerIndexFromPed(closestPed)
        end
        if player then
            TriggerServerEvent('op-crime:OutVehicle', GetPlayerServerId(player))
        end
    end
end

function putBag()
    local player = nil
    local closestPed, closestDistance = GetClosestPed()
    if closestPed ~= -1 and closestDistance <= 2.0 then
        if IsPedAPlayer(closestPed) then
            player = NetworkGetPlayerIndexFromPed(closestPed)
        end
        if player then
            if IsPedCuffed(closestPed) then
                dict, clip = "anim@amb@clubhouse@tutorial@bkr_tut_ig3@", "machinic_loop_mechandplayer"
                useProgressBar(TranslateIt('placing_bag'), 5000, {
                    dict = dict,
                    clip = clip
                }, true, function()
                    TriggerServerEvent("op-crime:putBag", GetPlayerServerId(player))
                end, function()
                end, false)
            end
        end
    end
end