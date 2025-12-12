local snrbuns = {}

snrbuns.JobName = 'snrbuns'
snrbuns.JobLabel = 'Senior Buns'

snrbuns.Blip = {
    coords = vector3(-521.34, -688.48, 33.67),
    sprite = 120,
    color = 1,
    scale = 0.6,
    label = "Senior Buns Plaza"
}

snrbuns.Duty = true

snrbuns.DutyTarget = {
    coords = vec3(-504.5, -696.2, 33.75),
	size = vec3(0.3, 0.5, 0.9),
	rotation = 0.0,
}

snrbuns.Stashes = {
    {
        id = 'snrbuns_fridge',
        label = 'Snr. Buns Fridge',
        icon = 'fa-solid fa-snowflake',
        coords = vec3(-507.75, -686.25, 34.0),
        size = vec3(0.25, 3.25, 4.0),
        rotation = 0.0,
        slots = 100,
        weight = 3000000,
    },
    {
        id = 'snrbuns_warmer',
        label = 'Snr. Buns Warmer',
        icon = 'fa-solid fa-fire',
        coords = vec3(-506.75, -691.3, 34.0),
        size = vec3(1.6, 1.05, 1.8),
        rotation = 0.0,
        slots = 50,
        weight = 1500000,
    },
}

snrbuns.CraftingStations = {
    grill = {
        label = "Use Grill",
        coords = vec3(-504.4, -684.55, 33.4),
        size = vec3(0.55, 1.95, 1.7),
        rotation = 0.0,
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
        coords = vec3(-505.6, -684.3, 33.25),
        size = vec3(0.7, 1.6, 2.0),
        rotation = 0.0,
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
    fryer2 = {
        label = "Use Fryer",
        coords = vec3(-505.6, -686.75, 32.0),
        size = vec3(0.7, 1.6, 4.7),
        rotation = 0.0,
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
        coords = vec3(-502.25, -685.5, 33.45),
        size = vec3(0.75, 0.6, 1.75),
        rotation = 0.0,
        recipes = {
            ["sliced_cheese"] = {
                ingredients = {
                    cheese = 1,
                },
                output = 3, -- # of items to give
                time = 5000,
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
                time = 5000,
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
                time = 5000,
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
                time = 5000,
                anim = {
                    clip = 'hack_loop',
                    dict = 'mp_prison_break',
                },
                icon = 'fa-solid fa-utensils'
            },
        }
    },
    cuttery2 = {
        label = "Use Cuttery Station",
        coords = vec3(-502.2, -682.85, 33.45),
        size = vec3(0.75, 0.8, 1.6),
        rotation = 0.0,
        recipes = {
            ["sliced_cheese"] = {
                ingredients = {
                    cheese = 1,
                },
                output = 3, -- # of items to give
                time = 5000,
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
                time = 5000,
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
                time = 5000,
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
                output = 3, -- # of items to give
                time = 5000,
                anim = {
                    clip = 'hack_loop',
                    dict = 'mp_prison_break',
                },
                icon = 'fa-solid fa-utensils'
            },
        }
    },
    prep = {
        label = "Use Prep Table",
        coords = vec3(-505.25, -688.25, 33.65),
        size = vec3(0.55, 0.5, 0.95),
        rotation = 359.75,
        recipes = {
            ["snr_burger"] = {
                ingredients = {
                    buns = 2,
                    cooked_hamburger = 1,
                    sliced_cheese = 1,
                    sliced_onion = 1,
                    sliced_tomato = 1,
                    lettuce = 1,
                },
                output = 1, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'fullcut_cycle_v5_cokecutter',
                    dict = 'anim@amb@business@coc@coc_unpack_cut@',
                },
                prop = {
                    model = 'sb_burger',
                    bone = 28422,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-burger'
            },
            ["snr_burger_double"] = {
                ingredients = {
                    buns = 2,
                    cooked_hamburger = 2,
                    sliced_cheese = 2,
                    sliced_onion = 2,
                    sliced_tomato = 2,
                    lettuce = 1,
                },
                output = 1, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'fullcut_cycle_v5_cokecutter',
                    dict = 'anim@amb@business@coc@coc_unpack_cut@',
                },
                prop = {
                    model = 'sb_burger_double',
                    bone = 28422,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-burger'
            },
            ["snr_kebab_chicken"] = {
                ingredients = {
                    grilled_chicken = 2,
                    sliced_cheese = 2,
                    sliced_onion = 2,
                    sliced_tomato = 2,
                },
                output = 1, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'fullcut_cycle_v5_cokecutter',
                    dict = 'anim@amb@business@coc@coc_unpack_cut@',
                },
                prop = {
                    model = 'sb_kebab_chicken',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-drumstick-bite'
            },
            ["snr_kebab_steak"] = {
                ingredients = {
                    grilled_steak = 2,
                    sliced_cheese = 2,
                    sliced_onion = 2,
                    sliced_tomato = 2,
                },
                output = 1, -- # of items to give
                time = 10000,
                anim = {
                    clip = 'fullcut_cycle_v5_cokecutter',
                    dict = 'anim@amb@business@coc@coc_unpack_cut@',
                },
                prop = {
                    model = 'sb_kebab_steak',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-drumstick-bite'
            },
            ["snr_donut_choc"] = {
                ingredients = {
                    dough = 2,
                    chocolate_bar = 1,
                    sugar = 2,
                },
                output = 1, -- # of items to give
                time = 8000,
                anim = {
                    clip = 'fullcut_cycle_v5_cokecutter',
                    dict = 'anim@amb@business@coc@coc_unpack_cut@',
                },
                prop = {
                    model = 'bzzz_food_bakery_donut_b',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-cookie-bite'
            },
            ["snr_donut_van"] = {
                ingredients = {
                    dough = 2,
                    vanilla = 1,
                    sugar = 2,
                },
                output = 1, -- # of items to give
                time = 8000,
                anim = {
                    clip = 'fullcut_cycle_v5_cokecutter',
                    dict = 'anim@amb@business@coc@coc_unpack_cut@',
                },
                prop = {
                    model = 'bzzz_food_bakery_donut_g',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-cookie-bite'
            },
            ["snr_muffin"] = {
                ingredients = {
                    muffin_mix = 2,
                    vanilla = 1,
                    sugar = 1,
                },
                output = 1, -- # of items to give
                time = 8000,
                anim = {
                    clip = 'fullcut_cycle_v5_cokecutter',
                    dict = 'anim@amb@business@coc@coc_unpack_cut@',
                },
                prop = {
                    model = 'bzzz_food_bakery_donut_g',
                    bone = false,
                    pos = vector3(0.000000, 0.000000, 0.000000),
                    rot = vector3(0.000000, 0.000000, 0.000000),
                },
                icon = 'fa-solid fa-cookie-bite'
            },
        }
    },
    drinks = {
        label = "Use Drink Machine",
        coords = vec3(-505.3, -697.8, 33.6),
        size = vec3(0.35, 0.95, 2.15),
        rotation = 0.0,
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

snrbuns.Registers = {
    {
        id = 'snrbuns_register_1',
        coords = vec3(-508.1, -694.45, 33.9),
        size = vec3(0.4, 0.5, 0.65),
        rotation = 0.0,
    },
}

snrbuns.Trays = {
    {
        id = 'snrbuns_tray',
        label = 'Tray 1',
        coords = vec3(-508.3, -695.15, 33.85),
        size = vec3(0.4, 0.6, 0.65),
        rotation = 0.0,
        slots = 10,
        weight = 20000,
        icon = 'fa-solid fa-hand-holding'
    },
    {
        id = 'snrbuns_tray1',
        label = 'Tray 2',
        coords = vec3(-508.35, -696.65, 33.9),
        size = vec3(0.4, 0.6, 0.65),
        rotation = 0.0,
        slots = 10,
        weight = 20000,
        icon = 'fa-solid fa-hand-holding'
    },
}

return snrbuns
