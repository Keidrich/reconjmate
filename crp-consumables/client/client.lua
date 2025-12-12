local alcoholCount, drugCount, consuming, cancelled = 0, 0, false, false
local Props = {}
Consumables, Emotes = {}, {}

local function pairsByKeys(t)
    if not t then
        print("^1Error^7: ^3Nil ^2table recieved for ^3pairsByKeys^7(), ^2setting to ^7{} ^2to prevent break^7")
        t = {}
    end

    local keys = {}
    for key in pairs(t) do
        keys[#keys + 1] = key
    end
    table.sort(keys)

    local index = 0
    return function()
        index = index + 1
        local key = keys[index]
        return key, t[key]
    end
end

AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    -- Wait until statebag exists, then trigger local handler
    CreateThread(function()
        while not GlobalState.jimConsumableItems do Wait(100) end
		local newConsumables = GlobalState.jimConsumableItems
        while not GlobalState.jimConsumableEmotes do Wait(100) end
        local newEmotes = GlobalState.jimConsumableEmotes
        Consumables = newConsumables
        Emotes = newEmotes
    end)
end)

-- Handlers to recieve global statebag data from the server
AddStateBagChangeHandler("jimConsumableItems", nil, function(bagName, key, value, _unused)
    if type(value) == "table" then
        local newItemCount = 0
        for k in pairsByKeys(value) do
            if not Consumables[k] then
                newItemCount += 1
            end
        end
        Consumables = value
    end
end)

AddStateBagChangeHandler("jimConsumableEmotes", nil, function(bagName, key, value, _unused)
    if type(value) == "table" then
        local newEmoteCount = 0
        for k in pairsByKeys(value) do
            if not Emotes[k] then
                newEmoteCount += 1
            end
        end
        Emotes = value
    end
end)


local function fadeInEnt(ent, duration)
    if not DoesEntityExist(ent) then return end
    duration = duration or 500 -- in ms
    local fadeSteps = 20
    local stepTime = duration / fadeSteps

    SetEntityAlpha(ent, 0, false)
    SetEntityVisible(ent, true, false)
    SetEntityLocallyInvisible(ent) -- sometimes helps prevent "pop-in" in early frames

    for i = 1, fadeSteps do
        Wait(stepTime)
        local newAlpha = math.floor((i / fadeSteps) * 255)
        SetEntityAlpha(ent, newAlpha, false)
    end

    -- Restore full visibility
    ResetEntityAlpha(ent)
end

local function keyGen()
    local charset = {
        "q","w","e","r","t","y","u","i","o","p",
        "a","s","d","f","g","h","j","k","l",
        "z","x","c","v","b","n","m",
        "Q","W","E","R","T","Y","U","I","O","P",
        "A","S","D","F","G","H","J","K","L",
        "Z","X","C","V","B","N","M",
        "1","2","3","4","5","6","7","8","9","0"
    }
    local GeneratedID = ""
    for i = 1, 3 do
        GeneratedID = GeneratedID..charset[math.random(1, #charset)]
    end
    return GeneratedID
end

local function toModelHash(model)
    return type(model) == "string" and joaat(model) or model
end

local function loadModel(model)
    local m = toModelHash(model)
    if not IsModelValid(m) then
        print(("^1ERROR^7: ^2Model^7 - '^6%s^7' ^2does not exist in server"):format(model))
        return
    end
    local budget = 500
    while not HasModelLoaded(m) and budget > 0 do
        RequestModel(m)
        Wait(0)
        budget -= 1
    end
    if not HasModelLoaded(m) then
        print(("^3LoadModel^7: ^2Timed out loading model ^7'^6%s^7'"):format(model))
    end
end

local function makeProp(data, freeze, synced, fade)
    loadModel(data.prop)
    local prop = CreateObject(data.prop, data.coords.x, data.coords.y, data.coords.z-1.03, synced and synced or false, synced and synced or false, false)
    SetEntityHeading(prop, (data.coords.w or 0) + 180.0)
    FreezeEntityPosition(prop, freeze or false)
    SetModelAsNoLongerNeeded(data.prop)
    Props[keyGen()..keyGen()] = prop
    if fade ~= false then
        SetEntityAlpha(prop, 0, false)
        CreateThread(function()
            fadeInEnt(prop)
        end)
    end
    
    return prop
end

local function destroyProp(entity)
    if entity then
        if IsEntityAttachedToEntity(entity, PlayerPedId()) then
            SetEntityAsMissionEntity(entity)
            DetachEntity(entity, true, true)
        end
        DeleteObject(entity)
    end
end

local function getItemLabel(itemName)
    local itemLabel = lib.callback.await("crp-consumables:server:fetchItemLabel", false, itemName)
    if itemLabel then
        return itemLabel
    end

    return itemName
end

local function cancelConsumable()
    cancelled = true
    consuming = false
    LocalPlayer.state.invBusy = false
    if lib.progressActive() then lib.cancelProgress() end
    TriggerServerEvent("crp-consumables:server:stopConsume")
end

RegisterNetEvent('qbx_core:client:playerLoggedOut', function() 
    for k, v in pairs(Props) do
        DeleteObject(Props[k])
    end

    Props = {}
end)

RegisterNetEvent("crp-consumables:Consume", function(itemName)
    if not Consumables[itemName] then return end
    local consumable = Consumables[itemName]

    local count = exports.ox_inventory:Search('count', itemName)
    if count < 1 then return end
    
    local requiredItem = consumable and consumable.requiredItem or nil

    if requiredItem then
        local reqCount = exports.ox_inventory:Search('count', requiredItem)
        if reqCount < 1 then return end
    end

    LocalPlayer.state.invBusy = true
    local Player = cache.ped
    local pedCoords = GetEntityCoords(Player)
	local emote = Emotes[consumable.emote] or Emotes["crisps"]
    if isAnimal then        --- Animal ped adjustments
        local presets = {
            ["default"] = {
                propPlacement = { 0.0, 0.25, -0.04, 0.0, 0.0, 0.0, },
                propPlacement2 = { 0.0, 0.25, -0.02, 0.0, 0.0, 0.0, }
            },
            [`a_c_rabbit_01`] = {
                propPlacement = { 0.0, 0.37, -0.15, 0.0, 0.0, 0.0, },
                propPlacement2 = { 0.0, 0.37, -0.13, 0.0, 0.0, 0.0, }
            },
            [`a_c_rat`] = {
                propPlacement = { 0.0, 0.25, -0.04, 0.0, 0.0, 0.0, },
                propPlacement2 = { 0.0, 0.25, -0.02, 0.0, 0.0, 0.0, }
            },
            [`a_c_crow`] = {
                propPlacement = { 0.0, 0.25, 0.02, 0.0, 0.0, 0.0, },
                propPlacement2 = { 0.0, 0.25, 0.04, 0.0, 0.0, 0.0, }
            },
        }

        local model = GetEntityModel(Player)
        local isCat = (isCat() or model == `ft-raccoon`) and (model ~= `ft-sphynx`)
        local isDog, bigDog = isDog()
        if isDog and model == `a_c_coyote` then isDog = false end
        local isCoyote = (model == `ft-sphynx` or model == `a_c_coyote`)
        if model == `ft-capmonkey2` then isDog = true end

        local propPlacement, propPlacement2 = { 0.0, 0.37, -0.19, 0.0, 0.0, 0.0, }, { 0.0, 0.37, -0.17, 0.0, 0.0, 0.0, }
        if isDog then
            if bigDog or isCoyote then
                propPlacement = { 0.0, 0.53, -0.39, 0.0, 0.0, 0.0, } propPlacement2 = { 0.0, 0.53, -0.37, 0.0, 0.0, 0.0, }
            else
                propPlacement = { 0.0, 0.33, -0.28, 0.0, 0.0, 0.0, } propPlacement2 = { 0.0, 0.33, -0.26, 0.0, 0.0, 0.0, }
            end
        end
        if not isCat and not isDog then
            propPlacement = presets[model] and presets[model].propPlacement or presets["default"].propPlacement
            propPlacement2 = presets[model] and presets[model].propPlacement2 or  presets["default"].propPlacement
        end

        emote = {
            "creatures@pug@move", "nill", "",
            AnimationOptions = {
                EmoteLoop = true,
                Prop = "v_res_tt_bowl",
                PropBone = 64081,
                PropPlacement = propPlacement,
                SecondProp = Emotes[consumable.emote].AnimationOptions.Prop or nil,
                SecondPropBone = Emotes[consumable.emote].AnimationOptions.Prop and 64081 or nil,
                SecondPropPlacement = Emotes[consumable.emote].AnimationOptions.Prop and propPlacement2 or nil,
            },
        }
    end

	local animDict, anim = tostring(emote[1]), tostring(emote[2])
	local model, model2, bone, bone2, drugeffect, stress
	local P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12 = table.unpack({0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0}) -- Default placement coord cariable
	local type = consumable.type or ""
    local string = "Using "
    local canRun = consumable.canRun
    local stats = consumable.stats
    local time = consumable.time or { 5000, 6000 }
    local heal = consumable.heal or 0
    local armor = consumable.armor or 0

    if armor > 0 and (GetPedArmour(Player) >= 100) then
        lib.notify({
            title = "Consumable",
            description = "Your armor is already full.",
            type = "error",
        })

        cancelled = false
        consuming = false
        LocalPlayer.state.invBusy = false
        TriggerServerEvent("crp-consumables:server:stopConsume")
        return
    end

    if heal > 0 and (GetEntityHealth(Player) >= 200) then
        lib.notify({
            title = "Consumable",
            description = "Your health is already full.",
            type = "error",
        })

        cancelled = false
        consuming = false
        LocalPlayer.state.invBusy = false
        TriggerServerEvent("crp-consumables:server:stopConsume")
        return
    end

    if stats.hunger and stats.hunger > 0 and (LocalPlayer.state.hunger >= 100) then
        lib.notify({
            title = "Consumable",
            description = "You are not hungry right now.",
            type = "error",
        })

        cancelled = false
        consuming = false
        LocalPlayer.state.invBusy = false
        TriggerServerEvent("crp-consumables:server:stopConsume")
        return
    end

    if stats.thirst and stats.thirst > 0 and (LocalPlayer.state.thirst >= 100) then
        lib.notify({
            title = "Consumable",
            description = "You are not thirsty right now.",
            type = "error",
        })
        cancelled = false
        consuming = false
        LocalPlayer.state.invBusy = false
        TriggerServerEvent("crp-consumables:server:stopConsume")
        return
    end

    if emote.AnimationOptions.Prop then
		model = emote.AnimationOptions.Prop
		bone = GetPedBoneIndex(Player, emote.AnimationOptions.PropBone)
		P1, P2, P3, P4, P5, P6 = table.unpack(emote.AnimationOptions.PropPlacement)
        if emote.AnimationOptions.SecondProp then
            model2 = emote.AnimationOptions.SecondProp
            bone2 = GetPedBoneIndex(Player, emote.AnimationOptions.SecondPropBone)
            P7, P8, P9, P10, P11, P12 = table.unpack(emote.AnimationOptions.SecondPropPlacement)
        end
    end

    if type == "drink" or type == "alcohol" then
        string = "Drinking "
    elseif type == "food" then
        string = "Eating "
    elseif type == "smoke" then
        string = "Smoking "
    elseif type == "pack" then
        string = "Opening "
    end

    if consuming then
        cancelled = true
        LocalPlayer.state.invBusy = false
        if lib.progressActive() then lib.cancelProgress() end
		consuming = not consuming
		return
	end
	--Emote Stuff
    local InVehicle = IsPedInAnyVehicle(Player, true)

    MovementType = 0 -- Default movement type

    if InVehicle == 1 then
        MovementType = 51
    elseif emote.AnimationOptions then
        if emote.AnimationOptions.EmoteMoving then
            MovementType = 51
        elseif emote.AnimationOptions.EmoteLoop then
            MovementType = 1
        elseif emote.AnimationOptions.EmoteStuck then
            MovementType = emote.AnimationOptions.EmoteMoving and 50 or 2
        elseif emote.AnimationOptions.EmoteMoving == false then
            MovementType = 0
        end
    end

    CreateThread(function()
        local progress = lib.progressBar({
            duration = time,
            label = string..getItemLabel(itemName).."...",
            useWhileDead = false,
            allowRagdoll = true,
            allowSwimming = true,
            allowFalling = true,
            canCancel = false,
            disable = {
                car = false,
                move = false,
                combat = true,
            },
            anim = {
                dict = animDict,
                clip = anim,
                flags = MovementType,
            },
        })

        consuming = false

        if not progress then
            cancelled = true
            LocalPlayer.state.invBusy = false
            TriggerServerEvent("crp-consumables:server:stopConsume")
        end
    end)

	consuming = true

    CreateThread(function()
        --Prop Spawning
        if model then
            if IsModelValid(model) == 1 then
                attachProp = makeProp({ prop = model, coords = vec4(pedCoords.x, pedCoords.y, pedCoords.z, 0.0)}, 1, 1, true)
                AttachEntityToEntity(attachProp, Player, bone, P1, P2, P3, P4, P5, P6, true, true, false, true, 1, true)
                if model2 then
                    if IsModelValid(model2) == 1 then
                        attachProp2 = makeProp({ prop = model2, coords = vec4(pedCoords.x, pedCoords.y, pedCoords.z, 0.0)}, 1, 1)
                        AttachEntityToEntity(attachProp2, Player, bone2, P7, P8, P9, P10, P11, P12, true, true, false, true, 1, true)
                    else
                        print("^5Debug^7: ^3PropSpawn^7: ^2Second prop model isn't valid/found^7.")
                    end
                end
                while consuming do Wait(50) end
                if DoesEntityExist(attachProp) then
                    destroyProp(attachProp)
                    attachProp = nil
                end
                if DoesEntityExist(attachProp2) then
                    destroyProp(attachProp2)
                    attachProp2 = nil
                end
            else
                print("^5Debug^7: ^3PropSpawn^7: ^2Prop model isn't valid/found^7.")
            end
        end
    end)

	while consuming do
        if time <= 0 then
            consuming = false
        end

        if (IsControlJustPressed(0, 21) and not canRun) or IsControlJustPressed(0, 202) then
            consuming = false
            cancelled = true
            LocalPlayer.state.invBusy = false
            if lib.progressActive() then lib.cancelProgress() end
            TriggerServerEvent("crp-consumables:server:stopConsume")
        end
        Wait(0)
	end

    if IsEntityPlayingAnim(Player, animDict, anim, 3) then
		StopEntityAnim(Player, anim, animDict, 1.0)
    end

	if not cancelled then
        if heal > 0 then
            stats.health = heal
        end
        if armor > 0 then
            stats.armor = armor
        end
        TriggerServerEvent("crp-consumables:server:finishConsume", stats)
        if stats.thirst and stats.thirst ~= 0 then
            LocalPlayer.state.thirst = LocalPlayer.state.thirst + stats.thirst
        end
        if stats.hunger and stats.hunger ~= 0 then
            LocalPlayer.state.hunger = LocalPlayer.state.hunger + stats.hunger
        end
		if heal and heal ~= 0 then
            local pedHealth = GetEntityHealth(Player)
            SetEntityHealth(Player, pedHealth + heal)
        end
		if armor and armor ~= 0 then
            local pedArmor = GetPedArmour(Player)
            SetPedArmour(Player, pedArmor + armor)
        end
		if type == "alcohol" then
            alcoholCount = alcoholCount + 1
            if alcoholCount > 1 and alcoholCount <= 4 then
                TriggerEvent("evidence:client:SetStatus", "alcohol", 5, 15)
            elseif alcoholCount >= 4 then
                TriggerEvent("evidence:client:SetStatus", "heavyalcohol", 10, 40)
                CreateThread(function()
                    AlienEffect()
                end)
            end
            if stats.canOD and alcoholCount >= 5 then
                SetEntityHealth(Player, GetEntityHealth(Player) - math.random(5, 10))
            end
        end
		if type == "drug" then
            if itemName == "joint" then
                TriggerEvent("evidence:client:SetStatus", "redeyes", 5)
            end
            drugCount = drugCount + 1
            if drugCount > 3 and drugCount < 7 then
                if itemName == "joint" then
                    TriggerEvent("evidence:client:SetStatus", "weedsmell", 10)
                end
            elseif drugCount >= 7 then
                CreateThread(function()
                    AlienEffect()
                end)
            end
            if stats.canOD and drugCount >= 4 then
                SetEntityHealth(Player, GetEntityHealth(Player) - math.random(5, 10))
            end
        end
        if stats then
            if stats.screen then -- Screen effect activation
                local statFunctions = {
                    ["turbo"] = TurboEffect,
                    ["focus"] = FocusEffect,
                    ["rampage"] = RampageEffect,
                    ["weed"] = WeedEffect,
                    ["trevor"] = TrevorEffect,
                    ["nightvision"] = NightVisionEffect,
                    ["thermal"] = ThermalEffect,
                }
                if statFunctions[stats.screen] then
                    CreateThread(function()
                        statFunctions[stats.screen]()
                    end)
                end
            end
            if stats.effect then
                local effectTable = {
                    ["heal"] = function(stats)
                        CreateThread(function()
                            HealEffect({(tonumber(stats.time) or 10000), (stats.amount or 6)})
                        end)
                    end,
                    ["stamina"] = function(stats)
                        CreateThread(function()
                            StaminaEffect({(tonumber(stats.time) or 10000), (stats.amount or 6)})
                        end)
                    end, 
                }

                if effectTable[stats.effect] then
                    effectTable[stats.effect](stats)
                end
            end
            if stats.widepupils then
                TriggerEvent("evidence:client:SetStatus", "widepupils", 10)
            end
		end
	end
	cancelled = false
	consuming = false
    LocalPlayer.state.invBusy = false
end)

CreateThread(function()
    while true do
        Wait(10)
        if alcoholCount > 0 then
            Wait(1000 * 60 * 15)
            alcoholCount -= 1
        else
            Wait(1000)
        end
        if drugCount > 0 then
            Wait(1000 * 60 * 15)
            drugCount -= 1
        else
            Wait(1000)
        end
	end
end)

AddEventHandler('onResourceStop', function()
    StopEffects()

    for k, v in pairs(Props) do
        destroyProp(Props[k])
    end
end)