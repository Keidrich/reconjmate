local Config = require 'config.weedseed'

local weedSeedPed = nil
local pedModel = `s_m_y_dealer_01`

local function openInputDialog(label, item, price)
    local input = lib.inputDialog('Purchase ' .. label, {
        { 
            type = 'number', 
            label = 'Quantity', 
            description = 'Enter the amount you wish to purchase',
            required = true, 
            min = 1,
            step = 1,
            icon = 'hashtag'
        }
    })

    if not input then return end

    local qty = math.floor(tonumber(input[1]))
    if not qty or qty < 1 then return end

    local success = lib.callback.await('crp-drugs:server:purchaseItem', false, item, price * qty, qty)
    if success then
        lib.notify({
            description = 'You have purchased ' .. qty .. ' x ' .. label .. ' for $' .. (price * qty),
            type = 'success'
        })
    end
end

local function openWeedSeedMenu()
    local weedRep = exports['crp-reputationV2']:GetReputationLevel('crim', 'weed')
    
    local menuOptions = {}

    for k, v in pairs(Config.weedSeeds) do
        if weedRep >= v.level then
            table.insert(menuOptions, {
                title = v.label,
                description = 'Purchase ' .. v.label .. ' for $' .. v.price,
                icon = "https://cfx-nui-ox_inventory/web/images/weed_seed.png",
                onSelect = function()
                    openInputDialog(v.label, v.item, v.price)
                end,
            })
        else
            table.insert(menuOptions, {
                title = '???',
                description = 'Unlocks at Weed level ' .. v.level,
                disabled = true,
            })
        end
    end

    lib.registerContext({
        id = 'weedseed_menu',
        title = 'Weed Seed Vendor',
        options = menuOptions,
    })

    lib.showContext('weedseed_menu')
end

AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    Wait(2000)

    local coords = Config.pedCoords
    lib.requestModel(pedModel)
    weedSeedPed = CreatePed(4, pedModel, coords.x, coords.y, coords.z, coords.w, false, true)
    FreezeEntityPosition(weedSeedPed, true)
    SetEntityInvincible(weedSeedPed, true)
    SetBlockingOfNonTemporaryEvents(weedSeedPed, true)
    SetModelAsNoLongerNeeded(pedModel)

    exports.ox_target:addLocalEntity(weedSeedPed, {
        {
            name = 'weedseed_menu',
            icon = 'fas fa-seedling',
            label = 'Purchase Weed Seeds',
            onSelect = function()
                openWeedSeedMenu()
            end,
        },
    })
end)

AddEventHandler('onResourceStart', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    if weedSeedPed and DoesEntityExist(weedSeedPed) then
        DeleteEntity(weedSeedPed)
    end

    local coords = Config.pedCoords
    lib.requestModel(pedModel)
    weedSeedPed = CreatePed(4, pedModel, coords.x, coords.y, coords.z, coords.w, false, true)
    FreezeEntityPosition(weedSeedPed, true)
    SetEntityInvincible(weedSeedPed, true)
    SetBlockingOfNonTemporaryEvents(weedSeedPed, true)
    SetModelAsNoLongerNeeded(pedModel)

    exports.ox_target:addLocalEntity(weedSeedPed, {
        {
            name = 'weedseed_menu',
            icon = 'fas fa-seedling',
            label = 'Purchase Weed Seeds',
            onSelect = function()
                openWeedSeedMenu()
            end,
        },
    })
end)

AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    if weedSeedPed and DoesEntityExist(weedSeedPed) then
        DeleteEntity(weedSeedPed)
    end
end)