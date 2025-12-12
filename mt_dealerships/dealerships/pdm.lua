Config.dealerships = Config.dealerships or {}

Config.dealerships.pdm = { -- Dealership ID, NEEDS TO BE THE SAME AS THE JOB!!!
    enabled = true, -- true or false to enable or disable the dealership
    label = 'Premium Deluxe Motorsports', -- Dealership label
    logo = 'https://i.ibb.co/nkBN3bs/logo.png', -- Dealership logo that'll show on UI
    job = false, -- Dealership job or false to not player owned dealerships, NEEDS TO BE THE SAME AS THE ID!!!
    lockCatalogueJob = false, -- can be false for everyone to open the catalogue or a job if you want to lock it to some job
    currency = 'bank', -- bank, cash or money to ESX (Also to QBCore you can choose other currency like crypto and etc)
    useStock = false, -- When using job = false this will be ignored
    allowBuyCatalogue = true, -- If true players will be able to buy the vehicles on the catalogue
    allowChangeVehicle = true, -- If true players will be able to change the vehicles on the catalogue witout job
    needsMission = true, -- Set to false or true to disable/disable the needing of going pick up the car
    testDriveRoutingBucket = true, -- Set this to false if you don't want the test drive to be inside of a Routing Bucket
    testDriveTime = 50, -- Test drive time in seconds
    testDriveSpawn = vec4(-1070.72, -1392.83, 5.09, 78.45), -- Test drive spawn coords
    truck = 'packer', -- The truck used on importation
    trailer = 'tr4', -- The trailer used on importation
    truckSpawn = vec4(977.45, -1040.53, 40.96, 6.42), -- Importation truck spawn coords
    buySpawn = vec4(-1031.56, -1403.60, 5.55, 166.00), -- Vehicle buy spawn coords
    comissions = { buyPercentage = 50, sellComission = 10 }, -- The dealership commisions (buyPercentage is the percentage of vehicle price that the dealership will buy it and the sellComission is the comission that the employee will earn on selling vehicles to players)
    blip = { enabled = true, coords = vec3(-1031.12, -1390.98, 5.55), sprite = 523, color = 3, scale = 0.6, display = 4 }, -- Dealership map blip
    dashboards = { -- Dealership dashboards to import vehicles and see transations and etc
        { coords = vec3(931.95, -1015.59, 41.33), radius = 0.5, includeBossMenu = true },
    },
    catalogues = { -- The catalogues to the players see the vehicle and emplooyes change the vehicle on showrrom
        { coords = vec3(-1036.20, -1384.91, 5.55), radius = 0.6, vehicleCoords = vec4(-1026.32, -1360.17, 5.55, 165.21), vehicle = 'cypher', vehicleColor = 54 },
        { coords = vec3(-1038.78, -1384.22, 5.55), radius = 0.6, vehicleCoords = vec4(-1019.80, -1369.99, 5.55, 166.48), vehicle = 'asbo', vehicleColor = 0 },
        { coords = vec3(-1045.10, -1382.53, 5.55), radius = 0.6, vehicleCoords = vec4(-1047.18, -1368.66, 5.55, 165.27), vehicle = 'cypher', vehicleColor = 73 },
        { coords = vec3(-1047.43, -1381.90, 5.55), radius = 0.6, vehicleCoords = vec4(-1030.72, -1359.06, 5.55, 164.89), vehicle = 'euros', vehicleColor = 73 },
    },
    categories = { -- The categories that will show on the catalogue and dashboard (need to add the shop with the job name to the vehicles.lua too on the shops field otherwise it'll not show the vehicles!!)
        { label = 'Compacts', id = 'compacts' },
        { label = 'Motorcycles', id = 'motorcycles' },
        { label = 'Vans', id = 'vans' },
        { label = 'Cycles', id = 'cycles' },
        { label = 'Sedans', id = 'sedans' },
        { label = 'Coupes', id = 'coupes' },
        { label = 'Sports', id = 'sports' },
        { label = 'Sports Classics', id = 'sportsclassics' },
        { label = 'SUVs', id = 'suvs' },
        { label = 'Muscle', id = 'muscle' },
    },
    pickups = {
        vec4(1201.35, -3187.03, 5.98, 175.35)
    }
}
