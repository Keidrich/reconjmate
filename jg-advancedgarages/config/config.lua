-----------------------------------------------------------------------------------
-- WAIT! Before editing this file manually, try our new easy configuration tool! --
--            https://configurator.jgscripts.com/advanced-garages                --
-----------------------------------------------------------------------------------
Config = {}

-- Localisation
Config.Locale = "en"
Config.NumberAndDateFormat = "en-US"
Config.Currency = "USD"

-- Framework & Integrations
Config.Framework = "Qbox" -- or "QBCore", "Qbox", "ESX"
Config.FuelSystem = "cdn-fuel" -- or "LegacyFuel", "ps-fuel", "lj-fuel", "ox_fuel", "cdn-fuel", "hyon_gas_station", "okokGasStation", "nd_fuel", "myFuel", "ti_fuel", "Renewed-Fuel", "rcore_fuel", "none"
Config.VehicleKeys = "Renewed" -- or "qb-vehiclekeys", "MrNewbVehicleKeys", "jaksam-vehicles-keys", "qs-vehiclekeys", "mk_vehiclekeys", "wasabi_carlock", "cd_garage", "okokGarage", "t1ger_keys", "Renewed", "tgiann-hotwire" "none"
Config.Notifications = "auto" -- or "default", "okokNotify", "ox_lib", "ps-ui"
Config.Banking = "fd_banking" -- or "qb-banking", "qb-management", "esx_addonaccount", "Renewed-Banking", "okokBanking", "fd_banking"
Config.Gangs = "auto" -- "qb-gangs", "rcore_gangs"

-- Draw text UI prompts (key binding control IDs here: https://docs.fivem.net/docs/game-references/controls/)
Config.DrawText = "ox_lib" -- or "jg-textui", "qb-DrawText", "okokTextUI", "ox_lib", "ps-ui"
Config.OpenGarageKeyBind = 38
Config.OpenGaragePrompt = "Open Garage"
Config.OpenImpoundKeyBind = 38
Config.OpenImpoundPrompt = "Open Impound"
Config.InsertVehicleKeyBind = 38
Config.InsertVehiclePrompt = "Store Vehicle"
Config.ExitInteriorKeyBind = 38
Config.ExitInteriorPrompt = "Exit Garage"

-- Target
Config.UseTarget = true
Config.Target = "ox_target" -- or "qb-target"
Config.TargetPed = "s_m_y_valet_01"

-- Radial
Config.UseRadialMenu = false
Config.RadialMenu = "ox_lib"


-- Little vehicle preview images in the garage UI - learn more/add custom images: https://docs.jgscripts.com/advanced-garages/vehicle-images
Config.ShowVehicleImages = true

-- Vehicle Spawning & Storing
Config.DoNotSpawnInsideVehicle = false
Config.SaveVehicleDamage = true -- Save and apply body and engine damage when taking the vehicle out a garage
Config.AdvancedVehicleDamage = false -- use Kiminaze's VehicleDeformation
Config.SaveVehiclePropsOnInsert = true
Config.CheckVehicleModel = true -- Extra security

-- If you don't know what this means, don't touch this
-- If you know what this means, I do recommend enabling it but be aware you may experience reliability issues on more populated servers
-- Having significant issues? I beg you to just set it back to false before opening a ticket with us
-- HIGHLY recommended that you set Config.DoNotSpawnInsideVehicle = false if you decide to enable this
-- Want to read my rant about server spawned vehicles? https://docs.jgscripts.com/advanced-garages/misc/why-are-you-not-using-createvehicleserversetter-by-default
Config.SpawnVehiclesWithServerSetter = false

-- Vehicle Transfers
Config.GarageVehicleTransferCost = 500 -- Cost to transfer between garages
Config.TransferHidePlayerNames = false
Config.EnableTransfers = {
  betweenGarages = true,
  betweenPlayers = true
}
Config.DisableTransfersToUnregisteredGarages = false -- Potential hacking protection for vigilant servers - unregistered garages are ones created via events in third-party script integrations, such as housing scripts, and therefore could be prone to script kiddie attacks.

-- Prevent vehicle duplication
-- Learn more: https://docs.jgscripts.com/advanced-garages/vehicle-duplication-prevention
Config.AllowInfiniteVehicleSpawns = false -- Public & private garages
Config.JobGaragesAllowInfiniteVehicleSpawns = false -- Job garages
Config.GangGaragesAllowInfiniteVehicleSpawns = false -- Gang garages
Config.GarageVehicleReturnCost = 500 -- "towing" tax if not placed back in garage after server restart; or if destroyed or underwater while left out
Config.GarageVehicleReturnCostSocietyFund = false -- Job name of society fund to pay return fees into (optional)

-- Public Garages
Config.GarageShowBlips = true
Config.GarageUniqueBlips = false
Config.GarageUniqueLocations = true
Config.GarageEnableInteriors = true
Config.GarageLocations = { -- IMPORTANT - Every garage name must be unique
  ['Apartments'] = {
    coords = vector4(-489.48, -1006.99, 23.45, 90.52),
    spawn = vector4(-492.98, -1003.66, 23.38, 92.02),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  -- ['Snr Buns'] = {
  --   coords = vector4(-473.96, -608.97, 31.32, 178.03),
  --   spawn = vector4(-471.08, -613.60, 31.17, 166.67),
  --   distance = 15,
  --   type = 'car',
  --   hideBlip = false,
  --   blip = {
  --     id = 357,
  --     color = 77,
  --     scale = 0.4,
  --   },
  --   hideMarkers = true,
  --   markers = {
  --     id = 21,
  --     size = {
  --       x = 0.3,
  --       y = 0.3,
  --       z = 0.3,
  --     },
  --     color = {
  --       r = 255,
  --       g = 255,
  --       b = 255,
  --       a = 120,
  --     },
  --     bobUpAndDown = 0,
  --     faceCamera = 0,
  --     rotate = 1,
  --     drawOnEnts = 0,
  --   },
  -- },
  ['Auto Exotics'] = {
    coords = vector4(583.77, -206.40, 51.52, 177.57),
    spawn = vector4(581.09, -209.05, 51.52, 178.22),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0, 583.77, -206.40, 51.52, 177.57
    },
  },
  ['Life Invader'] = {
    coords = vector4(-1043.97, -222.36, 37.90, 26.14),
    spawn = vector4(-1053.20, -222.87, 38.11, 63.66),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  ['Legion Square'] = {
    coords = vector4(214.93, -806.75, 30.8, 334.27),
    spawn = vector4(212.42, -798.77, 30.88, 336.61),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  ['Islington South'] = {
    coords = vector4(275.4, -342.54, 44.92, 63.93),
    spawn = vector4(270.75, -340.51, 44.92, 342.03),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  ['Mirror Park'] = {
    coords = vector4(1034.08, -762.94, 58.13, 57.09),
    spawn = vector4(1023.2, -764.27, 57.96, 319.66),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  ['Vanilla Unicorn Garage'] = {
    coords = vector4(144.39, -1290.11, 29.36, 299.1),
    spawn = vector4(144.79, -1287.19, 29.34, 297.01),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  -- ['Maze Bank Arena'] = {
  --   coords = vector4(-253.78, -2067.82, 27.62, 211.11),
  --   spawn = vector4(-249.88, -2068.02, 27.62, 215.46),
  --   distance = 15,
  --   type = 'car',
  --   hideBlip = false,
  --   blip = {
  --     id = 357,
  --     color = 77,
  --     scale = 0.4,
  --   },
  --   hideMarkers = true,
  --   markers = {
  --     id = 21,
  --     size = {
  --       x = 0.3,
  --       y = 0.3,
  --       z = 0.3,
  --     },
  --     color = {
  --       r = 255,
  --       g = 255,
  --       b = 255,
  --       a = 120,
  --     },
  --     bobUpAndDown = 0,
  --     faceCamera = 0,
  --     rotate = 1,
  --     drawOnEnts = 0,
  --   },
  -- },
  ['Great Ocean Highway'] = {
    coords = vector4(-2963.85, 376.62, 15.02, 170.38),
    spawn = vector4(-2964.96, 372.07, 14.78, 86.07),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 0,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  ['Sandy South'] = {
    coords = vector4(221.66, 2606.97, 46.08, 22.27),
    spawn = vector4(216.94, 2608.44, 46.33, 14.07),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  ['Sandy North'] = {
    coords = vector4(1879.3, 3763.57, 32.93, 211.44),
    spawn = vector4(1880.14, 3757.73, 32.93, 215.54),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 0,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  ['North Vinewood Blvd'] = {
    coords = vector4(363.66, 297.06, 103.5, 238.58),
    spawn = vector4(364.84, 289.73, 103.42, 164.23),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  Grapeseed = {
    coords = vector4(1713.23, 4743.1, 42.02, 4.53),
    spawn = vector4(1710.64, 4746.94, 41.95, 90.11),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 0,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  ['Paleto Bay'] = {
    coords = vector4(106.98, 6609.96, 31.95, 236.41),
    spawn = vector4(110.84, 6607.82, 31.86, 265.28),
    distance = 15,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  Boats = {
    coords = vector4(-797.74, -1512.04, 1.6, 284.03),
    spawn = vector4(-798.66, -1507.73, -0.47, 102.23),
    distance = 20,
    type = 'sea',
    hideBlip = false,
    blip = {
      id = 410,
      color = 0,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  Hangar = {
    coords = vector4(-1244.3, -3394.25, 13.94, 54.01),
    spawn = vector4(-1258.4, -3394.56, 13.94, 328.23),
    distance = 20,
    type = 'air',
    hideBlip = false,
    blip = {
      id = 423,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  BENNYS = {
    coords = vec4(159.84, -2989.65, 5.92, 273.86),
    spawn = {
      vector4(163.55, -2993.15, 5.93, 270.33),
      vector4(163.55, -2996.23, 5.93, 270.55),
      vector4(163.59, -2999.47, 5.93, 270.67),
    },
    distance = 5,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 0,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
    ['Bush Planet'] = {
    coords = vec4(68.55, 14.85, 69.08, 338.59),
    spawn = {
      vector4(64.31, 16.51, 69.16, 341.46),
      vector4(61.30, 17.83, 69.23, 332.08),
      vector4(58.05, 18.57, 69.31, 326.78),
    },
    distance = 5,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 77,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  Casino = {
    coords = vector4(886.5, -0.04, 78.76, 156.98),
    spawn = {
      vector4(895.39, -4.75, 78.35, 146.85),
    },
    distance = 10,
    type = 'car',
    hideBlip = false,
    blip = {
      id = 357,
      color = 0,
      scale = 0.4,
    },
    hideMarkers = true,
    markers = {
      id = 21,
      size = {
        x = 0.3,
        y = 0.3,
        z = 0.3,
      },
      color = {
        r = 255,
        g = 255,
        b = 255,
        a = 120,
      },
      bobUpAndDown = 0,
      faceCamera = 0,
      rotate = 1,
      drawOnEnts = 0,
    },
  },
  -- Hospital = {
  --   coords = vector4(-285.63, -588.42, 27.78, 10.6),
  --   spawn = {
  --     vector4(-285.73, -580.8, 27.63, 88.73),
  --     vector4(-285.69, -576.41, 27.63, 80.2),
  --     vector4(-285.54, -571.9, 27.63, 81.98)
  --   },
  --   distance = 10,
  --   type = 'car',
  --   hideBlip = true,
  --   blip = {
  --     id = 357,
  --     color = 77,
  --     scale = 0.4,
  --   },
  --   hideMarkers = true,
  --   markers = {
  --     id = 21,
  --     size = {
  --       x = 0.3,
  --       y = 0.3,
  --       z = 0.3,
  --     },
  --     color = {
  --       r = 255,
  --       g = 255,
  --       b = 255,
  --       a = 120,
  --     },
  --     bobUpAndDown = 0,
  --     faceCamera = 0,
  --     rotate = 1,
  --     drawOnEnts = 0,
  --   },
  -- },
}

-- Private Garages
Config.PrivGarageCreateCommand = "privategarages"
Config.PrivGarageCreateJobRestriction = {"realestate"}
Config.PrivGarageEnableInteriors = true
Config.PrivGarageHideBlips = false
Config.PrivGarageBlip = {
  id = 357,
  color = 0,
  scale = 0.7
}

-- Job Garages
Config.JobGarageShowBlips = true
Config.JobGarageSetVehicleCommand = "setjobvehicle" -- admin only
Config.JobGarageRemoveVehicleCommand = "removejobvehicle" -- admin only
Config.JobGarageUniqueBlips = false
Config.JobGarageUniqueLocations = true
Config.JobGarageEnableInteriors = false
Config.JobGarageLocations = {
  ["EMS_Car"] = {
    coords = vector4(340.09, -626.69, 22.54, 160.19),
    spawn = vector4(329.48, -628.73, 22.54, 160.62),
    distance = 15,
    job = {"ambulance"},
    type = "car",
    hideBlip = true,
    blip = {
      id = 357,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
    vehiclesType = "spawner",
    showLiveriesExtrasMenu = false,
    vehicles = {
      [1] = {
          model = "vdambulance",
          plate = "AMBO1",
          minJobGrade = 0,
          nickname = "Ambulance",
          livery = 0,
          extras = {},
          maxMods = false
      },
      [2] = {
          model = "onx_polbuffhf",
          plate = "AMBO2",
          minJobGrade = 0,
          nickname = "Ambulance Buffalo",
          livery = 14,
          extras = {},
          maxMods = false
      },
      [3] = {
          model = "onx_polcava",
          plate = "AMBO3",
          minJobGrade = 0,
          nickname = "Ambulance SUV",
          livery = 14,
          extras = {},
          maxMods = false
      },
    }
  },
  ["EMS_Air"] = {
    coords = vector4(351.93, -596.39, 74.16, 7.98),
    spawn = vector4(351.67, -587.38, 74.16, 30.21),
    distance = 15,
    job = {"ambulance"},
    type = "air",
    hideBlip = true,
    blip = {
      id = 357,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
    vehiclesType = "spawner", -- Spawn a basic vehicle from a list
    showLiveriesExtrasMenu = false, -- Allow player to select a livery and extras before pulling vehicle out 
    vehicles = {
      [1] = {
          model = "onx_polcon", -- spawn code for vehicle
          plate = "EMAIR1", -- set as false for a random plate; do not use a plate already in use in the DB!
          minJobGrade = 0, -- only available to players with set minimum grade
          nickname = "EMS Air One", -- Show a custom name instead of the vehicle's real name
          livery = 4,
          extras = {1, 7},
          maxMods = false
      },
    }
  },
  ["LSPD_Car1"] = {
    coords = vector4(431.13, -1006.20, 28.86, 180.16),
    spawn = vector4(429.33, -1008.99, 27.30, 178.24),
    distance = 15,
    job = {"police"},
    type = "car",
    hideBlip = true,
    blip = {
      id = 357,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
    vehiclesType = "personal",
    showLiveriesExtrasMenu = true, 
    vehicles = {}
  },
  ["LSPD_Car2"] = {
    coords = vector4(438.14, -977.66, 22.40, 219.47),
    spawn = vector4(444.08, -981.93, 20.79, 89.84),
    distance = 15,
    job = {"police"},
    type = "car",
    hideBlip = true,
    blip = {
        id = 357,
        color = 0,
        scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
    vehiclesType = "personal",
    showLiveriesExtrasMenu = true, 
    vehicles = {}
  },
  ["LSPD_boat"] = {
    coords = vector4(-797.57, -1512.98, 1.60, 288.64),
    spawn = vector4(-797.83, -1500.76, 0.56, 112.76),
    distance = 15,
    job = {"police"},
    type = "sea",
    hideBlip = false,
    blip = {
      id = 357,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
    vehiclesType = "spawner", -- Spawn a basic vehicle from a list
    showLiveriesExtrasMenu = false, -- Allow player to select a livery and extras before pulling vehicle out 
    vehicles = {
      [1] = {
          model = "predator", -- spawn code for vehicle
          plate = "PBOAT1", -- set as false for a random plate; do not use a plate already in use in the DB!
          minJobGrade = 0, -- only available to players with set minimum grade
          nickname = "PD Boat", -- Show a custom name instead of the vehicle's real name
          livery = 4,
          extras = {1, 7},
          maxMods = false
      },
    }
  },
  ["LSPD_boat"] = {
    coords = vector4(1297.61, -3340.15, 5.90, 89.36),
    spawn = vector4(1306.97, -3341.31, -0.61, 277.52),
    distance = 15,
    job = {"police"},
    type = "sea",
    hideBlip = false,
    blip = {
      id = 357,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
    vehiclesType = "spawner", -- Spawn a basic vehicle from a list
    showLiveriesExtrasMenu = false, -- Allow player to select a livery and extras before pulling vehicle out 
    vehicles = {
      [1] = {
          model = "predator", -- spawn code for vehicle
          plate = "PBOAT1", -- set as false for a random plate; do not use a plate already in use in the DB!
          minJobGrade = 0, -- only available to players with set minimum grade
          nickname = "PD Boat", -- Show a custom name instead of the vehicle's real name
          livery = 4,
          extras = {1, 7},
          maxMods = false
      },
    }
  },
  ["LSPD_Air"] = {
    coords = vector4(440.35, -978.66, 40.76, 181.87),
    spawn = vector4(439.66, -984.36, 39.76, 269.33),
    distance = 15,
    job = {"police"},
    type = "air",
    hideBlip = true,
    blip = {
      id = 357,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
    vehiclesType = "spawner", -- Spawn a basic vehicle from a list
    showLiveriesExtrasMenu = false, -- Allow player to select a livery and extras before pulling vehicle out 
    vehicles = {
      [1] = {
          model = "onx_polcon", -- spawn code for vehicle
          plate = "PDAIR1", -- set as false for a random plate; do not use a plate already in use in the DB!
          minJobGrade = 0, -- only available to players with set minimum grade
          nickname = "Air One", -- Show a custom name instead of the vehicle's real name
          livery = 0,
          extras = {1, 7},
          maxMods = false
      }
    }
  }
}

-- Gang Garages (QBCore/Qbox only by default)
Config.GangEnableCustomESXIntegration = false -- Set to true if you've added a custom system to cl/sv-functions.lua
Config.GangGarageShowBlips = true
Config.GangGarageSetVehicleCommand = "setgangvehicle" -- admin only
Config.GangGarageRemoveVehicleCommand = "removegangvehicle" -- admin only
Config.GangGarageUniqueBlips = false
Config.GangGarageUniqueLocations = true
Config.GangGarageEnableInteriors = true
Config.GangGarageLocations = { -- IMPORTANT - Every garage name must be unique
  ["The Lost MC"] = {
    coords = vector3(439.18, -1518.48, 29.28),
    spawn = vector4(439.18, -1518.48, 29.28, 139.06),
    distance = 15,
    gang = {"lostmc"},
    type = "car",
    hideBlip = false,
    blip = {
      id = 357,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
    vehiclesType = "personal", -- Use personal vehicles
  }
}

-- Impound
Config.ImpoundCommand = "iv"
Config.ImpoundFeesSocietyFund = "police" -- Job name of society fund to pay impound fees into (optional)
Config.ImpoundShowBlips = true
Config.ImpoundUniqueBlips = false
Config.ImpoundTimeOptions = {0, 1, 4, 12, 24, 72, 168} -- in hours
Config.ImpoundLocations = { -- IMPORTANT - Every impound name must be unique
  ["Impound A"] = {
    coords = vector3(410.8, -1626.26, 29.29),
    spawn = vector4(408.44, -1630.88, 29.29, 136.88),
    distance = 15,
    type = "car",
    job = {"police"},
    hideBlip = false,
    blip = {
      id = 68,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
  },
  ["Impound B"] = {
    coords = vector3(1649.71, 3789.61, 34.79),
    spawn = vector4(1643.66, 3798.36, 34.49, 216.16),
    distance = 15,
    type = "car",
    job = {"police"},
    hideBlip = false,
    blip = {
      id = 68,
      color = 0,
      scale = 0.7
    },
    hideMarkers = true,
    markers = { id = 21, size = { x = 0.3, y = 0.3, z = 0.3 }, color = { r = 255, g = 255, b = 255, a = 120 }, bobUpAndDown = 0, faceCamera = 0, rotate = 1, drawOnEnts = 0 },
  }
}

-- Garage Interior
Config.GarageInteriorEntrance = vector4(227.96, -1003.06, -99.0, 0.0)
Config.GarageInteriorCameraCutscene = {
  vector4(227.96, -977.81, -98.99, 0.0), -- from
  vector4(227.96, -1006.96, -98.99, 0.0), -- to (this should be the entrance, or slightly further back from the entrance coords for a better final player transition)
}
Config.GarageInteriorVehiclePositions = {
  vector4(233.000000, -984.000000, -99.410004, 118.000000),
  vector4(233.000000, -988.500000, -99.410004, 118.000000),
  vector4(233.000000, -993.000000, -99.410004, 118.000000),
  vector4(233.000000, -997.500000, -99.410004, 118.000000),
  vector4(233.000000, -1002.000000, -99.410004, 118.000000),
  vector4(223.600006, -979.000000, -99.410004, 235.199997),
  vector4(223.600006, -983.599976, -99.410004, 235.199997),
  vector4(223.600006, -988.200012, -99.410004, 235.199997),
  vector4(223.600006, -992.799988, -99.410004, 235.199997),
  vector4(223.600006, -997.400024, -99.410004, 235.199997),
  vector4(223.600006, -1002.000000, -99.410004, 235.199997),
}

-- Staff Commands
Config.ChangeVehiclePlate = "vplate" -- admin only
Config.DeleteVehicleFromDB = "dvdb" -- admin only
Config.ReturnVehicleToGarage = "vreturn" -- admin only

-- Add your import vehicle's spawn name and desired label here for pretty vehicle names in the garage
-- This is mainly designed for ESX - if you are using QB, do this in shared!
Config.VehicleLabels = {
  ["spawnName"] = "Pretty Vehicle Label"
}

-- Block certain vehicles from being transferred to other players
Config.PlayerTransferBlacklist = {
  "spawnName"
}

Config.AutoRunSQL = true
Config.ReturnToPreviousRoutingBucket = false
Config.HideWatermark = true
Config.__v3Config = true
Config.Debug = false