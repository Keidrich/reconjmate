Config = {}

Locale.LoadLocale('en') -- Load the locale language, if available. You can change 'en' to any other available language in the locales folder.

Config.Debug = false -- true/false the debug for polyzones (in regards to the duty zones)

-- How long (in seconds) bonus and message notifications persist before expiring.
Config.NotificationDuration = 259200 -- 72h (in seconds)

-- You can disable the multijob system and only have a boss menu if you wish. It's heavily recommended to keep this as true.
-- If false, messages and bonuses will be disabled.
Config.Multijob = {
    enable = true, -- true/false
    jobsLimit = { enable = true, amount = 2, notify = true } -- if enabled, limits the amount of jobs that player can have in their multijob. If disabled, infinite. notify true = send player notification if they get a new job but they've already reached max.
}

-- Enable or disable the messages menu (if false, you can't send messages to bosses and bosses can't send messages to you)
Config.EnableMessages = {
    enable = false, -- true/false the messaing system as a whole
    enableMessagesToBoss = true, -- true/false the ability for employees to send the bosses messages.
    enableMessagesToEmployees = true, -- true/false the ability for bosses to send messages to employees.
}

-- Enable or disable the bonus system (bosses can give in-game currency bonuses to employees)
Config.EnableBonuses = true -- true/false the ability for bosses to send bonuses to employees

-- Auto-assign job on hire; if false, only saves to savedJobs (so the player will have the job they were hired for available in their multijob menu)
-- if true, saves to savedJobs as well as sets the current job of the player directly (e.g. when they do /job they'll be that job immediately)
Config.SetJobOnHire = true -- true/false 

-- Setup a command and optionally a keybind to open the multijob menu. If Config.EnableMultijob is false, then you can ignore this.
Config.Command = {
    -- the chat command to open your jobs menu
    name       = 'multijob',  

    -- whether to also register a key-mapping for it
    keybind    = {
        enabled = true,      -- set false to disable keybind entirely
        key     = 'F5'       -- any valid FiveM key string: 'F2', 'F5', 'INSERT', etc.
    }
}

-- Icons for the target options to toggle duty and open the boss menu.
Config.TargetIcons = {
    duty = 'fa-solid fa-briefcase',
    boss = 'fa-solid fa-users-gear'
}

Config.UseSociety = {
    -- Use built-in society accounting (via this resource’s exports and the boss-menu UI). Doesn't link to anything external, all handled in-resource.
    -- When useCustomLogic = true, bypass built-in handling in favor of your own logic (e.g., Renewed-Banking, fd_banking etc.).
    -- Note: To have external transactions appear in the boss menu’s transaction log, implement the transactionLog export to other resources (see docs).

    -- If you don't want the society to be handled AT ALL through my resource, then simply setting enable to false will suffice.
    -- Do note, that disabling society entirely will result in stuff such as the bonuses and weekly goal bonuses not working.
    enable = true,  -- when true: shows society accounting in boss menu; when false: disables it entirely
    useCustomLogic = true, -- when true: calls your custom deposit/withdraw/getBalance below; when false: uses internal methods

    -- === CUSTOM BALANCE FUNCTIONS BELOW ===
    -- if useCustomLogic is true, you can implement your own deposit/withdraw/getBalance functions here.

    --- Deposit into a society account using Renewed-Banking.
    --- @param source     number  The boss’s server ID performing the deposit.
    --- @param jobName    string  The society/job key (e.g. "police").
    --- @param amount     number  Amount to deposit (must be > 0).
    --- @param moneyType  string  "cash" or "bank".  (not used here, since Renewed-Banking tracks bank accounts)
    --- @return number|false      New balance on success, or false on error.
    deposit = function(source, jobName, amount, moneyType)
        if exports.fd_banking:AddMoney(jobName, amount) then
            local newBalance = exports.fd_banking:GetAccount(jobName)
            return newBalance or false
        end
        return false
    end,

    --- Withdraw from a society account using Renewed-Banking.
    --- @param source     number  The boss’s server ID performing the withdrawal.
    --- @param jobName    string  The society/job key (e.g. "police").
    --- @param amount     number  Amount to withdraw (must be > 0).
    --- @param moneyType  string  "cash" or "bank".  (not used here)
    --- @return number|false      New balance on success, or false on error.
    withdraw = function(source, jobName, amount, moneyType)
        if exports.fd_banking:RemoveMoney(jobName, amount) then
            local newBalance = exports.fd_banking:GetAccount(jobName)
            return newBalance or false
        end
        return false
    end,

    --- Get the current society balance via Renewed-Banking.
    --- @param source  number  The boss’s server ID requesting balance.
    --- @param jobName string  The society/job key (e.g. "police").
    --- @return number|false    Current balance, or false if error.
    getBalance = function(source, jobName)
        local balance = exports.fd_banking:GetAccount(jobName)
        if balance then
            return balance
        end
        return false
    end,
}

-- Definition of each available job: its map icon, pay scales by grade, and human-readable grade labels.
-- So on qb-core for example, you'd effectively copy/mimic the entries from the shared/jobs.lua file here.
Config.Jobs = {
    police = {
        label       = 'Police',             -- Label that'll appear in the multijob for this job.
        icon        = "shield",             -- FontAwesome icon for menus/maps
        bossGrades  = { 4, 5, 6, 7, 8, 9 }, -- grade 4 (“Chief”) is boss (you can add more)
        salaries    = {                     -- Salary payout per payday, indexed by job grade (THERE IS NO PAYOUT SYSTEM, ITS ONLY FOR DISPLAY IN THE MENU.)
            [0] = 1430,
            [1] = 1560,
            [2] = 1625,
            [3] = 1690,
            [4] = 1755,
            [5] = 1885,
            [6] = 2015,
            [7] = 2145,
            [8] = 2275,
            [9] = 2470,
        },
        gradeLabels = { -- Display names for display in the menu.
            [0] = 'Cadet',
            [1] = 'Officer',
            [2] = 'Senior Officer',
            [3] = 'Corporal',
            [4] = 'Sergeant',
            [5] = 'Lieutenent',
            [6] = 'Captain',
            [7] = 'Assistant Chief',
            [8] = 'Chief',
            [9] = 'Commissioner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = false, -- Enable/disable stash functionality for this job
            slots = 50,      -- Number of inventory slots
            weight = 100000  -- Maximum weight capacity (in grams)
        }
    },
    ambulance = {
        label       = 'Ambulance',
        icon        = "ambulance",
        bossGrades  = { 4, 5, 6, 7 },
        salaries    = {
            [0] = 1430,
            [1] = 1560,
            [2] = 1690,
            [3] = 1820,
            [4] = 1950,
            [5] = 1080,
            [6] = 2210,
            [7] = 2340,
        },
        gradeLabels = {
            [0] = 'EMT',
            [1] = 'EMS',
            [2] = 'Paramedic',
            [3] = 'Doctor',
            [4] = 'Admin Surgery',
            [5] = 'Assistant Chief',
            [6] = 'Chief',
            [7] = 'Commissioner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },

    bennys = {
        label       = 'Bennys',
        icon        = "toolbox",
        bossGrades  = { 5, 6 },
        salaries    = {
            [0] = 1170,
            [1] = 1235,
            [2] = 1300,
            [3] = 1365,
            [4] = 1430,
            [5] = 1495,
            [6] = 1625,
        },
        gradeLabels = {
            [0] = 'Porter',
            [1] = 'Trainee',
            [2] = 'Mechanic',
            [3] = 'Senior Mechanic',
            [4] = 'Shop Foreman',
            [5] = 'Shop Manager',
            [6] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 500000   -- Maximum weight capacity (in grams)
        }
    },

    bahamamamas = {
        label       = 'Bahama Mamas',
        icon        = "toolbox",
        bossGrades  = { 4, 5 },
        salaries    = {
            [0] = 1105,
            [1] = 1170,
            [2] = 1235,
            [3] = 1300,
            [4] = 1430,
            [5] = 1560,
        },
        gradeLabels = {
            [0] = 'Dancer',
            [1] = 'Security',
            [2] = 'Bartender',
            [3] = 'Shift Manager',
            [4] = 'Manager',
            [5] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },

    blockbudz = {
        label       = 'Block Budz',
        icon        = "toolbox",
        bossGrades  = { 4, 5 },
        salaries    = {
            [0] = 1105,
            [1] = 1170,
            [2] = 1235,
            [3] = 1300,
            [4] = 1430,
            [5] = 1560,
        },
        gradeLabels = {
            [0] = 'Trainee',
            [1] = 'Budtender',
            [2] = 'Senior Budtender',
            [3] = 'Manager',
            [4] = 'CEO',
            [5] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },

    sushi_vendor = {
        label       = 'Sushi Vendor',
        icon        = "toolbox",
        bossGrades  = { 5, 6 },
        salaries    = {
            [0] = 1105,
            [1] = 1170,
            [2] = 1235,
            [3] = 1300,
            [4] = 1365,
            [5] = 1430,
        },
        gradeLabels = {
            [0] = 'Cashier',
            [1] = 'Chef',
            [2] = 'Human Resources',
            [3] = 'Assistant Manager',
            [4] = 'Manager',
            [5] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },

    pizza_vendor = {
        label       = 'Pizza Vendor',
        icon        = "toolbox",
        bossGrades  = { 5, 6 },
        salaries    = {
            [0] = 1105,
            [1] = 1170,
            [2] = 1235,
            [3] = 1300,
            [4] = 1365,
            [5] = 1430,
        },
        gradeLabels = {
            [0] = 'Cashier',
            [1] = 'Chef',
            [2] = 'Human Resources',
            [3] = 'Assistant Manager',
            [4] = 'Manager',
            [5] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },

    taco_vendor = {
        label       = 'Taco Vendor',
        icon        = "toolbox",
        bossGrades  = { 5, 6 },
        salaries    = {
            [0] = 1105,
            [1] = 1170,
            [2] = 1235,
            [3] = 1300,
            [4] = 1365,
            [5] = 1430,
        },
        gradeLabels = {
            [0] = 'Cashier',
            [1] = 'Chef',
            [2] = 'Human Resources',
            [3] = 'Assistant Manager',
            [4] = 'Manager',
            [5] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },
    autoexotics = {
        label       = 'Auto Exotics',
        icon        = "toolbox",
        bossGrades  = { 6, 7 },
        salaries    = {
            [0] = 1170,
            [1] = 1235,
            [2] = 1300,
            [3] = 1365,
            [4] = 1430,
            [5] = 1495,
            [6] = 1625,
        },
        gradeLabels = {
            [0] = 'Porter',
            [1] = 'Trainee',
            [2] = 'Mechanic',
            [3] = 'Senior Mechanic',
            [4] = 'Shop Foreman',
            [5] = 'Shop Manager',
            [6] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 50,      -- Number of inventory slots
            weight = 5000000   -- Maximum weight capacity (in grams)
        }
    },
    doj = {
        label       = 'DOJ',
        icon        = "toolbox",
        bossGrades  = { 3, 4 },
        salaries    = {
            [0] = 1560,
            [1] = 1690,
            [2] = 1820,
            [3] = 1950,
            [4] = 2210,
        },
        gradeLabels = {
            [0] = 'Paralegal',
            [1] = 'Public Defender',
            [2] = 'State Attorney',
            [3] = 'Justice',
            [4] = 'Chief Justice',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },

    lonewolf = {
        label       = 'Lonewolf Records',
        icon        = "toolbox",
        bossGrades  = { 5 },
        salaries    = {
            [0] = 400,
            [1] = 600,
            [2] = 800,
            [3] = 1000,
            [4] = 1200,
            [5] = 1500,
        },
        gradeLabels = {
            [0] = 'Employee',
            [1] = 'Producer',
            [2] = 'Artist',
            [3] = 'A&R',
            [4] = 'COO',
            [5] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },

    vunicorn = {
        label       = 'Vanilla Unicorn',
        icon        = "toolbox",
        bossGrades  = { 5, 6 },
        salaries    = {
            [0] = 1700,
            [1] = 1700,
            [2] = 1800,
            [3] = 1900,
            [4] = 2000,
            [5] = 2200,
            [6] = 2400,
        },
        gradeLabels = {
            [0] = 'Security',
            [1] = 'Dancer',
            [2] = 'Bartender',
            [3] = 'Assistant Manager',
            [4] = 'HR',
            [5] = 'Manager',
            [6] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },

    -- beanmachine = {
    --     label       = 'Bean Machine',
    --     icon        = "toolbox",
    --     bossGrades  = { 5 },
    --     salaries    = {
    --         [0] = 300,
    --         [1] = 310,
    --         [2] = 320,
    --         [3] = 330,
    --         [4] = 340,
    --         [5] = 350,
    --     },
    --     gradeLabels = {
    --         [0] = 'Server',
    --         [1] = 'Bartender',
    --         [2] = 'Shift Lead',
    --         [3] = 'Asistant Manager',
    --         [4] = 'Manager',
    --         [5] = 'Owner',
    --     },
    --     -- for ox_inventory users only
    --     stash       = {
    --         enabled = false, -- Enable/disable stash functionality for this job
    --         slots = 40,      -- Number of inventory slots
    --         weight = 80000   -- Maximum weight capacity (in grams)
    --     }
    -- },

    snrbuns = {
        label       = 'Snr. Buns',
        icon        = "toolbox",
        bossGrades  = { 5, 6 },
        salaries    = {
            [0] = 1105,
            [1] = 1170,
            [2] = 1235,
            [3] = 1300,
            [4] = 1365,
            [5] = 1430,
        },
        gradeLabels = {
            [0] = 'Cashier',
            [1] = 'Chef',
            [2] = 'Human Resources',
            [3] = 'Assistant Manager',
            [4] = 'Manager',
            [5] = 'Owner',
        },
        -- for ox_inventory users only
        stash       = {
            enabled = true, -- Enable/disable stash functionality for this job
            slots = 40,      -- Number of inventory slots
            weight = 80000   -- Maximum weight capacity (in grams)
        }
    },
}

-- Locations and everything else related to every job.
Config.Zones = {
    police = {
        duty = {
            enabled = false,
            interactionType = "target", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(482.92, -993.24, 36.8),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                },
            },
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            timeout = {
                enabled = true, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(416.3, -961.91, 25.0),
                vec3(498.26, -962.05, 25.0),
                vec3(494.67, -1042.9, 25.0),
                vec3(403.34, -1046.47, 25.0),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(484.16, -993.33, 36.80),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    ambulance = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            timeout = {
                enabled = true, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(416.3, -961.91, 25.0),
                vec3(498.26, -962.05, 25.0),
                vec3(494.67, -1042.9, 25.0),
                vec3(403.34, -1046.47, 25.0),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(-319.29, -571.24, 32.61),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    bennys = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                },
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = true, -- whether to auto–offduty when leaving this zone
            bossImmune = false,
            timeout = {
                enabled = false, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(172.70, -3048.96, 5.77),
                vec3(171.03, -3004.72, 5.80),
                vec3(116.91, -3004.10, 6.02),
                vec3(116.10, -3059.37, 6.01),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(153.05, -3052.87, 7.04),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    bahamamamas = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                },
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = true, -- whether to auto–offduty when leaving this zone
            bossImmune = false,
            timeout = {
                enabled = false, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(-1383.61, -577.56, 30.05),
                vec3(-1419.47, -598.41, 30.58),
                vec3(-1389.04, -644.70, 28.67),
                vec3(-1357.74, -618.59, 28.43),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(-1369.20, -626.11, 30.36),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },
    blockbudz = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                },
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = true, -- whether to auto–offduty when leaving this zone
            bossImmune = false,
            timeout = {
                enabled = false, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(235.30, -1942.02, 23.30),
                vec3(259.04, -1965.61, 22.62),
                vec3(248.43, -1980.22, 21.26),
                vec3(220.27, -1958.62, 21.48),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            name = "bossmney",
	        coords = vec3(229.35, -1955.2, 22.25),
	        size = vec3(0.75, 0.85, 4.0),
	        rotation = 50.0,
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    sushi_vendor = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            timeout = {
                enabled = false, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(-483.24, -669.56, 32.59),
                vec3(-482.23, -739.00, 33.21),
                vec3(-511.91, -743.23, 32.45),
                vec3(-534.58, -709.73, 33.05),
                vec3(-535.79, -671.85, 33.08),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(-521.99, -717.15, 33.67),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    pizza_vendor = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            timeout = {
                enabled = false, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(-483.24, -669.56, 32.59),
                vec3(-482.23, -739.00, 33.21),
                vec3(-511.91, -743.23, 32.45),
                vec3(-534.58, -709.73, 33.05),
                vec3(-535.79, -671.85, 33.08),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(-520.04, -718.09, 33.67),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    taco_vendor = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(-517.28, -724.24, 33.67),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            timeout = {
                enabled = false, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(-483.24, -669.56, 32.59),
                vec3(-482.23, -739.00, 33.21),
                vec3(-511.91, -743.23, 32.45),
                vec3(-534.58, -709.73, 33.05),
                vec3(-535.79, -671.85, 33.08),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(-520.04, -718.09, 33.67),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },
    autoexotics = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            bossImmune = false,
            timeout = {
                enabled = true, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(416.3, -961.91, 25.0),
                vec3(498.26, -962.05, 25.0),
                vec3(494.67, -1042.9, 25.0),
                vec3(403.34, -1046.47, 25.0),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(559.18, -197.79, 58.15),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    doj = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            bossImmune = false,
            timeout = {
                enabled = true, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(416.3, -961.91, 25.0),
                vec3(498.26, -962.05, 25.0),
                vec3(494.67, -1042.9, 25.0),
                vec3(403.34, -1046.47, 25.0),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(217.79, -431.17, 47.92),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    -- beanmachine = {
    --     duty = {
    --         enabled = false,
    --         interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
    --         locations = {         -- Now supports multiple locations
    --             {
    --                 coords = vec3(440.48, -976.02, 29.69),
    --                 distance = 3.0,
    --                 marker = { -- if target or textui this table is ignored
    --                     type = 1,
    --                     red = 0,
    --                     green = 155,
    --                     blue = 255,
    --                     opacity = 150,
    --                 },
    --             }
    --         }
    --     },
    --     dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
    --         enabled = false, -- whether to auto–offduty when leaving this zone
    --         timeout = {
    --             enabled = true, -- if true, delayed offduty; if false, immediate offduty
    --             seconds = 30, -- delay in seconds
    --         },
    --         -- polygon defining the auto–offduty area
    --         points = {
    --             vec3(416.3, -961.91, 25.0),
    --             vec3(498.26, -962.05, 25.0),
    --             vec3(494.67, -1042.9, 25.0),
    --             vec3(403.34, -1046.47, 25.0),
    --         },
    --         thickness = 100.0, -- draw thickness / detection width
    --     },
    --     bossMenu = {
    --         enabled = true,
    --         interactionType = "target", -- "marker", "target", or "textui"
    --         coords = vec3(118.74, -1046.16, 29.34),
    --         distance = 2.5,
    --         marker = { -- ignored for target/textui
    --             type = 1,
    --             red = 255,
    --             green = 200,
    --             blue = 0,
    --             opacity = 150,
    --         },
    --     },
    -- },

    vunicorn = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = {            -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled   = false,  -- whether to auto–offduty when leaving this zone
            timeout   = {
                enabled = true, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30,   -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points    = {
                vec3(416.3, -961.91, 25.0),
                vec3(498.26, -962.05, 25.0),
                vec3(494.67, -1042.9, 25.0),
                vec3(403.34, -1046.47, 25.0),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(99.49, -1298.07, 35.39),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    lonewolf = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            timeout = {
                enabled = true, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(416.3, -961.91, 25.0),
                vec3(498.26, -962.05, 25.0),
                vec3(494.67, -1042.9, 25.0),
                vec3(403.34, -1046.47, 25.0),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(-1007.24, -264.83, 44.74),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },

    snrbuns = {
        duty = {
            enabled = false,
            interactionType = "marker", -- how the player toggles duty: "target", "textui", or "marker"
            locations = { -- Now supports multiple locations
                {
                    coords = vec3(440.48, -976.02, 29.69),
                    distance = 3.0,
                    marker = { -- if target or textui this table is ignored
                        type = 1,
                        red = 0,
                        green = 155,
                        blue = 255,
                        opacity = 150,
                    },
                }
            }
        },
        dutyZone = { -- Essentially, if enabled, you HAVE to be in the zone to be on duty. You can't go on-duty outside and if you're on duty and leave you'll be forced off.
            enabled = false, -- whether to auto–offduty when leaving this zone
            timeout = {
                enabled = false, -- if true, delayed offduty; if false, immediate offduty
                seconds = 30, -- delay in seconds
            },
            -- polygon defining the auto–offduty area
            points = {
                vec3(-483.24, -669.56, 32.59),
                vec3(-482.23, -739.00, 33.21),
                vec3(-511.91, -743.23, 32.45),
                vec3(-534.58, -709.73, 33.05),
                vec3(-535.79, -671.85, 33.08),
            },
            thickness = 100.0, -- draw thickness / detection width
        },
        bossMenu = {
            enabled = true,
            interactionType = "target", -- "marker", "target", or "textui"
            coords = vec3(-504.70, -701.13, 33.67),
            distance = 1.5,
            marker = { -- ignored for target/textui
                type = 1,
                red = 255,
                green = 200,
                blue = 0,
                opacity = 150,
            },
        },
    },
}

-- Which statistics to display per job in the “View Stats” menu, and how to format each entry.
-- You can increment the stats via the updateStats export. exports['sd-multijob']:updateStats(src, jobName, statKey, increment)
-- So as an example, to increment the police arrests stat by 1 for source 1, you would call: exports['sd-multijob']:updateStats(1, 'police', 'arrests', 1)
Config.Stats = {
    enable = true, -- enable/disable stat functionality
    police = { -- job key
        {
            key = "minutesWorked", -- Internal stat name (minutesWorked works for ALL jobs as a stat by default)
            title = "Time on Duty", -- Menu title
            icon = "clock", -- Icon for this stat
            -- no description here; uses FormatMinutesWorked
        },
        {
            key = "bonuses",
            title = "Bonuses Received",
            description = "You received ${amount} in bonuses.",
            icon = "gift"
        }
    },
    ambulance = {
        {
            key = "minutesWorked",
            title = "Time on Duty",
            icon = "clock"
        },
        {
            key = "bonuses",
            title = "Bonuses Received",
            description = "You received ${amount} in bonuses.",
            icon = "gift"
        }
    },

    bennys = {
        {
            key = "minutesWorked",
            title = "Time on Duty",
            icon = "clock"
        },
        {
            key = "bonuses",
            title = "Bonuses Received",
            description = "You received ${amount} in bonuses.",
            icon = "gift"
        }
    },

    autoexotics = {
        {
            key = "minutesWorked",
            title = "Time on Duty",
            icon = "clock"
        },
        {
            key = "bonuses",
            title = "Bonuses Received",
            description = "You received ${amount} in bonuses.",
            icon = "gift"
        }
    },

    judge = {
        {
            key = "minutesWorked",
            title = "Time on Duty",
            icon = "clock"
        }
    },

    -- beanmachine = {
    --     {
    --         key = "minutesWorked",
    --         title = "Time on Duty",
    --         icon = "clock"
    --     }
    -- },

    vunicorn = {
        {
            key = "minutesWorked",
            title = "Time on Duty",
            icon = "clock"
        }
    },

    lonewolf = {
        {
            key = "minutesWorked",
            title = "Time on Duty",
            icon = "clock"
        },
        {
            key = "bonuses",
            title = "Bonuses Received",
            description = "You received ${amount} in bonuses.",
            icon = "gift"
        }
    },

    snrbuns = {
        {
            key = "minutesWorked",
            title = "Time on Duty",
            icon = "clock"
        },
        {
            key = "bonuses",
            title = "Bonuses Received",
            description = "You received ${amount} in bonuses.",
            icon = "gift"
        }
    },
}

-- Leaderboard scoring weights: how much each stat contributes to overall rank.
Config.Leaderboard = {
    enable = true, -- enable/disable leaderboard functionality
    police = {
        timeWeight = 1, -- Points per minute on duty
    },

    -- Example detailed stat weights for the ambulance job
    ambulance = {
        timeWeight  = 1, -- Points per minute on duty
    },

    bennys = {
        timeWeight = 1, -- Points per minute on duty
    },

    autoexotics = {
        timeWeight = 1, -- Points per minute on duty
    },

    doj = {
        timeWeight = 1, -- Points per minute on duty
    },

    -- beanmachine = {
    --     timeWeight = 1, -- Points per minute on duty
    -- },

    vunicorn = {
        timeWeight = 1, -- Points per minute on duty
    },

    lonewolf = {
        timeWeight = 1, -- Points per minute on duty
    },

    snrbuns = {
        timeWeight = 1, -- Points per minute on duty
    },
}
