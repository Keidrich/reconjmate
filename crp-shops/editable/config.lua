Config = {}

Config.Framework = "auto" -- qb, qbold, esx, esxold, custom, auto

--Config.ItemImageDict = "nui://qb-inventory/html/images/" -- for qb inventory (you can access item images from inventory)
Config.ItemImageDict = "nui://ox_inventory/web/images/" -- for ox inventory (you can access item images from inventory)
-- Config.ItemImageDict = "./img/items/" -- for savana-shopsv2 (you can access item images from img/items folder)

Config.Interact = "ox_target" -- qb-target - ox_target or drawtext
Config.InteractKey = "E"

Config.CategoryNames = { --category labels
    ["food"] = "Foods",
    ["drink"] = "Drinks",
    ["miscellaneous"] = "Misc",
    ["other"] = "Others",
    ["health"] = "Health",
    ["supplies"] = "Supplies",
    ["equipment"] = "Equipment",
    ["blackmarket"] = "Black Market",
    ["sclass"] = "S Class",
    ["aclass"] = "A Class",
    ["bclass"] = "B Class",
    ["cclass"] = "C Class",
    ["dclass"] = "D Class",
    ["ingredients"] = "Ingredients",
    ["electronics"] = "Electronics",
    ["mechanics"] = "Equipment",
    ["melee"] = "Melee",
    ["aweapon"] = "Weapons",
    ["bahamamamasingredients"] = "Ingredients",
    -- Police
    ["weapon"] = "Weapon",
    ["ammunation"] = "Ammunation",
    ["pdequipment"] = "Equipment",
    ["lonewolfstore"] = "Lonewolf Store",
    ["bushstore"] = "Bushweed",
    ["courtequipment"] = "Court Equipment",
}

Config.reqLicense = true
Config.licenseItem = 'weaponlicense'
Config.requiredLicenseforItem = {
    'weapon_x45',
}
Config.WeaponTimeout = 86400 -- 24 hours in seconds (86400 seconds = 24hrs)

Config.Products = {
    ["food"] = {
        ["sandwich"] = { label = "Sandwich", price = 100 },
        ["twerks_candy"] = { label = "Twerks Candy", price = 75 },
        ["snikkel_candy"] = { label = "Snikkel Candy", price = 75 },
    },
    ["miscellaneous"] = {
        ["fertilizer"] = { label = "Fertilizer", price = 25 },
        ["wateringcan"] = { label = "Watering Can", price = 75 },
        ["lockpick"] = { label = "Lockpick", price = 150 },
        ["binoculars"] = { label = "Binoculars", price = 150 },
    },
    ["drink"] = {
        ["water_bottle"] = { label = "Water Bottle", price = 25 },
        ["coffee"] = { label = "Coffee", price = 75 },
        ["kurkakola"] = { label = "Kola", price = 65 },
    },
    ["other"] = {
        ["lighter"] = { label = "Lighter", price = 20 },
        ["screwdriverset"] = { label = "Screwdriver Set", price = 125 },
        --["rolling_paper"] = {label = "Rolling Paper", price = 10},
    },
    -- Police
    ["weapon"] = {
        ["weapon_flashlight"] = { label = "Flashlight", price = 0 },
        ["weapon_nightstick"] = { label = "PD Nightstick", price = 0 },
        ["weapon_stungun"] = { label = "Taser", price = 0 },
        ["weapon_x19"] = { label = "PD X19", price = 0 },
        ["weapon_flaregun"] = { label = "Flare Gun", price = 0, grade = 3 },
    },
    ["ammunation"] = {
        ["ammo-9"] = { label = "9mm Ammo", price = 0 },
        ["ammo-flare"] = { label = "Flare Ammo", price = 0, grade = 3 },

    },
    ["pdequipment"] = {
        ["handcuffs"] = { label = "Handcuffs", price = 0 },
        ["bandage"] = { label = "Bandage", price = 0 },
        ["pdarmor"] = { label = "PD Armor", price = 0 },
        ["spikestrip"] = { label = "Spikestrip", price = 0 },
        ["police_stormram"] = { label = "Storm Ram", price = 0, grade = 4 },
        ["binoculars"] = { label = "Binoculars", price = 0 },
        ["empty_evidence_bag"] = { label = "Empty Evidence Bag", price = 0 },
        ["tracker"] = { label = "GPS", price = 0 },
        ["breathalyzer"] = { label = "Breathalyzer", price = 0 },
        ["radio"] = { label = "Radio", price = 0 },
        ["mdt"] = { label = "MDT", price = 0 },
        ["dispatch"] = { label = "Dispatch", price = 0 },
        ["nikon"] = { label = "Camera", price = 0 },
        ["sdcard"] = { label = "SD Card", price = 0 },
        ["gsrtestkit"] = { label = "GSR Kits", price = 0 },
        ["dnatestkit"] = { label = "DNA Kits", price = 0 },
        ["drone_lspd"] = { label = "PD Drone", price = 0, grade = 4 },
        ["bodycam"] = { label = "Bodycam", price = 0 },
        ["diving_gear"] = { label = "Diving Gear", price = 0 },
        ["diving_fill"] = { label = "Diving Fill", price = 0 },
        ["parachute"] = { label = "Parachute", price = 0 },
    },

    ["courtequipment"] = {
        ["tracker"] = { label = "GPS", price = 0 },
        ["mdt"] = { label = "MDT", price = 0 },
        ["bodycam"] = { label = "Bodycam", price = 0 },
    },
    -- Ambulance
    ["supplies"] = {
        ["medbag"] = { label = "Medical Bag", price = 100 },
        ["tracker"] = { label = "GPS", price = 0 },
        ["medikit"] = { label = "Medical Kit", price = 10 },
        ["bandage"] = { label = "Bandage", price = 5 },
        ["morphine30"] = { label = "Morphine 30MG", price = 25 },
        ["morphine15"] = { label = "Morphine 15MG", price = 25 },
        ["perc30"] = { label = "Percocet 30MG", price = 25 },
        ["perc10"] = { label = "Percocet 10MG", price = 25 },
        ["perc5"] = { label = "Percocet 5MG", price = 25 },
        ["vic10"] = { label = "Vicodin 10MG", price = 25 },
        ["vic5"] = { label = "Vicodin 5MG", price = 25 },
        ["diving_gear"] = { label = "Diving Gear", price = 100 },
        ["diving_fill"] = { label = "Diving Fill", price = 35 },
    },

    -- Medical Shop
    ["health"] = {
        ["bandage"] = { label = "Bandage", price = 75 },
    },

    -- Mechanics Shop -- 
    ["mechanics"] = {
        ["cosmetics"] = { label = "Cosmetics", price = 70 },
        ["neons_controller"] = { label = "Neons Controller", price = 28 },
        ["mechanic_toolbox"] = { label = "Mechanics Toolbox", price = 550 },
        ["engine_repair_kit"] = { label = "Engine Repair Kit", price = 110 },
        ["body_repair_kit"] = { label = "Body Repair Kit", price = 110 },
        ["extras_controller"] = { label = "Extras Controller", price = 40 },
    },

    ["sclass"] = {
        ["engine_s"] = { label = "Engine S", price = 4806 },
        ["transmission_s"] = { label = "Transmission S", price = 4806 },
        ["suspension_s"] = { label = "Suspension S", price = 4806 },
        ["turbo_s"] = { label = "Turbo S", price = 4806 },
        ["brake_s"] = { label = "Brake S", price = 4806 },

    },
    ["aclass"] = {
        ["engine_a"] = { label = "Engine A", price = 2628 },
        ["transmission_a"] = { label = "Transmission A", price = 2628 },
        ["suspension_a"] = { label = "Suspension A", price = 2628 },
        ["turbo_a"] = { label = "Turbo A", price = 2628 },
        ["brake_a"] = { label = "Brake A", price = 2628 },

    },
    ["bclass"] = {
        ["engine_b"] = { label = "Engine B", price = 1946 },
        ["transmission_b"] = { label = "Transmission B", price = 1946 },
        ["suspension_b"] = { label = "Suspension B", price = 1946 },
        ["turbo_b"] = { label = "Turbo B", price = 1946 },
        ["brake_b"] = { label = "Brake B", price = 1946 },

    },
    ["cclass"] = {
        ["engine_c"] = { label = "Engine C", price = 1314 },
        ["transmission_c"] = { label = "Transmission C", price = 1314 },
        ["suspension_c"] = { label = "Suspension C", price = 1314 },
        ["turbo_c"] = { label = "Turbo C", price = 1314 },
        ["brake_c"] = { label = "Brake C", price = 1314 },

    },
    ["dclass"] = {
        ["engine_d"] = { label = "Engine D", price = 732 },
        ["transmission_d"] = { label = "Transmission D", price = 732 },
        ["suspension_d"] = { label = "Suspension D", price = 732 },
        ["turbo_d"] = { label = "Turbo D", price = 732 },
        ["brake_d"] = { label = "Brake D", price = 732 },

    },

    -- Snr Buns Ingredients
    ["ingredients"] = {
        ["buns"] = { label = "Buns", price = 5 },
        ["salad"] = { label = "Salad", price = 5 },
        ["lettuce"] = { label = "Lettuce", price = 5 },
        ["chicken"] = { label = "Chicken", price = 5 },
        ["cheese"] = { label = "Cheese", price = 5 },
        ["onion"] = { label = "Onion", price = 5 },
        ["tomato"] = { label = "Tomato", price = 5 },
        ["raw_hamburger"] = { label = "Raw Hamburger", price = 5 },
        ["steak"] = { label = "Steak", price = 5 },
        ["potato"] = { label = "Potato", price = 5 },
        ["snr_drinkcup_empty"] = { label = "Snr Empty Cup", price = 0 },
        ["ice"] = { label = "Ice", price = 0 },
        ["mint"] = { label = "Mint", price = 0 },
        ["lemon"] = { label = "Lemon", price = 0 },
        ["cola"] = { label = "Cola Syrup", price = 0 },
        ["chocolate_bar"] = { label = "Chocolate Bar", price = 5 },
        ["dough"] = { label = "Dough", price = 5 },
        ["vanilla"] = { label = "Vanilla", price = 5 },
        ["sugar"] = { label = "Sugar", price = 5 },
        ["muffin_mix"] = { label = "Muffin Mix", price = 5 },
        ["lime"] = { label = "Lime", price = 5 },

    },
    -- Black Market Items
    -- ["blackmarket"] = {
    --     ["expertlockpick"] = {label = 'Expert Lockpick', price = 1.50 },
    --     ["heavyarmor"] = {label = 'Heavy Armour', price = 1.50 },
    --     ["landmine"] = {label = 'Landmine', price = 1.50 },
    --     ["emptybaggies"] = {label = 'Empty Baggies', price = 1.50 },
    --     ["c4_bomb"] = {label = 'C4 Bomb', price = 1.50 },
    --     ["large_drill"] = {label = 'Large Drill', price = 1.50 },
    --     ["thermaldrill"] = {label = 'Thermal Drill', price = 1.50 },
    --     ["laser_drill"] = {label = 'Laser Drill"', price = 1.50 },
    --     ["thermite"] = {label = 'Thermite', price = 1.50 },
    --     ["fakeplate"] = {label = 'Fake Plates', price = 1.50 },
    --     ["usb_device_blue"] = {label = 'Blue USB', price = 1.50 },
    --     ["circuitbreaker"] = {label = 'Circuit Brreaker', price = 1.50 },
    -- },

    -- VU Ingredients
    ["vuingredients"] = {
        ["coco_milk"] = { label = "Coco Milk", price = 1.50 },
        ["glass_tall_dirty"] = { label = "Dirty Tall Glass", price = 1.50 },
        ["juice"] = { label = "Juice", price = 1.50 },
        ["lemon"] = { label = "Lemon", price = 1.50 },
        ["lime"] = { label = "Lime", price = 1.50 },
        ["mint"] = { label = "Mint", price = 1.50 },
        ["rhum"] = { label = "Rhum", price = 2 },
        ["sugar"] = { label = "Sugar", price = 1.50 },
        ["vodka"] = { label = "Vodka", price = 2 },
        ["bar_bowl_dirty"] = { label = "Dirty bowl", price = 1.50 },
        ["nuts"] = { label = "Nuts", price = 1.50 },
        ["beans"] = { label = "Beans", price = 1.50 },
    },

    ["bahamamamasingredients"] = {
        ["lime"] = { label = "Lime", price = 1.50 },
        ["ice"] = { label = "Ice", price = 1.50 },
        ["club_soda"] = { label = "Club Soda", price = 1.50 },
        ["lime"] = { label = "Lime", price = 1.50 },
        ["mint"] = { label = "Mint", price = 1.50 },
        ["rhum"] = { label = "Rhum", price = 2 },
        ["sugar"] = { label = "Sugar", price = 1.50 },
        ["vodka"] = { label = "Vodka", price = 2 },
        ["orange_juice"] = { label = "Orange Juice", price = 1.50 },
        ["pineapple_juice"] = { label = "Pineapple Juice", price = 1.50 },
        ["cranberry_juice"] = { label = "Cranberry Juice", price = 1.50 },
        ["whiskey"] = { label = "Whiskey", price = 2 },
        ["glass"] = { label = "Glass", price = 1.50 },
        ["shot_glass"] = { label = "Shot Glass", price = 1.50 },
        ["chicken_wings"] = { label = "Chicken Wings", price = 2 },
        ["hot_sauce"] = { label = "Hot Sauce", price = 1.50 },
        ["seasoning"] = { label = "Seasoning", price = 1.50 },
        ["chips"] = { label = "Chips", price = 1.50 },
        ["jalapenos"] = { label = "Jalapenos", price = 1.50 },
        ["patties"] = { label = "Patties", price = 2 },
    },

    -- Bean Machine Ingredients
    -- ["bmingredients"] = {
    --     ["coffee_beans"] = { label = "Coff. Bean", price = 2 },
    --     ["milk"] = { label = "Milk", price = 2 },
    --     ["ice"] = { label = "Ice Cubes", price = 0 },
    --     ["syrup"] = { label = "Syrup", price = 1.50 },
    --     ["bagel_dough"] = { label = "Bagel Dough", price = 1.50 },
    --     ["cream_cheese"] = { label = "Cream Cheese", price = 1.50 },
    --     ["muffin_mix"] = { label = "Muffin Mix", price = 1.50 },
    --     ["egg"] = { label = "Egg", price = 1.50 },
    --     ["chocolate_chips"] = { label = "Choco. Chips", price = 1.50 },
    --     ["bread"] = { label = "Bread", price = 1.50 },
    --     ["bacon"] = { label = "Bacon", price = 1.50 },
    --     ["lettuce"] = { label = "Lettuce", price = 1.50 },
    --     ["tomato"] = { label = "Tomato", price = 1.50 },
    --     ["mayo"] = { label = "Mayo", price = 1 },
    --     ["crux_donut"] = { label = "Plain Donut", price = 1.50 },
    --     ["chocolate_bar"] = { label = "Chocolate Bar", price = 1.50 },
    --     ["cakemix"] = { label = "Cake Mix", price = 1.50 },
    --     ["cocoa_powder"] = { label = "Cocoa Powder", price = 1.50 },
    --     ["marshmallows"] = { label = "Marshmallows", price = 1.50 },
    -- },

    -- Digi Den
    ["electronics"] = {
        ["phone"] = { label = "Phone", price = 1500 },
        ["radio"] = { label = "Radio", price = 1750 },
        ["camera"] = { label = "Camera", price = 1000 },
        ["boombox"] = { label = "Boombox", price = 1500 },
        ["laptop"] = { label = "Laptop", price = 3000 },
    },

    -- Games Store
    ["games"] = {
        ["conedeck"] = { label = "Conedeck", price = 500 }
    },

    -- Mega Mall --
    ["miscellaneous"] = {
        ["fertilizer"] = { label = "Fertilizer", price = 75 },
        ["wateringcan"] = { label = "Watering Can", price = 75 },
        ["lockpick"] = { label = "Lockpick", price = 250 },
        ["binoculars"] = { label = "Binoculars", price = 250 },
        ["screwdriverset"] = { label = "Screwdriver Set", price = 500 },
        ["drill"] = { label = "Drill", price = 1000 },
    },

    -- Lonewolf Store
    ["lonewolfstore"] = {
        ["mic"] = { label = "Microphone", price = 5000 }
    },
    -- Mining Store
    ["mequipment"] = {
        ["goldpan"] = { label = "Gold Pan", price = 100 },
        ["pickaxe"] = { label = "Pickaxe", price = 100 },
        ["miningdrill"] = { label = "Mining Drill", price = 500 },
        ["drillbit"] = { label = "Drill Bit", price = 25 },
    },
    -- Ammunation Store
    ["melee"] = {
        ["weapon_bat"] = { label = "Bat", price = 500 },
        ["WEAPON_KNIFE"] = { label = "Knife", price = 500 },
    },
    ["aweapon"] = {
        ["weapon_x45"] = { label = "X45", price = 15000 },
        ["ammo-9"] = { label = "9mm Ammo", price = 50 },
    },
}

Config.Shops = {
    {
        MarketName = "Police Armory",
        coords = {
            vec4(455.98, -972.72, 30.25, 181.54),
            vec4(1058.99, -2393.78, 30.39, 176.85)
        },
        job = { -- if job = false then everyone
            ["police"] = true,
            ["bcso"] = true,
        },
        blip = false,
        ped = "s_m_y_cop_01",
        items = {
            ["weapon"] = "weapon",
            ["ammunation"] = "ammunation",
            ["equipment"] = "pdequipment",
        }
    },
    {
        MarketName = "Market",
        coords = {
            vec4(1164.8302, -323.6847, 69.2051, 103.26),
            vec4(-706.1641, -914.6527, 19.2156, 96.8859),
            vec4(-1819.5089, 793.4769, 138.0853, 124.4139),
            vec4(1697.2455, 4923.5239, 42.0636, 322.5120),
            vec4(1134.3419, -983.2134, 46.4158, 278.4345),
            vec4(-1221.4663, -907.9819, 12.3263, 25.9839),
            vec4(-1486.7921, -377.4817, 40.1633, 133.6345),
            vec4(-2966.4106, 391.5884, 15.0433, 78.7653),
            vec4(1165.2509, 2710.7932, 38.1576, 179.1092),
            vec4(1394.06, 3606.82, 34.9810, 202.6816),
            vec4(372.3590, 325.7128, 103.5666, 255.5847),
            vec4(-3038.3962, 584.7189, 7.9092, 5.7191),
            vec4(548.9595, 2671.8809, 42.1565, 94.7311),
            vec4(1960.4518, 3739.4290, 32.3437, 288.3607),
            vec4(2678.6602, 3279.0977, 55.2411, 333.5169),
            vec4(24.4783, -1347.9063, 29.4971, 262.9994),
        },
        job = false,
        -- job = { -- if job = false then everyone
        --     ["police"] = true,
        -- },
        blip = { -- if blip = false then no blip
            name = "Market",
            sprite = 59,
            colour = 3,
            scale = 0.4
        },
        ped = "mp_m_shopkeep_01",
        items = {
            ["food"] = "food",
            ["drink"] = "drink",
            ["other"] = "other",
        }
    },
    {
        MarketName = "Court Store",
        coords = {
            vec4(-541.53, -177.77, 38.23, 213.67),
        },
        job = {  -- if job = false then everyone
            ["judge"] = true,
        },
        blip = false,
        ped = "mp_m_shopkeep_01",
        items = {
            ["courtequipment"] = "courtequipment",
        }
    },
    {
        MarketName = "Games Shop",
        coords = {
            vec4(-1353.72, -640.53, 27.8, 306.85)
        },
        blip = false,
        ped = "a_m_y_motox_02",
        items = {
            ["games"] = "games",
        }
    },
    {
        MarketName = "Bennys Shop",
        coords = {
            vec4(147.60, -3053.53, 7.04, 324.14)
        },
        job = { -- if job = false then everyone
            ["bennys"] = true,
        },
        blip = false,
        ped = "mp_f_bennymech_01",
        items = {
            ["mechanics"] = 'mechanics',
            ["sclass"] = 'sclass',
            ["aclass"] = 'aclass',
            ["bclass"] = 'bclass',
            ["cclass"] = 'cclass',
            ["dclass"] = 'dclass'
        }
    },
    {
        MarketName = "Auto Exotics",
        coords = {
            vec4(560.31, -195.57, 58.15, 92.14)
        },
        job = { -- if job = false then everyone
            ["autoexotics"] = true,
        },
        blip = false,
        ped = "a_m_y_bevhills_01",
        items = {
            ["mechanics"] = 'mechanics',
            ["sclass"] = 'sclass',
            ["aclass"] = 'aclass',
            ["bclass"] = 'bclass',
            ["cclass"] = 'cclass',
            ["dclass"] = 'dclass'
        }
    },
    {
        MarketName = "Lonewolf Store",
        coords = {
            vector4(-1015.56, -275.17, 44.8, 295.35)
        },
        job = { -- if job = false then everyone
            ["lonewolf"] = true,
        },
        blip = false,
        ped = "a_m_y_stwhi_02",
        items = {
            ["lonewolfstore"] = 'lonewolfstore',
        }
    },
    {
        MarketName = "Medical Supplies",
        coords = {
            vec4(314.48, -665.85, 22.54, 73.29)
        },
        job = { -- if job = false then everyone
            ["ambulance"] = true,
        },
        blip = false,
        ped = "s_m_y_autopsy_01",
        items = {
            ["supplies"] = "supplies",

        }
    },
    {
        MarketName = "Medical Shop",
        coords = {
            vec4(308.53, -601.74, 43.20, 25.37)
        },
        blip = false,
        ped = "s_f_y_scrubs_01",
        items = {
            ["health"] = "health",

        }
    },
    {
        MarketName = "Snr Buns Ingredients",
        coords = {
            vec4(-508.94, -681.29, 33.67, 183.04)
        },
        blip = false,
        ped = "s_m_y_factory_01",
        items = {
            ["ingredients"] = "ingredients",

        }
    },
    {
        MarketName = "Blackmarket",
        coords = {
            vec4(355.83, 3542.14, 11.54, 184.99)
        },
        blip = false,
        ped = "u_m_y_ushi",
        items = {
            ["blackmarket"] = "blackmarket",

        }
    },
    {
        MarketName = "VU Ingredients",
        coords = {
            vec4(97.58, -1284.84, 29.22, 208.51)
        },
        blip = false,
        ped = "mp_m_shopkeep_01",
        items = {
            ["ingredients"] = "vuingredients",

        }
    },
    {
        MarketName = "Bahama Mamas",
        coords = {
            vec4(-1387.61, -596.12, 30.32, 302.77)
        },
        blip = false,
        ped = "mp_m_shopkeep_01",
        items = {
            ["bahamamamasingredients"] = "bahamamamasingredients",

        }
    },
    {
        MarketName = "Mega Mall",
        coords = {
            vec4(55.20, -1739.30, 29.59, 49.21)
        },
        blip = false,
        ped = "a_m_y_bevhills_01",
        items = {
            ["miscellaneous"] = "miscellaneous",

        }
    },
    {
        MarketName = "Digital Den",
        coords = {
            vec4(235.89, -1484.67, 29.29, 225.61),
        },
        blip = { -- if blip = false then no blip
            name = "Digital Den",
            sprite = 817,
            colour = 7,
            scale = 0.6
        },

        ped = "a_m_m_prolhost_01",
        items = {
            ["electronics"] = "electronics",
        }
    },
    {
        MarketName = "Ammunation",
        coords = {
            vec4(-1308.43, -395.27, 36.71, 344.97),
            vec4(-660.48, -937.54, 21.85, 93.58),
            vec4(22.59, -1105.39, 29.8, 160.86),
            vec4(840.65, -1031.34, 28.21, 270.9),
            vec4(810.25, -2159.18, 29.62, 2.09),
            vec4(2566.34, 296.68, 108.75, 274.66),
            vec4(1696.29, 3759.53, 34.72, 135.03),
            vec4(-327.62, 6083.51, 31.47, 135.66),
            vec4(-1115.05, 2697.98, 18.57, 133.91),
            vec4(249.65, -50.77, 69.96, 346.05)
        },
        blip = { -- if blip = false then no blip
            name = "Ammunation",
            sprite = 110,
            colour = 0,
            scale = 0.6
        },

        ped = "a_m_m_og_boss_01",
        items = {
            ["melee"] = "melee",
            ["aweapon"] = "aweapon"
        }
    },
    { -- Great ocean highway pitstop
        MarketName = "Market",
        coords = {
            vec4(1727.6074, 6414.7148, 35.0373, 232.9743),
        },
        job = false,
        -- job = { -- if job = false then everyone
        --     ["police"] = true,
        -- },
        blip = { -- if blip = false then no blip
            name = "Market",
            sprite = 59,
            colour = 3,
            scale = 0.6
        },
        ped = "mp_m_shopkeep_01",
        items = {
            ["food"] = "food",
            ["drink"] = "drink",
            ["other"] = {
                ["lighter"] = Config.Products["other"]["lighter"],
            },
        }
    },
    { -- Grove Street Gas Station
        MarketName = "Market",
        coords = {
            vec4(-47.3410, -1758.6305, 29.4209, 44.6814),
        },
        job = false,
        -- job = { -- if job = false then everyone
        --     ["police"] = true,
        -- },
        blip = { -- if blip = false then no blip
            name = "Market",
            sprite = 59,
            colour = 3,
            scale = 0.6
        },
        ped = "mp_m_shopkeep_01",
        items = {
            ["food"] = "food",
            ["drink"] = "drink",
            ["other"] = {
                ["lighter"] = Config.Products["other"]["lighter"],
            },
        }
    },
    { -- Chumash
        MarketName = "Market",
        coords = {
            vec4(-3241.5808, 999.9484, 12.8307, 352.4509),
        },
        job = false,
        -- job = { -- if job = false then everyone
        --     ["police"] = true,
        -- },
        blip = { -- if blip = false then no blip
            name = "Market",
            sprite = 59,
            colour = 3,
            scale = 0.6
        },
        ped = "mp_m_shopkeep_01",
        items = {
            ["food"] = "food",
            ["drink"] = "drink",
            ["other"] = {
                ["lighter"] = Config.Products["other"]["lighter"],
            },
        }
    },
}

Config.Strings = {
    ["Interact_Text"] = "Open Shop",
    ["Shopping_Cart"] = "SHOPPING CART",
    ["pay_cash"] = "PAY CASH",
    ["pay_bank"] = "PAY BANK",
    ["piece"] = "Piece",
    ["total_product_type"] = "Total Product Type:",
    ["total_type"] = "Total Type:",
    ["total_price"] = "Total Price:",
    ["false_job"] = "You can't open this shop",
    ["no_money"] = "You don't have enough money.",
    ["no_license"] = "You don't have a gun license!"
}

-- Do not touch this. If you don't know what you're doing, you can break the script.

-- Auto Framework Detection
if Config.Framework == "auto" then
    if GetResourceState("qb-core") == "started" then
        Config.Framework = "qb"
    elseif GetResourceState("es_extended") == "started" then
        Config.Framework = "esx"
    else
        print("Couldn't find a framework. Using custom framework.")
        Config.Framework = "custom"
    end
end

-- Framework Object
if Config.Framework == "qb" or Config.Framework == "QB" or Config.Framework == "qb-core" then
    Config.Framework = "qb"
    FrameworkObject = exports['qb-core']:GetCoreObject()
elseif Config.Framework == "qbold" then
    FrameworkObject = nil
    Config.Framework = "qb"

    Citizen.CreateThread(function()
        while FrameworkObject == nil do
            TriggerEvent('QBCore:GetObject', function(obj) FrameworkObject = obj end)
            Citizen.Wait(50)
        end
    end)
elseif Config.Framework == "esx" or Config.Framework == "ESX" or Config.Framework == "es_extended" then
    Config.Framework = "esx"
    FrameworkObject = exports['es_extended']:getSharedObject()
elseif Config.Framework == "esxold" then
    FrameworkObject = nil
    Config.Framework = "esx"

    Citizen.CreateThread(function()
        while FrameworkObject == nil do
            TriggerEvent('esx:getSharedObject', function(obj) FrameworkObject = obj end)
            Citizen.Wait(50)
        end
    end)
else
    Config.Framework = "custom"
    -- Write your own code shared object code.
    FrameworkObject = nil
end
