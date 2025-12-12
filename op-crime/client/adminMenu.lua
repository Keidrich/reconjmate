adminData = {
    name = "",
    avatar = "",
    group = "",
    identifiers = {},
    aceAllowed = false
}

while Framework == nil do Wait(5) end

local suggestion = {
help = TranslateIt('command_setcrimejob_header'),
validate = true,
arguments = {
    {name = 'id', help = TranslateIt('command_setcrimejob_cmd_1'), type = 'player'},
    {name = 'jobid', help = TranslateIt('command_setcrimejob_cmd_2'), type = 'string'}, 
    {name = 'rank', help = TranslateIt('command_setcrimejob_cmd_3'), type = 'string'}
}
}
if suggestion then
    if not suggestion.arguments then
        suggestion.arguments = {}
    end
    if not suggestion.help then
        suggestion.help = ''
    end

    TriggerEvent('chat:addSuggestion', ('/%s'):format(Config.SetJobCommand), suggestion.help, suggestion.arguments)
end

local suggestion2 = {
    help = TranslateIt('command_addcrimecar_header'),
    validate = true,
    arguments = {
        {name = 'model', help = TranslateIt('command_addcrimecar_cmd_1'), type = 'string'},
        {name = 'jobid', help = TranslateIt('command_addcrimecar_cmd_2'), type = 'string'}, 
    }
}
if suggestion2 then
    if not suggestion2.arguments then
        suggestion2.arguments = {}
    end
    if not suggestion2.help then
        suggestion2.help = ''
    end

    TriggerEvent('chat:addSuggestion', ('/%s'):format(Config.AddCrimeVehicle), suggestion2.help, suggestion2.arguments)
end

local suggestion3 = {
    help = TranslateIt('command_firemember_header'),
    validate = true,
    arguments = {
        {name = 'id', help = TranslateIt('command_setcrimejob_cmd_1'), type = 'string'}, 
    }
}
if suggestion3 then
    if not suggestion3.arguments then
        suggestion3.arguments = {}
    end
    if not suggestion3.help then
        suggestion3.help = ''
    end

    TriggerEvent('chat:addSuggestion', ('/%s'):format(Config.FireCommand), suggestion3.help, suggestion3.arguments)
end

RegisterCommand(Config.AdminPanelCommand, function()
    local scriptName = GetCurrentResourceName()
    if scriptName ~= "op-crime" then return print('[OTHERPLANET.DEV] Change script name to op-crime!!') end
    
    while (Fr.GetPlayerData() == nil or Fr.GetPlayerData()[Fr.identificatorTable] == nil) do
        Wait(100)
    end

    local playerData = Fr.GetPlayerData()
    local identifier = trim(playerData[Fr.identificatorTable])
    local isAllowed = false

    if type(adminData.identifiers) ~= "table" then
        print('[error] - adminData.identifiers type is not table!! (adminMenu.lua:22)', type(adminData.identifiers))
    else
        for k, v in pairs(adminData.identifiers) do 
            if Config.AdminPanelPlayers[v] then
                isAllowed = true
            end
        end
    end

    if not isAllowed then
        if not Config.AdminPanelPlayers[identifier] then return print('No Permissions.') end
    end    

    local isGarageDisabled = Config.GarageDisableMarker() or Config.Misc.disableGarage

    local adminMenuData = {
        garageDisabled = isGarageDisabled,
        medicDisabled = Config.Medic.Disable,
        admin = adminData,
        playersList = {},
        orgsList = {},
        interiorsList = {},
        vehicleStore = {},
        battlepass = {
           premiumRewards = {}, 
           freeRewards = {},
           pricePremium = 0,
           timer = "2025-04-28T13:46"
        },
        blackMedics = {},
        upgrades = {},
        garages = {},
        actions = {},
        battlePassDisabled = Config.Tablet.DisableSeasonPass,
        racketeering = {},
        disableTurfs = Config.DisableTurfZones,
    }

    CurrentFrame = "setAdminMenuVisible"
    SetNuiFocus(true, true)
    SendReactMessage('setAdminData', adminMenuData)
    SendReactMessage('setAdminMenuVisible', true)
end)