return {
    RepAmount = 2, -- Reputation amount to give on successful pickpocket.
    RequiredLevel = 0,
    RequiredCops = 2,
    npcShotsToFlee = 3, -- Number of shots before the NPC flees.
    ProgressTime = 5000,
    AlertChance = 15,
    Cooldown = {
        enable = false,
        time = 180, -- seconds
    },
    BlacklistedJobs = {
        police = true,
        ambulance = true,
    },
}
