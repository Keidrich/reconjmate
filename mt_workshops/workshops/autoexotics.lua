Config.workshops = Config.workshops or {}

Config.workshops.autoexotics = {
    enabled = true,
    label = 'Auto Exotics',
    job = 'autoexotics',
    blip = { enabled = true, coords = vec3(548.67, -184.3, 54.51), color = 3, scale = 0.7, display = 4, sprite = 72 },
    zone = {
        points = {
            vec3(531.0, -193.0, 58.0),
            vec3(526.25, -179.14999389648, 58.0),
            vec3(524.29998779297, -160.60000610352, 58.0),
            vec3(525.65002441406, -147.69999694824, 58.0),
            vec3(555.59997558594, -147.69999694824, 58.0),
            vec3(555.59997558594, -165.30000305176, 58.0),
            vec3(561.59997558594, -165.35000610352, 58.0),
            vec3(561.5, -202.35000610352, 58.0),
            vec3(592.90002441406, -202.89999389648, 58.0),
            vec3(592.15002441406, -208.60000610352, 58.0),
            vec3(577.65002441406, -241.94999694824, 58.0),
            vec3(568.20001220703, -237.5, 58.0),
            vec3(542.70001220703, -290.85000610352, 58.0),
            vec3(520.95001220703, -280.54998779297, 58.0),
            vec3(538.45001220703, -243.80000305176, 58.0),
            vec3(539.0, -239.0, 58.0),
            vec3(539.84997558594, -233.0, 58.0),
            vec3(539.45001220703, -220.14999389648, 58.0),
            vec3(538.90002441406, -193.0, 58.0),
        },
        thickness = 15,
        debug = false
    },
    managements = {
        -- { coords = vec3(-195.5, -1316.29, 31.3), radius = 0.45 },
    },
    stashes = {
        { coords = vec3(560.1, -184.04, 54.51), radius = 0.75, slots = 50, weight = 10000, distance = 2 },
        { coords = vec3(560.2, -190.41, 54.51), radius = 0.75, slots = 20, weight = 5000, distance = 3  },
        { coords = vec3(555.15, -180.42, 54.51), radius = 0.75, slots = 20, weight = 5000, distance = 3  },
    },
    -- crafts = {
    --     { coords = vec3(558.14367675781, -187.44065856934, 54.487190246582), radius = 0.75, categories = { 'performance', 'others' } },
    -- },
    shops = {
        -- { coords = vec3(-192.38, -1315.41, 31.3), radius = 0.3, categories = { 'performance', 'others' } },
    },
    registers = {
        { coords = vec3(556.23, -187.53, 54.51), radius = 0.3, comission = 10, playersRadius = 5.0, prop = 'prop_till_01' },
    },
    mission = {
        { coords = vec3(539.96, -166.92, 57.68), radius = 0.3, minPayment = 100, maxPayment = 500, cooldown = 10 }
    },
    garage = {
        {
            coords = vec4(539.77, -174.45, 53.48, 271.61),
            spawnCoords = vec4(535.83, -178.8, 54.4, 180.78),
            vehicles = {
                { icon = 'fas fa-truck', label = 'Flatbed', id = 'flatbed' },
                { icon = 'fas fa-truck', label = 'Tow truck', id = 'towtruck' },
            },
        },
    },
}
