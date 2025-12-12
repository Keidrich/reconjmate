Config.dealerships = Config.dealerships or {}

Config.dealerships.pd = { -- Dealership ID, NEEDS TO BE THE SAME AS THE JOB!!!
    enabled = true, -- true or false to enable or disable the dealership
    label = 'Police Department', -- Dealership label
    logo = '', -- Dealership logo that'll show on UI
    job = false, -- Dealership job or false to not player owned dealerships, NEEDS TO BE THE SAME AS THE ID!!!
    lockCatalogueJob = 'police', -- can be false for everyone to open the catalogue or a job if you want to lock it to some job
    currency = 'bank', -- bank, cash or money to ESX (Also to QBCore you can choose other currency like crypto and etc)
    useStock = false, -- When using job = false this will be ignored
    allowBuyCatalogue = true, -- If true players will be able to buy the vehicles on the catalogue
    allowChangeVehicle = false, -- If true players will be able to change the vehicles on the catalogue witout job
    needsMission = false, -- Set to false or true to disable/disable the needing of going pick up the car
    testDriveRoutingBucket = false, -- Set this to false if you don't want the test drive to be inside of a Routing Bucket
    testDriveTime = 50, -- Test drive time in seconds
    testDriveSpawn = vec4(469.98, -1009.17, 27.80, 181.75), -- Test drive spawn coords
    truck = 'packer', -- The truck used on importation
    trailer = 'tr4', -- The trailer used on importation
    truckSpawn = vec4(453.93, -972.52, 22.40, 92.88), -- Importation truck spawn coords
    buySpawn = vec4(453.93, -972.52, 22.40, 92.88), -- Vehicle buy spawn coords
    comissions = { buyPercentage = 50, sellComission = 10 }, -- The dealership commisions (buyPercentage is the percentage of vehicle price that the dealership will buy it and the sellComission is the comission that the employee will earn on selling vehicles to players)
    blip = { enabled = false, coords = vec3(469.07, -974.74, 30.27), sprite = 523, color = 3, scale = 0.6, display = 4 }, -- Dealership map blip
    dashboards = { -- Dealership dashboards to import vehicles and see transations and etc
    
    },
    catalogues = { -- The catalogues to the players see the vehicle and emplooyes change the vehicle on showrrom
        { coords = vec4(459.51, -984.36, 23.30, 340.32), radius = 2.0, vehicleCoords = false, vehicle = 'adder', vehicleColor = 0 },
    },
    categories = { -- The categories that will show on the catalogue and dashboard (need to add the shop with the job name to the vehicles.lua too on the shops field otherwise it'll not show the vehicles!!)
        { label = 'Police', id = 'police' },
    },
    pickups = {
        vec4(1201.35, -3187.03, 5.98, 175.35)
    }
}