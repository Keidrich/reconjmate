Config = {}

Config.debug = false
Config.lang = 'en'
Config.currency = 'USD' -- USD, EUR, GBP, JPY ect..
Config.logoutOption = true -- Allow players to logout using props with with logout option

Config.commands = {
	starterFurniture = {
		enabled = true,
		command = 'starterFurniture',
		help = 'Save the current furniture as default',
		restricted = 'group.admin'
	}
}

Config.creator = {
    command = 'createApartment', -- WIP DONT USE
    help = 'Create a new apartment',
    restricted = 'group.admin'
}

Config.blip = {
	starterApartment = {
		sprite = 475,
		color = 43,
		size = 0.7,
	},
    normal = {
		sprite = 475,
		color = 43,
		size = 0.7,
	}
}

Config.doors = {
	dynamicDoors = true, -- -- needs setr game_enableDynamicDoorCreation "true" in cfg
	playAnimation = true, -- plays an animation then locking/unlocking a door
	showNotification = true, -- shows lock/unlock notification
	showSprite = true, -- shows [E] text on door
	useThirdEye = false, --  if true it will override showSprite
}

Config.apartments = {
    furnitureSellBackPercent = 0.75, -- when selling placed furniture how much money you get back from the original value 1.0 being 100% 0.5 = 50%
}

Config.defaultStorage = {
	label = 'Storage', 
	slots = 50,
	maxweight = 500000
}

Config.defaultStorageLimit = {
	label = 'Storage',
    slots = 50,
	maxweight = 500000
}

Config.policeRaids = {
	enabled = true,
	jobs = {
	  --jobName = minimum rank
		['police'] = 2,
	},
	notifyOwner = true, -- if true the player will get a notification if the house is being broken into
	doors = {
		itemRequired = 'police_stormram', -- itemName or {itemname, itemname2} can also be nil for no item required
		minigame = function()
			Wait(500)
			return exports.ox_lib:skillCheck({'easy', 'easy', 'easy'}, {'w', 'a', 's', 'd'})
		end,
		onFail = function() -- runs if a player fails to do the minigame
			-- dispatch code here maybe?
		end
	},
	stashes = {
		itemRequired = 'WEAPON_CROWBAR', -- itemName or {itemname, itemname2} can also be nil for no item required
		minigame = function() -- minigame to unlock stashes (this cant return the item used so you can use SNLib.hasItem(item, count) to check if player has an item)
			Wait(500)
			return exports.ox_lib:skillCheck({'easy', 'easy', 'easy'}, {'w', 'a', 's', 'd'})
		end,
		onFail = function() -- runs if a player fails to do the minigame
			-- dispatch code here maybe?
		end
	},
}