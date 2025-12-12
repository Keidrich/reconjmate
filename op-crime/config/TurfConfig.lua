-- This is Configuration file of turf zones system

Config.DisableTurfZones = false -- Disable Turf Zones.
Config.DisableEnterNotifications = true -- Will disable all notification about enter/leave turf zone

Config.Rivalry = {
    Disable = false, -- Disable rivalry system
    RivalryStartPrice = 5000, -- Price in dirty money. You can can set it to 0 if you want to make it for free.
    RivalryDuration = 1, -- Duration in hours
    RivalryWinEXP = 250, -- EXP for winning rivalry.
}

Config.Graffiti = {
    -- If you don't want to use graffiti - don't create items for spraying!
    Disable = false, -- Disable/Enable Graffiti
    RenderDistance = 30.0, -- Render Distance
    CooldownTime = 1, -- Time in Minutes of cooldown between spraying graffiti
    CooldownTimeRemover = 1, -- Time in Minutes of cooldown between removing graffiti
    Items = {
        graffitiSpray = "spray_can",
        graffitiRemover = "spray_remover"
    },
    loyality = {
        -- Owner of the zone is choosed when gang/org have at least 51% of all gangs/orgs loyality points in this zone.
        LoyalityPerGraffiti = 75, -- Loyality for gang who Painted Graffiti in zone.
        loyalityIncreaseOnRemove = 15, -- Loyality for gang who removed other's gang graffiti in zone
        loyalityDecreaseOnRemove = 15, -- decrease of loyality for gang when other gang remove their graffiti in zone.
        loyalityDecreaseOnPaint = 5, -- decrease of loyality for gangs when other gang paint graffiti in zone.
    },
    exp = {
        -- If gang will remove their grafiti they will not get EXP!
        SprayingEXPgain = 50,
        RemovingGraffitiEXPgain = 50
    },
    -- Radius blip on map where graffiti's are (Visible only for gang members)
    Blip = {
        Enable = true,
        Radius = 80.0, -- Minimum 25
    },
    Settings = {
        -- These are optimal sizes.
        MaxSize = 9.75, 
        MinSize = 1.75,
    },
    CleanGraffitiInterval = 24, -- Time in hours every which script will clean existing graffiti's
}

Config.Racketeering = {
    -- If you don't want to use Racketeering points just don't create them in crime admin!
    Cooldown = 30, -- Time in minutes!
    Exp = 50, -- exp which will be given for collecting protect reward.
    Blip = {
        BlipId = 358,
        BlipColor = 1,
    }
}

Config.DrugSelling = {
    expOnDrugSell = 15, -- Exp for selling drugs
    loyality = {
        -- Owner of the zone is choosed when gang/org have at least 51% of all gangs/orgs loyality points in this zone.
        LoyalityPerTransaction = 50, -- Loyality for gang who sold drug in zone.
        loyalityDecreaseOnOtherOrgs = 15 -- decrease of loyality for gang when other gang sold drugs in their zone.
    },
    -- If you want to integrate drug dealing script - you can do it by following docs page. Otherwise contact us on https://discord.gg/otherplanet
    DrugScript = "none", -- none  / jaksam_drugs / envi-trapphone
    -- If you want use:
    -- op-drugselling (FREE SCRIPT by us) -> https://github.com/Bagietame/op-drugselling
    -- nc-drugselling
    -- visualz_selldrugs
    -- tk_drugs
    -- lunar_drugscreator
    -- fs_trapphone
    -- lation_selling
    -- Visit: https://docs.otherplanet.dev/scripts/op-gangs/integrations
    -- Those scripts are fully integrated without chaning anything here. 
    -- Only what you have to do is edit files inside their scripts following to the link above ^^
}