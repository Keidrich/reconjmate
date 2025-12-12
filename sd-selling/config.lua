Config = {}

Config.Debug = false                            -- Enable Debug Mode (true/false)

SD.Locale.LoadLocale('en')                    -- Load the locale language, if available. You can change 'en' to any other available language in the locales folder.

Config.PoliceJobs = { 'police' }

Config.EnableLevels = false

Config.DisplayLevel = false

Config.EnableZones = true

-- Blacklisted Peds that cannot be interacted with/used for selling drugs
Config.BlacklistedPeds = {
    [`s_m_y_ranger_01`] = true,
    [`s_m_y_sheriff_01`] = true,
    [`s_m_y_cop_01`] = true,
    [`s_f_y_sheriff_01`] = true,
    [`s_f_y_cop_01`] = true,
    [`s_m_y_hwaycop_01`] = true
}

-- Animation details for the exchanging of drugs and money (Thanks lation for sending me offsets <3)
Config.Animations = {
    BuyerAccepts = {
        drugModel = 'prop_weed_bottle',
        drugPos = { x = 0.13, y = 0.02, z = 0.0 },
        drugRot = { x = -90.0, y = 0.0, z = 0.0 },
        cashModel = 'hei_prop_heist_cash_pile',
        cashPos = { x = 0.13, y = 0.02, z = 0.0 },
        cashRot = { x = -90.0, y = 0.0, z = 0.0 },
        animDict = 'mp_common',
        animClip = 'givetake1_a'
    },
}

Config.RetrieveCopsTime = 15 -- Interval in minutes for the server to broadcast the number of cops to all connected players.

Config.RobberyCooldown = { Enable = false, Period = { Hour = 0, Min = 5 } }

Config.DirtyMoney = 'black_money'

Config.Stats = {
    Enable = true,
}

Config.Zones = {
    [1] = {
        Coords = { x = 37.37, y = -1883.42, z = 22.44 }, -- Coordinates of the center of the zone
        Size = 300.0,                                    -- Radius of the zone from the coordinates
        PoliceRequirement = { Enable = false, Amount = 2 }, -- Police requirement settings (whether police are required and the number needed)
        -- Cooldown settings for this zone (whether it is enabled, the period (hour = hours, min = minutes, e.g. Hour = 1 and Min = 30 means 1 hour and 30 minutes)  and the max number of sales per period)
        Cooldown = { Enable = false, Period = { Hour = 1, Min = 0 }, Max = 250 },
        LevelRestrict = { Enable = false, Level = 1 },                 -- Restrict the player based on a level requirement
        Blip = {                                                       -- Blip settings for the zone on the map
            Enable = false,                                            -- Whether the blip is enabled
            Name = 'Drug Selling Zone',                                -- Name of the blip
            Sprite = 51,                                               -- Sprite icon for the blip
            Scale = 0.8,                                               -- Scale of the blip
            Colour = 1,                                                -- Colour of the blip
            Radius = { Enable = true, Colour = 1 }                     -- Enable and colour of the blip's area
        },
        Drugs = {                                                      -- List of drugs available for sale in this zone
            ['og_kush_bag'] = {
                Label = "Bag of OG Kush",                                       -- Display name of the drug
                Icon = "fas fa-cannabis",                                       -- Icon for the drug
                Price = { Randomize = true, Base = 80, Min = 60, Max = 100 },    -- Price settings (randomized or fixed)
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },    -- Quantity settings (randomized or fixed)
                LevelRestrict = { Enable = false, Level = 1 },                  -- Restrict the sale of this drug to a specific level
            },
            ['gelato_bag'] = {
                Label = "Bag of Gelato",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 100, Min = 80, Max = 120 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['blue_dream_bag'] = {
                Label = "Bag of Blue Dream",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 120, Min = 100, Max = 140 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['northern_lights_bag'] = {
                Label = "Bag of Northern Lights",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 140, Min = 120, Max = 160 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['grandaddy_purple_bag'] = {
                Label = "Bag of Grandaddy Purple",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 160, Min = 140, Max = 180 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['pineapple_express_bag'] = {
                Label = "Bag of Pineapple Express",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 180, Min = 160, Max = 200 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['oxy'] = {
                Label = "Oxy",
                Icon = "fa-solid fa-pills",
                Price = { Randomize = true, Base = 100, Min = 80, Max = 120 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
        }
    },
    [2] = {
        Coords = { x = 284.0, y = 162.0, z = 104.0 },     -- Coordinates of the center of the zone
        Size = 300.0,                                     -- Radius of the zone from the coordinates
        PoliceRequirement = { Enable = true, Amount = 2 }, -- Police requirement settings (whether police are required and the number needed)
        -- Cooldown settings for this zone (whether it is enabled, the period (hour = hours, min = minutes, e.g. Hour = 1 and Min = 30 means 1 hour and 30 minutes)  and the max number of sales per period)
        Cooldown = { Enable = true, Period = { Hour = 1, Min = 0 }, Max = 100 },
        LevelRestrict = { Enable = false, Level = 1 },                       -- Restrict the player based on a level requirement
        Blip = {                                                             -- Blip settings for the zone on the map
            Enable = true,                                                   -- Whether the blip is enabled
            Name = 'Drug Selling Zone',                                      -- Name of the blip
            Sprite = 51,                                                     -- Sprite icon for the blip
            Scale = 0.8,                                                     -- Scale of the blip
            Colour = 1,                                                      -- Colour of the blip
            Radius = { Enable = true, Colour = 1 }                           -- Enable and colour of the blip's area
        },
        Drugs = {                                                      -- List of drugs available for sale in this zone
            ['og_kush_bag'] = {
                Label = "Bag of OG Kush",                                       -- Display name of the drug
                Icon = "fas fa-cannabis",                                       -- Icon for the drug
                Price = { Randomize = true, Base = 80, Min = 60, Max = 100 },    -- Price settings (randomized or fixed)
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },    -- Quantity settings (randomized or fixed)
                LevelRestrict = { Enable = false, Level = 1 },                  -- Restrict the sale of this drug to a specific level
            },
            ['gelato_bag'] = {
                Label = "Bag of Gelato",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 100, Min = 80, Max = 120 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['blue_dream_bag'] = {
                Label = "Bag of Blue Dream",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 120, Min = 100, Max = 140 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['northern_lights_bag'] = {
                Label = "Bag of Northern Lights",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 140, Min = 120, Max = 160 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['grandaddy_purple_bag'] = {
                Label = "Bag of Grandaddy Purple",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 160, Min = 140, Max = 180 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['pineapple_express_bag'] = {
                Label = "Bag of Pineapple Express",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 180, Min = 160, Max = 200 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['oxy'] = {
                Label = "Oxy",
                Icon = "fa-solid fa-pills",
                Price = { Randomize = true, Base = 100, Min = 80, Max = 120 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
        }
    },
    [3] = {
        Coords = { x = -1664.0, y = -1066.0, z = 18.0 }, -- Coordinates of the center of the zone
        Size = 150.0,                                    -- Radius of the zone from the coordinates
        PoliceRequirement = { Enable = true, Amount = 2 }, -- Police requirement settings (whether police are required and the number needed)
        -- Cooldown settings for this zone (whether it is enabled, the period (hour = hours, min = minutes, e.g. Hour = 1 and Min = 30 means 1 hour and 30 minutes)  and the max number of sales per period)
        Cooldown = { Enable = true, Period = { Hour = 1, Min = 0 }, Max = 50 },
        LevelRestrict = { Enable = true, Level = 1 },                         -- Restrict the player based on a level requirement
        Blip = {                                                              -- Blip settings for the zone on the map
            Enable = true,                                                    -- Whether the blip is enabled
            Name = 'Drug Selling Zone',                                       -- Name of the blip
            Sprite = 51,                                                      -- Sprite icon for the blip
            Scale = 0.8,                                                      -- Scale of the blip
            Colour = 1,                                                       -- Colour of the blip
            Radius = { Enable = true, Colour = 1 }                            -- Enable and colour of the blip's area
        },
        Drugs = {                                                      -- List of drugs available for sale in this zone
            ['og_kush_bag'] = {
                Label = "Bag of OG Kush",                                       -- Display name of the drug
                Icon = "fas fa-cannabis",                                       -- Icon for the drug
                Price = { Randomize = true, Base = 80, Min = 60, Max = 100 },    -- Price settings (randomized or fixed)
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },    -- Quantity settings (randomized or fixed)
                LevelRestrict = { Enable = false, Level = 1 },                  -- Restrict the sale of this drug to a specific level
            },
            ['gelato_bag'] = {
                Label = "Bag of Gelato",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 100, Min = 80, Max = 120 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['blue_dream_bag'] = {
                Label = "Bag of Blue Dream",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 120, Min = 100, Max = 140 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['northern_lights_bag'] = {
                Label = "Bag of Northern Lights",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 140, Min = 120, Max = 160 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['grandaddy_purple_bag'] = {
                Label = "Bag of Grandaddy Purple",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 160, Min = 140, Max = 180 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['pineapple_express_bag'] = {
                Label = "Bag of Pineapple Express",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 180, Min = 160, Max = 200 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['oxy'] = {
                Label = "Oxy",
                Icon = "fa-solid fa-pills",
                Price = { Randomize = true, Base = 100, Min = 80, Max = 120 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
        }
    },
    [4] = {
        Coords = { x = -952.32, y = -2591.97, z = 13.83 }, -- Coordinates of the center of the zone-952.32, -2591.97, 13.83
        Size = 100.0,                                    -- Radius of the zone from the coordinates
        PoliceRequirement = { Enable = true, Amount = 2 }, -- Police requirement settings (whether police are required and the number needed)
        -- Cooldown settings for this zone (whether it is enabled, the period (hour = hours, min = minutes, e.g. Hour = 1 and Min = 30 means 1 hour and 30 minutes)  and the max number of sales per period)
        Cooldown = { Enable = true, Period = { Hour = 1, Min = 0 }, Max = 50 },
        LevelRestrict = { Enable = true, Level = 1 },                         -- Restrict the player based on a level requirement
        Blip = {                                                              -- Blip settings for the zone on the map
            Enable = true,                                                    -- Whether the blip is enabled
            Name = 'Drug Selling Zone',                                       -- Name of the blip
            Sprite = 51,                                                      -- Sprite icon for the blip
            Scale = 0.8,                                                      -- Scale of the blip
            Colour = 1,                                                       -- Colour of the blip
            Radius = { Enable = true, Colour = 1 }                            -- Enable and colour of the blip's area
        },
        Drugs = {                                                      -- List of drugs available for sale in this zone
            ['og_kush_bag'] = {
                Label = "Bag of OG Kush",                                       -- Display name of the drug
                Icon = "fas fa-cannabis",                                       -- Icon for the drug
                Price = { Randomize = true, Base = 80, Min = 60, Max = 100 },    -- Price settings (randomized or fixed)
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },    -- Quantity settings (randomized or fixed)
                LevelRestrict = { Enable = false, Level = 1 },                  -- Restrict the sale of this drug to a specific level
            },
            ['gelato_bag'] = {
                Label = "Bag of Gelato",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 100, Min = 80, Max = 120 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['blue_dream_bag'] = {
                Label = "Bag of Blue Dream",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 120, Min = 100, Max = 140 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['northern_lights_bag'] = {
                Label = "Bag of Northern Lights",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 140, Min = 120, Max = 160 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['grandaddy_purple_bag'] = {
                Label = "Bag of Grandaddy Purple",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 160, Min = 140, Max = 180 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['pineapple_express_bag'] = {
                Label = "Bag of Pineapple Express",
                Icon = "fas fa-cannabis",
                Price = { Randomize = true, Base = 180, Min = 160, Max = 200 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
            ['oxy'] = {
                Label = "Oxy",
                Icon = "fa-solid fa-pills",
                Price = { Randomize = true, Base = 100, Min = 80, Max = 120 },
                Quantity = { Randomize = true, Base = 2, Min = 1, Max = 3 },
                LevelRestrict = { Enable = false, Level = 1 },
            },
        }
    }
}

Config.Levels = {
    {
        Level = 1,                                                                             -- Level number
        PoliceNotify = { Enable = true, Chance = 30 },                                         -- Chance of police being notified of a sale at this level
        Robbery = { Enable = true, Chance = 30 },                                              -- Chance of being robbed during a sale at this level
        Rejection = { Enable = true, Chance = 20, PoliceNotify = { Enable = true, Chance = 25 } }, -- Chance of a sale being rejected at this level and chance of police being notified upon rejection
        TimeRequirement = { Enable = false, AllowedTime = { From = 21, To = 2 } },             -- Allowed time for sales at this level (from 9pm to 2am)
        MoneyType = { Type = 'dirty', DirtyType = '1-1' }, -- Type of money to give to the player (clean/dirty) and if dirty the type of dirty money to give (standard/1-1)
    },
    {
        Level = 2,
        PoliceNotify = { Enable = true, Chance = 30 },
        Robbery = { Enable = true, Chance = 25 },
        Rejection = { Enable = true, Chance = 20, PoliceNotify = { Enable = true, Chance = 20 } },
        TimeRequirement = { Enable = false, AllowedTime = { From = 20, To = 4 } },
        MoneyType = { Type = 'dirty', DirtyType = '1-1' },
    },
    {
        Level = 3,
        PoliceNotify = { Enable = true, Chance = 30 },
        Robbery = { Enable = true, Chance = 20 },
        Rejection = { Enable = true, Chance = 15, PoliceNotify = { Enable = true, Chance = 15 } },
        TimeRequirement = { Enable = false, AllowedTime = { From = 19, To = 5 } },
        MoneyType = { Type = 'dirty', DirtyType = '1-1' },
    },
    {
        Level = 4,
        PoliceNotify = { Enable = true, Chance = 30 },
        Robbery = { Enable = true, Chance = 15 },
        Rejection = { Enable = true, Chance = 15, PoliceNotify = { Enable = true, Chance = 10 } },
        TimeRequirement = { Enable = false, AllowedTime = { From = 18, To = 6 } },
        MoneyType = { Type = 'dirty', DirtyType = '1-1' },
    },
    {
        Level = 5,
        PoliceNotify = { Enable = true, Chance = 30 },
        Robbery = { Enable = true, Chance = 10 },
        Rejection = { Enable = true, Chance = 10, PoliceNotify = { Enable = true, Chance = 5 } },
        TimeRequirement = { Enable = false, AllowedTime = { From = 17, To = 7 } },
        MoneyType = { Type = 'dirty', DirtyType = '1-1' },
    }
}
