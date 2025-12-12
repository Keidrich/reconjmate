Config = {}

Config.EnableDebugCommands = true
--[[
/usebandagearm   → Bandage the arm
/usebandageleg   → Bandage the leg
/usesyringe      → Inject with a syringe
/usepills        → Take pills 
]]
Config.Inventory = "ox" -- "ox" or "tgiann" or "codem"

Config.UseOxLibNotify = false

Config.Messages = {
    BandageArm = {
        Cooldown  = "You just used a bandage. Wait before using another one.",
        TooHealthy = "You can't use a bandage above %d health.",
        Success   = "Your arm feels better!"
    },
    BandageLeg = {
        Cooldown  = "You just used a leg bandage. Wait before using another one.",
        TooHealthy = "You can't use a leg bandage above %d health.",
        Success   = "Your leg feels better!"
    },
    Syringe = {
        Cooldown  = "You just used a syringe. Wait before using another one.",
        TooHealthy = "You can't use a syringe above %d health.",
        Success   = "You feel the medicine working!"
    },
    Pills = {
        Cooldown  = "You just took pills. Wait before taking more.",
        TooHealthy = "You can't use pills above %d health.",
        Success   = "You feel better already!"
    }
}

Config.Actions = {
BandageArm = {
        enabled = true,            -- (boolean) Enable or disable this item.
        cooldown = 60,             -- (number, seconds) Time to wait before using another bandage (here: 10 seconds).
        healAmount = 15,           -- (number) Amount of health restored by this bandage. (On a 0-100 human HP scale)
        maxHealthTarget = 100,      -- (number) Maximum health the player can reach with this item. 
                                   -- Example: At 60HP → +10HP (reaches 70HP max), at 70HP or more → item does nothing and is not consumed.
        gradualHeal = false,       -- (boolean) true = heal is progressive (one point at a time), false = instant heal.
        healDelay = 1000,          -- (number, milliseconds) If gradualHeal=true, time between each health point restored (here: 1 sec per point).
                                   -- If gradualHeal=false, this parameter is ignored.
        enableSound = true,        -- (boolean) Play a sound when using the bandage.
        animFlag = 48,             -- (number) Controls movement during animation. 0 = player can't move, 48 = can walk during animation.
        sound = {                 
            name = "bandage",      -- (string) Name of the .ogg sound file to play (must exist in your resource).
            volume = 0.6           -- (number) Volume of the sound (0 = mute, 1 = full volume).
        },
        propDelay = 2500,          -- (number, milliseconds) Time before the prop (bandage object) appears, synced with the animation.
        -- Recommended: set propDelay equal to the cooldown value for best animation/prop timing (example: if cooldown = 2500, propDelay = 2500).
        prop = {                   
            model = "bandage2",    
            bone = 28252,          
            pos = vector3(-0.23, -0.12, 0.09),    -- Relative position of the object on the bone.
            rot = vector3(137.97, -34.49, 88.56), -- Relative rotation of the object.
            duration = 60          -- (number, seconds) How long the object stays attached to the player after use.
            -- Recommended: duration = cooldown for a better sync.
        }
    },

    BandageLeg = {
        enabled = true,
        cooldown = 10,
        cooldownMessage = "You just used a bandage. Wait a bit before applying another one.",
        healAmount = 15,
        gradualHeal = false,
        healDelay = 100,
        sound = { name = "bandage", volume = 0.6 },
        enableSound = true,
        animFlag = 0,
        propDelay = 2500,
        prop = {
            model = "bandage",
            bone = 51826,
            pos = vector3(0.30, 0.01, 0.02),
            rot = vector3(2.96, -78.18, -136.04),
            duration = 60 
        }
    },

    Syringe = {
        enabled = true,
        cooldown = 10,
        cooldownMessage = "You just used a syringe. Wait a bit before applying another one.",
        healAmount = 10,
        gradualHeal = false,
        healDelay = 150, -- un peu plus lent
        sound = { name = "syringe", volume = 0.6 },
        enableSound = true,
        animFlag = 48, 
        propDelay = 100,
        prop = {
            model = "p_syringe_01_s",
            bone = 36029,
            pos = vector3(0.04, 0.04, 0.00),
            rot = vector3(-90.44, 35.47, -16.02),
            duration = 5
        }
    },

    Pills = {
        enabled = true,
        cooldown = 10, 
        cooldownMessage = "You just take pills. Wait a bit before taking another one.",
        healAmount = 25,
        gradualHeal = true,
        healDelay = 1000,
        sound = { name = "pills", volume = 0.6 },
        enableSound = true,
        animFlag = 48, 
        propDelay = 100, 
        prop = {
            model = "prop_cs_pills",
            bone = 4089,
            pos = vector3(0.02, -0.02, -0.02),
            rot = vector3(-137.09, 13.69, -25.04),
            duration = 2.5
        }
    }
}
