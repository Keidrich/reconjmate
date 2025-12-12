local PlayerJob = nil

AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    PlayerJob = QBX.PlayerData.job.name
end)

RegisterNetEvent('QBCore:Client:OnJobUpdate', function(job)
    PlayerJob = job.name
end)

-------------
-- TARGETS
-------------

for k, v in pairs(Config.Register1) do
    exports.qtarget:AddBoxZone("Register1"..k, vector3(v.RCoords.x, v.RCoords.y, v.RCoords.z), v.RSize.x, v.RSize.y, {
        name = "Register1"..k,
        heading = v.RHeading,
        debugPoly = false,
        minZ = v.RminZ,
        maxZ = v.RmaxZ,
    }, {
        options = {
            {
                action = function()
                    local itemCount = lib.callback.await('crp-shoprobbery:server:getItemCount', false, 'register')
                    if itemCount > 0 then
                        cashregistergame(k)
                    else
                        lib.notify({ description = 'You are missing something', type = 'error' })
                    end
                end,
                icon = 'fa-solid fa-lock',
                label = 'Break open register',
                canInteract = function()
                    local register1State = Config.Register1[k]
                    if register1State.isOpened or register1State.isBusy then
                        return false
                    end
                    if PlayerJob == 'police' or PlayerJob == 'ambulance' then
                        return false
                    end
                    return true
                end,
            },
        },
        job = {"all"},
        distance = 1.5,
    })
end

for k, v in pairs(Config.Register2) do
    exports.qtarget:AddBoxZone("Register2"..k, vector3(v.RCoords.x, v.RCoords.y, v.RCoords.z), v.RSize.x, v.RSize.y, {
        name = "Register2"..k,
        heading = v.RHeading,
        debugPoly = false,
        minZ = v.RminZ,
        maxZ = v.RmaxZ,
    }, {
        options = {
            {
                action = function()
                    local itemCount = lib.callback.await('crp-shoprobbery:server:getItemCount', false, 'register')
                    if itemCount > 0 then
                        cashregister2game(k)
                    else
                        lib.notify({ description = 'You are missing something', type = 'error' })
                    end
                end,
                icon = 'fa-solid fa-lock',
                label = 'Break open register',
                canInteract = function()
                    local register2State = Config.Register2[k]
                    if register2State.isOpened or register2State.isBusy then
                        return false
                    end
                    if PlayerJob == 'police' or PlayerJob == 'ambulance' then
                        return false
                    end
                    return true
                end,
            },
        },
        job = {"all"},
        distance = 1.5,
    })
end

for k, v in pairs(Config.Computer) do
    exports.qtarget:AddBoxZone("Computer"..k, vector3(v.CCoords.x, v.CCoords.y, v.CCoords.z), v.CSize.x, v.CSize.y, {
        name = "Computer"..k,
        heading = v.CHeading,
        debugPoly = false,
        minZ = v.CminZ,
        maxZ = v.CmaxZ,
    }, {
        options = {
            {
                action = function()
                    local itemCount = lib.callback.await('crp-shoprobbery:server:getItemCount', false, 'computer')
                    if itemCount > 0 then
                        pchack(k)
                    else
                        lib.notify({ description = 'You are missing something', type = 'error' })
                    end
                end,
                icon = "fa-solid fa-computer",
                label = 'Hack computer',
                canInteract = function()
                    local PCState = Config.Computer[k]
                    if PCState.isOpened or PCState.isBusy then
                        return false
                    end
                    if PlayerJob == 'police' or PlayerJob == 'ambulance' then
                        return false
                    end
                    return true
                end,
            },
        },
        job = {"all"},
        distance = 1.5,
    })
end

for k, v in pairs(Config.Safe) do
    exports.qtarget:AddBoxZone("Safe"..k, vector3(v.SCoords.x, v.SCoords.y, v.SCoords.z), v.SSize.x, v.SSize.y, {
        name = "Safe"..k,
        heading = v.SHeading,
        debugPoly = false,
        minZ = v.SminZ,
        maxZ = v.SmaxZ,
    }, {
        options = {
            {
                action = function()
                    EnterCode(k)
                end,
                icon = 'fa-solid fa-lock',
                label = 'Enter safe code',
                canInteract = function()
                    local SafeState = Config.Safe[k]
                    if SafeState.isOpened or SafeState.isBusy then
                        return false
                    end
                    if PlayerJob == 'police' or PlayerJob == 'ambulance' then
                        return false
                    end
                    return true
                end,
            },
        },
        job = {"all"},
        distance = 1.5,
    })
end

for k, v in pairs(Config.Doors) do
    exports.qtarget:AddBoxZone("Door"..k, vector3(v.DCoords.x, v.DCoords.y, v.DCoords.z), v.DSize.x, v.DSize.y, {
        name = "Door"..k,
        heading = v.DHeading,
        debugPoly = false,
        minZ = v.DminZ,
        maxZ = v.DmaxZ,
    }, {
        options = {
            {
                action = function()
                    local itemCount = lib.callback.await('crp-shoprobbery:server:getItemCount', false, 'door')
                    if itemCount > 0 then
                        OpenStoreDoor(k)
                    else
                        lib.notify({ description = 'You are missing something', type = 'error' })
                    end
                end,
                icon = 'fa-solid fa-lock',
                label = "Unlock store door",
                canInteract = function()
                    local DoorState = Config.Doors[k]
                    if DoorState.isOpened or DoorState.isBusy then
                        return false
                    end
                    if PlayerJob == 'police' or PlayerJob == 'ambulance' then
                        return false
                    end
                    return true
                end,
            },
        },
        job = {"all"},
        distance = 2.0,
    })
end

--- Shop robbery Alerts ------------

function Policenotifyregister()
    local playerCoords = GetEntityCoords(cache.ped)
    local area = GetLabelText(GetNameOfZone(playerCoords.x, playerCoords.y, playerCoords.z))
    
    local dispatchData = {
        title = "Store Robbery In Progress",
        code = "10-90a",
        description = "An individual was spotted attempting to rob a store.",
        location = area,
        sound = "dispatch", 
        x = playerCoords.x,
        y = playerCoords.y,
        z = playerCoords.z,
        type = "Alert", -- or "Call"
        blip = {
            radius = 25.0,
            sprite = 161,
            color = 1,
            scale = 1.2,
            length = 3 -- in minutes
        },
        jobs = {
            police = true,
        }
    }

    TriggerServerEvent('kartik-mdt:server:sendDispatchNotification', dispatchData)
end

function GetCurrentStreetName()
    local pedCoords = GetEntityCoords(PlayerPedId())
    local currentStreetHash, intersectStreetHash = GetStreetNameAtCoord(pedCoords["x"], pedCoords["y"], pedCoords["z"], currentStreetHash, intersectStreetHash)
    local currentStreetName = GetStreetNameFromHashKey(currentStreetHash)
    return currentStreetName
end

function pchack(k)
    local ped = cache.ped
    local playerCoords = GetEntityCoords(ped)
    local currentStreetName = GetStreetNameFromHashKey(GetStreetNameAtCoord(playerCoords.x, playerCoords.y, playerCoords.z))
    local register1State = Config.Register1[k]

    if not register1State.isOpened then
        Notifi({ title = Config.title, text = Text('touse'), icon = 'fa-solid fa-lock', color = '#ff0000' })
        return
    end

    TriggerServerEvent('crp-shoprobbery:server:setComputerState', 'isBusy', true, k)

    local pdCount = lib.callback.await('crp-shoprobbery:server:checkPoliceCount', false)
    if pdCount then
        local searching = math.random(11, 15)
        local time = math.random(35, 45)
        local success = exports['minigames']:Thermite(searching, 7, 7, time)
        
        if success then
            if lib.progressBar({
                duration = Config.searchingcodePC,
                label = 'Searching for safe code...',
                useWhileDead = false,
                canCancel = true,
                disable = {
                    car = true,
                    move = true,
                    combat = true,
                },
                anim = {
                    dict = 'anim@heists@ornate_bank@hack_heels',
                    clip = 'hack_loop',
                },
            }) then
                TriggerServerEvent('crp-shoprobbery:server:setComputerState', 'isOpened', true, k)
                TriggerServerEvent('crp-shoprobbery:server:setComputerState', 'isBusy', false, k)
                TriggerServerEvent('crp-shoprobbery:server:givecode')
                TriggerServerEvent('crp-shoprobbery:server:degradeItem')
                TriggerServerEvent('crp-shoprobbery:server:startSafeRobbery', k)
                TriggerServerEvent("crp-shoprobbery:server:synced", "pchacked", k)
            else
                -- progresbar canceled
                TriggerServerEvent('crp-shoprobbery:server:setComputerState', 'isBusy', false, k)
                lib.notify({ description = 'You cancelled the hack.', type = 'error' })
            end
        else
            -- minigame failed
            TriggerServerEvent('crp-shoprobbery:server:setComputerState', 'isBusy', false, k)
            TriggerServerEvent('crp-shoprobbery:server:degradeItem')
            lib.notify({ description = 'You failed to hack the computer.', type = 'error' })
        end
    else
        -- Not enough police
        TriggerServerEvent('crp-shoprobbery:server:setComputerState', 'isBusy', false, k)
    end
end


function cashregistergame(k)
    local pdCount = lib.callback.await('crp-shoprobbery:server:checkPoliceCount', false)
    if pdCount then

        local time = lib.callback.await('crp-shoprobbery:server:checkTime', false)

        if time then
            local player = cache.ped
            lib.playAnim(player, "mini@repair" , "fixing_a_player" ,8.0, -8.0, -1, 1, 0, false, false, false)
            TriggerServerEvent('crp-shoprobbery:server:SetRegister1State', 'isBusy', true, k)
            
            local success = exports['minigames']:Lockpick("Lockpick", locks, 30)

            if success then
                TriggerEvent("crp-shoprobbery:client:CashRegister1Action", k)

                if math.random(100) <= Config.removelockpickChance then
                    TriggerServerEvent("crp-shoprobbery:removeItem", "register")
                end

                TriggerServerEvent("crp-shoprobbery:server:storerefresh")
                TriggerServerEvent('crp-shoprobbery:server:SetRegister1State', 'isOpened', true, k)
                TriggerServerEvent('crp-shoprobbery:server:SetRegister1State', 'isBusy', false, k)
            else
                ClearPedTasks(cache.ped)
                FreezeEntityPosition(cache.ped, false)
                TriggerServerEvent('crp-shoprobbery:server:failedrobberyregister')
                TriggerServerEvent("crp-shoprobbery:removeItem", "register")
                TriggerServerEvent('crp-shoprobbery:server:SetRegister1State', 'isBusy', false, k)
            end
        else
            ClearPedTasks(cache.ped)
            TriggerServerEvent('crp-shoprobbery:server:SetRegister1State', 'isBusy', false, k)
        end
    else
        ClearPedTasks(cache.ped)
        TriggerServerEvent('crp-shoprobbery:server:SetRegister1State', 'isBusy', false, k)
        TriggerServerEvent('crp-shoprobbery:server:failedrobberyregister')
    end
end

function cashregister2game(k)
    local register1State = Config.Register1[k]

    if not register1State.isOpened then
        Notifi({ title = Config.title, text = Text('openfirst'), icon = 'fa-solid fa-lock', color = '#ff0000' })
        return
    end

    local pdCount = lib.callback.await('crp-shoprobbery:server:checkPoliceCount', false)
    if pdCount then
        local ped = cache.ped

        lib.playAnim(ped, "mini@repair" , "fixing_a_player", 8.0, -8.0, -1, 1, 0, false, false, false)
        
        TriggerServerEvent('crp-shoprobbery:server:SetRegister2State', 'isBusy', true, k)

        local locks = math.random(2, 4)
        local success = exports['minigames']:Lockpick("Lockpick", locks, 30)

        if success then
            TriggerEvent("crp-shoprobbery:client:CashRegister2Action", k)
            TriggerServerEvent("crp-shoprobbery:removeItem", "register")
            TriggerServerEvent('crp-shoprobbery:server:SetRegister2State', 'isOpened', true, k)
            TriggerServerEvent('crp-shoprobbery:server:SetRegister2State', 'isBusy', false, k)
        else
            ClearPedTasks(ped)
            FreezeEntityPosition(ped, false)
            TriggerServerEvent('crp-shoprobbery:server:SetRegister2State', 'isBusy', false, k)
            TriggerServerEvent("crp-shoprobbery:removeItem", "register")
        end
    else
        TriggerServerEvent('crp-shoprobbery:server:SetRegister2State', 'isBusy', false, k)
    end
end

function EnterCode(k)
    TriggerEvent('crp-shoprobbery:entercode', k) 
end

local attempts = {}
local maxAttempts = 3

function OpenStoreDoor(k)
    if not k then return end
    
    local register1State = Config.Register1[k]
    local register2State = Config.Register2[k]
    
    if (k >= 1 and k <= 9 and not register2State.isOpened) or (k > 9 and not register1State.isOpened) then
        lib.notify({ description = 'You need to open the register(s) first.', type = 'error' })
        return
    end

    if not attempts[k] then attempts[k] = 0 end
    
    local function TryUnlock()
        local success = exports['minigames']:Lockpick("Lockpick", locks, 30)

        if success == nil then
            Notifi({ title = Config.title, text = "Minigame error, please try again later.", icon = "fa-solid fa-bug", color = '#ff0000' })
            return
        end
        
        if success then
            TriggerServerEvent('crp-shoprobbery:server:SetDoorState', 'isBusy', true, k)
            
            if lib.progressBar({
                duration = Config.unlockingdoor,
                label = Text('unlocking'),
                useWhileDead = false,
                canCancel = true,
                disable = { car = true, move = true, combat = true },
                anim = {
                    dict = "anim@amb@clubhouse@tutorial@bkr_tut_ig3@",
                    clip = "machinic_loop_mechandplayer"
                },
            }) then
                TriggerServerEvent('crp-shoprobbery:server:SetDoorState', 'isOpened', true, k)
                TriggerServerEvent('crp-shoprobbery:server:SetDoorState', 'isBusy', false, k)
                TriggerServerEvent("crp-shoprobbery:server:synced", "openstoredoor", k)
                TriggerServerEvent("crp-shoprobbery:removeItem", "door")

                lib.notify({ description = 'You successfully lockpicked the door.', type = 'success' })

                attempts[k] = 0
            end
        else
            attempts[k] = attempts[k] + 1
            lib.notify({ description = "You struggled to open the door!", type = 'error' })
            
            if attempts[k] >= maxAttempts then
                lib.notify({ description = "Key snapped!", type = 'error' })
                TriggerServerEvent("crp-shoprobbery:removeItem", "door")
                attempts[k] = 0
            else
                Wait(2000)
                lib.notify({ description = "Retrying lock..", type = 'info' })
                Citizen.SetTimeout(3000, TryUnlock)
            end
        end
    end
    TryUnlock()
end
