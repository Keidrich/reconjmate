Config = {}

Config.Showzone = false

Config.MicrophoneZones = {
    [1] = {
        name = "vinewood_bowl", 
        coords = vector3(683.37, 569.31, 130.46),
        length = 3.4,
        width = 3.6,
        spawnProp = true, -- if set to true, it will let you spawn the prop at location
        data = {
            debugPoly = Config.Showzone,
            heading = 340,
            minZ = 127.86,
            maxZ = 131.86,
            data = {
                range = 170.0 -- range for the voice
            }
        }
    },
    [2] = {
        name = "Legion_square", 
        coords = vector3(302.72, -1013.95, 29.44),
        length = 2.4,
        width = 2.6,
        spawnProp = true, -- if set to true, it will let you spawn the prop at location
        data = {
            debugPoly = Config.Showzone,
            heading = 180.00,
            minZ = 28.44,
            maxZ = 30.44,
            data = {
                range = 25.0 -- range for the voice
            }
        }
    },
    [3] = {
        name = "Rockford_Studio", 
        coords = vector3(-1004.95, -255.52, 39.47),
        length = 2.4,
        width = 2.6,
        spawnProp = true, -- if set to true, it will let you spawn the prop at location
        data = {
            debugPoly = Config.Showzone,
            heading = 67.24,
            minZ = 38.47,
            maxZ = 40.47,
            data = {
                range = 10.0 -- range for the voice
            }
        }
    }
}