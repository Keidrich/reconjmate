if Config.inventory ~= 'qb-inventory_old' then return end

function openStash(stash)
    if string.find(stash.id,'shop-') then stash.id = stash.id:gsub('shop-', '') end
    TriggerEvent('inventory:client:SetCurrentStash', stash.id)
    TriggerServerEvent('inventory:server:OpenInventory', 'stash', stash.id, stash)
end

function openShop(id, shop)
    for i, item in pairs(shop.items) do shop.items[i].amount = 999 shop.items[i].slot = i end
    TriggerServerEvent('inventory:server:OpenInventory', 'shop', id, shop)
end