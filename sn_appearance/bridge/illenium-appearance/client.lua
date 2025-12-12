
---================== [[ EVENTS ]] ==================---

RegisterNetEvent('illenium-appearance:client:openJobOutfitsMenu', function(data)
    
end)

RegisterNetEvent('illenium-appearance:client:openOutfitMenu', function()
    TriggerEvent('sn_appearance:client:openMenu', 'outfitMenu')
end)

RegisterNetEvent("illenium-appearance:client:openClothingShopMenu", function(isPedMenu)
    if type(isPedMenu) == "table" then isPedMenu = false end
    if isPedMenu then
        TriggerEvent('sn_appearance:client:openMenu', 'pedmenu')
    else
        TriggerEvent('sn_appearance:client:openMenu', 'clothing')
    end
end)

RegisterNetEvent("illenium-appearance:client:OpenBarberShop", function()
    TriggerEvent('sn_appearance:client:openMenu', 'barber')
end)

RegisterNetEvent("illenium-appearance:client:OpenTattooShop", function()
    TriggerEvent('sn_appearance:client:openMenu', 'tattoo')
end)

RegisterNetEvent("illenium-appearance:client:OpenSurgeonShop", function()
    TriggerEvent('sn_appearance:client:openMenu', 'surgeon')
end)

RegisterNetEvent("illenium-appearance:client:reloadSkin", reloadSkin)

RegisterNetEvent("illenium-appearance:client:ClearStuckProps", clearStuckProps)

---================== [[ EXPORTS ]] ==================---

local function exportHandler(exportName, func)
    AddEventHandler(('__cfx_export_illenium-appearance_%s'):format(exportName), function(setCB)
        setCB(func)
    end)
end

exportHandler('setPedAppearance', function(ped, appearance)
    return setAppearance(appearance, ped)
end)

exportHandler('getPedModel', getPedModel)
--[[
exportHandler("getPedComponents", getPedComponents)
exportHandler("getPedProps", getPedProps)
exportHandler("getPedHeadBlend", getPedHeadBlend)
exportHandler("getPedFaceFeatures", getPedFaceFeatures)
exportHandler("getPedHeadOverlays", getPedHeadOverlays)
exportHandler("getPedHair", getPedHair)
exportHandler("getPedAppearance", getPedAppearance)

exportHandler("setPlayerModel", setPlayerModel)
exportHandler("setPedHeadBlend", setPedHeadBlend)
exportHandler("setPedFaceFeatures", setPedFaceFeatures)
exportHandler("setPedHeadOverlays", setPedHeadOverlays)
exportHandler("setPedHair", setPedHair)
exportHandler("setPedEyeColor", setPedEyeColor)
exportHandler("setPedComponent", setPedComponent)
exportHandler("setPedComponents", setPedComponents)
exportHandler("setPedProp", setPedProp)
exportHandler("setPedProps", setPedProps)
exportHandler("setPlayerAppearance", setPlayerAppearance)
exportHandler("setPedAppearance", setPedAppearance)
exportHandler("setPedTattoos", setPedTattoos)]]