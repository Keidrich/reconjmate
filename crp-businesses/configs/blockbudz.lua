local blockbudz = {}

blockbudz.JobName = 'blockbudz'

blockbudz.Duty = true

blockbudz.DutyTarget = {
    coords = vec3(244.75, -1960.65, 23.6),
	size = vec3(0.5, 0.35, 0.55000000000001),
	rotation = 319.25,
}

blockbudz.Blip = {
    coords = vector3(234.58, -1953.24, 23.05),
    sprite = 140,
    color = 2,
    scale = 0.7,
    label = "Block Budz"
}

blockbudz.Stashes = {
    {
        id = 'blockbudz_bar_fridge',
        label = 'Block Budz Storage',
        name = "storage",
	    coords = vec3(241.8, -1966.9, 22.0),
	    size = vec3(0.9, 2.65, 4.0),
	    rotation = 48.5,
        slots = 75,
        weight = 800000,
        icon = 'fa-solid fa-snowflake'
    },
    {
        id = 'bushweed_fridge_cabinet',
        label = 'Storage Cabinet',
        coords = vec3(226.05, -1956.15, 23.0),
	    size = vec3(0.7, 2.0, 4.0),
	    rotation = 139.75,
        slots = 75,
        weight = 800000,
        icon = 'fa-solid fa-wine-bottle'
    }
}

blockbudz.CraftingStations = {
    -- bar = {
    --     label = "Mix Drinks",
    --     coords = vec3(-1389.712890625, -677.03369140625, 25.038536071777),
    --     radius = 0.7,
    --     recipes = {
    --         ["ccchronic"] = {
    --             ingredients = {
    --                 driedweed = 4,
    --                 rollingpaper = 1,
    --             },
    --             time = 5000,
    --             anim = { dict = 'mp_ped_interaction', clip = 'handshake_guy_a' },
    --             prop = { model = 'prop_cocktail_glass' },
    --             icon = 'fa-solid fa-whiskey-glass'
    --         },
    --     }
    -- },
    kitchen = {
        label = "Prepare Product",
        coords = vec3(243.5, -1960.65, 21.2),
	    size = vec3(0.95, 2.2, 4.0),
	    rotation = 50.0,
        radius = 0.6,
        recipes = {
            ["ccchronic"] = {
                ingredients = {
                    driedweed = 4,
                    rollingpaper = 1,
                },
                output = 1,
                time = 5000,
                anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
                prop = { model = 'prop_cs_ciggy_01' }, -- works in GTA base
                icon = 'fa-solid fa-cannabis'
            },
            ["fcbutter"] = {
                ingredients = {
                    driedweed = 4,
                    rollingpaper = 1,
                },
                output = 1,
                time = 5000,
                anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
                prop = { model = 'prop_cs_ciggy_01' },
                icon = 'fa-solid fa-cannabis'
            },
            ["dpherb"] = {
                ingredients = {
                    driedweed = 4,
                    rollingpaper = 1,
                },
                output = 1,
                time = 5000,
                anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
                prop = { model = 'prop_cs_ciggy_01' },
                icon = 'fa-solid fa-cannabis'
            },
            -- ["melmarshmallow"] = {
            --     ingredients = {
            --         driedweed = 3,   -- weed infusion
            --         marshmallow = 2, -- melted binder
            --         puffedrice = 2,  -- cereal base (like Rice Krispies)
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },
            -- ["dubbratbrownies"] = {
            --     ingredients = {
            --         driedweed = 3,             -- infused cannabis
            --         crux_chocolatetopping = 2, -- key brownie flavor
            --         brownie = 1,               -- base structure
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },
            -- ["dbjuice"] = {
            --     ingredients = {
            --         driedweed = 3,  -- cannabis infusion
            --         fruitjuice = 2, -- thirst quenching base
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },
            -- ["greenpops"] = {
            --     ingredients = {
            --         driedweed = 2,     -- weed infusion
            --         sugar = 2,         -- candy base
            --         lollypopstick = 1, -- stick for popsicle
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },
            -- ["dankdonut"] = {
            --     ingredients = {
            --         driedweed = 2, -- infused cannabis
            --         donut = 1,     -- donut base
            --         sugar = 2,     -- sweetness
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },

            -- ["bushenergy"] = {
            --     ingredients = {
            --         driedweed = 2,  -- cannabis infusion
            --         fruitjuice = 1, -- quick energy
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },

            -- ["bushballs"] = {
            --     ingredients = {
            --         driedweed = 2,  -- cannabis infusion
            --         fruitjuice = 1, -- quick energy
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },

            -- ["moescoco"] = {
            --     ingredients = {
            --         driedweed = 2,  -- cannabis infusion
            --         fruitjuice = 1, -- quick energy
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },

            
            -- ["tamgums"] = {
            --     ingredients = {
            --         driedweed = 2,  -- cannabis infusion
            --         fruitjuice = 1, -- quick energy
            --     },
            --     time = 5000,
            --     anim = { dict = 'mini@repair', clip = 'fixing_a_ped' },
            --     prop = { model = 'prop_cs_ciggy_01' },
            --     icon = 'fa-solid fa-cannabis'
            -- },
        }
    }
}

blockbudz.Registers = {
    -- {
    --     id = 'blockbudz_weed_1',
    --     coords = vec3(-508.1, -694.45, 33.9),
    --     size = vec3(0.4, 0.5, 0.65),
    --     rotation = 0.0,
    -- },
    -- {
    --     id = 'bush_weed_2',
    --     coords = vec3(-508.05, -695.9, 34.0),
    --     size = vec3(0.4, 0.5, 0.65),
    --     rotation = 0.0,
    -- },
}

blockbudz.Trays = {
    {
        id = 'blockbudz_tray',
        label = 'Front Tray',
        stationKey = 'bar',
        coords = vec3(109.69999694824, -0.34999999403954, 67.802787780762),
        prop = {
            model = 'prop_cs_silver_tray',
            offset = vec3(0.0, 0.0, 0.0),
            heading = -110.527
        },
        slots = 10,
        weight = 20000,
        icon = 'fa-solid fa-wine-glass'
    },
    {
        id = 'bush_tray1',
        label = 'Left Tray',
        stationKey = 'bar',
        coords = vec3(108.800, 2.450, 67.792),
        prop = {
            model = 'prop_cs_silver_tray',
            offset = vec3(0.0, 0.0, 0.0),
            heading = 159.959
        },
        slots = 10,
        weight = 20000,
        icon = 'fa-solid fa-wine-glass'
    },
}

return blockbudz
