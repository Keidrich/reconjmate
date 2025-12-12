RegisterNetEvent("crp-moneywash:client:throwMoney", function()
    local playerPed = PlayerPedId()
    local isFemale = GetEntityModel(playerPed) == `mp_f_freemode_01` and "_female" or ""

    local playerCoords = GetEntityCoords(playerPed)
    local pos = GetPedBoneCoords(playerPed, 28422, 0.0, 0.0, 0.0)
    local cash = CreateObject(`prop_anim_cash_note_b`, pos, true, false, false)
    AttachEntityToEntity(cash, playerPed, GetPedBoneIndex(playerPed, 28422), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, false, false, false, false, 2, true)

    RequestAnimDict("mini@strip_club@leaning@toss")
    while not HasAnimDictLoaded("mini@strip_club@leaning@toss") do
        Wait(100)
    end

    TaskPlayAnim(playerPed, "mini@strip_club@leaning@toss", "toss" .. isFemale, 8.0, 8.0, 1000, 2, 0, false, false, false, false, false)
    RequestAnimDict("mini@strip_club@leaning@base")
    
    Wait(1000)

    DeleteEntity(cash)

    while not HasAnimDictLoaded("mini@strip_club@leaning@base") do
        Wait(100)
    end

    TaskPlayAnim(playerPed, "mini@strip_club@leaning@base", "base", 8.0, 8.0, -1, 2, 0, false, false, false, false, false)

    RemoveAnimDict("mini@strip_club@leaning@toss")
end)