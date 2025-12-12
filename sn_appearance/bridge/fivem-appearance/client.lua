local function exportHandler(exportName, func)
    AddEventHandler(('__cfx_export_fivem-appearance_%s'):format(exportName), function(setCB)
        setCB(func)
    end)
end

exportHandler('setPedAppearance', function(ped, appearance)
    return setAppearance(appearance, ped)
end)