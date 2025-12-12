-- This config is made to work with the Kiiya's Los Santos Customs MLO
-- Check: https://kiiya.tebex.io/package/6126959

local workshopConfig = {
    enabled = true,
    label = 'Los Santos Customs',
    job = 'lscustoms',
    blip = { enabled = false, coords = vec3(-331.97, -129.01, 39.18), color = 3, scale = 0.7, display = 4, sprite = 72 },
    zone = {
        points = {
            vec3(-358.57, -188.13, 37.60),
            vec3(-304.96, -169.26, 37.60),
            vec3(-286.09, -98.81, 37.60),
            vec3(-399.41, -56.21, 37.60),
            vec3(-419.7, -79.0, 37.60)
        },
        thickness = 15
    },
    managements = {
      --  { coords = vec3(-325.2, -130.6, 43.8), radius = 0.45 },
    },
    stashes = {
        { coords = vec3(-308.43, -131.98, 39.01), radius = 0.75, slots = 50, weight = 10000, distance = 2 },
        { coords = vec3(-337.27, -135.17, 39.01), radius = 0.75, slots = 20, weight = 5000, distance = 3 },
        { coords = vec3(-320.76, -163.54, 39.01), radius = 0.75, slots = 20, weight = 5000, distance = 3 },

    },
    crafts = {
        { coords = vec3(-320.06, -120.45, 39.01), radius = 1, categories = { 'performance', 'others' } },
    },
    shops = {
     --   { coords = vec3(-332.15, -133.2, 39.0), radius = 0.3, categories = { 'performance', 'others' } },
    },
    registers = {
        { coords = vec3(-345.52, -132.09, 39.01), radius = 0.3, comission = 10, playersRadius = 5.0 },
    },
    mission = {
        { coords = vec3(-350.75, -139.35, 39.45), radius = 0.2, minPayment = 100, maxPayment = 500, cooldown = 10 }
    },
    garage = {
        {
            coords = vec4(-351.62, -108.19, 37.7, 344.24),
            spawnCoords = vec4(-371.05, -107.91, 38.68, 70.88),
            vehicles = {
                { icon = 'fas fa-truck', label = 'Flatbed', id = 'flatbed' },
                { icon = 'fas fa-truck', label = 'Tow truck', id = 'towtruck' },
            },
        },
    },
}

AddWorkshop(workshopConfig)