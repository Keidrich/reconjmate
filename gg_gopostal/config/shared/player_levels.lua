cfg = cfg or {}

cfg.levels = {
    [1] = {
        experience = 0,
        buffs = { money_multiplier = 0, experience_multiplier = 0 },
    },
    [2] = {
        experience = 300,
        buffs = { money_multiplier = 1, experience_multiplier = 1 },
    },
    [3] = {
        experience = 800,
        buffs = { money_multiplier = 1.50, experience_multiplier = 1.50 },
    },
    [4] = {
        experience = 1500,
        buffs = { money_multiplier = 2, experience_multiplier = 1.75 },
    },
    [5] = {
        experience = 3000,
        buffs = { money_multiplier = 2.50, experience_multiplier = 2.25 },
    },
    [6] = {
        experience = 8000,
        buffs = { money_multiplier = 3, experience_multiplier = 2.75 },
    },
    [7] = {
        experience = 15000,
        buffs = { money_multiplier = 3.50, experience_multiplier = 3 },
    },
    [8] = {
        experience = 25000,
        buffs = { money_multiplier = 4, experience_multiplier = 3.30 },
    },
    [9] = {
        experience = 40000,
        buffs = { money_multiplier = 5, experience_multiplier = 4 },
    },
    [10] = {
        experience = 70000,
        buffs = { money_multiplier = 8, experience_multiplier = 5 },
    },    
}





-- IGNORE JUST COMPILING DATA
while true do
    local new_unlocks = {}
    if cfg.levels and cfg.delivery and cfg.warehouse and lang and cfg.vehicles.upgrades and cfg.warehouse.rewards then
        -- Populate new_unlocks based on the level data for warehouse and delivery jobs
        if cfg.warehouse.defaults.level then
            new_unlocks[cfg.warehouse.defaults.level] = new_unlocks[cfg.warehouse.defaults.level] or {}
            local template = {
                id = #new_unlocks[cfg.warehouse.defaults.level] + 1,
                icon = "fas fa-briefcase",
                description = "Unlocked Job "..lang.ui_translations.jobs_ph_title,
            }
            table.insert(new_unlocks[cfg.warehouse.defaults.level], template)
        end

        if cfg.delivery.defaults.level then
            new_unlocks[cfg.delivery.defaults.level] = new_unlocks[cfg.delivery.defaults.level] or {}
            local template = {
                id = #new_unlocks[cfg.delivery.defaults.level] + 1,
                icon = "fas fa-briefcase",
                description = "Unlocked Job "..lang.ui_translations.jobs_pd_title,
            }
            table.insert(new_unlocks[cfg.delivery.defaults.level], template)
        end

        for k, v in pairs(cfg.delivery.packages) do
            new_unlocks[v.level] = new_unlocks[v.level] or {}
            local template = {
                id = #new_unlocks[v.level] + 1,
                icon = "fas fa-box",
                description = "Delivery Package " .. v.label,
            }
            table.insert(new_unlocks[v.level], template)
        end

        for k, v in pairs(cfg.vehicles.upgrades) do
            new_unlocks[v.level] = new_unlocks[v.level] or {}
            local template = {
                id = #new_unlocks[v.level] + 1,
                icon = "fas fa-wrench",
                description = "Vehicle Upgrade " .. v.label,
            }
            table.insert(new_unlocks[v.level], template)
        end

        for k, v in pairs(cfg.warehouse.rewards) do
            new_unlocks[v.level] = new_unlocks[v.level] or {}
            local template = {
                id = #new_unlocks[v.level] + 1,
                icon = "fas fa-search",
                description = "Discover Item " .. v.label,
            }
            table.insert(new_unlocks[v.level], template)
        end

        for k, v in pairs(cfg.levels) do
            if new_unlocks[k] then
                cfg.levels[k].new_unlocks = new_unlocks[k]
            end
        end

        break
    end
    Wait(1000)
end
