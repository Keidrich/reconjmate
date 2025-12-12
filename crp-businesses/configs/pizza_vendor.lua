local pizza_vendor = {}

pizza_vendor.JobName = 'pizza_vendor'
pizza_vendor.JobLabel = 'Pizza Vendor'

pizza_vendor.Blip = {
    coords = vector3(-521.34, -688.48, 33.67),
    sprite = 120,
    color = 1,
    scale = 0.6,
    label = "Pizza Vendor"
}

pizza_vendor.Duty = true

pizza_vendor.DutyTarget = {
    coords = vec3(-521.25, -718.45, 34.0),
	size = vec3(0.40000000000001, 0.25, 0.55000000000001),
	rotation = 35.0,
}

pizza_vendor.Stashes = {
    {
        id = 'pizza_vendor_fridge',
        label = 'Snr. Buns Fridge',
        icon = 'fa-solid fa-snowflake',
        coords = vec3(-507.75, -686.25, 34.0),
        size = vec3(0.25, 3.25, 4.0),
        rotation = 0.0,
        slots = 100,
        weight = 3000000,
    },
    {
        id = 'pizza_vendor_warmer',
        label = 'Snr. Buns Warmer',
        icon = 'fa-solid fa-fire',
        coords = vec3(-506.75, -691.3, 34.0),
        size = vec3(1.6, 1.05, 1.8),
        rotation = 0.0,
        slots = 50,
        weight = 1500000,
    },
}

pizza_vendor.CraftingStations = {
    prepare = {
        label = "Prepare Food",
        coords = vec3(-520.35, -722.8, 33.0),
	    size = vec3(0.65, 1.8, 2.95),
	    rotation = 35.25,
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
        coords = vec3(-521.45, -720.05, 34.0),
	    size = vec3(0.75, 1.8, 2.95),
	    rotation = 350.25,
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
    cuttery = {
        label = "Use Cuttery Station",
        coords = vec3(-517.85, -722.55, 33.4),
	    size = vec3(0.6, 0.7, 1.8),
	    rotation = 125.5,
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
        coords = vec3(-523.65, -717.9, 33.15),
	    size = vec3(0.75, 1.1, 2.75),
	    rotation = 28.0,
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

pizza_vendor.Registers = {
    {
        id = 'pizza_vendor_register_1',
        coords = vec3(-518.05, -719.8, 33.55),
	    size = vec3(1.0, 1.0, 1.7),
	    rotation = 35.25,
    },
}

pizza_vendor.Trays = {
    {
        id = 'pizza_vendor_tray',
        label = 'Tray 1',
        coords = vec3(-508.3, -695.15, 33.85),
        size = vec3(0.4, 0.6, 0.65),
        rotation = 0.0,
        slots = 10,
        weight = 20000,
        icon = 'fa-solid fa-hand-holding'
    },
    {
        id = 'pizza_vendor_tray1',
        label = 'Tray 2',
        coords = vec3(-508.35, -696.65, 33.9),
        size = vec3(0.4, 0.6, 0.65),
        rotation = 0.0,
        slots = 10,
        weight = 20000,
        icon = 'fa-solid fa-hand-holding'
    },
}

return pizza_vendor
