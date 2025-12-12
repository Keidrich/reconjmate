if Config.inventory ~= 'qs-inventory' then return end

function getAllItems()
    return exports['qs-inventory']:GetItemList()
end

function hasItem(item, count)
    local has = exports['qs-inventory']:Search(item)
    return has and has >= count or 0
end

function openStash(stash)
    TriggerServerEvent('inventory:server:OpenInventory', 'stash', 'Stash_'..stash.id, stash)
    TriggerEvent('inventory:client:SetCurrentStash', 'Stash_'..stash.id)
end

function openShop(id, shop)
    for i, item in pairs(shop.items) do shop.items[i].amount = 999 shop.items[i].slot = i end
    TriggerServerEvent('inventory:server:OpenInventory', 'shop', 'Itemshop_'..id, shop)
end