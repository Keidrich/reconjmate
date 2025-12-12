function openWardrobe(job)
    if Config.appearance == 'qb-clothing' then
        TriggerEvent('qb-clothing:client:openOutfitMenu')
    elseif Config.appearance == 'illenium-appearance' then
        TriggerEvent('illenium-appearance:client:openOutfitMenu')
    elseif Config.appearance == 'fivem-appearance' then
        TriggerEvent('fivem-appearance:client:openOutfitMenu')
    elseif Config.appearance == 'codem-appearance' then
        TriggerEvent('codem-apperance:OpenWardrobe')
    elseif Config.appearance == 'raid_clothes' then
        TriggerEvent('raid_clothes:openmenu')
    elseif Config.appearance == 'sleek-clothestore' then
        exports['sleek-clothestore']:OpenWardrobe()
    elseif Config.appearance == 'rcore_clothes' then
        TriggerEvent('rcore_clothes:openOutfits')
    elseif Config.Wardrobe == 'rcore_clothing' then 
        TriggerEvent('rcore_clothing:openChangingRoom')
    elseif Config.appearance == 'ak47_clothing' then
        TriggerEvent('ak47_clothing:openOutfitMenu')
    elseif Config.appearance == 'sn_appearance' then
        TriggerEvent('sn_appearance:client:openMenu', job and {type = 'locker', job = job} or 'outfitMenu')
    elseif Config.appearance == 'tgiann_clothing' then
        TriggerEvent('tgiann-clothing:openOutfitMenu')
    end
end

function manageWorkOutfits(check)
    if Config.appearance == 'illenium-appearance' then
        if check then return true end -- keep this to for auto checking if your script has this
        TriggerEvent('illenium-appearance:client:OutfitManagementMenu', {type = 'Job'})
    elseif Config.appearance == 'fivem-appearance' then
        if check then return true end -- keep this to for auto checking if your script has this
        TriggerEvent('fivem-appearance:client:OutfitManagementMenu', {type = 'Job'})
    elseif Config.appearance == 'tgiann_clothing' then
        if check then return true end -- keep this to for auto checking if your script has this
        exports['tgiann_clothing']:manageOutfits({type = 'job'})
    end
    return false
end