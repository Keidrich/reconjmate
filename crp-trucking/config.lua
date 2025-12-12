Config = {}

Config.JobPedStart = {
    model = "s_m_m_trucker_01",
    coords = vector4(1239.65, -3168.24, 6.10, 269.91)
}

Config.TruckSpawn = {
    coords = vector4(1244.60, -3149.05, 5.71, 269.76)
}

Config.TrailerSpawn = {
    coords = vector4(1273.25, -3190.49, 5.90, 85.38)
}

Config.Jobs = {
    [1] = {
        name = "Material Delivery",
        truck = "phantom",
        trailer = "trailers",
        level = 1,
        payment = 1000,
        boxLabel = "Materials",
        boxes = { min = 3, max = 5 },
        rewards = {
            { item = "metalscrap", min = 10, max = 15, chance = 100 },
            { item = "plastic", min = 10, max = 15, chance = 100 },
            { item = "glass", min = 15, max = 20, chance = 50 },
            { item = "cloth", min = 15, max = 20, chance = 50 }
        },
        deliveries = {
            vector4(29.00, -359.63, 38.32, 161.09),
            vector4(1686.38, -1592.58, 111.47, 2.46),
            vector4(-634.50, -1601.29, 25.80, 55.65),
            vector4(1374.49, -1863.25, 56.33, 86.37),
            vector4(704.90, -992.95, 22.87, 12.59),
            vector4(772.09, 226.17, 85.03, 239.64),
            vector4(-918.60, 367.82, 77.76, 186.08),
            vector4(-509.11, -2195.44, 5.39, 325.20),
        },
        taskOne = "Deliver materials to the customer",
        dropString = "Deliver Materials",
        dropProg = "Unloading Materials...",
        dropPed = "s_m_y_construct_02"
    },
    [2] = {
        name = "Alcohol Delivery",
        truck = "phantom",
        trailer = "trailers2",
        level = 2,
        payment = 1500,
        boxLabel = "Alcohol",
        boxes = { min = 3, max = 5 },
        rewards = {
            { item = "beer", min = 3, max = 5, chance = 75 },
            { item = "whiskey", min = 3, max = 5, chance = 50 }
        },
        deliveries = {
            vector4(-1229.79, -903.48, 11.17, 38.35),
            vector4(-1492.89, -383.43, 39.01, 139.74),
            vector4(-2959.85, 397.43, 14.03, 358.22),
            vector4(370.67, 323.47, 102.55, 168.48),
            vector4(546.49, 2674.94, 41.17, 7.38),
            vector4(-378.02, 277.08, 83.79, 36.50),
            vector4(1247.33, -349.14, 68.21, 354.00),
        },
        taskOne = "Deliver alcohol to the customer",
        dropString = "Deliver Alcohol",
        dropProg = "Unloading Alcohol...",
        dropPed = "u_f_y_lauren"
    },
    [3] = {
        name = "Farm Supplies Delivery",
        truck = "phantom",
        trailer = "trailers3",
        level = 3,
        payment = 2000,
        boxLabel = "Farm Supplies",
        boxes = { min = 3, max = 5 },
        rewards = {
            { item = "fertilizer", min = 5, max = 5, chance = 50 },
            { item = "wateringcan", min = 1, max = 1, chance = 50 },
            { item = "og_kush_seed", min = 3, max = 3, chance = 25 },
            { item = "gelato_seed", min = 1, max = 1, chance = 20 },
            { item = "blue_dream_seed", min = 1, max = 1, chance = 15 }
        },
        deliveries = {
            vector4(1930.04, 4635.65, 39.46, 3.12),
            vector4(2415.53, 4992.99, 45.21, 134.36),
            vector4(2568.36, 4684.76, 33.05, 47.35),
            vector4(2257.10, 5542.75, 50.06, 264.96),
            vector4(417.16, 6520.68, 26.71, 261.56),
            vector4(416.85, 6628.76, 27.15, 218.21),
        },
        taskOne = "Deliver farm supplies to the customer",
        dropString = "Deliver Supplies",
        dropProg = "Unloading Supplies...",
        dropPed = "a_m_m_farmer_01"
    },
    [4] = {
        name = "Medical Supplies Delivery",
        truck = "phantom",
        trailer = "trailers3",
        level = 4,
        payment = 2500,
        boxes = { min = 3, max = 5 },
        boxLabel = "Medical Supplies",
        rewards = {
            { item = "bandage", amount = math.random(3, 5), chance = 80 }
        },
        deliveries = {
            vector4(-252.98, 6341.02, 31.43, 43.05),
            vector4(1853.29, 2620.66, 44.67, 270.83),
            vector4(1155.37, -1517.28, 33.84, 1.75),
            vector4(-287.38, -637.61, 31.77, 0.10),
            vector4(292.05, -601.66, 42.30, 69.03),
        },
        taskOne = "Deliver medical supplies to the customer",
        dropString = "Deliver Medical Supplies",
        dropProg = "Unloading Medical Supplies...",
        dropPed = "s_m_m_doctor_01"
    },
    [5] = {
        name = "Fuel Delivery",
        truck = "phantom",
        trailer = "tanker",
        level = 5,
        payment = 3000,
        boxLabel = "Fuel Containers",
        boxes = { min = 3, max = 5 },
        rewards = {
            { item = "money", min = 1000, max = 2000, chance = 100 }
        },
        deliveries = {
            vector4(644.13, 268.39, 102.14, 63.51),
            vector4(-2099.66, -296.19, 12.05, 176.20),
            vector4(294.49, -1250.15, 28.29, 2.15),
            vector4(-529.59, -1195.25, 17.38, 162.17),
            vector4(1166.55, -313.27, 68.34, 280.52),
        },
        taskOne = "Deliver fuel to gas station",
        dropString = "Deliver Fuel",
        dropProg = "Unloading Fuel...",
        dropPed = "s_m_m_autoshop_01"
    }
}