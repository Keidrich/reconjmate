local bahamamamas = {}

bahamamamas.Blip = {
    coords = vector3(-1393.47, -605.38, 30.32),
    sprite = 106,
    color = 3,
    scale = 0.7,
    label = "Bahama Mamas"
}

bahamamamas.JobName = 'bahamamamas'

bahamamamas.Duty = true

bahamamamas.DutyTarget = {
    coords = vec3(-1383.7, -592.45, 30.0),
	size = vec3(0.75, 0.6, 2.1),
	rotation = 21.5,
}

bahamamamas.Stashes = {
    {
        id = "bahama mamas fridge",
        label = "Fridge",
	    coords = vec3(-1401.8, -597.35, 30.0),
        radius = 0.3,
        slots = 75,
        weight = 1200000,
	    size = vec3(1.25, 0.4, 2.1),
	    rotation = 33.0,
        icon = 'fa-solid fa-snowflake'
    },
    {
        id = "bahamamas cabinet",
        label = "Liquor Cabinet",
	    coords = vec3(-1404.05, -598.85, 30.0),
	    size = vec3(1.25, 0.4, 2.1),
        slots = 75,
        radius = 0.2,
        weight = 1200000,
	    rotation = 33.0,
        icon = 'fa-solid fa-wine-bottle'
    }
}

bahamamamas.CraftingStations = {
    bar = {
        label = "Mix Drinks",
        coords = vec3(-1400.05, -598.25, 30.0),
	    size = vec3(2, 0.45, 2.1),
	    rotation = 303.75,
        recipes = {
            ["mai_tai"] = {
                ingredients = {
                    rhum = 1,
                    lime = 1,
                    mint = 1,
                    glass = 1,
                    ice = 1
                },
                output = 1,
                time = 3000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-mug-hot'
            },

            ["sexonthebeach"] = {
                ingredients = {
                    orange_juice = 1,
                    pineapple_juice = 1,
                    cranberry_juice = 1,
                    vodka = 1,
                    glass = 1,
                    ice = 1
                },
                output = 1,
                time = 4500,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-mug-saucer'
            },

            ["mojito"] = {
                ingredients = {
                    rhum = 1,
                    lime = 1,
                    mint = 1,
                    glass = 1,
                    ice = 1,
                    club_soda = 1
                },
                output = 1,
                time = 4000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-mug-saucer'
            },
            ["whiskey"] = {
                ingredients = {
                    whiskey = 1,
                    shot_glass = 1
                },
                output = 1,
                time = 4000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-glass-water'
            },
            ["tequila_shots"] = {
                ingredients = {
                    tequila = 1,
                    lime = 1,
                    shot_glass = 1
                },
                output = 1,
                time = 4000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-glass-water'
            },
            ["vodka_shots"] = {
                ingredients = {
                    vodka = 1,
                    shot_glass = 1
                },
                output = 1,
                time = 4000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-glass-water'
            }
        }
    },
    kitchen = {
        label = "Prepare Food",
        coords = vec3(-1400.05, -598.25, 30.0),
	    size = vec3(2, 0.45, 2.1),
	    rotation = 303.75,
        recipes = {
            ["wings"] = {
                ingredients = {
                    chicken_wings = 3,
                    hot_sauce = 1,
                    seasoning = 1
                },
                output = 1,
                time = 4000,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-bread-slice'
            },
            ["nachos"] = {
                ingredients = {
                    chips = 1,
                    cheese = 1,
                    jalapenos = 1,
                },
                output = 1,
                time = 4500,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-cookie-bite'
            },
            ["sliders"] = {
                ingredients = {
                    patties = 2,
                    cheese = 1,
                    buns = 2,
                },
                output = 2,
                time = 5000,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-sandwich'
            }
        }
    }
}

bahamamamas.Register = {
    label = "Charge Customer",
    icon = 'fa-solid fa-cash-register',
    coords = vec3(-1398.85, -600.1, 29.15),
	size = vec3(0.65, 0.45, 4.0),
	rotation = 194.75,
}

bahamamamas.Trays = {
    {
        id = 'beanmachine_tray',
        label = 'Left Bar Tray',
        stationKey = 'bar',
        coords = vec3(125.03248596191, -1034.3729248047, 29.25),
        prop = {
            model = 'prop_cs_silver_tray',
            offset = vec3(0.0, 0.0, 0.0),
            heading = -111.956
        },
        slots = 10,
        weight = 100000,
        icon = 'fa-solid fa-wine-glass'
    },
    {
        id = 'beanmachine_tray1',
        label = 'Right Bar Tray',
        stationKey = 'bar',
        coords = vec3(125.7151184082, -1032.5257568359, 29.25),
        prop = {
            model = 'prop_cs_silver_tray',
            offset = vec3(0.0, 0.0, 0.0),
            heading = -111.956
        },
        slots = 10,
        weight = 100000,
        icon = 'fa-solid fa-wine-glass'
    },
}

return bahamamamas
