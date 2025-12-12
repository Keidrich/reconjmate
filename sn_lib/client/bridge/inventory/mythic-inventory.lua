if Config.inventory ~= 'mythic' then return end

AddEventHandler('Core:Shared:Ready', function()
	exports['mythic-base']:RequestDependencies('sn_lib', {'Inventory'}, function(error)
		if #error > 0 then
			return
		end
		MInventory = exports['mythic-base']:FetchComponent('Inventory')
	end)
end)

function hasItem(item, count)
    return MInventory.Check.Player:HasItem(item, count)
end