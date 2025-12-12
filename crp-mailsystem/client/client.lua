local function MiniGame()
    local success = exports['lc-minigames']:StartMinigame('ArrowClicker')

    return success
end

-- Police Alert
local function PoliceAlert()
    if math.random(1, 100) < 35 then
        local player = cache.ped
        local pCoords = GetEntityCoords(player)
        local area = GetLabelText(GetNameOfZone(pCoords.x, pCoords.y, pCoords.z))

        local dispatchData = {
            title = "Suspicious Activity",
            code = "10-37",
            description = "A person was spotted performing unusual behavior.",
            location = area,
            sound = "dispatch",
            x = pCoords.x,
            y = pCoords.y,
            z = pCoords.z,
            type = "Alert", -- or "Call"
            blip = {
                radius = 25.0,
                sprite = 161,
                color = 1,
                scale = 1.2,
                length = 1 -- in minutes
            },
            jobs = {
                police = true,
            }
        }

        TriggerServerEvent('kartik-mdt:server:sendDispatchNotification', dispatchData)
    end
end

-- Mailbox Loot Progress
local function ProgressBar(ent, id)
    if lib.progressBar({
        duration = Config.ProgressBarTime * 1000,
        label = 'Prying open the mailbox',
        useWhileDead = false,
        canCancel = true,
        disable = {
            car = true,
            move = true,
            combat = true,
        },
        anim = {
            dict = 'anim@gangops@facility@servers@',
            clip = 'hotwire',
            flag = 17,
        },
    }) then
        TriggerServerEvent('crp-mailsystem:server:SetEntity', id, true)
    else
        TriggerServerEvent('crp-mailsystem:server:UnreserveEntity', id)
    end
end

local function openSellMailDialog()
    local itemCount = exports.ox_inventory:Search('count', 'junkmail') or 0
    if itemCount > 0 then
        local input = lib.inputDialog('Sell Junk Mail', {
            {
                type = 'number',
                label = 'Quantity',
                description = ('You have %s junk mail.'):format(itemCount),
                required = true,
                min = 1,
                max = itemCount,
                step = 1,
                icon = 'hashtag',
            }
        })

        if not input then return end

        local qty = math.floor(tonumber(input[1]))
        if qty > 0 and qty <= itemCount then
            local success = lib.callback.await('crp-mailsystem:server:sellJunkMail', false, qty)

            if success then
                lib.notify({
                    description = ('You sold %s junk mail.'):format(qty),
                    type = 'success'
                })
            end
        else
            lib.notify({
                description = 'Invalid quantity entered.',
                type = 'error'
            })
        end
    else
        lib.notify({
            description = 'You have no junk mail to sell.',
            type = 'error'
        })
    end
end

-- Mailbox Interaction
CreateThread(function()
    exports.ox_target:addModel(Config.MailBoxes, {
        {
            label = 'Open MailBox',
            icon = 'fas fa-dumpster',
            canInteract = function(entity, distance, coords, name, bone)
                local player = cache.ped
                if IsPedInAnyVehicle(player, false) then
                    return false
                end
                return true
            end,
            onSelect = function(data)
                local entity = data.entity
                local coords = GetEntityCoords(entity)
                local id = string.format("%.2f_%.2f_%.2f", coords.x, coords.y, coords.z)

                -- local copsOnDuty = lib.callback.await('crp-police:server:GetCops', false)
                -- if copsOnDuty < Config.RequiredCops then
                --     lib.notify({
                --         description = 'Not enough police are on duty.',
                --         type = 'error'
                --     })
                --     return
                -- end

                local reserved = lib.callback.await('crp-mailsystem:server:tryReserveEntity', false, id)
                if not reserved then
                    lib.notify({
                        description = 'This mailbox has already been hit',
                        type = 'error'
                    })
                else
                    PoliceAlert()
      
                    local success = MiniGame()
                    if success then
                        ProgressBar(entity, id)
                    else
                        TriggerServerEvent('crp-mailsystem:server:UnreserveEntity', id)
                        lib.notify({
                            description = 'You failed to open the mailbox',
                            type = 'error'
                        })
                    end
                end
            end,
        }
    }, 1.5)

    lib.requestModel(Config.JunkMailPed.model)
    local coords = Config.JunkMailPed.coords
    local ped = CreatePed(4, Config.JunkMailPed.model, coords.x, coords.y, coords.z, coords.w, false, true)
    FreezeEntityPosition(ped, true)
    SetEntityInvincible(ped, true)
    SetBlockingOfNonTemporaryEvents(ped, true)
    TaskStartScenarioInPlace(ped, 'WORLD_HUMAN_STAND_IMPATIENT', 0, true)
    SetModelAsNoLongerNeeded(Config.JunkMailPed.model)

    exports.ox_target:addLocalEntity(ped, {
        label = 'Sell Junk Mail',
        icon = 'fas fa-envelope-open-text',
        distance = 2.0,
        onSelect = function(data)
            openSellMailDialog()
        end,
    })
end)


-- PACKAGE OPENING
RegisterNetEvent('crp-mailsystem:Client:OpenStolenPackage', function()
    local player = cache.ped

    local itemCount = exports.ox_inventory:Search('count', Config.unboxitem)
    if itemCount > 0 then
        local box = CreateObject(`prop_cs_box_clothes`, GetOffsetFromEntityInWorldCoords(player, 0.2, 0.6, 0.0), false, false, false)
        Wait(0)
        SetEntityRotation(box, GetEntityRotation(player, 2), 2, true)
        PlaceObjectOnGroundProperly(box)
        Wait(0)

        TriggerServerEvent("InteractSound_SV:PlayOnSource", "Stash", 0.25)
        if lib.progressBar({
            duration = Config.ProgressBarInteger,
            label = 'Opening Box',
            useWhileDead = false,
            canCancel = true,
            disable = {
                car = true,
                move = true,
                combat = true,
            },
            anim = {
                dict = 'anim@amb@clubhouse@tutorial@bkr_tut_ig3@',
                clip = 'machinic_loop_mechandplayer',
                flag = 1,
            },
        }) then
            TriggerServerEvent('crp-mailsystem:Server:stolenpackagereward')
            DeleteObject(box)
        else
            DeleteObject(box)
        end
    else
        lib.notify({
            description = 'You are missing something to cut open the package.',
            type = 'error'
        })
    end
end)