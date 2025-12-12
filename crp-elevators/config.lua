Config = {}

Config.Elevators = {
    -- MRPD Elevators
    MRPD = { -- Elevator ID
        [1] = {
            coords = vec3(460.38, -976.53, 29.25),
            heading = 181.79,
            title = 'Floor 1',
            description = 'Main Lobby',
            target = {
                coords = vec3(459.45, -977.6, 30.0),
                size = vec3(0.65, 0.25, 2.15),
                rotation = 0.0,
            },
            groups = {
                'police',
                'ambulance'
            },
        },
        [2] = {
            coords = vec3(460.95, -973.53, 36.80),
            heading = 181.79,
            title = 'Floor 2',
            description = 'Second Floor',
            target = {
                coords = vec3(460.0, -974.65, 37.0),
                size = vec3(0.65, 0.25, 1.0),
                rotation = 0.0,
            },
            groups = {
                'police',
                'ambulance'
            },
        },
        [3] = {
            coords = vec3(454.76, -974.17, 39.76),
            heading = 181.79,
            title = 'Floor 3',
            description = 'Roof',
            target = {
                coords = vec3(453.85, -975.3, 41.0),
                size = vec3(0.65, 0.25, 1.0),
                rotation = 0.0,
            },
            groups = {
                'police',
                'ambulance'
            },
        },
    },
    EMS = {
        [1] = {
            coords = vec3(-294.89, -591.04, 26.78),
            heading = 1.84,
            title = 'Floor 1',
            description = 'Lower Garage',
            target = {
                coords = vec3(-293.7, -589.55, 28.0),
                size = vec3(0.35, 0.2, 1.0),
                rotation = 0.0,
            },
            groups = {
                'police',
                'ambulance'
            },
        },
        [2] = {
            coords = vec3(-304.59, -590.56, 31.78),
            heading = 35.12,
            title = 'Floor 2',
            description = 'Main Floor',
            target = {
                coords = vec3(-304.5, -588.55, 33.0),
                size = vec3(0.35, 0.2, 1.0),
                rotation = 35.0,
            },
            groups = {
                'police',
                'ambulance'
            },
        },
        [3] = {
            coords = vec3(-304.57, -590.48, 36.34),
            heading = 32.08,
            title = 'Floor 3',
            description = 'ICU',
            target = {
                coords = vec3(-304.5, -588.55, 37.65),
                size = vec3(0.3, 0.3, 1.05),
                rotation = 305.25,
            },
            groups = {
                'police',
                'ambulance'
            },
        },
        [4] = {
            coords = vec3(-302.27, -593.39, 46.98),
            heading = 1.98,
            title = 'Floor 4',
            description = 'Roof',
            target = {
                coords = vec3(-301.15, -591.95, 48.25),
                size = vec3(0.5, 0.3, 1.2),
                rotation = 0.0,
            },
            groups = {
                'police',
                'ambulance'
            },
        },
    }
}