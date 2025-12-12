local start = false
local startsafe = false
local PlayerProps = {}


local Strawberrydoor = false --- Strawberry 24/7
local Clintondoor = false --- Clinton avenue 24/7
local R68door = false --- ROUTE 68 24/7
local Sandydoor = false--- Sandy shores 24/7
local CHdoor = false --- Chumash 24/7
local INdoor = false --- Inseno road 24/7
local PAdoor = false --- Palomino freeway 24/7
local SEdoor = false --- Senora freeway 24/7
local PARdoor = false --- Paleto Route 1 24/7
--- liquiors
local INLdoor = false --- Inseno road liquior
local R68Ldoor = false --- Route 68 liquior
local PRLdoor = false --- Prosperity street liquior
local SANLdoor = false --- San andreas avenue liquior
local VPLdoor = false --- Vespucci boulevard liquior
--- LTDs
local GSdoor = false --- Grove street LTD door
local LSdoor = false --- Little seoul LTD door
local NRDdoor = false ---- North rockford drive ltd
local MRPdoor = false ---- Mirror Park ltd
local GSLdoor = false ---- Grapeseed ltd


Citizen.CreateThread(function()

    local storedoor = 549302953 --- 24/7 Store doors
    local liqdoor = 1173348778 --- liquior doors
    local ltddoors = -2143696468 -- gasstation doors


    local SDoorCoords = vector3(23.670, -1341.432, 29.6385) --- rot = 0   --- Strawberry 24/7
    local CDoorCoords = vector3(373.217, 332.316, 103.708) --- rot = 345.88 --- Clinton avenue 24/7
    local R68DoorCoords = vector3(550.626, 2665.616, 42.298) --- rot = 187.49 --- ROUTE 68 24/7
    local SADoorCoords = vector3(1956.457, 3744.702, 32.485) --- rot = 29.99 --- Sandy shores 24/7
    local CHDoorCoords = vector3(-3248.192, 999.689, 12.972) --- rot = 85.07 --- Chumash 24/7
    local INDoorCoords = vector3(-3044.322, 581.977, 8.050) --- rot = 107.55 --- Inseno road 24/7
    local PADoorCoords = vector3(2551.305, 380.252, 108.764) --- rot = 87.71 --- Palomino freeway 24/7
    local SEDoorCoords = vector3(2672.515, 3281.570, 55.382) --- rot = 60.87 --- Senora freeway 24/7
    local PARDoorCoords = vector3(1729.750, 6420.846, 35.179) --- rot = 333.64 --- Paleto Route 1 24/7
    local INLDoorCoords = vector3(-2961.749, 390.257, 15.193) --- rot = 86.39 --- Inseno road liquior
    local R68LDoorCoords = vector3(1166.271, 2715.510, 38.308) --- rot = 179.99 --- Route 68 liquior
    local PRLDoorCoords = vector3(-1482.693, -374.937, 40.313) --- rot = 134.92 --- Prosperity street liquior
    local SANLDoorCoords = vector3(-1219.633, -912.406, 12.476) --- rot = 33.85 --- San andreas avenue liquior
    local VPLDoorCoords = vector3(1129.510, -982.776, 46.566) --- rot = 277.83 --- Vespucci boulevard liquior
    -- ltds
    local GSDoorCoords = vector3(-42.868, -1750.412, 29.573) --- rot = 229.98 --- Grove Street LTD
    local LSDoorCoords = vector3(-707.988, -905.346, 19.368) --- rot = 270.0 --- Little Seoul LTD
    local NRDDoorCoords = vector3(-1827.093, 799.060, 138.306) --- rot = 312.46 --- North rockford drive LTD
    local MRPDoorCoords = vector3(1161.428, -314.908, 69.357) --- rot = 280.0 --- --- Mirror Park LTD
    local GSLDoorCoords = vector3(1705.915, 4919.691, 42.216) --- rot = 144.99 --- --- Mirror Park LTD
    
    while true do
        Citizen.Wait(1000)
        
    
         local SDoorobj = GetClosestObjectOfType(SDoorCoords, 5.0, storedoor, false, false, false) --- Strawberry 24/7
         local CDoorobj = GetClosestObjectOfType(CDoorCoords, 5.0, storedoor, false, false, false) --- Clinton avenue 24/7
         local R68Doorobj = GetClosestObjectOfType(R68DoorCoords, 5.0, storedoor, false, false, false) --- ROUTE 68 24/7
         local SADoorobj = GetClosestObjectOfType(SADoorCoords, 5.0, storedoor, false, false, false) --- Sandy shores 24/7
         local CHDoorobj = GetClosestObjectOfType(CHDoorCoords, 5.0, storedoor, false, false, false) --- Chumash 24/7
         local INDoorobj = GetClosestObjectOfType(INDoorCoords, 5.0, storedoor, false, false, false) --- Inseno road 24/7
         local PADoorobj = GetClosestObjectOfType(PADoorCoords, 5.0, storedoor, false, false, false) --- Palomino freeway 24/7
         local SEDoorobj = GetClosestObjectOfType(SEDoorCoords, 5.0, storedoor, false, false, false) --- Senora freeway 24/7
         local PARDoorobj = GetClosestObjectOfType(PARDoorCoords, 5.0, storedoor, false, false, false) --- Paleto Route 1 24/7
         local INLDoorobj = GetClosestObjectOfType(INLDoorCoords, 5.0, liqdoor, false, false, false) --- Inseno road liquior
         local R68LDoorobj = GetClosestObjectOfType(R68LDoorCoords, 5.0, liqdoor, false, false, false) --- Route 68 liquior
         local PRLDoorobj = GetClosestObjectOfType(PRLDoorCoords, 5.0, liqdoor, false, false, false) --- Prosperity street liquior
         local SANLDoorobj = GetClosestObjectOfType(SANLDoorCoords, 5.0, liqdoor, false, false, false) --- San andreas avenue liquior
         local VPLDoorobj = GetClosestObjectOfType(VPLDoorCoords, 5.0, liqdoor, false, false, false) --- Vespucci boulevard liquior
     -- LTDS
         local GSDoorobj = GetClosestObjectOfType(GSDoorCoords, 5.0, ltddoors, false, false, false) --- Grove Street LTD
         local LSDoorobj = GetClosestObjectOfType(LSDoorCoords, 5.0, ltddoors, false, false, false) ---- Little seoul ltd
         local NRDDoorobj = GetClosestObjectOfType(NRDDoorCoords, 5.0, ltddoors, false, false, false) ---North rockford drive LTD
         local MRPDoorobj = GetClosestObjectOfType(MRPDoorCoords, 5.0, ltddoors, false, false, false) --- Mirror Park LTD
         local GSLDoorobj = GetClosestObjectOfType(GSLDoorCoords, 5.0, ltddoors, false, false, false) --- Mirror Park LTD
     
        -- Handle Strawberry 24/7 door locking
        if not Strawberrydoor and SDoorobj then
            FreezeEntityPosition(SDoorobj, true)
            local SDoorHeading = GetEntityHeading(SDoorobj)
            if SDoorHeading ~= 0.0 then
                SetEntityHeading(SDoorobj, 0.0)
            end
        elseif Strawberrydoor and SDoorobj then
            FreezeEntityPosition(SDoorobj, false)
        end
        -- Handle Clinton 24/7 door locking
        if not Clintondoor and CDoorobj then
            FreezeEntityPosition(CDoorobj, true)
            local CDoorHeading = GetEntityHeading(CDoorobj)
            if CDoorHeading ~= 345.88 then
                SetEntityHeading(CDoorobj, 345.88)
            end
        elseif Clintondoor and CDoorobj then
            FreezeEntityPosition(CDoorobj, false)
        end
        -- Handle ROUTE 68 door locking
        if not R68door and R68Doorobj then
            FreezeEntityPosition(R68Doorobj, true)
            local R68DoorHeading = GetEntityHeading(R68Doorobj)
            if R68DoorHeading ~= 187.49 then
                SetEntityHeading(R68Doorobj, 187.49)
            end
        elseif R68door and R68Doorobj then
            FreezeEntityPosition(R68Doorobj, false)
        end
        -- Handle Sandy door locking
        if not Sandydoor and SADoorobj then
            FreezeEntityPosition(SADoorobj, true)
            local SADoorHeading = GetEntityHeading(SADoorobj)
            if SADoorHeading ~= 29.99 then
                SetEntityHeading(SADoorobj, 29.99)
            end
        elseif Sandydoor and SADoorobj then
            FreezeEntityPosition(SADoorobj, false)
        end
        -- Handle Chumash door locking
        if not CHdoor and CHDoorobj then
            FreezeEntityPosition(CHDoorobj, true)
            local CHDoorHeading = GetEntityHeading(CHDoorobj)
            if CHDoorHeading ~= 85.07 then
                SetEntityHeading(CHDoorobj, 85.07)
            end
        elseif CHdoor and CHDoorobj then
            FreezeEntityPosition(CHDoorobj, false)
        end
         -- Handle Inseno road door locking
         if not INdoor and INDoorobj then
            FreezeEntityPosition(INDoorobj, true)
            local INDoorHeading = GetEntityHeading(INDoorobj)
            if INDoorHeading ~= 107.55 then
                SetEntityHeading(INDoorobj, 107.55)
            end
        elseif INdoor and INDoorobj then
            FreezeEntityPosition(INDoorobj, false)
        end
        -- Handle Palomino door locking
        if not PAdoor and PADoorobj then
            FreezeEntityPosition(PADoorobj, true)
            local PADoorHeading = GetEntityHeading(PADoorobj)
            if PADoorHeading ~= 87.71 then
                SetEntityHeading(PADoorobj, 87.71)
            end
        elseif PAdoor and PADoorobj then
            FreezeEntityPosition(PADoorobj, false)
        end
        -- Handle Senora door locking
        if not SEdoor and SEDoorobj then
            FreezeEntityPosition(SEDoorobj, true)
            local SEDoorHeading = GetEntityHeading(SEDoorobj)
            if SEDoorHeading ~= 60.87 then
                SetEntityHeading(SEDoorobj, 60.87)
            end
        elseif SEdoor and SEDoorobj then
            FreezeEntityPosition(SEDoorobj, false)
        end
        -- Handle Senora door locking
        if not PARdoor and PARDoorobj then
            FreezeEntityPosition(PARDoorobj, true)
            local PARDoorHeading = GetEntityHeading(PARDoorobj)
            if PARDoorHeading ~= 333.64 then
                SetEntityHeading(PARDoorobj, 333.64)
            end
        elseif PARdoor and PARDoorobj then
            FreezeEntityPosition(PARDoorobj, false)
        end
        -- Handle Inseno road liquior door locking
        if not INLdoor and INLDoorobj then
            FreezeEntityPosition(INLDoorobj, true)
            local INLDoorHeading = GetEntityHeading(INLDoorobj)
            if INLDoorHeading ~= 86.39 then
                SetEntityHeading(INLDoorobj, 86.39)
            end
        elseif INLdoor and INLDoorobj then
            FreezeEntityPosition(INLDoorobj, false)
        end
         -- Handle Route 68 liquior door locking
         if not R68Ldoor and R68LDoorobj then
            FreezeEntityPosition(R68LDoorobj, true)
            local R68LDoorHeading = GetEntityHeading(R68LDoorobj)
            if R68LDoorHeading ~= 179.99 then
                SetEntityHeading(R68LDoorobj, 179.99)
            end
        elseif R68Ldoor and R68LDoorobj then
            FreezeEntityPosition(R68LDoorobj, false)
        end
         -- Handle Prosperity street liquior door locking
         if not PRLdoor and PRLDoorobj then
            FreezeEntityPosition(PRLDoorobj, true)
            local PRLDoorHeading = GetEntityHeading(PRLDoorobj)
            if PRLDoorHeading ~= 134.92 then
                SetEntityHeading(PRLDoorobj, 134.92)
            end
        elseif PRLdoor and PRLDoorobj then
            FreezeEntityPosition(PRLDoorobj, false)
        end
        -- Handle San andreas avenue liquior door locking
        if not SANLdoor and SANLDoorobj then
            FreezeEntityPosition(SANLDoorobj, true)
            local SANLDoorHeading = GetEntityHeading(SANLDoorobj)
            if SANLDoorHeading ~= 33.85 then
                SetEntityHeading(SANLDoorobj, 33.85)
            end
        elseif SANLdoor and SANLDoorobj then
            FreezeEntityPosition(SANLDoorobj, false)
        end
        -- Handle Vespucci boulevard liquior door locking
        if not VPLdoor and VPLDoorobj then
            FreezeEntityPosition(VPLDoorobj, true)
            local VPLDoorHeading = GetEntityHeading(VPLDoorobj)
            if VPLDoorHeading ~= 277.83 then
                SetEntityHeading(VPLDoorobj, 277.83)
            end
        elseif VPLdoor and VPLDoorobj then
            FreezeEntityPosition(VPLDoorobj, false)
        end
        --- LTDs
        -- Handle Grove street LTD door locking
        if not GSdoor and GSDoorobj then
            FreezeEntityPosition(GSDoorobj, true)
            local GSDoorHeading = GetEntityHeading(GSDoorobj)
            if GSDoorHeading ~= 229.98 then
                SetEntityHeading(GSDoorobj, 229.98)
            end
        elseif GSdoor and GSDoorobj then
            FreezeEntityPosition(GSDoorobj, false)
        end
         -- Handle Little Seoul LTD door locking
         if not LSdoor and LSDoorobj then
            FreezeEntityPosition(LSDoorobj, true)
            local LSDoorHeading = GetEntityHeading(LSDoorobj)
            if LSDoorHeading ~= 270.0 then
                SetEntityHeading(LSDoorobj, 270.0)
            end
        elseif LSdoor and LSDoorobj then
            FreezeEntityPosition(LSDoorobj, false)
        end
        -- Handle North rockford drive LTD door locking
        if not NRDdoor and NRDDoorobj then
            FreezeEntityPosition(NRDDoorobj, true)
            local NRDDoorHeading = GetEntityHeading(NRDDoorobj)
            if NRDDoorHeading ~= 312.46 then
                SetEntityHeading(NRDDoorobj, 312.46)
            end
        elseif NRDdoor and NRDDoorobj then
            FreezeEntityPosition(NRDDoorobj, false)
        end
        -- Handle Mirror Park LTD door locking
        if not MRPdoor and MRPDoorobj then
            FreezeEntityPosition(MRPDoorobj, true)
            local MRPDoorHeading = GetEntityHeading(MRPDoorobj)
            if MRPDoorHeading ~= 280.0 then
                SetEntityHeading(MRPDoorobj, 280.0)
            end
        elseif MRPdoor and MRPDoorobj then
            FreezeEntityPosition(MRPDoorobj, false)
        end
        -- Handle Grapeseed LTD door locking
        if not GSLdoor and GSLDoorobj then
            FreezeEntityPosition(GSLDoorobj, true)
            local GSLDoorHeading = GetEntityHeading(GSLDoorobj)
            if GSLDoorHeading ~= 144.99 then
                SetEntityHeading(GSLDoorobj, 144.99)
            end
        elseif GSLdoor and GSLDoorobj then
            FreezeEntityPosition(GSLDoorobj, false)
        end
    end
end)


--------------
-- States
--------------

RegisterNetEvent('crp-shoprobbery:client:SetDoorState', function(stateType, state, k)
    Config.Doors[k][stateType] = state
end)

RegisterNetEvent('crp-shoprobbery:client:SetRegister1State', function(stateType, state, k)
    Config.Register1[k][stateType] = state
end)

RegisterNetEvent('crp-shoprobbery:client:SetRegister2State', function(stateType, state, k)
    Config.Register2[k][stateType] = state
end)

RegisterNetEvent('crp-shoprobbery:client:setComputerState', function(stateType, state, k)
    Config.Computer[k][stateType] = state
end)

RegisterNetEvent('crp-shoprobbery:client:setSafeState', function(stateType, state, k)
    Config.Safe[k][stateType] = state
end)

RegisterNetEvent('crp-shoprobbery:client:setSearchState', function(stateType, state, k)
    Config.Search[k][stateType] = state
end)

Reg2Lookup = {}
Reg1Lookup = {}

for _, id in ipairs(Config.Register2Keys) do
    Reg2Lookup[id] = true
end

for _, id in ipairs(Config.Register1Keys) do
    Reg1Lookup[id] = true
end

--------------------------------
-- Cash-register 1 robbing event
--------------------------------

RegisterNetEvent('crp-shoprobbery:client:CashRegister1Action')
AddEventHandler('crp-shoprobbery:client:CashRegister1Action', function(k)
    if not k then return end -- Prevent nil key errors

    Policenotifyregister()
    local ped = cache.ped
    local pedCo = GetEntityCoords(ped)
    FreezeEntityPosition(ped, true)

    local function RegisterRobbery(giveRegister1Keys)
        if lib.progressBar({
            duration = Config.cashregistertime, 
            label = Text('takingmoney'), 
            useWhileDead = false, 
            canCancel = true,
            disable = { car = true, move = true, combat = true },
            anim = { dict = 'oddjobs@shop_robbery@rob_till', clip = 'loop' }
        }) then
            ClearPedTasks(ped)
            FreezeEntityPosition(ped, false)
            TriggerServerEvent("crp-shoprobbery:server:cashregister")

            -- Only give liq keys if allowed
            if giveRegister1Keys then
                TriggerServerEvent("crp-shoprobbery:addItem", "door")
                Notifi({ title = Config.title, text = Text('foundkeys'), icon = "fa-solid fa-key", color = '#32a852' })
            end
        else
            ClearPedTasks(ped)
            FreezeEntityPosition(ped, false)
            TriggerServerEvent('crp-shoprobbery:server:failedrobberyregister')
        end
    end

    -- Check if the register is in the list for giving liq keys
    if Reg1Lookup[k] then
        RegisterRobbery(true) -- Only registers1 in give liquior store keys
    else
        RegisterRobbery(false) -- All others do not give keys
    end
end)

-- Cash-register 2 robbing event
RegisterNetEvent('crp-shoprobbery:client:CashRegister2Action')
AddEventHandler('crp-shoprobbery:client:CashRegister2Action', function(k)
    if not k then return end -- Prevent nil key errors

    local ped = cache.ped
    local pedCo = GetEntityCoords(ped)
    FreezeEntityPosition(ped, true)

    local function Register2Robbery(giveRegister2Keys)
        if lib.progressBar({
            duration = Config.cashregistertime, 
            label = Text('takingmoney'), 
            useWhileDead = false, 
            canCancel = true,
            disable = { car = true, move = true, combat = true },
            anim = { dict = 'oddjobs@shop_robbery@rob_till', clip = 'loop' }
        }) then
            ClearPedTasks(ped)
            FreezeEntityPosition(ped, false)
            TriggerServerEvent("crp-shoprobbery:server:cashregister")

            -- Only give 24/7 keys if allowed
            if giveRegister2Keys then
                TriggerServerEvent("crp-shoprobbery:addItem", "door")
                Notifi({ title = Config.title, text = Text('foundkeys'), icon = "fa-solid fa-key", color = '#32a852' })
            end
        else
            ClearPedTasks(ped)
            FreezeEntityPosition(ped, false)
            TriggerServerEvent('crp-shoprobbery:server:failedrobberyregister')
        end
    end

    -- Check if the register 2 is in the list for keys
    if Reg2Lookup[k] then
        Register2Robbery(true) -- Only second registers give store keys
    else
        Register2Robbery(false) -- All others do not give keys
    end
end)


------------------------------------
-- Receive alarmcode from serverside
------------------------------------

RegisterNetEvent('crp-shoprobbery:client:receivecode')
AddEventHandler('crp-shoprobbery:client:receivecode', function(alarmcode)
    currentAlarmCode = alarmcode
end)

-------------
-- Enter Code
-------------

RegisterNetEvent('crp-shoprobbery:entercode')
AddEventHandler('crp-shoprobbery:entercode', function(k)
    if not pchacked then
        Notifi({ title = Config.title, text = Text('nocode'), icon = 'fa-solid fa-lock', color = '#ff0000' })
       return
    end

    TriggerServerEvent('crp-shoprobbery:server:setSafeState', 'isBusy', true, k)

    local input = lib.inputDialog(Text("securitycode"), {Text("insertcode")})

    if not input then
        TriggerServerEvent('crp-shoprobbery:server:setSafeState', 'isBusy', false, k)
    end

    if input then
        local ped = cache.ped
        local code = tonumber(input[1])

        if code ~= currentAlarmCode then 
            TriggerServerEvent('crp-shoprobbery:server:setSafeState', 'isBusy', false, k)
            Notifi({ title = Config.title, text = Text('wrongcode'), icon = 'fa-solid fa-lock', color = '#ff0000' })
        else
            lib.progressBar({
                duration = Config.enteringcode,
                label = Text('insertingcode'),
                useWhileDead = false,
                canCancel = false,
                disable = {
                    car = true,
                    move = true,
                    combat = true,
                },
            }) 
            if lib.progressBar({
                duration = Config.safetime,
                label = Text('takingfromsafe'),
                useWhileDead = false,
                canCancel = true,
                disable = {
                    car = true,
                    move = true,
                    combat = true,
                    },
                anim = {
                    dict = "anim@heists@ornate_bank@grab_cash_heels",
                    clip = "grab"
                },
                prop = {
                    model = "prop_cs_heist_bag_02",
                    bone = 57005,
                    pos = { x = -0.005, y = 0.00, z = -0.16 },
                    rot = { x = 250.0, y = -30.0, z = 0.0 },
                },
            }) then
                TriggerServerEvent('crp-shoprobbery:server:setSafeState', 'isOpened', true, k)
                TriggerServerEvent('crp-shoprobbery:server:setSafeState', 'isBusy', false, k)
                FreezeEntityPosition(ped, false)
                TriggerServerEvent('crp-shoprobbery:server:completeSafeRobbery', k)
                hacked = false
            else 
                TriggerServerEvent('crp-shoprobbery:server:setSafeState', 'isBusy', false, k)
                ClearPedTasks(ped) 
                FreezeEntityPosition(ped, false)
                hacked = false
            end
        end
    end
end)


RegisterNetEvent('crp-shoprobbery:client:synced')
AddEventHandler('crp-shoprobbery:client:synced', function(syncevent, k)
    local ped = cache.ped
    local pedCo = GetEntityCoords(ped)
    if syncevent == 'openstoredoor' then
        if k == 1 then
            Strawberrydoor = true
        end
        if k == 2 then
            Clintondoor = true
        end
        if k == 3 then
            R68door = true
        end  
        if k == 4 then
            Sandydoor = true
        end
        if k == 5 then
            CHdoor = true
        end
        if k == 6 then
            INdoor = true
        end
        if k == 7 then
            PAdoor = true
        end
        if k == 8 then
            SEdoor = true
        end
        if k == 9 then
            PARdoor = true
        end
        if k == 10 then
            INLdoor = true
        end
        if k == 12 then
            R68Ldoor = true
        end
        if k == 13 then
            PRLdoor = true
        end
        if k == 14 then
            SANLdoor = true
        end
        if k == 15 then
            VPLdoor = true
        end 
        if k == 16 then
            GSdoor = true
        end 
        if k == 17 then
            LSdoor = true
        end 
        if k == 18 then
            NRDdoor = true
        end 
        if k == 19 then
            MRPdoor = true
        end 
        if k == 20 then
            GSLdoor = true
        end
    elseif syncevent == 'pchacked' then
        pchacked = true
    elseif syncevent == "finishheist" then
        pchacked = false
        Strawberrydoor = false
        Clintondoor = false
        R68door = false
        Sandydoor = false
        CHdoor = false
        INdoor = false
        PAdoor = false
        SEdoor = false
        PARdoor = false
        INLdoor = false
        R68Ldoor = false
        PRLdoor = false
        SANLdoor = false
        VPLdoor = false
    end
end)

-- Client-Side Script to Handle Reset
RegisterNetEvent("crp-shoprobbery:resetRobberyClient")
AddEventHandler("crp-shoprobbery:resetRobberyClient", function()
    TriggerServerEvent('crp-shoprobbery:server:synced', 'finishheist')
    TriggerServerEvent("crp-shoprobbery:resetrobbery")
end)

AddEventHandler('onResourceStart', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then
        return
    end
end)
