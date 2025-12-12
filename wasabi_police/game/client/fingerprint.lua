local fCoords = vec4(466.0, -992.0, 23.0, 0.0)

local function useFingerprintScanner(target)
    if not target then return end

    TriggerServerEvent('crp-police:server:checkFingerprint', target)
end

RegisterNetEvent('crp-police:client:startFpProgress', function(role)
    local animation = {}
    if role == 'officer' then
        animation.dict = 'anim@heists@prison_heiststation@cop_reactions'
        animation.clip = 'cop_a_idle'
    else
        animation.dict = 'missfam4'
        animation.clip = 'base'
    end

    lib.progressBar({
        duration = 5000,
        label = 'Scanning Fingerprint...',
        useWhileDead = false,
        canCancel = role == 'officer',
        disable = {
            car = true,
            move = true,
            combat = true,
            mouse = false,
        },
        anim = animation,
    })
end)


RegisterNetEvent('crp-police:client:receiveFingerprint', function(name, fingerprint)
    if not name or not fingerprint then return end

    lib.registerContext({
        id = 'pd_fp_results',
        title = 'Fingerprint Results',
        options = {
            {
                title = 'Name',
                description = name,
                icon = 'fa-solid fa-user',
            },
            {
                title = 'Fingerprint ID',
                description = fingerprint,
                icon = 'fa-solid fa-fingerprint',
                event = 'evidence:client:CopyEvidence',
                args = {
                    text = fingerprint,
                }
            }
        }
    })

    lib.showContext('pd_fp_results')
end)

lib.zones.box({
    name = 'pd_fingerprint_scanner',
    coords = fCoords,
    size = vec3(2.2, 3.0, 3.5),
    rotation = fCoords.w,
    debug = false,
    onEnter = function()
        exports.ox_target:addGlobalPlayer({
            label = 'Use Fingerprint Scanner',
            name = 'pd_fingerprint_target',
            icon = 'fa-solid fa-fingerprint',
            distance = 2.0,
            groups = 'police',
            onSelect = function(data)
                local targetPed = data.entity
                if not targetPed then return end

                local targetPlayer = NetworkGetPlayerIndexFromPed(targetPed)
                if targetPlayer == -1 then return end

                local targetServerId = GetPlayerServerId(targetPlayer)
                useFingerprintScanner(targetServerId)
            end,
        })
    end,
    onExit = function()
        exports.ox_target:removeGlobalPlayer('pd_fingerprint_target')
    end
})