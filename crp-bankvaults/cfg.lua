-- for charger addon vehicle (https://www.gta5-mods.com/vehicles/dodge-charger-srt-8-f-f-add-on-tunable)
local chargerMods = {modRoof = 0,modSpeakers = -1,wheels = 0,modSmokeEnabled = 1,xenonColor = 255,modSideSkirt = 0,modFrontBumper = -1,modSeats = -1,liveryRoof = -1,dirtLevel = 0,modEngine = 3,modKit21 = -1,modTank = -1,modExhaust = 0,color1 = 12,color2 = 120,modTrimB = -1,modFrontWheels = 2,headlightColor = 255,modBackWheels = -1,modFrame = 2,modRearBumper = 0,modKit17 = -1,modCustomTiresF = false,oilLevel = 5,windowTint = 1,tyreSmokeColor = {    ["1"] = 1,    ["2"] = 1,    ["3"] = 1,    ["n"] = 3},modGrille = -1,dashboardColor = 0,modAPlate = -1,modKit19 = -1,modBrakes = 2,modTrimA = -1,plate = "82BPD291",modDial = -1,modHorns = -1,modEngineBlock = -1,modDoorSpeaker = -1,modArmor = 4,wheelColor = 0,modStruts = -1,extras = {},modRightFender = -1,modVanityPlate = -1,modAirFilter = -1,modOrnaments = -1,modTransmission = 2,modDashboard = -1,plateIndex = 3,modKit49 = -1,modLivery = -1,modCustomTiresR = false,pearlescentColor = 0,modWindows = -1,modTrunk = -1,modAerials = -1,modArchCover = -1,modHydrolic = -1,wheelSize = 0.78587198257446,modShifterLeavers = -1,interiorColor = 0,wheelWidth = 0.56499570608139,modSteeringWheel = -1,modPlateHolder = -1,modKit47 = -1,modXenon = false,modFender = -1,neonColor = {    ["1"] = 255,    ["2"] = 0,    ["3"] = 255,    ["n"] = 3},model = 1082454721,modSuspension = 2,neonEnabled = {false, false, false, false},modHood = 0,modTurbo = 1,modSpoilers = 2}

Config = {
    RepStartAmount = 10,         -- Reputation amount to be added on job start -- this will be given to all group. 
    RepTaskAmount = 2,        -- Reputation amount to be added to the player per location searched. (ex: if 4 locations are searched, 4 * RepAmount will be added to the player)
    RepAlertRemoveAmount = 5,
    RequiredLevel = 3,
    framework = {
        name = 'QB',                       -- Only ESX or QB
        scriptName = 'qb-core',            -- Framework script name work framework exports. (Example: qb-core or es_extended)
        eventName = 'esx:getSharedObject', -- If your framework using trigger event for shared object, you can set in here.
        -- WARNING: Default mode will consume more ms. This option may cause performance loss!
        targetScript = 'ox_target',        -- Target script name (qtarget or qb-target or ox_target or default (for showhelpnotification))
        minigameScriptName = "qb-minigames",
    },
    dispatch = 'ps-dispatch',                  -- cd_dispatch | qs-dispatch | ps-dispatch | rcore_dispatch | default
    requiredPoliceCount = 0,               -- required police count for start heist
    dispatchJobs = { 'police', 'bcso' },
    nextRob = 7200,                        -- Seconds for next heist.
    finishHeist = {
        vector3(1731.49, 3310.13, 41.22),
        vector3(2133.77, 4782.24, 40.97),
    },
    bagClothesID = 46,
    totalMoney = 300000,
    blackMoney = true,
    moneyGrabTime = 10000,
    requiredItems = {
        ['bomb'] = {
            itemName = 'big_bomb',
            shouldRemove = true,
        },
        ['rope'] = {
            itemName = 'rope',
            shouldRemove = true,
        },
        ['hack'] = {
            itemName = 'hack_usb',
            shouldRemove = true,
        },
        ['bag'] = {
            itemName = 'bag',
            shouldRemove = false,
        },
    },
    setup = {
        lester = {
            position = vector4(-2171.05, 211.87, 183.60, 30.19),
            pedModel = 'ig_lestercrest_2',
            walkPosition = vector3(-2161.91, 215.95, 184.60),
        },
        heist_board = {
            position = vector4(-2163.771, 214.326, 184.936, -155.357),
            images = {
                [1] = 'https://i.ibb.co/LN0JM2C/DrE1O2T.png',
            },
            walkPosition = {
                player1 = vector3(-2162.91, 218.61, 183.60),
                player2 = vector3(-2165.63, 218.15, 183.60),
                player3 = vector3(-2167.84, 216.46, 183.60),
            },
        },
        vehicles = { -- do not change vehicle count
            [1] = { 
                model = 'dukes2', 
                position = vector4(-2353.28, 273.96, 165.24, 23.95),
                -- none | default | typingGame | timedLockpick | timedAction | quickTimeEvent | combinationLock | buttonMashing | angledLockpick | fingerPrint | hackerMinigame | safeCrack
                minigame = "default", 
                setVehicleProperties = function(vehicle)
                    -- If you add the vehicle from the video, you can automatically modify it by removing it from the comment line.
                    -- setVehicleProperties(vehicle, chargerMods)

                    -- You can create your own modifications using natives.
                    -- natives...
                end
            },
            [2] = { 
                model = 'dukes2', 
                position = vector4(-2357.18, 271.08, 165.08, 23.98),
                -- none | default | typingGame | timedLockpick | timedAction | quickTimeEvent | combinationLock | buttonMashing | angledLockpick | fingerPrint | hackerMinigame | safeCrack
                minigame = "default", 
                setVehicleProperties = function(vehicle)
                    -- If you add the vehicle from the video, you can automatically modify it by removing it from the comment line.
                    -- setVehicleProperties(vehicle, chargerMods)

                    -- You can create your own modifications using natives.
                    -- natives...
                end 
            },
            [3] = { 
                model = 'insurgent2', 
                position = vector4(-2352.40, 266.34, 164.14, 23.26),
                -- none | default | typingGame | timedLockpick | timedAction | quickTimeEvent | combinationLock | buttonMashing | angledLockpick | fingerPrint | hackerMinigame | safeCrack
                minigame = "default",
                setVehicleProperties = function(vehicle)
                    -- vehicle properties
                end,
            },
        },
        vault = {
            position = vector3(-493.79, -628.24, 26.1),
            propPosition = vector4(-493.25, -633.94, 25.46, 180.0),
        },
    },
}

Strings = {
    ["heist_cooldown"] = "You need to wait to start a new heist",
    ["start_heist"] = "Start Vault Heist",
    ["join_heist"] = "Join Vault Heist Crew",
    ["exit_heist"] = "Exit Vault Heist Crew",
    ["open_vault"] = "Open Vault",
    ["collect_money"] = "Collect Money",
    ["plant_bomb_target"] = "Plant bomb",
    ["heist_text"] = "~INPUT_VEH_HEADLIGHT~ Start Vault Heist\n~INPUT_CONTEXT~ Join Vault Heist Crew\n~INPUT_DETONATE~ Exit Vault Heist Crew",
    ["drop_hook"] = "~INPUT_CONTEXT~ Drop the hook",
    ["attach_hook"] = "~INPUT_CONTEXT~ Attach rope to vault",
    ["take_hook"] = '~INPUT_CONTEXT~ Take the hook',
    ["plant_bomb"] = '~INPUT_CONTEXT~ Plant bomb',
    ["grab_money"] = '~INPUT_CONTEXT~ Grap the money',
    ["lester_1"] = 'Okay guys, listen. Let\'s start our plan.',
    ["lester_2"] = 'We need two ghost vehicle and insurgent.',
    ["lester_3"] = 'You need to get the vehicles near the underground garage here at the Kortz Center.',
    ["lester_4"] = 'First destination on the map will be marked in your navigation.',
    ["lester_5"] = 'After you take the vehicles, you should head to the location where the safe is.',
    ["lester_6"] = 'Blast the wall, hook the hooks and start pushing the gas.',
    ["lester_7"] = 'Once the safe is out of the way, you must take the safe to second destination on the map will be marked in your navigation.',
    ["lester_8"] = 'Open the safe and get dusty with the moneys!',
    ["lester_9"] = 'Lester: Get in the vehicle and go to the location marked on the map.',
    ["lester_10"] = 'Lester: Take the vault to the warehouse marked on the map.',
    ["lester_11"] = 'Lester: Your teammate died for an unknown reason. Mission aborted.',
    ["team_less"] = "Team less than 3 people",
    ["heist_started"] = "Heist already started",
    ["team_full"] = "Team already have 3 people",
    ["your_not_crew"] = "You are not on the crew",
    ['already_joined'] = 'Already joined heist crew.',
    ["joined_crew"] = "You joined the heist crew",
    ["left_crew"] = "You left the heist crew",
    ['need_this'] = 'You need this: %s',
    ['police_alert'] = 'Vault heist alert! Check your gps.',
    ['need_police'] = 'Not enough police in the city.',
}
