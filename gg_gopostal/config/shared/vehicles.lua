cfg = cfg or {}

cfg.vehicles = cfg.vehicles or {}


cfg.vehicles.defaults = {
    vehicle = "boxville2",
    rent_cost = 100, 
    offset = {x = 0.0, y = -4.0, z = 0.0},  -- Where the player must stand to see target.
}

cfg.vehicles.default_upgrades = {
    cosmetic = {
        primaryColor = { enabled = true, r = 255, g = 255, b = 255 },
        secondaryColor = { enabled = true, r = 255, g = 255, b = 255 },
        tireSmoke = { enabled = true, r = 255, g = 255, b = 255 },
        windowTint = { enabled = true, level = 0 },
        livery = {enabled = true, livery = -1},
    },
}

cfg.vehicles.upgrades = {
    [1] = {
        level = 2,
        label = "Junior Courier",
        cosmetic = {
            primaryColor = { enabled = true, r = 245, g = 245, b = 255 }, 
            secondaryColor = { enabled = true, r = 255, g = 245, b = 245 },
            tireSmoke = { enabled = true, r = 255, g = 100, b = 100 },
            windowTint = { enabled = true, level = 1 },
            livery = {enabled = true, livery = -1},
        },
    },
    [2] = {
        level = 4,
        label = "Senior Courier",
        cosmetic = {
            primaryColor = { enabled = true, r = 200, g = 220, b = 255 },
            secondaryColor = { enabled = true, r = 255, g = 200, b = 200 },
            tireSmoke = { enabled = true, r = 150, g = 50, b = 50 },
            windowTint = { enabled = true, level = 2 },
            livery = {enabled = true, livery = -1},
        },
    },
    [3] = {
        level = 6,
        label = "Lead Courier",
        cosmetic = {
            primaryColor = { enabled = true, r = 100, g = 150, b = 255 },  -- Medium blue
            secondaryColor = { enabled = true, r = 255, g = 100, b = 100 },  -- Medium red
            tireSmoke = { enabled = true, r = 0, g = 50, b = 255 },
            windowTint = { enabled = true, level = 3 },
            livery = {enabled = true, livery = -1},
        },
    },
    [4] = {
        level = 8,
        label = "Manager",
        cosmetic = {
            primaryColor = { enabled = true, r = 50, g = 50, b = 255 },
            secondaryColor = { enabled = true, r = 255, g = 50, b = 50 },
            tireSmoke = { enabled = true, r = 255, g = 0, b = 0 },
            windowTint = { enabled = true, level = 4 },
            livery = {enabled = true, livery = -1},
        },
    },
    [5] = {
        level = 10,
        label = "Executive Manager",
        cosmetic = {
            primaryColor = { enabled = true, r = 0, g = 0, b = 255 },
            secondaryColor = { enabled = true, r = 255, g = 0, b = 0 },
            tireSmoke = { enabled = true, r = 0, g = 0, b = 255 },
            windowTint = { enabled = true, level = 5 },
            livery = {enabled = true, livery = -1},
        },
    },
}

