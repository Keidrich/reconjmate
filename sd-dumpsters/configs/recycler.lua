Config = Config or {}

Config.Recycling = {
    Enable = true, -- Toggle the recycler system on/off
    Shared = true, -- If true, recyclers are shared among all players. If false, each player has their own.

    -- Restrict the amount of items that can be put into the same recycler at once, if enable is false then allow an infinite amount.
    RestrictAmount = { Enable = true, Amount = 50 },

    ProcessingTime = {
        useBaseTime = false,   -- If true, use baseTime for all recycling processes
        baseTime    = 60,     -- 60 seconds if useBaseTime is true
        perItemTime = 1       -- Each individual item adds this amount in seconds if useBaseTime is false (with this set to 1, if you recycle 100 plastic, it will take 100 seconds)
    },

    Blip = {
        sprite = 365,
        scale = 0.75,
        color = 2,
        name = "Recycler",
        display = 4
    },

    Locations = {
        {
            coords = vector3(476.03, -1324.41, 29.18), -- Recycler location (add as many as needed)
            heading = 298.82, -- Direction the entity/prop faces

            blipEnable = false, -- Enable blip for this location

            Interaction = { -- You can't enable multiple options, choose one and disable (set to false) the rest of them.
                enablePed = false, -- Enable a ped target?
                pedModel = "s_m_y_dockwork_01", -- Model of the NPC (if enabled)

                enableProp = true, -- Enable a prop target?
                propModel = "bzzz_prop_recycler_b", -- Model of the prop (if enabled)
                activePropModel = "bzzz_prop_recycler_a", -- Model to swap to if recycler is active (if enabled) you can remove this line if you don't want the prop to swap when active

                enableBoxZone = false, -- Enable interaction using a BoxZone?

                distance = 1.5 -- Interaction distance
            }
        },
        {
            coords = vector3(821.36, -786.76, 26.20),
            heading = 92.29,

            blipEnable = false,

            Interaction = {
                enablePed = false,
                pedModel = "s_m_y_dockwork_01",

                enableProp = true,
                propModel = "bzzz_prop_recycler_b",
                activePropModel = "bzzz_prop_recycler_a",

                enableBoxZone = false,

                distance = 1.5
            }
        },
        {
            coords = vector3(-4.91, 6490.03, 31.50),
            heading = 46.97,

            blipEnable = false,

            Interaction = {
                enablePed = false,
                pedModel = "s_m_y_dockwork_01",

                enableProp = true,
                propModel = "bzzz_prop_recycler_b",
                activePropModel = "bzzz_prop_recycler_a",

                enableBoxZone = false,

                distance = 1.5
            }
        },
        {
            coords = vector3(1644.58, 3808.66, 35.10),
            heading = 309.88,

            blipEnable = false,

            Interaction = {
                enablePed = false,
                pedModel = "s_m_y_dockwork_01",

                enableProp = true,
                propModel = "bzzz_prop_recycler_b",
                activePropModel = "bzzz_prop_recycler_a",

                enableBoxZone = false,

                distance = 1.5
            }
        },
        -- You can add more locations here...
    },

    Items = {
        {
            name = "radio",
            recycleInto = {
                { name = "plastic", min = 5, max = 10 },
                { name = "copper", min = 4, max = 7 },
            }
        },
        {
            name = "stolen_micro_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
                { name = "copper", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_micro_02",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
                { name = "copper", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_vcr_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
                { name = "copper", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_tv_03",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
                { name = "glass", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_tv_flat_03",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
                { name = "glass", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_console_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_mp3_dock",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_kettle_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_toaster_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_toaster_02",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_boombox_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_laptop_01a",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_tv_flat_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_telescope_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_mixer_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_kscales_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_printer_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_monitor_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_mmaudio_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_tapeplayer_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_hairdryer_01",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
        {
            name = "stolen_coffemac_02",
            recycleInto = {
                { name = "metalscrap", min = 10, max = 15 },
                { name = "plastic", min = 10, max = 15 },
            }
        },
    }

}