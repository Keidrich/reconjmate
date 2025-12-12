Config = {}

-- Forces convertion from UTC to local time.
Config.ForcedUTCTime = true

-- Enable debug mode
Config.Debug = false

-- Actions cooldown
Config.Cooldown = 5 -- in seconds

-- How much shared account can user add
Config.MaxSharedAccounts = 3

-- If you want to use society accounts, please set this to true
Config.UseSocietyAccounts = true

-- If you want qb-management table to be updated automatically, please set this to true
Config.UpdateQbManagementTable = false
Config.QbManagementTableName = 'management_funds'

-- Enable automatic transactions deletion after 30 days
Config.AutomaticTransactionsDeletion = true

-- If you want to use gang accounts, please set this to true
Config.UseGangAccounts = true

-- Billing command, set to false to disable it
Config.BillingCommand = 'billing'

-- QB Givecash Command
Config.EnableQBGivecash = true

-- Bank theme, doesn't include atms. Available: 'fleeca', 'maze', 'lombank'
Config.BankTheme = 'fleeca'

-- Personal invoices are disabled by default, if you want to enable them, please set this to true
Config.PersonalInvoicesAllowed = false

-- Choose what societies can issue invoices
Config.SocietiesInvoicesEnabled = {
    ['police'] = true,
    ['bennys'] = true,
    ['autoexotics'] = true,
    ['ambulance'] = true,
    ['judge'] = true,
    ['vunicorn'] = true,
    ['lonewolf'] = true,
    ['snrbuns'] = true,
    ['smoothie_vendor'] = true,
    ['taco_vendor'] = true,
    ['noodle_vendor'] = true,
    ['pizza_vendor'] = true,
}

-- Choose what societys can lookup how much in dept is citizen
Config.SocietiesCitizenInvoicesLookup = {
    ['police'] = true
}

-- How many days player has to pay invoice. Provide number in days
Config.InvoiceDueInDays = 7

-- If you want to force invoice payment for societies, please set societys below
Config.ForceInvoicePaymentForSocietys = {
    ['police'] = false
}

-- Do you want to enable freezing of accounts?
Config.IsFreezingEnabled = true
Config.FreezingCommandById = 'faccountbyid'
Config.UnfreezingCommandById = 'ufaccountbyid'
Config.FreezingCommandByIdentifier = 'faccount'
Config.UnfreezingCommandByIdentifier = 'ufaccount'

-- Is automatic society accounts syncing enabled or server start
Config.EnableSocietyAccountsSyncing = true

-- Choose what societies can freeze accounts, provide society with minimum rank
Config.SocietyCanFreeze = {
    ['police'] = 7
}
Config.AdminPermissionToFreeze = 'admin'


-- Discord webhook for logging
Config.DiscordWebhooks = {
    ['transactionExport'] = 'https://discord.com/api/webhooks/1434625856055021589/jKvarLu6bGNZU6v-kszDPlpWSpj_01-R9YZElvYJGS12lHFqNGpWTQK3YaoN8n0huM0f',
}

-- Do you want to enable usage tracking?
Config.EnableUsageTracking = true
Config.TrackingCommand = 'tplayer'
Config.UntrackCommand = 'utplayer'

-- Choose what societies can track accounts, provide society with minimum rank
Config.SocietyCanUseTracking = {
    ['police'] = 7
}

Config.AdminPermissionToTrack = 'admin'

-- Bank locations and usage
--[[
    You can use two types of interaction:
    - ox_target
    - points

    If you want to use ox_target, please provide target with coords, size and rotation
    If you want to use points, please provide point with coords
]]
--
Config.ForInteractionsUse = 'ox_target'
Config.Banks = {
    ['legion'] = {
        locations = {
            {
                name = 'Legion Square',
                target = {
                    coords = vec3(151.0, -1043.6, 29.0),
                    size = vec3(2.6, 0.7, 3.0),
                    rotation = 340.0,
                },
                point = vector3(151.51, -1043.15, 29.38)
            }
        },
        blip = {
            enabled = true,
            coords = vector3(149.63, -1039.21, 29.37),
            display = 4,
            sprite = 108,
            color = 2,
            scale = 0.55,
            label = locale('bank_legion_blip'),
            isShortRange = true
        },
    },
    ['hawick'] = {
        locations = {
            {
                name = 'Hawick',
                target = {
                    coords = vec3(315.35, -282.0, 54.0),
                    size = vec3(2.6, 0.7, 3.0),
                    rotation = 340.0,
                },
                point = vector3(315.57, -281.49, 54.17)
            }
        },
        blip = {
            enabled = true,
            coords = vector3(314.12, -278.16, 54.17),
            display = 4,
            sprite = 108,
            color = 2,
            scale = 0.55,
            label = locale('bank_hawick_blip'),
            isShortRange = true
        },
    },
    ['hawick_1'] = {
        locations = {
            {
                name = 'Hawick',
                target = {
                    coords = vec3(-349.7, -52.75, 49.0),
                    size = vec3(2.6, 0.7, 3.0),
                    rotation = 340.0,
                },
                point = vector3(-349.60, -52.22, 49.05)
            }
        },
        blip = {
            enabled = true,
            coords = vector3(-349.60, -52.22, 49.05),
            display = 4,
            sprite = 108,
            color = 2,
            scale = 0.55,
            label = locale('bank_hawick_blip'),
            isShortRange = true
        },
    },
    ['del_perro'] = {
        locations = {
            {
                name = 'Del Perro',
                target = {
                    coords = vec3(-1209.75, -331.85, 38.0),
                    size = vec3(2.6, 0.7, 2.55),
                    rotation = 28.0,
                },
                point = vector3(-1210.09, -331.41, 37.81)
            }
        },
        blip = {
            enabled = true,
            coords = vector3(-1210.09, -331.41, 37.81),
            display = 4,
            sprite = 108,
            color = 2,
            scale = 0.55,
            label = locale('bank_del_perro_blip'),
            isShortRange = true
        },
    },
    ['great_ocean'] = {
        locations = {
            {
                name = 'Great Ocean',
                target = {
                    coords = vec3(-2960.2, 485.0, 16.0),
                    size = vec3(2.6, 0.7, 2.55),
                    rotation = 88.0,
                },
                point = vector3(-2960.84, 484.94, 15.71)
            }
        },
        blip = {
            enabled = true,
            coords = vector3(-2960.84, 484.94, 15.71),
            display = 4,
            sprite = 108,
            color = 2,
            scale = 0.55,
            label = locale('bank_del_perro_blip'),
            isShortRange = true
        },
    },
    ['route_68'] = {
        locations = {
            {
                name = 'Route 68',
                target = {
                    coords = vec3(1173.0, 2709.1, 38.0),
                    size = vec3(2.6, 0.7, 2.55),
                    rotation = 179.5,
                },
                point = vector3(1173.05, 2708.65, 38.17)
            }
        },
        blip = {
            enabled = true,
            coords = vector3(1173.05, 2708.65, 38.17),
            display = 4,
            sprite = 108,
            color = 2,
            scale = 0.55,
            label = locale('bank_route_68_blip'),
            isShortRange = true
        },
    },
    ['pacific'] = {
        locations = {
            {
                name = 'Pacific',
                target = {
                    coords = vec3(252.8, 224.7, 106.0),
                    size = vec3(3.35, 0.7, 2.8),
                    rotation = 113.5,
                },
                point = vector3(251.81, 225.15, 106.28)
            }
        },
        blip = {
            enabled = true,
            coords = vector3(235.42, 216.97, 106.29),
            display = 4,
            sprite = 108,
            color = 2,
            scale = 0.55,
            label = locale('bank_pacific_blip'),
            isShortRange = true
        },
    },
    ['paleto'] = {
        locations = {
            {
                name = 'Paleto',
                target = {
                    coords = vec3(-112.0, 6469.8, 32.0),
                    size = vec3(3, 0.7, 2.1),
                    rotation = 134.5,
                },
                point = vector3(-113.12, 6470.34, 31.63)
            }
        },
        blip = {
            enabled = true,
            coords = vector3(-112.01, 6466.94, 31.63),
            display = 4,
            sprite = 108,
            color = 2,
            scale = 0.55,
            label = locale('bank_paleto_blip'),
            isShortRange = true
        },
    },
}

Config.ATMModels = {
    'prop_fleeca_atm',
    'prop_atm_02',
    'prop_atm_03',
}
