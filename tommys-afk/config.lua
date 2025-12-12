Config = {}

-- AFK Detection Settings
Config.Timeout = 300 -- Time in seconds of inactivity before AFK camera activates (0 to disable automatic detection)

Config.useMusic = true -- Whether to play background music during AFK mode
Config.musicVolume = 0.035 -- Volume of the background music (0.0 to 1.0)
Config.musicTracks = { -- List of music tracks to randomly choose from (in the music folder)
    "bg1.ogg",
    "bg2.ogg",
    "bg3.ogg",
    "bg4.ogg",
    "bg5.ogg",
}
--Background music by RRoseIII — https://freesound.org/people/RRoseIII/
--Licensed under CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/

-- Camera Sequences
-- Each sequence defines a cinematic shot with animation
-- The camera will CUT to startPos, then SMOOTHLY ANIMATE to endPos over a random duration (5-10 seconds)
-- Format:
-- {
--     startPos = { offset = vector3(x,y,z), rotation = vector3(pitch,roll,yaw), fov = number, dof = {near, far, strength} }
--     endPos = { offset = vector3(x,y,z), rotation = vector3(pitch,roll,yaw), fov = number, dof = {near, far, strength} }
-- }

Config.CameraSequences = {
    -- Sequence 1: Low ground wide shot - subtle side pan for large vehicles
    {
        startPos = {
            offset = vector3(-6.0, -7.0, 0.1),
            rotation = vector3(3.0, 0.0, 30.0),
            fov = 55.0,
            dof = {near = 2.0, far = 20.0, strength = 0.7}
        },
        endPos = {
            offset = vector3(-5.0, -6.5, 0.1),
            rotation = vector3(3.0, 0.0, 28.0),
            fov = 55.0,
            dof = {near = 2.0, far = 20.0, strength = 0.7}
        }
    },

    -- Sequence 2: Front bumper level pan - left headlight to right headlight
    {
        startPos = {
            offset = vector3(-0.8, 3.5, 0.4),
            rotation = vector3(-2.0, 0.0, 175.0),
            fov = 42.0,
            dof = {near = 0.5, far = 4.0, strength = 1.0}
        },
        endPos = {
            offset = vector3(0.8, 3.5, 0.4),
            rotation = vector3(-2.0, 0.0, 185.0),
            fov = 42.0,
            dof = {near = 0.5, far = 4.0, strength = 1.0}
        }
    },

    -- Sequence 3: Front bumper low angle tilt up to hood
    {
        startPos = {
            offset = vector3(0.0, 3.5, 0.15),
            rotation = vector3(5.0, 0.0, 180.0),
            fov = 42.0,
            dof = {near = 0.5, far = 4.0, strength = 1.0}
        },
        endPos = {
            offset = vector3(0.0, 3.5, 1.2),
            rotation = vector3(-15.0, 0.0, 180.0),
            fov = 42.0,
            dof = {near = 0.8, far = 6.0, strength = 0.9}
        }
    },

    -- Sequence 3: Rear right tail light focus - subtle pan left
    {
        startPos = {
            offset = vector3(3.0, -4.5, 1.0),
            rotation = vector3(-5.0, 0.0, 25.0),
            fov = 45.0,
            dof = {near = 0.8, far = 6.0, strength = 1.0}
        },
        endPos = {
            offset = vector3(2.0, -4.5, 1.0),
            rotation = vector3(-5.0, 0.0, 15.0),
            fov = 42.0,
            dof = {near = 0.6, far = 5.0, strength = 1.0}
        }
    },

    -- Sequence 2: Low ground angle rear left - pushing in
    {
        startPos = {
            offset = vector3(-4.0, -5.5, 0.05),
            rotation = vector3(8.0, 0.0, 35.0),
            fov = 50.0,
            dof = {near = 1.5, far = 15.0, strength = 0.8}
        },
        endPos = {
            offset = vector3(-3.0, -4.0, 0.05),
            rotation = vector3(8.0, 0.0, 35.0),
            fov = 48.0,
            dof = {near = 1.0, far = 10.0, strength = 0.9}
        }
    },

    -- Sequence 3: Low right skirt to brake light pan
    {
        startPos = {
            offset = vector3(2.8, 0.5, 0.25),
            rotation = vector3(3.0, 0.0, 260.0),
            fov = 50.0,
            dof = {near = 0.4, far = 4.0, strength = 1.0}
        },
        endPos = {
            offset = vector3(2.5, -2.0, 0.3),
            rotation = vector3(2.0, 0.0, 305.0),
            fov = 48.0,
            dof = {near = 0.5, far = 5.0, strength = 1.0}
        }
    },

    -- Sequence 4: Front left wheel to driver door pan
    {
        startPos = {
            offset = vector3(-2.5, 2.5, 0.3),
            rotation = vector3(0.0, 0.0, 135.0),
            fov = 52.0,
            dof = {near = 0.6, far = 5.0, strength = 0.95}
        },
        endPos = {
            offset = vector3(-2.5, 0.5, 0.4),
            rotation = vector3(-2.0, 0.0, 100.0),
            fov = 48.0,
            dof = {near = 0.8, far = 6.0, strength = 0.9}
        }
    },

    -- Sequence 5: Front grille close-up to hood
    {
        startPos = {
            offset = vector3(0.0, 3.0, 0.6),
            rotation = vector3(-3.0, 0.0, 180.0),
            fov = 55.0,
            dof = {near = 0.5, far = 4.0, strength = 1.0}
        },
        endPos = {
            offset = vector3(0.0, 2.0, 1.2),
            rotation = vector3(-15.0, 0.0, 180.0),
            fov = 50.0,
            dof = {near = 0.8, far = 6.0, strength = 0.9}
        }
    },

    -- Sequence 6: Rear bumper detail to exhaust
    {
        startPos = {
            offset = vector3(-1.5, -3.5, 0.5),
            rotation = vector3(0.0, 0.0, 15.0),
            fov = 48.0,
            dof = {near = 0.6, far = 5.0, strength = 1.0}
        },
        endPos = {
            offset = vector3(1.0, -3.5, 0.4),
            rotation = vector3(2.0, 0.0, 345.0),
            fov = 45.0,
            dof = {near = 0.5, far = 4.5, strength = 1.0}
        }
        },

    -- Sequence 7: Front wheel well to fender
    {
        startPos = {
            offset = vector3(2.5, 2.0, 0.4),
            rotation = vector3(0.0, 0.0, 235.0),
            fov = 50.0,
            dof = {near = 0.6, far = 5.0, strength = 0.95}
        },
        endPos = {
            offset = vector3(2.8, 0.5, 0.5),
            rotation = vector3(-2.0, 0.0, 265.0),
            fov = 48.0,
            dof = {near = 0.8, far = 6.0, strength = 0.9}
        }
    },

    -- Sequence 8: Front right headlight detail pan
    {
        startPos = {
            offset = vector3(0.8, 2.8, 0.6),
            rotation = vector3(-2.0, 0.0, 195.0),
            fov = 45.0,
            dof = {near = 0.4, far = 3.5, strength = 1.0}
        },
        endPos = {
            offset = vector3(2.2, 2.8, 0.6),
            rotation = vector3(-2.0, -.0, 220.0),
            fov = 45.0,
            dof = {near = 0.4, far = 3.5, strength = 1.0}
        }
    },
}

-- Event handler to hide UI elements when AFK mode is activated
-- This is now functional and will automatically hide/show HUD and radar
AddEventHandler('tommys-afk:stateChanged', function(isAFK)
    if isAFK then
        -- Hide HUD and radar when entering AFK mode
        exports['qbx_hud']:ToggleHud(true)

        -- You can add more UI hiding here for your custom scripts
        -- Example:
        -- SendNUIMessage({action = "hideHUD", value = true})
    else
        -- Show HUD and radar when exiting AFK mode
        exports['qbx_hud']:ToggleHud(false)
        -- You can add more UI showing here for your custom scripts
        -- Example:
        -- SendNUIMessage({action = "hideHUD", value = false})
    end
end)

-- Command to toggle AFK mode on/off
RegisterCommand('afk', function()
    local isEnabled = exports['tommys-afk']:IsAFKEnabled()

    if not isEnabled then
        TriggerEvent('chat:addMessage', {
            color = {255, 165, 0},
            multiline = false,
            args = {"AFK Camera", "AFK system is currently disabled."}
        })
        return
    end

    local isAFK = exports['tommys-afk']:IsAFK()
    if isAFK then
        exports['tommys-afk']:StopAFK()
    else
        local ped = PlayerPedId()
        local vehicle = GetVehiclePedIsIn(ped, false)

        if vehicle ~= 0 then
            exports['tommys-afk']:StartAFK()
        else
            TriggerEvent('chat:addMessage', {
                color = {255, 0, 0},
                multiline = false,
                args = {"AFK Camera", "You must be in a vehicle to use this command."}
            })
        end
    end
end, false)

-- Command to completely enable/disable the AFK system for a player
-- This will stop any active AFK camera and prevent it from starting again until re-enabled
RegisterCommand('toggle_afk_cinematics', function()
    local isEnabled = exports['tommys-afk']:IsAFKEnabled()
    local newState = not isEnabled

    if exports['tommys-afk']:SetAFKEnabled(newState) then
        if newState then
            TriggerEvent('chat:addMessage', {
                color = {0, 255, 0},
                multiline = false,
                args = {"AFK System", "AFK cinematic camera system has been ^2enabled^7."}
            })
        else
            TriggerEvent('chat:addMessage', {
                color = {255, 165, 0},
                multiline = false,
                args = {"AFK System", "AFK cinematic camera system has been ^1disabled^7."}
            })
        end
    end
end, false)
