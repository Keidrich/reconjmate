return {
    -- ⚠️ WARNING: When you are working with this script, never do "restart lation_mining"
    -- ⚠️ This will cause issues, data loss & more! You must restart the script like this:
    -- ⚠️ "stop lation_mining" ..wait a couple seconds.. then "ensure lation_mining"

    setup = {
        debug = false,
        interact = 'ox_target',
        notify = 'ox_lib',
        progress = 'ox_lib',
        menu = 'ox_lib',
        dialogs = 'ox_lib',
        version = false,
    },

    pickaxes = {
        -- The number in [brackets] is the level required to buy/craft/use this pickaxe
        -- item: is the actual pickaxe item spawn name
        -- degrade: is how much the pickaxe degrades per mining action
        -- By default, normal pickaxe can mine 100 ores before breaking
        [1] = { item = 'ls_pickaxe', degrade = 1 },
        -- The copper pickaxe can mine 133 ores before breaking
        [2] = { item = 'ls_copper_pickaxe', degrade = 0.75 },
        -- The iron pickaxe can mine 200 ores before breaking
        [3] = { item = 'ls_iron_pickaxe', degrade = 0.5 },
        -- The silver pickaxe can mine 400 ores
        [4] = { item = 'ls_silver_pickaxe', degrade = 0.25 },
        -- And the gold pickaxe can mine 1,000 ores
        [5] = { item = 'ls_gold_pickaxe', degrade = 0.1 },
        [6] = { item = 'ls_gold_pickaxe', degrade = 0.1 },
        [7] = { item = 'ls_gold_pickaxe', degrade = 0.1 },
        [8] = { item = 'ls_gold_pickaxe', degrade = 0.1 },
        [9] = { item = 'ls_gold_pickaxe', degrade = 0.1 },
        [10] = { item = 'ls_gold_pickaxe', degrade = 0.1 },
    },

    shops = {
        location = vec4(2943.1362, 2747.8320, 43.3318, 252.1999),
        model = 'a_m_m_farmer_01',
        scenario = 'WORLD_HUMAN_DRINKING',
        hours = { min = 0, max = 24 },
        -- Customize the mines supply shop
        -- This shop sells items to player
        mine = {
            enable = true,
            account = 'cash',
            items = {
                -- item: item spawn name
                -- price: price of item
                -- icon: icon for item
                -- metadata: optional metadata for item
                -- metadata: ⚠️ use 'durability' if using ox_inventory, otherwise use 'quality'
                -- level: optional player level requirement to purchase item
                [1] = { item = 'ls_pickaxe', price = 150, icon = 'hammer', metadata = { ['durability'] = 100 }, level = 1 },
                [2] = { item = 'ls_copper_pickaxe', price = 300, icon = 'hammer', metadata = { ['durability'] = 100 }, level = 2 },
                [3] = { item = 'ls_iron_pickaxe', price = 750, icon = 'hammer', metadata = { ['durability'] = 100 }, level = 3 },
                [4] = { item = 'ls_silver_pickaxe', price = 1500, icon = 'hammer', metadata = { ['durability'] = 100 }, level = 4 },
                [5] = { item = 'ls_gold_pickaxe', price = 3000, icon = 'hammer', metadata = { ['durability'] = 100 }, level = 5 },
                -- Add or remove items as you wish
            },
        },
        -- Manage blip settings if desired
        blip = {
            enable = true, -- Enable or disable the blip for this shop
            sprite = 618, -- Sprite ID (https://docs.fivem.net/docs/game-references/blips/)
            color = 5, -- Color (https://docs.fivem.net/docs/game-references/blips/#blip-colors)
            scale = 0.9, -- Size/scale
            label = 'The Mines' -- Label
        }
    },

    mining = {
        -- The center-most coords of the entire mining area
        center = vec3(2946.6995, 2792.2271, 40.5708),
        -- What hours is mining allowed to happen?
        -- By default, it's 24/7, but for example - if you wish to only
        -- Allow mining during the day, set hours = { min = 6, max = 20 }
        hours = { min = 0, max = 24 },
        -- Build individual mining areas with specific ores
        zones = {
            [1] = {
                -- The models spawned in this area
                -- You can use one or more models, it will select at random for each ore spawn
                models = { 'bzzz_prop_mine_copper_a', 'bzzz_prop_mine_copper_big' },
                -- What level must the player be to mine these?
                level = 1,
                -- How long it takes to mine these ores (in milliseconds)
                duration = { min = 10000, max = 15000 },
                -- A table containing all possible rewards from these rocks
                -- item: the item spawn name
                -- min: the minimum amount to reward
                -- max: the maximum amount to reward
                -- chance: optional percentage chance variable
                -- (if no chance is set, it will be considered 100%)
                reward = {
                    { item = 'ls_copper_ore', min = 1, max = 2 },
                    -- { item = 'example_rare_item', min = 1, max = 1, chance = 5 },
                    -- Add or remove items as desired following the format above
                },
                -- How much XP is given for each (x1) ore mined?
                xp = { min = 5, max = 7 },
                -- How long after being mined do these ores respawn (in milliseconds)
                respawn = 25000,
                -- The coordinates these ores spawn at
                ores = {
                    [1] = vec3(2949.8770, 2851.0256, 47.3509),
                    [2] = vec3(2955.0566, 2850.1597, 46.6026),
                    [3] = vec3(2959.4751, 2848.0740, 45.8103),
                    [4] = vec3(2952.2109, 2847.9136, 46.2530),
                    [5] = vec3(2956.3149, 2845.9241, 45.5613),
                    [6] = vec3(2947.4197, 2848.0171, 46.7500),
                    [7] = vec3(2961.4399, 2844.1255, 45.0608),
                }
            },
            [2] = {
                models = { 'bzzz_prop_mine_coal_a', 'bzzz_prop_mine_coal_big' },
                level = 1,
                duration = { min = 10000, max = 15000 },
                reward = {
                    { item = 'ls_coal_ore', min = 5, max = 10 },
                },
                xp = { min = 5, max = 7 },
                respawn = 25000,
                ores = {
                    [1] = vec3(2938.3345, 2808.9683, 41.1674),
                    [2] = vec3(2930.3652, 2811.0193, 42.4722),
                    [3] = vec3(2925.0359, 2807.3450, 41.9333),
                    [4] = vec3(2927.2339, 2799.7976, 40.3330),
                    [5] = vec3(2930.2278, 2794.4519, 39.6447),
                    [6] = vec3(2935.8081, 2795.5881, 39.6888),
                    [7] = vec3(2940.8623, 2800.0393, 39.9543),
                    [8] = vec3(2935.3396, 2802.2466, 40.2976),
                    [9] = vec3(2932.2173, 2806.7004, 41.2299),
                    [10] = vec3(2941.5352, 2805.1804, 40.1859),
                }
            },
            [3] = {
                models = { 'bzzz_prop_mine_iron_a', 'bzzz_prop_mine_iron_big' },
                level = 2,
                duration = { min = 10000, max = 15000 },
                reward = {
                    { item = 'ls_iron_ore', min = 1, max = 2 },
                },
                xp = { min = 9, max = 11 },
                respawn = 45000,
                ores = {
                    [1] = vec3(3027.8311, 2772.1812, 54.4793),
                    [2] = vec3(3030.8904, 2767.5234, 55.4680),
                    [3] = vec3(3028.2546, 2764.4390, 55.0667),
                    [4] = vec3(3030.5837, 2760.3337, 56.4613),
                    [5] = vec3(3025.9062, 2756.8679, 55.0076),
                    [6] = vec3(3026.0994, 2751.2605, 56.2785),
                    [7] = vec3(3020.6831, 2748.7808, 54.5372),
                }
            },
            [4] = {
                models = { 'bzzz_prop_mine_silver_a', 'bzzz_prop_mine_silver_big' },
                level = 3,
                duration = { min = 10000, max = 15000 },
                reward = {
                    { item = 'ls_silver_ore', min = 1, max = 2 },
                },
                xp = { min = 11, max = 13 },
                respawn = 75000,
                ores = {
                    [1] = vec3(2969.4246, 2697.7976, 53.5088),
                    [2] = vec3(2966.6487, 2694.4221, 53.6609),
                    [3] = vec3(2962.9324, 2697.2637, 53.6642),
                    [4] = vec3(2953.2451, 2697.2317, 54.1387),
                    [5] = vec3(2950.2148, 2700.9580, 53.8590),
                }
            },
            [5] = {
                models = { 'bzzz_prop_mine_gold_a', 'bzzz_prop_mine_gold_big' },
                level = 4,
                duration = { min = 10000, max = 15000 },
                reward = {
                    { item = 'ls_gold_ore', min = 1, max = 2 },
                },
                xp = { min = 13, max = 15 },
                respawn = 120000,
                ores = {
                    [1] = vec3(3041.3960, 2719.4390, 62.1831),
                    [2] = vec3(3047.6887, 2717.8809, 61.7571),
                    [3] = vec3(3045.9670, 2722.4072, 62.1737),
                    [4] = vec3(3052.4326, 2721.9761, 62.1375),
                    [5] = vec3(3052.2554, 2728.0950, 62.6344),
                    [6] = vec3(3058.0610, 2731.1460, 63.6821),
                    [7] = vec3(3055.9949, 2737.5295, 63.3239),
                    [8] = vec3(3060.6294, 2741.4951, 63.5270),
                    [9] = vec3(3058.5295, 2746.5312, 63.3540),
                    [10] = vec3(3060.2603, 2750.5828, 63.3339),
                }
            },
            [6] = {
                models = { 'bzzz_prop_mine_sapphire_a', 'bzzz_prop_mine_sapphire_big' },
                level = 5,
                duration = { min = 15000, max = 25000 },
                reward = {
                    { item = 'uncut_sapphire', min = 1, max = 1 },
                },
                xp = { min = 15, max = 17 },
                respawn = 120000,
                ores = {
                    [1] = vec3(3012.24, 2941.28, 65.68),
                    [2] = vec3(3005.05, 2939.01, 67.03),
                    [3] = vec3(3010.72, 2951.91, 66.34),
                    [4] = vec3(3019.26, 2952.56, 65.77),
                    [5] = vec3(3027.60, 2953.21, 65.69),
                    [6] = vec3(3026.50, 2932.88, 63.72),
                    [7] = vec3(3021.57, 2917.16, 62.93),
                    [8] = vec3(3017.18, 2913.79, 62.60),
                }
            },
            [7] = {
                models = { 'bzzz_prop_mine_emerald_a', 'bzzz_prop_mine_emerald_big' },
                level = 6,
                duration = { min = 15000, max = 25000 },
                reward = {
                    { item = 'uncut_emerald', min = 1, max = 1 },
                },
                xp = { min = 17, max = 19 },
                respawn = 120000,
                ores = {
                    [1] = vec3(2888.99, 2891.97, 81.52),
                    [2] = vec3(2878.76, 2896.51, 81.69),
                    [3] = vec3(2871.91, 2890.16, 82.49),
                    [4] = vec3(2889.19, 2908.10, 82.48),
                    [5] = vec3(2877.27, 2913.79, 78.03),
                    [6] = vec3(2862.99, 2911.95, 75.37),
                    [7] = vec3(2856.69, 2910.73, 73.75),
                    [8] = vec3(2855.79, 2920.18, 73.22),
                }
            },
            [8] = {
                models = { 'bzzz_prop_mine_ruby_a', 'bzzz_prop_mine_ruby_big' },
                level = 7,
                duration = { min = 15000, max = 25000 },
                reward = {
                    { item = 'uncut_ruby', min = 1, max = 1 },
                },
                xp = { min = 19, max = 21 },
                respawn = 120000,
                ores = {
                    [1] = vec3(2743.33, 2985.96, 36.56),
                    [2] = vec3(2753.45, 2988.13, 37.16),
                    [3] = vec3(2761.91, 2984.32, 38.54),
                    [4] = vec3(2764.88, 2995.14, 38.12),
                    [5] = vec3(2754.45, 2977.70, 38.40),
                    [6] = vec3(2741.71, 2970.81, 37.06),
                    [7] = vec3(2724.68, 2975.85, 35.91),
                    [8] = vec3(2733.31, 2988.99, 35.74),
                }
            },
            [9] = {
                models = { 'bzzz_prop_mine_diamond_a', 'bzzz_prop_mine_diamond_big' },
                level = 8,
                duration = { min = 15000, max = 25000 },
                reward = {
                    { item = 'uncut_diamond', min = 1, max = 1 },
                },
                xp = { min = 21, max = 25 },
                respawn = 120000,
                ores = {
                    [1] = vec3(3039.66, 2869.85, 83.08),
                    [2] = vec3(3054.92, 2883.61, 85.04),
                    [3] = vec3(3075.05, 2888.64, 87.23),
                    [4] = vec3(3070.03, 2902.46, 88.24),
                    [5] = vec3(3078.67, 2915.77, 90.68),
                }
            },
            -- You can add or remove zones as you wish
            -- Be sure to follow the same format as above
        }
    },

    hidden_mining = {
        -- The center-most coords of the entire mining area
        center = vec3(152.35, 4360.37, 58.89),
        -- What hours is mining allowed to happen?
        -- By default, it's 24/7, but for example - if you wish to only
        -- Allow mining during the day, set hours = { min = 6, max = 20 }
        hours = { min = 0, max = 24 },
        -- Build individual mining areas with specific ores
        zones = {
            ['hidden'] = {
                models = { 'bzzz_prop_mine_sulphur_a', 'bzzz_prop_mine_sulphur_big' },
                level = 3,
                duration = { min = 15000, max = 25000 },
                reward = {
                    { item = 'sulfur_ore', min = 3, max = 4 },
                },
                xp = { min = 13, max = 15 },
                respawn = 25000,
                ores = {
                    [1] = vec3(262.33, 4372.77, 45.61),
                    [2] = vec3(263.78, 4383.24, 45.58),
                    [3] = vec3(273.38, 4388.59, 46.43),
                    [4] = vec3(279.76, 4378.69, 47.37),
                    [5] = vec3(275.95, 4367.95, 47.12),
                    [6] = vec3(267.66, 4359.94, 45.95),
                    [7] = vec3(254.17, 4358.49, 44.40),
                    [8] = vec3(242.95, 4366.20, 45.12),
                    [9] = vec3(256.71, 4386.12, 45.08),
                    [10] = vec3(266.24, 4395.44, 45.85),
                    [11] = vec3(36.30, 4348.75, 40.52),
                    [12] = vec3(47.42, 4343.87, 40.86),
                    [13] = vec3(48.86, 4334.42, 41.95),
                    [14] = vec3(43.94, 4325.65, 42.87),
                    [15] = vec3(33.89, 4321.72, 42.26),
                    [16] = vec3(23.77, 4322.48, 42.53),
                    [17] = vec3(13.92, 4328.48, 42.02),
                    [18] = vec3(16.79, 4340.85, 40.84),
                }
            },
        }
    },

    ----------------------------------------------
    --           🔥 Setup smelting
    ----------------------------------------------

    smelting = {
        -- Where do you want the smelter to be?
        coords = vec3(1112.04, -1998.08, 30.98),
        -- The types of ingots that can be smelted from ores
        ingots = {
            [1] = {
                -- The display name for this ingot in the menu
                name = 'Copper Ingot',
                -- The icon used
                icon = 'fas fa-fire',
                -- The player level required to smelt this
                level = 1,
                -- How long it takes to smelt x1 ingot (in milliseconds)
                duration = 10000,
                -- The maximum amount you can smelt in one session
                -- This is an optional feature to combat excessive AFK
                max = 20,
                -- How much XP to add for each ingot smelted?
                xp = { min = 3, max = 6 },
                -- Ores/items that are required to smelt this
                required = {
                    { item = 'ls_coal_ore', quantity = 5 },
                    { item = 'ls_copper_ore', quantity = 5 },
                    -- You can add or remove additional items as desired
                },
                -- Ingots/items that are added after smelting
                add = {
                    { item = 'ls_copper_ingot', quantity = 1 },
                    -- You can add or remove additional items as desired
                },
            },
            [2] = {
                name = 'Iron Ingot',
                icon = 'fas fa-fire',
                level = 2,
                duration = 15000,
                max = 15,
                xp = { min = 4, max = 8 },
                required = {
                    { item = 'ls_coal_ore', quantity = 10 },
                    { item = 'ls_iron_ore', quantity = 5 },
                },
                add = {
                    { item = 'ls_iron_ingot', quantity = 1 },
                },
            },
            [3] = {
                name = 'Silver Ingot',
                icon = 'fas fa-fire',
                level = 3,
                duration = 20000,
                max = 10,
                xp = { min = 5, max = 10 },
                required = {
                    { item = 'ls_coal_ore', quantity = 15 },
                    { item = 'ls_silver_ore', quantity = 5 },
                },
                add = {
                    { item = 'ls_silver_ingot', quantity = 1 },
                },
            },
            [4] = {
                name = 'Gold Ingot',
                icon = 'fas fa-fire',
                level = 4,
                duration = 25000,
                max = 5,
                xp = { min = 6, max = 12 },
                required = {
                    { item = 'ls_coal_ore', quantity = 20 },
                    { item = 'ls_gold_ore', quantity = 5 },
                },
                add = {
                    { item = 'ls_gold_ingot', quantity = 1 },
                },
            },
            [5] = {
                name = 'Sulfur',
                icon = 'fas fa-fire',
                level = 3,
                duration = 25000,
                max = 5,
                xp = { min = 6, max = 12 },
                required = {
                    { item = 'ls_coal_ore', quantity = 20 },
                    { item = 'sulfur_ore', quantity = 5 },
                },
                add = {
                    { item = 'sulfur', quantity = 5 },
                },
            },
        },
        -- Manage blip settings if desired
        blip = {
            enable = true, -- Enable or disable the blip for this area
            sprite = 648, -- Sprite ID (https://docs.fivem.net/docs/game-references/blips/)
            color = 17, -- Color (https://docs.fivem.net/docs/game-references/blips/#blip-colors)
            scale = 0.9, -- Size/scale
            label = 'Smelter' -- Label
        }
    }


}