return {
    Cooldown = 120, -- Wait time before being able to request a new delivery (in seconds)

    LabZones = {
        {
            coords = vector3(508.56, -546.16, 17.62),
            radius = 15.0,
            type = 'weed',
        },
        {
            coords = vector3(438.03, 3557.44, 26.57),
            radius = 15.0,
            type = 'weed',
        },
        {
            coords = vector3(1758.68, -1595.54, 105.22),
            radius = 15.0,
            type = 'weed',
        },
        {
            coords = vector3(1102.45, -3196.12, -38.99),
            radius = 15.0,
            type = 'coke',
        },
        {
            coords = vector3(1392.12, 3605.45, 38.94),
            radius = 15.0,
            type = 'meth',
        },
    },

    LabPeds = {
        ['weed'] = { 
            [1] = { 
                zone = 1,
                coords = vector4(498.54, -547.87, 16.62, 265.10), 
                model = `s_m_y_dealer_01`
            },
            [2] = { 
                zone = 2,
                coords = vector4(439.35, 3567.08, 25.28, 170.27),
                model = `s_m_y_dealer_01` 
            },
            [3] = { 
                zone = 3,
                coords = vector4(1768.58, -1593.28, 104.22, 104.14), 
                model = `s_m_y_dealer_01` 
            },
        },
        ['coke'] = { 
            [1] = { 
                coords = vector4(1102.45, -3196.12, -38.99, 0.0), 
                model = `s_m_y_dealer_01` 
            } 
        },
        ['meth'] = { 
            [1] = { 
                coords = vector4(1392.12, 3605.45, 38.94, 0.0), 
                model = `s_m_y_dealer_01` 
            } 
        },
    },

    LabTargets = {
        ['weed'] = {
            -- Industrial Area Weed Lab
            [1] = { 
                zone = 1,
                coords = vec3(510.7, -558.4, 18.0),
                size = vec3(2.0, 0.85, 2.5),
                rotation = 351.75,
                icon = 'fas fa-cannabis',
                modelCoords = vec3(510.63, -558.35, 18.39),
                modelRot = { 0.0, -18.0, 180.0 }
            },
            [2] = { 
                zone = 1,
                coords = vec3(503.5, -557.5, 18.0),
                size = vec3(2.0, 0.85, 2.5),
                rotation = 352.75,
                icon = 'fas fa-cannabis',
                modelCoords = vec3(502.90, -557.60, 18.39),
                modelRot = { 0.0, -18.0, 180.0 }
            },
            -- Sandy Weed Lab
            [3] = { 
                zone = 2,
                coords = vec3(428.0, 3555.8, 27.0),
                size = vec3(0.85, 2, 2.85),
                rotation = 348.5,
                icon = 'fas fa-cannabis',
                modelCoords = vec3(428.08, 3555.85, 27.44),
                modelRot = { 0.0, -18.0, 90.0 }
            },
            [4] = { 
                zone = 2,
                coords = vec3(429.35, 3562.9, 27.0),
                size = vec3(0.85, 2, 2.3),
                rotation = 348.5,
                icon = 'fas fa-cannabis',
                modelCoords = vec3(429.34, 3563.50, 27.23),
                modelRot = { 0.0, -18.0, 90.0 }
            },
            [5] = { 
                zone = 3,
                coords = vec3(1754.05, -1586.7, 106.0),
                size = vec3(2.0, 0.9, 2.05),
                rotation = 10.0,
                icon = 'fas fa-cannabis',
                modelCoords = vec3(1754.03, -1586.75, 105.97),
                modelRot = { 0.0, -18.0, 15.0 }
            },
            [6] = { 
                zone = 3,
                coords = vec3(1761.15, -1585.5, 106.0),
                size = vec3(2.0, 0.9, 2.05),
                rotation = 10.0,
                icon = 'fas fa-cannabis',
                modelCoords = vec3(1761.67, -1585.22, 105.98),
                modelRot = { 0.0, -18.0, 15.0 }
            },
        },
        ['coke'] = {},
        ['meth'] = {},
    },

    Ozs = {
        {
            label = 'OG Kush (Oz)',
            name = 'OG Kush',
            strain = 'OG_Kush',
            requiredBuds = 28,
            itemGiven = 'og_kush_oz',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_green_bag'
        },
        {
            label = 'Gelato (Oz)',
            name = 'Gelato',
            strain = 'Gelato',
            requiredBuds = 28,
            itemGiven = 'gelato_oz',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_sunny_bag'
        },
        {
            label = 'Blue Dream (Oz)',
            name = 'Blue Dream',
            strain = 'Blue_Dream',
            requiredBuds = 28,
            itemGiven = 'blue_dream_oz',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_blue_bag'
        },
        {
            label = 'Northern Lights (Oz)',
            name = 'Northern Lights',
            strain = 'Northern_Lights',
            requiredBuds = 28,
            itemGiven = 'northern_lights_oz',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_cyan_bag'
        },
        {
            label = 'Grandaddy Purple (Oz)',
            name = 'Grandaddy Purple',
            strain = 'Grandaddy_Purple',
            requiredBuds = 28,
            itemGiven = 'grandaddy_purple_oz',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_maroon_bag'
        },
        {
            label = 'Pineapple Express (Oz)',
            name = 'Pineapple Express',
            strain = 'Pineapple_Express',
            requiredBuds = 28,
            itemGiven = 'pineapple_express_oz',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_yellow_bag'
        }
    },

    Bricks = {
        {
            label = 'OG Kush (Brick)',
            name = 'OG Kush',
            strain = 'OG_Kush',
            requiredBuds = 50,
            itemGiven = 'og_kush_brick',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_green_block_small'
        },
        {
            label = 'Gelato (Brick)',
            name = 'Gelato',
            strain = 'Gelato',
            requiredBuds = 50,
            itemGiven = 'gelato_brick',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_sunny_block_small'
        },
        {
            label = 'Blue Dream (Brick)',
            name = 'Blue Dream',
            strain = 'Blue_Dream',
            requiredBuds = 50,
            itemGiven = 'blue_dream_brick',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_blue_block_small'
        },
        {
            label = 'Northern Lights (Brick)',
            name = 'Northern Lights',
            strain = 'Northern_Lights',
            requiredBuds = 50,
            itemGiven = 'northern_lights_brick',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_cyan_block_small'
        },
        {
            label = 'Grandaddy Purple (Brick)',
            name = 'Grandaddy Purple',
            strain = 'Grandaddy_Purple',
            requiredBuds = 50,
            itemGiven = 'grandaddy_purple_brick',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_maroon_block_small'
        },
        {
            label = 'Pineapple Express (Brick)',
            name = 'Pineapple Express',
            strain = 'Pineapple_Express',
            requiredBuds = 50,
            itemGiven = 'pineapple_express_brick',
            minPrice = 150,
            maxPrice = 250,
            propModel = 'bzzz_plants_weed_yellow_block_small'
        }
    },
}