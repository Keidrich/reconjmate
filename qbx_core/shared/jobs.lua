---Job names must be lower case (top level table key)
---@type table<string, Job>
return {
    ['unemployed'] = {
        label = 'Civilian',
        defaultDuty = true,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Freelancer', payment = 10 },
        },
    },

    ['police'] = {
        label = 'LSPD',
        type = 'leo',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Cadet', payment = 1430 },             -- 5.7k/hr
            [1] = { name = 'Officer', payment = 1560 },           -- 6.2k/hr
            [2] = { name = 'Senior Officer', payment = 1625 },    -- 6.5k/hr
            [3] = { name = 'Corporal', payment = 1690 },          -- 6.8k/hr
            [4] = { name = 'Sergeant', isboss = true, payment = 1755 },      -- 7.0k/hr
            [5] = { name = 'Lieutenant', isboss = true, payment = 1885 },    -- 7.5k/hr
            [6] = { name = 'Captain', isboss = true, payment = 2015 },       -- 8.1k/hr
            [7] = { name = 'Assistant Chief', isboss = true, bankAuth = true, payment = 2145 }, -- 8.6k/hr
            [8] = { name = 'Chief', isboss = true, bankAuth = true, payment = 2275 },           -- 9.1k/hr
            [9] = { name = 'Commissioner', isboss = true, bankAuth = true, payment = 2470 },    -- 9.9k/hr
        },
    },

    ['doj'] = {
        label = 'Department of Justice',
        defaultDuty = true,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Paralegal', payment = 1560 },        -- 6.2k/hr
            [1] = { name = 'Public Defender', payment = 1690 },  -- 6.8k/hr
            [2] = { name = 'State Attorney', payment = 1820 },   -- 7.3k/hr
            [3] = { name = 'Justice', payment = 1950 },          -- 7.8k/hr
            [4] = { name = 'Chief Justice', isboss = true, bankAuth = true, payment = 2210 }, -- 8.8k/hr
        },
    },

    ['ambulance'] = {
        label = 'EMS',
        type = 'ems',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'EMT', payment = 1430 },         -- 5.7k/hr
            [1] = { name = 'EMS', payment = 1560 },         -- 6.2k/hr
            [2] = { name = 'Paramedic', payment = 1690 },   -- 6.8k/hr
            [3] = { name = 'Doctor', payment = 1820 },      -- 7.3k/hr
            [4] = { name = 'Admin Surgery', isboss = true, payment = 1950 }, -- 7.8k/hr
            [5] = { name = 'Assistant Chief', isboss = true, payment = 2080 }, -- 8.3k/hr
            [6] = { name = 'Chief', isboss = true, payment = 2210 },          -- 8.8k/hr
            [7] = { name = 'Commissioner', isboss = true, bankAuth = true, payment = 2340 }, -- 9.4k/hr
        },
    },

    ['realestate'] = {
        label = 'Realtor',
        defaultDuty = true,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Intern', payment = 1170 },      -- 4.7k/hr
            [1] = { name = 'Agent', payment = 1300 },       -- 5.2k/hr
            [2] = { name = 'Broker', isboss = true, payment = 1430 },   -- 5.7k/hr
            [3] = { name = 'Manager', isboss = true, payment = 1560 },  -- 6.2k/hr
            [4] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1690 }, -- 6.8k/hr
        },
    },

    ['bennys'] = {
        label = 'Bennys',
        type = 'mechanic',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Porter', payment = 1170 },      -- 4.7k/hr
            [1] = { name = 'Trainee', payment = 1235 },     -- 4.9k/hr
            [2] = { name = 'Mechanic', payment = 1300 },    -- 5.2k/hr
            [3] = { name = 'Senior Mechanic', payment = 1365 }, -- 5.5k/hr
            [4] = { name = 'Shop Foreman', payment = 1430 },    -- 5.7k/hr
            [5] = { name = 'Shop Manager', isboss = true, bankAuth = false, payment = 1495 }, -- 6.0k/hr
            [6] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1625 },       -- 6.5k/hr
        },
    },

    ['autoexotics'] = {
        label = 'Auto Exotics',
        type = 'mechanic',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Porter', payment = 1170 },      -- 4.7k/hr
            [1] = { name = 'Trainee', payment = 1235 },     -- 4.9k/hr
            [2] = { name = 'Mechanic', payment = 1300 },    -- 5.2k/hr
            [3] = { name = 'Senior Mechanic', payment = 1365 }, -- 5.5k/hr
            [4] = { name = 'Shop Foreman', payment = 1430 },    -- 5.7k/hr
            [5] = { name = 'Shop Manager', isboss = true, bankAuth = false, payment = 1495 }, -- 6.0k/hr
            [6] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1625 },       -- 6.5k/hr
        },
    },

    ['snrbuns'] = {
        label = 'Snr. Buns',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Cashier', payment = 1105 },     -- 4.4k/hr
            [1] = { name = 'Chef', payment = 1170 },        -- 4.7k/hr
            [2] = { name = 'Human Resources', isboss = true, payment = 1235 }, -- 4.9k/hr
            [3] = { name = 'Assistant Manager', isboss = true, payment = 1300 }, -- 5.2k/hr
            [4] = { name = 'Manager', isboss = true, payment = 1365 },          -- 5.5k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1430 }, -- 5.7k/hr
        },
    },

    ['smoothie_vendor'] = {
        label = 'Smoothie King',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Cashier', payment = 1105 },     -- 4.4k/hr
            [1] = { name = 'Chef', payment = 1170 },        -- 4.7k/hr
            [2] = { name = 'Human Resources', isboss = true, payment = 1235 }, -- 4.9k/hr
            [3] = { name = 'Assistant Manager', isboss = true, payment = 1300 }, -- 5.2k/hr
            [4] = { name = 'Manager', isboss = true, payment = 1365 },          -- 5.5k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1430 }, -- 5.7k/hr
        },
    },

    ['taco_vendor'] = {
        label = 'Taco Vendor',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Cashier', payment = 1105 },     -- 4.4k/hr
            [1] = { name = 'Chef', payment = 1170 },        -- 4.7k/hr
            [2] = { name = 'Human Resources', isboss = true, payment = 1235 }, -- 4.9k/hr
            [3] = { name = 'Assistant Manager', isboss = true, payment = 1300 }, -- 5.2k/hr
            [4] = { name = 'Manager', isboss = true, payment = 1365 },          -- 5.5k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1430 }, -- 5.7k/hr
        },
    },

    ['sushi_vendor'] = {
        label = 'Sushi Vendor',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Cashier', payment = 1105 },     -- 4.4k/hr
            [1] = { name = 'Chef', payment = 1170 },        -- 4.7k/hr
            [2] = { name = 'Human Resources', isboss = true, payment = 1235 }, -- 4.9k/hr
            [3] = { name = 'Assistant Manager', isboss = true, payment = 1300 }, -- 5.2k/hr
            [4] = { name = 'Manager', isboss = true, payment = 1365 },          -- 5.5k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1430 }, -- 5.7k/hr
        },
    },

    ['pizza_vendor'] = {
        label = 'Pizza Vendor',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Cashier', payment = 1105 },     -- 4.4k/hr
            [1] = { name = 'Chef', payment = 1170 },        -- 4.7k/hr
            [2] = { name = 'Human Resources', isboss = true, payment = 1235 }, -- 4.9k/hr
            [3] = { name = 'Assistant Manager', isboss = true, payment = 1300 }, -- 5.2k/hr
            [4] = { name = 'Manager', isboss = true, payment = 1365 },          -- 5.5k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1430 }, -- 5.7k/hr
        },
    },

    ['lonewolf'] = {
        label = 'Lonewolf Records',
        type = 'studio',
        defaultDuty = true,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Employee', payment = 260 },   -- 1.0k/hr
            [1] = { name = 'Producer', payment = 390 },   -- 1.6k/hr
            [2] = { name = 'Artist', payment = 520 },     -- 2.1k/hr
            [3] = { name = 'A&R', payment = 650 },        -- 2.6k/hr
            [4] = { name = 'COO', payment = 780 },        -- 3.1k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 975 }, -- 3.9k/hr
        },
    },

    ['bahamamamas'] = {
        label = 'Bahama Mamas',
        type = 'nightclub',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Dancer', payment = 1105 },            -- 4.4k/hr
            [1] = { name = 'Security', payment = 1170 },         -- 4.7k/hr
            [2] = { name = 'Bartender', payment = 1235 }, -- 4.9k/hr
            [3] = { name = 'Shift Manager', payment = 1300 },                -- 5.2k/hr
            [4] = { name = 'Manager', isboss = true, payment = 1430 }, -- 5.7k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1560 }, -- 6.2k/hr
        },
    },

    ['vanillaunicorn'] = {
        label = 'Vanilla Unicorn',
        type = 'nightclub',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Dancer', payment = 1105 },            -- 4.4k/hr
            [1] = { name = 'Security', payment = 1170 },         -- 4.7k/hr
            [2] = { name = 'Bartender', payment = 1235 }, -- 4.9k/hr
            [3] = { name = 'Shift Manager', payment = 1300 },                -- 5.2k/hr
            [4] = { name = 'Manager', isboss = true, payment = 1430 }, -- 5.7k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1560 }, -- 6.2k/hr
        },
    },

    ['blockbudz'] = {
        label = 'Block Budz',
        type = 'weedshop',
        defaultDuty = false,
        offDutyPay = false,
        grades = {
            [0] = { name = 'Trainee', payment = 1105 },            -- 4.4k/hr
            [1] = { name = 'Budtender', payment = 1170 },         -- 4.7k/hr
            [2] = { name = 'Senior Budtender', payment = 1235 }, -- 4.9k/hr
            [3] = { name = 'Manager', payment = 1300 },                -- 5.2k/hr
            [4] = { name = 'CEO', isboss = true, payment = 1430 }, -- 5.7k/hr
            [5] = { name = 'Owner', isboss = true, bankAuth = true, payment = 1560 }, -- 6.2k/hr
        },
    },
}
