return {

    -- plant config --
    showHealth = true, -- Set to true if you want health to be displayed on the plant
    maxWeight = 5, -- How much can a perfectly healthy plant weight?
    GrowthTime = 60, -- How many minutes it takes for a plant to grow
    Distance = 400, -- What's the distance in GTA units before the weed get spawned / despawned
    canClimb = false, -- Can the player climb on top of the weed plant(s)?

    -- Plant Update Config --
    updateInterval = 10, -- How many minutes inbetween plant state updates (water, hunger, deletion etc.)
    plantInterval = 45, -- How many seconds in between plants being updated? the lower the more heavy it's on the server the longer the more delay there is (30 - 60 seconds seem to be the sweatspot)
    damageLimit = 5, -- The threshold of water + fertilizer a plant can have before it starts taking damage
    thirstInterval = { min = 3, max = 10 }, -- The amount of thirst a plants loose every update interval
    hungerInterval = { min = 3, max = 10 }, -- The amount of hunger a plants loose every update interval
    healthInterval = { min = 10, max = 40 }, -- The amount of health a plants loose every update interval

    minWater = 10,
    minFertilizer = 20,

    -- Watering can Config --
    waterToDurability = 25, -- How much durability does the watering can get per water bottle
    maxWaterDurability = 100, -- From 0 to full water on a plant how much durability minus? ( 10 = 0-100% water only removes 10 durability from the watering can)
    canWeight = 5, -- How much can a watering can weight when it's full of water

    -- Brick Config --
    driedWeight = 50, -- How much does 1 dried weed weight? if you change it inside your inventory change it here for the weed bricks
    minWeed = 5, -- How much dried weed minimum can you use to make a brick?
    maxWeed = 50, -- How much dried weed maximum can you use to make a brick?


    -- Misc stuff --
    circleProgress = false, -- Use circle progress bar instead of the default one
    clearPlantingAnim = true, -- Clear the planting animation IMMEDIATELY after planting a plant


    secondsToDecay = 7200, -- How many seconds does it take for a plant to decay down to dried weed? (Default 7200 seconds = 2 hours)
    advancedPercentageToDry = 25, -- What percentage of the secondsToDecay for the time to take. (e.g. 7200 - (7200 * (10 / 100)))

    -- Here are ALL the item names for all the items used for weed growing, change them incase your server uses different names and such.
    Items = {
        water = 'water_bottle',
        wateringcan = 'wateringcan',
        fertilizer = 'fertilizer',
        emptybag = 'empty_baggies',
        fullbag = 'weed_bag',
        driedweed = 'weed_bud',
        weedbrick = 'weedbrick',
        scale = 'scale',
        rollingpaper = 'rollingpaper',
        joint = 'joint',
    },

    -- Placement Config --
    allowedMaterials = {
        [-1286696947] = true,
        [-1942898710] = true,
        [-1595148316] = true,
        [-1885547121] = true,
        [-2041329971] = true,
        [-840216541] = true,
        [-461750719] = true,
        [-700658213] = true,
        [-913351839] = true,
        [1109728704] = true,
        [1635937914] = true,
        [1333033863] = true,
        [1144315879] = true,
        [2128369009] = true,
        [951832588] = true,
        [581794674] = true,
        [510490462] = true,
    },

    strainProps = {
        ["OG_Kush"] = {
            [1] = 'bzzz_plant_weed_pot_green_a',
            [2] = 'bzzz_plant_weed_pot_green_b',
            [3] = 'bzzz_plant_weed_pot_green_c',
            [4] = 'bzzz_plant_weed_pot_green_d',
        },
        ["Gelato"] = {
            [1] = 'bzzz_plant_weed_pot_sunny_a',
            [2] = 'bzzz_plant_weed_pot_sunny_b',
            [3] = 'bzzz_plant_weed_pot_sunny_c',
            [4] = 'bzzz_plant_weed_pot_sunny_d',
        },
        ["Blue_Dream"] = {
            [1] = 'bzzz_plant_weed_pot_blue_a',
            [2] = 'bzzz_plant_weed_pot_blue_b',
            [3] = 'bzzz_plant_weed_pot_blue_c',
            [4] = 'bzzz_plant_weed_pot_blue_d',
        },
        ["Northern_Lights"] = {
            [1] = 'bzzz_plant_weed_pot_cyan_a',
            [2] = 'bzzz_plant_weed_pot_cyan_b',
            [3] = 'bzzz_plant_weed_pot_cyan_c',
            [4] = 'bzzz_plant_weed_pot_cyan_d',
        },
        ["Grandaddy_Purple"] = {
            [1] = 'bzzz_plant_weed_pot_maroon_a',
            [2] = 'bzzz_plant_weed_pot_maroon_b',
            [3] = 'bzzz_plant_weed_pot_maroon_c',
            [4] = 'bzzz_plant_weed_pot_maroon_d',
        },
        ["Pineapple_Express"] = {
            [1] = 'bzzz_plant_weed_pot_yellow_a',
            [2] = 'bzzz_plant_weed_pot_yellow_b',
            [3] = 'bzzz_plant_weed_pot_yellow_c',
            [4] = 'bzzz_plant_weed_pot_yellow_d',
        },
    },

    objectOffsets = {
        { offset = vec3(0.0, 0.0, 0.0) },
        { offset = vec3(0.0, 0.0, 0.0) },
        { offset = vec3(0.0, 0.0, 0.0) },
        { offset = vec3(0.0, 0.0, 0.0) },
    }
}