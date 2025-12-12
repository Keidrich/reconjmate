---================== [[ EVENTS ]] ==================---

RegisterNetEvent('qb-clothing:client:loadOutfit', setAppearance)
RegisterNetEvent('qb-clothing:client:loadPlayerClothing', setAppearance)

RegisterNetEvent('qb-clothing:client:openMenu', function()
    TriggerEvent('sn_appearance:client:openMenu', 'pedmenu')
end)

RegisterNetEvent('qb-clothing:client:openOutfitMenu', function()
    TriggerEvent('sn_appearance:client:openMenu', 'outfitMenu')
end)

RegisterNetEvent('qb-clothes:client:CreateFirstCharacter', function()
    local QBCore = exports['qb-core']:GetCoreObject()
    local ped = PlayerPedId()
    local startCoords = GetEntityCoords(ped)
    local coords = Config.newCharacterCoords
    SetEntityCoords(ped, coords) 
    SetEntityHeading(ped, coords.w)
    Wait(1000)
    QBCore.Functions.GetPlayerData(function(plrData)
        if not plrData then plrData = {charinfo={gender='male'}} end
        setAppearance(Config.startupClothing[plrData.charinfo.gender == 1 and 'female' or 'male'])
        inCreator = true
        DoScreenFadeIn(500)
        while not IsScreenFadedIn() do Wait(0) end
        openMenu(function(changed, appearance)
            inCreator = false
            saveAppearance(appearance)
            SetEntityCoords(PlayerPedId(), startCoords.x, startCoords.y, startCoords.z)
        end, {
            label = 'Character Creator',
            categories = { 'peds', 'face', 'faceFeatures', 'skin', 'hair', 'makeup', 'clothing', 'accessories'},
            charge = 0,
            canLeave = false,
            bucket = true,
            coords = coords,
        })
    end)
end)

---================== [[ EXPORTS ]] ==================---

local function exportHandler(exportName, func)
    AddEventHandler(('__cfx_export_qb-clothing_%s'):format(exportName), function(setCB)
        setCB(func)
    end)
end

exportHandler('reloadSkin', reloadSkin)

exportHandler('IsCreatingCharacter', function()
    return inCreator
end)

-- getOutfits wtf is this??