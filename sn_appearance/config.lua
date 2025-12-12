Config = {}

Config.debug = false
Config.lang = 'en' -- en, es
Config.interactType = 'key' --Options: key, radialmenu, target
Config.keyToOpen = 38 -- 38 = E
Config.disablePropFalling = true -- Prevents clothing props from falling off when punched
Config.allowAnimalPeds = false -- If true animal peds will show up in the pedmenu
Config.invincibleInMenu = true -- While changing clothes the player cant get hurt
Config.stylistOption = true -- Allow players to change other players outfits using 3rd eye
Config.adminOutfits = true -- For Group Lockers If false job lockers will use job_outfits.lua only, If true you can a minmum rank for people to be allowed to make their own in the menu
Config.disableTattooSystem = false -- Disables the built in tattoo system and fades
Config.newCharacterCoords = vector4(-265.4, -947.32, 70.03, 158.14)
Config.autoSql = true

Config.devMode = 'clothing_perms' -- The perms needed to enable the developer options ingame
--add_ace identifier clothing_perms allow # For a single person
--add_ace group.admin clothing_perms allow # For all admins

Config.maxFaces = 45 -- This is for mp faces if you have a clothing pack that adds more just add more here

Config.settings = {
    color = {allowEdit = true}, -- default is set in the cfg: setr skeletonnetworks:primaryColor [157, 96, 255]
    blur = {allowEdit = true, default=true},
    tilt = {allowEdit = true, default=true},
}

Config.outfitbag = {
    model = 'prop_cs_heist_bag_02',
    item = 'outfitbag',
    fullChangeDuration = 8, -- in secounds
}

Config.commnads = {
    reloadskin = {
        enabled = true,
        cooldown = 5, -- In seconds
        command = 'reloadskin',
        help = 'Reload Player Appearance'
    },
    clearstuckprops = {
        enabled = true,
        command = 'clearstuckprops',
        help = 'Clear Stuck Props On Player'
    },
    pedmenu = { --/pedmenu [id] to give a player the ped menu
        enabled = true,
        command = 'pedmenu',
        help = {
            main = 'Clothing Menu',
            id = 'Player ID'
        },
        permsNeeded = 'group.admin'
    },
    editplayer = { --/editplayer [id] to edit a player
        enabled = true,
        command = 'editplayer',
        help = {
            main = 'Edit Player',
            id = 'Player ID'
        },
        permsNeeded = 'group.admin'
    },
    startupclothing = { -- For generating all clothing images
        enabled = true,
        command = 'startupclothing',
        help = {
            main = 'Generate All Clothing Images',
            model = 'Model (optional only for this model)',
        },
        permsNeeded = 'group.admin'
    },
    scclothing = { -- For generating specific clothing images
        enabled = true,
        command = 'scclothing',
        help = {
            main = 'Generate Clothing Images',
            model = 'Model',
            clothingID = 'Clothing ID',
            startAt = 'Start At (leave blank to do all)',
            endAt = 'End At (leave blank to only do one)',
        },
        permsNeeded = 'group.admin'
    },
    scpeds = { -- For generating ped images
        enabled = true,
        command = 'scpedmodel',
        help = {
            main = 'Generate Ped Images',
            model = 'Model (leave blank if you want to generate images for all models)',
        },
        permsNeeded = 'group.admin'
    },
    sctattoos = { -- For generating tattoo images
        enabled = true,
        command = 'sctattoo',
        help = {
            main = 'Generate Tattoo Images',
            file = 'Json File (leave blank if you want to generate images for all files)',
        },
        permsNeeded = 'group.admin'
    },
}

local gameBuild = GetGameBuildNumber()
Config.tattoos = {
    'mpairraces_overlays',
    'mpbeach_overlays',
    'mpbiker_overlays',
    'mpbusiness_overlays',
    'mpchristmas2017_overlays',
    'mpchristmas2018_overlays',
    'mpchristmas2_overlays',
    'mpgunrunning_overlays',
    'mphipster_overlays',
    'mpimportexport_overlays',
    'mplowrider2_overlays',
    'mplowrider_overlays',
    'mpluxe2_overlays',
    'mpluxe_overlays',
    'mpsmuggler_overlays',
    'mpstunt_overlays',
    'multiplayer_overlays',
    gameBuild >= 1737 and 'mpvinewood_overlays' or nil,
    gameBuild >= 1868 and 'mpheist3_overlays' or nil,
    gameBuild >= 2189 and 'mpheist4_overlays' or nil,
    gameBuild >= 2545 and 'mpsecurity_overlays' or nil,
    gameBuild >= 2699 and 'mpsum2_overlays' or nil,
    gameBuild >= 2802 and 'mpchristmas3_overlays' or nil,
}

Config.styles = {
    clothing = {
        label = 'Clothing Store',
        model = `s_f_y_shop_low`,
        categories = { 'clothing', 'accessories', 'outfits' },
        charge = 10,
        blip = {
            label = 'Clothing Store',
            sprite = 73,
            color = 0,
            size = 0.6,
        }
    },
    barber = {
        label = 'Barber Shop',
        model = `s_f_m_fembarber`,
        categories = { 'hair', 'makeup', 'nails'}, --'pericings'
        charge = 10,
        blip = {
            label = 'Barber Shop',
            sprite = 71,
            color = 0,
            size = 0.6,
        }
    },
    tattoo = {
        label = 'Tattoo Shop',
        model = `U_M_Y_Tattoo_01`,
        categories = { 'tattoos' },
        charge = 10,
        blip = {
            label = 'Tattoo Shop',
            sprite = 75,
            color = 0,
            size = 0.6,
        }
    },
    surgeon = {
        label = 'Surgeon',
        model = `s_m_m_doctor_01`,
        categories = { 'peds', 'face', 'faceFeatures', 'skin' },
        charge = 10,
        blip = {
            label = 'Surgeon',
            sprite = 102,
            color = 0,
            size = 0.6,
        }
    },
    locker = {
        label = 'Locker',
        model = `s_f_y_shop_low`,
        categories = {'lockeroutfits', 'outfits'},
        type = 'job', -- job or gang default is gang
        noCamera = true,
        noPed = true, --Disables ped for this style means you need to third eye the location not a ped(you only need this if you are using target)
        charge = 0,
    },
    outfitMenu = {
        label = 'Outfits',
        categories = {'outfits'},
        noCamera = true,
        noPed = true, --Disables ped for this style means you need to third eye the location not a ped(you only need this if you are using target)
        charge = 0,
    },
    pedmenu = {
        label = 'Ped Menu',
        categories = { 'peds', 'face', 'faceFeatures', 'skin', 'hair', 'makeup', 'clothing', 'accessories', 'outfits'},
        charge = 0,
    },
}

Config.startupClothing = {
    male = {
        model = 'mp_m_freemode_01',
        components = {
            {
                component_id = 0, -- Face
                drawable = 0,
                texture = 0
            },
            {
                component_id = 1, -- Mask
                drawable = 0,
                texture = 0
            },
            {
                component_id = 2, -- Hair
                drawable = 0,
                texture = 0
            },
            {
                component_id = 3, -- Upper Body
                drawable = 0,
                texture = 0
            },
            {
                component_id = 4, -- Lower Body
                drawable = 0,
                texture = 0
            },
            {
                component_id = 5, -- Bag
                drawable = 0,
                texture = 0
            },
            {
                component_id = 6, -- Shoes
                drawable = 0,
                texture = 0
            },
            {
                component_id = 7, -- Scarf & Chains
                drawable = 0,
                texture = 0
            },
            {
                component_id = 8, -- Shirt
                drawable = 0,
                texture = 0
            },
            {
                component_id = 9, -- Body Armor
                drawable = 0,
                texture = 0
            },
            {
                component_id = 10, -- Decals
                drawable = 0,
                texture = 0
            },
            {
                component_id = 11, -- Jacket
                drawable = 0,
                texture = 0
            }
        },
        props = {
            {
                prop_id = 0, -- Hat
                drawable = -1,
                texture = -1
            },
            {
                prop_id = 1, -- Glasses
                drawable = -1,
                texture = -1
            },
            {
                prop_id = 2, -- Ear
                drawable = -1,
                texture = -1
            },
            {
                prop_id = 6, -- Watch
                drawable = -1,
                texture = -1
            },
            {
                prop_id = 7, -- Bracelet
                drawable = -1,
                texture = -1
            }
        },
        hair = {
            color = 0,
            highlight = 0,
            style = 0,
            texture = 0
        }
    },
    female = {
        model = 'mp_f_freemode_01',
        components = {
            {
                component_id = 0, -- Face
                drawable = 0,
                texture = 0
            },
            {
                component_id = 1, -- Mask
                drawable = 0,
                texture = 0
            },
            {
                component_id = 2, -- Hair
                drawable = 0,
                texture = 0
            },
            {
                component_id = 3, -- Upper Body
                drawable = 0,
                texture = 0
            },
            {
                component_id = 4, -- Lower Body
                drawable = 0,
                texture = 0
            },
            {
                component_id = 5, -- Bag
                drawable = 0,
                texture = 0
            },
            {
                component_id = 6, -- Shoes
                drawable = 0,
                texture = 0
            },
            {
                component_id = 7, -- Scarf & Chains
                drawable = 0,
                texture = 0
            },
            {
                component_id = 8, -- Shirt
                drawable = 0,
                texture = 0
            },
            {
                component_id = 9, -- Body Armor
                drawable = 0,
                texture = 0
            },
            {
                component_id = 10, -- Decals
                drawable = 0,
                texture = 0
            },
            {
                component_id = 11, -- Jacket
                drawable = 0,
                texture = 0
            }
        },
        props = {
            {
                prop_id = 0, -- Hat
                drawable = -1,
                texture = -1
            },
            {
                prop_id = 1, -- Glasses
                drawable = -1,
                texture = -1
            },
            {
                prop_id = 2, -- Ear
                drawable = -1,
                texture = -1
            },
            {
                prop_id = 6, -- Watch
                drawable = -1,
                texture = -1
            },
            {
                prop_id = 7, -- Bracelet
                drawable = -1,
                texture = -1
            }
        },
        hair = {
            color = 0,
            highlight = 0,
            style = 0,
            texture = 0
        }
    }
}

Config.Naked = {
    [`mp_m_freemode_01`] = {
        head = {
            {
                component_id = 1,
                drawable = 0,
                texture = 0
            }
        },
        jacket = {
            {
                component_id = 11,
                drawable = 15,
                texture = 0
            },
            {
                component_id = 3,
                drawable = 15,
                texture = 0
            },
            {
                component_id = 9,
                drawable = 0,
                texture = 0
            }
        },
        shirt = {
            {
                component_id = 8,
                drawable = 15,
                texture = 0
            }
        },
        pants = {
            {
                component_id = 4,
                drawable = 21,
                texture = 0
            }
        },
        shoes = {
            {
                component_id = 6,
                drawable = 34,
                texture = 0
            }
        }
    },
    [`mp_f_freemode_01`] = {
        head = {
            {
                component_id = 1,
                drawable = 0,
                texture = 0
            }
        },
        jacket = {
            {
                component_id = 11,
                drawable = 15,
                texture = 0
            },
            {
                component_id = 3,
                drawable = 15,
                texture = 0
            },
            {
                component_id = 9,
                drawable = 0,
                texture = 0
            }
        },
        shirt = {
            {
                component_id = 8,
                drawable = 14,
                texture = 0
            }
        },
        pants = {
            {
                component_id = 4,
                drawable = 15,
                texture = 0
            }
        },
        shoes = {
            {
                component_id = 6,
                drawable = 35,
                texture = 0
            }
        }
    }
}