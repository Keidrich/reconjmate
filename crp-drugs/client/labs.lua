local Config = require 'config.labs'

local boxTargets = {}
local labPeds = {}
local lastDeliveryTime = 0
local deliveryInProgress = false

local function clearedCooldown()
    local currentTime = GetGameTimer() / 1000
    return (currentTime - lastDeliveryTime) >= Config.Cooldown
end

local function hasItem(itemType)
    if itemType == 'oz' then
        local count = 0
        for k, v in ipairs(Config.Ozs) do
            count = count + exports.ox_inventory:Search('count', v.itemGiven)
            if count > 0 then
                return true
            end
        end
    elseif itemType == 'brick' then
        local count = 0
        for k, v in ipairs(Config.Bricks) do
            count = count + exports.ox_inventory:Search('count', v.itemGiven)
            if count > 0 then
                return true
            end
        end
    end

    return false
end

local function hasEnoughBuds(strain, requiredBuds)
    local buds = exports.ox_inventory:Search('slots', 'weed_bud')

    for _, v in pairs(buds) do
        if v.metadata and v.metadata.strain == strain then
            if v.count >= requiredBuds then
                return true
            else
                return false
            end
        end
    end

    return false
end

local function startCrafting(labType, targetIndex, propModel, label, strain, requiredBuds, itemGiven, itemType)
    local target = Config.LabTargets[labType][targetIndex]
    if not target then return end

    local propCoords = target.modelCoords or target.coords
    local progLabel = itemType == 'oz' and ('Bagging Oz of ' .. label) or ('Crafting Brick of ' .. label)
    local notifyDesc = itemType == 'oz' and ('You have bagged an ounce of ' .. label) or ('You have crafted a brick of ' .. label)

    local obj

    if propModel then
        local model = joaat(propModel)
        lib.requestModel(model, 5000)

        obj = CreateObject(model, propCoords.x, propCoords.y, propCoords.z, false, false, false)
        local modelRot = target.modelRot
        SetEntityRotation(obj, modelRot[1], modelRot[2], modelRot[3], 2, true)
        FreezeEntityPosition(obj, true)
        SetEntityAsMissionEntity(obj, true, true)
    end

    local success = lib.progressBar({
        duration = itemType == 'oz' and 15000 or 30000,
        label = progLabel,
        useWhileDead = false,
        canCancel = true,
        disable = {
            car = true,
            move = true,
            combat = true,
            mouse = false,
        },
        anim = {
            dict = 'anim@amb@business@coc@coc_unpack_cut@',
            clip = 'fullcut_cycle_v5_cokecutter',
        },
    })

    if obj and DoesEntityExist(obj) then
        DeleteEntity(obj)
    end

    if success then
        local giveItem = lib.callback.await('crp-drugs:server:craftDrugItem', false, strain, requiredBuds, itemGiven)

        if giveItem then
            lib.notify({
                description = notifyDesc,
                type = 'success',
            })
        end
    end
end


local function showBaggingOZsMenu(labType, targetIndex)
    local ozOptions = {}

    for _, v in ipairs(Config.Ozs) do
        ozOptions[#ozOptions + 1] = {
            title = v.label,
            description = 'Bag Oz of ' .. v.name,
            icon = "https://cfx-nui-ox_inventory/web/images/" .. v.itemGiven .. ".png",
            disabled = not hasEnoughBuds(v.strain, v.requiredBuds),
            onSelect = function()
                startCrafting(labType, targetIndex, v.propModel, v.name, v.strain, v.requiredBuds, v.itemGiven, 'oz')
            end,
        }
    end

    lib.registerContext({
        id = 'bag_ozs_menu',
        title = 'Bag OZs',
        menu = 'weed_lab_menu',
        options = ozOptions,
    })

    lib.showContext('bag_ozs_menu')
end

local function showCraftingBricksMenu(labType, targetIndex)
    local brickOptions = {}

    for _, v in ipairs(Config.Bricks) do
        brickOptions[#brickOptions + 1] = {
            title = v.label,
            description = 'Craft Brick of ' .. v.name,
            icon = "https://cfx-nui-ox_inventory/web/images/" .. v.itemGiven .. ".png",
            disabled = not hasEnoughBuds(v.strain, v.requiredBuds),
            onSelect = function()
                startCrafting(labType, targetIndex, v.propModel, v.name, v.strain, v.requiredBuds, v.itemGiven, 'brick')
            end,
        }
    end

    lib.registerContext({
        id = 'craft_bricks_menu',
        title = 'Craft Bricks',
        menu = 'weed_lab_menu',
        options = brickOptions,
    })

    lib.showContext('craft_bricks_menu')
end


local function openLabMenu(labType, targetIndex)
    if labType == 'weed' then
        lib.registerContext({
            id = 'weed_lab_menu',
            title = 'Weed Lab',
            options = {
                {
                    title = 'Bag OZs',
                    description = 'Bag your product into ounces',
                    onSelect = function()
                        showBaggingOZsMenu(labType, targetIndex)
                    end,
                },
                {
                    title = 'Craft Bricks',
                    description = 'Form bricks from your product',
                    onSelect = function()
                        showCraftingBricksMenu(labType, targetIndex)
                    end,
                },
            },
        })

        lib.showContext('weed_lab_menu')
    elseif labType == 'coke' then
        TriggerEvent('crp-drugs:client:openCokeLabMenu')
    elseif labType == 'meth' then
        TriggerEvent('crp-drugs:client:openMethLabMenu')
    end
end

local function cancelDelivery()
    deliveryInProgress = false
    lib.notify({
        description = 'You have cancelled your delivery.',
        type = 'info',
    })

    TriggerEvent('crp-drugs:client:cancelDelivery')
end

local function openDeliveryMenu(labType)
    if labType == 'weed' then
        local menuOptions = {}

        if deliveryInProgress then
            table.insert(menuOptions, {
                title = 'Cancel current delivery',
                description = 'End your current delivery',
                onSelect = function()
                    cancelDelivery()
                end,
            })
        else
            menuOptions = {
                {
                    title = 'Oz Delivery',
                    description = 'Request Oz delivery',
                    disabled = not hasItem('oz') or deliveryInProgress,
                    onSelect = function()
                        if not clearedCooldown() then
                            lib.notify({
                                description = 'You recently requested a delivery...',
                                type = 'error',
                            })

                            return
                        end
                        
                        TriggerEvent('crp-drugs:client:requestDelivery', 'oz')
                        deliveryInProgress = true
                        lastDeliveryTime = GetGameTimer() / 1000
                    end,
                },
                {
                    title = 'Brick Delivery',
                    description = 'Request Brick delivery',
                    disabled = not hasItem('brick') or deliveryInProgress,
                    onSelect = function()
                        if not clearedCooldown() then
                            lib.notify({
                                description = 'You recently requested a delivery...',
                                type = 'error',
                            })

                            return
                        end

                        TriggerEvent('crp-drugs:client:requestDelivery', 'brick')
                        deliveryInProgress = true
                        lastDeliveryTime = GetGameTimer() / 1000
                    end,
                }
            }
        end

        lib.registerContext({
            id = 'weed_delivery_menu',
            title = 'Weed Delivery',
            options = menuOptions,
        })

        lib.showContext('weed_delivery_menu')
    elseif labType == 'coke' then
        TriggerEvent('crp-drugs:client:openCokeDeliveryMenu')
    elseif labType == 'meth' then
        TriggerEvent('crp-drugs:client:openMethDeliveryMenu')
    end
end

local function setupLab(zoneId, labType)
    boxTargets[zoneId] = boxTargets[zoneId] or {}

    local targets = Config.LabTargets[labType]
    if targets then
        for targetIndex, v in pairs(targets) do
            if v.zone == zoneId then
                local id = exports.ox_target:addBoxZone({
                    coords = v.coords,
                    size = v.size,
                    rotation = v.rotation,
                    debug = false,
                    options = {
                        {
                            label = 'Open Lab Menu',
                            icon = v.icon,
                            distance = 2.0,
                            onSelect = function()
                                openLabMenu(labType, targetIndex)
                            end
                        }
                    }
                })

                boxTargets[zoneId][#boxTargets[zoneId] + 1] = id
            end
        end
    end

    local pedData = Config.LabPeds[labType]
    if pedData then
        for _, v in pairs(pedData) do
            if v.zone == zoneId then
                local model = v.model
                lib.requestModel(model, 5000)

                local ped = CreatePed(4, model, v.coords.x, v.coords.y, v.coords.z, v.coords.w, false, true)
                FreezeEntityPosition(ped, true)
                SetEntityInvincible(ped, true)
                SetBlockingOfNonTemporaryEvents(ped, true)
                SetModelAsNoLongerNeeded(model)

                labPeds[zoneId] = ped

                exports.ox_target:addLocalEntity(ped, {
                    {
                        label = 'Talk to Dealer',
                        icon = 'fas fa-dollar-sign',
                        distance = 2.0,
                        onSelect = function()
                            openDeliveryMenu(labType)
                        end,
                    },
                })

                break
            end
        end
    end
end


local function removeLab(zoneId)
    if boxTargets[zoneId] then
        for _, targetId in ipairs(boxTargets[zoneId]) do
            exports.ox_target:removeZone(targetId)
        end

        boxTargets[zoneId] = nil
    end

    local ped = labPeds[zoneId]
    if ped and DoesEntityExist(ped) then
        DeleteEntity(ped)
    end

    labPeds[zoneId] = nil
end


AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    Wait(2000) 
    
    for k, v in pairs(Config.LabZones) do
        lib.zones.sphere({
            coords = v.coords,
            radius = v.radius,
            onEnter = function()
                setupLab(k, v.type)
            end,
            onExit = function()
                removeLab(k)
            end,
            debug = false,
        })
    end
end)

AddEventHandler('onResourceStart', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    
    for k, v in pairs(Config.LabZones) do
        lib.zones.sphere({
            coords = v.coords,
            radius = v.radius,
            onEnter = function()
                setupLab(k, v.type)
            end,
            onExit = function()
                removeLab(k)
            end,
            debug = false,
        })
    end
end)

AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    
    for k, _ in pairs(Config.LabZones) do
        removeLab(k)
    end
end)