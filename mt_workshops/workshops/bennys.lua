Config.workshops = Config.workshops or {}

Config.workshops.bennys = {
    enabled = true,
    label = 'Bennys',
    job = 'bennys',
    blip = { enabled = true, coords = vec3(140.98, -3034.83, 7.04), color = 3, scale = 0.7, display = 4, sprite = 72 },
    zone = {
        points = {
            vec3(172.70, -3048.96, 5.77),
            vec3(171.03, -3004.72, 5.80),
            vec3(116.91, -3004.10, 6.02),
            vec3(116.10, -3059.37, 6.01),
        },
        thickness = 5,
        debug = false,
    },

    managements = {
        -- { coords = vec3(-195.5, -1316.29, 31.3), radius = 0.45 },
    },
    stashes = {
        { coords = vec3(125.50, -3049.83, 7.04), radius = 0.75, slots = 50, weight = 100000, distance = 2 },
        { coords = vec3(133.51, -3017.36, 7.04), radius = 0.75, slots = 30, weight = 50000, distance = 3  },
        { coords = vec3(127.98, -3028.35, 7.04), radius = 0.75, slots = 30, weight = 50000, distance = 3  },
    },
    -- crafts = {
    --     { coords = vec3(127.21, -3040.29, 7.04), radius = 0.45, categories = { 'performance', 'others' } },
    -- },
    shops = {
        -- { coords = vec3(-192.38, -1315.41, 31.3), radius = 0.3, categories = { 'performance', 'others' } },
    },
    registers = {
        { coords = vec3(149.72, -3019.44, 7.04), radius = 0.3, comission = 10, playersRadius = 5.0 },
    },
    mission = {
        { coords = vec3(-191.81, -1337.32, 31.3), radius = 0.3, minPayment = 100, maxPayment = 500, cooldown = 10 }
    },
    garage = {
        {
            coords = vec4(156.57, -3050.69, 6.03, 267.82),
            spawnCoords = vec4(164.90, -3056.81, 5.91, 271.92),
            vehicles = {
                { icon = 'fas fa-truck', label = 'Flatbed', id = 'flatbed' },
                { icon = 'fas fa-truck', label = 'Tow truck', id = 'towtruck' },
            },
        },
    },
}
