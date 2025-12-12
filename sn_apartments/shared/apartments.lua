APARTMENTS = {}

-- Creator: SkeletonNetworks 
--[[APARTMENTS[#APARTMENTS+1] = {
    id = 'Richman Hotel',
    starterApartment = true,
    coords = vector3(-1287.7, 289.07, 76.24),
    receptionist = vector4(-1263.65, 332.49, 64.49, 150.8),
    layout = 'Defualt',
    floors = 10,
    elevators = {
        --vector4(-1268.86, 340.54, 64.49, 154.19),
        vector4(-1255.82, 333.25, 64.49, 147.97),
    },
}]]

-- Creator: SkeletonNetworks 
APARTMENTS[#APARTMENTS+1] = {
    id = 'La Puerta A',
    starterApartment = true,
    coords = vector3(-467.55, -917.19, 28.1),
    receptionist = {
        --model = -1211756494,
        coords = vector4(-461.92, -915.18, 27.1, 88.26),
        format = function(floor, room)
            return ('Your room is: %s on floor: %s'):format((100*floor) + (room -1), floor)
        end
    },
    layout = 'La Puerta A',
    floors = 7, -- Adds 3 extra floors aka 21 more rooms
    elevators = {
        vector4(-460.76879882812, -924.14959716797, 27.102849960327, 89.54),
        vector4(-460.86248779297,-928.14581298828,27.102830886841, 89.54)
    },
}

APARTMENTS[#APARTMENTS+1] = {
    id = 'La Puerta B',
    starterApartment = true,
    coords = vector3(-470.24, -1033.12, 24.31),
    receptionist = {
        coords = vector4(-469.38, -1038.99, 23.31, 4.73),
        format = function(floor, room)
            return ('Your room is: %s on floor: %s'):format((100*floor) + (room -1), floor)
        end
    },
    layout = 'La Puerta B',
    floors = 7,
    elevators = {
        vector4(-478.44989013672,-1040.0222167969,24.305946350098, 0.94),
        vector4(-482.54229736328,-1039.9588623047,24.306211471558, 0.94)
    },
}

-- -- Creator: WAT71311 
-- APARTMENTS[#APARTMENTS+1] = {
--     id = 'test apartment',
--     starterApartment = true,
--     roomStyle = {
--         points = {
--             vec3(-826.6274, -724.7397, 42.3196),
--             vec3(-821.1675, -724.7391, 42.3196),
--             vec3(-821.1698, -730.4507, 42.3196),
--             vec3(-826.6207, -730.4507, 42.3196),
--         },
--         height = 3.5,
--     },
-- }

-- Creator: E4S9W1B2 
APARTMENTS[#APARTMENTS+1] = {
    id = '702',
    starterApartment = true,
    roomStyle = {
        points = {
            vec3(-479.4146, -1041.181, 106.0644),
            vec3(-479.0053, -1041.1749, 106.0644),
            vec3(-478.4062, -1041.1749, 106.0644),
            vec3(-478.3142, -1041.1749, 106.0644),
            vec3(-479.6201, -1041.2323, 106.0644),
        },
        height = 5.0,
    },
}