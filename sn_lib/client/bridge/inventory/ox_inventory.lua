if Config.inventory ~= 'ox_inventory' then return end
local ox_inventory = exports.ox_inventory

function getAllItems()
    return ox_inventory:Items()
end

function hasItem(item, count)
    return ox_inventory:Search('count', item) >= count
end

function openStash(stash)
    ox_inventory:openInventory('stash', stash.id)
end

function openShop(id, shop)
    ox_inventory:openInventory('shop', {type=id})
end