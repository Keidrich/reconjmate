local Config = require 'config.delivery'

local deliveryPed = nil
local deliveryBlip = nil
local cashPropModel = `prop_cash_pile_02`

local function startDeliveryProgress(item, price, propModel)
    local coords = GetEntityCoords(cache.ped)
    FreezeEntityPosition(deliveryPed, false)
    TaskTurnPedToFaceCoord(deliveryPed, coords.x, coords.y, coords.z, 1000)
    Wait(1000)

    local deliveryPedCoords = GetEntityCoords(deliveryPed)
    lib.requestModel(cashPropModel, 5000)

    local cashProp = CreateObject(cashPropModel, deliveryPedCoords.x, deliveryPedCoords.y, deliveryPedCoords.z, true, true, false)
    AttachEntityToEntity(cashProp, deliveryPed, GetPedBoneIndex(deliveryPed, 28422), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, true, true, false, true, 1, true)

    lib.playAnim(deliveryPed, 'mp_common', 'givetake1_a', 8.0, 8.0, 1500, 0, 0.0, false, 0, false)

    local finished = lib.progressBar({
        duration = 1500,
        label = 'Delivering drugs...',
        useWhileDead = false,
        canCancel = true,
        disable = {
            car = true,
        },
        anim = {
            dict = 'mp_common',
            clip = 'givetake1_a',
        },
        prop = {
            model = propModel,
            bone = 28422,
            pos = { x = 0.0, y = 0.0, z = 0.0 },
            rot = { x = 0.0, y = 0.0, z = 0.0 },
        }
    })

    ClearPedTasks(deliveryPed)
    if cashProp and DoesEntityExist(cashProp) then
        DeleteEntity(cashProp)
    end

    FreezeEntityPosition(deliveryPed, true)

    if not finished then return end

    local success = lib.callback.await('crp-drugs:server:deliverDrugs', false, item, price)
    if success then
        PlayPedAmbientSpeechNative(deliveryPed, 'GENERIC_THANKS', 'SPEECH_PARAMS_FORCE_NORMAL')
        Wait(2000)

        lib.notify({
            description = 'Delivery successful!',
            type = 'success',
        })

        if deliveryPed and DoesEntityExist(deliveryPed) then
            DeleteEntity(deliveryPed)
            deliveryPed = nil
        end

        if deliveryBlip and DoesBlipExist(deliveryBlip) then
            RemoveBlip(deliveryBlip)
            deliveryBlip = nil
        end
    end
end

local function openDeliveryMenu(deliveryType)
    local deliveryOptions = {}

    if deliveryType == 'oz' then
        for k, v in ipairs(Config.Ozs) do
            local count = exports.ox_inventory:Search('count', v.itemGiven)
            if count > 0 then
                local price = math.random(v.minPrice, v.maxPrice)
                deliveryOptions[#deliveryOptions + 1] = ({
                    title = v.label,
                    description = 'Price: $' .. price .. ' per Oz.',
                    disabled = exports.ox_inventory:Search('count', v.itemGiven) <= 0,
                    icon = "https://cfx-nui-ox_inventory/web/images/" .. v.itemGiven .. ".png",
                    onSelect = function()
                        startDeliveryProgress(v.itemGiven, price, v.propModel)
                    end,
                })
            end
        end

        lib.registerContext({
            id = 'oz_delivery_menu',
            title = 'Drug Deal',
            options = deliveryOptions,
        })

        lib.showContext('oz_delivery_menu')
    elseif deliveryType == 'brick' then
        for k, v in ipairs(Config.Bricks) do
            local count = exports.ox_inventory:Search('count', v.itemGiven)
            if count > 0 then
                local price = math.random(v.minPrice, v.maxPrice)
                deliveryOptions[#deliveryOptions + 1] = ({
                    title = v.label,
                    description = 'Price: $' .. price .. ' per brick',
                    disabled = exports.ox_inventory:Search('count', v.itemGiven) <= 0,
                    icon = "https://cfx-nui-ox_inventory/web/images/" .. v.itemGiven .. ".png",
                    onSelect = function()
                        startDeliveryProgress(v.itemGiven, price, v.propModel)
                    end,
                })
            end
        end

        lib.registerContext({
            id = 'brick_delivery_menu',
            title = 'Drug Deal',
            options = deliveryOptions,
        })

        lib.showContext('brick_delivery_menu')
    end
end

AddEventHandler('crp-drugs:client:cancelDelivery', function()
    if deliveryPed and DoesEntityExist(deliveryPed) then
        exports.ox_target:removeEntity(deliveryPed)
        DeleteEntity(deliveryPed)
        deliveryPed = nil
    end

    if deliveryBlip and DoesBlipExist(deliveryBlip) then
        RemoveBlip(deliveryBlip)
        deliveryBlip = nil
    end
end)

AddEventHandler('crp-drugs:client:requestDelivery', function(deliveryType)
    if deliveryPed and DoesEntityExist(deliveryPed) then
        exports.ox_target:removeEntity(deliveryPed)
        DeleteEntity(deliveryPed)
        deliveryPed = nil
    end

    local loc = Config.DeliveryLocations[math.random(1, #Config.DeliveryLocations)]
    local randPedModel = Config.DeliveryPedModels[math.random(1, #Config.DeliveryPedModels)]
    lib.requestModel(randPedModel, 5000)
    
    deliveryPed = CreatePed(4, randPedModel, loc.x, loc.y, loc.z, loc.w, false, true)
    SetEntityHeading(deliveryPed, loc.w)
    FreezeEntityPosition(deliveryPed, true)
    SetEntityInvincible(deliveryPed, true)
    SetBlockingOfNonTemporaryEvents(deliveryPed, true)
    SetModelAsNoLongerNeeded(randPedModel)

    deliveryBlip = AddBlipForEntity(deliveryPed)
    SetBlipSprite(deliveryBlip, 280)
    SetBlipColour(deliveryBlip, 2)
    SetBlipRoute(deliveryBlip, true)
    SetBlipRouteColour(deliveryBlip, 2)
    SetBlipScale(deliveryBlip, 0.7)
    SetBlipAsShortRange(deliveryBlip, true)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentString("Drug Delivery")
    EndTextCommandSetBlipName(deliveryBlip)

    exports.ox_target:addLocalEntity(deliveryPed, {
        {
            label = 'Deliver Drugs',
            icon = 'fa-solid fa-hand-holding-dollar',
            distance = 2.0,
            onSelect = function()
                openDeliveryMenu(deliveryType)
            end,
        },
    })

    lib.notify({
        description = 'A customer is waiting for your delivery',
        type = 'info',
    })
end)

AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end

    if deliveryPed and DoesEntityExist(deliveryPed) then
        exports.ox_target:removeEntity(deliveryPed)
        DeleteEntity(deliveryPed)
        deliveryPed = nil
    end

    if deliveryBlip and DoesBlipExist(deliveryBlip) then
        RemoveBlip(deliveryBlip)
        deliveryBlip = nil
    end

    lastDeliveryTime = 0
end)