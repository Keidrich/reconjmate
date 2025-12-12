local printerProps = {
    `prop_printer_01`,
    `prop_printer_02`,
    `v_res_printer`,
    `v_ret_gc_print`,
    `v_med_cor_photocopy`
}

RegisterNetEvent('crp-printers:client:UseDocument', function(itemData)
    local itemMetadata = GetItemMetadata(itemData)
    local documentUrl = itemMetadata.url ~= nil and itemMetadata.url or false

    SendNUIMessage({
        action = "open",
        url = documentUrl
    })
    SetNuiFocus(true, false)
end)

RegisterNetEvent('crp-printers:client:UsePrinter', function()
    SendNUIMessage({
        action = "start"
    })
    SetNuiFocus(true, true)
end)

RegisterNUICallback('SaveDocument', function(data)
    if data.url ~= nil then
        TriggerServerEvent('crp-printers:server:SaveDocument', data.url)
    end
end)

RegisterNUICallback('CloseDocument', function()
    SetNuiFocus(false, false)
end)

exports.ox_target:addModel(printerProps, {
    label = 'Use Printer',
    icon = 'fas fa-print',
    distance = 2.0,
    event = 'crp-printers:client:UsePrinter'
})