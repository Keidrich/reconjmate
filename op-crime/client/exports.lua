function playerGaragePermission(cb)
    SH.CheckPermission("garage_access", function(canOpen)
        cb(canOpen)
    end)
end
exports('playerGaragePermission', playerGaragePermission)

function getPlayerOrganisation()
    if playerOrganisationData.dataSet and playerOrganisationData.isInOrg then 
        local coords = playerOrganisationData.job and playerOrganisationData.job.dataCoords and playerOrganisationData.job.dataCoords.entranceCoords
        return {
            id = playerOrganisationData.job.id,
            label = playerOrganisationData.job.label,
            entranceCoords = coords or vec4(0.0, 0.0, 0.0, 0.0)
        }
    else 
        return false 
    end
end
exports('getPlayerOrganisation', getPlayerOrganisation)

function openHandcuffsMenu()
    TriggerEvent('op-crime:openHandcuffsMenu')
end
exports(openHandcuffsMenu, openHandcuffsMenu)

function useRemover()
    TriggerEvent('op-crime:useRemover')
end
exports(useRemover, useRemover)

function useSpray()
    TriggerEvent('op-crime:useSpray')
end
exports(useSpray, useSpray)