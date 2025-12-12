RegisterNetEvent("blackmarket:openWasherUI", function()
    local count = exports.ox_inventory:Search('count', 'black_money')
    local blackMoney = tonumber(count) or 0

    if blackMoney <= 0 then
        lib.notify({
            title = "No Dirty Cash",
            description = "You have no black money to wash.",
            type = "error"
        })
        return
    end

    local maxAmount = math.min(blackMoney, Config.MoneyWash.maxPerStorm)
    local input = lib.inputDialog("💸 Start Washing", {
        {
            type = "number",
            label = "Amount to Wash",
            description = ("You currently have $%s dirty money."):format(blackMoney),
            default = maxAmount,
            min = 1,
            max = maxAmount,
            required = true
        },
    })

    if not input then return end

    local amount = tonumber(input[1])
    if amount and amount > 0 then
        TriggerServerEvent("blackmarket:washMoney", amount)
    end
end)
