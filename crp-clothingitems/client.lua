local NONE_DRAWABLE = 0

local gangCombos = { male = {}, female = {} }

local EQUIP_RULES = {
    { item = 'gang_chain', comp = 7 },
    { item = 'gang_flag', comp = 8 },
    { item = 'mc_vest', comp = 9 },
}

local propEmotes = {
    ['mask'] = {
        Off = { dict = 'mp_masks@standard_car@ds@', anim = 'put_on_mask', duration = 600 },
        On  = { dict = 'mp_masks@standard_car@ds@', anim = 'put_on_mask', duration = 600 },
    },
    ['hat'] = {
        Off = { dict = 'missheist_agency2ahelmet', anim = 'take_off_helmet_stand', duration = 1000 },
        On  = { dict = 'mp_masks@standard_car@ds@', anim = 'put_on_mask', duration = 600 },
    },
    ['flag'] = {
        Off = { dict = 'clothingtie', anim = 'try_tie_positive_a', duration = 3000 },
        On  = { dict = 'clothingtie', anim = 'try_tie_positive_a', duration = 3000 },
    },
    ['shoes'] = {
        Off = { dict = 'random@domestic', anim = 'pickup_low', duration = 1200 },
        On  = { dict = 'random@domestic', anim = 'pickup_low', duration = 1200 },
    }
}

local function sexKey(ped)
    return (GetEntityModel(ped) == GetHashKey('mp_m_freemode_01')) and 'male' or 'female'
end

local function playAnim(ped, dict, anim, duration)
    lib.playAnim(ped, dict, anim, 8.0, 8.0, duration, 49, 0.0, false, 0, false)
end

local function savePlayerAppearance()
    local appearance = exports['illenium-appearance']:getPedAppearance(cache.ped)
    if appearance then
        TriggerServerEvent('illenium-appearance:server:saveAppearance', appearance)
    end
end

local function setComponentByIndex(ped, compIndex, id, texture)
    SetPedComponentVariation(ped, compIndex, id, texture, 0)
end

local function clearComponentByIndex(ped, compIndex)
    SetPedComponentVariation(ped, compIndex, NONE_DRAWABLE, 0, 0)
end

local function findRuleByItem(itemName)
    if not itemName then return nil end
    for _, r in ipairs(EQUIP_RULES) do
        if r.item == itemName then return r end
    end
    return nil
end

local function reconcileAll()
    local ped = cache.ped
    if not ped or not DoesEntityExist(ped) then return end

    local sex = sexKey(ped)
    local known = gangCombos[sex] or {}

    local knownKey = {}
    for _, c in ipairs(known) do
        knownKey[('%d:%d'):format(c.id or -1, c.texture or -1)] = true
    end

    for _, rule in ipairs(EQUIP_RULES) do
        local compIndex = rule.comp
        local id = GetPedDrawableVariation(ped, compIndex)
        if id and id ~= NONE_DRAWABLE then
            local tex = GetPedTextureVariation(ped, compIndex)
            local k = ('%d:%d'):format(id, tex)
            if knownKey[k] then
                local filter = (sex == 'male') and {
                clothes_male_id  = id,
                clothes_male_txt = tex
                } or {
                clothes_female_id  = id,
                clothes_female_txt = tex
                }

                local count = exports.ox_inventory:GetItemCount(rule.item, filter, false) or 0
                if count <= 0 then
                    clearComponentByIndex(ped, compIndex)
                    savePlayerAppearance()
                end
            end
        end
    end
end

lib.callback.register('crp-clothingitems:client:fetchPlayerClothing', function(slotKey, slotType)
    if not slotKey and not slotType then return false end
    if not propEmotes[slotType] then return false end

    local ped = cache.ped
    if not ped or not DoesEntityExist(ped) then return false end

    local slotId, slotTex
    local data = {}

    if slotType ~= 'hat' then
        slotId = GetPedDrawableVariation(ped, slotKey)
        if slotId == NONE_DRAWABLE then
        lib.notify({ type = 'error', description = 'You are not wearing that item.' })
        return false
        end
        slotTex = GetPedTextureVariation(ped, slotKey)

        local found = false
        for _, v in pairs(gangCombos[sexKey(ped)]) do
            if v.id == slotId and v.texture == slotTex then
                found = true
                break
            end
        end

        if found then
            lib.notify({ type = 'error', description = 'You cannot remove this item with a command.' })
            return false
        end
    else
        slotId = GetPedPropIndex(ped, slotKey)
        if slotId == -1 then
        lib.notify({ type = 'error', description = 'You are not wearing that item.' })
        return false
        end
        slotTex = GetPedPropTextureIndex(ped, slotKey)
    end

    data.id = slotId
    data.texture = slotTex
    data.gender = sexKey(ped)

    local emote = propEmotes[slotType].Off
    playAnim(ped, emote.dict, emote.anim, emote.duration)
    Wait(emote.duration)

    if slotType ~= 'hat' then
        SetPedComponentVariation(ped, slotKey, NONE_DRAWABLE, 0, 0)
    else
        ClearPedProp(ped, slotKey)
    end

    savePlayerAppearance()
    return data
end)

RegisterNetEvent('crp-clothingitems:client:toggleClothing', function(data, isMc)
    local ped = cache.ped
    if not ped or not DoesEntityExist(ped) then return end

    local cfg = (sexKey(ped) == 'male') and data.male or data.female
    if not cfg then return end

    local compIndex = data.slotKey
    if not compIndex and data.item then
        local r = findRuleByItem(data.item)
        if r then compIndex = r.comp end
    end
    compIndex = compIndex or (isMc and 9 or 7)

    local compId, compTex = cfg.id, cfg.texture
    if compId == NONE_DRAWABLE then
        lib.notify({ type = 'error', description = 'This item is not configured for your character\'s gender.' })
        return
    end

    local currId = GetPedDrawableVariation(ped, compIndex)
    local currTex = GetPedTextureVariation(ped, compIndex)
    local isSame = (currId == compId and currTex == compTex)

    playAnim(ped, 'clothingtie', 'try_tie_positive_a', 3000)
    Wait(3000)

    if isSame then
        clearComponentByIndex(ped, compIndex)
    else
        setComponentByIndex(ped, compIndex, compId, compTex)
    end

    savePlayerAppearance()
end)

RegisterNetEvent('crp-clothingitems:client:putOnClothing', function(slotKey, slotId, texture, gender, itemName)
    local ped = cache.ped
    if not ped or not DoesEntityExist(ped) then return end

    local isCorrectGender = sexKey(ped) == gender
    if not isCorrectGender then
        lib.notify({ type = 'error', description = 'This item does not match your character\'s gender.' })
        return
    end

    local emote = propEmotes[itemName].On
    playAnim(ped, emote.dict, emote.anim, emote.duration)
    Wait(emote.duration)

    if itemName == 'hat' then
        SetPedPropIndex(ped, slotKey, slotId, texture, true)
    else
        SetPedComponentVariation(ped, slotKey, slotId, texture, 0)
    end

    savePlayerAppearance()
end)

-- RegisterNetEvent('QBCore:Client:OnPlayerLoaded', function()
--     RequestModel(Config.ChainPedModel)
--     while not HasModelLoaded(Config.ChainPedModel) do Wait(1) end

--     local chainPedCoords = Config.ChainPedLocation
--     local gangMcClothingCoords = Config.GangMcClothingLocation

--     local chainPed = CreatePed(4, Config.ChainPedModel, chainPedCoords.x, chainPedCoords.y, chainPedCoords.z, chainPedCoords.w, false, true)
--     FreezeEntityPosition(chainPed, true)
--     SetEntityInvincible(chainPed, true)
--     SetBlockingOfNonTemporaryEvents(chainPed, true)
--     TaskStartScenarioInPlace(chainPed, "WORLD_HUMAN_CLIPBOARD", 0, true)

--     local clothingPed = CreatePed(4, Config.ChainPedModel, gangMcClothingCoords.x, gangMcClothingCoords.y, gangMcClothingCoords.z, gangMcClothingCoords.w, false, true)
--     FreezeEntityPosition(clothingPed, true)
--     SetEntityInvincible(clothingPed, true)
--     SetBlockingOfNonTemporaryEvents(clothingPed, true)
--     TaskStartScenarioInPlace(clothingPed, "WORLD_HUMAN_CLIPBOARD", 0, true)

--     SetModelAsNoLongerNeeded(Config.ChainPedModel)

--     exports.ox_target:addLocalEntity(chainPed, {
--         label = "Clothing Items Vendor",
--         name = "clothing_items_vendor",
--         icon = "fa-solid fa-tshirt",
--         distance = 2.0,
--         event = "crp-clothingitems:client:openShop",
--     })

--     exports.ox_target:addLocalEntity(clothingPed, {
--         label = "Gang & MC Clothing",
--         name = "gang_mc_clothing",
--         icon = "fa-solid fa-tshirt",
--         distance = 2.0,
--         event = "crp-clothingitems:client:openClothingShop",
--     })

--     local gCombos = lib.callback.await('crp-clothingitems:server:fetchGangClothing', false)
--     if gCombos then gangCombos = gCombos end

--     CreateThread(function()
--         for _ = 1, 10 do
--         Wait(400)
--         if cache.ped and DoesEntityExist(cache.ped) then
--             reconcileAll()
--             break
--         end
--         end
--     end)
-- end)


AddEventHandler('crp-clothingitems:client:openShop', function()
    lib.registerContext({
        id = 'chain_items_shop',
        title = 'Gang Chain Shop',
        options = {
            {
                title = 'Syndicate Chain',
                description = 'Chain worn by members of the Syndicate gang.',
                event = 'crp-clothingitems:client:buyClothing',
                args = { gang = 'syndicate', clothingType = 'gang_chain', bossGrade = 3 }
            },
            {
                title = 'BSK Chain',
                description = 'Chain worn by members of the BSK gang.',
                event = 'crp-clothingitems:client:buyClothing',
                args = { gang = 'bsk', clothingType = 'gang_chain', bossGrade = 3 }
            },
        }
    })

    lib.showContext('chain_items_shop')
end)

AddEventHandler('crp-clothingitems:client:openClothingShop', function()
    lib.registerContext({
        id = 'gang_mc_clothing_shop',
        title = 'Gang & MC Clothing Shop',
        options = {
            {
                title = 'Lost MC Kutte',
                description = 'A Lost MC Kutte.',
                event = 'crp-clothingitems:client:buyClothing',
                args = { gang = 'lostmc', clothingType = 'mc_vest', bossGrade = 3 }
            },
            {
                title = 'Ballas Gang Flag',
                description = 'A Ballas gang flag.',
                event = 'crp-clothingitems:client:buyClothing',
                args = { gang = 'ballas', clothingType = 'gang_flag', bossGrade = 3 }
            },
        }
    })

    lib.showContext('gang_mc_clothing_shop')
end)

AddEventHandler('crp-clothingitems:client:buyClothing', function(data)
    if not data or not data.gang then return end
    TriggerServerEvent('crp-clothingitems:server:buyClothing', data.gang, data.clothingType, data.bossGrade)
end)

AddEventHandler('ox_inventory:updateInventory', function(_)
    reconcileAll()
end)
