--------------------------------------------
-- FUNCTIONS TO SET/GET PLAYERS CLOTHES ----
--------------------------------------------

function getPlayerClothes(cb)
    if Config.Clothing.clothingScript == "skinchanger" then
        TriggerEvent('skinchanger:getSkin', function(skin)
            local filtered = filterClothingParts(skin)
            cb(filtered)
        end)
    elseif Config.Clothing.clothingScript == "illenium-appearance" or Config.Clothing.clothingScript == "17mov_CharacterSystem" then
        cb(exports['illenium-appearance']:getPedComponents(PlayerPedId()))
    elseif Config.Clothing.clothingScript == "fivem-appearance" then
        cb(exports['fivem-appearance']:getPedComponents(PlayerPedId()))
    elseif Config.Clothing.clothingScript == "rcore_clothing" then
        local playerClothing = exports['rcore_clothing']:getPlayerClothing()
        cb(playerClothing)
    elseif Config.Clothing.clothingScript == "crm-appearance" then
        local playerClothing = exports['crm-appearance']:crm_get_ped_clothing(PlayerPedId())
        cb(playerClothing)
    end
end

function setPlayerClothes(clothing)
    if Config.Clothing.clothingScript == "skinchanger" then
        TriggerEvent('skinchanger:getSkin', function(currentSkin)
            for k,v in pairs(clothing) do currentSkin[k] = v end
            TriggerEvent('skinchanger:loadClothes', currentSkin)
        end)
    elseif Config.Clothing.clothingScript == "illenium-appearance" or Config.Clothing.clothingScript == "17mov_CharacterSystem" then        
        exports['illenium-appearance']:setPedComponents(PlayerPedId(), clothing)
    elseif Config.Clothing.clothingScript == "fivem-appearance" then
        exports['fivem-appearance']:setPedComponents(PlayerPedId(), clothing)
    elseif Config.Clothing.clothingScript == "rcore_clothing" then
        exports['rcore_clothing']:setPedSkin(PlayerPedId(), clothing)
    elseif Config.Clothing.clothingScript == "crm-appearance" then
        exports['crm-appearance']:crm_set_ped_clothing(PlayerPedId(), clothing)
    end
end
--------------------------------------------------
-- FUNCTION TO FILTER ONLY CLOTHES FROM SKIN. ----
--------------------------------------------------

function filterClothingParts(skin)
    local clothing = {}
    local clothingKeys = {
        "tshirt_1", "tshirt_2",
        "torso_1", "torso_2",
        "arms", "arms_2",
        "pants_1", "pants_2",
        "shoes_1", "shoes_2",
        "decals_1", "decals_2",
        "mask_1", "mask_2",
        "bproof_1", "bproof_2",
        "chain_1", "chain_2",
        "bags_1", "bags_2",
        "helmet_1", "helmet_2",
        "glasses_1", "glasses_2"
    }
    for _, key in pairs(clothingKeys) do
        if skin[key] then clothing[key] = skin[key] end
    end
    return clothing
end

---------------------------------------------------------------
-- OPEN MENU FUNCTION / this is called when user press 'e' ----
---------------------------------------------------------------

function openCloakRoom(orgId)
    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then
            if orgId then
                if playerOrganisationData.jobId ~= orgId then
                return print('not yours organization.')
                end
            end
            
            if Config.Clothing.clothingScript == "tgiann_clothing" then 
                TriggerEvent("tgiann-clothing:openOutfitStash", "organisationClothes")
            else
                openOXClothing()
            end
        end
    end
end

--------------------------------------------------
-- COMMAND TO PRINT YOUR CURRENT OUTFIT IN F8 ----
--------------------------------------------------

RegisterCommand('getMyOutfit', function()
    getPlayerClothes(function(outfit)
        print(json.encode(outfit))
    end)
end)