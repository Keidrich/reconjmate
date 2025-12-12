local deskTargetCoords = vec3(440.7, -988.0, 30.0)

local function openPDFrontDesk()
    lib.registerContext({
        id = 'pd_frontdeskalerts',
        title = 'PD Front Desk',
        options = {
            {
                title = 'Request PD Interview',
                description = 'Request an interview with the police department.',
                icon = 'fa-solid fa-clipboard-question',
                event = 'crp-pdfrontdesk:client:sendDispatch',
                args = {
                    requestType = 'PD Interview',
                    message = 'Someone is requesting an interview with the police department.'
                },
            },
            {
                title = 'Request PD Supervisor',
                description = 'Request a PD supervisor.',
                icon = 'fa-solid fa-star',
                event = 'crp-pdfrontdesk:client:sendDispatch',
                args = {
                    requestType = 'PD Supervisor',
                    message = 'Someone is requesting a PD supervisor.'
                },
            },
            {
                title = 'Request Weapons License',
                description = 'Request a weapons license.',
                icon = 'fa-solid fa-gun',
                event = 'crp-pdfrontdesk:client:sendDispatch',
                args = {
                    requestType = 'Weapons License',
                    message = 'Someone is requesting a weapons license.'
                },
            },
        }
    })

    lib.showContext('pd_frontdeskalerts')
end

AddEventHandler('crp-pdfrontdesk:client:sendDispatch', function(data)
    if not data then return end

    local playerName = QBX.PlayerData.charinfo.firstname .. ' ' .. QBX.PlayerData.charinfo.lastname

    local dispatchData = {
        title = data.requestType,
        code = '10-99',
        description = data.message,
        location = 'MRPD',
        sound = 'dispatch',
        x = deskTargetCoords.x,
        y = deskTargetCoords.y,
        z = deskTargetCoords.z,
        type = 'Call',
        person = {
            name = playerName,
            phone = LocalPlayer.state.phoneNumber or 'N/A'
        },
        blip = {
            radius = 10.0,
            sprite = 461,
            color = 3,
            scale = 1.0,
            length = 5
        },
        jobs = {
            police = true,
        }
    }

    local success = lib.callback.await('crp-pdfrontdesk:server:sendDispatch', false, dispatchData)

    if success then
        lib.notify({
            title = 'PD Call Sent',
            description = 'Your request has been sent to the police department.',
            type = 'success'
        })
    else
        lib.notify({
            title = 'PD Call Failed',
            description = 'You recently requested this call. Wait a while.',
            type = 'error'
        })
    end
end)

exports.ox_target:addBoxZone({
    name = 'pd_frontdeskalerts',
    coords = deskTargetCoords,
    size = vec3(0.75, 0.75, 2.25),
    rotation = 0.0,
    debug = false,
    options = {
        {
            icon = 'fa-solid fa-bell',
            label = 'Open PD Front Desk',
            distance = 2.5,
            onSelect = function()
                openPDFrontDesk()
            end,
        }
    }
})

