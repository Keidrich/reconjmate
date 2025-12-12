while Framework == nil do Wait(5) end
while not isUiLanguageLoaded do Wait(0) end


if Config.Tablet.tabletASItem == false then
    RegisterCommand(Config.Tablet.commandName, function()
        OpenTablet()
    end)
end

local isInTablet = false

RegisterNetEvent('op-crime:darkChatMessaged', function(messageData)
    if isInTablet then
        SendReactMessage('updateMessages', messageData)
    end

    if not Config.Misc.disableDarkChatNotificationAboveMap then
        AddTextEntry("opcrimeDarkChatMessage", messageData.content)
        BeginTextCommandThefeedPost("opcrimeDarkChatMessage")
        EndTextCommandThefeedPostMessagetext("CHAR_DEFAULT", "CHAR_DEFAULT", false, 1, TranslateIt('darkchat_notification_header'), TranslateIt('darkchat_notification_desc'))
    end
end)

function OpenTablet(updateChat, updateOrg)
    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then

            SH.stopAnim("player")
            SH.playAnim("amb@code_human_in_bus_passenger_idles@female@tablet@idle_a", "idle_a", "player", {
                Prop = "prop_cs_tablet",
                PropBone = 28422,
                PropPlacement = {
                    -0.05,
                    0.0,
                    0.0,
                    0.0,
                    -90.0,
                    0.0
                }
            }, true)

            isInTablet = true
            local playerData = Fr.GetPlayerData()
            local identifier = trim(playerData[Fr.identificatorTable])
            if playerOrganisationData.isInOrg then
                Fr.TriggerServerCallback('op-crime:getTabletBaseData', function(data)
                    local racketeeringFinal = {}
                    for k, v in pairs(racketeering) do
                        table.insert(racketeeringFinal, {
                            label = v.label,
                            coords = v.coords
                        })
                    end

                    local ped = PlayerPedId()
                    local pedCoords = GetEntityCoords(ped)
                    local playerCoords = {x = pedCoords.x, y = pedCoords.y}
                    local tabletData = {
                        disableFrames = Config.Tablet.DisableFrames,
                        playerCoords = playerCoords,
                        playerData = {
                            name = playerOrganisationData.name,
                            rank = playerOrganisationData.rank,
                            identificator = playerOrganisationData.identificator,
                        },
                        orgColor = playerOrganisationData.job.color,
                        darkChatMessages = {},
                        battlePass = {
                            freeRewards = {},
                            premiumRewards = {},
                            ownPremium = false,
                            pricePremium = 0,
                            timer = "",
                            BattlePassProgress = {},
                            freeBattlePassProgress = {},
                        },
                        PlayerOrgCoords = data.PlayerOrgCoords,
                        orgMembers = {},
                        thisOrg = {
                            name = data.label,
                            lvl = data.lvl,
                            totalExp = data.exp,
                            newLvlExp = data.lvl * 500,
                            lastLvlExp = (data.lvl * 500) - 500,
                            capturedZones = 0,
                            doneMissions = 0,
                            totalLoyalityInZones = 0
                        },
                        racketeering = racketeeringFinal,
                        zones = data.zonesList,
                        garages = Garages,
                        blackmedicLocations = BlackMedic,
                        crimeOrgs = {},
                        missions = {},
                        moneyLaundryCoords = Config.MoneyLaundry.laundryMisc.location,
                        battlePassDisabled = Config.Tablet.DisableSeasonPass,
                        darkChatDisabled = Config.Misc.disableDarkChat,
                        rankingDisabled = Config.Misc.disableRanking,
                        TurfZones = {},
                        disableZones = Config.ZonesMisc.Disabled,
                        disableTurfs = Config.DisableTurfZones,
                        disableRivarly = Config.Rivalry.Disable,
                        rivarlyStartCost = Config.Rivalry.RivalryStartPrice,
                        currentTurfName = turf[tostring(currentTurf)] and turf[tostring(currentTurf)].label or TranslateIt('notinzone_tablet')
                    }

                    SendReactMessage('setTabletData', tabletData)
                    SendReactMessage('setTabletVisible', true)
                    CurrentFrame = "setTabletVisible"
                    SetNuiFocus(true, true)
                end)
            end
        end
    end
end