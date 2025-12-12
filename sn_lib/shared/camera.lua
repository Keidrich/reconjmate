DEFAULTCAMOFFSETS = {
    drawable = {
        [0] = {
            id = 'head',
            camOffset = vec3(-1.28, 0.0, 1.582),
            entityOffsetHeading = 90,
            cropSize = {0.31,0.0},
        },
        [1] = {
            id = 'mask',
            camOffset = vec3(-1.52, 0.0, 1.58),
            entityOffsetHeading = 80,
            cropSize = {0.32,0.1},
        },
        [2] = {
            id = 'hairs',
            camOffset = vec3(-1.48, 0.0, 1.58),
            entityOffsetHeading = 80,
            cropSize = {0.32,0.15},
            usePed = true, -- use current ped to take the images
        },
        [3] = {
            id = 'hands',
            camOffset = vec3(-2.4, -0.05, 1.18),
            entityOffsetHeading = 70,
            cropSize = {0.32,0.1},
        },
        [4] = {
            id = 'legs',
            camOffset = vec3(-2.25, 0.0, 0.5),
            entityOffsetHeading = 90,
            cropSize = {0.35,0.1},
        },
        [5] = {
            id = 'bag',
            camOffset = vec3(-2.05, 0.05, 1.25),
            entityOffsetHeading = 70 + 180,
            cropSize = {0.32,0.1},
        },
        [6] = {
            id = 'shoes',
            camOffset = vec3(-1.7, 0.03, 0.03),
            entityOffsetHeading = 70,
            cropSize = {0.32,0.1},
        },
        [7] = {
            id = 'neck',
            camOffset = vec3(-2.05, -0.05, 1.25),
            entityOffsetHeading = 70,
            cropSize = {0.32,0.1},
        },
        [8] = {
            id = 'shirt',
            camOffset = vec3(-2.05, 0.0, 1.1),
            entityOffsetHeading = 90,
            cropSize = {0.32,0.1},
        },
        [9] = {
            id = 'vest',
            camOffset = vec3(-2.05, -0.05, 1.1),
            entityOffsetHeading = 70,
            cropSize = {0.32,0.1},
        },
        [10] = {
            id = 'decals',
            camOffset = vec3(-2.05, -0.05, 1.25),
            entityOffsetHeading = 70,
            cropSize = {0.32,0.1},
        },
        [11] = {
            id = 'jacket',
            camOffset = vec3(-2.05, -0.05, 1.1),
            entityOffsetHeading = 70,
            cropSize = {0.32,0.1},
        }
    },
    accessory = {
        [0] = {
            id = 'hat',
            camOffset = vec3(-1.55, 0.0, 1.6),
            entityOffsetHeading = 80,
            cropSize = {0.32,0.1},
        },
        [1] = {
            id = 'glasses',
            camOffset = vec3(-1.55, 0.0, 1.6),
            entityOffsetHeading = 80,
            cropSize = {0.32,0.3},
        },
        [2] = {
            id = 'ear',
            camOffset = vec3(-1.35, -0.007, 1.5),
            entityOffsetHeading = 70,
            cropSize = {0.32,0.1},
        },
        [6] = {
            id = 'watch',
            camOffset = vec3(-1.65, -0.04, 0.88),
            entityOffsetHeading = 0,
            cropSize = {0.32,0.1},
        },
        [7] = {
            id = 'bracelet',
            camOffset = vec3(-1.65, 0.03, 0.88),
            entityOffsetHeading = 180,
            cropSize = {0.32,0.1},
        },
    },
    tattoo = {
        ZONE_TORSO = { -- torso
            camOffset = vec3(-2.05, 0.0, 1.18),
            entityOffsetHeading = 90,
            cropSize = {0.37,0.25},
            presets = {
                {label='Front', cam = vec3(-2.05, 0.0, 1.18), obj = vec4(-1.0, 0.0, -0.1, 90.0)},
                {label='Front Left', cam = vec3(-2.05, 0.0, 1.1), obj = vec4(-1.0, 0.0, -0.1, 45.0)},
                {label='Front Right', cam = vec3(-2.05, 0.0, 1.1), obj = vec4(-1.0, 0.0, -0.1, 135.0)},
                {label='Back', cam = vec3(-2.05, 0.0, 1.18), obj = vec4(-1.0, 0.0, -0.1, -90.0)},
                {label='Back Left', cam = vec3(-2.05, 0.0, 1.1), obj = vec4(-1.0, 0.0, -0.1, -45.0)},
                {label='Back Right', cam = vec3(-2.05, 0.0, 1.1), obj = vec4(-1.0, 0.0, -0.1, -135.0)},
            }
        },
        ZONE_HEAD = {
            camOffset = vec3(-1.5, 0.0, 1.57),
            entityOffsetHeading = 90,
            cropSize = {0.37,0.2},
            presets = {
                {label='Front', cam = vec3(-1.5, 0.0, 1.57), obj = vec4(-1.0, 0.0, -0.1, 90.0)},
                {label='Back', cam = vec3(-1.5, 0.0, 1.57), obj = vec4(-1.0, 0.0, -0.1, -90.0)},
                {label='Left', cam = vec3(-1.5, 0.0, 1.57), obj = vec4(-1.0, 0.0, -0.1, 180.0)},
                {label='Right', cam = vec3(-1.5, 0.0, 1.57), obj = vec4(-1.0, 0.0, -0.1, 0.0)},
            }
        },
        ZONE_LEFT_ARM = {
            camOffset = vec3(-2.1, -0.4, 1.04),
            entityOffsetHeading = 90.0,
            cropSize = {0.37,0.2},
            presets = {
                {label='Front', cam = vec3(-2.1, -0.4, 1.04), obj = vec4(-1.0, 0.0, -0.1, 90.0)},
                {label='Side Front', cam = vec3(-2.4, -0.1, 0.99), obj = vec4(-1.0, 0.0, -0.1, 30.0)},
                {label='Back', cam = vec3(-2.1, 0.4, 1.04), obj = vec4(-1.0, 0.0, -0.1, -90.0)},
                {label='Side Back', cam = vec3(-2.4, 0.1, 0.99), obj = vec4(-1.0, 0.0, -0.1, -30.0)},
            }
        },
        ZONE_RIGHT_ARM = {
            camOffset = vec3(-2.1, 0.4, 1.04),
            entityOffsetHeading = 90,
            cropSize = {0.37,0.2},
            presets = {
                {label='Front', cam = vec3(-2.1, 0.4, 1.04), obj = vec4(-1.0, 0.0, -0.1, 90.0)},
                {label='Side Front', cam = vec3(-2.4, 0.1, 0.99), obj = vec4(-1.0, 0.0, -0.1, 160.0)},
                {label='Back', cam = vec3(-2.1, -0.4, 1.04), obj = vec4(-1.0, 0.0, -0.1, -90.0)},
                {label='Side Back', cam = vec3(-2.4, -0.1, 0.99), obj = vec4(-1.0, 0.0, -0.1, 210.0)},
            }
        },
        ZONE_LEFT_LEG = {
            camOffset = vec3(-2.5, -0.12, 0.35),
            entityOffsetHeading = 90,
            cropSize = {0.4, 0.2},
            presets = {
                {label='Front', cam = vec3(-2.5, -0.12, 0.35), obj = vec4(-1.0, 0.0, -0.1, 90.0)},
                {label='Back', cam = vec3(-2.5, 0.12, 0.35), obj = vec4(-1.0, 0.0, -0.1, -90.0)},
                {label='Side', cam = vec3(-2.5, 0.0, 0.35), obj = vec4(-1.0, 0.0, -0.1, 0.0)},
            }
        },
        ZONE_RIGHT_LEG = {
            camOffset = vec3(-2.5, 0.12, 0.35),
            entityOffsetHeading = 90,
            cropSize = {0.4,0.2},
            presets = {
                {label='Front', cam = vec3(-2.5, 0.12, 0.35), obj = vec4(-1.0, 0.0, -0.1, 90.0)},
                {label='Back', cam = vec3(-2.5, -0.12, 0.35), obj = vec4(-1.0, 0.0, -0.1, -90.0)},
                {label='Side', cam = vec3(-2.5, 0.0, 0.35), obj = vec4(-1.0, 0.0, -0.1, -180.0)},
            }
        },
    }
}