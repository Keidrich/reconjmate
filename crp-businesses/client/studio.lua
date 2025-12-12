local instruments = {}
local studioZone = nil
local mixerZoneId = nil
local sellPed = nil
local deliveryPed = nil
local deliveryBlip = nil

local musicProps = {
    [1] = {
        worldProp = 'v_club_roc_micstd',
        label = 'Spit Rhymes',
        icon = 'fa-solid fa-microphone',
        instrument = 'Mic',
        anim = {
            dict = 'missfbi3_sniping',
            clip = 'dance_m_default',
            flag = 1,
        },
        coords = vector4(-1009.196, -291.542, 43.8, -65.309),
    },
    [2] = {
        worldProp = 'sf_prop_sf_drum_kit_01a',
        label = 'Play Drum',
        icon = 'fa-solid fa-drum',
        instrument = 'Drums',
        anim = {
            dict = 'timetable@ron@ig_5_p3',
            clip = 'ig_5_p3_base',
            flag = 1,
        },
        coords = vector4(-1007.758, -294.746, 43.830, -139.398),
    },
    [3] = {
        worldProp = 'v_res_fh_guitaramp',
        label = 'Play Guitar',
        icon = 'fa-solid fa-guitar',
        instrument = 'Guitar',
        anim = {
            dict = 'amb@world_human_musician@guitar@male@idle_a',
            clip = 'idle_b',
            flag = 49,
        },
        attachProp = {
            model = 'prop_acc_guitar_01',
            bone = 24818,
            pos = { x = -0.05, y = 0.31, z = 0.10 },
            rot = { x = 7.0,  y = -10.0, z = 150.0 },
            rotOrder = 2,
        },
        coords = vector4(-1010.754, -294.529, 43.80, 120.675),
    },
    [4] = {
        worldProp = 'sf_prop_sf_piano_01a',
        label = 'Play Piano',
        icon = 'fa-solid fa-music',
        instrument = 'Piano',
        anim = {
            dict = 'mp_prison_break',
            clip = 'hack_loop',
            flag = 1,
        },
        coords = vector4(-1006.285, -291.646, 43.794, 0.0),
    },
}

local requiredMixTracks = {
    'mic_track',
    'guitar_track',
    'drum_track',
    'piano_track',
}

local deliveryModels = {
    `a_m_m_beach_01`,
    `a_m_m_malibu_01`,
    `a_m_m_og_boss_01`,
    `a_m_m_soucent_01`,
    `a_m_y_indian_01`,
    `a_m_y_mexthug_01`,
    `a_m_y_vindouche_01`,
    `a_m_y_eastsa_01`
}

local deliveryLocations = {
    vec4(1216.22, -441.39, 67.12, 348.41),
    vec4(-516.71, 433.30, 97.81, 133.92),
    vec4(-884.86, 699.31, 151.27, 84.81),
    vec4(-1309.48, 309.21, 65.51, 197.90),
    vec4(-1557.78, -470.36, 35.82, 279.62),
    vec4(-1349.65, -1161.54, 4.51, 90.04),
    vec4(-936.02, -1523.29, 5.18, 112.32),
    vec4(-932.51, -1278.35, 5.26, 210.56),
    vec4(-966.85, -2610.72, 13.98, 331.10),
    vec4(329.16, -1845.61, 27.75, 46.22),
    vec4(906.59, -1513.76, 30.41, 182.71),
    vec4(-437.03, -429.02, 32.85, 261.58),
    vec4(-1591.05, -1062.82, 13.02, 231.36)
}


local function playerHasJob(jobName)
    return QBX.PlayerData.job.name == jobName
end

local function playTrack(entry)
    local label = (entry.instrument == 'Mic') and 'Spitting Rhymes' or ('Playing ' .. entry.instrument)

    local animOpt
    if entry.anim.scenario then
        animOpt = { scenario = entry.anim.scenario }
    else
        animOpt = {
            dict = entry.anim.dict,
            clip = entry.anim.clip,
            flag = entry.anim.flag or entry.anim.flags or 1,
        }
    end

    local disable = { move = true, car = true, combat = true, mouse = false }

    local opts = {
        duration = 15000,
        label = label,
        useWhileDead = false,
        canCancel = true,
        anim = animOpt,
        disable = disable,
    }

    if entry.attachProp then
        opts.prop = {
            model = entry.attachProp.model,
            bone  = entry.attachProp.bone,
            pos   = entry.attachProp.pos,
            rot   = entry.attachProp.rot,
        }
    end

    local ok = lib.progressBar(opts)

    if ok then
        TriggerServerEvent('lonewolf:studio:playMusicTrack', entry.instrument)
    end

    if animOpt.dict then
        RemoveAnimDict(animOpt.dict)
    end
end

local function mixTrack()
    local hasItems = true
    for _, item in ipairs(requiredMixTracks) do
        if (exports.ox_inventory:Search('count', item) or 0) < 1 then
            hasItems = false
            break
        end
    end

    if not hasItems then
        lib.notify({
            title = 'Music Mixer',
            description = 'You do not have all the required music tracks to mix.',
            type = 'error',
        })
        return
    end

    local ok = lib.progressBar({
        duration = 15000,
        label = 'Mixing Music Tracks',
        useWhileDead = false,
        canCancel = true,
        disable = { move = true, car = true, combat = true, mouse = false },
        anim = { dict = 'anim@mp_player_intcelebrationfemale@dj', clip = 'dj', flag = 1 },
    })

    if ok then
        TriggerServerEvent('lonewolf:studio:mixMusicTracks')
    end
end

local function createMusicProps()
    for _, entry in pairs(musicProps) do
        local model = entry.worldProp
        if model then
            local hash = GetHashKey(model)
            RequestModel(hash)
            while not HasModelLoaded(hash) do
                Wait(10)
            end

            local obj = CreateObject(hash, entry.coords.x, entry.coords.y, entry.coords.z, false, false, false)
            SetEntityHeading(obj, entry.coords.w)
            FreezeEntityPosition(obj, true)
            SetEntityInvincible(obj, true)
            SetModelAsNoLongerNeeded(hash)

            table.insert(instruments, obj)

            exports.ox_target:addLocalEntity(obj, {
                {
                    label = entry.label,
                    icon = entry.icon,
                    distance = 2.0,
                    canInteract = function()
                        return playerHasJob('lonewolf')
                    end,
                    onSelect = function()
                        playTrack(entry)
                    end,
                },
            })
        end
    end

    if not mixerZoneId then
        mixerZoneId = exports.ox_target:addBoxZone({
            coords = vec3(-1010.0, -289.5, 45.0),
            size = vec3(2.2, 0.9, 2.1),
            rotation = 25.0,
            debug = false,
            options = {
                {
                    label = 'Music Mixer',
                    icon = 'fa-solid fa-headphones',
                    distance = 2.0,
                    canInteract = function()
                        return playerHasJob('lonewolf')
                    end,
                    onSelect = function()
                        mixTrack()
                    end,
                },
            },
        })
    end
end

local function deleteMusicProps()
    for _, obj in pairs(instruments) do
        if DoesEntityExist(obj) then
            DeleteObject(obj)
        end
    end
    instruments = {}

    if mixerZoneId then
        exports.ox_target:removeZone(mixerZoneId)
        mixerZoneId = nil
    end
end

local function sellMusicTrack(slot, price)
    local ok = lib.progressBar({
        duration = 4000,
        label = 'Delivering mixed track...',
        useWhileDead = false,
        canCancel = true,
        disable = { move = true, car = true, combat = true, mouse = false },
        anim = { dict = 'mp_common', clip = 'givetake1_a', flag = 49 },
    })

    if not ok then return end

    PlayPedAmbientSpeechNative(deliveryPed, 'GENERIC_THANKS', 'SPEECH_PARAMS_FORCE_NORMAL')

    Wait(2000)

    TriggerServerEvent('lonewolf:studio:sellMixedTrack', slot, price)

    exports.ox_target:removeEntity(deliveryPed)
    if DoesEntityExist(deliveryPed) then
        DeleteEntity(deliveryPed)
    end
    deliveryPed = nil

    if deliveryBlip and DoesBlipExist(deliveryBlip) then
        RemoveBlip(deliveryBlip)
        deliveryBlip = nil
    end
end

local function showTrackSellMenu(data)
    if not data or #data == 0 then
        lib.notify({
            title = 'Sell Tracks',
            description = 'You have no mixed tracks to sell.',
            type = 'error',
        })
        return
    end

    local options = {}

    for _, v in ipairs(data) do
        options[#options + 1] = {
            title = ('%s - $%s'):format(v.label or 'Unknown Track', v.price),
            icon = 'fa-solid fa-record-vinyl',
            description = ('BPM: %s | Genre: %s | Quality: %s'):format(
                v.bpm or 'N/A',
                v.genre or 'N/A',
                v.quality or 'N/A'
            ),
            onSelect = function()
                sellMusicTrack(v.slot, v.price)
            end,
        }
    end

    lib.registerContext({
        id = 'lonewolf_sell_mixed_tracks',
        title = 'Sell Mixed Tracks',
        options = options,
    })

    lib.showContext('lonewolf_sell_mixed_tracks')
end


local function startTrackDelivery()
    local count = exports.ox_inventory:Search('count', 'mixed_track') or 0
    if count < 1 then
        lib.notify({
            title = 'Delivery',
            description = 'You have no mixed tracks to sell.',
            type = 'error',
        })
        return
    end

    if deliveryPed and DoesEntityExist(deliveryPed) then
        exports.ox_target:removeEntity(deliveryPed)
        DeleteEntity(deliveryPed)
        deliveryPed = nil
    end

    local loc = deliveryLocations[math.random(1, #deliveryLocations)]
    local pedModel = deliveryModels[math.random(1, #deliveryModels)]

    lib.requestModel(pedModel)

    deliveryPed = CreatePed(
        4,
        pedModel,
        loc.x, loc.y, loc.z - 1.0,
        loc.w,
        false,
        true
    )

    FreezeEntityPosition(deliveryPed, true)
    SetEntityInvincible(deliveryPed, true)
    SetBlockingOfNonTemporaryEvents(deliveryPed, true)
    SetModelAsNoLongerNeeded(pedModel)
    TaskStartScenarioInPlace(deliveryPed, 'WORLD_HUMAN_STAND_IMPATIENT', 0, true)

    if deliveryBlip and DoesBlipExist(deliveryBlip) then
        RemoveBlip(deliveryBlip)
        deliveryBlip = nil
    end

    deliveryBlip = AddBlipForEntity(deliveryPed)
    SetBlipSprite(deliveryBlip, 280)
    SetBlipColour(deliveryBlip, 5)
    SetBlipScale(deliveryBlip, 0.8)
    SetBlipRoute(deliveryBlip, true)
    BeginTextCommandSetBlipName('STRING')
    AddTextComponentSubstringPlayerName('Music Enthusiast')
    EndTextCommandSetBlipName(deliveryBlip)

    exports.ox_target:addLocalEntity(deliveryPed, {
        {
            label = 'Deliver Mixed Track',
            icon = 'fa-solid fa-truck',
            distance = 2.0,
            onSelect = function()
                local data = lib.callback.await('lonewolf:studio:getMixedTrackData', false)

                if data then
                    showTrackSellMenu(data)
                else
                    lib.notify({
                        title = 'Delivery',
                        description = 'You have no mixed tracks to sell.',
                        type = 'error',
                    })
                end
            end,
        },
    })

    lib.notify({
        title = 'Delivery',
        description = 'A buyer has been found. Check your GPS for the location.',
        type = 'inform',
    })
end

local function createSellPed()
    local pedModel = `ig_djgeneric_01`
    lib.requestModel(pedModel)

    sellPed = CreatePed(4, pedModel, -977.77, -253.11, 37.47, 210.66, false, true)
    FreezeEntityPosition(sellPed, true)
    SetEntityInvincible(sellPed, true)
    SetBlockingOfNonTemporaryEvents(sellPed, true)
    SetModelAsNoLongerNeeded(pedModel)

    exports.ox_target:addLocalEntity(sellPed, {
        {
            label = 'Sell Mixed Track',
            icon = 'fa-solid fa-dollar-sign',
            distance = 2.0,
            canInteract = function()
                if not playerHasJob('lonewolf') then return false end
                return true
            end,
            onSelect = function()
                startTrackDelivery()
            end,
        },
    })
end


AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    Wait(2000) 
    if studioZone then
        studioZone:remove()
    end

    studioZone = lib.zones.sphere({
        coords = vector3(-1008.65, -292.21, 44.80),
        radius = 20.0,
        debug = false,
        onEnter = createMusicProps,
        onExit = deleteMusicProps,
    })

    createSellPed()

    exports.ox_inventory:displayMetadata({
        bpm = 'BPM',
        genre = 'Genre',
        quality = 'Quality',
    })
end)


-- Resource lifecycle --

AddEventHandler('onResourceStop', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    deleteMusicProps()
    if sellPed and DoesEntityExist(sellPed) then
        DeleteEntity(sellPed)
    end

    if deliveryPed and DoesEntityExist(deliveryPed) then
        exports.ox_target:removeEntity(deliveryPed)
        DeleteEntity(deliveryPed)
    end
end)

AddEventHandler('onResourceStart', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    if studioZone then
        studioZone:remove()
    end

    studioZone = lib.zones.sphere({
        coords = vector3(-1008.65, -292.21, 44.80),
        radius = 20.0,
        debug = false,
        onEnter = createMusicProps,
        onExit = deleteMusicProps,
    })

    createSellPed()
end)
