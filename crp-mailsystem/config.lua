Config = {}

Config.MailBoxes = {
    `prop_letterbox_01`, `prop_letterbox_02`,`prop_letterbox_03`,`prop_letterbox_04`,`prop_postbox_01a`,
}

Config.RequiredCops = 2 -- Minimum cops required to rob mailboxes

Config.ResetTime = 15 -- in minutes
Config.ProgressBarTime = 15 -- In seconds

Config.LootMultipleItems = true -- Can the player loot multiple items?
Config.MaxItemsLooted = 1 -- If Config.LootMultipleItems = true. Max items the player can loot

-- Tiered loot system
Config.BoxLootTiers = {
    ['tier1'] = {
        chances = 60, -- The chances for this tier to be selected (out of 100)
        loottable = {
            {item = 'junkmail', min = 1, max = 2},
            {item = 'cash', min = 15, max = 35},
        }
    },
    ['tier2'] = {
        chances = 30,
        loottable = {
            {item = 'cash', min = 15, max = 35},
            {item = 'junkmail', min = 1, max = 2},
        }
    },
    ['tier3'] = {
        chances = 20,
        loottable = {
            {item = 'junkmail', min = 1, max = 2},
            {item = 'cash', min = 15, max = 35},
        }
    },
    ['tier4'] = {
        chances = 10,
        loottable = {
            {item = 'stolenpackage', min = 1, max = 1},
            {item = 'junkmail', min = 1, max = 1},
            {item = 'cash', min = 15, max = 35},
        }
    },

}
--PACKAGE OPENING CONFIG
Config.Rewards = { -- Potential Box Rewards
    { Name = "cash", Amount = 1000 },
}

Config.unboxitem = 'boxcutter' -- Item required to open boxes

Config.ProgressBarInteger = 10000 -- Amount of time for all progress bars to complete (ms)

--SELL ITEMS
Config.JunkMailPed = {
    coords = vector4(-246.72, 6068.51, 31.34, 135.16),
    model = `cs_movpremmale`
}

Config.JunkMailPrice = 50 -- Price per junk mail sold