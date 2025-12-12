Config = {}

Config.Props = {
    [`dolu_prop_microphone2_stand`] = vector4(0.0, 0.10, -1.0, 0.0), -- Adjust the position if needed
    [`dolu_prop_microphone2`] = vector4(0.0, 0.0, 0.487, 180) -- Adjust the position if needed
}

Config.OnDutyJobs = {
    "lonewolf"
}

Config.Zone = {
    length = 1.4,
    width = 1.6,
    data = {
        debugPoly = false,
        data = {
            range = 10.0 -- range for the voice
        }
    }
}

Config.WashAmount = 400 -- Amount of dirty money required to wash
Config.ThrowAmount = 50 -- Amount of money to throw when tipping