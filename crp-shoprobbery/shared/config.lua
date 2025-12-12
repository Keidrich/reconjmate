Config = {}
Config.policecountforrobbery = 3 --- Minimum police required to start a robbery
Config.Lang = 'EN' --- Can be added more from shared/locales.lua (Any other translations can be sent to us if you want!)
Config.inventory = "ox" --- "ox" or "other"
Config.Target = "ox" -- ox/qtarget/qb
Config.Notifications = "ox_lib"

Config.Cooldown = 1800 --- Orginal: 3600 [1 hour] time untill you can rob cash register again in store, after a robbery that just happened
Config.Robberyclear = 30 -- Minutes (security check) until store doors will be loced / cash register/safe/PC states changed

Config.PoliceJobs = {
    'police',
    'bcso',
}

---Progressbar Times
Config.cashregistertime = 5000
Config.safetime = 10000
Config.searchingcodePC = 8000
Config.enteringcode = 4000
Config.unlockingdoor = 4000

Config.removelockpick = true
Config.removelockpickChance = 25

Config.RepStartAmount = 10
Config.RepTaskAmount = 25
Config.RequiredLevel = 1

Config.saferobrewardmin = 12000   -- 1850 + 20%
Config.saferobrewardmax = 15000   -- 2500 + 20%

Config.Moneyitem = "black_money"
   
Config.cashregistermin = 500 --- Min Money reward amount from cash register
Config.cashregistermax = 1000 ---- Max Money reward amount from cash register

Config.Register2Keys = {1, 2, 3, 4, 5, 6, 7, 8, 9}
Config.Register1Keys = {10, 12, 13, 14, 15, 16, 17, 18, 19, 20}
---------------------------------------------------------------------------
-- INFO: [DO NOT DELETE/ CHANGE IDS, ACTIONS SET BY THEM]

--NB For 24/7: [Config.Register2] <----- ID's has to match with ---->[Config.Doors] ID's or else keys wont work on the doors.
--NB For 24/7: [Config.Register1] <----- ID's has to match with ---->[Config.Computer] ID's or else PC's wont be interactable.
--NB For LTD's: [Config.Register1] <----- ID's has to match with ---->[Config.Computer] ID's or you  wont be able to interact with PC/s or safes.
--NB For LIQ Stores: [Config.Register1] <----- ID's has to match with ---->[Config.Doors] ID's or else keys wont work on the doors.
--NB For LIQ Stores: [Config.Register1] <----- ID's has to match with ---->[Config.Search] ID's or else you wont be able to search for a code.
---------------------------------------------------

Config.Doors = { --- Store doors
    [1] = { --- Strawberry 24/7
        ['DCoords'] = vector3(24.54, -1341.41, 28.5), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 0, -- Pzone heading
        ['DminZ'] = 28.0, --- Pzone minZ
        ['DmaxZ'] = 30.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [2] = { --- Clinton avenue 24/7
        ['DCoords'] = vector3(374.05, 332.14, 102.57), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 346, -- Pzone heading
        ['DminZ'] = 102.0, --- Pzone minZ
        ['DmaxZ'] = 104.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [3] = { --- ROUTE 68 24/7
        ['DCoords'] = vector3(549.84, 2665.51, 41.16), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 8, -- Pzone heading
        ['DminZ'] = 41.0, --- Pzone minZ
        ['DmaxZ'] = 43.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [4] = { --- Sandy shores 24/7
        ['DCoords'] = vector3(1957.22, 3745.15, 31.34), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 30, -- Pzone heading
        ['DminZ'] = 31.0, --- Pzone minZ
        ['DmaxZ'] = 33.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [5] = { --- Chumash 24/7
        ['DCoords'] = vector3(-3248.1, 1000.54, 11.83), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 86, -- Pzone heading
        ['DminZ'] = 11.0, --- Pzone minZ
        ['DmaxZ'] = 13.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [6] = { --- Inseno road 24/7
        ['DCoords'] = vector3(-3044.58, 582.8, 6.91), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 288, -- Pzone heading
        ['DminZ'] = 6.0, --- Pzone minZ
        ['DmaxZ'] = 8.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [7] = { --- Palomino freeway 24/7
        ['DCoords'] = vector3(2551.36, 381.12, 107.62), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 88, -- Pzone heading
        ['DminZ'] = 107.0, --- Pzone minZ
        ['DmaxZ'] = 109.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [8] = { --- Senora freeway 24/7
        ['DCoords'] = vector3(2672.92, 3282.3, 54.24), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 61, -- Pzone heading
        ['DminZ'] = 54.0, --- Pzone minZ
        ['DmaxZ'] = 56.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [9] = { --- Paleto Route 1 24/7
        ['DCoords'] = vector3(1730.53, 6420.46, 34.04), --- Pzone coords
        ['DSize'] = vector2(0.15, 1.75), --- Pzone size
        ['DHeading'] = 334, -- Pzone heading
        ['DminZ'] = 34.0, --- Pzone minZ
        ['DmaxZ'] = 36.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [10] = { --- Inseno road liquior
        ['DCoords'] = vector3(-2961.8, 389.61, 14.04), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 356, -- Pzone heading
        ['DminZ'] = 14.0, --- Pzone minZ
        ['DmaxZ'] = 16.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [12] = { --- Route 68 liquior
        ['DCoords'] = vector3(1166.95, 2715.5, 37.16), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 270, -- Pzone heading
        ['DminZ'] = 37.0, --- Pzone minZ
        ['DmaxZ'] = 39.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [13] = { --- Prosperity street liquior
        ['DCoords'] = vector3(-1482.26, -375.41, 39.16), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 45, -- Pzone heading
        ['DminZ'] = 39.0, --- Pzone minZ
        ['DmaxZ'] = 41.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [14] = { --- San andreas avenue liquior
        ['DCoords'] = vector3(-1220.21, -912.77, 11.33), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 304, -- Pzone heading
        ['DminZ'] = 11.0, --- Pzone minZ
        ['DmaxZ'] = 13.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [15] = { --- Vespucci boulevard liquior
        ['DCoords'] = vector3(1129.43, -982.14, 45.42), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 8, -- Pzone heading
        ['DminZ'] = 45.0, --- Pzone minZ
        ['DmaxZ'] = 47.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [16] = { --- Grove Street LTD
        ['DCoords'] = vector3(-43.27, -1750.92, 28.42), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 320, -- Pzone heading
        ['DminZ'] = 28.0, --- Pzone minZ
        ['DmaxZ'] = 30.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [17] = { ---- Little seoul ltd
        ['DCoords'] = vector3(-707.98, -906.02, 18.22), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 320, -- Pzone heading
        ['DminZ'] = 18.0, --- Pzone minZ
        ['DmaxZ'] = 20.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [18] = { ---- North rockford drive ltd
        ['DCoords'] = vector3(-1826.68, 798.57, 137.17), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 320, -- Pzone heading
        ['DminZ'] = 137.0, --- Pzone minZ
        ['DmaxZ'] = 139.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [19] = { ---- Mirror Park ltd
        ['DCoords'] = vector3(1161.57, -315.55, 68.21), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 10, -- Pzone heading
        ['DminZ'] = 68.0, --- Pzone minZ
        ['DmaxZ'] = 70.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [20] = { ---- Grapeseed ltd
        ['DCoords'] = vector3(1705.38, 4920.09, 41.07), --- Pzone coords
        ['DSize'] = vector2(1.3, 0.2), --- Pzone size
        ['DHeading'] = 56, -- Pzone heading
        ['DminZ'] = 40.0, --- Pzone minZ
        ['DmaxZ'] = 42.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
}

--- Registers 1:
Config.Register1 = { --- Cash Registers nr 1
    [1] = { --- Strawberry 24/7
        ['RCoords'] = vector3(25.04, -1345.58, 29.5), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 0, -- Pzone heading
        ['RminZ'] = 29.3, --- Pzone minZ
        ['RmaxZ'] = 29.90, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [2] = { --- Clinton avenue 24/7
        ['RCoords'] = vector3(373.53, 327.97, 103.57), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 346, -- Pzone heading
        ['RminZ'] = 103.37, --- Pzone minZ
        ['RmaxZ'] = 103.77, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [3] = { --- ROUTE 68 24/7
        ['RCoords'] = vector3(548.72, 2669.53, 42.16), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 8, -- Pzone heading
        ['RminZ'] = 41.9, --- Pzone minZ
        ['RmaxZ'] = 42.2, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [4] = { --- Sandy shores 24/7
        ['RCoords'] = vector3(1959.72, 3741.79, 32.34), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 30, -- Pzone heading
        ['RminZ'] = 32.0, --- Pzone minZ
        ['RmaxZ'] = 32.5, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [5] = { --- Chumash 24/7
        ['RCoords'] = vector3(-3243.95, 1000.71, 12.83), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 354, -- Pzone heading
        ['RminZ'] = 12.6, --- Pzone minZ
        ['RmaxZ'] = 13.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [6] = { --- Inseno road 24/7
        ['RCoords'] = vector3(-3040.8, 584.52, 7.91), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 17, -- Pzone heading
        ['RminZ'] = 7.7, --- Pzone minZ
        ['RmaxZ'] = 8.1, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [7] = { --- Palomino freeway 24/7
        ['RCoords'] = vector3(2555.47, 381.46, 108.62), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 358, -- Pzone heading
        ['RminZ'] = 108.4, --- Pzone minZ
        ['RmaxZ'] = 108.8, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [8] = { --- Senora freeway 24/7
        ['RCoords'] = vector3(2676.78, 3280.74, 55.24), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 331, -- Pzone heading
        ['RminZ'] = 55.0, --- Pzone minZ
        ['RmaxZ'] = 55.4, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [9] = { --- Paleto Route 1 24/7
        ['RCoords'] = vector3(1729.13, 6416.52, 35.04), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 334, -- Pzone heading
        ['RminZ'] = 34.8, --- Pzone minZ
        ['RmaxZ'] = 35.2, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [10] = { --- Inseno road liquior
        ['RCoords'] = vector3(-2967.1, 390.9, 15.04), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 353, -- Pzone heading
        ['RminZ'] = 14.8, --- Pzone minZ
        ['RmaxZ'] = 15.2, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [11] = { --- Sandy shores liquior
        ['RCoords'] = vector3(1393.1, 3605.9, 34.98), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 19, -- Pzone heading
        ['RminZ'] = 34.7, --- Pzone minZ
        ['RmaxZ'] = 35.1, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [12] = { --- Route 68 liquior
        ['RCoords'] = vector3(1165.95, 2710.15, 38.16), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 0, -- Pzone heading
        ['RminZ'] = 37.9, --- Pzone minZ
        ['RmaxZ'] = 38.3, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [13] = { --- Prosperity street liquior
        ['RCoords'] = vector3(-1486.74, -378.51, 40.16), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 45, -- Pzone heading
        ['RminZ'] = 39.9, --- Pzone minZ
        ['RmaxZ'] = 40.3, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [14] = { --- San andreas avenue liquior
        ['RCoords'] = vector3(-1222.38, -907.78, 12.33), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 34, -- Pzone heading
        ['RminZ'] = 12.1, --- Pzone minZ
        ['RmaxZ'] = 12.5, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [15] = { --- Vespucci boulevard liquior
        ['RCoords'] = vector3(1134.87, -982.38, 46.42), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 10, -- Pzone heading
        ['RminZ'] = 46.2, --- Pzone minZ
        ['RmaxZ'] = 46.6, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [16] = { --- Grove Street ltd
        ['RCoords'] = vector3(-47.64, -1753.37, 29.42), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 328, -- Pzone heading
        ['RminZ'] = 29.3, --- Pzone minZ
        ['RmaxZ'] = 29.7, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [17] = { ---- Little seoul ltd
        ['RCoords'] = vector3(-709.76, -910.66, 19.22), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 6, -- Pzone heading
        ['RminZ'] = 19.0, --- Pzone minZ
        ['RmaxZ'] = 19.4, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [18] = { ---- North rockford drive ltd
        ['RCoords'] = vector3(-1824.8, 793.94, 138.17), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 320, -- Pzone heading
        ['RminZ'] = 137.8, --- Pzone minZ
        ['RmaxZ'] = 138.2, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [19] = { ---- Mirrorpark ltd
        ['RCoords'] = vector3(1160.61, -320.45, 69.21), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 10, -- Pzone heading
        ['RminZ'] = 69.0, --- Pzone minZ
        ['RmaxZ'] = 69.4, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [20] = { ---- Grapeseed LTD
        ['RCoords'] = vector3(1702.56, 4924.18, 42.07), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 331, -- Pzone heading
        ['RminZ'] = 41.8, --- Pzone minZ
        ['RmaxZ'] = 42.2, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
}

--- Registers 2:
Config.Register2 = { --- Cash Registers nr 2
    [1] = { --- Strawberry 24/7
        ['RCoords'] = vector3(25.05, -1347.29, 29.5), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 0, -- Pzone heading
        ['RminZ'] = 29.3, --- Pzone minZ
        ['RmaxZ'] = 29.90, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [2] = { --- Clinton avenue 24/7
        ['RCoords'] = vector3(373.12, 326.29, 103.57), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 347, -- Pzone heading
        ['RminZ'] = 103.37, --- Pzone minZ
        ['RmaxZ'] = 103.77, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [3] = { --- ROUTE 68 24/7
        ['RCoords'] = vector3(548.5, 2671.25, 42.16), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 8, -- Pzone heading
        ['RminZ'] = 41.9, --- Pzone minZ
        ['RmaxZ'] = 42.2, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [4] = { --- Sandy shores 24/7
        ['RCoords'] = vector3(1960.57, 3740.3, 32.34), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 30, -- Pzone heading
        ['RminZ'] = 32.0, --- Pzone minZ
        ['RmaxZ'] = 32.5, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [5] = { --- Chumash 24/7
        ['RCoords'] = vector3(-3242.23, 1000.55, 12.83), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 354, -- Pzone heading
        ['RminZ'] = 12.6, --- Pzone minZ
        ['RmaxZ'] = 13.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [6] = { --- inseno road 24/7
        ['RCoords'] = vector3(-3039.15, 585.07, 7.91), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 17, -- Pzone heading
        ['RminZ'] = 7.7, --- Pzone minZ
        ['RmaxZ'] = 8.1, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [7] = { --- Palomino freeway 24/7
        ['RCoords'] = vector3(2557.22, 381.39, 108.62), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 358, -- Pzone heading
        ['RminZ'] = 108.4, --- Pzone minZ
        ['RmaxZ'] = 108.8, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [8] = { --- Senora freeway 24/7
        ['RCoords'] = vector3(2678.32, 3279.91, 55.24), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 331, -- Pzone heading
        ['RminZ'] = 55.0, --- Pzone minZ
        ['RmaxZ'] = 55.4, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [9] = { --- Paleto Route 1 24/7
        ['RCoords'] = vector3(1728.35, 6414.98, 35.04), --- Pzone coords
        ['RSize'] = vector2(0.5, 0.5), --- Pzone size
        ['RHeading'] = 334, -- Pzone heading
        ['RminZ'] = 34.8, --- Pzone minZ
        ['RmaxZ'] = 35.2, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
}

--- Computers:
Config.Computer = { --- Computers
    [1] = { --- Strawberry 24/7
        ['CCoords'] = vector3(26.07, -1343.3, 25.38), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 0, -- Pzone heading
        ['CminZ'] = 25.0, --- Pzone minZ
        ['CmaxZ'] = 27.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [2] = { --- Clinton avenue 24/7
        ['CCoords'] = vector3(375.06, 329.88, 99.45), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 347, -- Pzone heading
        ['CminZ'] = 99.0, --- Pzone minZ
        ['CmaxZ'] = 101.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [3] = { --- ROUTE 68 24/7
        ['CCoords'] = vector3(548.04, 2667.19, 38.04), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 8, -- Pzone heading
        ['CminZ'] = 38.0, --- Pzone minZ
        ['CmaxZ'] = 40.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [4] = { --- Sandy shores 24/7
        ['CCoords'] = vector3(1959.44, 3744.27, 28.23), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 30, -- Pzone heading
        ['CminZ'] = 28.0, --- Pzone minZ
        ['CmaxZ'] = 30.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [5] = { --- Chumash 24/7
        ['CCoords'] = vector3(-3246.13, 1001.89, 8.72), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 85, -- Pzone heading
        ['CminZ'] = 8.0, --- Pzone minZ
        ['CmaxZ'] = 10.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [6] = { --- Inseno road 24/7
        ['CCoords'] = vector3(-3043.26, 584.8, 3.8), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 289, -- Pzone heading
        ['CminZ'] = 3.0, --- Pzone minZ
        ['CmaxZ'] = 5.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [7] = { --- Palomino freeway 24/7
        ['CCoords'] = vector3(2553.26, 382.53, 104.51), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 89, -- Pzone heading
        ['CminZ'] = 104.0, --- Pzone minZ
        ['CmaxZ'] = 106.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [8] = { --- Senora freeway 24/7
        ['CCoords'] = vector3(2675.27, 3282.7, 51.13), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 63, -- Pzone heading
        ['CminZ'] = 51.0, --- Pzone minZ
        ['CmaxZ'] = 53.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [9] = { --- Paleto Route 1 24/7
        ['CCoords'] = vector3(1731.0, 6418.15, 30.93), --- Pzone coords
        ['CSize'] = vector2(1.65, 0.65), --- Pzone size
        ['CHeading'] = 333, -- Pzone heading
        ['CminZ'] = 30.0, --- Pzone minZ
        ['CmaxZ'] = 32.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [16] = { --- Grove Street ltd
        ['CCoords'] = vector3(-39.93, -1750.93, 28.42), --- Pzone coords
        ['CSize'] = vector2(1.3, 0.7), --- Pzone size
        ['CHeading'] = 17, -- Pzone heading
        ['CminZ'] = 28.0, --- Pzone minZ
        ['CmaxZ'] = 30.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [17] = { ---- Little seoul ltd
        ['CCoords'] = vector3(-705.31, -903.93, 18.22), --- Pzone coords
        ['CSize'] = vector2(1.3, 0.7), --- Pzone size
        ['CHeading'] = 50, -- Pzone heading
        ['CminZ'] = 18.0, --- Pzone minZ
        ['CmaxZ'] = 20.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [18] = { ---- North rockford drive ltd
        ['CCoords'] = vector3(-1826.12, 801.91, 137.11), --- Pzone coords
        ['CSize'] = vector2(1.3, 0.7), --- Pzone size
        ['CHeading'] = -92, -- Pzone heading
        ['CminZ'] = 137.0, --- Pzone minZ
        ['CmaxZ'] = 139.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [19] = { ---- Mirrorpark ltd
        ['CCoords'] = vector3(1163.79, -313.04, 68.21), --- Pzone coords
        ['CSize'] = vector2(1.75, 0.75), --- Pzone size
        ['CHeading'] = 65, -- Pzone heading
        ['CminZ'] = 68.0, --- Pzone minZ
        ['CmaxZ'] = 70.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [20] = { ---- Grapeseed LTD
        ['CCoords'] = vector3(1705.56, 4916.73, 41.07), --- Pzone coords
        ['CSize'] = vector2(1.75, 0.75), --- Pzone size
        ['CHeading'] = 285, -- Pzone heading
        ['CminZ'] = 41.0, --- Pzone minZ
        ['CmaxZ'] = 43.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
}

--- Safes:
Config.Safe = { --- Safes
    [1] = { --- Strawberry 24/7
        ['SCoords'] = vector3(24.12, -1344.55, 25.38), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 45, -- Pzone heading
        ['SminZ'] = 25.0, --- Pzone minZ
        ['SmaxZ'] = 26.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [2] = { --- Clinton avenue 24/7
        ['SCoords'] = vector3(372.88, 329.18, 99.45), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 30, -- Pzone heading
        ['SminZ'] = 99.0, --- Pzone minZ
        ['SmaxZ'] = 100.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [3] = { --- ROUTE 68 24/7
        ['SCoords'] = vector3(549.76, 2668.66, 38.04), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 53, -- Pzone heading
        ['SminZ'] = 38.0, --- Pzone minZ
        ['SmaxZ'] = 39.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [4] = { --- Sandy shores 24/7
        ['SCoords'] = vector3(1958.41, 3742.23, 28.23), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 75, -- Pzone heading
        ['SminZ'] = 28.0, --- Pzone minZ
        ['SmaxZ'] = 29.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [5] = { --- Chumash 24/7
        ['SCoords'] = vector3(-3245.06, 999.87, 8.72), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 310, -- Pzone heading
        ['SminZ'] = 8.0, --- Pzone minZ
        ['SmaxZ'] = 9.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [6] = { --- Inseno road 24/7
        ['SCoords'] = vector3(-3041.46, 583.36, 3.8), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 334, -- Pzone heading
        ['SminZ'] = 3.0, --- Pzone minZ
        ['SmaxZ'] = 4.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [7] = { --- Palomino freeway 24/7
        ['SCoords'] = vector3(2554.47, 380.55, 104.51), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 313, -- Pzone heading
        ['SminZ'] = 104.0, --- Pzone minZ
        ['SmaxZ'] = 105.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [8] = { --- Senora freeway 24/7
        ['SCoords'] = vector3(2675.46, 3280.46, 51.131), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 285, -- Pzone heading
        ['SminZ'] = 51.0, --- Pzone minZ
        ['SmaxZ'] = 52.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [9] = { --- Paleto Route 1 24/7
        ['SCoords'] = vector3(1728.77, 6417.85, 30.93), --- Pzone coords
        ['SSize'] = vector2(0.7, 0.8), --- Pzone size
        ['SHeading'] = 19, -- Pzone heading
        ['SminZ'] = 30.0, --- Pzone minZ
        ['SmaxZ'] = 31.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [10] = { --- Inseno road liquior
        ['SCoords'] = vector3(-2959.65, 386.5, 13.0), --- Pzone coords
        ['SSize'] = vector2(0.9, 0.85), --- Pzone size
        ['SHeading'] = 355, -- Pzone heading
        ['SminZ'] = 13.0, --- Pzone minZ
        ['SmaxZ'] = 15.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [11] = { --- Route 68 liquior
        ['SCoords'] = vector3(1169.97, 2717.85, 36.16), --- Pzone coords
        ['SSize'] = vector2(0.9, 0.85), --- Pzone size
        ['SHeading'] = 0, -- Pzone heading
        ['SminZ'] = 36.0, --- Pzone minZ
        ['SmaxZ'] = 38.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [12] = { --- Prosperity street liquior
        ['SCoords'] = vector3(-1478.55, -375.8, 38.0), --- Pzone coords
        ['SSize'] = vector2(0.9, 0.85), --- Pzone size
        ['SHeading'] = 44, -- Pzone heading
        ['SminZ'] = 38.0, --- Pzone minZ
        ['SmaxZ'] = 40.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [13] = { --- San andreas avenue liquior
        ['SCoords'] = vector3(-1221.35, -916.35, 10.33), --- Pzone coords
        ['SSize'] = vector2(0.9, 0.85), --- Pzone size
        ['SHeading'] = 34, -- Pzone heading
        ['SminZ'] = 10.0, --- Pzone minZ
        ['SmaxZ'] = 12.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [14] = { --- Vespucci boulevard liquior
        ['SCoords'] = vector3(1126.71, -979.59, 44.0), --- Pzone coords
        ['SSize'] = vector2(0.9, 0.85), --- Pzone size
        ['SHeading'] = 7, -- Pzone heading
        ['SminZ'] = 44.0, --- Pzone minZ
        ['SmaxZ'] = 46.0, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [16] = { --- Grove street ltd
        ['SCoords'] = vector3(-42.6, -1753.11, 28.42), --- Pzone coords
        ['SSize'] = vector2(0.55, 0.7), --- Pzone size
        ['SHeading'] = 319, -- Pzone heading
        ['SminZ'] = 28.0, --- Pzone minZ
        ['SmaxZ'] = 28.9, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [17] = { ---- Little seoul ltd
        ['SCoords'] = vector3(-706.05, -907.2, 18.22), --- Pzone coords
        ['SSize'] = vector2(0.55, 0.7), --- Pzone size
        ['SHeading'] = 0, -- Pzone heading
        ['SminZ'] = 18.0, --- Pzone minZ
        ['SmaxZ'] = 18.9, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [18] = { ---- North rockford drive ltd
        ['SCoords'] = vector3(-1824.39, 798.96, 137.12), --- Pzone coords
        ['SSize'] = vector2(0.55, 0.7), --- Pzone size
        ['SHeading'] = 50.0, -- Pzone heading
        ['SminZ'] = 137.0, --- Pzone minZ
        ['SmaxZ'] = 138.6, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [19] = { ---- Mirrorpark ltd
        ['SCoords'] = vector3(1163.67, -316.43, 68.21), --- Pzone coords
        ['SSize'] = vector2(0.55, 0.7), --- Pzone size
        ['SHeading'] = 15, -- Pzone heading
        ['SminZ'] = 68.0, --- Pzone minZ
        ['SmaxZ'] = 68.9, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
    [20] = { ---- Grapeseed LTD
        ['SCoords'] = vector3(1703.25, 4919.18, 41.07), --- Pzone coords
        ['SSize'] = vector2(0.55, 0.7), --- Pzone size
        ['SHeading'] = 61, -- Pzone heading
        ['SminZ'] = 41.0, --- Pzone minZ
        ['SmaxZ'] = 41.9, --- Pzone maxZ
        ['isOpened'] = false, -- check if was interacted
        ['isBusy'] = false, -- check if is being interacted right now
    },
}

---------------- NOTIFY SECTION CLIENT SIDE ----------------------------------------------

function Notifi(data)
    if Config.Notifications == 'ox_lib' then
        lib.defaultNotify({
            title = Config.title,
            description = data.text or data,
            duration = 6000,
            style = {
                backgroundColor = '#292929',
                color = '#c2c2c2',
                ['.description'] = {
                    color = '#cccccc'
                }
            },
            icon = data.icon or 'car',
            iconColor = data.color or '#d46363'
        })
    elseif Config.Notifications == 'esx' then
        TriggerEvent('esx:showNotification', data.text, "success", 3000)
    end
end

function NotifiServ(src, data)
    if Config.Notifications == 'ox_lib' then
        TriggerClientEvent('ox_lib:notify', src, {
            title = " " or Config.title,
            description = data.text or data,
            duration = data.duration or 6000,
            style = {
                backgroundColor = '#292929',
                color = '#c2c2c2',
                ['.description'] = {
                    color = '#cccccc'
                }
            },
            icon = data.icon or "car",
            iconColor = data.color or '#d46363'
        })
    elseif Config.Notifications == 'esx' then
        TriggerClientEvent('esx:showNotification', src, data.text, "success", 3000)
    end
end