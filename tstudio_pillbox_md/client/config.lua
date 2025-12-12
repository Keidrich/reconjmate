Locales = {}

Config = {
    Locale = "en",
    Marker = { -- https://docs.fivem.net/docs/game-references/markers/
        type = 2,
        r = 19,
        g = 87,
        b = 66,
        alpha = 100
    },

    PrivacySwitch = {
        positions = {
            vector3(306.003, -568.511, 63.181), -- Office 1
            vector3(305.963, -568.432, 67.184), -- Office 2
            vector3(306.056, -568.902, 59.229), -- etc.
        },
        entitySetA = "r7_privacy_off",
        entitySetB = "r7_privacy_on",
        marker = {
            type = 6,
            r = 19,
            g = 87,
            b = 66,
            alpha = 100
        },
        range = 2,
    },

    Elevators = {
        {
            floors = { -- lobby left
                [1] = {
                    name = "Emergency Garage",
                    pos = vector4(362.627, -648.566, 22.540, 69.457)
                },
                [2] = {
                    name = "Lobby Back Entrance",
                    pos = vector4(347.663, -594.554, 28.771, 254.873)
                },
                [3] = {
                    name = "Lobby Front Entrance",
                    pos = vector4(313.115, -578.836, 43.192, 69.171)
                },
                [4] = {
                    name = "Station 1",
                    pos = vector4(336.795, -581.162, 59.231, 339.18)
                },
                [5] = {
                    name = "Station 2",
                    pos = vector4(336.844, -580.957, 63.183, 342.843)
                },
                [6] = {
                    name = "Station 3",
                    pos = vector4(336.898, -580.772, 67.186, 342.921)
                },
                [7] = {
                    name = "Helipad Roof",
                    pos = vector4(329.108, -581.592, 74.215, 255.826)
                },
            }
        },
        {
            floors = { -- lobby right
                [1] = {
                    name = "Emergency Garage",
                    pos = vector4(359.699, -657.480, 22.540, 76.791)
                },
                [2] = {
                    name = "Lobby Back Entrance",
                    pos = vector4(352.339, -581.102, 28.770, 249.924)
                },
                [3] = {
                    name = "Lobby Front Entrance",
                    pos = vector4(312.724, -581.540, 43.192, 72.158)
                },
                [4] = {
                    name = "Station 1",
                    pos = vector4(334.186, -580.420, 59.231, 338.353)
                },
                [5] = {
                    name = "Station 2",
                    pos = vector4(334.186, -580.957, 63.183, 342.843)
                },
                [6] = {
                    name = "Station 3",
                    pos = vector4(334.186, -580.772, 67.186, 342.921)
                },
                [7] = {
                    name = "Helipad Roof",
                    pos = vector4(330.372, -579.158, 74.215, 250.327)
                },
            }
        },
        {
            floors = { --- Lobby Main backside
                [1] = {
                    name = "Emergency Garage",
                    pos = vector4(359.699, -657.480, 22.540, 76.791)
                },
                [2] = {
                    name = "Lobby Back Entrance",
                    pos = vector4(352.339, -581.102, 28.770, 249.924)
                },
                [3] = {
                    name = "Main Lobby ER Elevator",
                    pos = vector4(329.491, -594.709, 43.260, 326.745)
                },
                [4] = {
                    name = "Station 1",
                    pos = vector4(334.186, -580.420, 59.231, 338.353)
                },
                [5] = {
                    name = "Station 2",
                    pos = vector4(334.186, -580.957, 63.183, 342.843)
                },
                [6] = {
                    name = "Station 3",
                    pos = vector4(334.186, -580.772, 67.186, 342.921)
                },
                [7] = {
                    name = "Helipad Roof",
                    pos = vector4(330.372, -579.158, 74.215, 250.327)
                },
            }
        },
        {
            floors = { --- Garage elevator
                [1] = {
                    name = "Emergency Garage",
                    pos = vector4(295.408, -629.233, 22.540, 247.896)
                },
                [2] = {
                    name = "Lobby Back Entrance",
                    pos = vector4(352.339, -581.102, 28.770, 249.924)
                },
            }
        }
    }
}
