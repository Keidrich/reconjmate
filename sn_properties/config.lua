Config = {}

Config.debug = false
Config.lang = 'en' -- en/es/fr/de/pt/nl or add your own json file to locales
Config.currency = 'USD' -- USD, EUR, GBP, JPY ect..
Config.garage = 'jg-advancedgarages' -- options: ak47_garage, cd_garage, codem_garage, jg-advancedgarages, okokGarage, qb-garages, qbx_garages, qs-advancedgarages, rcore_garage, zerio-garage, sn_garages, mythic-vehicles, auto
Config.logoutOption = true -- adds the option to logout when 3rd eyeing beds
Config.uploadToAPI = true -- uploads the property images to api rather than keeping them in the web folder (MAKE SURE SN_LIB HAS YOUR MEDIA TOKEN)

Config.realtorJobs = { -- (realtorNeeded being true) what job is needed to sell houses
	realestate = true,
}

Config.housingCommand = 'housing'
Config.panelCommand = 'panel'
Config.decorateCommand = 'decorate'

Config.scfurniture = { --- screenshot furniture command
	command = 'scfurniture',
	help = {
		main = 'Generate Furniture Images',
		model = 'Model',
	},
	restricted = 'group.admin'
}

Config.creator = {
	addOnRestart = false, -- Wait until restart before adding the new houses (KEEP ON IF YOUR SERVER HAS A LOT OF PLAYERS)
	permissionNeeded = 'job', -- job, or admin
	permissions = {
		--['command'] = true,
		--['jobName'] = 0,
		['realestate'] = 0,
	}
}

Config.motorhomes = {
	disableUnowned = false, -- if false people can enter unowned motorhomes
	updateMinimap = true, -- if false the minimap wont be updated while in the motorhome should impove performance
	crashEfect = true, -- use crash effect? (if motorhome crashes the players inside will have an effect)
	minCrashSpeed = 30, -- if crashEfect is true what is the minimum speed a crash can have an effect
	models = {
		['camper'] = 'sn_trailershell',
		['journey'] = 'sn_trailershell',
		['journey2'] = 'sn_trailershell',
	}
}

Config.properties = {
	maxProperties = 20, -- how many properties are players able to own?
	maxKeyholders = 5, -- how many players can be on the house panel (does not include owner)
	maxDecoratingDistance = 20.0, -- while in decorating how far can the player noclip
	furnitureSellBackPercent = 0.75, -- when selling placed furniture how much money you get back from the original value 1.0 being 100% 0.5 = 50%
	allowSellBack = true, -- if true players can sell their properties back to the bank
	sellBackPercent = 0.5, -- when selling property how much money you get back from the original value 1.0 being 100% 0.5 = 50%
	canSellAuctionHouses = true, -- if false players will not be able to sell back houses they won from an auction if true when they sell it back the auction will start at the base price not the bought price
	emptySoldHouse = false, -- When the player sells the house or the house gets repossessed  the old house furniture will be deleted
	limitStorages = false, -- true will limit the amount of storages properties can have to the ones listed bellow
	maxStorage = {
		small = {
			slots = 50,
			weight = 200000,
		},
		medium = {
			slots = 50,
			weight = 200000,
		},
		large = {
			slots = 50,
			weight = 200000,
		}
	},
}

Config.buying = {
	allowMortgage = true, -- Allow players to mortgage properties meaning do payments to buy said property...
	interestRate = 5, -- % Interest rate per payment (not per year)
	downPayment = 20, -- Downpayment % needed before buying
	gracePeriod = 4, -- Amount of days before the house gets taken if late on rent/mortgage payments
	auctionDuration = 24 * 3, -- In hours how long should property auctions last 24 * 3 = 3 days after being created
	minAuctionIncrease = 1000, -- Players will need to bid this amount over the current highest to prevent people from just biding 1 more 
	paymentIntervals = {
	  --['id'] = {hours, max duration amount (used for mortgaging only)},
	  	['Daily'] = {24, 10},
		['Weekly'] = {168, 10},
		['Monthly'] = {730, 10},
	},
	requireRealtor = false, -- false = people can buy houses by themselves/true = people require a realtor to purchase a home
	percentToRealtor = 0.25, -- (realtorNeeded being true) 1.0 being 100% 0.25 being 25% what % cut goes to the realtor
	percentToBusiness = 0.0, -- 1.0 being 100% 0.0 being 0% what % cut goes to the realtorJob business
	viewProperties = vector4(241.25, -1379.06, 32.74, 122.98) -- adds a place in the world you can veiew the properties for sale
}

Config.doors = {
	dynamicDoors = true, -- -- needs setr game_enableDynamicDoorCreation "true" in cfg
	playAnimation = true, -- plays an animation then locking/unlocking a door
	showNotification = true, -- shows lock/unlock notification
	showSprite = true, -- shows [E] text on door
	useThirdEye = false, --  if true it will override showSprite
	previewing = 'realtor' -- options: anyone, realtor, none (anyone = unowned houses will be unlocked, realtor = only realtors can unlock/lock unowned houses)
}

Config.defaultStorage = {
	label = 'Storage', 
	slots = 25,
	maxweight = 100000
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

Config.propertyRobbing = {
	enabled = false,
	requireOwnerOnline = false,  -- if true the owner of the property must be online for the house to be able to be robbed
	notifyOwner = true, -- if true the player will get a notification if the house is being broken into
	doors = {
		itemRequired = {'lockpick', 'advancedlockpick'}, -- itemName or {itemname, itemname2} can also be nil for no item required
		minigame = function() -- minigame to unlock doors
			Wait(500)
			if SNLib.hasItem('advancedlockpick') then
				return exports.ox_lib:skillCheck({'easy', 'easy', 'easy'}, {'w', 'a', 's', 'd'})
			else
				return exports.ox_lib:skillCheck({'hard', 'hard', 'hard'}, {'w', 'a', 's', 'd'})
			end
		end,
		onFail = function() -- runs if a player fails to do the minigame

		end
	},
	stashes = {
		enabled = true,
		itemRequired = {'lockpick', 'advancedlockpick'}, -- itemName or {itemname, itemname2} can also be nil for no item required
		minigame = function() -- minigame to unlock stashes (this cant return the item used so you can use SNLib.hasItem(item, count) to check if player has an item)
			Wait(500)
			if SNLib.hasItem('advancedlockpick') then 
				return exports.ox_lib:skillCheck({'easy', 'easy', 'easy'}, {'w', 'a', 's', 'd'})
			else
				return exports.ox_lib:skillCheck({'hard', 'hard', 'hard'}, {'w', 'a', 's', 'd'})
			end
			return false
		end,
		onFail = function() -- runs if a player fails to do the minigame
			
		end
	},
}

Config.blips = {
	owned = {
		label = 'House',
		sprite = 40,
		size = 0.7,
		color = 50,
	},
	for_sale = {
		show = false, -- if true properties for sale will be displayed on the map
		label = 'House For Sale',
		sprite = 374,
		size = 0.7,
		color = 43,
	}
}

garageScripts = {
	'ak47_garage',
	'cd_garage',
	'codem_garage',
	'jg-advancedgarages',
	'okokGarage',
	'qb-garages',
	'qbx_garages',
	'qs-advancedgarages',
	'rcore_garage',
	'zerio-garage',
	'sn_garages',
	'mythic-vehicles',
}

if Config.garage == 'auto' then
	for _, resource in ipairs(garageScripts) do
		if GetResourceState(resource):find('start') then
			Config.garage = resource
			break
		end
	end
end