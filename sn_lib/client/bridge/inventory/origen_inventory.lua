if Config.inventory ~= 'origen_inventory' then return end
local origen_inventory = exports.origen_inventory

function hasItem(item, count)
    return origen_inventory:Search('count', item) >= count
end

function openStash(stash)
    origen_inventory:openInventory('stash', stash.id)
end