Config = {}

Config.RepTaskAmount = 20

Config.framework = {
    name = 'QB',                       -- Only ESX or QB.
    scriptName = 'qb-core',            -- Framework script name work framework exports. (Example: qb-core or es_extended)
    eventName = 'esx:getSharedObject', -- If your framework using trigger event for shared object, you can set in here.
    targetScript = 'ox_target',        -- Target script name (qtarget or qb-target or ox_target)
    blackMoney = true,
    targetItemOptions = true,          -- true: Target options will appear according to the items on your inventory
}

Config.police = {
    requiredPoliceCount = 3,  -- required police count for start heist
    dispatchJobs = { 'police' },
}

Config.robbery = {
    chanceItem = 10,
    throwMoney = false,
    throwCount = 15,
    globalCooldown = true,
    clientCooldown = false,
    clientCooldownTime = 10, -- second
    cooldown = 900, -- 15 min
    discCount = 3, -- for drill
    ropeMultiplier = 0.1, --  amount of increase required to disassemble the atm when the rope is attached to the vehicle
    hackLives = 5, -- number of lives for hack
    maxRopeLength = 20.0, -- max rope length
    itemList = {
        { itemName = "rope", shouldRemove = true },
        { itemName = "hack_usb", shouldRemove = true },
        { itemName = "drill", shouldRemove = true },
    },
    atmModels = {
        ['prop_fleeca_atm'] = {
            order = 1,
            rope = true,
            hackUsb = true,
            drill = true,
        },
        ['prop_atm_01'] = {
            order = 2,
            rope = true,
            hackUsb = true,
            drill = true,
        },
        ['prop_atm_02'] = {
            order = 3,
            rope = true,
            hackUsb = true,
            drill = true,
        },
        ['prop_atm_03'] = {
            order = 4,
            rope = true,
            hackUsb = true,
            drill = true,
        },
    },
}

Strings = {
    ['police_alert'] = 'ATM robbery alert! Check your gps.',
    ['need_police'] = 'Not enough police in the city.',
    ['low_level'] = 'You are not skilled enough!',
    ['attach_vehicle'] = 'Press [E] connect the rope to the vehicle',
    ["atm_cd"] = "You can't rob this ATM",
    ["rope_too_long"] = "Rope is too long",
    ["detonate"] = "Detonate",
    ["use_rope"] = "Use Rope",
    ["use_drill"] = "Use Drill",
    ["use_hack"] = "Hack ATM",
    ["crack_atm"] = "Crack ATM",
    ['need_this'] = 'You need this: %s',
}
