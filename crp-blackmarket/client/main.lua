local inMarket = false
local entryLocation = nil
local interiorZones = {}
local activeBounties = {}
local washers = {}

function AddWasherTarget(i, washer, state)
    local opts = {}

    if state.isReady then
        table.insert(opts, {
            icon = "fa-solid fa-droplet",
            label = "Use Money Washer",
            name = "use_money_washer_" .. i,
            onSelect = function()
                TriggerEvent("blackmarket:openWasherUI")
            end
        })
    elseif GetCloudTimeAsInt() > state.cooldownExpires then
        table.insert(opts, {
            icon = "fa-solid fa-hand-holding-usd",
            label = "Collect Clean Money",
            name = "collect_clean_money_" .. i,
            onSelect = function()
                TriggerServerEvent("blackmarket:collectWashedMoney")
            end
        })
    end

    if #opts > 0 then
        exports.ox_target:addBoxZone({
            name = ('blackmarket_washer_%s'):format(i),
            coords = washer.coords,
            size = vec3(1.5, 1.5, 1.5),
            rotation = 0,
            debug = false,
            options = opts
        })
    end
end


function OpenBlackMarketMenu()
    local options = {
        {
            title = "Black Market Store",
            description = "Buy items (limited stock)",
            icon = "shop",
            onSelect = function()
                TriggerEvent("blackmarket:openStoreMenu")
            end
        },
        -- {
        --     title = "Contracts",
        --     description = "Take on risky jobs for extra rewards.",
        --     icon = "list",
        --     onSelect = function()
        --         TriggerEvent("blackmarket:openBountiesMenu")
        --     end
        -- }
    }

    lib.registerContext({
        id = 'blackmarket_menu',
        title = '🖤 Black Market',
        options = options
    })

    lib.showContext('blackmarket_menu')
end

RegisterNetEvent("blackmarket:openStoreMenu", function()
    lib.callback('blackmarket:getAvailableItems', false, function(items)
        local options = {}

        for _, item in pairs(items) do
            table.insert(options, {
                title = item.label,
                description = ("%d Gold Bars | Stock: %d"):format(item.price, item.stock),
                icon = 'box',
                onSelect = function()
                    TriggerServerEvent("blackmarket:buyItem", item.item, item.price)
                end
            })
        end

        lib.registerContext({
            id = 'blackmarket_store',
            title = '🛒 Market Store',
            menu = 'blackmarket_menu',
            options = options
        })

        lib.showContext('blackmarket_store')
    end)
end)

CreateThread(function()
    while not QBX or not QBX.PlayerData or not QBX.PlayerData.citizenid do
        Wait(500)
    end

    Wait(2000)

    TriggerServerEvent('blackmarket:requestEntryLocation')
end)

RegisterNetEvent('blackmarket:openBountiesMenu', function()
    local options = {
        {
            title = "🕵️ Get a Contract",
            description = "You'll be assigned a random job.",
            icon = "briefcase",
            onSelect = function()
                TriggerServerEvent("blackmarket:acceptRandomBounty")
            end
        }
    }

    lib.registerContext({
        id = 'blackmarket_bounties',
        title = '📜 Contracts',
        menu = 'blackmarket_menu',
        options = options
    })

    lib.showContext('blackmarket_bounties')
end)

RegisterNetEvent('blackmarket:setEntryLocation', function(coords)
    if not coords then
        print('[BlackMarket] No coords received for entry location.')
        return
    end

    entryLocation = coords

    CreateThread(function()
        while not exports.ox_target do Wait(100) end
        exports.ox_target:addBoxZone({
            coords = coords,
            size = vec3(0.5, 0.5, 0.5),
            rotation = 0,
            debug = false,
            options = {
                {
                    name = 'enter_blackmarket',
                    icon = 'fa-solid fa-user-secret',
                    label = 'Use Gold Coin to Enter',
                    onSelect = function()
                        TriggerServerEvent("blackmarket:requestTeleport")
                    end,
                    canInteract = function()
                        local hasCoin = exports.ox_inventory:Search('count', 'goldbull') > 0
                        return hasCoin
                    end
                }
            }
        })
    end)
end)

RegisterNetEvent('blackmarket:setInteriorTargets', function(data)
    local exit = data.exit
    local laptop = data.laptop
    washers = data.washers or {}

    local exitZone = 'blackmarket_exit_zone'
    local laptopZone = 'blackmarket_laptop_zone'

    interiorZones = { exitZone, laptopZone }

    exports.ox_target:addBoxZone({
        name = exitZone,
        coords = exit,
        size = vec3(1.5, 1.5, 2),
        rotation = 0,
        debug = false,
        options = {
            {
                name = 'exit_blackmarket',
                icon = 'fa-solid fa-door-open',
                label = 'Exit Black Market',
                onSelect = function()
                    TriggerServerEvent("blackmarket:exitMarket")
                end
            }
        }
    })

    exports.ox_target:addBoxZone({
        name = laptopZone,
        coords = laptop,
        size = vec3(1.0, 1.0, 1.0),
        rotation = 0,
        debug = false,
        options = {
            {
                name = 'laptop_blackmarket',
                icon = 'fa-solid fa-laptop',
                label = 'Access Laptop',
                onSelect = function()
                    OpenBlackMarketMenu()
                end
            }
        }
    })

for i, washer in ipairs(washers) do
    lib.callback('blackmarket:getWasherState', false, function(state)
        AddWasherTarget(i, washer, state)
    end)
end

end)

RegisterNetEvent("blackmarket:updateWasherZones", function()
    if not washers or #washers == 0 then return end

    for i, washer in ipairs(washers) do
        exports.ox_target:removeZone(('blackmarket_washer_%s'):format(i))

        lib.callback('blackmarket:getWasherState', false, function(state)
            AddWasherTarget(i, washer, state)
        end)
    end
end)


RegisterNetEvent('blackmarket:teleportToMarket', function(coords)
    DoScreenFadeOut(1000)
    Wait(1000)
    SetEntityCoords(PlayerPedId(), coords.x, coords.y, coords.z)
    DoScreenFadeIn(1000)
    inMarket = true
    TriggerServerEvent('blackmarket:requestInteriorTargets')

    CreateThread(function()
        while inMarket do
            lib.callback('blackmarket:getWasherState', false, function(state)
                if GetCloudTimeAsInt() > state.cooldownExpires or state.isReady then
                    TriggerEvent("blackmarket:updateWasherZones")
                end
            end)
            Wait(10000)
        end
    end)
end)

RegisterNetEvent('blackmarket:teleportToSurface', function(coords)
    DoScreenFadeOut(1000)
    Wait(1000)
    SetEntityCoords(PlayerPedId(), coords.x, coords.y, coords.z)
    DoScreenFadeIn(1000)
    inMarket = false
    for _, zoneName in ipairs(interiorZones) do
        exports.ox_target:removeZone(zoneName)
    end
    interiorZones = {}
end)

RegisterNetEvent("blackmarket:setBountyBlip", function(coords)
    local blip = AddBlipForCoord(coords)
    SetBlipSprite(blip, 514)
    SetBlipColour(blip, 5)
    SetBlipScale(blip, 0.9)
    SetBlipAsShortRange(blip, true)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentString("Black Market Delivery")
    EndTextCommandSetBlipName(blip)

    CreateThread(function()
        while true do
            Wait(1000)
            local dist = #(GetEntityCoords(PlayerPedId()) - coords)
            if dist < 3.0 then
                TriggerServerEvent("blackmarket:completeBounty")
                RemoveBlip(blip)
                break
            end
        end
    end)
end)