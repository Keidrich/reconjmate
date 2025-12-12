local bags = {
    [40] = true,
    [41] = true,
    [44] = true,
    [45] = true
}

return {
    enableExtraMenu = true,
    flipTime = 15000,

    menuItems = {
        { -- Apartment No
            id = "roomno",
            title = "Apartment No",
            icon = "fa-solid fa-building-user", -- to set
            event = "snipe-motel:client:GetCurrentRoom",
        },
        { -- Emote Menu
            id = "emotemenu",
            title = "Emote Menu",
            icon = "fa-solid fa-masks-theater", -- updated icon
            type = "client",
            event = "rp:RecieveMenu",           -- to create
            shouldClose = true
        },



        {
            id = 'interactions',
            icon = 'fa-solid fa-person',
            label = 'Interaction',
            items = {
                {
                    id = 'playeractions',
                    icon = 'fa-solid fa-person-walking',
                    label = 'Player Actions',
                    items = {
                        { id = 'escortPlayer', icon = 'user-group',                 label = 'Escort', event = 'wasabi_police:escortPlayer', shouldClose = true },
                    }
                },
                {
                    id = 'playeractions',
                    icon = 'car',
                    label = 'Vehicle Actions',
                    items = {
                        { id = 'playerInVehicle',  icon = 'car-side', label = 'Put In Vehicle',   event = 'wasabi_police:inVehiclePlayer',  shouldClose = true },
                        { id = 'playerOutVehicle', icon = 'car-side', label = 'Take Out Vehicle', event = 'wasabi_police:outVehiclePlayer', shouldClose = true },
                        { id = 'getintrunk',       icon = 'car',      label = 'Get In Trunk',     event = 'qb-trunk:client:GetIn',          shouldClose = true },
                        { id = 'flipvehicle',      icon = 'car-side', label = 'Flip Vehicle',     event = 'flipcar:client:flipVehicle',      shouldClose = true},
                    }
                },
            }
        },
        {
            id = 'general',
            icon = 'shirt',
            label = 'Clothing',
            items = {
                {
                    id = 'clothesMenuTop',
                    icon = 'shirt',
                    label = 'Top Clothes',
                    items = {
                        { id = 'hair',  icon = 'user',          label = 'Hair',  event = 'qb-radialmenu:ToggleClothing', args = { id = 'Hair' } },
                        { id = 'neck',  icon = 'user-tie',      label = 'Neck',  event = 'qb-radialmenu:ToggleClothing', args = { id = 'Neck' } },
                        { id = 'top',   icon = 'shirt',         label = 'Top',   event = 'qb-radialmenu:ToggleClothing', args = { id = 'Top' } },
                        { id = 'shirt', icon = 'shirt',         label = 'Shirt', event = 'qb-radialmenu:ToggleClothing', args = { id = 'Shirt' } },
                        { id = 'mask',  icon = 'masks-theater', label = 'Mask',  event = 'qb-radialmenu:ToggleClothing', args = { id = 'Mask' } },
                        { id = 'vest',  icon = 'vest',          label = 'Vest',  event = 'qb-radialmenu:ToggleClothing', args = { id = 'Vest' } },
                    }
                },
                {
                    id = 'clothesMenuLower',
                    icon = 'fa-solid fa-shoe-prints',
                    label = 'Lower Clothes',
                    items = {
                        { id = 'pants',  icon = 'user',        label = 'Pants',  event = 'qb-radialmenu:ToggleClothing', args = { id = 'Pants' } },
                        { id = 'shoes',  icon = 'shoe-prints', label = 'Shoes',  event = 'qb-radialmenu:ToggleClothing', args = { id = 'Shoes' } },
                        { id = 'bag',    icon = 'bag',         label = 'Bag',    event = 'qb-radialmenu:ToggleClothing', args = { id = 'Bag' } },
                        { id = 'gloves', icon = 'mitten',      label = 'Gloves', event = 'qb-radialmenu:ToggleClothing', args = { id = 'Gloves' } }
                    }
                },
                {
                    id = 'clothesMenuProps',
                    icon = 'fa-solid fa-hat-cowboy-side',
                    label = 'Props',
                    items = {
                        { id = 'ear',      icon = 'ear-deaf',        label = 'Ear Piece', event = 'qb-radialmenu:ToggleProps', args = 'Ear' },
                        { id = 'hat',      icon = 'hat-cowboy-side', label = 'Hat',       event = 'qb-radialmenu:ToggleProps', args = 'Hat' },
                        { id = 'glasses',  icon = 'glasses',         label = 'Glasses',   event = 'qb-radialmenu:ToggleProps', args = 'Glasses' },
                        { id = 'visor',    icon = 'hat-cowboy-side', label = 'Visor',     event = 'qb-radialmenu:ToggleProps', args = 'Visor' },
                        { id = 'bracelet', icon = 'user',            label = 'Bracelet',  event = 'qb-radialmenu:ToggleProps', args = 'Bracelet' },
                        { id = 'watch',    icon = 'stopwatch',       label = 'Watch',     event = 'qb-radialmenu:ToggleProps', args = 'Watch' },
                    }
                }
            }
        }
    },

    jobItems = {
        police = {
            {
                id = 'emergencyButton',
                icon = 'bell',
                label = 'Emergency Buttons',
                items = {
                    { id = '1013a', icon = 'bell',                   label = '10-13A', event = 'qb-radialmenu:client:TriggerAlerts', args = { id = '1013a' } },
                    { id = '1013b', icon = 'fa-solid fa-user-group', label = '10-13B', event = 'qb-radialmenu:client:TriggerAlerts', args = { id = '1013b' } }
                }
            },
            {
                id = 'policeInteractions',
                icon = 'fa-solid fa-person-walking',
                label = 'Police Interactions',
                items = {
                    { id = 'escort',  icon = 'user-group',                label = 'Escort',          event = 'wasabi_police:escortPlayer',                  shouldClose = true },
                    { id = 'search',  icon = 'magnifying-glass',          label = 'Search',          event = 'wasabi_police:searchPlayer',                  shouldClose = true },
                    { id = 'cuff',    icon = 'fa-solid fa-handcuffs',     label = 'Handcuff',        event = 'wasabi_police:handcuffPlayer',                args = { type = 'soft' }, shouldClose = true },
                    { id = 'fine',    icon = 'fa-solid fa-file-contract', label = 'Fine',            event = 'wasabi_police:finePlayer',                    shouldClose = true },
                    { id = 'impound', icon = 'fa-solid fa-car-on',        label = 'Impound Vehicle', event = 'jg-advancedgarages:client:show-impound-form', shouldClose = true },
                }
            },
            {
                id = 'policeObjects',
                icon = 'fa-solid fa-list-check',
                label = 'Resources',
                items = {
                    { id = 'polmenu', icon = 'fa-solid fa-road-barrier', label = 'Police Menu', event = 'wasabi_police:pdJobMenu',   shouldClose = true },
                    { id = 'camera',  icon = 'fa-solid fa-video',        label = 'Cameras',     event = 'wasabi_police:cctvCameras', shouldClose = true },
                    { id = 'pd_boat', icon = 'fa-solid fa-ship',        label = 'Spawn Police Boat', event = 'crp-police:client:spawnPoliceBoat',   shouldClose = true },
                    { id = 'pd_boat_delete', icon = 'fa-solid fa-ship',        label = 'Despawn Police Boat', event = 'crp-police:client:deletePoliceBoat',   shouldClose = true },
                }
            },
            -- { id = '1',   icon = 'fa-solid fa-1',           label = 'Tac PD',  event = 'qb-radialmenu:client:EnableRadio', args = { id = '1' } },
            -- { id = '311', icon = 'fa-solid fa-user-doctor', label = 'Tac EMS', event = 'qb-radialmenu:client:EnableRadio', args = { id = '5' } },
            -- {
                -- id = 'radioset',
                -- icon = 'fa-solid fa-radio',
                -- label = 'Change Radio',
                -- items = {
                    -- { id = '2', icon = 'fa-solid fa-2', label = 'Tac 2', event = 'qb-radialmenu:client:EnableRadio', args = { id = '2' } },
                    -- { id = '3', icon = 'fa-solid fa-3', label = 'Tac 3', event = 'qb-radialmenu:client:EnableRadio', args = { id = '3' } },
                    -- { id = '4', icon = 'fa-solid fa-4', label = 'Tac 4', event = 'qb-radialmenu:client:EnableRadio', args = { id = '4' } },
                    -- { id = '5', icon = 'fa-solid fa-5', label = 'Tac 5', event = 'qb-radialmenu:client:EnableRadio', args = { id = '5' } },
                -- }
            -- },

        },
        bcso = {
            {
                id = 'emergencyButton',
                icon = 'bell',
                label = 'Emergency Buttons',
                items = {
                    { id = '1013a', icon = 'bell',                   label = '10-13A', event = 'qb-radialmenu:client:TriggerAlerts', args = { id = '1013a' } },
                    { id = '1013b', icon = 'fa-solid fa-user-group', label = '10-13B', event = 'qb-radialmenu:client:TriggerAlerts', args = { id = '1013b' } }
                }
            },
            {
                id = 'policeInteractions',
                icon = 'fa-solid fa-person-walking',
                label = 'Police Interactions',
                items = {
                    { id = 'escort',  icon = 'user-group',                label = 'Escort',          event = 'wasabi_police:escortPlayer',                  shouldClose = true },
                    { id = 'search',  icon = 'magnifying-glass',          label = 'Search',          event = 'wasabi_police:searchPlayer',                  shouldClose = true },
                    { id = 'cuff',    icon = 'fa-solid fa-handcuffs',     label = 'Handcuff',        event = 'wasabi_police:handcuffPlayer',                args = { type = 'soft' }, shouldClose = true },
                    { id = 'fine',    icon = 'fa-solid fa-file-contract', label = 'Fine',            event = 'wasabi_police:finePlayer',                    shouldClose = true },
                    { id = 'impound', icon = 'fa-solid fa-car-on',        label = 'Impound Vehicle', event = 'jg-advancedgarages:client:show-impound-form', shouldClose = true },
                }
            },
            {
                id = 'policeObjects',
                icon = 'fa-solid fa-list-check',
                label = 'Resources',
                items = {
                    { id = 'mdt',     icon = 'fa-solid fa-tablet-alt',   label = 'Open MDT',    event = 'qb-radialmenu:triggerMDT',  shouldClose = true },
                    { id = 'polmenu', icon = 'fa-solid fa-road-barrier', label = 'Police Menu', event = 'wasabi_police:pdJobMenu',   shouldClose = true },
                    { id = 'camera',  icon = 'fa-solid fa-video',        label = 'Cameras',     event = 'wasabi_police:cctvCameras', shouldClose = true },
                }
            },
            { id = '1',   icon = 'fa-solid fa-1',           label = 'Tac PD',  event = 'qb-radialmenu:client:EnableRadio', args = { id = '1' } },
            { id = '311', icon = 'fa-solid fa-user-doctor', label = 'Tac EMS', event = 'qb-radialmenu:client:EnableRadio', args = { id = '5' } },
            {
                id = 'radioset',
                icon = 'fa-solid fa-radio',
                label = 'Change Radio',
                items = {
                    { id = '2', icon = 'fa-solid fa-2', label = 'Tac 2', event = 'qb-radialmenu:client:EnableRadio', args = { id = '2' } },
                    { id = '3', icon = 'fa-solid fa-3', label = 'Tac 3', event = 'qb-radialmenu:client:EnableRadio', args = { id = '3' } },
                    { id = '4', icon = 'fa-solid fa-4', label = 'Tac 4', event = 'qb-radialmenu:client:EnableRadio', args = { id = '4' } },
                    { id = '5', icon = 'fa-solid fa-5', label = 'Tac 5', event = 'qb-radialmenu:client:EnableRadio', args = { id = '5' } },
                }
            },

        },
        ambulance = {
            {
                id = 'emergencyButton',
                icon = 'bell',
                label = 'Emergency Buttons',
                items = {
                    { id = '1013a', icon = 'bell',                   label = '10-14A', event = 'qb-radialmenu:client:TriggerAlerts', args = { id = '1014a' } },
                    { id = '1013b', icon = 'fa-solid fa-user-group', label = '10-14B', event = 'qb-radialmenu:client:TriggerAlerts', args = { id = '1014b' } }
                }
            },
            {
                id = 'radioset',
                icon = 'fa-solid fa-radio',
                label = 'Change Radio',
                items = {
                    { id = '311', icon = 'fa-solid fa-user-doctor', label = 'Tac EMS',    event = 'qb-radialmenu:client:EnableRadio' },
                    { id = '911', icon = 'fa-solid fa-shield',      label = 'Tac PD/EMS', event = 'qb-radialmenu:client:EnableRadio' },
                }
            },
        },
    },

    gangItems = {},

    vehicleDoors = {
        id = 'vehicleDoors',
        icon = 'car-side',
        label = 'Vehicle Doors',
        items = {
            { id = 'door0', icon = 'car-side', label = 'Driver\'s Door',    event = 'qb-radialmenu:client:openDoor', args = 0 },
            { id = 'door1', icon = 'car-side', label = 'Passenger\'s Door', event = 'qb-radialmenu:client:openDoor', args = 1 },
            { id = 'door2', icon = 'car-side', label = 'Back Left Door',    event = 'qb-radialmenu:client:openDoor', args = 2 },
            { id = 'door3', icon = 'car-side', label = 'Back Right Door',   event = 'qb-radialmenu:client:openDoor', args = 3 },
            { id = 'door4', icon = 'car-side', label = 'Hood',              event = 'qb-radialmenu:client:openDoor', args = 4 },
            { id = 'door5', icon = 'car-side', label = 'Trunk',             event = 'qb-radialmenu:client:openDoor', args = 5 }
        }
    },

    vehicleSeats = {
        id = 'vehicleSeats',
        icon = 'chair',
        title = 'Vehicle Seats',
        menu = 'vehicleSeatsMenu',
        type = 'submenu'
    },

    vehicleExtras = {
        id = 'vehicleExtras',
        icon = 'plus',
        label = 'Vehicle Extras',
        items = {
            { id = 'extra1',  icon = 'box-open', label = 'Extra 1',  event = 'radialmenu:client:setExtra', args = 1 },
            { id = 'extra2',  icon = 'box-open', label = 'Extra 2',  event = 'radialmenu:client:setExtra', args = 2 },
            { id = 'extra3',  icon = 'box-open', label = 'Extra 3',  event = 'radialmenu:client:setExtra', args = 3 },
            { id = 'extra4',  icon = 'box-open', label = 'Extra 4',  event = 'radialmenu:client:setExtra', args = 4 },
            { id = 'extra5',  icon = 'box-open', label = 'Extra 5',  event = 'radialmenu:client:setExtra', args = 5 },
            { id = 'extra6',  icon = 'box-open', label = 'Extra 6',  event = 'radialmenu:client:setExtra', args = 6 },
            { id = 'extra7',  icon = 'box-open', label = 'Extra 7',  event = 'radialmenu:client:setExtra', args = 7 },
            { id = 'extra8',  icon = 'box-open', label = 'Extra 8',  event = 'radialmenu:client:setExtra', args = 8 },
            { id = 'extra9',  icon = 'box-open', label = 'Extra 9',  event = 'radialmenu:client:setExtra', args = 9 },
            { id = 'extra10', icon = 'box-open', label = 'Extra 10', event = 'radialmenu:client:setExtra', args = 10 },
            { id = 'extra11', icon = 'box-open', label = 'Extra 11', event = 'radialmenu:client:setExtra', args = 11 },
            { id = 'extra12', icon = 'box-open', label = 'Extra 12', event = 'radialmenu:client:setExtra', args = 12 },
            { id = 'extra13', icon = 'box-open', label = 'Extra 13', event = 'radialmenu:client:setExtra', args = 13 }
        }
    },

    vehicleOptions = {
        -- Apartment No
        id = "carplay",
        label = "Carplay",
        icon = "fa-solid fa-music",
        event = "radial:carplay:open",
        shouldClose = true
    },

    vehiclePersist = {
        -- Apartment No
        id = "persistence",
        label = "Parking Break [BETA]",
        icon = "fas fa-parking",
        event = "vehpersist:makePersistent",
        shouldClose = true
    },


    trunkClasses = {
        [0] = {
            allowed = true,
            x = 0.0,
            y = -1.5,
            z = 0.0
        }, -- Coupes
        [1] = {
            allowed = true,
            x = 0.0,
            y = -2.0,
            z = 0.0
        }, -- Sedans
        [2] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- SUVs
        [3] = {
            allowed = true,
            x = 0.0,
            y = -1.5,
            z = 0.0
        }, -- Coupes
        [4] = {
            allowed = true,
            x = 0.0,
            y = -2.0,
            z = 0.0
        }, -- Muscle
        [5] = {
            allowed = true,
            x = 0.0,
            y = -2.0,
            z = 0.0
        }, -- Sports Classics
        [6] = {
            allowed = true,
            x = 0.0,
            y = -2.0,
            z = 0.0
        }, -- Sports
        [7] = {
            allowed = true,
            x = 0.0,
            y = -2.0,
            z = 0.0
        }, -- Super
        [8] = {
            allowed = false,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Motorcycles
        [9] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Off-road
        [10] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Industrial
        [11] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Utility
        [12] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Vans
        [13] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Cycles
        [14] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Boats
        [15] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Helicopters
        [16] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Planes
        [17] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Service
        [18] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Emergency
        [19] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Military
        [20] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        }, -- Commercial
        [21] = {
            allowed = true,
            x = 0.0,
            y = -1.0,
            z = 0.25
        } -- Trains
    },

    clothingCommands = {
        top = {
            Func = function()
                ToggleClothing({ 'Top' })
            end,
            Sprite = 'top',
            Desc = 'Take your shirt off/on',
            Button = 1,
            Name = 'Torso'
        },
        gloves = {
            Func = function()
                ToggleClothing({ 'Gloves' })
            end,
            Sprite = 'gloves',
            Desc = 'Take your gloves off/on',
            Button = 2,
            Name = 'Gloves'
        },
        visor = {
            Func = function()
                ToggleProps({ 'Visor' })
            end,
            Sprite = 'visor',
            Desc = 'Toggle hat variation',
            Button = 3,
            Name = 'Visor'
        },
        bag = {
            Func = function()
                ToggleClothing({ 'Bag' })
            end,
            Sprite = 'bag',
            Desc = 'Opens or closes your bag',
            Button = 8,
            Name = 'Bag'
        },
        shoes = {
            Func = function()
                ToggleClothing({ 'Shoes' })
            end,
            Sprite = 'shoes',
            Desc = 'Take your shoes off/on',
            Button = 5,
            Name = 'Shoes'
        },
        vest = {
            Func = function()
                ToggleClothing({ 'Vest' })
            end,
            Sprite = 'vest',
            Desc = 'Take your vest off/on',
            Button = 14,
            Name = 'Vest'
        },
        hair = {
            Func = function()
                ToggleClothing({ 'Hair' })
            end,
            Sprite = 'hair',
            Desc = 'Put your hair up/down',
            Button = 7,
            Name = 'Hair'
        },
        hat = {
            Func = function()
                ToggleProps({ 'Hat' })
            end,
            Sprite = 'hat',
            Desc = 'Take your hat off/on',
            Button = 4,
            Name = 'Hat'
        },
        glasses = {
            Func = function()
                ToggleProps({ 'Glasses' })
            end,
            Sprite = 'glasses',
            Desc = 'Take your glasses off/on',
            Button = 9,
            Name = 'Glasses'
        },
        ear = {
            Func = function()
                ToggleProps({ 'Ear' })
            end,
            Sprite = 'ear',
            Desc = 'Take your ear accessory off/on',
            Button = 10,
            Name = 'Ear'
        },
        neck = {
            Func = function()
                ToggleClothing({ 'Neck' })
            end,
            Sprite = 'neck',
            Desc = 'Take your neck accessory off/on',
            Button = 11,
            Name = 'Neck'
        },
        watch = {
            Func = function()
                ToggleProps({ 'Watch' })
            end,
            Sprite = 'watch',
            Desc = 'Take your watch off/on',
            Button = 12,
            Name = 'Watch',
            Rotation = 5.0
        },
        bracelet = {
            Func = function()
                ToggleProps({ 'Bracelet' })
            end,
            Sprite = 'bracelet',
            Desc = 'Take your bracelet off/on',
            Button = 13,
            Name = 'Bracelet'
        },
        mask = {
            Func = function()
                ToggleClothing({ 'Mask' })
            end,
            Sprite = 'mask',
            Desc = 'Take your mask off/on',
            Button = 6,
            Name = 'Mask'
        },

        pants = {
            Func = function()
                ToggleClothing({ 'Pants', true })
            end,
            Sprite = 'pants',
            Desc = 'Take your pants off/on',
            Name = 'Pants',
            OffsetX = -0.04,
            OffsetY = 0.0
        },
        shirt = {
            Func = function()
                ToggleClothing({ 'Shirt', true })
            end,
            Sprite = 'shirt',
            Desc = 'Take your shirt off/on',
            Name = 'shirt',
            OffsetX = 0.04,
            OffsetY = 0.0
        },
        reset = {
            Func = function()
                if not ResetClothing(true) then
                    Notify('Nothing To Reset', 'error')
                end
            end,
            Sprite = 'reset',
            Desc = 'Revert everything back to normal',
            Name = 'reset',
            OffsetX = 0.12,
            OffsetY = 0.2,
            Rotate = true
        },
        bagoff = {
            Func = function()
                ToggleClothing({ 'Bagoff', true })
            end,
            Sprite = 'bagoff',
            SpriteFunc = function()
                local Bag = GetPedDrawableVariation(cache.ped, 5)
                local BagOff = LastEquipped['Bagoff']
                if LastEquipped['Bagoff'] then
                    if bags[BagOff.Drawable] then
                        return 'bagoff'
                    else
                        return 'paraoff'
                    end
                end
                if Bag ~= 0 then
                    if bags[Bag] then
                        return 'bagoff'
                    else
                        return 'paraoff'
                    end
                else
                    return false
                end
            end,
            Desc = 'Take your bag off/on',
            Name = 'bagoff',
            OffsetX = -0.12,
            OffsetY = 0.2
        }
    }
}
