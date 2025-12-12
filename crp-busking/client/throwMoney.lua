local tipping = false
local tippingEntity = 0
local hideTooltip = false

local isTippingStripper = false
local currentStripperId = nil
local tipInProgress = false

local stripperPoles = {
    vector3(-1393.8, -612.3, 31.25),
    vector3(-1390.8, -616.85, 31.25),
    vector3(-1387.85, -621.4, 31.0),
}

CreateThread(function()
    while true do
        local wait = 0
        local isOpen, text = lib.isTextUIOpen()
        if hideTooltip then
            tipping = false
            if (isOpen and text == "[E] Start Tipping") then
                lib.hideTextUI()
            end
            wait = 500
        else
            if not tipping then
                for id, mic in pairs(RegisteredMics) do
                    if (#mic.entities > 0) then
                        local entity = mic.entities[1]
                        if DoesEntityExist(entity) then
                            local pos = GetEntityCoords(entity)
                            local dist = #(GetEntityCoords(PlayerPedId()) - pos)
                            if dist <= 7.0 then
                                if IsControlJustPressed(0, 38) then
                                    tipping = id
                                    tippingEntity = entity
                                end
                                if (not isOpen or text ~= "[E] Start Tipping") then
                                    lib.showTextUI("[E] Start Tipping")
                                end
                            elseif (dist > 7.0 and isOpen and text == "[E] Start Tipping") then
                                lib.hideTextUI()
                            end
                        end
                    end
                end
            else
                local playerPed = PlayerPedId()
                local pos = GetEntityCoords(playerPed)
                local dist = #(pos - GetEntityCoords(tippingEntity))

                local isOpen, text = lib.isTextUIOpen()
                local blackMoneyNotify = exports.ox_inventory:Search('count', 'black_money') >= Config.WashAmount and "    \n   [G] - Wash $400 dirty money" or ""
                if (not isOpen or text ~= "[E] Stop leaning    \n   [SPACE] Throw $50" .. blackMoneyNotify) then
                    lib.showTextUI("[E] Stop Tipping    \n   [SPACE] Throw $50" .. blackMoneyNotify)
                end

                if dist > 7.0 or not DoesEntityExist(tippingEntity) then
                    tipping = false
                    tippingEntity = 0
                    lib.hideTextUI()
                else
                    if (IsControlJustPressed(0, 47) and blackMoneyNotify ~= "") then
                        TriggerServerEvent("crp-busking:Server:ThrowDirtyMoney", tipping)
                    end

                    if (IsControlJustPressed(0, 22)) then
                        TriggerServerEvent('crp-busking:Server:ThrowMoney', tipping)
                    end

                    if IsControlJustPressed(0, 38) then
                        tipping = false
                        lib.hideTextUI()
                    end
                end
            end
        end
        Wait(wait)
    end
end)

local function startTipStripperThread(poleIndex)
    local isOpen, text = lib.isTextUIOpen()
    if isOpen then lib.hideTextUI() end

    CreateThread(function()
        while isTippingStripper do
            local player = cache.ped
            local pCoords = GetEntityCoords(player)
            local poleCoords = stripperPoles[poleIndex]
            local dist = #(pCoords - poleCoords)

            if dist >= 5.0 then
                isTippingStripper = false
                currentStripperId = nil
                lib.hideTextUI()
                lib.notify({
                    description = 'You have moved too far away from the stripper pole.',
                    type = 'error'
                })
                return
            end

            local hasBlackMoney = exports.ox_inventory:Search('count', 'black_money') >= Config.WashAmount and '    \n   [G] - Wash $400 dirty money' or ''

            lib.showTextUI("[BACKSPACE] Stop Tipping    \n   [F] Throw $50" .. hasBlackMoney, {
                position = 'left-center',
                icon = 'money-bill-1-wave',
                iconAnimation = 'spinPulse',
            })

            if (IsControlJustPressed(0, 47) and hasBlackMoney ~= '') and not tipInProgress then
                tipInProgress = true
                TriggerServerEvent("crp-busking:Server:TipStripper", currentStripperId, true)
            end

            if (IsControlJustPressed(0, 23)) and not tipInProgress then
                tipInProgress = true
                TriggerServerEvent("crp-busking:Server:TipStripper", currentStripperId, false)
            end

            if IsControlJustPressed(0, 194) then
                ClearPedTasks(player)
                isTippingStripper = false
                currentStripperId = nil
                lib.hideTextUI()

                lib.notify({
                    description = 'You have stopped tipping the stripper.',
                    type = 'info'
                })
            end

            Wait(0)
        end
    end)
end

RegisterNetEvent("crp-busking:Client:ThrowMoney", function()
    RequestNamedPtfxAsset("core")
    local cash = CreateObject(GetHashKey("prop_cash_pile_01"), 0, 0, 0, true, true, true)
    AttachEntityToEntity(cash, GetPlayerPed(-1), GetPedBoneIndex(GetPlayerPed(-1), 18905), 0.12, 0.028, 0.001, 300.00, 180.0, 20.0, true, true, false, true, 1, true)
    local lib, anim = 'anim@mp_player_intcelebrationfemale@raining_cash', 'raining_cash'

    RequestAnimDict(lib)
    while (not HasAnimDictLoaded(lib)) do
        Wait(200)
    end

    TaskPlayAnim(PlayerPedId(), lib, anim, 8.0 , -1 , -1 , 0 , 0 , false , false , false);
    Citizen.Wait(1000)
    UseParticleFxAssetNextCall("core")
    local fx = StartParticleFxNonLoopedOnEntity("ent_brk_banknotes", PlayerPedId(), 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, false, false, false)
    Citizen.Wait(4000)
    DeleteEntity(cash)
    Citizen.Wait(1000)
    RemoveAnimDict(lib)

    Citizen.Wait(1000)
    tipInProgress = false
end)

RegisterNetEvent("crp-busking:Client:HideTooltip", function ()
    hideTooltip = true
end)

RegisterNetEvent("crp-busking:Client:ShowTooltip", function ()
    hideTooltip = false
end)

AddEventHandler('crp-busking:client:tipStripper', function()
    local player = cache.ped
    local pCoords = GetEntityCoords(player)

    for k, v in pairs(stripperPoles) do
        local dist = #(pCoords - v)
        if dist < 5.0 then
            local nearbyPlayers = lib.getNearbyPlayers(v, 5.0, false)

            if #nearbyPlayers == 0 then
                lib.notify({
                    description = 'There are no strippers nearby to tip.',
                    type = 'error'
                })
                return
            end

            local nearbyServerIds = {}
            for i = 1, #nearbyPlayers do
                local clientId = nearbyPlayers[i].id
                local serverId = GetPlayerServerId(clientId)
                if serverId ~= 0 then
                    nearbyServerIds[#nearbyServerIds + 1] = serverId
                end
            end

            local stripperPlayerId = lib.callback.await('crp-busking:server:getStripperPlayerId', false, nearbyServerIds)

            if stripperPlayerId then
                currentStripperId = stripperPlayerId
                isTippingStripper = true
                startTipStripperThread(k)
            else
                lib.notify({
                    description = 'There are no strippers available to tip right now.',
                    type = 'error'
                })
            end

            return
        end

        lib.notify({
            description = 'You are not near a stripper pole.',
            type = 'error'
        })
    end
end)