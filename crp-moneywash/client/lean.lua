local isLeaning = false
local closestPos = false

CreateThread(function ()
    while true do
        local playerPed = PlayerPedId()
        local playerCoords = GetEntityCoords(playerPed)
        local isOpen, text = lib.isTextUIOpen()

        for _, v in pairs(Config.Lean) do
            if #(playerCoords - v.coords) < 1.5 then
                closestPos = v
                if not isLeaning and (not isOpen or text == '[E] Lean') then
                    lib.showTextUI('[E] Lean')
                end
                break
            else
                closestPos = false
            end
        end

        if not closestPos and isOpen and text == '[E] Lean' then
            lib.hideTextUI()
        end

        Wait(1000)
    end
end)

CreateThread(function ()
    while true do
        local playerPed = PlayerPedId()

        if not closestPos then
            Wait(1000)
        else
            if IsControlJustPressed(0, 38) then
                if isLeaning then
                    isLeaning = false
                    lib.hideTextUI()
                    ClearPedTasks(playerPed)
                else
                    isLeaning = true
                    RequestAnimDict("mini@strip_club@leaning@base")
                    while not HasAnimDictLoaded("mini@strip_club@leaning@base") do
                        Wait(100)
                    end
                    TaskPlayAnimAdvanced(playerPed, "mini@strip_club@leaning@base", "base", closestPos.teleport + vec3(0, 0, 1), 0, 0, closestPos.heading, 1.0, 1.0, -1, 1, 0, false, false)
                    RemoveAnimDict("mini@strip_club@leaning@base")
                    local blackMoneyNotify = exports.ox_inventory:Search('count', 'black_money') > Config.WashAmount and "    \n   [G] - Wash $150 dirty money" or ""
                    lib.showTextUI("[E] Stop leaning    \n   [SPACE] Throw $50" .. blackMoneyNotify)
                end
            end

            if (isLeaning and IsControlJustPressed(0, 47)) then
                TriggerServerEvent('crp-moneywash:server:moneyWash')
            end

            if (isLeaning and IsControlJustPressed(0, 22)) then
                TriggerServerEvent('crp-moneywash:server:throwMoney')
            end
            Wait(0)
        end
    end
end)