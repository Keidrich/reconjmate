------------------------------------------------------------------------------
-- OPEN STASH FUNCTION / this is called when user press 'e' or use target ----
------------------------------------------------------------------------------

function openStash(orgId)
    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then
            if orgId then
                if playerOrganisationData.jobId ~= orgId then
                return print('not yours organization.')
                end
            end

            SH.CheckPermission("storage_access", function(hasPermission)
                if hasPermission then
                    if Config.Inventory.inventoryScript == "ox_inventory" then
                        local stashName = "organisation_" .. playerOrganisationData.jobId 
                        exports.ox_inventory:openInventory('stash', stashName)
                    elseif Config.Inventory.inventoryScript == "qb-inventory" then
                        TriggerServerEvent('op-crime:openQBStash')
                    elseif Config.Inventory.inventoryScript == "quasar_inventory" then
                        TriggerServerEvent('op-crime:openQuasarStash')
                    elseif Config.Inventory.inventoryScript == "tgiann_inventory" then
                        TriggerServerEvent('op-crime:openTgiannStash')
                    elseif Config.Inventory.inventoryScript == "none" then
                        openOXStash()
                    elseif Config.Inventory.inventoryScript == "old-qb-inventory" then
                        local stashName = "organisation_" .. playerOrganisationData.jobId 
                        local capacity = playerOrganisationData.job.upgrades.stashCapacity * 1000
                        TriggerEvent("inventory:client:SetCurrentStash", stashName)
                        TriggerServerEvent("inventory:server:OpenInventory", "stash", stashName, { maxweight = (capacity), slots = 500 })
                    elseif Config.Inventory.inventoryScript == "codem-inventory" then
                        local stashName = "organisation_" .. playerOrganisationData.jobId 
                        local capacity = playerOrganisationData.job.upgrades.stashCapacity * 1000
                        TriggerServerEvent('codem-inventory:server:openstash', stashName, 150, capacity, playerOrganisationData.job.label)
                    elseif Config.Inventory.inventoryScript == "origen_inventory" then
                        local stashName = "organisation_" .. playerOrganisationData.jobId 
                        exports.origen_inventory:openInventory('stash', stashName, {
                            label = playerOrganisationData.job.label
                        })
                    end
                else 
                    sendNotify(TranslateIt('noPermission_stash'), "error", 5)
                end
            end)
        end
    end
end