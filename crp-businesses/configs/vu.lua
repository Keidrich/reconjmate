local vu = {}

vu.JobName = 'vunicorn'

vu.Duty = false

vu.Blip = false

vu.Stashes = {
    {
        id = 'vu_fridge',
        label = 'Fridge',
        coords = vec3(113.39968109131, -1282.8259277344, 28.601692199707),
        slots = 75,
        weight = 1200000,
        icon = 'fa-solid fa-snowflake'
    },
    {
        id = 'vu_fridge1',
        label = 'Liquor Cabinet',
        coords = vec3(110.48527526855, -1284.53125, 28.597322463989),
        slots = 75,
        weight = 1200000,
        icon = 'fa-solid fa-wine-bottle'
    }
}

vu.CraftingStations = {
    bar = {
        label = "Mix Drinks",
        coords = vec3(113.08905792236, -1283.0484619141, 29.550931930542),
        radius = 0.7,
        recipes = {
            ["bean_espresso"] = {
                ingredients = {
                    coffee_beans = 2,
                },
                time = 3000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-mug-hot'
            },

            ["bean_frappe_b"] = {
                ingredients = {
                    coffee_beans = 1,
                    milk = 1,
                    ice = 1,
                    syrup = 1
                },
                time = 4500,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-mug-saucer'
            },

            ["bean_latte"] = {
                ingredients = {
                    coffee_beans = 1,
                    milk = 2,
                },
                time = 4000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-mug-saucer'
            },

            ["bean_iced_a"] = {
                ingredients = {
                    coffee_beans = 1,
                    ice = 2,
                    milk = 1
                },
                time = 4000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-glass-water'
            },
            ["bean_hotchoc"] = {
                ingredients = {
                    milk = 2,
                    marshmallows = 1,
                    cocoa_powder = 1
                },
                time = 4000,
                anim = { dict = 'amb@prop_human_atm@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-glass-water'
            }
        }

    },
    kitchen = {
        label = "Prepare Food",
        coords = vec3(109.97830963135, -1284.8455810547, 29.586139678955),
        radius = 0.6,
        recipes = {
            ["bean_bagel_c"] = {
                ingredients = {
                    bagel_dough = 1,
                    cream_cheese = 1
                },
                time = 4000,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-bread-slice'
            },
            ["bean_muffin_a"] = {
                ingredients = {
                    muffin_mix = 1,
                    egg = 1,
                    chocolate_chips = 1
                },
                time = 4500,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-cookie-bite'
            },
            ["blt_sandwich"] = {
                ingredients = {
                    bread = 2,
                    bacon = 1,
                    lettuce = 1,
                    tomato = 1,
                    mayo = 1
                },
                time = 5000,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-sandwich'
            },
            ["coffee_cake"] = {
                ingredients = {
                    coffee_beans = 1,
                    cakemix = 1
                },
                time = 4500,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-cookie-bite'
            },
            ["veg_salad"] = {
                ingredients = {
                    lettuce = 2,
                    tomato = 2
                },
                time = 4500,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-cookie-bite'
            },
            ["bean_donut_b"] = {
                ingredients = {
                    crux_donut = 1,
                    chocolate_bar = 1
                },
                time = 4500,
                anim = { dict = 'amb@prop_human_parking_meter@male@idle_a', clip = 'idle_a' },
                icon = 'fa-solid fa-cookie-bite'
            }
        }
    }
}

vu.Register = {
    coords = vec3(124.78932189941, -1035.8096923828, 29.36999130249),
    label = 'Charge Customer',
    icon = 'fa-solid fa-cash-register',
}

vu.Trays = {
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

return vu
