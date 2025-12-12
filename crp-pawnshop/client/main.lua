CreateThread(function()
    for _, v in pairs(Config.Locations) do
        local blip = AddBlipForCoord(v.coords)
        SetBlipSprite(blip, 431)
        SetBlipDisplay(blip, 4)
        SetBlipScale(blip, 0.7)
        SetBlipAsShortRange(blip, true)
        SetBlipColour(blip, v.blipColor)
        BeginTextCommandSetBlipName("STRING")
        AddTextComponentSubstringPlayerName(v.blipName)
        EndTextCommandSetBlipName(blip)
    end

    for _, v in pairs(Config.PawnBuyers) do
        local model = GetHashKey(v.model)
        RequestModel(model)
        while not HasModelLoaded(model) do
            Wait(1)
        end
        local ped = CreatePed(4, model, v.coords.x, v.coords.y, v.coords.z, v.coords.w, false, true)
        FreezeEntityPosition(ped, true)
        SetEntityInvincible(ped, true)
        SetBlockingOfNonTemporaryEvents(ped, true)
        TaskStartScenarioInPlace(ped, "WORLD_HUMAN_CLIPBOARD", 0, true)
        SetModelAsNoLongerNeeded(model)

        exports.ox_target:addLocalEntity(ped, {
            label = "Open Pawn Shop",
            name = "pawnshop",
            icon = "fa-solid fa-shop",
            distance = 2.0,
            event = "crp-pawnshop:client:openPawnShop",
        })
    end
end)

AddEventHandler("crp-pawnshop:client:openPawnShop", function()
    lib.registerContext({
        id = 'pawn_menu',
        title = 'Pawn Shop',
        options = {
            {
                title = 'Materials',
                description = 'Sell various materials',
                event = 'crp-pawnshop:client:materialMenu',
                icon = 'clipboard',
            },
            {
                title = 'Jewelery',
                description = 'Sell various jewelery',
                event = 'crp-pawnshop:client:jeweleryMenu',
                icon = 'gem',
            },
            {
                title = 'Electronics',
                description = 'Sell various electronics',
                event = 'crp-pawnshop:client:electronicsMenu',
                icon = 'laptop',
            },
        }
    })

    lib.showContext('pawn_menu')
end)

AddEventHandler("crp-pawnshop:client:materialMenu", function()
    local materialMenu = {}

    for _, v in pairs(Config.PawnItems["materials"]) do
        table.insert(materialMenu, {
            title = 'Sell ' .. v.label,
            description = '$' .. v.price .. " each",
            icon = "https://cfx-nui-ox_inventory/web/images/" .. v.item .. ".png",
            disabled = exports.ox_inventory:Search('count', v.item) == 0,
            event = 'crp-pawnshop:client:sellPrompt',
            args = {
                item = v.item,
                label = v.label,
                price = v.price,
            }
        })
    end    

    lib.registerContext({
        id = 'pawn_materials',
        title = 'Sell Materials',
        menu = 'pawn_menu',
        options = materialMenu,
    })

    lib.showContext('pawn_materials')
end)

AddEventHandler("crp-pawnshop:client:jeweleryMenu", function()
    local jewelleryMenu = {}

    for _, v in pairs(Config.PawnItems["jewellery"]) do
        table.insert(jewelleryMenu, {
            title = 'Sell ' .. v.label,
            description = '$' .. v.price .. " each",
            icon = "https://cfx-nui-ox_inventory/web/images/" .. v.item .. ".png",
            disabled = exports.ox_inventory:Search('count', v.item) == 0,
            event = 'crp-pawnshop:client:sellPrompt',
            args = {
                item = v.item,
                label = v.label,
                price = v.price,
            }
        })
    end    

    lib.registerContext({
        id = 'pawn_jewellery',
        title = 'Sell Jewellery',
        menu = 'pawn_menu',
        options = jewelleryMenu,
    })

    lib.showContext('pawn_jewellery')
end)

AddEventHandler("crp-pawnshop:client:electronicsMenu", function()
    local electronicsMenu = {}

    for _, v in pairs(Config.PawnItems["electronics"]) do
        table.insert(electronicsMenu, {
            title = 'Sell ' .. v.label,
            description = '$' .. v.price .. " each",
            icon = "https://cfx-nui-ox_inventory/web/images/" .. v.item .. ".png",
            disabled = exports.ox_inventory:Search('count', v.item) == 0,
            event = 'crp-pawnshop:client:sellPrompt',
            args = {
                item = v.item,
                label = v.label,
                price = v.price,
            }
        })
    end
    
    lib.registerContext({
        id = 'pawn_electronics',
        title = 'Sell Electronics',
        menu = 'pawn_menu',
        options = electronicsMenu,
    })

    lib.showContext('pawn_electronics')
end)

AddEventHandler('crp-pawnshop:client:sellPrompt', function(data)
    local item = data.item
    local label = data.label
    local price = data.price

    local have = exports.ox_inventory:Search('count', item) or 0
    if have <= 0 then
        lib.notify({ title = 'Pawn Shop', description = ('You have no %s.'):format(label), type = 'error' })
        return
    end

    local input = lib.inputDialog(('Sell %s'):format(label), {
        {
            type = 'number',
            label = 'Quantity',
            description = ('You have %d'):format(have),
            required = true,
            min = 1,
            max = have,
            step = 1,
            icon = 'hashtag'
        }
    })

    if not input then return end

    local qty = math.floor(tonumber(input[1]) or 0)
    if qty < 1 or qty > have then
        lib.notify({ title = 'Pawn Shop', description = 'Invalid amount.', type = 'error' })
        return
    end

    TriggerServerEvent('crp-pawnshop:server:sellItem', {
        item = item,
        label = label,
        quantity = qty,
        price = price,
    })
end)
