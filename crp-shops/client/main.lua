local open = false
local firstopen = true

RegisterNUICallback('close', function ()
    TriggerScreenblurFadeOut(2000)
    open = false
    SetNuiFocus(false, false)
    SendNUIMessage({
        action = "closedata",
    })
end)

RegisterNUICallback('paycash', function(data)
    if Framework:GetMoney().cash >= data.price then
        if Config.reqLicense then
            local license = false
            for _, item in pairs(Config.requiredLicenseforItem) do
                if data.basket[item] then 
                    license = true
                    break
                end
            end
            if license then
                 if Config.Framework == 'qb' then
                    FrameworkObject.Functions.TriggerCallback('crp-shops:checkLicense', function(ok) 
                        if ok then
                            TriggerServerEvent('crp-shops:buyitem', data.basket, tonumber(data.price), "cash")
                        end
                    end)
                elseif Config.Framework == 'esx' then
                    FrameworkObject.TriggerServerCallback('crp-shops:checkLicense', function(ok)
                        if ok then
                            TriggerServerEvent('crp-shops:buyitem', data.basket, tonumber(data.price), "cash")
                        end
                    end)
                end
            else
                TriggerServerEvent('crp-shops:buyitem', data.basket, tonumber(data.price), "cash")
            end
        else
            TriggerServerEvent('crp-shops:buyitem', data.basket, tonumber(data.price), "cash")
        end
    else
        Framework:Notify(Config.Strings["no_money"], "error")
    end
end)

RegisterNUICallback('paybank', function(data)
    if Framework:GetMoney().bank >= data.price then
        if Config.reqLicense then
            local license = false
            for _, item in pairs(Config.requiredLicenseforItem) do
                if data.basket[item] then 
                    license = true
                    break
                end
            end
            if license then
                if Config.Framework == 'qb' then
                    FrameworkObject.Functions.TriggerCallback('crp-shops:checkLicense', function(ok) 
                        if ok then
                            TriggerServerEvent('crp-shops:buyitem', data.basket, tonumber(data.price), "bank")
                        end
                    end)
                elseif Config.Framework == 'esx' then
                    FrameworkObject.TriggerServerCallback('crp-shops:checkLicense', function(ok)
                        if ok then
                            TriggerServerEvent('crp-shops:buyitem', data.basket, tonumber(data.price), "bank")
                        end
                    end)                
                end
            else
                TriggerServerEvent('crp-shops:buyitem', data.basket, tonumber(data.price), "bank")
            end
        else
            TriggerServerEvent('crp-shops:buyitem', data.basket, tonumber(data.price), "bank")
        end
    else
        Framework:Notify(Config.Strings["no_money"], "error")
    end
end)

RegisterNetEvent('crp-shops-open', function(data)
    -- print(json.encode(Config.Shops[data]))

    local grade = nil

    if Config.Shops[data].job then
        if Config.Shops[data].job[Framework:GetJob()] then
            grade = Framework:GetJobGrade()
            -- print(grade)
        else
            Framework:Notify(Config.Strings["false_job"], "error")
            return
        end
    end

    local shopCopy = lib.table.deepclone(Config.Shops[data])

    local itemTypes = shopCopy.items
    for k, v in pairs(itemTypes) do
        for itemType, item in pairs(v) do
            if item.grade then
                if item.grade > grade then
                    shopCopy.items[k][itemType] = nil
                end
            end
        end
    end

    if firstopen then
        SendNUIMessage({
            action = "SetSettings",
            data = Config,
        })
        firstopen = false
    end
    TriggerScreenblurFadeIn(2000)
    open = true
    shopCopy.moneydata = {
        cash = Framework:GetMoney().cash,
        bank = Framework:GetMoney().bank,
    }
    SendNUIMessage({
        action = "open",
        data = shopCopy,
    })
    SetNuiFocus(true, true)
end)

RegisterNetEvent('crp-shops:closeshop', function()
    TriggerScreenblurFadeOut(2000)
    open = false
    SetNuiFocus(false, false)
    SendNUIMessage({
        action = "close",
    })
end)

CreateThread(function ()
    for k,v in pairs(Config.Shops) do
        for kk,vv in pairs(v.items) do
            if Config.Products[vv] then
                Config.Shops[k].items[kk] = Config.Products[vv]
            end
        end
    end

    --blip
    for k,v in pairs(Config.Shops) do
        if v.blip then
            for kk,vv in pairs(v.coords) do
                local blip = AddBlipForCoord(vv)
                SetBlipSprite(blip, v.blip.sprite)
                SetBlipDisplay(blip, 2)
                SetBlipScale(blip, v.blip.scale)
                SetBlipColour(blip, v.blip.colour)
                SetBlipAsShortRange(blip, true)
                BeginTextCommandSetBlipName("STRING")
                AddTextComponentString(v.blip.name)
                EndTextCommandSetBlipName(blip)
            end
        end
    end
end)