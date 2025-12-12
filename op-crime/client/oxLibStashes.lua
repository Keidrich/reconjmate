function openOXStash()
    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then
            Fr.TriggerServerCallback('op-crime:getStashData', function(data)
                local userOrgStash = data.userOrgStash
                if userOrgStash then
                    local options = {
                        {
                            title = TranslateIt('withdrawItem'),
                            description = TranslateIt('withdrawItem_desc'),
                            onSelect = function()
                                openMenuWithStashItems()
                            end
                        },
                        {
                            title = TranslateIt('depositItem'),
                            description = TranslateIt('depositItem_desc'),
                            onSelect = function()
                                openMenuWithPlayerItems()
                            end
                        },
                    }

                    local usedCapacity = 0

                    if type(userOrgStash) ~= "table" then
                        print('[error] - userOrgStash type is not table!! (oxLibStashes.lua:28) ', type(userOrgStash))
                    else
                        for k, v in pairs(userOrgStash) do
                            usedCapacity = usedCapacity + (v.weight * v.quantity)
                        end
                    end
                    
                    usedCapacity = usedCapacity / 1000

                    lib.registerContext({
                        id = 'orgStash',
                        title = TranslateIt('orgStashHeader', usedCapacity, data.stashCapacity, data.label),
                        options = options
                    })
                
                    lib.showContext('orgStash')
                end
            end)
        end
    end
end

function openMenuWithPlayerItems()
    Fr.TriggerServerCallback('op-crime:getPlayerInventory', function(inventory)
        if inventory then
            local menu = {}

            if type(inventory) ~= "table" then
                print('[error] - inventory type is not table!! (oxLibStashes.lua:55) ', type(inventory))
            else
                for _, item in pairs(inventory) do
                    if item.count and item.count > 0 or item.amount > 0 then
                        table.insert(menu, {
                            title = ("%sx %s"):format(item.count or item.amount , item.label),
                            onSelect = function()
                                openConfirmationDialogDeposit(item.name, item.count or item.amount , item.label, item.weight)
                            end
                        })
                    end
                end
            end

            lib.registerContext({
                id = 'playerInv',
                title = TranslateIt('playerInventory'),
                options = menu
            })
        
            lib.showContext('playerInv')
        end
    end)
end

function openConfirmationDialogDeposit(name, count, label, weight)
    local input = lib.inputDialog(TranslateIt('provideAmount'), {
        {type = 'number', label = TranslateIt('amount'), description = TranslateIt('provideAmountOfDepositDesc'), required = true, min = 1, max = count}
    })

    if input then
        local amountOFdeposit = string.upper(input[1])

        local result = lib.alertDialog({
            header = TranslateIt('depositDialog_header'),
            content = TranslateIt('depositDialogContent', amountOFdeposit, label),
            centered = true,
            cancel = true
        })

        if result == 'confirm' then
            Fr.TriggerServerCallback('op-crime:getStashData', function(data)
                local userOrgStash = data.userOrgStash
                local usedCapacity = 0

                if type(userOrgStash) ~= "table" then
                    print('[error] - userOrgStash type is not table!! (oxLibStashes.lua:101) ', type(userOrgStash))
                else
                    for k, v in pairs(userOrgStash) do
                        usedCapacity = usedCapacity + (v.weight * v.quantity)
                    end
                end

                weight = weight / count
                usedCapacity = usedCapacity + (weight * tonumber(amountOFdeposit))

                local transformedOrgCapacity = data.stashCapacity * 1000

                if usedCapacity > transformedOrgCapacity then
                    sendNotify(TranslateIt('noSpaceNotify'), "error", 5)
                else
                    TriggerServerEvent('op-crime:depositItem', name, amountOFdeposit)
                end            
            end)
        end
    end
end

function openMenuWithStashItems()
    local menu = {}
    local usedCapacity = 0
    Fr.TriggerServerCallback('op-crime:getStashData', function(data)
        local stashData = data.userOrgStash
        if type(stashData) ~= "table" then
            print('[error] - type is not table!! (oxLibStashes.lua:128) ', type(stashData))
        else
            for _, item in pairs(stashData) do
                if item.quantity > 0 then
                    usedCapacity = usedCapacity + (item.weight * item.quantity)
                    table.insert(menu, {
                        title = ("%sx %s"):format(item.quantity, item.label),
                        onSelect = function()
                            openConfirmationDialogWithdraw(item.itemName, item.quantity, item.label)
                        end
                    })
                end
            end
        end

        usedCapacity = usedCapacity / 1000

        lib.registerContext({
            id = 'orgStashItems',
            title = TranslateIt('withdrawItems_header', usedCapacity, data.stashCapacity),
            options = menu
        })

        lib.showContext('orgStashItems')
    end)
end

function openConfirmationDialogWithdraw(name, count, label)
    local input = lib.inputDialog(TranslateIt('provideAmount'), {
        {type = 'number', label = TranslateIt('amount'), description = TranslateIt('amountOfWithdrawDesc'), required = true, min = 1, max = count}
    })

    if input then
        local amountOFwithdraw = string.upper(input[1])

        local result = lib.alertDialog({
            header = TranslateIt('withdrawDialog_header'),
            content = TranslateIt('withdrawDialogContent', amountOFwithdraw, label),
            centered = true,
            cancel = true
        })

        if result == 'confirm' then
            TriggerServerEvent('op-crime:withdrawItem', name, amountOFwithdraw)
        end
    end
end