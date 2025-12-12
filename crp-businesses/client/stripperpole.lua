local dancing = false
local PlayerJob = nil

local jobs = {
    ['bahamamamas'] = true,
    ['vanillaunicorn'] = true,
}

local stripperPoles = {
    {
        coords = vec3(-1393.8, -612.3, 31.25),
        size = vec3(0.25, 0.3, 4.0),
        rotation = 0.0,
    },
    {
        coords = vec3(-1390.8, -616.85, 31.25),
        size = vec3(0.25, 0.3, 4.0),
        rotation = 0.0,
    },
    {
        coords = vec3(-1387.85, -621.4, 31.0),
        size = vec3(0.25, 0.3, 4.0),
        rotation = 0.0,
    }
}

local stripperMenuOptions = {
    {
        title = 'Lap Dance 1',
        dict = 'mp_safehouse',
        anim = 'lap_dance_girl',
    },
    {
        title = 'Lap Dance 2',
        dict = 'mini@strip_club@private_dance@idle',
        anim = 'priv_dance_idle',
    },
    {
        title = 'Lap Dance 3',
        dict = 'mini@strip_club@private_dance@part2',
        anim = 'priv_dance_p2',
    },
    {
        title = 'Lap Dance 4',
        dict = 'mini@strip_club@private_dance@part3',
        anim = 'priv_dance_p3',
    },
}


local function StopStripDance()
    if not dancing then return end

    local ped = cache.ped
    ClearPedTasks(ped)
    FreezeEntityPosition(ped, false)

    dancing = false
    lib.hideTextUI()
end

local function StartStripDance(dict, anim)
    if dancing then return end

    local ped = cache.ped

    dancing = true

    lib.showTextUI("[X] Stop Dancing", {
        position = "left-center",
        icon = "fa-solid fa-person-dress",
    })

    lib.playAnim(
        ped,
        dict,
        anim,
        8.0, -8.0,
        -1,
        1, 0,
        false, false, false
    )
end

local function openStripperPoleMenu()
    local menuOptions = {}

    for k, v in ipairs(stripperMenuOptions) do
        menuOptions[#menuOptions + 1] = {
            title = v.title,
            description = "Perform " .. v.title,
            onSelect = function()
                StartStripDance(v.dict, v.anim)
            end
        }
    end

    lib.registerContext({
        id = 'stripper_pole_menu',
        title = 'Stripper Pole Dances',
        options = menuOptions,
    })

    lib.showContext('stripper_pole_menu')
end

AddEventHandler("baseevents:onPlayerDied", StopStripDance)
AddEventHandler("baseevents:onPlayerKilled", StopStripDance)

CreateThread(function()
    for i, pole in ipairs(stripperPoles) do
        exports.ox_target:addBoxZone({
            coords = pole.coords,
            size = pole.size,
            rotation = pole.rotation,
            debug = false,
            options = {
                {
                    name = "pole_start_" .. i,
                    label = "Use Stripper Pole",
                    icon = "fa-solid fa-person-dress",
                    distance = 2.0,
                    canInteract = function()
                        if not jobs[PlayerJob] then return false end
                        if not QBX.PlayerData.job.onduty then return false end
                        if dancing then return false end
                        return true
                    end,
                    onSelect = function()
                        openStripperPoleMenu()
                    end
                }
            }
        })
    end
end)

AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    Wait(2000)
    PlayerJob = QBX.PlayerData.job.name

    lib.zones.box({
        coords = vec3(-1390.75, -617.0, 30.0),
        size = vec3(18.75, 7.75, 4.0),
        rotation = 300.0,
        onEnter = function()
            exports['onex-radialmenu']:onexRadialItemAdd({
                title = 'Tip Stripper',
                closeRadialMenu = true,
                icon = { address = 'fas fa-money-bill-1-wave', width = '20px', height = '20px' },
                trigger = {
                    event = {
                        name = 'crp-busking:client:tipStripper',
                        type = 'client',
                    }
                }
            }, 'tip_stripper')
        end,
        onExit = function()
            exports['onex-radialmenu']:onexRemoveRadialItem('tip_stripper')
        end,
        debug = false,
    })
end)

RegisterNetEvent('QBCore:Client:OnJobUpdate', function(job)
    PlayerJob = job.name
end)

RegisterCommand("stopdance", function()
    if dancing then StopStripDance() end
end, false)

RegisterKeyMapping("stopdance", "Stop dancing", "keyboard", "X")

AddEventHandler('onResourceStart', function(resourceName)
    if GetCurrentResourceName() ~= resourceName then return end
    PlayerJob = QBX.PlayerData.job.name

    lib.zones.box({
        coords = vec3(-1390.75, -617.0, 30.0),
        size = vec3(18.75, 7.75, 4.0),
        rotation = 300.0,
        onEnter = function()
            exports['onex-radialmenu']:onexRadialItemAdd({
                title = 'Tip Stripper',
                closeRadialMenu = true,
                icon = { address = 'fas fa-money-bill-1-wave', width = '20px', height = '20px' },
                trigger = {
                    event = {
                        name = 'crp-busking:client:tipStripper',
                        type = 'client',
                    }
                }
            }, 'tip_stripper')
        end,
        onExit = function()
            exports['onex-radialmenu']:onexRemoveRadialItem('tip_stripper')
        end,
        debug = false,
    })
end)
