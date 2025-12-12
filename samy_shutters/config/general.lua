return {
    -- GENERAL SETTINGS --
    EnableTools = true,                         -- Activate the /shutterplacer command to activate a tool that helps to position a prop precisely and obtain the position
    RemoteControlSound = false,                  -- Enable sound for remote control [You need to add to Interact-Sounds the file with the name you set in RemoteControlSoundName]
    RemoteControlSoundName = "remotecontrol",    -- Sound file name for remote control 
    RemoteControlVolume = 0.3,                   -- Volume level for remote control sound
    DistanceOptimizer = 500.0,                   -- Skip movement simulation if you are more than X distance away (false to disable it)

    -- FRAMEWORK SELECTION --
    Framework = 'qb',                      -- Choose framework: 'qb' = qb-core or qbx_core | 'esx' = esx_extended
    NewESX = false,                               -- Set to true if using the newer version of ESX

    -- SPEED SETTINGS --
    ManualSpeed = 5.0,                       
    RemoteSpeed = 0.12,

    -- KEY AND ITEM SETTINGS --
    GlobalKeyItem = 'shutter_key',               -- Global item for all shutters if 'UseSpecificItems' is false
    RemoteDistance = 10,                         -- Distance at which the player can open a shutter remotely
    KeyBattery = false,                          -- Enable battery system for remote keys (Requires 'ox_inventory')
    UseSpecificItems = false,                    -- Use specific items per shutter (true to enable)

    -- DEFINE SPECIFIC ITEMS PER SHUTTER (if UseSpecificItems is true) --
    IndividualKeys = {
        [1] = "your_key1",    -- Shutter with id 1
        [2] = "your_key2",   -- Shutter with id 2
        [3] = "your_key3", -- Shutter with id 3
        -- Add more if you want!
    },

    -- INVENTORY & TARGET SYSTEM SETTINGS --
    Inventory = 'ox',                            -- Inventory system: 'ox' = ox_inventory | 'qb' = qb-inventory | 'qs' = qs-inventory | (You can configure more in utils.lua)
    Target = 'ox',                               -- Target system: 'ox' = ox_target | 'qb' = qb-target (Set it to false if you need to deactivate it)
    ShutterInteractDist = 3,                     -- Target Show Dist
    InteractionsDist = 1.5,                        -- Target Interact Dist

    -- BATTERY USAGE FOR REMOTE KEYS --
    UsedBatteryMin = 2,                          -- Minimum battery usage for remote keys
    UsedBatteryMax = 3,                          -- Maximum battery usage for remote keys
    
    -- NOTIFICATION SYSTEM SETTINGS --
    Notify = 'ox',                               -- Notification system to use: 'ox' = ox_lib | 'qb' = qb-core | 'esx' = esx_extended (You can configure more in utils.lua)

    -- ICON SETTINGS FOR INTERACTION --
    Icons = {
        Keypad = 'fa-solid fa-calculator',                 -- Icon for keypad interactions
        Open = 'fa-solid fa-lock-open',
        Close = 'fa-solid fa-lock',
        KeypadLogs = 'fa-solid fa-chart-simple',           -- Icon for logs (if webhook enabled)
        DialogIcon = 'fa-solid fa-magnifying-glass-chart', -- Icon for dialog (if webhook enabled)
        Lockpick = 'fa-solid fa-user-ninja',               -- Lockpick icon
    },

    -- LOCKPICK SYSTEM --
    EnableLockpick = true,       -- Enable players to lock the shutters (You can modify the minigame in utils.lua)
    LockpickItem = 'lockpick',
    Dispatch = false,             -- 'ps' = Ps-Dispatch | 'origen' = Origen_Police | 'codesign' = Cd_Dispatch | 'rcore' = Rcore_Dispatch | false = Disable the dispatch
}
