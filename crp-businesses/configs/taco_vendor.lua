local taco_vendor = {}

taco_vendor.JobName = 'taco_vendor'
taco_vendor.JobLabel = 'Taco Vendor'

taco_vendor.Blip = {
    coords = vector3(-521.34, -688.48, 33.67),
    sprite = 120,
    color = 1,
    scale = 0.6,
    label = "Taco Vendor"
}

taco_vendor.Duty = true

taco_vendor.DutyTarget = {
    coords = vec3(-516.85, -722.7, 34.1),
	size = vec3(0.25, 0.3, 0.40000000000001),
	rotation = 309.0,
}

taco_vendor.Stashes = {
    {
        id = 'taco_vendor_fridge',
        label = 'Snr. Buns Fridge',
        icon = 'fa-solid fa-snowflake',
        coords = vec3(-507.75, -686.25, 34.0),
        size = vec3(0.25, 3.25, 4.0),
        rotation = 0.0,
        slots = 100,
        weight = 3000000,
    },
    {
        id = 'taco_vendor_warmer',
        label = 'Snr. Buns Warmer',
        icon = 'fa-solid fa-fire',
        coords = vec3(-506.75, -691.3, 34.0),
        size = vec3(1.6, 1.05, 1.8),
        rotation = 0.0,
        slots = 50,
        weight = 1500000,
    },
}

taco_vendor.CraftingStations = {
    prepare = {
        label = "Prepare Food",
        coords = vec3(-513.9, -726.9, 33.0),
	    size = vec3(0.75, 0.7, 2.35),
	    rotation = 38.0,
        recipes = {
            ["cooked_hamburger"] = {
                ingredients = {
                    raw_hamburger = 1,
                },
                output = 2, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'idle_b',
                    dict = 'amb@prop_human_bbq@male@idle_a',
                    flag = 50,  
                },
                prop = {
                    model = 'bzzz_food_grill_burger_grill_a',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-fire-burner'
            },
            ["grilled_chicken"] = {
                ingredients = {
                    chicken = 1,
                },
                output = 2, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'idle_b',
                    dict = 'amb@prop_human_bbq@male@idle_a',
                },
                prop = {
                    model = 'bzzz_food_grill_chicken_grill_d',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-fire-burner'
            },
            ["grilled_steak"] = {
                ingredients = {
                    steak = 1,
                },
                output = 2, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'idle_b',
                    dict = 'amb@prop_human_bbq@male@idle_a',
                },
                prop = {
                    model = 'bzzz_food_grill_steak_grill_d',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-fire-burner'
            },
        }
    },
    grill = {
        label = "Use Grill",
        coords = vec3(-517.65, -726.75, 33.4),
	    size = vec3(0.85, 0.95, 1.8),
	    rotation = 38.0,
        recipes = {
            ["cooked_hamburger"] = {
                ingredients = {
                    raw_hamburger = 1,
                },
                output = 2, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'idle_b',
                    dict = 'amb@prop_human_bbq@male@idle_a',
                    flag = 50,
                },
                prop = {
                    model = 'bzzz_food_grill_burger_grill_a',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-fire-burner'
            },
            ["grilled_chicken"] = {
                ingredients = {
                    chicken = 1,
                },
                output = 2, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'idle_b',
                    dict = 'amb@prop_human_bbq@male@idle_a',
                },
                prop = {
                    model = 'bzzz_food_grill_chicken_grill_d',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-fire-burner'
            },
            ["grilled_steak"] = {
                ingredients = {
                    steak = 1,
                },
                output = 2, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'idle_b',
                    dict = 'amb@prop_human_bbq@male@idle_a',
                },
                prop = {
                    model = 'bzzz_food_grill_steak_grill_d',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-fire-burner'
            },
        }
    },
    fryer = {
        label = "Use Fryer",
        coords = vec3(-514.75, -727.5, 33.35),
	    size = vec3(0.75, 0.95, 2.35),
	    rotation = 38.0,
        recipes = {
            ["snr_fries"] = {
                ingredients = {
                    sliced_potato = 2,
                },
                time = 10000,
                output = 1, -- # of items to give
                anim = {
                    clip = 'brotheradrianhasshown_2',
                    dict = 'special_ped@jane@monologue_5@monologue_5c',
                },
                icon = 'fa-solid fa-stroopwafel'
            },
            ["snr_mozzsticks"] = {
                ingredients = {
                    sliced_cheese = 2,
                },
                time = 10000,    
                output = 1, -- # of items to give
                anim = {
                    clip = 'brotheradrianhasshown_2',
                    dict = 'special_ped@jane@monologue_5@monologue_5c',
                },
                icon = 'fa-solid fa-stroopwafel'
            },
        }
    },
    cuttery = {
        label = "Use Cuttery Station",
        coords = vec3(-516.8, -727.75, 33.1),
	    size = vec3(0.65, 0.75, 1.85),
	    rotation = 37.5,
        recipes = {
            ["sliced_cheese"] = {
                ingredients = {
                    cheese = 1,
                },
                output = 3, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'hack_loop',
                    dict = 'mp_prison_break',
                },
                icon = 'fa-solid fa-utensils'
            },
            ["sliced_onion"] = {
                ingredients = {
                    onion = 1,
                },
                output = 3, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'hack_loop',
                    dict = 'mp_prison_break',
                },
                icon = 'fa-solid fa-utensils'
            },
            ["sliced_tomato"] = {
                ingredients = {
                    tomato = 1,
                },
                output = 3, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'hack_loop',
                    dict = 'mp_prison_break',
                },
                icon = 'fa-solid fa-utensils'
            },
            ["sliced_potato"] = {
                ingredients = {
                    potato = 1,
                },
                output = 5, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'hack_loop',
                    dict = 'mp_prison_break',
                },
                icon = 'fa-solid fa-utensils'
            },
        }
    },
    drinks = {
        label = "Use Drink Machine",
        coords = vec3(-518.55, -725.3, 33.35),
	    size = vec3(0.75, 1.7, 2.4),
	    rotation = 38.0,
        recipes = {
            ["snr_drink_ecola"] = {
                ingredients = {
                    snr_drinkcup_empty = 1,
                    cola = 1,
                    ice = 1,
                },
                time = 6000,
                output = 1,
                prop = {
                    model = 'sb_drinkcup_full',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                anim = {
                    clip = 'idle_c',
                    dict = 'amb@world_human_drinking@coffee@male@idle_a',
                },
                icon = 'fa-solid fa-mug-saucer'
            },
            ["snr_drink_sprunk"] = {
                ingredients = {
                    snr_drinkcup_empty = 1,
                    lemon = 1,
                    lime = 1,
                    ice = 1,
                },
                time = 6000,
                output = 1,
                prop = {
                    model = 'sb_drinkcup_full',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                anim = {
                    clip = 'idle_c',
                    dict = 'amb@world_human_drinking@coffee@male@idle_a',
                },
                icon = 'fa-solid fa-mug-saucer'
            },
            ["snr_drink_mountainblast"] = {
                ingredients = {
                    snr_drinkcup_empty = 1,
                    mint = 1,
                    lime = 1,
                    ice = 1,
                },
                time = 6000,
                output = 1,
                prop = {
                    model = 'sb_drinkcup_full',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                anim = {
                    clip = 'idle_c',
                    dict = 'amb@world_human_drinking@coffee@male@idle_a',
                },
                icon = 'fa-solid fa-mug-saucer'
            },
        }
    }
}

taco_vendor.Registers = {
    {
        id = 'taco_vendor_register_1',
        coords = vec3(-514.5, -724.75, 33.25),
	    size = vec3(0.65, 0.75, 2.0),
	    rotation = 37.5,
    },
}

taco_vendor.Trays = {
    {
        id = 'taco_vendor_tray',
        label = 'Tray 1',
        coords = vec3(-508.3, -695.15, 33.85),
        size = vec3(0.4, 0.6, 0.65),
        rotation = 0.0,
        slots = 10,
        weight = 20000,
        icon = 'fa-solid fa-hand-holding'
    },
    {
        id = 'taco_vendor_tray1',
        label = 'Tray 2',
        coords = vec3(-508.35, -696.65, 33.9),
        size = vec3(0.4, 0.6, 0.65),
        rotation = 0.0,
        slots = 10,
        weight = 20000,
        icon = 'fa-solid fa-hand-holding'
    },
}

return taco_vendor
