Config = {}

Config.Blips = true

Config.AllowVehicleReturn = true -- Enable or disable returning rented vehicles
Config.ReturnRewardEnabled = true -- Enable or disable return rewards

Config.RentalLocations = {
    {
        rentalID = "delperro",               -- unique ID
        coords = vec3(-1506.7657, -439.9843, 35.5919),
        debug = false,
        spawnCoords = vec4(-1510.2772, -431.7015, 35.4421, 82.3194),
        entityType = "prop",                 -- Options: "prop", "ped"
        entityModel = "lmn_car_rental_call", -- Model for ped or prop
        heading = 120.0,                     -- Heading for spawned entity
        blip = {
            enabled = true,                  -- Enable/disable this blip individually
            sprite = 225,
            color = 38,
            scale = 0.6,
            name = "Car Rental"
        },
        vehicles = {
            { displayName = "Blista", spawnName = "blista", type = "Sports",  price = 500, returnReward = 200 },
            { displayName = "Premier", spawnName = "premier", type = "Sports",  price = 500, returnReward = 200 },
            { displayName = "Faggio", spawnName = "faggio2", type = "Moped",  price = 250, returnReward = 125 },
            { displayName = "Cavalcade", spawnName = "cavalcade2", type = "SUV",  price = 500, returnReward = 200 }
        }
    },
    {
        rentalID = "lsia",               -- unique ID
        coords = vec3(-1035.29, -2683.0, 14.08),
        debug = false,
        spawnCoords = vec4(-1039.66, -2679.58, 13.83, 328.75),
        entityType = "prop",                 -- Options: "prop", "ped"
        entityModel = "lmn_car_rental_call", -- Model for ped or prop
        heading = 336.02,                    -- Heading for spawned entity
        blip = {
            enabled = true,                  -- Enable/disable this blip individually
            sprite = 225,
            color = 38,
            scale = 0.6,
            name = "Car Rental"
        },
        vehicles = {
            { displayName = "Blista", spawnName = "blista", type = "Sports",  price = 500, returnReward = 200 },
            { displayName = "Premier", spawnName = "premier", type = "Sports",  price = 500, returnReward = 200 },
            { displayName = "Faggio", spawnName = "faggio2", type = "Moped",  price = 250, returnReward = 125 },
            { displayName = "Cavalcade", spawnName = "cavalcade2", type = "SUV",  price = 500, returnReward = 200 }
        }
    },
    {
        rentalID = "vespucci",               -- unique ID
        coords = vec3(106.41, -1083.85, 29.19),
        debug = false,
        spawnCoords = vec4(107.97, -1079.38, 28.59, 338.09),
        entityType = "prop",                 -- Options: "prop", "ped"
        entityModel = "lmn_car_rental_call", -- Model for ped or prop
        heading = 340.1,                     -- Heading for spawned entity
        blip = {
            enabled = true,                  -- Enable/disable this blip individually
            sprite = 225,
            color = 38,
            scale = 0.6,
            name = "Car Rental"
        },
        vehicles = {
            { displayName = "Blista", spawnName = "blista", type = "Sports",  price = 500, returnReward = 200 },
            { displayName = "Premier", spawnName = "premier", type = "Sports",  price = 500, returnReward = 200 },
            { displayName = "Faggio", spawnName = "faggio2", type = "Moped",  price = 250, returnReward = 125 },
            { displayName = "Cavalcade", spawnName = "cavalcade2", type = "SUV",  price = 500, returnReward = 200 }
        }
    }
}

Config.GiveRentalPaperwork = true -- Enable or disable rental paperwork item
Config.InventorySystem = "ox_inventory" -- Options: "ox_inventory", "qb-inventory", "custom"

Config.Interaction = {
    Type = "ox_target", -- Options: "ox_target", "qb-target", "3dtext"
    Icon = "fa-solid fa-car", 
    -- 3D Text Settings
    TextDistance = 2.0, -- Distance to show 3D text
    Key = "E", -- Key to interact with 3D text
}

Config.UseFuel = true -- Enable or disable fuel system
Config.FuelLevel = 100 -- 0-100
Config.BoatNoFuel = true -- If true, boats won't consume fuel

Config.KeyGiveSide = "server"  -- Options: "server" or "client"
Config.KeySystem = "Renewed-Vehiclekeys"


function SendTextMessage(msg)
    lib.notify({title = 'Info', description = msg, type = 'info'})
end

Config.Text = {
	['target_lable'] = 'Open Rent',
    ['target_lable_r'] = 'Return Vehicle',
    ['target_lable_3dtext'] = '[E] Rent / [R] Return',
    ['car_rented'] = 'You have successfully rented a vehicle.',
    ['no_money'] = 'You don\'t have enough money!',
    ['s_returned'] = 'Vehicle returned successfully!',
    ['w_returned'] = 'This is not your rented vehicle!',
    ['e_returned'] = 'You are not in a vehicle!',
    ['d_returned'] = 'Returning vehicles is disabled.',
    ['rew_returned'] = 'You returned your vehicle and received $',
}
