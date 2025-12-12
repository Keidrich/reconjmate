function formatStoredItem(item)
    local format = nil
    if Config.inventory == 'ox_inventory' then
        local itemFormat = [[
    ["%s"] = {
        label = "%s",
        weight = %s,
        description = "%s"
    },
]]
        format = (itemFormat):format(item.name, item.label, item.weight, item.description)
    elseif Config.inventory == 'qb-inventory' or Config.inventory == 'qb-inventory_old' or Config.inventory == 'qs-inventory' or Config.inventory == 'origen_inventory' or Config.inventory == 'codem-inventory' then
        local itemFormat = "    ['%s'] = {['name'] = '%s', ['label'] = '%s', ['weight'] = %s, ['type'] = 'item', ['image'] = '%s', ['unique'] = false, ['useable'] = true, ['shouldClose'] = true, ['combinable'] = nil, ['description'] = '%s'},\n"
        format = (itemFormat):format(item.name, item.name, item.label, item.weight, item.name..'.png', item.description)
    elseif Config.inventory == 'mythic' then
        local itemFormat = [[
    {
		name = %s,
		label = %s,
        description = %s,
		price = 0,
		isUsable = true,
		isRemoved = false,
		isStackable = true,
		type = 7,
		rarity = 1,
		closeUi = true,
		metalic = false,
		weight = %s,
	},
]]
        format = (itemFormat):format(item.name, item.label, item.description, item.weight)
    end
    return format
end

function disableInventory(boolean)
    LocalPlayer.state.invBusy = boolean -- ox_inventory
    LocalPlayer.state.invHotkeys = not boolean -- ox_inventory
    LocalPlayer.state.inv_busy = boolean -- qb-inventory
    LocalPlayer.state.canUseWeapons = not boolean
    if Config.inventory == 'qs-inventory' then
        exports['qs-inventory']:setInventoryDisabled(boolean) -- qs-inventory
    end
end