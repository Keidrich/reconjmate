Config = {}

Config.Locations = {
    ['Elysian Island'] = {
        id = "elysian_island_storage",
        label = "Elysian Island Storage",
        coords = vec3(-445.25, -2274.0, 7.5),
        size = vec3(1.0, 2, 3.0),
        rotation = 0.0,
    },
    ['La Puerta'] = {
        id = "la_puerta_storage",
        label = "La Puerta Storage",
        coords = vec3(-634.3, -1723.0, 24.0),
        size = vec3(1.0, 2, 3.0),
        rotation = 52.5,
    },
    ['La Mesa'] = {
        id = "la_mesa_storage",
        label = "La Mesa Storage",
        coords = vec3(876.5, -1257.1, 26.0),
        size = vec3(1.0, 2, 3.05),
        rotation = 306.5,
    },
    ['Paleto Bay'] = {
        id = "paleto_bay_storage",
        label = "Paleto Bay Storage",
        coords = vec3(206.4, 6416.8, 31.0),
        size = vec3(1.0, 2, 3.05),
        rotation = 313.5,
    }
}

Config.StoragePricing = {
    pricePerSlot = 200,
    pricePer100kWeight = 1000,
}

Config.StorageData = {
    [1] = {
        label = 'Small Storage',
        minSlots = 10,
        maxSlots = 50,
        minWeight = 200000,
        maxWeight = 1000000,
    },
    [2] = {
        label = 'Medium Storage',
        minSlots = 25,
        maxSlots = 75,
        minWeight = 500000,
        maxWeight = 2000000,
    },
    [3] = {
        label = 'Large Storage',
        minSlots = 50,
        maxSlots = 100,
        minWeight = 1000000,
        maxWeight = 4000000,
    },
    [4] = {
        label = 'Extra Large Storage',
        minSlots = 75,
        maxSlots = 150,
        minWeight = 2000000,
        maxWeight = 6000000,
    },
}


Config.MaxStoragesPerPlayer = 2