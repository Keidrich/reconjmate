Config = {}


Config.BlackMarketItems = {
    {label = "Advanced Lockpick", item = "advancedlockpick", price = 1, stock = 100},
    {label = "Heavy Armour", item = "heavyarmor", price = 5, stock = 10},
    {label = "Landmine", item = "landmine", price = 8, stock = 2},
    {label = "Empty Baggies", item = "emptybaggies", price = 1, stock = 500},
    {label = "C4 Bomb", item = "c4_bomb", price = 8, stock = 2},
    {label = "Large Drill", item = "large_drill", price = 7, stock = 2},
    {label = "Thermal Drill", item = "thermaldrill", price = 8, stock = 2},
    {label = "Laser Drill", item = "laser_drill", price = 8, stock = 2},
    {label = "Thermite", item = "thermite", price = 10, stock = 2},
    {label = "Fake Plates", item = "fakeplate", price = 3, stock = 2},
    {label = "Blue USB", item = "usb_device_blue", price = 15, stock = 2},
    {label = "Circuit Breaker", item = "circuitbreaker", price = 18, stock = 1},
}

Config.BountyDifficulty = {
    easy = { color = 'green', expires = 1800 },
    medium = { color = 'yellow', expires = 1800 },
    hard = { color = 'red', expires = 1800 }
}

Config.MoneyWash = {
    maxPerStorm = 100000,       -- Max dirty cash allowed per storm
    PayoutRate = 0.9,           -- 90% payout (e.g., wash 100k, get 90k clean)
    Cooldown = 15 * 60          -- 15 minutes cooldown in seconds
}



