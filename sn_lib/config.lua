Config = {}

Config.lang = 'en'

Config.framework = 'qbx' -- options: qb, esx, mythic or auto
Config.inventory = 'auto' -- options: ox_inventory, qb-inventory, qb-inventory_old, origen_inventory, qs-inventory, codem-inventory, mythic or auto
Config.target = 'auto' -- options: qb-target, ox_target, mythic or auto
Config.appearance = 'auto' -- options: qb-clothing, illenium-appearance, fivem-appearance, codem-appearance, raid_clothes, sleek-clothestore, rcore_clothes, ak47_clothing, sn_appearance, tgiann_clothing auto
Config.radial = 'auto' -- options: qb-radialmenu, ox_lib, mythic or auto
Config.society = 'auto' --- options: sn_corejobs, qb-banking, Renewed-Banking, esx_societ, vms_bossmenu, okokBanking, tgg-banking auto
Config.notification = 'auto' -- options: qb-core, ox_lib, mythic, okokNotify or auto
Config.drawtext = 'auto' -- options: qb-core, ox_lib, mythic, esx, okokTextUI  or auto
Config.menu = 'auto' -- options: qb-menu, ox_lib, (STILL NEED TO ADD mythic)
Config.input = 'auto' -- options: ox_lib, qb-input (STILL NEED TO ADD mythic)
Config.alert = 'auto' -- options: ox_lib, mythic  (STILL NEED TO ADD qb-core)
Config.progressBar = 'auto' -- options: ox_lib, progressbar, mythic
Config.fuelSystem = 'auto' -- options: LegacyFuel, cdn-fuel, Renewed-Fuel, ps-fuel, lj-fuel, ox_fuel
Config.vehicleKeys = 'Renewed-Vehiclekeys' -- options: qb-vehiclekeys, qbx_vehiclekeys, Renewed-Vehiclekeys, cd_garage, qs-vehiclekeys, wasabi_carlock, okokGarage, t1ger_keys
Config.ambulance = 'auto' -- options: qb-ambulancejob, qbx_medical, esx_ambulancejob, randol_medical
Config.radio = 'auto' -- options: mm_radio, zerio-radio
Config.imageGrabber = 'auto' -- options: screencapture, screenshot-basic

Config.mediaUpload = 'fivemanage' -- options: fivemerr, fivemanage

Config.tablet = {
    enabled = true,
    system = 'sn_lib', --options: sn_lib, av_laptop
    item = 'sn_tablet', -- this is only if you want to use built in tablet
    command = 'tablet',
    commandHelp = 'Open Tablet',
    apps = {
        --[[
            {
                id = 'appID',
                label = 'Label',
                icon = 'icon url',
                url = 'app url',
            },
        ]]
    }
}

Config.inventoryInfo = { -- path to where your items are saved
  --[['Config.inventory'] = {
        imagePath = 'ox_inventory/web/images/%s.png',
        itemsPath = 'path to items.lua',
    },]]
    ['ox_inventory'] = {
        imagePath = 'ox_inventory/web/images/%s.png',
        itemsPath = 'ox_inventory/data/items.lua',
    },
    ['qb-inventory'] = {
        imagePath = 'qb-inventory/html/images/%s.png',
        itemsPath = 'qb-core/shared/items.lua',
    },
    ['qb-inventory_old'] = {
        imagePath = 'qb-inventory/html/images/%s.png',
        itemsPath = 'qb-core/shared/items.lua',
    },
    ['origen_inventory'] = {
        imagePath = 'origen_inventory/html/images/%s.png',
        itemsPath = 'qb-core/shared/items.lua',
    },
    ['codem-inventory'] = {
        imagePath = 'codem-inventory/html/images/%s.png',
        itemsPath = 'config/itemlist.lua',
    },
    ['qs-inventory'] = {
        imagePath = 'qs-inventory/html/images/%s.png',
        itemsPath = 'qb-core/shared/items.lua',
    },
    ['mythic'] = {
        imagePath = 'mythic-inventory/ui/images/items/%s.webp',
        itemsPath = 'mythic-inventory/items/misc.lua',
    },
}