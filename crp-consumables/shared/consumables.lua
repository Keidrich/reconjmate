Config = Config or {}

Config.Consumables = {

    -- HEALTH/ARMOR ITEMS
    bandage = { emote = "bandage", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 30, armor = 0, type = "health", stats = {} },
    heavyarmor = { emote = "heavyarmor", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 100, type = "armor", stats = {} },
    pdarmor = { emote = "heavyarmor", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 100, type = "armor", stats = {} },
    oxy = { emote = "oxy", canRun = true, time = math.random(5000, 6000), armor = math.random(15, 20), type = "drug", stats = { effect = "heal", time = 3000, widepupils = false, canOD = false } },

	--Effects can be applied here, like stamina on coffee for example
    vodka = { emote = "vodkab", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "alcohol", stats = { effect = "stress", time = 5000, amount = 2, thirst = math.random(10,15), canOD = true }},
    beer = { emote = "beer", canRun = true, time = math.random(5000, 6000), stress = math.random(2, 4), heal = 0, armor = 0, type = "alcohol", stats = { thirst = math.random(10,15), canOD = true }},
    whiskey = { emote = "whiskey", canRun = true, time = math.random(5000, 6000), stress = math.random(2, 4), heal = 0, armor = 0, type = "alcohol", stats = { thirst = math.random(10,15), canOD = true }},
    sandwich = { emote = "sandwich", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = 20, }},
    twerks_candy = { emote = "egobar", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(10,15), }},
    snikkel_candy = { emote = "egobar", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(10,15), }},
    coffee = { emote = "coffee", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { time = 10000, thirst = math.random(10,15), }},
    water_bottle = { emote = "drink", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = 20, }},
    tosti = { emote = "sandwich", canRun = true, time = math.random(5000, 6000), stress = math.random(2, 4), heal = 0, armor = 0, type = "food", stats = { hunger = math.random(10,15), }},
    kurkakola = { emote = "ecola", canRun = true, time = math.random(5000, 6000), stress = math.random(2, 4), heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(10,15), }},
    sprunk = { emote = "sprunk", canRun = true, time = math.random(5000, 6000), stress = math.random(2, 4), heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(10,15), }},
    
    -- Snr Buns Food --
    snr_burger = { emote = "snr_burger", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_burger_double = { emote = "snr_burger_double", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_donut_choc = { emote = "snr_donut_choc", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_donut_van = { emote = "snr_donut_van", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_drink_ecola = { emote = "snr_drink_ecola", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(70,80), }},
    snr_drink_sprunk = { emote = "snr_drink_sprunk", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(70,80), }},
    snr_drink_drbbq = { emote = "snr_drink_drbbq", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(70,80), }},
    snr_drink_mountainblast = { emote = "snr_drink_mountainblast", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(70,80), }},
    snr_drink_powerup = { emote = "snr_drink_powerup", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(70,80), } },
    snr_fries = { emote = "snr_fries", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_icecream_choc = { emote = "snr_icecream_choc", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_icecream_mint = { emote = "snr_icecream_mint", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_icecream_straw = { emote = "snr_icecream_straw", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_icecream_van = { emote = "snr_icecream_van", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_mozzsticks = { emote = "snr_mozzsticks", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_kebab_chicken = { emote = "snr_kebab_chicken", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_kebab_steak = { emote = "snr_kebab_steak", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    snr_muffin = { emote = "snr_muffin", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    
    --- Bahama Mamas ---
    nachos = { emote = "nachos", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    sliders = { emote = "sliders", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    wings = { emote = "wings", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    tequila_shots = { emote = "tequila_shots", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    mai_tai = { emote = "mai_tai", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    mojito = { emote = "mojito", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    vodka_shots = { emote = "vodka_shots", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    whiskey_bahama = { emote = "whiskey", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    sexonthebeach = { emote = "sexonthebeach", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },

    --- Sushi Vendor ---
    bzzz_sushi_beefbroccoli_a = { emote = "bzzz_sushi_eat", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },

    --Casino Foods
    casino_burger = { emote = "hornys_hornburger", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(5, 15), } },
    casino_psqs = { emote = "egobar", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(5, 15), } },
    casino_ego_chaser = { emote = "egobar", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(10, 20), } },
    casino_sandwich = { emote = "hornys_grilledchickensandwich", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(5, 15), } },
    casino_donut = { emote = "hornys_chocolatepieslice", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(10, 20), } },
    
    --Casino Drinks
    casino_beer = { emote = "beer", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(20, 30), } },
    casino_coke = { emote = "ecola", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(30, 40), } },
    casino_sprite = { emote = "ecola", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(30, 40), } },
    casino_luckypotion = { emote = "whiskey", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(30, 40), } },
    casino_coffee = { emote = "hornys_largecoffee", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(30, 40), } },

    -- BeanMachine's Food --
    -- cheesecake_a = { emote = "cheesecake_a", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- coffee_cake = { emote = "coffee_cake", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- bean_bagel_a = { emote = "bean_bagel_a", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- bean_bagel_b = { emote = "bean_bagel_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- bean_bagel_c = { emote = "bean_bagel_c", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- bean_c_roll = { emote = "bean_c_roll", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- bean_danish_a = { emote = "bean_danish_a", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { hunger = math.random(40, 60), } },
    -- bean_danish_b = { emote = "bean_danish_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- bean_donut_a = { emote = "bean_donut_a", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_donut_b = { emote = "bean_donut_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- bean_muffin_a = { emote = "bean_muffin_a", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(30, 40), } },
    -- bean_muffin_b = { emote = "bean_muffin_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(30, 40), } },
    -- bean_scone = { emote = "bean_scone", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- blt_sandwich = { emote = "sandwich", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },
    -- veg_salad = { emote = "food_l", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { hunger = math.random(40, 60), } },

    -- BeanMachine's Drinks --
    -- bean_iced_a = { emote = "bean_iced_a", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_iced_b = { emote = "bean_iced_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_frappe_a = { emote = "bean_frappe_a", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_frappe_b = { emote = "bean_frappe_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_fruit = { emote = "bean_fruit", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_togo_s = { emote = "bean_togo_s", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_togo_m = { emote = "bean_togo_m", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_togo_l = { emote = "bean_togo_l", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_espresso = { emote = "bean_espresso", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_cappuccino = { emote = "bean_cappuccino", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_latte = { emote = "bean_latte", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_matcha = { emote = "bean_matcha", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_hotchoc = { emote = "bean_hotchoc", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },
    -- bean_coffee = { emote = "bean_coffee", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "drink", stats = { thirst = math.random(40, 60), } },

    -------------
    -- MISC Foods 
    -------------

    melmarshmallow = { emote = "egobar", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 12, type = "food", stats = { hunger = math.random(15, 20), } },
    dubbratbrownies = { emote = "bean_bagel_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 0, type = "food", stats = { stamina = math.random(15, 20), hunger = math.random(15, 20), } },
    dbjuice = { emote = "bean_bagel_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 15, armor = 0, type = "drink", stats = { thirst = math.random(15, 20), } },
    greenpops = { emote = "egobar", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 15, armor = 0, type = "food", stats = { hunger = math.random(15, 20), } },
    dankdonut = { emote = "bean_donut_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 15, type = "food", stats = { hunger = math.random(15, 20), } },
    bushenergy = { emote = "bean_bagel_b", canRun = true, time = math.random(5000, 6000), stress = 0, heal = 0, armor = 10, type = "drink", stats = { stamina = math.random(15, 20), } },

    ----------
    -- DRUGS
    ----------

    --[[----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    -- Items that effect status changes, like bleeding can cause problems as they are all handled in their own scripts
    -- Testing these but they may be best left handled by default scripts
    ["ifaks"] = { 			emote = "oxy", 		time = math.random(5000, 6000), stress = math.random(12, 24), heal = 10, armor = 0, type = "drug", stats = { effect = "heal", amount = 6, widepupils = false, canOD = false } },
    ["bandage"] = { 		emote = "oxy", 		time = math.random(5000, 6000), stress = 0, heal = 10, armor = 0, type = "drug", stats = { effect = "heal", amount = 3, widepupils = false, canOD = false } }, },
    ]]

    --Testing effects & armor with small functionality to drugs - This may be another one left to default scripts
    ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    --[[ --Testing effects & armor with small functionality to drugs - This may be another one left to default scripts
    joint = { 			emote = "smoke3",	time = math.random(5000, 6000), stress = math.random(12, 24), heal = 0, armor = 10, type = "drug", stats = { screen = "weed", effect = "armor", widepupils = false, canOD = false } },

    cokebaggy = { 		emote = "coke",		time = math.random(5000, 6000), stress = math.random(12, 24), heal = 0, armor = 0, type = "drug", stats = { screen = "focus", effect = "stamina", widepupils = false, canOD = true } },
    --crackbaggy = { 		emote = "coke",		time = math.random(5000, 6000), stress = math.random(12, 24), heal = 0, armor = 0, type = "drug", stats = { effect = "heal", widepupils = false, canOD = true } },
    xtcbaggy = { 		emote = "oxy",		time = math.random(5000, 6000), stress = math.random(12, 24), heal = 0, armor = 10, type = "drug", stats = { effect = "strength", widepupils = true, canOD = true } },
    oxy = { 			emote = "oxy",		time = math.random(5000, 6000), stress = math.random(12, 24), heal = 0, armor = 0, type = "drug", stats = { effect = "heal", widepupils = false, canOD = false } },
    meth = { 			emote = "coke",		time = math.random(5000, 6000), stress = math.random(12, 24), heal = 0, armor = 10, type = "drug", stats = { effect = "stamina", widepupils = false, canOD = true } },
    ]]		----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    --Example item
--    heartstopper = {
--        emote = "burger", 							-- Select an emote from below, it has to be in here
--        time = math.random(5000, 6000),				-- Amount of time it takes to consume the item
--        stress = math.random(1,2),					-- Amount of stress relief, can be 0
--        heal = 0, 									-- Set amount to heal by after consuming
--        armor = 5,									-- Amount of armor to add
--        type = "food",								-- Type: "alcohol" / "drink" / "food"
--        canRun = true,                                -- If true player can run while using the item, if not it will cancel the event
--
--        stats = {
--            screen = "thermal",						-- The screen effect to be played when after consuming the item "rampage" "turbo" "focus" "weed" "trevor" "nightvision" "thermal"
--            effect = "heal", 						    -- The status effect given by the item, "heal" / "stamina"
--                                                      -- This supports ps-buffs effects "armor" "stress" "swimming" "hacking" "intelligence" "luck" "strength"
--            time = 10000,							    -- How long the effect should last (if not added it will default to 10000)
--            amount = 6,								-- How much the value is changed by per second
--            hunger = math.random(10, 20),			    -- The hunger/thirst stats of the item, if not found in the items.lua
--            thirst = math.random(10, 20),			    -- The hunger/thirst stats of the item, if not found in the items.lua
--            canOD = true,                             -- This creates an OD Effect, killing the user if they have too much
--        },
--        --Reward Items Variables
--                                                      -- These can be the only thing in a consumable table and the item will still work
--        amounttogive = 3,							    -- Used for "RewardItems", tells the script how many to give
--        rewards = {
--            [1] = {
--                item = "plastic", 					-- prize item name
--                max = 10,							    -- max amount to give (this is put into math.random(1, max) )
--                rarity = 1,							-- the rarity system, 1 being rarest, 4 being most common
--            },
--        },
--    },

    -- Example Box Item
--    ["9_box"] = {                                     -- Name of the box item in the shared
--        emote = "uncuff",                             -- The emote than should run when "unboxing"
--        canRun = true,                                -- If true player can run while using the item, if not it will cancel the event
--        time = 3500,                                  -- How long it takes to use the item
--        type = "pack",                                -- Designate it as a "pack" to the script knows what to do
--        pack = {
--            item = "9_ammo",                          -- The item to give from the box when complete
--            amount = 20                               -- How many of the item to give
--        },
--    },

    -- Example Cigar Item wiht requirements
--    ["cigar"] = {                                     -- Name of the item in your shared items
--        emote = "smokecigar",                         -- The emote than should run when "smoking"
--        canRun = true,                                -- If true player can run while using the item, if not it will cancel the event
--        time = math.random(5000, 6000),               -- How long it takes to use the item
--        type = "smoke",                               -- Designate it as a "smoke" to the script knows what to do
--        requiredItem = "lighter",                     -- Set a required item making it unsable if they don't have it
--        stats = {
--            effect = "stress",
--            time = 5000,
--            amount = math.random(10, 15),
--            canOD = false
--        }
--    },
}