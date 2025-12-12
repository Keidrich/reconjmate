cfg.searchRewards = {
    ['lowend'] = {
        emptyChance = 5,               -- %
        itemCount = { 1, 3 },          -- number | table  -- {1, 10} = Random amount between 1 and 10
        items = {
            money = {                  -- do not change "money" text -- if you don't want money to come out, put it in the comment line
                type = 'black_money',  -- cash, black_money
                chance = 90,
                amount = { 108, 132 }, -- 20% increase from original {90, 110}
            },
            ['kevlar'] = {
                label = 'Kevlar',
                chance = 50,
                amount = { 6, 8 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['empty_baggies'] = {
                label = 'Empty Baggies',
                chance = 50,
                amount = { 6, 10 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['lighter'] = {
                label = 'Lighter',
                chance = 50,
                amount = { 1, 2 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['ammo-9'] = {
                label = 'Ammo-9',
                chance = 50,
                amount = 6, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['rolex'] = {
                label = 'rolex',
                chance = 50,
                amount = 2, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['bobby_pin'] = {
                label = 'Bobbypin',
                chance = 50,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['hack_usb'] = {
                label = 'Hacking USB',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['hack_usb_blueprint'] = {
                label = 'Hacking USB Blueprint',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['expertlockpick'] = {
                label = 'Expert Lockpick',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
        },
    },
    ['midend'] = {
        emptyChance = 5,               -- %
        itemCount = { 1, 3 },          -- number | table  -- {1, 10} = Random amount between 1 and 10
        items = {
            money = {                  -- do not change "money" text -- if you don't want money to come out, put it in the comment line
                type = 'black_money',  -- cash, black_money
                chance = 90,
                amount = { 108, 132 }, -- 20% increase from original {90, 110}
            },
            ['kevlar'] = {
                label = 'Kevlar',
                chance = 50,
                amount = { 6, 8 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['empty_baggies'] = {
                label = 'Empty Baggies',
                chance = 50,
                amount = { 6, 10 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['lighter'] = {
                label = 'Lighter',
                chance = 50,
                amount = { 1, 2 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['ammo-9'] = {
                label = 'Ammo-9',
                chance = 50,
                amount = 3, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['rolex'] = {
                label = 'rolex',
                chance = 50,
                amount = 2, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['bobby_pin'] = {
                label = 'Bobbypin',
                chance = 50,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['hack_usb'] = {
                label = 'Hacking USB',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['hack_usb_blueprint'] = {
                label = 'Hacking USB Blueprint',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['expertlockpick'] = {
                label = 'Expert Lockpick',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
        },
    },
    ['highend'] = {
        emptyChance = 5,               -- %
        itemCount = { 1, 3 },          -- number | table  -- {1, 10} = Random amount between 1 and 10
        items = {
            money = {                  -- do not change "money" text -- if you don't want money to come out, put it in the comment line
                type = 'black_money',  -- cash, black_money
                chance = 90,
                amount = { 108, 132 }, -- 20% increase from original {90, 110}
            },
            ['kevlar'] = {
                label = 'Kevlar',
                chance = 50,
                amount = { 6, 8 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['empty_baggies'] = {
                label = 'Empty Baggies',
                chance = 50,
                amount = { 6, 10 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['lighter'] = {
                label = 'Lighter',
                chance = 50,
                amount = { 1, 2 }, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['ammo-9'] = {
                label = 'Ammo-9',
                chance = 50,
                amount = 3, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['rolex'] = {
                label = 'rolex',
                chance = 50,
                amount = 2, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['bobby_pin'] = {
                label = 'Bobbypin',
                chance = 50,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['hack_usb'] = {
                label = 'Hacking USB',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['hack_usb_blueprint'] = {
                label = 'Hacking USB Blueprint',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
            ['expertlockpick'] = {
                label = 'Expert Lockpick',
                chance = 25,
                amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
            },
        },
    },
}

cfg.safeRewards = {
    emptyChance = 0,         -- %
    itemCount = 2,           -- number | table  -- {1, 10} = Random amount between 1 and 10
    items = {
        money = {            -- do not change "money" text -- if you don't want money to come out, put it in the comment line
            type = 'black_money', -- cash, black_money
            chance = 100,
            amount = { 2420, 3080 }, -- 10% increase from original {2200, 2800}
        },
        ['largedrill_blueprint'] = {
            label = 'Drill Blueprint',
            chance = 50,
            amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
        },
        ['45ammo_blueprint'] = {
            label = '45 Ammo Blueprint',
            chance = 50,
            amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
        },
        ['x45_blueprint'] = {
            label = 'x45 Pistol Blueprint',
            chance = 50,
            amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
        },
        ['hack_usb_blueprint'] = {
            label = 'Hack USB',
            chance = 20,
            amount = 1, -- number | table  -- {1, 10} = Random amount between 1 and 10
        },
        ['kevlar'] = {
            label = 'Kevlar',
            chance = 50,
            amount = 35, -- number | table  -- {1, 10} = Random amount between 1 and 10
        },
    },
}

cfg.carriableItems = {
    ['stolen_micro_02'] = {
        model = `prop_micro_02`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
            -- flag = 49,
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0063404518340349, -0.107253988783, -0.016921014068666),
            rot = vec3(0, 0, 0),
        },
    },
    ['stolen_vcr_01'] = {
        model = `prop_vcr_01`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(-0.017711621272042, -0.023799140492424, 0.011062572575624),
            rot = vec3(42.988364654139, -0.038868396109817, -1.3741033988058),
        },
    },
    ['stolen_tv_03'] = {
        model = `prop_tv_03`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0068133882765551, -0.26923079295446, 0.094674520289351),
            rot = vec3(33.451994038716, 0, 0),
        },
    },
    ['stolen_tv_flat_03'] = {
        model = `prop_tv_flat_03`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0, -0.10031812753771, -0.080695924752705),
            rot = vec3(-36.381890860157, 0, 0),
        },
    },
    ['stolen_console_01'] = {
        model = `prop_console_01`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0052793888123688, -0.039029825946311, -0.066810503055963),
            rot = vec3(33.524147525433, 0, 0),
        },
    },
    ['stolen_mp3_dock'] = {
        model = `prop_mp3_dock`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0087837071675949, -0.080335833480176, -0.10850030986718),
            rot = vec3(-1.8577946387754, 0, 0),
        },
    },
    ['stolen_kettle_01'] = {
        model = `prop_kettle_01`,
        placement = {
            bone = 28422,
            pos = vec3(0.24233163838244, -0.076910787800367, -0.075885094592554),
            rot = vec3(43.324080415683, -18.755255500489, 179.12572481256),
        },
    },
    ['stolen_toaster_01'] = {
        model = `prop_toaster_01`,
        placement = {
            bone = 28422,
            pos = vec3(0.2378402670754, -0.074801804514561, -0.019898325285959),
            rot = vec3(-95.280885660403, 7.0883151483302, 94.621716111995),
        },
    },
    ['stolen_toaster_02'] = {
        model = `prop_toaster_02`,
        placement = {
            bone = 28422,
            pos = vec3(0.2378402670754, -0.074801804514561, -0.019898325285959),
            rot = vec3(-95.280885660403, 7.0883151483302, 94.621716111995),
        },
    },
    ['stolen_boombox_01'] = {
        model = `prop_boombox_01`,
        placement = {
            bone = 28422,
            pos = vec3(0.22941293699841, 0.0046768200357765, -0.0482558869482),
            rot = vec3(-24.149280356908, -59.651434961567, 70.685257307293),
        },
    },
    ['stolen_laptop_01a'] = {
        model = `reh_prop_reh_laptop_01a`,
        placement = {
            bone = 28422,
            pos = vec3(0.062896867689233, 0.018684789966728, -0.044129701210051),
            rot = vec3(79.868767234006, -61.340532212356, 40.920106595931),
        },
    },
    ['stolen_tv_flat_01'] = {
        model = `prop_tv_flat_01`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0, -0.1280794435019, 0.0),
            rot = vec3(-10.522371226893, 0, 0),
        },
    },
    ['stolen_telescope_01'] = {
        model = `prop_t_telescope_01b`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.069877866731417, 0.030560775577089, -0.36213247796738),
            rot = vec3(60.977819952148, 60.704080178552, -94.416423269831),
        },
    },
    ['stolen_mixer_01'] = {
        model = `v_res_tre_mixer`,
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.01209219900079, -0.082938890964221, 0.021882981710335),
            rot = vec3(0, 0, 77.126229240448),
        },
    },
    ['stolen_kscales_01'] = {
        model = `v_res_m_kscales`,
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(-0.045520644482394, -0.066235495951816, -0.1843814431266),
            rot = vec3(5.5521037859531, -3.5152145562586, 89.900772201822),
        },
    },
    ['stolen_printer_01'] = {
        model = `prop_printer_01`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.002950702899625, -0.11225780171895, -0.17594187037278),
            rot = vec3(0, 0, 0),
        },
    },
    ['stolen_monitor_01'] = {
        model = `prop_monitor_w_large`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0, -0.064118627564016, -0.29704807124601),
            rot = vec3(0, 0, -4.724380419476),
        },
    },
    ['stolen_mmaudio_01'] = {
        model = `v_res_mm_audio`,
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0087837071675949, -0.080335833480176, -0.20850030986718),
            rot = vec3(-1.8577946387754, 0, 0),
        },
    },
    ['stolen_tapeplayer_01'] = {
        model = `prop_tapeplayer_01`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0, -0.10031812753771, -0.080695924752705),
            rot = vec3(-36.381890860157, 0, 0),
        },
    },
    ['stolen_hairdryer_01'] = {
        model = `v_club_vuhairdryer`,
        placement = {
            bone = 28422,
            pos = vec3(0.2, 0.2, 0.0),
            rot = vec3(0.0, -0.0, 0.0),
        },
    },
    ['stolen_micro_01'] = {
        model = `prop_micro_01`,
        block = {
            running = true,
            jumping = true,
        },
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.0063404518340349, -0.107253988783, -0.096921014068666),
            rot = vec3(0, 0, 0),
        },
    },
    ['stolen_coffemac_02'] = {
        model = `prop_coffee_mac_02`,
        anim = {
            dict = 'anim@heists@box_carry@',
            clip = 'idle',
        },
        placement = {
            bone = 28422,
            pos = vec3(0.021629391576425, -0.030711222032259, 0.05624671585963),
            rot = vec3(0, 0, 83.894662268879),
        },
    },
}
