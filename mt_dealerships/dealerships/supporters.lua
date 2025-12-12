Config.dealerships = Config.dealerships or {}

Config.dealerships.supporters = { -- Dealership ID, NEEDS TO BE THE SAME AS THE JOB!!!
    enabled = false, -- true or false to enable or disable the dealership
    label = 'Supporter Dealership', -- Dealership label
    logo = 'https://i.ibb.co/nkBN3bs/logo.png', -- Dealership logo that'll show on UI
    job = false, -- Dealership job or false to not player owned dealerships, NEEDS TO BE THE SAME AS THE ID!!!
    lockCatalogueJob = false, -- can be false for everyone to open the catalogue or a job if you want to lock it to some job
    lockCatalogueDiscordRole = {"1326537474268336140", "1326537346996375562", "1326537084630073406", "1326537263290650694" }, -- can be false for everyone to open the catalogue or a discord role if you want to lock it to some discord role
    currency = 'bank', -- bank, cash or money to ESX (Also to QBCore you can choose other currency like crypto and etc)
    testDriveRoutingBucket = true, -- Set this to false if you don't want the test drive to be inside of a Routing Bucket
    allowChangeVehicle = true, -- If true players will be able to change the vehicles on the catalogue witout job
    testDriveTime = 50, -- Test drive time in seconds
    testDriveSpawn = vec4(640.46, 2783.15, 41.99, 276.53), -- Test drive spawn coords
    buySpawn = vec3(638.43, 2777.69, 41.98), -- Vehicle buy spawn coords
    blip = { enabled = false, coords = vec3(1115.37, -41.47, 82.05), sprite = 523, color = 3, scale = 0.6, display = 4 }, -- Dealership map blip
    catalogues = { -- The catalogues to the players see the vehicle and emplooyes change the vehicle on showrrom
        { coords = vec3(640.57, 2755.28, 42.02), radius = 0.4, vehicle = "elegyrh6", vehicleCoords = vec4(641.48, 2751.90, 40.95, 193.92), vehicleColor = 54 },
        { coords = vec3(635.89, 2754.92, 42.02), radius = 0.4, vehicle = "zx10r", vehicleCoords = vec4(636.79, 2752.21, 40.73, 193.92), vehicleColor = 54 },
        { coords = vec3(631.52, 2754.62, 42.02), radius = 0.4, vehicle = "gbmogulrs", vehicleCoords = vec4(632.34, 2751.64, 40.93, 193.92), vehicleColor = 54 },
        { coords = vec3(627.10, 2754.24, 42.02), radius = 0.4, vehicle = "gbmojave", vehicleCoords = vec4(627.34, 2751.28, 42.11, 193.92), vehicleColor = 54 },
    },
    categories = { -- The categories that will show on the catalogue and dashboard (need to add the shop with the job name to the vehicles.lua too on the shops field otherwise it'll not show the vehicles!!)
        { label = 'Compacts', id = 'compacts' },
        { label = 'Sedans', id = 'sedans' },
        { label = 'SUVs', id = 'suvs' },
        { label = 'Coupes', id = 'coupes' },
        { label = 'Muscle', id = 'muscle' },
        { label = 'Sports Classics', id = 'sportsclassics' },
        { label = 'Sports', id = 'sports' },
        { label = 'Super', id = 'super' },
        { label = 'OffRoad', id = 'offroad' },
        { label = 'Industrial', id = 'industrial' },
        { label = 'Vans', id = 'vans' },
        { label = 'Cycles', id = 'cycles' },
    }
}
