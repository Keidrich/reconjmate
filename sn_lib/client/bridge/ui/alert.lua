function acceptPrompt(title, description)
    if Config.alert == 'ox_lib' then
        return exports.ox_lib:alertDialog({
            header = title,
            content = description,
            centered = true,
            cancel = true
        }) == 'confirm'
    elseif Config.alert == 'mythic' then
        if promptPromise then return end
        exports['mythic-base']:FetchComponent('Confirm'):Show(title, {
            yes = 'sn_lib:client:confirmAcceptPrompt',
            no = 'sn_lib:client:declineAcceptPrompt',
        }, description)
        promptPromise = promise.new()
        return Citizen.Await(promptPromise)
    end
    return false
end
RegisterNetEvent('sn_lib:client:confirmAcceptPrompt', function() if not promptPromise then return end promptPromise:resolve(true) end)
RegisterNetEvent('sn_lib:client:declineAcceptPrompt', function() if not promptPromise then return end promptPromise:resolve(false) end)