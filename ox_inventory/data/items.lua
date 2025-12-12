local day = 1440
local materialDays = day * 14
local shopFoodDrinkDays = day * 3
local shopAlcoholDays = day * 7
local restaurantFoodDrinkDays = day * 5
local weedFoodDrinkDays = day * 10
local jewelryorartifactsDays = day * 21
local toolsDays = day * 14

--DRUG
local weedDays = day * 10 -- Anything that touches weed will last 10 days each


return {
    -------------------------------
    -- GENERAL FOOD AND DRINK ITEMS
    -------------------------------
    ['tosti'] = { label = 'Tosti', weight = 100, stack = true, close = true, degrade = shopFoodDrinkDays, decay = true, description = 'Nice to eat' },
    ['twerks_candy'] = { label = 'Twerks', weight = 100, stack = true, close = true, degrade = shopFoodDrinkDays, decay = true, description = 'Some delicious candy' },
    ['snikkel_candy'] = { label = 'Snikkel', weight = 100, stack = true, close = true, degrade = shopFoodDrinkDays, decay = true, description = 'Some delicious candy' },
    ['sandwich'] = { label = 'Sandwich', weight = 100, stack = true, close = true, degrade = shopFoodDrinkDays, decay = true, description = 'Nice bread for your stomach' },
    ['water_bottle'] = { label = 'Water Bottle', weight = 100, stack = true, close = true, degrade = shopFoodDrinkDays, decay = true, description = 'A bottle of water' },
    ['sprunk'] = { label = 'Sprunk', weight = 100, stack = true, close = true, degrade = shopFoodDrinkDays, decay = true, description = 'Refreshing Soda' },
    ['coffee'] = { label = 'Coffee', weight = 100, stack = true, close = true, degrade = shopFoodDrinkDays, decay = true, description = 'Pump 4 Caffeine' },
    ['kurkakola'] = { label = 'Kola', weight = 100, stack = true, close = true, degrade = shopFoodDrinkDays, decay = true, description = 'Refreshing Soda' },

    ----------------
    -- ALCOHOL ITEMS
    ----------------
    ['beer'] = { label = 'Beer', weight = 100, stack = true, close = true, degrade = shopAlcoholDays, decay = true, description = 'Lets get drunk' },
    ['whiskey'] = { label = 'Whiskey', weight = 100, stack = true, close = true, degrade = shopAlcoholDays, decay = true, description = 'Lets get drunk' },
    ['wine'] = { label = 'Wine', weight = 100, stack = true, close = true, degrade = shopAlcoholDays, decay = true, description = 'Lets get drunk' },
    ['long_island_iced_tea'] = { label = 'Long Island Iced Tea', weight = 300, stack = true, close = true, description = 'A classic cocktail', degrade = shopAlcoholDays },
    ['fruity_tingle'] = { label = 'Fruity Tingle', weight = 300, stack = true, close = true, description = 'A fruity cocktail', degrade = shopAlcoholDays },
    ['old_fashioned'] = { label = 'Old Fashioned', weight = 300, stack = true, close = true, description = 'A classic cocktail', degrade = shopAlcoholDays },
    ['stout_beer'] = { label = 'Stout Beer', weight = 350, stack = true, close = true, description = 'A bottle of stout beer', degrade = shopAlcoholDays },
    ['rhum'] = { label = 'Rhum', description = 'Bagga rum - Original Dark', weight = 500, stack = true, close = true, description = 'A bottle of rum', degrade = shopAlcoholDays },
    ['vodka'] = { label = 'Vodka', description = 'Nogo vodka - 100%', weight = 500, stack = true, close = true, description = 'A bottle of vodka', degrade = shopAlcoholDays },
    ['juice'] = { label = 'Juice', weight = 50, stack = true, close = false, description = 'A refreshing glass of juice' },

    --------------------------
    -- FOOD INGREDIENTS
    --------------------------
    ['buns'] = { label = 'Buns', description = 'Soft buns perfect for burgers.' },
    ['salad'] = { label = 'Salad', description = 'Fresh mix of greens and veggies.' },
    ['raw_hamburger'] = { label = 'Raw Hamburger', description = 'Rich, flavorful beef for cooking.' },
    ['cooked_hamburger'] = { label = 'Cooked Hamburger', description = 'Juicy, cooked beef ready to eat.' },
    ['chicken'] = { label = 'Chicken', description = 'Tender chicken for any meal.' },
    ['grilled_chicken'] = { label = 'Grilled Chicken', description = 'Juicy grilled chicken breast.' },
    ['steak'] = { label = 'Steak', description = 'Premium cut of steak.' },
    ['grilled_steak'] = { label = 'Grilled Steak', description = 'Perfectly grilled steak.' },
    ['cheese'] = { label = 'Cheese', description = 'Creamy, savory cheese slice.' },
    ['sliced_cheese'] = { label = 'Sliced Cheese', description = 'Pre-cut cheese slices.' },
    ['tomato'] = { label = 'Tomato', description = 'Juicy, fresh tomato.' },
    ['sliced_tomato'] = { label = 'Sliced Tomato', description = 'Fresh tomato slices.' },
    ['cakemix'] = { label = 'Cake Mix', description = 'Ready mix for baking cakes.' },
    ['cocoa_powder'] = { label = 'Cocoa Mix', description = 'Rich cocoa for baking.' },
    ['marshmallows'] = { label = 'Marshmallows', description = 'Soft, sweet marshmallows.' },
    ['bacon'] = { label = 'Bacon', description = 'Crispy, smoky bacon strips.' },
    ['eggs'] = { label = 'Eggs', description = 'Fresh eggs for any recipe.' },
    ['potato'] = { label = 'Potato', description = 'Versatile and hearty potato.' },
    ['sliced_potato'] = { label = 'Sliced Potato', description = 'Pre-cut potato slices.' },
    ['pasta'] = { label = 'Pasta', description = 'Classic noodles for cooking.' },
    ['flour'] = { label = 'Flour', description = 'Fine powder for baking.' },
    ['onion'] = { label = 'Onion', description = 'Sharp, flavorful onion bulb.' },
    ['sliced_onion'] = { label = 'Sliced Onion', description = 'Pre-cut onion slices.' },
    ['coffee_beans'] = { label = 'Coffee Beans', description = 'Fresh roasted beans.' },
    ['milk'] = { label = 'Milk', description = 'Fresh container of milk.' },
    ['dough'] = { label = 'Dough', description = 'Unbaked dough for various recipes.' },
    ['bagel_dough'] = { label = 'Bagel Dough', description = 'Unbaked bagel dough.' },
    ['cream_cheese'] = { label = 'Cream Cheese', description = 'Smooth spreadable cheese.' },
    ['muffin_mix'] = { label = 'Muffin Mix', description = 'Ready mix for muffins.' },
    ['chocolate_chips'] = { label = 'Chocolate Chips', description = 'Sweet baking chips.' },
    ['bread'] = { label = 'Bread Slice', description = 'Soft slice of bread.' },
    ['lettuce'] = { label = 'Lettuce', description = 'Crisp, fresh lettuce.' },
    ['mayo'] = { label = 'Mayonnaise', description = 'Creamy sandwich spread.' },
    ['croissant_dough'] = { label = 'Croissant Dough', description = 'Flaky dough for croissants.' },
    ['vanilla'] = { label = 'Vanilla Extract', description = 'Rich vanilla flavoring.' },
    ['sugar'] = { label = 'Sugar', weight = 5, stack = true, close = false, description = 'Sweet granulated sugar.' },
    ['chocolate_bar'] = { label = 'Chocolate Bar', description = 'Solid, sweet chocolate.' },
    ['mint'] = { label = 'Mint', weight = 10, stack = true, close = true, description = 'Fresh mint leaves.' },
    ['beans'] = { label = 'Beans', weight = 10, stack = true, close = true, description = 'A handful of beans.' },
    ['nuts'] = { label = 'Nuts', weight = 10, stack = true, close = true, description = 'A handful of nuts.' },
    ['coco_milk'] = { label = 'Coco Milk', weight = 100, stack = true, close = true, description = 'A container of coconut milk.' },
    ['lemon'] = { label = 'Lemon', weight = 10, stack = true, close = true, description = 'A fresh lemon.' },
    ['lime'] = { label = 'Lime', weight = 10, stack = true, close = true, description = 'A fresh lime.' },
    ['cola'] = { label = 'Cola Syrup', weight = 100, stack = true, close = true, description = 'A bottle of cola syrup.' },
    ['ice'] = { label = 'Ice', weight = 10, stack = true, close = true, description = 'A bag of ice cubes.' },
    ['club_soda'] = { label = 'Club Soda', weight = 100, stack = true, close = true, description = 'A bottle of club soda.' },
    ['rhum'] = { label = 'Rhum', weight = 500, stack = true, close = true, description = 'A bottle of rhum.' },
    ['tequila'] = { label = 'Tequila', weight = 500, stack = true, close = true, description = 'A bottle of tequila.' },
    ['shot_glass'] = { label = 'Shot Glass', weight = 50, stack = true, close = true, description = 'A small shot glass.' },
    ['orange_juice'] = { label = 'Orange Juice', weight = 100, stack = true, close = true, description = 'A glass of orange juice.' },
    ['pineapple_juice'] = { label = 'Pineapple Juice', weight = 100, stack = true, close = true, description = 'A glass of pineapple juice.' },
    ['cranberry_juice'] = { label = 'Cranberry Juice', weight = 100, stack = true, close = true, description = 'A glass of cranberry juice.' },
    ['chicken_wings'] = { label = 'Chicken Wings', weight = 200, stack = true, close = true, description = 'A portion of chicken wings.' },
    ['hot_sauce'] = { label = 'Hot Sauce', weight = 50, stack = true, close = true, description = 'A bottle of hot sauce.' },
    ['seasoning'] = { label = 'Seasoning', weight = 50, stack = true, close = true, description = 'A packet of seasoning.' },
    ['chips'] = { label = 'Tortilla Chips', weight = 150, stack = true, close = true, description = 'A bag of tortilla chips.' },
    ['jalapenos'] = { label = 'Jalapenos', weight = 50, stack = true, close = true, description = 'A jar of jalapenos.' },
    ['patties'] = { label = 'Burger Patties', weight = 300, stack = true, close = true, description = 'Raw burger patties.' },
    ['wings'] = { label = 'Chicken Wings', weight = 100, stack = true, close = true, description = 'Chicken wings.' },
    ['sliders'] = { label = 'Sliders', weight = 200, stack = true, close = true, description = 'A plate of sliders.' },
    ------------------
    -- SNR Buns Items
    ------------------
    ['snr_bag'] = { label = 'Snr. Buns Bag', weight = 500 },
    ['snr_burger'] = { label = 'Snr. Burger', weight = 300 },
    ['snr_burger_double'] = { label = 'Snr. Double Burger', weight = 500 },
    ['snr_donut_choc'] = { label = 'Snr. Chocolate Donut', weight = 500 },
    ['snr_donut_van'] = { label = 'Snr. Vanilla Donut', weight = 500 },
    ['snr_drinkcup_empty'] = { label = 'Snr. Buns Drink Cup', weight = 500 },
    ['snr_drink_ecola'] = { label = 'Snr. eCola', weight = 500, client = { image = 'snr_drink_full.png' } },
    ['snr_drink_sprunk'] = { label = 'Snr. Sprunk', weight = 500, client = { image = 'snr_drink_full.png' } },
    ['snr_drink_mountainblast'] = { label = 'Snr. Mountain Blast', weight = 500, client = { image = 'snr_drink_full.png' } },
    ['snr_drink_powerup'] = { label = 'Snr. Power Up', weight = 500, client = { image = 'snr_drink_full.png' } },
    ['snr_fries'] = { label = 'Snr. Fries', weight = 500 },
    ['snr_fry'] = { label = 'Snr. Fry', weight = 500 },
    ['snr_icecream_choc'] = { label = 'Snr. Chocolate Ice Cream', weight = 150 },
    ['snr_icecream_mint'] = { label = 'Snr. Mint Ice Cream', weight = 150 },
    ['snr_icecream_straw'] = { label = 'Snr. Strawberry Ice Cream', weight = 150 },
    ['snr_icecream_van'] = { label = 'Snr. Vanilla Ice Cream', weight = 150 },
    ['snr_icecreamcup'] = { label = 'Snr. Ice Cream Cup', weight = 50 },
    ['snr_mozzsticks'] = { label = 'Snr. Mozzarella Sticks', weight = 500 },
    ['snr_kebab_chicken'] = { label = 'Snr. Chicken Kebab', weight = 500 },
    ['snr_kebab_steak'] = { label = 'Snr. Steak Kebab', weight = 500 },
    ['snr_muffin'] = { label = 'Snr. Muffin', weight = 500 },
    ['shutter_key'] = { label = 'Shop Keys', weight = 75, stack = false, close = true, description = 'With this key you will be able to open and close the shutters.', client = { export = 'samy_shutters.UseShutterKey' } },
    

    ---------------------
    -- Sushi Vendor Items
    ---------------------
    ['bzzz_sushi_beefbroccoli_a'] = { label = 'Beef and Broccoli', weight = 200 },
    ['bzzz_sushi_coconutshrimp_b'] = { label = 'Coconut Shrimp', weight = 200 },
    ['bzzz_sushi_crabcakes_b'] = { label = 'Crab cakes', weight = 200 },
    ['bzzz_sushi_cuttlefishrisotto_b'] = { label = 'Cuttlefish Risotto', weight = 200 },
    ['bzzz_sushi_ebi_b'] = { label = 'Sushi Ebi', weight = 200 },
    ['bzzz_sushi_edamame_a'] = { label = 'Edamame', weight = 200 },
    ['bzzz_sushi_friedcalamari_b'] = { label = 'Fried Calamari', weight = 200 },
    ['bzzz_sushi_grilledoctopus_b'] = { label = 'Grilled Octopus', weight = 200 },
    ['bzzz_sushi_hotate_b']  = { label = 'Sushi Hotate',  weight = 200 },
    ['bzzz_sushi_ika_b'] = { label = 'Sushi Ika', weight = 200 },
    ['bzzz_sushi_kani_b'] = { label = 'Sushi Kani', weight = 200 },
    ['bzzz_sushi_lobsterbisque_a'] = { label = 'Lobster Bisque', weight = 200 },
    ['bzzz_sushi_lobstertail_b'] = { label = 'Lobster tail', weight = 200 },
    ['bzzz_sushi_maguro_b'] = { label = 'Sushi Maguro', weight = 200 },  
    ['bzzz_sushi_mochi_a'] = { label = 'Mochi', weight = 200 },
    ['bzzz_sushi_momo_a']  = { label = 'Momo',  weight = 200 },
    ['bzzz_sushi_mooncake_a'] = { label = 'Mooncake',  weight = 200 },
    ['bzzz_sushi_moulesmarinieres_a']  = { label = 'Moules Marinières', weight = 200 },
    ['bzzz_sushi_oystersonice_a']  = { label = 'Oysters on Ice', weight = 200 },
    ['bzzz_sushi_ramen_a'] = { label = 'Ramen', weight = 200 },
    ['bzzz_sushi_roll_california_b'] = { label = 'California Roll', weight = 200 },
    ['bzzz_sushi_roll_cucumbermaki_b'] = { label = 'Cucumber Maki', weight = 200 },
    ['bzzz_sushi_roll_dragon_b'] = { label = 'Dragon Roll',  weight = 200 },
    ['bzzz_sushi_roll_negitoromaki_b'] = { label = 'Negitoro Maki', weight = 200 },
    ['bzzz_sushi_roll_philadelphia_b'] = { label = 'Philadelphia Roll', weight = 200 },
    ['bzzz_sushi_roll_rainbow_b'] = { label = 'Rainbow Roll', weight = 200 },
    ['bzzz_sushi_roll_sakemaki_b'] = { label = 'Sake Maki', weight = 200 },
    ['bzzz_sushi_roll_shrimptempura_b'] = { label = 'Shrimp Tempura Roll', weight = 200 },
    ['bzzz_sushi_roll_spicytuna_b'] = { label = 'Spicy Tuna Roll', weight = 200 },
    ['bzzz_sushi_roll_tekkamaki_b'] = { label = 'Tekka Maki',  weight = 200 },
    ['bzzz_sushi_sake_b'] = { label = 'Sake Sushi', weight = 200 },
    ['bzzz_sushi_softshellcrab_b'] = { label = 'Soft Shell Crab', weight = 200 },
    ['bzzz_sushi_springroll_b'] = { label = 'Spring roll',  weight = 200 },
    ['bzzz_sushi_tako_b'] = { label = 'Tako Sushi', weight = 200 },
    ['bzzz_sushi_tamago_b']  = { label = 'Tamago Sushi',  weight = 200 },
    ['bzzz_sushi_tempurashrimp_b'] = { label = 'Tempura Shrimp',weight = 200 },
    ['bzzz_sushi_unagi_b'] = { label = 'Unagi Sushi', weight = 200 },

    ['bzzz_sushi_brown_sugar_milk_tea_a'] = { label = 'Brown sugar milk tea', weight = 100 },
    ['bzzz_sushi_classic_milk_tea_a'] = { label = 'Classic milk tea', weight = 100 },
    ['bzzz_sushi_matcha_milk_tea_a'] = { label = 'Matcha milk tea',  weight = 100 },
    ['bzzz_sushi_strawberry_milk_tea_a'] = { label = 'Strawberry milk tea', weight = 100 },
    ['bzzz_sushi_taro_milk_tea_a'] = { label = 'Taro milk tea', weight = 100 },
    ['bzzz_sushi_thai_milk_tea_a'] = { label = 'Thai milk tea', weight = 100 },

    ---------------------
    -- Bean Machine Items
    ---------------------
    -- ['veg_salad'] = { label = 'Vegetarian salad', degrade = restaurantFoodDrinkDays, weight = 200, stack = true, close = true, description = "Vegetarian salad" },
    -- ["cheesecake_a"] = { label = "Cheesecake", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Delicious cheesecake" },
    -- ["coffee_cake"] = { label = "Coffee Cake", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Delicious coffee flavoured cake" },
    -- ["bean_bagel_a"] = { label = "Egg and Cheese Bagel", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Delicious bagel" },
    -- ["bean_bagel_b"] = { label = "Blueberry Bagel", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Delicious blueberry bagel with Cream Cheese" },
    -- ["bean_bagel_c"] = { label = "Cream Cheese Bagel", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Delicious cream cheese bagel" },
    -- ["blt_sandwich"] = { label = "BLT Sandwich", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Delicious BLT sandwich" },
    -- ["bean_c_roll"] = { label = "Cheesecake", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Cheesecake" },
    -- ["bean_danish_a"] = { label = "Cheese Danish", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Cheese flavoured danish" },
    -- ["bean_danish_b"] = { label = "Strawberry Danish", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Strawberry flavoured danish" },
    -- ["bean_donut_a"] = { label = "Glazed Donut", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Glazed Donut" },
    -- ["bean_donut_b"] = { label = "Choc. Glazed Donut", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Chocolate Glazed Donut" },
    -- ["bean_muffin_a"] = { label = "Chocolate Muffin", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Chocolate Muffin" },
    -- ["bean_muffin_b"] = { label = "Blueberry Muffin", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Blueberry Muffin" },
    -- ["bean_scone"] = { label = "Scone", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Scone" },
    -- ["bean_iced_a"] = { label = "Iced Mocha", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Iced Mocha" },
    -- ["bean_iced_b"] = { label = "Iced Caramel", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Iced Caramel" },
    -- ["bean_frappe_a"] = { label = "Mocha Frappe", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Mocha Frappe" },
    -- ["bean_frappe_b"] = { label = "Caramel Frappe", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Caramel Frappe" },
    -- ["bean_fruit"] = { label = "Fruit Frappe", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Fruit Frappe" },
    -- ["bean_togo_s"] = { label = "To-Go Cup Size S", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "To-Go Cup Size S" },
    -- ["bean_togo_m"] = { label = " To-Go Cup Size M", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "To-Go Cup Size M" },
    -- ["bean_togo_l"] = { label = "To-Go Cup Size L", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "To-Go Cup Size L" },
    -- ["bean_espresso"] = { label = "Espresso Shot", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Espresso Shot" },
    -- ["bean_cappuccino"] = { label = "Cappuccino", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Cappuccino" },
    -- ["bean_latte"] = { label = "Latte", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Latte With Foam" },
    -- ["bean_matcha"] = { label = "Matcha Latte", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Matcha Latte" },
    -- ["bean_hotchoc"] = { label = "Hot Chocolate", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Hot Chocolate With Marshmallows" },
    -- ["bean_coffee"] = { label = "Coffee", weight = 500, stack = true, close = true, degrade = restaurantFoodDrinkDays, description = "Coffee With Cream" },

    ----------------
    -- BAHAMAMA MAMAS
    -----------------
    ['sexonthebeach'] = { label = 'Sex On The Beach', weight = 175, stack = true, close = true, degrade = shopAlcoholDays },
    ['tequila_shots'] = { label = 'Tequila Shots', weight = 175, stack = true, close = true, degrade = shopAlcoholDays },
    ['vodka_shots'] = { label = 'Vodka Shots', weight = 175, stack = true, close = true, degrade = shopAlcoholDays },
    ['mai_tai'] = { label = 'Mai Tai', weight = 175, stack = true, close = true, degrade = shopAlcoholDays },
    ['mojito'] = { label = 'Mojito', weight = 175, stack = true, close = true, degrade = shopAlcoholDays },
    ['wings'] = { label = 'Wings', weight = 300, stack = true, close = true, degrade = restaurantFoodDrinkDays },
    ['nachos'] = { label = 'Nachos', weight = 200, stack = true, close = true, degrade = restaurantFoodDrinkDays },
    ['sliders'] = { label = 'Sliders', weight = 200, stack = true, close = true, degrade = restaurantFoodDrinkDays },

    -----------------------
    --CASINO FOOD AND DRINK
    -----------------------
    ['casino_beer'] = { label = 'Casino Beer', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_burger'] = { label = 'Casino Burger', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_chips'] = { label = 'Casino Chips', weight = 0, close = true, stack = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_coffee'] = { label = 'Casino Coffee', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_coke'] = { label = 'Casino Coke', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_donut'] = { label = 'Casino Donut', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_ego_chaser'] = { label = 'Casino Ego Chaser', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_luckypotion'] = { label = 'Casino Luckypotion', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_psqs'] = { label = 'Casino Ps & Qs', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_sandwitch'] = { label = 'Casino Sandwitch', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },
    ['casino_sprite'] = { label = 'Casino Sprite', weight = 0, stack = true, close = true, degrade = restaurantFoodDrinkDays, decay = true },

    ------------
    -- Materials
    ------------
    ['plastic'] = { label = 'Plastic', weight = 100, stack = true, close = false, description = 'Piece of Plastic' },
    ['metalscrap'] = { label = 'Metal Scrap', weight = 100, stack = true, close = false, description = 'Piece of Metal Scrap' },
    ['copper'] = { label = 'Copper', weight = 100, stack = true, close = false, description = 'Piece of Copper' },
    ['aluminum'] = { label = 'Aluminum', weight = 100, stack = true, close = false, description = 'Piece of Copper' },
    ['aluminumoxide'] = { label = 'Aluminium Powder', weight = 100, stack = true, close = false, description = 'Some powder to mix with.' },
    ['iron'] = { label = 'Iron', weight = 100, stack = true, close = false, description = 'Piece of Iron' },
    ['ironoxide'] = { label = 'Iron Powder', weight = 100, stack = true, close = false, description = 'Some powder to mix with.' },
    ['steel'] = { label = 'Steel', weight = 100, stack = true, close = false, description = 'Piece of Steel' },
    ['rubber'] = { label = 'Rubber', weight = 100, stack = true, close = false, description = 'Piece of Rubber' },
    ['glass'] = { label = 'Glass', weight = 100, stack = true, close = false, description = 'Piece of Glass' },
    ['gunpowder'] = { label = 'Gunpowder', weight = 100, stack = true, close = false, description = 'Gunpowder is an explosive used in firearms and explosives.' },
    ['kevlar'] = { label = 'Kevlar', weight = 100, stack = true, close = false, description = 'A piece of material that is used to make armour' },
    ['cloth'] = { label = 'Cloth', weight = 100, stack = true, close = false, description = 'Cloth is a woven or knitted fabric made from fibers like cotton, wool, or synthetic materials.' },

    -------------
    -- BLUEPRINTS
    -------------
    ['advancedlockpick_blueprint'] = { label = 'Advanced Lockpick Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make Advanced Lockpicks' },
    ['expertlockpick_blueprint'] = { label = 'Expert Lockpick Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make Advanced Lockpicks' },
    ['x45_blueprint'] = { label = 'x45 Pistol Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make a weapon' },
    ['sp45_blueprint'] = { label = 'SP45 Pistol Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make a weapon' },
    ['tan_combat_blueprint'] = { label = 'Tan Combat Pistol Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make a weapon' },
    ['spoofer_blueprint'] = { label = 'Spoofer Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make Spoofers' },
    ['thermite_blueprint'] = { label = 'Thermite Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make Thermites' },
    ['ziptie_blueprint'] = { label = 'Zip Tie Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make Zip Ties' },
    ['hack_usb_blueprint'] = { label = 'Hack USB Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make Hack USBs' },
    ['safecrackingkit_blueprint'] = { label = 'Safe Cracking Kit Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make Safe Cracking Kits' },
    ['45ammo_blueprint'] = { label = '.45 Ammo Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make .45 Ammo' },
    ['largedrill_blueprint'] = { label = 'Large Drill Blueprint', weight = 1, stack = true, close = false, description = 'A blueprint to make a Large Drill' },

    ---------------
    -- Smash N Grab
    ---------------
    ['stolen_bag'] = { label = 'Stolen bag', weight = 2000, stack = true, close = true, consume = 0, server = { export = 'kq_smash_n_grab2.LootItem', }, },
    
    ---------
    -- Mining
    ---------
    ['ls_pickaxe'] = { label = 'Pickaxe', weight = 100 },
    ['ls_copper_pickaxe'] = { label = 'Copper Pickaxe', weight = 100 },
    ['ls_iron_pickaxe'] = { label = 'Iron Pickaxe', weight = 100 },
    ['ls_silver_pickaxe'] = { label = 'Silver Pickaxe', weight = 100 },
    ['ls_gold_pickaxe'] = { label = 'Gold Pickaxe', weight = 100 },
    ['ls_copper_ore'] = { label = 'Copper Ore', weight = 100 },
    ['ls_coal_ore'] = { label = 'Coal Ore', weight = 100 },
    ['ls_iron_ore'] = { label = 'Iron Ore', weight = 100 },
    ['ls_silver_ore'] = { label = 'Silver Ore', weight = 100 },
    ['ls_gold_ore'] = { label = 'Gold Ore', weight = 100 },
    ['ls_copper_ingot'] = { label = 'Copper Ingot', weight = 500 },
    ['ls_iron_ingot'] = { label = 'Iron Ingot', weight = 500 },
    ['ls_silver_ingot'] = { label = 'Silver Ingot', weight = 500 },
    ['ls_gold_ingot'] = { label = 'Gold Ingot', weight = 500 },
    ['sulfur_ore'] = { label = 'Sulfur Ore', weight = 100 },
    ['sulfur'] = { label = 'Sulfur', weight = 100 },

    ['stone'] = { label = 'Stone', weight = 2000, stack = true, close = false },
    ['goldbar'] = { label = 'Gold Bar', weight = 1500 },
    ['goldchain'] = { label = 'Golden Chain', weight = 1500 },
    ['uncut_emerald'] = { label = 'Uncut Emerald', weight = 100, stack = true, close = false },
    ['uncut_ruby'] = { label = 'Uncut Ruby', weight = 100, stack = true, close = false },
    ['uncut_diamond'] = { label = 'Uncut Diamond', weight = 100, stack = true, close = false },
    ['uncut_sapphire'] = { label = 'Uncut Sapphire', weight = 100, stack = true, close = false },
    ['emerald'] = { label = 'Emerald', weight = 100, stack = true, close = false },
    ['ruby'] = { label = 'Ruby', weight = 100, stack = true, close = false },
    ['diamond'] = { label = 'Diamond', weight = 100, stack = true, close = false },
    ['sapphire'] = { label = 'Sapphire', weight = 100, stack = true, close = false },
    ['diamond_ring'] = { label = 'Diamond Ring', weight = 200, stack = true, close = false },
    ["emerald_ring"] = { label = "Emerald Ring", weight = 200, stack = true, close = false, client = { image = "emerald_ring.png" } },
    ["ruby_ring"] = { label = "Ruby Ring", weight = 200, stack = true, close = false, client = { image = "ruby_ring.png" } },
    ["ruby_necklace"] = { label = "Ruby Necklace", weight = 200, stack = true, close = false, client = { image = "ruby_necklace.png" } },
    ['diamond_necklace'] = { label = 'Diamond Necklace', weight = 200, stack = true, close = false },
    ['emerald_necklace'] = { label = 'Emerald Necklace', weight = 200, stack = true, close = false },
    ['sapphire_necklace'] = { label = 'Sapphire Necklace', weight = 200, stack = true, close = false },
    ['ruby_earring'] = { label = 'Ruby Earrings', weight = 200, stack = true, close = false },
    ['diamond_earring'] = { label = 'Diamond Earrings', weight = 200, stack = true, close = false },
    ['emerald_earring'] = { label = 'Emerald Earrings', weight = 200, stack = true, close = false },
    ['sapphire_earring'] = { label = 'Sapphire Earrings', weight = 200, stack = true, close = false },
    ['gold_ring'] = { label = 'Gold Ring', weight = 200, stack = true, close = false },
    ['silver_ring'] = { label = 'Silver Ring', weight = 200, stack = true, close = false },
    ['diamond_ring_silver'] = { label = 'Diamond Ring Silver', weight = 200, stack = true, close = false },
    ['emerald_ring_silver'] = { label = 'Emerald Ring Silver', weight = 200, stack = true, close = false },
    ['ruby_ring_silver'] = { label = 'Ruby Ring Silver', weight = 200, stack = true, close = false },
    ['sapphire_ring_silver'] = { label = 'Sapphire Ring Silver', weight = 200, stack = true, close = false },
    ['silverchain'] = { label = 'Silver Chain', weight = 200, stack = true, close = false },
    ['diamond_necklace_silver'] = { label = 'Diamond Necklace Silver', weight = 200, stack = true, close = false },
    ['ruby_necklace_silver'] = { label = 'Ruby Necklace Silver', weight = 200, stack = true, close = false },
    ['sapphire_necklace_silver'] = { label = 'Sapphire Necklace Silver', weight = 200, stack = true, close = false },
    ['emerald_necklace_silver'] = { label = 'Emerald Necklace Silver', weight = 200, stack = false, close = false },
    ['goldearring'] = { label = 'Golden Earrings', weight = 200, stack = true, close = false },
    ['silverearring'] = { label = 'Silver Earrings', weight = 200, stack = true, close = false },
    ['diamond_earring_silver'] = { label = 'Diamond Earrings Silver', weight = 200, stack = true, close = false },
    ['ruby_earring_silver'] = { label = 'Ruby Earrings Silver', weight = 200, stack = true, close = false },
    ['sapphire_earring_silver'] = { label = 'Sapphire Earrings Silver', weight = 200, stack = true, close = false },
    ['emerald_earring_silver'] = { label = 'Emerald Earrings Silver', weight = 200, stack = true, close = false },

    -----------
    -- LONEWOLF
    -----------
    ['mic_track'] = { label = 'Mic Track', weight = 10, stack = true, close = false },
    ['guitar_track'] = { label = 'Guitar Track', weight = 10, stack = true, close = false },
    ['drum_track'] = { label = 'Drum Track', weight = 10, stack = true, close = false },
    ['piano_track'] = { label = 'Piano Track', weight = 10, stack = true, close = false },
    ['mixed_track'] = { label = 'Mixed Track', weight = 10, stack = true, close = false },

    -----------
    -- Tools
    -----------
    ['portable_drill'] = { label = 'Portable Drill', weight = 1000, stack = true, close = true, consume = 0, client = { event = 'rm_tools:client:drillUsed' } },
    ['lockpick'] = { label = 'Lockpick', weight = 300, stack = true, close = true, description = 'Very useful to break into things.', client = { event = "lockpick:use" } },
    ['advancedlockpick'] = { label = 'Advanced Lockpick', weight = 500, stack = true, close = true, description = 'Very useful to break into things', client = { event = "lockpick:use" } },
    ['expertlockpick'] = { label = 'Expert Lockpick', weight = 800, stack = true, close = true, description = 'A special lockpick designed for high-security locks.' },
    ["laserdrill"] = { label = "Laser Drill", weight = 1000, stack = false, close = false, description = "", client = { image = "laserdrill.png" } },
    ['rope'] = { label = 'Rope', weight = 160 },
    ['bag'] = { label = 'Bag', weight = 500, stack = true, close = true, description = 'A sturdy bag to carry items.' },
    ['bomb'] = { label = 'Bomb', weight = 160 },
    ['electronickit'] = { label = 'Electronic Kit', weight = 500, stack = true, close = true, description = 'Has parts for making electronics' },
    ['gatecrack'] = { label = 'Gatecrack', weight = 500, stack = true, close = true, description = 'Handy software to tear down some fences' },
    ['thermite'] = { label = 'Thermite', weight = 500, stack = true, close = true, description = 'Material that burns with extreme heat.' },
    ['trojan_usb'] = { label = 'Trojan USB', weight = 500, stack = true, close = true, description = 'Handy software to shut down some systems' },
    ['screwdriverset'] = { label = 'Screwdriver Set', weight = 500, stack = true, close = true, description = 'A screwdriver' },
    ['drill'] = { label = 'Drill', weight = 500, stack = true, close = true, description = 'The real deal..' },
    ['big_bomb'] = { label = 'Big Bomb', weight = 1500, stack = true, close = true, description = 'Big boom!' },
    ['hacking_device'] = { label = 'Hacking Device', weight = 100, stack = false, close = false, description = 'Device useful for hacking the mainframes' },
    ['large_drill'] = { label = 'Large Drill', weight = 2050, stack = false, close = false, description = 'A large industrial drill' },
    ['dongle'] = { label = 'USB Dongle', weight = 100, stack = false, close = true, description = '' },
    ['spoofer'] = { label = 'Spoofer', weight = 1000, stack = true, close = false, description = 'A spoofer fakes identity data to deceive systems' },
    ['old_key'] = { label = 'Old Key', weight = 1, stack = true, close = false, description = 'A Old Key used to unlock something' },
    ['transponder'] = { label = 'Transponder', weight = 1, stack = true, close = true, description = '' },
    ['decrypter'] = { label = 'Decrypter', weight = 1, stack = true, close = true, description = '' },
    ['pendrive'] = { label = 'Pendrive', weight = 1, stack = false, close = false, description = 'Can store personal data' },
    ['laser_drill'] = { label = 'Laser Drill', weight = 2050, stack = false, close = false, description = 'A large industrial laser drill' },
    ['boxcutter'] = { label = 'Boxcutter', weight = 0, stack = true, close = true, description = 'For opening boxes' },
    ['empty_baggies'] = { label = 'Empty Baggies', weight = 0, stack = true, close = true, description = 'Empty bags' },
    ['landmine'] = { label = 'Landmine', weight = 2500, stack = false, close = true, description = 'An explosive mine, where is this for?' },
    ['thermaldrill'] = { label = 'Thermal Drill', weight = 2050, stack = false, close = false, description = 'A large industrial thermal drill' },
    ['powersaw'] = { label = 'Power Saw', weight = 2500, stack = true, close = true, description = 'A powerful tool designed for cutting wood, metal, and other materials with precision and ease.', client = { image = 'powersaw.png' } },
    ['bottle_cap'] = { label = 'Bottle Cap', weight = 1, stack = true, close = false, description = 'A small metallic cap from a bottle. Seems insignificant, but collectors might find it valuable.', client = { image = 'bottle_cap.png' } },
    ['junkmail'] = { label = 'Junkmail', weight = 50, stack = true, close = false, description = 'Mail that can be return to the post office' },
    ['vpn'] = { label = 'VPN Device', weight = 500, stack = false, close = true, description = 'A device that provides secure internet access.' },
    
    ---------------------------
    --- HEIST/ROBBERY ITEMS ---
    ---------------------------

    -- BANK TRUCK ITEMS
    ['stolenworkerid'] = { label = 'Stolen Maze ID', weight = 100, stack = false, close = false, description = 'Stolen Maze Employment ID... I wonder where this is useful?' },
    ['drivingplan'] = { label = 'Banktruck Driving Plan', weight = 100, stack = false, close = false, description = 'Driving plan for a banktruck', client = { export = 'mani-banktruck.UseDocument' } },

    -- VANGELICO ROBBERY
    ['goldbull'] = { label = 'Golden Coins', weight = 100, stack = true, close = false, description = 'Some golden coins', },
    ['crolex'] = { label = 'Crolex Watch', weight = 30, stack = true, close = false, description = 'Expensive rolex watch' },
    ['necklace'] = { label = 'Necklace', weight = 50, stack = true, close = false, description = 'Expensive necklace' },
    ['ring'] = { label = 'Diamond Ring', weight = 30, stack = true, close = false, description = 'Expensive diamond ring' },
    ['cutter'] = { label = 'Plasma Cutter', weight = 1000, stack = true, close = true, description = 'Comes very handy when cutting thick armored glass.' },
    ['pinkdiamond'] = { label = 'Pink Diamond', description = 'Very expensive pink diamond', weight = 1000, stack = true, close = true },
    ['green_diamond'] = { label = 'Green Diamond', description = 'Very expensive green diamond', weight = 1000, stack = true, close = true },
    ['panther'] = { label = 'Panther Statue', description = 'Very expensive panther statue', weight = 1000, stack = true, close = true },
    ['pnecklace'] = { label = 'Necklace', description = 'Very expensive necklace, covered with expensive diamonds', weight = 1000, stack = true, close = true },
    ['hack_usb'] = { label = 'Hacking USB', description = 'Useful tool to hack devices', weight = 1000, stack = true, close = true },

    -- AMMUNATION ROBBERY
    ["c4_stick"] = { label = "C4 Stick", weight = 1000, stack = true, close = true, description = "Blow some shit up!", },
    ["c4_bomb"] = { label = "C4 Explosive", weight = 1000, stack = true, close = true, description = "Blow some shit up!", },
    ['hack_usb'] = { label = 'Hacking USB', weight = 50, stack = false, decay = true, close = false, description = 'USB device which contains various hacking softwares', },
    ["securitycard"] = { label = "Security Card", weight = 1000, stack = true, close = true, description = "Ammunation security card!", },

    --------------------------
    -- USED IN CRP-SHOPROBBERY
    --------------------------
    ['store_key'] = { label = 'Store Key', weight = 3, stack = false, close = false, description = "Keys to store backroom" },
    ["glass_cutter"] = { label = "Glass Cutter", weight = 1000, stack = true, close = false, description = "", client = { image = "glass_cutter.png" } },

    ------------------
    -- AV Laptop Items
    ------------------

    ['laptop'] = {
        label = 'Laptop',
        weight = 1,
        stack = false,
        close = true,
        description = '',
        buttons = {
            {
                label = "Devices",
                action = function(slot)
                    exports['av_laptop']:openContainer(slot)
                end,
            }
        }
    },
    ['black_usb'] = { label = 'Black USB', weight = 50, stack = false, decay = true, close = false, description = 'USB device which contains various hacking softwares', },

    ----------------------------------------
    -- Communication/Must Haves/Player Items
    ----------------------------------------
    ['phone'] = { label = 'Phone', weight = 1000, stack = false, close = true, allowArmed = true, description = 'A way to communicate' },
    ['radio'] = { label = 'Radio', weight = 1000, stack = false, allowArmed = true, consume = 0, client = { export = 'zerio-radio.Open', remove = function(total) if total < 1 then TriggerEvent('zerio-radio:client:removedradio') end end } },
    ['money'] = { label = 'Money', stack = true, weight = 0 },
    ['black_money'] = { label = 'Dirty Money', stack = true, weight = 0 },
    ['mdtcitation'] = { label = 'Citation', weight = 100, stack = false, close = true, description = 'Citation from a police officer!' },
    ['id_card'] = { label = 'Identification Card', weight = 1, stack = false, close = true, description = nil },
    ['driver_license'] = { label = 'Drivers License', weight = 1, stack = false, close = true, description = nil },
    ['weaponlicense'] = { label = 'Weapon License', weight = 1, stack = false, close = true, description = nil },
    ['lawyerid'] = { label = 'Bar License ID Card.', weight = 1, stack = false, close = true, description = nil },
    ['flying_license'] = { label = 'Flying License', weight = 5, stack = false },
    ['boat_license'] = { label = 'Boat License', weight = 5, stack = false },
    ['police_badge'] = { label = 'Police Badge', weight = 5, stack = false },
    ['sheriff_badge'] = { label = 'Sheriff Badge', weight = 5, stack = false },
    ['fib_badge'] = { label = 'FIB Badge', weight = 5, stack = false },

    -----------------
    -- REPO JOB ITEMS
    -----------------
    ['towremote'] = { label = 'Tow Remote', weight = 100 },
    ['reponote'] = { label = 'Tow Note', weight = 100, description = 'Read Note' },

    --------------------
    -- Health/Protection
    --------------------
    ['bandage'] = { label = 'Bandage', weight = 100, stack = true, close = true, description = 'A simple bandage to heal wounds.', allowArmed = true },
    ['heavyarmor'] = { label = 'Heavy Armor', weight = 10000, stack = true, close = true, description = 'Some protection wont hurt... right?', allowArmed = true },
    ['pdarmor'] = { label = 'PD Armor', weight = 8000, stack = true, close = true, description = 'Some proper protection wont hurt.. right?', allowArmed = true },

    ['tracking_bracelet'] = { label = 'Tracking Bracelet', weight = 2500, stack = true, close = true, description = 'Can be used for tracking a suspect' },
    ['bobby_pin'] = { label = 'Bobby Pin', weight = 1000, stack = true, close = true, description = 'Can be used as a makeshift tool for picking locks' },

    ------------
    -- EMS TOOLS
    ------------
    ['medbag'] = { label = 'Medical Bag', weight = 1000, stack = true, close = true, description = 'A bag of medic tools' },
    ['tweezers'] = { label = 'Tweezers', weight = 50, stack = true, close = true, description = 'For picking out bullets..' },
    ['suturekit'] = { label = 'Suture Kit', weight = 50, stack = true, close = true, description = 'For stitching your patients..' },
    ['icepack'] = { label = 'Ice Pack', weight = 100, stack = true, close = true, description = 'To help reduce swelling..' },
    ['burncream'] = { label = 'Burn Cream', weight = 100, stack = true, close = true, description = 'To help with burns..' },
    ['defib'] = { label = 'Defibrillator', weight = 500, stack = true, close = true, description = 'Used to revive patients..' },
    ['sedative'] = { label = 'Sedative', weight = 50, stack = true, close = true, description = 'If needed, this will sedate patient..' },
    ['morphine30'] = { label = 'Morphine 30MG', weight = 50, stack = true, close = true, description = 'A controlled substance to control pain..' },
    ['morphine15'] = { label = 'Morphine 15MG', weight = 50, stack = true, close = true, description = 'A controlled substance to control pain..' },
    ['perc30'] = { label = 'Percocet 30MG', weight = 50, stack = true, close = true, description = 'A controlled substance to control pain..' },
    ['perc10'] = { label = 'Percocet 10MG', weight = 50, stack = true, close = true, description = 'A controlled substance to control pain..' },
    ['perc5'] = { label = 'Percocet 5MG', weight = 50, stack = true, close = true, description = 'A controlled substance to control pain..' },
    ['vic10'] = { label = 'Vicodin 10MG', weight = 50, stack = true, close = true, description = 'A controlled substance to control pain..' },
    ['vic5'] = { label = 'Vicodin 5MG', weight = 50, stack = true, close = true, description = 'A controlled substance to control pain..' },
    ['medikit'] = { label = 'Medical Kit', weight = 200, stack = true, close = true, description = 'A first aid kit for healing injured people..' },
    ['oxy'] = { label = 'Oxycodone', weight = 100, description = 'A controlled substance to control pain', allowArmed = true },

    -----------------------
    -- POLICE RELATED TOOLS
    -----------------------
    ['handcuffs'] = { label = 'Handcuffs', weight = 50, stack = true, close = true, description = 'Restraints used to secure a persons wrists together..' },
    ['bolt_cutter'] = { label = 'Bolt Cutter', weight = 200, stack = true, close = true, description = 'Comes in handy when you want to cut soft plastics' },
    ['police_stormram'] = { label = 'PD Stormram', weight = 5000, stack = true, close = true, description = 'A nice tool to break into doors..' },
    ['spikestrip'] = { label = 'Spikestrips', weight = 500, stack = true, close = true, description = 'A nice tool to pop vehicle tires..' },
    ['drone'] = { label = 'Drone', weight = 3500, stack = true, close = true, description = 'Regular Drone with regular options.' },
    ['drone_lspd'] = { label = 'LSPD Drone', weight = 2000, stack = true, close = true, description = 'Advanced LSPD Drone with and advanced options.' },
    ["tracker"] = { label = "Tracker", weight = 500, stack = true, close = true, description = "Tracker that lets you show other officers", client = { image = "tracker.png", remove = function(total) pcall(function() return exports["snipe-blips"]:RemoveTrackerItem() end) end } },
    ['megaphone'] = { label = 'Megaphone', weight = 200, stack = false, close = true, description = 'A megaphone used to amplify your voice.', server = { export = 'ps-microphone.useMegaphone' } },

    ---------------
    -- R14 EVIDENCE
    ---------------
    ['filled_evidence_bag'] = { consume = 0.0, label = 'Collected Evidence', weight = 0, stack = false, description = 'This is police evidence.', server = { export = 'r14-evidence.filled_evidence_bag' } },
    ['empty_evidence_bag'] = { consume = 0.0, label = 'Empty Evidence Bag', weight = 0, stack = true, description = 'This is an evidence bag.' },
    ['nikon'] = { consume = 0.0, label = 'Nikoff G600', weight = 500, stack = false, description = 'Caught in 4k', server = { export = 'r14-evidence.nikon' } },
    ['sdcard'] = { consume = 0.0, label = 'SD Card', weight = 100, stack = false, description = 'People still use these??', server = { export = 'r14-evidence.sdcard' } },
    ['gsrtestkit'] = { consume = 0.0, label = 'GSR Field Test Kit', weight = 100, stack = true, close = true, description = 'A field GSR test kit containing several test strips', server = { export = 'r14-evidence.gsrtestkit' } },
    ['dnatestkit'] = { consume = 0.0, label = 'DNA Field Swab Kit', weight = 100, stack = true, close = true, description = 'A field DNA swab kit containing several vials and swabs', server = { export = 'r14-evidence.dnatestkit' } },
    ['breathalyzer'] = { consume = 0.0, label = 'Breathalyzer', weight = 200, stack = true, close = true, description = "A vintage 2000's WiWang breathalyzer engraved Property of LSPD", server = { export = 'r14-evidence.breathalyzer' } },
    ['fingerprintreader'] = { consume = 0.0, label = 'Pro Tech XFR8001', weight = 200, stack = false, close = true, description = "A Pro Tech mobile fingerprint reader that looks like it's seen better days, currently stuck in french.", server = { export = 'r14-evidence.fingerprintreader' } },
    ['accesstool'] = { consume = 0.0, label = 'Access Tool', weight = 200, stack = false, description = 'Snap into an access tool.', server = { export = 'r14-evidence.accesstool' } },
    ['fingerprintkit'] = { consume = 0.0, label = 'Fingerprint Kit', weight = 1000, stack = true, close = true, description = 'A small kit that includes fingerprint dust, chemicals, and a brush for developing fingerprints' },
    ['mikrosil'] = { consume = 0.0, label = 'Mikrosil', weight = 200, stack = true, close = true, description = 'Two tubes of silicon casting material used to lift fingerprints from irregular surfaces' },
    ['fingerprinttape'] = { consume = 0.0, label = 'Fingerprint Tape', weight = 200, stack = true, close = true, description = 'Extra clear tape used to lift fingerprints from smooth, nonporous surfaces' },
    ['blox'] = { consume = 0.0, label = 'Blox Multisurface', weight = 200, stack = true, close = true, description = 'Kills everything!' },
    ['microfibercloth'] = { consume = 0.0, label = 'Microfiber Cloth', weight = 200, stack = true, description = 'Polyester, but fluffy', server = { export = 'r14-evidence.microfibercloth' }, allowArmed = true },

    -----------
    -- PRINTERS
    -----------
    ["printerdocument"] = { label = "Document", weight = 500, stack = true, close = true, description = "A nice document" },
    ["printer"] = { label = "Printer", weight = 5000, stack = true, close = true, description = "Print a nice document" },
    ["printer2"] = { label = "Printer", weight = 5000, stack = true, close = true, description = "Print a nice document" },
    ["printer3"] = { label = "Printer", weight = 5000, stack = true, close = true, description = "Print a nice document" },
    ["printer4"] = { label = "Printer", weight = 5000, stack = true, close = true, description = "Print a nice document" },
    ["photocopier"] = { label = "Photocopier", weight = 5000, stack = true, close = true, description = "Make a lot of copies" },

    -----------
    -- DJ Items
    -----------
    ["djdesk"] = { label = "DJ Desk", weight = 500, stack = true, close = true, description = "", client = { image = "djdesk.png", } },
    ["djlaptop"] = { label = "DJ Laptop", weight = 500, stack = true, close = true, description = "", client = { image = "djlaptop.png", } },
    ["djspeaker1"] = { label = "DJ Speaker", weight = 500, stack = true, close = true, description = "", client = { image = "djspeaker1.png", } },
    ["djlights"] = { label = "DJ Lights", weight = 500, stack = true, close = true, description = "", client = { image = "djlights.png", } },
    ["djusb"] = { label = "DJ USB", weight = 500, stack = true, close = true, description = "", client = { image = "djusb.png", } },


    ------------
    -- Civ Jobs
    ------------
    ['lumber_wood'] = { label = 'Wood', weight = 2500, stack = true, close = false, description = 'Processed wood ready for construction.' },
   
    -------------
    -- Misc Items
    -------------
    ['basketball_hoop'] = { label = 'Basketball Hoop', weight = 250, close = true, consume = 0, client = {}, server = { export = 'rcore_basketball.basketball_hoop', }, },
    ['lonewolf_oil'] = { label = 'LW Baby Oil', weight = 10, client = { anim = { dict = 'switch@michael@wash_face', clip = 'loop_michael' }, usetime = 2500, } },
    ['syphoningkit'] = { label = 'Syphoning Kit', weight = 500, stack = false, close = true, description = 'A kit made to siphon gasoline from vehicles.' },
    ['jerrycan'] = { label = 'Jerry Can', weight = 1000, stack = false, close = true, description = 'A Jerry Can made to hold gasoline.' },
    ['stickynote'] = { label = 'Sticky Note', weight = 0, stack = false, close = true, description = 'Sometimes handy to remember something' },
    ['notepaper'] = { label = 'Note Paper', weight = 3, stack = true, close = false },
    ['lighter'] = { label = 'Lighter', weight = 50, stack = true, close = true, description = 'A source for flame..' },
    ['binoculars'] = { label = 'Binoculars', weight = 800, stack = false, close = true, description = 'I wonder whats over there?' },
    ['certificate'] = { label = 'Certificate', weight = 0, stack = false, close = true, description = 'On new years eve a nice fire to stand next to' },
    ['boombox'] = { label = 'Boombox', weight = 500, stack = false, close = true, description = 'Money?' },
    ['camera'] = { label = 'Camera', weight = 1000, stack = false, close = true, description = 'Camera to take pretty pictures.' },
    ['photo'] = { label = 'Photo', weight = 500, stack = false, close = true, description = 'Brand new picture saved!' },
    ['parachute'] = { label = 'Parachute', weight = 8000, stack = false, client = { anim = { dict = 'clothingshirt', clip = 'try_shirt_positive_d' }, usetime = 1500 } },
    ['paperbag'] = { label = 'Paper Bag', weight = 1, stack = false, close = false, consume = 0 },
    ['clothing'] = { label = 'Clothing', consume = 0 },
    ['firework1'] = { label = '2Brothers', weight = 1000 },
    ['firework2'] = { label = 'Poppelers', weight = 1000 },
    ['firework3'] = { label = 'WipeOut', weight = 1000 },
    ['firework4'] = { label = 'Weeping Willow', weight = 1000 },
    ['diving_gear'] = { label = 'Diving Gear', weight = 30000 },
    ['diving_fill'] = { label = 'Diving Tube', weight = 3000 },
    ['bottle'] = { label = 'Empty Bottle', weight = 10, stack = true, close = false },
    ['can'] = { label = 'Empty Can', weight = 10, stack = true, close = false },
    ['gopro'] = { label = 'GoPro', weight = 1, stack = true, close = true, description = 'A camera' },
    ['spray'] = { label = 'Spray', weight = 1, stack = true, close = true, description = '' },
    ['spray_remover'] = { label = 'Spray Remover', weight = 1, stack = true, close = true, description = '' },
    ['cd'] = { label = 'CD', weight = 1, stack = false, close = true, description = 'Support your local artist' },
    ['discman'] = { label = 'Discman', weight = 1, stack = false, close = true, description = 'Play CDs' },
    ['headphones'] = { label = 'BT Headphones', weight = 1, stack = false, close = false, description = 'Listen to your favorite music' },
    ['mic'] = { label = 'Microphone', weight = 100, stack = false, close = false, description = 'Microphone for busking' },
    ['greenscreen'] = { label = 'Green Screen', weight = 100, stack = false, close = false, description = 'Green screen for filming', propHash = `prop_ld_greenscreen_01` },
    ['rental_paperwork'] = { label = 'Rental Documents', weight = 1 },

    ----------------
    -- WEED ITEMS --
    ----------------

    ['og_kush_seed'] = { label = 'OG Kush Seed', weight = 1, client = { export = 'crp-weed.placeWeed', } },
    ['gelato_seed'] = { label = 'Gelato Seed', weight = 1, client = { export = 'crp-weed.placeWeed', } },
    ['blue_dream_seed'] = { label = 'Blue Dream Seed', weight = 1, client = { export = 'crp-weed.placeWeed', } },
    ['northern_lights_seed'] = { label = 'Northern Lights Seed', weight = 1, client = { export = 'crp-weed.placeWeed', } },
    ['grandaddy_purple_seed'] = { label = 'Grandaddy Purple Seed', weight = 1, client = { export = 'crp-weed.placeWeed', } },
    ['pineapple_express_seed'] = { label = 'Pineapple Express Seed', weight = 1, client = { export = 'crp-weed.placeWeed', } },
    ['weed_bud'] = { label = 'Weed Bud', weight = 20, stack = true },
    ['weedbrick'] = { label = 'Weed Brick', weight = 150, stack = true },
    ['og_kush_joint'] = { label = 'Joint', weight = 25, stack = true },
    ['gelato_joint'] = { label = 'Joint', weight = 25, stack = true },
    ['blue_dream_joint'] = { label = 'Joint', weight = 25, stack = true },
    ['northern_lights_joint'] = { label = 'Joint', weight = 25, stack = true },
    ['grandaddy_purple_joint'] = { label = 'Joint', weight = 25, stack = true },
    ['pineapple_express_joint'] = { label = 'Joint', weight = 25, stack = true },
    ['rollingpaper'] = { label = 'Rolling Paper', weight = 25, stack = true },
    ['og_kush_bag'] = { label = 'Bag of OG Kush', weight = 50, stack = true },
    ['gelato_bag'] = { label = 'Bag of Gelato', weight = 50, stack = true },
    ['blue_dream_bag'] = { label = 'Bag of Blue Dream', weight = 50, stack = true },
    ['northern_lights_bag'] = { label = 'Bag of Northern Lights', weight = 50, stack = true },
    ['grandaddy_purple_bag'] = { label = 'Bag of Grandaddy Purple', weight = 50, stack = true },
    ['pineapple_express_bag'] = { label = 'Bag of Pineapple Express', weight = 50, stack = true },
    ['og_kush_oz'] = { label = 'OG Kush Oz', weight = 150, stack = true },
    ['gelato_oz'] = { label = 'Gelato Oz', weight = 150, stack = true },
    ['blue_dream_oz'] = { label = 'Blue Dream Oz', weight = 150, stack = true },
    ['northern_lights_oz'] = { label = 'Northern Lights Oz', weight = 150, stack = true },
    ['grandaddy_purple_oz'] = { label = 'Grandaddy Purple Oz', weight = 150, stack = true },
    ['pineapple_express_oz'] = { label = 'Pineapple Express Oz', weight = 150, stack = true },
    ['og_kush_brick'] = { label = 'OG Kush Brick', weight = 250, stack = true },
    ['gelato_brick'] = { label = 'Gelato Brick', weight = 250, stack = true },
    ['blue_dream_brick'] = { label = 'Blue Dream Brick', weight = 250, stack = true },
    ['northern_lights_brick'] = { label = 'Northern Lights Brick', weight = 250, stack = true },
    ['grandaddy_purple_brick'] = { label = 'Grandaddy Purple Brick', weight = 250, stack = true },
    ['pineapple_express_brick'] = { label = 'Pineapple Express Brick', weight = 250, stack = true },
    ['wateringcan'] = { label = 'Watering Can', weight = 0, stack = false },
    ['fertilizer'] = { label = 'Fertilizer', weight = 50 },
    ['scale'] = { label = 'Scales', weight = 150, stack = false },

    -- DRUG LAB ITEMS
    ['weed_lab_key'] = { label = 'Weed Lab Key', weight = 10, stack = false, close = false, description = 'Key to access the weed lab.' },
    ['coke_lab_key'] = { label = 'Coke Lab Key', weight = 10, stack = false, close = false, description = 'Key to access the coke lab.' },
    ['meth_lab_key'] = { label = 'Meth Lab Key', weight = 10, stack = false, close = false, description = 'Key to access the meth lab.' },

    -----------------
    -- Mechanic Items
    -----------------
    ['harness'] = { label = 'Harness', weight = 1000 },
    ["engine_s"] = { label = "Engine S", weight = 1000, stack = true, close = true, description = "" },
    ["engine_a"] = { label = "Engine A", weight = 1000, stack = true, close = true, description = "" },
    ["engine_b"] = { label = "Engine B", weight = 1000, stack = true, close = true, description = "" },
    ["engine_c"] = { label = "Engine C", weight = 1000, stack = true, close = true, description = "" },
    ["engine_d"] = { label = "Engine D", weight = 1000, stack = true, close = true, description = "" },
    ["transmission_s"] = { label = "Transmission S", weight = 1000, stack = true, close = true, description = "" },
    ["transmission_a"] = { label = "Transmission A", weight = 1000, stack = true, close = true, description = "" },
    ["transmission_b"] = { label = "Transmission B", weight = 1000, stack = true, close = true, description = "" },
    ["transmission_c"] = { label = "Transmission C", weight = 1000, stack = true, close = true, description = "" },
    ["transmission_d"] = { label = "Transmission D", weight = 1000, stack = true, close = true, description = "" },
    ["suspension_s"] = { label = "Suspension S", weight = 1000, stack = true, close = true, description = "" },
    ["suspension_a"] = { label = "Suspension A", weight = 1000, stack = true, close = true, description = "" },
    ["suspension_b"] = { label = "Suspension B", weight = 1000, stack = true, close = true, description = "" },
    ["suspension_c"] = { label = "Suspension C", weight = 1000, stack = true, close = true, description = "" },
    ["suspension_d"] = { label = "Suspension D", weight = 1000, stack = true, close = true, description = "" },
    ["brake_s"] = { label = "Brake S", weight = 1000, stack = true, close = true, description = "" },
    ["brake_a"] = { label = "Brake A", weight = 1000, stack = true, close = true, description = "" },
    ["brake_b"] = { label = "Brake B", weight = 1000, stack = true, close = true, description = "" },
    ["brake_c"] = { label = "Brake C", weight = 1000, stack = true, close = true, description = "" },
    ["brake_d"] = { label = "Brake D", weight = 1000, stack = true, close = true, description = "" },
    ["turbo_s"] = { label = "Turbo S", weight = 1000, stack = true, close = true, description = "" },
    ["turbo_a"] = { label = "Turbo A", weight = 1000, stack = true, close = true, description = "" },
    ["turbo_b"] = { label = "Turbo B", weight = 1000, stack = true, close = true, description = "" },
    ["turbo_c"] = { label = "Turbo C", weight = 1000, stack = true, close = true, description = "" },
    ["turbo_d"] = { label = "Turbo D", weight = 1000, stack = true, close = true, description = "" },
    ["engine_repair_kit"] = { label = "Engine Repair Kit", weight = 1000, stack = true, close = true, description = "" },
    ["body_repair_kit"] = { label = "Body Repair Kit", weight = 1000, stack = true, close = true, description = "" },
    ["cosmetics"] = { label = "Cosmetics", weight = 1000, stack = true, close = true, description = "" },
    ["mechanic_toolbox"] = { label = "Mechanics Toolbox", weight = 1000, stack = true, close = true, description = "", client = { export = 'mt_workshops.openToolboxMenu' } },
    ["neons_controller"] = { label = "Neons Controller", weight = 1000, stack = true, close = true, description = "", client = { export = 'mt_workshops.openLightsController' } },
    ["mods_list"] = { label = "Vehicle Mods List", weight = 0, stack = true, close = true, description = "", client = { export = 'mt_workshops.openCosmeticsMenu' } },
    ["extras_controller"] = { label = "Vehicle Extras", weight = 0, stack = true, close = true, description = "", client = { export = 'mt_workshops.openExtrasMenu' } },

    -----------------
    -- CIV/CRIM ITEMS
    -----------------
    ['blindfold'] = { label = 'Blind Fold', weight = 160 },
    ['crime_tablet'] = { label = 'Crime Tablet', weight = 160 },
    ['scissors'] = { label = 'Scissors', weight = 160 },
    ['property_tablet'] = { label = 'Property Tablet', weight = 160 },

    ["gangtracker"] = {
        label = "gangtracker",
        weight = 500,
        stack = true,
        close = true,
        description = "Tracker that lets you show other Gang Members",
        client = {
            image = "tracker.png",
            remove = function(total)
                pcall(function() return exports["snipe-blips"]:RemoveTrackerItem() end)
            end
        },

    },

    --------------------
    -- THEFT AND JEWELRY
    --------------------
    ['parcel'] = { label = 'Parcel', weight = 350, stack = false, close = true, client = { event = 'crp-parceltheft:client:openBox' } },
    ['stolenpackage'] = { label = 'Stolen Box', weight = 2000, stack = false, close = true, description = 'A box you stole, you piece of shit' },
    ['toaster'] = { label = 'Toaster', weight = 100 },
    ['package'] = { label = 'Package', weight = 500, stack = false, close = true, description = 'A suspicious package' },

    -------------------------
    -- USED IN CRP-ARTGALLERY
    -------------------------
    ['golden_egg'] = { label = 'Golden Egg', weight = 150, stack = false, close = false, description = 'Expensive egg statue, made out of pure gold' },
    ['painting_low'] = { label = 'Cheap Painting', weight = 50, stack = false, close = false, description = 'Not so expensive painting, but money is money.' },
    ['painting_medium'] = { label = 'Painting', weight = 50, stack = false, close = false, description = 'Medium value painting' },
    ['painting_high'] = { label = 'Expensive Painting', weight = 50, stack = false, close = false, description = 'Very expensive painting' },
    ['gold_bar'] = { label = 'Gold Bar', weight = 100, stack = true, close = false, description = 'Bars made from gold' },
    ['pbottle'] = { label = 'Bottle', description = 'Very expensive bottle, covered with small diamonds', weight = 1000, stack = true, close = true },
    ['pmonkey'] = { label = 'Monkey Statue', description = 'Very expensive statue of monkey, made of pure gold!', weight = 1000, stack = true, close = true },

    ---------------
    -- PRISON ITEMS
    ---------------
    ["metalbar"] = { label = "Metal Bar", weight = 100, stack = true, close = true, description = "A Metal Bar", client = { image = "metalbar.png" } },
    ["metalplate"] = { label = "Metal Plate", weight = 100, stack = true, close = true, description = "A Metal Plate", client = { image = "metalplate.png" } },
    ["licenseplate"] = { label = "License Plate", weight = 100, stack = true, close = true, description = "A License Plate", client = { image = "licenseplate.png" } },
    ["woodlog"] = { label = "Wood Log", weight = 100, stack = true, close = true, description = "A Wood Log", client = { image = "woodlog.png" } },
    ["woodplank"] = { label = "Wood Plank", weight = 100, stack = true, close = true, description = "A Wood Plank", client = { image = "woodplank.png" } },
    ["wooden_chair"] = { label = "Wooden Chair", weight = 100, stack = true, close = true, description = "A Wooden Chair", client = { image = "wooden_chair.png" } },
    ["wooden_table"] = { label = "Wooden Table", weight = 100, stack = true, close = true, description = "A Wooden Table", client = { image = "wooden_table.png" } },
    ["wooden_storage_box"] = { label = "Wooden Storage Box", weight = 100, stack = true, close = true, description = "A Wooden Storage Box", client = { image = "wooden_storage_box.png" } },
    ["prison_jump_suit_clean_folded"] = { label = "Clean Folded Prison Jumpsuit", weight = 100, stack = true, close = true, description = "A Clean Folded Prison Jumpsuit", client = { image = "prison_jump_suit_clean_folded.png" } },
    ["prison_jump_suit_clean"] = { label = "Clean Prison Jumpsuit", weight = 100, stack = true, close = true, description = "A Clean Prison Jumpsuit", client = { image = "prison_jump_suit_clean.png" } },
    ["prison_jump_suit_wet"] = { label = "Wet Prison Jumpsuit", weight = 100, stack = true, close = true, description = "A Wet Prison Jumpsuit", client = { image = "prison_jump_suit_wet.png" } },
    ["prison_jump_suit_dirty"] = { label = "Dirty Prison Jumpsuit", weight = 100, stack = true, close = true, description = "A Dirty Prison Jumpsuit", client = { image = "prison_jump_suit_dirty.png" } },
    ["guard_uniform_clean_folded"] = { label = "Clean Folded Guard Uniform", weight = 100, stack = true, close = true, description = "A Clean Folded Guard Uniform", client = { image = "guard_uniform_clean_folded.png" } },
    ["guard_uniform_clean"] = { label = "Clean Guard Uniform", weight = 100, stack = true, close = true, description = "A Clean Guard Uniform", client = { image = "guard_uniform_clean.png" } },
    ["guard_uniform_wet"] = { label = "Wet Guard Uniform", weight = 100, stack = true, close = true, description = "A Wet Guard Uniform", client = { image = "guard_uniform_wet.png" } },
    ["guard_uniform_dirty"] = { label = "Dirty Guard Uniform", weight = 100, stack = true, close = true, description = "A Dirty Guard Uniform", client = { image = "guard_uniform_dirty.png" } },

    ["laundry_detergent"] = { label = "Laundry Detergent", weight = 100, stack = true, close = true, description = "Laundry Detergent", client = { image = "laundry_detergent.png" } },
    ["rock"] = { label = "Rock", weight = 100, stack = true, close = true, description = "A Rock", client = { image = "rock.png" } },
    ["recyclable_material"] = { label = "Recyclable Material", weight = 100, stack = true, close = true, description = "Recyclable Material", client = { image = "recyclable_material.png" } },
    ["recyclable_material_block"] = { label = "Recyclable Material Block", weight = 100, stack = true, close = true, description = "Recyclable Material Block", client = { image = "recyclable_material_block.png" } },
    ["bagged_lunch"] = { label = "Bagged Lunch", weight = 1, stack = true, close = true, description = "A Simple Bagged Lunch", client = { image = "bagged_lunch.png" } },

    -------------------------
    -- RM HOUSING GIVE POOL
    -------------------------
    ["stolen_micro_01"] = { label = "Micro Oven", weight = 500 },
    ["stolen_micro_02"] = { label = "Micro Oven", weight = 500 },
    ["stolen_vcr_01"] = { label = "VCR", weight = 300 },
    ["stolen_tv_03"] = { label = "Television", weight = 700 },
    ["stolen_tv_flat_03"] = { label = "Television", weight = 700 },
    ["stolen_console_01"] = { label = "Game Console", weight = 300 },
    ["stolen_mp3_dock"] = { label = "MP3 Dock", weight = 100 },
    ["stolen_kettle_01"] = { label = "Kettle", weight = 100 },
    ["stolen_toaster_01"] = { label = "Toaster", weight = 100 },
    ["stolen_toaster_02"] = { label = "Toaster", weight = 100 },
    ["stolen_boombox_01"] = { label = "Boombox", weight = 100 },
    ["stolen_laptop_01a"] = { label = "Gaming Laptop", weight = 150 },
    ["stolen_tv_flat_01"] = { label = "Television", weight = 700 },
    ["stolen_telescope_01"] = { label = "Telescope", weight = 600 },
    ["stolen_mixer_01"] = { label = "Mixer", weight = 200 },
    ["stolen_kscales_01"] = { label = "K. Scales", weight = 100 },
    ["stolen_printer_01"] = { label = "Printer", weight = 200 },
    ["stolen_monitor_01"] = { label = "Monitor", weight = 300 },
    ["stolen_mmaudio_01"] = { label = "MM Audio", weight = 200 },
    ["stolen_tapeplayer_01"] = { label = "Tape Player", weight = 200 },
    ["stolen_hairdryer_01"] = { label = "Hair Dryer", weight = 200 },
    ["stolen_coffemac_02"] = { label = "Coffe Mac.", weight = 300 },

    ------------
    -- KQ METH
    ------------
    ["kq_meth_low"] = { label = "Meth (Low grade)", weight = 100, stack = true, close = true },
    ["kq_meth_mid"] = { label = "Meth (Medium grade)", weight = 100, stack = true, close = true },
    ["kq_meth_high"] = { label = "Meth (High grade)", weight = 100, stack = true, close = true },
    ["kq_meth_low_bag"] = { label = "Meth Bag (Low)", weight = 100, stack = true, close = true },
    ["kq_meth_mid_bag"] = { label = "Meth Bag (Medium)", weight = 100, stack = true, close = true },
    ["kq_meth_high_bag"] = { label = "Meth Bag (High)", weight = 100, stack = true, close = true },
    ["kq_ethanol"] = { label = "Ethanol", weight = 200, stack = true, close = true },
    ["kq_meth_pills"] = { label = "Pseudoephedrine", weight = 300, stack = true, close = true },
    ["kq_lithium"] = { label = "Lithium pack", weight = 300, stack = true, close = true },
    ["kq_acetone"] = { label = "Acetone", weight = 1000, stack = true, close = true },
    ["kq_ammonia"] = { label = "Ammonia", weight = 1000, stack = true, close = true },
    ["kq_meth_lab_kit"] = { label = "Meth cooking kit", weight = 3000, stack = true, close = true },

    -------------
    -- USB SYSTEM
    -------------
    ['usb_device_empty'] = { label = 'Empty USB Device', weight = 100, stack = false, close = true, description = "An empty USB device.", decay = true },

    -- BOOSTING USB
    ['usb_device_blue'] = { label = 'Blue USB Device', weight = 100, stack = false, close = true, description = "A USB device.", decay = true },

    -- MAZEBANK USB
    ['usb_device_red'] = { label = 'Red USB Device', weight = 100, stack = false, close = true, description = "A USB device.", decay = true },

    -- FLEECA USB
    ['usb_device_green'] = { label = 'Green USB Device', weight = 100, stack = false, close = true, description = "A USB device.", decay = true },

    -- PACIFIC USB
    ['usb_device_yellow'] = { label = 'Yellow USB Device', weight = 100, stack = false, close = true, description = "A USB device.", decay = true },

    -- PALETO USB
    ['usb_device_orange'] = { label = 'Orange USB Device ', weight = 100, stack = false, close = true, description = "A USB device.", decay = true },

    -- BANK VAULT USB
    ['usb_device_pink'] = { label = 'Pink USB Device', weight = 100, stack = false, close = true, description = "A USB device.", decay = true },
    
    -- YACHT USB
    ['usb_device_black'] = { label = 'Black USB Device', weight = 100, stack = false, close = true, description = "A USB device.", decay = true },
    

    ['battery'] = { label = 'Battery', weight = 100, stack = false, close = true, description = 'A powerful battery.', decay = true },
    ['wifi_card'] = { label = 'Wifi Card', weight = 100, stack = false, close = true, description = 'A high powered wifi card.', decay = true },


    ------------------
    --- MAZEBANK ITEMS
    ------------------
    ['circuitbreaker'] = { label = 'Circuit Breaker', weight = 100, stack = false, close = true, description = 'A device used to break circuits.', decay = true },
    ['mzcard'] = { label = 'Access Card', weight = 50, stack = false, close = true, description = 'Allows you to access some areas of MazeBank', decay = true },


    --------------
    -- GG Boosting
    --------------
    ['gg_boost_plate'] = { label = 'Boosting Plate', weight = 100, stack = false, close = true, description = 'A fake plate for boosting.', decay = true },
    ['gg_boosting_tablet'] = { label = 'Boosting Tablet', weight = 100, stack = false, close = true, description = 'A boosting tablet.', decay = true },
    ['gg_rattle_can'] = { label = 'Rattle Can', weight = 100, stack = false, close = true, description = '?????', decay = true },
    ['gg_signal_jammer'] = { label = 'Signal Jammer', weight = 100, stack = false, close = true, description = 'A boosting tablet.', decay = true },
    ['gg_tracker_scrambler'] = { label = 'Tracker Scrambler', weight = 100, stack = false, close = true, description = 'A boosting tablet.', decay = true },
    ["gg_wire_cutters"] = { label = "Wire Cutters", weight = 1000, stack = false, close = true, description = "Cut the wires within the vehicle to stop alarms.", },


    -----------------------
    -- FLEECA ROBBERY ITEMS
    -----------------------
    ['fleeca_security_card'] = { label = 'Fleeca Security Card', weight = 50, stack = false, close = true, description = "Security card for Fleeca Bank", },
    ['green_card'] = { label = 'Green Card', weight = 50, stack = false, close = true, description = "Green access card", },


    ----------------
    -- YACHT ROBBERY
    ----------------
    ["yachtcodes"] = { label = "Yacht Access Codes", weight = 200, stack = false, close = true, description = "The first half of codes for the Yacht", consume = 0, client = { image = "yachtcodes.png" }, server = { export = 'sd-yacht.useYachtcodes' } },
    ["casinocodes"] = { label = "Casino Access Codes", weight = 200, stack = false, close = true, description = "The first half of codes for the Casino", consume = 0, client = { image = "casinocodes.png" }, server = { export = 'sd-yacht.useCasinocodes' } },
    ["secured_safe"] = { label = "Safe", weight = 200, stack = false, close = true, description = "Meant to protect valuables", consume = 0, client = { image = "secured_safe.png" } },
    ["expensive_champagne"] = { label = "Champagne", weight = 200, stack = true, close = true, description = "A sparkling wine from France", consume = 0, client = { image = "expensive_champagne.png" } },
    ["default_gateway_override"] = { label = "Gateway Override", weight = 200, stack = false, close = true, description = "A default gateway override on a usb", consume = 0, client = { image = "default_gateway_override.png" } },
    ["revivekit"] = { label = "Revival Kit", weight = 3000, stack = false, close = false, description = "When your pal needs that pick me up", consume = 0, client = { image = "revivekit.png" }, server = { export = 'sd-yacht.useRevivekit' } },


    ----------------
    --TRUCKING ITEMS
    ----------------
    ['truckingtablet'] = { label = 'Trucking tablet', weight = 0, description = "There is an app on that", client = { export = 'kub_trucking.truckingtablet', } },

    ----------------
    -- FISHING ITEMS
    ----------------
    ['fishing_rod'] = { label = 'Fishing Rod', weight = 100, stack = false, close = false, description = "A standard fishing rod", client = { image = "fishing_rod.png" } },
    ['advanced_fishing_rod'] = { label = 'Advanced Fishing Rod', weight = 150, stack = false, close = false, description = "A pro fishing rod", client = { image = "advanced_fishing_rod.png" } },
    ['fishing_net'] = { label = 'Fishing Net', weight = 200, stack = false, close = false, description = "A net for fishing", client = { image = "fishing_net.png" } },
    ['bait_worms'] = { label = 'Bait Worms', weight = 50, stack = true, close = false, description = "Worms used as bait for fishing", client = { image = "bait_worms.png" } },
    ['standard_lure'] = { label = 'Standard Lure', weight = 50, stack = true, close = false, description = "A standard fishing lure", client = { image = "standard_lure.png" } },
    ['pro_lure'] = { label = 'Pro Lure', weight = 75, stack = true, close = false, description = "A professional fishing lure", client = { image = "pro_lure.png" } },
    ['fishing_shoe'] = { label = 'Wet Shoe', weight = 100, stack = false, close = false, description = "A wet shoe", client = { image = "fishing_shoe.png" } },
    ['raw_trout'] = { label = 'Raw Trout', weight = 100, stack = true, close = false, description = "A freshly caught trout", client = { image = "raw_trout.png" } },
    ['raw_mackerel'] = { label = 'Raw Mackerel', weight = 110, stack = true, close = false, description = "A freshly caught mackerel", client = { image = "raw_mackerel.png" } },
    ['raw_butterfish'] = { label = 'Raw Butterfish', weight = 120, stack = true, close = false, description = "A freshly caught butterfish", client = { image = "raw_butterfish.png" } },
    ['raw_crab'] = { label = 'Crab', weight = 130, stack = true, close = false, description = "A freshly caught crab", client = { image = "crab.png" } },
    ['raw_lobster'] = { label = 'Lobster', weight = 150, stack = true, close = false, description = "A freshly caught lobster", client = { image = "lobster.png" } },
    ['raw_stingray'] = { label = 'Stingray', weight = 160, stack = true, close = false, description = "A freshly caught stingray", client = { image = "stingray.png" } },
    ['raw_hammerhead_shark'] = { label = 'Hammerhead Shark', weight = 200, stack = true, close = false, description = "A freshly caught hammerhead shark", client = { image = "hammerhead_shark.png" } },
    ['raw_sea_turtle'] = { label = 'Sea Turtle', weight = 250, stack = true, close = false, description = "A freshly caught sea turtle", client = { image = "sea_turtle.png" } },
    ['fillet_trout'] = { label = 'Fillet Trout', weight = 100, stack = true, close = false, description = "A fillet of trout", client = { image = "fillet_trout.png" } },
    ['fillet_mackerel'] = { label = 'Fillet Mackerel', weight = 110, stack = true, close = false, description = "A fillet of mackerel", client = { image = "fillet_mackerel.png" } },
    ['fillet_butterfish'] = { label = 'Fillet Butterfish', weight = 120, stack = true, close = false, description = "A fillet of butterfish", client = { image = "fillet_butterfish.png" } },
    ['crab_meat'] = { label = 'Crab Meat', weight = 130, stack = true, close = false, description = "Fresh crab meat", client = { image = "crab_meat.png" } },
    ['lobster_tail'] = { label = 'Lobster Tail', weight = 150, stack = true, close = false, description = "Fresh lobster tail", client = { image = "lobster_tail.png" } },
    ['stingray_meat'] = { label = 'Stingray Meat', weight = 160, stack = true, close = false, description = "Fresh stingray meat", client = { image = "stingray_meat.png" } },
    ['hammerhead_shark_meat'] = { label = 'Hammerhead Shark Meat', weight = 200, stack = true, close = false, description = "Fresh hammerhead shark meat", client = { image = "hammerhead_shark_meat.png" } },
    ['sea_turtle_meat'] = { label = 'Sea Turtle Meat', weight = 250, stack = true, close = false, description = "Fresh sea turtle meat", client = { image = "sea_turtle_meat.png" } },

    ---------------------
    -- MDT/DISPATCH ITEMS
    ---------------------
    ['mdt'] = { label = 'Mobile Data Terminal', weight = 250, stack = true, consume = 0, close = true, description = "", client = { export = 'kartik-mdt.openMDT' } },
    ['dispatch'] = { label = 'Dispatch', weight = 250, stack = true, consume = 0, close = true, description = "", client = { export = 'kartik-mdt.openDispatch' } },
    ['bodycam'] = {
        label = 'Bodycam',
        weight = 250,
        stack = true,
        consume = 0,
        close = true,
        description = "",
        client = {
            export = 'kartik-mdt.ToggleBodycam',
            remove = function(total)
                if total < 1 then
                    TriggerServerEvent('kartik-mdt:server:removeBodycam')
                end
            end
        }
    },

    ------------------
    -- TRAPHOUSE ITEMS
    ------------------
    ["gang-keychain"] = { label = "Keychain", weight = 50, stack = true, close = true, description = "A keychain with a load of oddly labelled keys", client = { image = "gang-keychain.png" } },
    ["safecracker"] = { label = "Safe Cracker", weight = 500, stack = true, close = true, description = "A specialized tool used for breaking into safes.", client = { image = "safecracker.png" } },


    ----------------
    -- HOUSING ITEMS
    ----------------
    ["house_laptop"] = { label = "Housing Laptop", weight = 1, stack = true, close = false, },
    ["fakeplate"] = { label = "Fake Plate Kit", weight = 200, stack = true, close = false, },

    -----------
    -- CONE/UNO
    -----------
    ["conedeck"] = { label = "cOne Deck", weight = 100, consume = 1, stack = true, close = true, client = { image = "conedeck.png", export = "cdev_cOne.createTableOXItem", } },

    ------------------
    -- WEED SHOP ITEMS
    ------------------
    -- ["ccchronic"] = { label = "Crystal Cream Chronic", weight = 100, stack = true, close = false },
    -- ["fcbutter"] = { label = "Frosty Coffee Butter", weight = 100, stack = true, close = false },
    -- ['dpherb'] = { label = 'DP Herb', weight = 100, stack = true, close = true, consume = 1, description = "A special herb.", client = { event = 'crp-businesses:useDpherb' } },
    -- ["melmarshmallow"] = { label = "Melty Marshmallow", weight = 200, stack = true, close = false },
    -- ["dubbratbrownies"] = { label = "Double Bratty Brownies", weight = 200, stack = true, close = false },
    -- ["dbjuice"] = { label = "Dumb Bitch Juice", weight = 200, stack = true, close = false },
    -- ["greenpops"] = { label = "Green swirl pops", weight = 200, stack = true, close = false },
    -- ["dankdonut"] = { label = "Dankable donuts", weight = 200, stack = true, close = false },
    -- ["bushenergy"] = { label = "Bush Energy", weight = 200, stack = true, close = false },
    -- ["cheeseballs"] = { label = "Bush Balls", weight = 200, stack = true, close = false },
    -- ["pizza"] = { label = "Pizza", weight = 200, stack = true, close = false },
    -- ["soda"] = { label = "Soda", weight = 200, stack = true, close = false },
    -- ["marshmallow"] = { label = "Marshmallow", weight = 50, stack = true, close = false },
    -- ["puffedrice"] = { label = "Puffed Rice", weight = 50, stack = true, close = false },
    -- ["chocolate"] = { label = "Chocolate", weight = 50, stack = true, close = false },
    -- ["brownie"] = { label = "Brownie", weight = 100, stack = true, close = false },
    -- ["fruitjuice"] = { label = "Fruit Juice", weight = 60, stack = true, close = false },
    -- ["lollypopstick"] = { label = "Lollipop Stick", weight = 10, stack = true, close = false },
    -- ["donut"] = { label = "Donut", weight = 100, stack = true, close = false },
    -- ["package"] = { label = "Suspicious Package", weight = 10000, stack = false, close = false, description = "A mysterious package.. Scary!", consume = 0, client = { image = "package.png" } },

    
    -----------------
    -- Chopping ITEMS
    -----------------
    ['ls_auto_parts'] = { label = 'Auto Parts', weight = 5, },
    ['ls_torch'] = { label = 'Torch', weight = 275, },
    ['ls_lug_wrench'] = { label = 'Lug Wrench', weight = 225, },
    ['ls_vehicle_finder'] = { label = 'Vehicle Finder', weight = 175, },

    ------------------
    --- Clothing Items
    ------------------
    ['gang_chain'] = { label = 'Gang Chain', weight = 50, stack = false, consume = 0, client = { image = 'gang_chain.png' }, server = { export = 'crp-clothingitems.SetGangClothing' } },
    ['mc_vest'] = { label = 'MC Kutte', weight = 100, stack = false, consume = 0, client = { image = 'mc_vest.png' }, server = { export = 'crp-clothingitems.SetGangClothing' } },
    ['gang_flag'] = { label = 'Gang Flag', weight = 100, stack = false, consume = 0, client = { image = 'gang_flag.png' }, server = { export = 'crp-clothingitems.SetGangClothing' } },
    ['flag'] = { label = 'Flag', weight = 100, stack = false, consume = 1, client = { image = 'flag.png' }, server = { export = 'crp-clothingitems.SetClothingItem' } },
    ['hat'] = { label = 'Hat', weight = 100, stack = false, consume = 1, client = { image = 'hat.png' }, server = { export = 'crp-clothingitems.SetClothingItem' } },
    ['mask'] = { label = 'Mask', weight = 100, stack = false, consume = 1, client = { image = 'mask.png' }, server = { export = 'crp-clothingitems.SetClothingItem' } },
    ['shoes'] = { label = 'Shoes', weight = 100, stack = false, consume = 1, client = { image = 'shoes.png' }, server = { export = 'crp-clothingitems.SetClothingItem' } },

    ['speaker'] = { label = 'Speaker', weight = 0, description = 'Speaker.', consume = 0, server = { export = 'rahe-speakers.speaker' } },
}