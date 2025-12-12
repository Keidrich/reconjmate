local jobActive = false
local jobFinished = false
local _state = 0
local jobId = nil
local truck = nil
local trailer = nil
local trailerBlip = nil
local deliveryBlip = nil
local dropoffPed = nil
local carryingBox = false
local boxesFinished = false
local boxObject = nil

local currentBoxes = 0
local totalBoxes = 0


-----------------
-- Util Functions
-----------------

local function checkDistance(vec1, vec2, dist)
    return #(vec1 - vec2) <= dist
end

local function updateTextUI(text, icon)
    local isOpen, _ = lib.isTextUIOpen()
    if isOpen then
        lib.hideTextUI()
    end

    lib.showTextUI(text, {
        position = "left-center",
        icon = icon,
    })
end

local function WaitForEntityFromNetId(netId, timeoutMs)
    local timeout = GetGameTimer() + (timeoutMs or 5000)

    while GetGameTimer() < timeout do
        if NetworkDoesNetworkIdExist(netId) and NetworkDoesEntityExistWithNetworkId(netId) then
            local entity = NetworkGetEntityFromNetworkId(netId)
            if entity ~= 0 and DoesEntityExist(entity) then
                return entity
            end
        end

        Wait(0)
    end

    return nil
end

local function WaitForControlOfEntity(entity, timeoutMs)
    local timeout = GetGameTimer() + (timeoutMs or 2000)

    if not DoesEntityExist(entity) then return false end

    NetworkRequestControlOfEntity(entity)

    while GetGameTimer() < timeout do
        if NetworkHasControlOfEntity(entity) then
            return true
        end
        NetworkRequestControlOfEntity(entity)
        Wait(0)
    end

    return NetworkHasControlOfEntity(entity)
end


------------------
-- Trailer Dropoff
------------------

local function dropoffTrailer(jobId)
    if not jobActive or _state ~= 3 then
        lib.notify({ description = "You are not on a delivery.", type = "error" })
        return
    end

    if not truck or not DoesEntityExist(truck) then
        lib.notify({ description = "Your truck is missing.", type = "error" })
        return
    end

    if not trailer or not DoesEntityExist(trailer) then
        lib.notify({ description = "Your trailer is missing.", type = "error" })
        return
    end

    local dropoffCoords = GetEntityCoords(dropoffPed)
    local truckCoords = GetEntityCoords(truck)
    local trailerCoords = GetEntityCoords(trailer)

    if not (checkDistance(truckCoords, dropoffCoords, 25.0) or checkDistance(trailerCoords, dropoffCoords, 35.0)) then
        lib.notify({
            description = "The truck and trailer need to be nearby.",
            type = "error"
        })
        return
    end

    if lib.progressBar({
        duration = 6000,
        label = "Signing off on delivery...",
        useWhileDead = false,
        canCancel = true,
        disable = {
            move = true,
            combat = true,
            car = true,
            mouse = false,
        },
        anim = {
            dict = "missfam4",
            clip = "base",
            flag = 49
        },
        prop = {
            model = "p_amb_clipboard_01",
            bone = 36029,
            pos = { x = 0.16, y = 0.08, z = 0.1 },
            rot = { x = -130.0, y = -50.0, z = 0.0 },
        },
    }) then

        jobFinished = true

        if dropoffPed and DoesEntityExist(dropoffPed) then
            exports.ox_target:removeLocalEntity(dropoffPed)
            DeletePed(dropoffPed)
            dropoffPed = nil
        end

        if deliveryBlip and DoesBlipExist(deliveryBlip) then
            RemoveBlip(deliveryBlip)
            deliveryBlip = nil
        end

        TriggerServerEvent("crp-trucking:server:completeDelivery", jobId)

        updateTextUI("Return the truck to the depot", "fa-solid fa-location-dot")

        SetNewWaypoint(Config.JobPedStart.coords.x, Config.JobPedStart.coords.y)
    end
end

local function openDropoffMenu(jobId)
    local dropoffData = lib.callback.await('crp-trucking:server:getDropoffData', false, jobId)
    if not dropoffData then
        lib.notify({
            description = "Failed to retrieve dropoff data.",
            type = "error"
        })
        return
    end

    local boxCount = dropoffData.boxCount
    local boxesDelivered = dropoffData.boxesDelivered
    local boxLabel = Config.Jobs[jobId].boxLabel or "Boxes"

    lib.registerContext({
        id = 'trucking_dropoff_menu',
        title = 'Trailer Dropoff',
        options = {
            {
                title = 'Job Status',
                description = boxesDelivered .. "/" .. boxCount .. " " .. boxLabel .. " Delivered",
            },
            {
                title = 'Complete Delivery',
                description = 'Sign off on the delivery',
                icon = 'fa-solid fa-check',
                iconColor = 'green',
                disabled = boxesDelivered < boxCount,
                onSelect = function()
                    dropoffTrailer(jobId)
                end,
            }
        }
    })

    lib.showContext('trucking_dropoff_menu')
end

local function deliverBox(jobId)
    if not carryingBox then
        lib.notify({
            description = "You are not carrying a box.",
            type = "error"
        })
        return
    end

    if lib.progressBar({
        duration = 5000,
        label = "Unloading " .. Config.Jobs[jobId].boxLabel .. "...",
        useWhileDead = false,
        canCancel = true,
        disable = {
            move = true,
            combat = true,
            car = true,
            mouse = false,
        },
    }) then
        if boxObject and DoesEntityExist(boxObject) then
            DetachEntity(boxObject, true, true)
            DeleteObject(boxObject)
            boxObject = nil
        end

        ClearPedTasks(cache.ped)

        carryingBox = false
        TriggerServerEvent("crp-trucking:server:boxUnload")

        currentBoxes = currentBoxes + 1
        updateTextUI(currentBoxes .. " / " .. totalBoxes .. " Boxes Delivered", "fa-solid fa-truck-ramp-box")

        lib.notify({
            description = Config.Jobs[jobId].boxLabel .. " delivered successfully!",
            type = "success"
        })
    end
end

-----------------
-- Box Pickup
-----------------

local function unloadBox(jobId)
    local player = cache.ped
    local playerCoords = GetEntityCoords(player)
    local dropoffCoords = GetEntityCoords(dropoffPed)

    if carryingBox then
        lib.notify({
            description = "You are already carrying a box.",
            type = "error"
        })
        return
    end

    if not checkDistance(playerCoords, dropoffCoords, 25.0) then
        lib.notify({
            description = "You need to be near the dropoff point to unload the boxes.",
            type = "error"
        })
        return
    end

    if lib.progressBar({
        duration = 5000,
        label = "Unloading " .. Config.Jobs[jobId].boxLabel .. "...",
        useWhileDead = false,
        canCancel = true,
        disable = {
            move = true,
            combat = true,
            car = true,
            mouse = false,
        },
        anim = {
            dict = "custom@police",
            clip = "police",
            flag = 49
        },
    }) then
        carryingBox = true
        
        local model = GetHashKey("hei_prop_heist_box")
        lib.requestModel(model)
        boxObject = CreateObject(model, playerCoords.x, playerCoords.y, playerCoords.z + 0.5, true, false, false)
        lib.playAnim(player, "anim@heists@box_carry@", "idle", 8.0, -8.0, -1, 49, 0, false, false, false)
        AttachEntityToEntity(boxObject, player, GetPedBoneIndex(player, 60309), 0.025, 0.08, 0.255, -145.0, 290.0, 0.0, true, true, false, true, 1, true)
    end
end

-----------------
-- Start Delivery
-----------------

local function startDelivery(jobId)
    if not Config.Jobs[jobId] then return end
    local config = Config.Jobs[jobId]

    local deliveries = config.deliveries
    local randomIndex = math.random(1, #deliveries)
    local deliveryCoord = deliveries[randomIndex]

    if deliveryBlip and DoesBlipExist(deliveryBlip) then
        RemoveBlip(deliveryBlip)
        deliveryBlip = nil
    end

    deliveryBlip = AddBlipForCoord(deliveryCoord.x, deliveryCoord.y, deliveryCoord.z)
    SetBlipSprite(deliveryBlip, 1)
    SetBlipColour(deliveryBlip, 5)
    SetBlipScale(deliveryBlip, 0.8)
    SetBlipRoute(deliveryBlip, true)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentSubstringPlayerName("Trailer Dropoff")
    EndTextCommandSetBlipName(deliveryBlip)

    local pedModel = GetHashKey(config.dropPed)
    lib.requestModel(pedModel)
    dropoffPed = CreatePed(4, pedModel, deliveryCoord.x, deliveryCoord.y, deliveryCoord.z, deliveryCoord.w, false, false)
    FreezeEntityPosition(dropoffPed, true)
    SetEntityInvincible(dropoffPed, true)
    SetBlockingOfNonTemporaryEvents(dropoffPed, true)
    SetModelAsNoLongerNeeded(pedModel)

    exports.ox_target:addLocalEntity(dropoffPed, {
        {
            label = "Talk to customer",
            name = "trucking_dropoff_ped",
            icon = "fa-solid fa-trailer",
            distance = 2.5,
            canInteract = function()
                return not IsPedInAnyVehicle(cache.ped, false)
            end,
            onSelect = function()
                openDropoffMenu(jobId)
            end,
        },
        {
            label = "Deliver " .. config.boxLabel,
            name = "trucking_dropoff_boxes",
            icon = "fa-solid fa-boxes-packing",
            distance = 2.5,
            canInteract = function()
                return not IsPedInAnyVehicle(cache.ped, false) and carryingBox and _state == 3
            end,
            onSelect = function()
                deliverBox(jobId)
            end,
        }
    })
end

local function startDeliveryThread()
    CreateThread(function()
        while _state == 2 do
            Wait(1000)
            
            local playerPed = cache.ped
            local playerCoords = GetEntityCoords(playerPed)
            local dropoffCoords = GetEntityCoords(dropoffPed)

            if checkDistance(playerCoords, dropoffCoords, 15.0) then
                _state = 3
                updateTextUI(currentBoxes .. " / " .. totalBoxes .. " Boxes Delivered", "fa-solid fa-truck-ramp-box")
            end
        end
    end)
end

AddEventHandler("crp-trucking:client:openMenu", function()
    local truckingLevel = exports['crp-reputationV2']:GetReputationLevel('civ', 'trucking') or 1

    local jobOptions = {}
    if jobActive then
        table.insert(jobOptions, {
            title = "End Job",
            description = "End your trucking route.",
            icon = "fa-solid fa-truck",
            event = "crp-trucking:client:endJob",
        })
    end

    for k, v in pairs(Config.Jobs) do
        table.insert(jobOptions, {
            title = v.name,
            description = "Level: " .. v.level .. "\nPayment: $" .. v.payment,
            icon = "fa-solid fa-trailer",
            event = "crp-trucking:client:startJob",
            args = { jobId = k },
            disabled = jobActive or truckingLevel < v.level,
        })
    end

    lib.registerContext({
        id = 'trucking_job_menu',
        title = 'Trucking Job',
        options = jobOptions
    })

    lib.showContext('trucking_job_menu')
end)

AddEventHandler("crp-trucking:client:startJob", function(data)
    if jobActive then
        lib.notify({
            description = "You are already on a trucking job!",
            type = "error"
        })
        return
    end

    jobId = data.jobId
    
    local startJob = lib.callback.await('crp-trucking:server:startJob', false, jobId)
    if not startJob or not startJob.truckNetId or not startJob.trailerNetId then
        lib.notify({
            description = "Failed to start the job.",
            type = "error"
        })
        return
    end

    truck = WaitForEntityFromNetId(startJob.truckNetId, 8000)
    trailer = WaitForEntityFromNetId(startJob.trailerNetId, 8000)

    if not truck or not trailer or not DoesEntityExist(truck) or not DoesEntityExist(trailer) then
        lib.notify({
            description = "Failed to start the job (vehicles missing).",
            type = "error"
        })
        return
    end

    lib.notify({
        description = "Trucking job started!",
        type = "success"
    })

    exports.ox_target:addEntity(startJob.trailerNetId, {
        label = "Unload boxes",
        name = "trucking_unload_truck",
        icon = "fa-solid fa-boxes-packing",
        distance = 2.5,
        onSelect = function()
            unloadBox(jobId)
        end,
    })

    currentBoxes = 0
    totalBoxes = startJob.boxCount

    if WaitForControlOfEntity(truck, 2000) then
        exports['cdn-fuel']:SetFuel(truck, 100.0)
    else
        print("Failed to get control of truck entity")
    end

    trailerBlip = AddBlipForEntity(trailer)
    SetBlipSprite(trailerBlip, 68)
    SetBlipColour(trailerBlip, 3)
    SetBlipScale(trailerBlip, 0.8)
    SetBlipRoute(trailerBlip, true)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentSubstringPlayerName("Trailer")
    EndTextCommandSetBlipName(trailerBlip)

    jobActive = true
    _state = 1

    updateTextUI("Hook up to the trailer", "fa-solid fa-trailer")
    
    CreateThread(function()
        while _state == 1 do
            Wait(1000)
            local playerPed = cache.ped

            if IsPedInVehicle(playerPed, truck, false) then
                local retval, trailerEnt = GetVehicleTrailerVehicle(truck)
                if retval and DoesEntityExist(trailerEnt) and trailerEnt == trailer then
                    startDelivery(jobId)

                    TriggerServerEvent("crp-trucking:server:trailerHitched")
                    _state = 2

                    updateTextUI(Config.Jobs[jobId].taskOne, "fa-solid fa-location-dot")
                    if trailerBlip then
                        RemoveBlip(trailerBlip)
                        trailerBlip = nil
                    end

                    startDeliveryThread()
                    break
                end
            end
        end
    end)
end)


local function finishJobCleanup(penalty)
    lib.notify({
        description = jobFinished and "Job completed successfully!" or "You have ended the job early and receive no payment.",
        type = jobFinished and "success" or "error"
    })

    local isOpen, _ = lib.isTextUIOpen()
    if isOpen then
        lib.hideTextUI()
    end

    if trailerBlip and DoesBlipExist(trailerBlip) then
        RemoveBlip(trailerBlip)
        trailerBlip = nil
    end

    if deliveryBlip and DoesBlipExist(deliveryBlip) then
        RemoveBlip(deliveryBlip)
        deliveryBlip = nil
    end

    if dropoffPed and DoesEntityExist(dropoffPed) then
        exports.ox_target:removeLocalEntity(dropoffPed)
        DeletePed(dropoffPed)
        dropoffPed = nil
    end

    jobActive = false
    jobFinished = false
    _state = 0

    TriggerServerEvent("crp-trucking:server:endJob", jobId, penalty)
end

AddEventHandler("crp-trucking:client:endJob", function()
    local truckCoords = truck and DoesEntityExist(truck) and GetEntityCoords(truck) or nil
    local depotCoords = vector3(Config.JobPedStart.coords.x, Config.JobPedStart.coords.y, Config.JobPedStart.coords.z)

    if not checkDistance(truckCoords, depotCoords, 30.0) then
        local alert = lib.alertDialog({
            header = "Trucking Job",
            content = "Your truck is not nearby. Pay the penalty ($300)?",
            centered = true,
            cancel = true,
        })

        if alert then
            finishJobCleanup(true)
        end
    else
        finishJobCleanup(false)
    end
end)

RegisterNetEvent("crp-trucking:client:removeTrailerTarget", function(trailerNetId)
    exports.ox_target:removeEntity(trailerNetId, "trucking_unload_truck")
end)

-------------------------
-- Job ped and blip setup
-------------------------

CreateThread(function()
    local coords = Config.JobPedStart.coords
    local blip = AddBlipForCoord(coords.x, coords.y, coords.z)
    SetBlipSprite(blip, 479)
    SetBlipDisplay(blip, 4)
    SetBlipScale(blip, 0.8)
    SetBlipColour(blip, 5)
    SetBlipAsShortRange(blip, true)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentSubstringPlayerName("Trucking Depot")
    EndTextCommandSetBlipName(blip)

    local model = GetHashKey(Config.JobPedStart.model)
    lib.requestModel(model)
    local ped = CreatePed(4, model, coords.x, coords.y, coords.z, coords.w, false, true)
    FreezeEntityPosition(ped, true)
    SetEntityInvincible(ped, true)
    SetBlockingOfNonTemporaryEvents(ped, true)
    TaskStartScenarioInPlace(ped, "WORLD_HUMAN_CLIPBOARD", 0, true)
    SetModelAsNoLongerNeeded(model)

    exports.ox_target:addLocalEntity(ped, {
        label = "Open Trucking Menu",
        name = "trucking_job_ped",
        icon = "fa-solid fa-trailer",
        distance = 2.5,
        event = "crp-trucking:client:openMenu",
    })
end)


---------------------
-- Resource lifecycle
---------------------

AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then
        return
    end

    if dropoffPed and DoesEntityExist(dropoffPed) then
        exports.ox_target:removeLocalEntity(dropoffPed)
        DeletePed(dropoffPed)
    end

    _state = 0
    jobActive = false
    
    local isOpen, _ = lib.isTextUIOpen()
    if isOpen then
        lib.hideTextUI()
    end
end)
