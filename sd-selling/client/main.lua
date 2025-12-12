local locale = SD.Locale.T -- Variable to abbreviate the locale function/translation
local isPlayerInZone = not Config.EnableZones and true or false -- Variable to track if the player is in a zone
local pedSpawnToggle = false -- Variable to track if the player is requesitng peds to be spawned
local entityCache = {} -- Table to cache entity data
local soldEntities = {} -- Table to cache entities that have had drugs sold to.
local stolenDrugs = {} -- Table to cache stolen drugs
local rejectedEntities = {} -- Table to cache rejected entities
local drugLabels = {} -- Table to track the labels of the drugs from the zone
local alignControl = {isAligning = false, isAligned = false} -- Table to control entity and player alignment
local playerSales = { count = 0, timestamp = 0} -- Table to store the amount of items a player sells and the timestamp of his initial first sale.
local copCount = 0 -- Variable to store the amount of cops online
local ox_target = GetResourceState('ox_target') == 'started' -- Variable to check if ox_target is running
local currentZoneName = nil -- Zone name for the delivery

local strainMulti = {
    ['OG_Kush'] = 1.0,
    ['Gelato'] = 1.1,
    ['Blue_Dream'] = 1.2,
    ['Northern_Lights'] = 1.3,
    ['Grandaddy_Purple'] = 1.4,
    ['Pineapple_Express'] = 1.5
}

CreateThread(function()
    for _, zone in pairs(Config.Zones) do
        for drugName, drugData in pairs(zone.Drugs or {}) do
            if not drugLabels[drugName] then
                drugLabels[drugName] = {
                    Label = drugData.Label or drugName,
                    Icon = drugData.Icon or 'fas fa-question-circle'
                }
            end
        end
    end
end)

-- On Player Load, retrieve the cop count from the server
RegisterNetEvent('sd_bridge:onPlayerLoaded', function()
    SD.Callback('sd-selling:server:getCopCount', false, function(copAmount)
       copCount = copAmount
    end)
end)

-- Event that gets triggered from the server to set the cop count
RegisterNetEvent('sd-selling:client:setCopCount', function(copAmount)
    copCount = copAmount
end)

RegisterNetEvent('sd-selling:client:policeAlert', function()
    local ped = cache.ped
    local pedCoords = GetEntityCoords(ped)
    local area = GetLabelText(GetNameOfZone(pedCoords.x, pedCoords.y, pedCoords.z))

    local dispatchData = {
        title = "Suspicious Handoff",
        code = "10-34",
        description = "An individual was spotted handing over suspicious items.",
        location = area,
        sound = "dispatch", 
        x = pedCoords.x,
        y = pedCoords.y,
        z = pedCoords.z,
        type = "Alert", -- or "Call"
        blip = {
            radius = 25.0,
            sprite = 161,
            color = 1,
            scale = 1.2,
            length = 5 -- in minutes
        },
        jobs = {
            police = true,
        }
    }

    TriggerServerEvent('kartik-mdt:server:sendDispatchNotification', dispatchData)
end)

--- Function to increment the player's sales count by one.
local IncrementSales = function()
    playerSales.count = playerSales.count + 1
end

--- Function to check if the current time is allowed for selling drugs in a zone.
--- @param zoneID any The ID of the zone.
--- @param level number The player's current level.
local IsTimeAllowed = function(zoneID, level)
    local levelData = Config.Levels[level]
    if not levelData.TimeRequirement.Enable then
        return true
    end

    local hour = GetClockHours()
    local allowedTime = levelData.TimeRequirement.AllowedTime

    if allowedTime.From > allowedTime.To then
        return hour >= allowedTime.From or hour < allowedTime.To
    else
        return hour >= allowedTime.From and hour < allowedTime.To
    end
end

--- Function to clean up after an interaction.
--- Stops aligning and clears tasks for the player and the entity.
--- @param entity any The entity to clean up.
local CleanUp = function(entity)
    ClearPedTasks(PlayerPedId())
    FreezeEntityPosition(PlayerPedId(), false)
    alignControl.isAligning = false
    Wait(1000)
    ClearPedTasks(entity)
    FreezeEntityPosition(entity, false)
end

RegisterNetEvent('sd-selling:client:cleanUp', CleanUp)

RegisterNetEvent('sd-dumpsters:client:removeTarget', function(currentZoneName)
    if currentZoneName then
        SD.Interaction.RemoveZone(currentZoneName)
        currentZoneName = nil
    end
end)

AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
end)

local StartSaleWithLevel = function(zoneID, entity, level, XP)
    local currentZone = Config.Zones[zoneID]

    if currentZone.LevelRestrict and currentZone.LevelRestrict.Enable and level < currentZone.LevelRestrict.Level then
        SD.ShowNotification(locale('notifications.level_too_low'), 'error')
        return
    end

    if not IsTimeAllowed(zoneID, level) then
        SD.ShowNotification(locale('notifications.no_drugs_time'), 'error')
        return
    end

    local levelData = Config.Levels[level]

    if rejectedEntities[entity] then
        SD.ShowNotification(locale('notifications.already_rejected'), 'error')
        return
    end

    if levelData.Rejection.Enable and math.random(100) <= levelData.Rejection.Chance then
        SD.ShowNotification(locale('notifications.buyer_rejection'), 'error')
        rejectedEntities[entity] = true
        CleanUp(entity)
        if levelData.Rejection.PoliceNotify.Enable and math.random(100) <= levelData.Rejection.PoliceNotify.Chance then
            TriggerEvent('sd-selling:client:policeAlert')
        end
        return
    end

    if currentZone.PoliceRequirement.Enable and copCount < currentZone.PoliceRequirement.Amount then
        SD.ShowNotification(locale('notifications.no_cops_on_duty'), 'error')
        return
    end

    local playerItems = {}
    local zone = Config.Zones[zoneID]

    if zone then
        for drugName, _ in pairs(zone.Drugs) do
            local itemAmount = SD.Inventory.HasItem(drugName)
            if itemAmount and itemAmount > 0 then
                playerItems[#playerItems + 1] = {name = drugName, amount = itemAmount}
            end
        end
    end

    if #playerItems == 0 then
        SD.ShowNotification(locale('notifications.no_drugs'), 'error')
        return
    end

    PedInteract(zoneID, playerItems, entity, level, XP)
end

--- Function to start the sale process in a zone with a given entity.
--- Checks various conditions before initiating the sale.
--- Only calls the player level callback if Config.EnableLevels is true.
--- @param zoneID any The ID of the zone.
--- @param entity any The entity to interact with.
local StartSale = function(zoneID, entity)
    StartSaleWithLevel(zoneID, entity, 1, 0)
end

--- Function to start the distance check thread for stolen drugs.
--- Deletes the entity and notifies the player if the entity moves too far.
--- @param entity any The entity to monitor.
local StartDistanceCheckThread = function(entity)
    CreateThread(function()
        while stolenDrugs[entity] do
            local playerCoords = GetEntityCoords(PlayerPedId())
            local entityCoords = GetEntityCoords(entity)
            local distance = #(playerCoords - entityCoords)
            
            if distance > 100.0 then
                DeleteEntity(entity)
                TriggerServerEvent('sd-selling:server:destroyStolenDrugs')
                stolenDrugs[entity] = nil
                SD.ShowNotification(locale('notifications.destroyed_drugs'), 'error')
                break
            end

            Wait(1000)
        end
    end)
end

--- Function to handle robbery scenarios.
--- Stores stolen drugs and starts the distance check thread.
--- @param drugName string The name of the drug.
--- @param quantity number The quantity of the drug.
--- @param entity any The entity being robbed.
local HandleRobbery = function(drugName, quantity, entity)
    SD.ShowNotification(locale('notifications.stolen_drugs'), 'error')
    TriggerServerEvent('sd-selling:server:storeStolenDrugs', drugName, quantity)
    stolenDrugs[entity] = {drugName = drugName, quantity = quantity}
    TaskReactAndFleePed(entity, PlayerPedId())
    ClearPedTasks(PlayerPedId())

    StartDistanceCheckThread(entity)

    SD.Target.AddTargetEntity(entity, {
        options = {
            {
                name = "retrieve_drugs",
                icon = 'fa-solid fa-hand-holding',
                label = locale('target.retrieve_drugs'),
                action = function(targetEntity)
                    if IsPedDeadOrDying(targetEntity, true) and stolenDrugs[targetEntity] then
                        local stolen = stolenDrugs[targetEntity]
                        if stolen then
                            local ped = PlayerPedId()
                            SD.LoadAnim("pickup_object")
                            TaskPlayAnim(ped, "pickup_object", "pickup_low", 8.0, -8.0, -1, 1, 0, false, false, false)
                            Wait(1500)
                            TriggerServerEvent('sd-selling:server:returnStolenDrugs')
                            stolenDrugs[targetEntity] = nil
                            ClearPedTasks(ped)
                            SD.ShowNotification(locale('notifications.retrieved_drugs'), 'success')
                        end
                    else
                        SD.ShowNotification(locale('notifications.buyer_not_incapacitated'), 'error')
                    end
                end,
                canInteract = function(targetEntity)
                    local ped = PlayerPedId()
                    if IsPedInAnyVehicle(ped, false) then
                        return false
                    end

                    return IsPedDeadOrDying(targetEntity, true) and stolenDrugs[targetEntity] ~= nil
                end
            }
        },
        distance = 3.0
    })
end

--- Function to cache entity data for a specific drug.
--- @param entity any The entity to cache data for.
--- @param drugName string The name of the drug.
--- @param data table The data to cache.
local CacheEntityData = function(entity, drugName, data)
    if not entityCache[entity] then
        entityCache[entity] = {}
    end
    entityCache[entity][drugName] = data
end

--- Variable to track the last robbery time globally.
local lastGlobalRobberyTime = 0

--- Function to handle the drug sale process.
--- Checks for item availability and handles potential robbery.
--- @param drugName string The name of the drug.
--- @param price number The price of the drug.
--- @param quantity number The quantity to sell.
--- @param zoneID any The ID of the zone.
--- @param entity any The entity to sell to.
--- @param level number The player's current level.
local HandleDrugSale = function(drugName, price, quantity, zoneID, entity, level)
    SD.Callback('sd-selling:server:hasItem', false, function(hasItem)
        if not hasItem then
            SD.ShowNotification(locale('notifications.not_enough_items'), 'error')
            CleanUp(entity)
            return
        end

        soldEntities[entity] = true

        local levelData = Config.Levels[level]
        local currentTime = GetGameTimer()
        local cooldownPeriod = (Config.RobberyCooldown.Period.Hour * 3600 + Config.RobberyCooldown.Period.Min * 60) * 1000

        if levelData.Robbery.Enable then
            local canRob = not Config.RobberyCooldown.Enable or (currentTime - lastGlobalRobberyTime > cooldownPeriod)

            if canRob and math.random(100) <= levelData.Robbery.Chance then
                if Config.RobberyCooldown.Enable then
                    lastGlobalRobberyTime = currentTime
                end

                PlayPedAmbientSpeechNative(entity, "GENERIC_SHOCKED_HIGH", "SPEECH_PARAMS_FORCE_SHOUTED_CLEAR")

                HandleRobbery(drugName, quantity, entity)
                return
            end
        end

        PlayPedAmbientSpeechNative(entity, "GENERIC_THANKS", "SPEECH_PARAMS_FORCE_NORMAL_CLEAR")
        PerformHandshakeAnimation(entity, PlayerPedId(), drugName, {price = price, quantity = quantity, zoneID = zoneID, levelData = levelData})
    end, drugName, quantity)
end

--- Function to align the player and entity before interaction.
--- Rotates both entities to face each other within a timeout period.
--- @param player any The player entity.
--- @param entity any The NPC entity.
--- @param timeout number The maximum time to wait for alignment.
--- @param zoneID any The ID of the zone.
--- @param playerItems table The items the player has.
--- @param level number The player's current level.
--- @param XP number The player's current XP.
local AlignPlayerAndEntity = function(player, entity, timeout, zoneID, playerItems, level, XP)
    alignControl.isAligning = true
    local startTime = GetGameTimer()

    CreateThread(function()
        while alignControl.isAligning do
            local currentTime = GetGameTimer()

            if currentTime - startTime > timeout then
                CleanUp(entity)
                SD.ShowNotification('There was an issue with the ped, try again!', 'error')
                FreezeEntityPosition(player, false)
                ClearPedTasks(PlayerPedId())
                break
            end

            local playerHeading = GetEntityHeading(player)
            local entityHeading = GetEntityHeading(entity)
            local playerCoords = GetEntityCoords(player)
            local entityCoords = GetEntityCoords(entity)

            local desiredPlayerHeading = GetHeadingFromVector_2d(entityCoords.x - playerCoords.x, entityCoords.y - playerCoords.y)
            local desiredEntityHeading = GetHeadingFromVector_2d(playerCoords.x - entityCoords.x, playerCoords.y - entityCoords.y)

            local alignmentTolerance = 20

            if math.abs(playerHeading - desiredPlayerHeading) > alignmentTolerance then
                TaskTurnPedToFaceCoord(player, entityCoords.x, entityCoords.y, entityCoords.z, -1)
            end

            if math.abs(entityHeading - desiredEntityHeading) > alignmentTolerance then
                TaskTurnPedToFaceCoord(entity, playerCoords.x, playerCoords.y, playerCoords.z, -1)
            end

            if math.abs(playerHeading - desiredPlayerHeading) <= alignmentTolerance and 
               math.abs(entityHeading - desiredEntityHeading) <= alignmentTolerance then
                alignControl.isAligning = false
                TaskStandStill(entity, -1)
                ShowSellDrugsMenu(zoneID, playerItems, entity, level, XP)
                break
            end
            Wait(100)
        end
    end)
end

--- Function to show the player's stats menu.
--- Retrieves stats from the server and displays them in a menu.
--- If no stats are available, displays a message indicating that.
--- Uses the preprocessed drug label and icon lookup table for better readability.
--- @param zoneID any The ID of the zone.
--- @param playerItems table The items the player has.
--- @param entity any The NPC entity.
--- @param level number The player's current level.
--- @param XP number The player's current XP.
ShowStatsMenu = function(zoneID, playerItems, entity, level, XP)
    SD.Callback('sd-selling:server:getPlayerStats', false, function(stats)
        if stats and next(stats) ~= nil then
            local statsOptions = {}

            for drugName, quantity in pairs(stats) do
                local drugInfo = drugLabels[drugName] or {Label = drugName, Icon = 'fas fa-question-circle'}
                local drugLabel = drugInfo.Label
                local drugIcon = drugInfo.Icon

                statsOptions[#statsOptions + 1] = {
                    title = drugLabel,
                    icon = drugIcon or 'fas fa-cannabis',
                    description = locale('stats_menu.drug_quantity', {quantity = quantity})
                }
            end

            statsOptions[#statsOptions + 1] = {
                title = locale('stats_menu.return'),
                icon = 'fas fa-arrow-left',
                description = locale('stats_menu.return_description'),
                onSelect = function()
                    ShowSellDrugsMenu(zoneID, playerItems, entity, level, XP)
                end
            }

            lib.registerContext({
                id = 'stats_menu',
                title = locale('stats_menu.title'),
                options = statsOptions,
                onExit = function()
                    CleanUp(entity)
                end
            })
            lib.showContext('stats_menu')
        else
            lib.registerContext({
                id = 'stats_menu_no_stats',
                title = locale('stats_menu.title'),
                options = {
                    {
                        title = locale('stats_menu.no_stats'),
                        description = locale('stats_menu.no_stats_description'),
                        disabled = true
                    },
                    {
                        title = locale('stats_menu.return'),
                        icon = 'fas fa-arrow-left',
                        description = locale('stats_menu.return_description'),
                        onSelect = function()
                            ShowSellDrugsMenu(zoneID, playerItems, entity, level, XP)
                        end
                    }
                },
                onExit = function()
                    CleanUp(entity)
                end
            })
            lib.showContext('stats_menu_no_stats')
        end
    end)
end

ShowSellDrugsMenu = function(zoneID, playerItems, entity, level, XP)
    local currentZone = Config.Zones[zoneID]
    local options = {}

    for drugName, drugData in pairs(currentZone.Drugs) do
        if not drugData.LevelRestrict.Enable or level >= drugData.LevelRestrict.Level then
            for _, playerItem in pairs(playerItems) do
                if playerItem.name == drugName then
                    local price, quantity
                    if entityCache[entity] and entityCache[entity][drugName] then
                        price = entityCache[entity][drugName].price
                        quantity = entityCache[entity][drugName].quantity
                    else
                        price = drugData.Price.Randomize and math.random(drugData.Price.Min, drugData.Price.Max) or drugData.Price.Base
                        quantity = drugData.Quantity.Randomize and math.random(drugData.Quantity.Min, drugData.Quantity.Max) or drugData.Quantity.Base
                        CacheEntityData(entity, drugName, {price = price, quantity = quantity})
                    end

                    local finalPrice = price
                    if Config.EnableLevels then
                        local levelData = Config.Levels[level]
                        finalPrice = math.floor(price * levelData.Multiplier + 0.5)
                    end
                    local priceIncrease = math.floor((finalPrice - price) + 0.5)

                    local metadata = {
                        { label = locale('context_metadata.buy_for'), value = priceIncrease > 0 and ('$' .. price .. ' (+ $' .. priceIncrease .. ')') or '$' .. price },
                        { label = locale('context_metadata.total_wants'), value = quantity .. 'x' },
                        { label = locale('context_metadata.total_sale'), value = '$' .. (finalPrice * quantity) }
                    }

                    options[#options + 1] = {
                        title = drugData.Label,
                        icon = drugData.Icon,
                        description = locale('context_menu.description', {amount = playerItem.amount, drugLabel = drugData.Label}),
                        metadata = metadata,
                        onSelect = function()
                            HandleDrugSale(drugName, finalPrice, quantity, zoneID, entity, level)
                        end
                    }
                end
            end
        end
    end

    if Config.Stats.Enable then
        options[#options + 1] = {
            title = locale('context_menu.stats_title2'),
            icon = 'fas fa-chart-bar',
            description = locale('context_menu.stats_description2'),
            onSelect = function()
                ShowStatsMenu(zoneID, playerItems, entity, level, XP)
            end
        }
    end

    options[#options + 1] = {
        title = locale('context_menu.cancel_title'),
        icon = 'fas fa-times',
        iconColor = 'red',
        description = locale('context_menu.cancel_description'),
        onSelect = function()
            CleanUp(entity)
        end
    }

    lib.registerContext({
        id = 'sell_drugs_menu',
        title = locale('context_menu.title'),
        options = options,
        onExit = function()
            CleanUp(entity)
        end
    })

    lib.showContext('sell_drugs_menu')
end

--- Function to interact with a ped in a zone.
--- Initiates alignment and shows the sell drugs menu if conditions are met.
--- @param zoneID any The ID of the zone.
--- @param playerItems table The items the player has.
--- @param entity any The NPC entity.
--- @param level number The player's current level.
--- @param XP number The player's current XP.
PedInteract = function(zoneID, playerItems, entity, level, XP)
    local player = PlayerPedId()

    alignControl.isAligning = false

    if soldEntities[entity] then
        SD.ShowNotification(locale('notifications.already_bought'), 'error')
        return
    end

    SD.Callback('sd-selling:server:checkZoneCooldown', false, function(isZoneNotOnCooldown)
        if not isZoneNotOnCooldown then
            SD.ShowNotification(locale('notifications.zone_cooldown'), 'error')
            return
        end

        AlignPlayerAndEntity(player, entity, 6000, zoneID, playerItems, level, XP)
    end, zoneID)
end

--- Function to perform handshake animation during drug sale.
--- Plays animations and handles the transaction.
--- @param entity any The NPC entity.
--- @param player any The player entity.
--- @param drugName string The name of the drug.
--- @param data table Additional data for the sale.
PerformHandshakeAnimation = function(entity, player, drugName, data)
    local animDict = Config.Animations.BuyerAccepts.animDict
    local animClip = Config.Animations.BuyerAccepts.animClip
    local drugModel = Config.Animations.BuyerAccepts.drugModel
    local drugPos = Config.Animations.BuyerAccepts.drugPos
    local drugRot = Config.Animations.BuyerAccepts.drugRot
    local cashModel = Config.Animations.BuyerAccepts.cashModel
    local cashPos = Config.Animations.BuyerAccepts.cashPos
    local cashRot = Config.Animations.BuyerAccepts.cashRot

    SD.LoadAnim(animDict)

    TaskGoToEntity(entity, player, -1, 1.0, 1.5, 1073741824.0, 0)
    Wait(1000)

    TaskStandStill(entity, -1)

    SD.LoadModel(drugModel, 500)
    SD.LoadModel(cashModel, 500)
    SD.LoadAnim(animDict, 500)

    FreezeEntityPosition(entity, true)
    FreezeEntityPosition(player, true)

    local drugObj = CreateObject(drugModel, 0.0, 0.0, 0.0, true, true, false)
    AttachEntityToEntity(drugObj, player, GetPedBoneIndex(player, 57005), drugPos.x, drugPos.y, drugPos.z, drugRot.x, drugRot.y, drugRot.z, true, true, false, true, 0, true)
    
    local cashObj = CreateObject(cashModel, 0.0, 0.0, 0.0, true, true, false)
    AttachEntityToEntity(cashObj, entity, GetPedBoneIndex(entity, 57005), cashPos.x, cashPos.y, cashPos.z, cashRot.x, cashRot.y, cashRot.z, true, true, false, true, 0, true)

    TaskPlayAnim(player, animDict, animClip, 8.0, -8.0, 2500, 49, 0, false, false, false)
    TaskPlayAnim(entity, animDict, animClip, 8.0, -8.0, 2500, 49, 0, false, false, false)
    Wait(3000)

    TriggerServerEvent('sd-selling:server:handleDrugSale', drugName, data, entity)
    IncrementSales()

    ClearPedTasks(PlayerPedId())
    FreezeEntityPosition(PlayerPedId(), false)
    DeleteObject(drugObj)
    DeleteObject(cashObj)
end

local AddZoneTarget = function(zoneId)
    local pedName = "zonePed" .. zoneId

    local lastInventoryCheck = 0
    local cachedHasItem = false

    local targetData = {
        name = pedName,
        icon = 'fa-solid fa-tablets',
        label = locale('target.sell_drugs'),
        distance = 2.5,
        canInteract = function(entity, distance, data)
            local pedModel = nil
            local ped = PlayerPedId()
            if IsPedInAnyVehicle(ped, false) then
                return false
            end
            if entity and DoesEntityExist(entity) then
                local success, result = pcall(GetEntityModel, entity)
                if success then
                    pedModel = result
                else
                    pedModel = false
                end
            end

            local currentTime = GetGameTimer()
            if currentTime - lastInventoryCheck > 2000 then
                cachedHasItem = false
                local zone = Config.Zones[zoneId]
                for drugName, drugData in pairs(zone.Drugs or {}) do
                    local itemCount = SD.Inventory.HasItem(drugName)
                    if itemCount and itemCount > 0 then
                        cachedHasItem = true
                        break
                    end
                end
                lastInventoryCheck = currentTime
            end

            if not cachedHasItem then
                return false
            end
            if not IsPedAPlayer(entity)
                and not IsPedDeadOrDying(entity, true)
                and not stolenDrugs[entity]
                and not IsEntityPositionFrozen(entity)
                and GetPedType(entity) ~= 28 then
                if pedModel == false then
                    return true
                else
                    return pedModel == nil or Config.BlacklistedPeds[pedModel] == nil
                end
            end

            return false
        end,
    }

    if ox_target then
        targetData.onSelect = function(data)
            StartSale(zoneId, data.entity)
        end
    else
        targetData.action = function(entity)
            StartSale(zoneId, entity)
        end
    end

    if ox_target then
        exports.ox_target:addGlobalPed({ targetData })
    else
        SD.Target.AddGlobalPed(pedName, {
            options = { targetData },
            distance = 2.5
        })
    end
end

if not Config.EnableZones then
    local zoneId = 1
    AddZoneTarget(zoneId)
else
    for zoneId, zoneConfig in pairs(Config.Zones) do
        SD.Points.New({
            coords = zoneConfig.Coords,
            distance = zoneConfig.Size,
            onEnter = function()
                isPlayerInZone = true
                AddZoneTarget(zoneId)
            end,
            onExit = function()
                isPlayerInZone = false
                if ox_target then
                    exports.ox_target:removeGlobalPed({ "zonePed" .. zoneId })
                else
                    SD.Target.RemoveGlobalPed("zonePed" .. zoneId)
                end
            end,
            debug = Config.Debug,
        })
    end
end
