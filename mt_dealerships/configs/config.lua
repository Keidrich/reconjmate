Config = Config or {}

-- For more info check: https://mt-scripts-documentations.gitbook.io/mt-script-documentation/

Config.debug = false -- if true it'll print some debug on F8/console and active all zones debug
Config.framework = 'qbx' -- qb, qbx, esx (need to change the export on the Config.core)
Config.target = 'ox_target' -- ox_target, qb-target, interact, ...
Config.banking = 'qb-banking' -- qb-banking, Renewed-Banking, (can change at server/functions.lua) ...
Config.keys = 'Renewed-Vehiclekeys' -- qb-vehiclekeys, qbx_vehiclekeys, mk_vehiclekeys, qs-vehiclekeys
Config.locale = 'en'

Config.useTabletAnimation = true

Config.mInsurance = {
    enable = false, -- Enable use m-Insurance?
    inventory = "ox", -- "qb" or "ox" | If you use esx leave this "ox"
}

Config.webhooks = {
    vehicleImported = '',
    vehicleBought = '',
    adminCommand = ''
}

Config.commands = {
    addStock = { command = 'addstock', restricted = 'group.admin' },
    removeStock = { command = 'removestock', restricted = 'group.admin' },
}