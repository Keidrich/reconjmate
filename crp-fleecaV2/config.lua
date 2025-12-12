Config = {}

Config.RequiredCops = 0

Config.Fleecas = {
    [1] = {
        name = 'Vespucci Blvd',
        vaultcoords = vec3(146.92, -1047.57, 29.37),
        laptop = vec4(146.27, -1047.37, 29.37, 253.99),
        object = `kivo_fleeca_vaultdoor`,
        heading = {
            closed = 70.0,
            open = 160.0
        },
        isOpened = false,
        officecoords = vec4(145.66, -1043.95, 29.37, 69.16),
        pc = {
            coords = vec3(144.0, -1040.8, 29.0),
            size = vec3(1.0, 0.9, 2.4),
            rotation = 340.0,
        },
        gate = {
            coords = vec3(145.75, -1045.75, 29.0),
            size = vec3(1.6, 1.15, 3.15),
            rotation = 340.0,
            heading = 158.88,
        },
        thermite = {
            [1] = {
                coords = vec3(148.75, -1050.35, 29.0),
                size = vec3(1.75, 1.50, 3.0),
                rotation = 340.0,
                pos = vec4(148.42, -1050.86, 29.37, 161.63),
            },
            [2] = {
                coords = vec3(146.3, -1052.4, 29.4),
                size = vec3(1.65, 1.15, 2.05),
                rotation = 250.0,
                pos = vec4(145.81, -1052.25, 29.37, 70.15),
            }
        },
        lockers = {
            [1] = {
                coords = vec3(150.1, -1052.55, 29.0),
                size = vec3(1.0, 0.7, 2.5),
                rotation = 340.0,
                pos = vec4(149.32, -1052.32, 29.37, 253.01),
                isBusy = false,
                isOpened = false
            },
            [2] = {
                coords = vec3(149.5, -1054.0, 29.0),
                size = vec3(0.9, 0.7, 2.5),
                rotation = 340.0,
                pos = vec4(148.84, -1053.74, 29.37, 249.78),
                isBusy = false,
                isOpened = false
            },
            [3] = {
                coords = vec3(148.0, -1055.05, 29.0),
                size = vec3(0.7, 0.75, 2.35),
                rotation = 339.5,
                pos = vec4(148.31, -1054.04, 29.37, 162.09),
                isBusy = false,
                isOpened = false
            },
            [4] = {
                coords = vec3(147.0, -1054.7, 29.0),
                size = vec3(0.7, 0.75, 2.35),
                rotation = 339.5,
                pos = vec4(147.48, -1053.76, 29.37, 160.24),
                isBusy = false,
                isOpened = false
            },
        },
        trolleys = {
            { coords = vec3(142.28, -1051.98, 28.37), heading = 68.1 },
            { coords = vec3(144.14, -1052.92, 28.37), heading = 68.1 },
        },
        secure = {
            coords = vec3(150.95, -1047.55, 29.0),
            size = vec3(0.5, 0.45, 2.1),
            rotation = 340.0, 
        }
    },
    [2] = {
        name = 'Meteor St',
        vaultcoords = vec3(311.1, -285.9, 54.0), -- Vault door
        laptop = vec4(310.75, -285.77, 54.16, 250.29), -- Laptop ped position coords
        object = `kivo_fleeca_vaultdoor`,
        heading = {
            closed = 70.0,
            open = 160.0
        },
        isOpened = false,
        officecoords = vec4(310.05, -282.4, 54.0, 69.0), -- Office door box zone
        pc = { -- Office PC box target
            coords = vec3(308.3, -279.15, 54.0),
            size = vec3(0.8, 0.8, 1.8),
            rotation = 340.0,
        },
        gate = { -- Security gate box zone
            coords = vec3(310.05, -284.3, 54.0),
            size = vec3(1.15, 1.4, 2.3),
            rotation = 340.0,
            heading = 158.88,
        },
        thermite = { -- Thermite box zones
            [1] = {
                coords = vec3(313.05, -288.85, 54.0),
                size = vec3(1.55, 1.1, 2.65),
                rotation = 340.0,
                pos = vec4(312.8, -289.23, 54.16, 161.2),
            },
            [2] = {
                coords = vec3(310.5, -290.75, 54.0),
                size = vec3(1.55, 1.1, 2.65),
                rotation = 250.0,
                pos = vec4(310.15, -290.65, 54.16, 72.24),
            }
        },
        lockers = {
            [1] = {
                coords = vec3(314.5, -291.0, 54.0),
                size = vec3(0.5, 0.6, 2.4),
                rotation = 340.0,
                pos = vec4(313.57, -290.67, 54.16, 254.64),
                isBusy = false,
                isOpened = false
            },
            [2] = {
                coords = vec3(314.1, -292.15, 54.0),
                size = vec3(0.5, 0.6, 2.4),
                rotation = 340.0,
                pos = vec4(313.21, -291.77, 54.16, 250.6),
                isBusy = false,
                isOpened = false
            },
            [3] = {
                coords = vec3(312.35, -293.3, 54.0),
                size = vec3(0.5, 0.6, 2.4),
                rotation = 250.0,
                pos = vec4(312.61, -292.34, 54.16, 159.49),
                isBusy = false,
                isOpened = false
            },
            [4] = {
                coords = vec3(311.45, -293.0, 54.0),
                size = vec3(0.5, 0.6, 2.4),
                rotation = 250.0,
                pos = vec4(311.8, -292.08, 54.16, 161.09),
                isBusy = false,
                isOpened = false
            },
        },
        trolleys = {
            { coords = vec3(308.13, -290.96, 53.16), heading = 250.0 },
            { coords = vec3(306.65, -290.4, 53.16), heading = 250.0 },
        },
        secure = {
            coords = vec3(315.25, -285.9, 54.0),
            size = vec3(0.5, 0.5, 1.7),
            rotation = 340.0,
        }
    },
    [3] = {
        name = 'Hawick Ave',
        vaultcoords = vec3(-354.05, -56.8, 49.0), -- Vault door
        laptop = vec4(-354.26, -56.59, 49.04, 253.51), -- Laptop ped position coords
        object = `kivo_fleeca_vaultdoor`,
        heading = {
            closed = 70.0,
            open = 160.0
        },
        isOpened = false,
        officecoords = vec4(-355.1, -53.25, 49.0, 69.0), -- Office door box zone
        pc = { -- Office PC box target
            coords = vec3(-356.8, -50.0, 49.0),
            size = vec3(0.8, 0.8, 1.6),
            rotation = 340.0,
        },
        gate = { -- Security gate box zone
            coords = vec3(-354.95, -55.0, 49.0),
            size = vec3(1.1, 1.0, 2.45),
            rotation = 340.0,
            heading = 158.88,
        },
        thermite = { -- Thermite box zones
            [1] = {
                coords = vec3(-351.9, -59.6, 49.0),
                size = vec3(1.5, 1.2, 2.5),
                rotation = 341.0,
                pos = vec4(-352.2, -60.01, 49.04, 165.82),
            },
            [2] = {
                coords = vec3(-354.35, -61.6, 49.0),
                size = vec3(1.5, 1.15, 2.5),
                rotation = 251.0,
                pos = vec4(-354.82, -61.52, 49.04, 75.82),
            }
        },
        lockers = {
            [1] = {
                coords = vec3(-350.5, -61.85, 49.0),
                size = vec3(0.4, 0.55, 1.95),
                rotation = 340.0,
                pos = vec4(-351.38, -61.5, 49.04, 251.02),
                isBusy = false,
                isOpened = false
            },
            [2] = {
                coords = vec3(-350.9, -63.05, 49.0),
                size = vec3(0.4, 0.55, 1.95),
                rotation = 340.0,
                pos = vec4(-351.75, -62.63, 49.04, 251.24),
                isBusy = false,
                isOpened = false
            },
            [3] = {
                coords = vec3(-352.5, -64.1, 49.0),
                size = vec3(0.4, 0.55, 1.95),
                rotation = 250.0,
                pos = vec4(-352.34, -63.2, 49.04, 161.8),
                isBusy = false,
                isOpened = false
            },
            [4] = {
                coords = vec3(-353.5, -63.75, 49.0),
                size = vec3(0.4, 0.55, 1.95),
                rotation = 250.0,
                pos = vec4(-353.11, -62.89, 49.04, 159.46),
                isBusy = false,
                isOpened = false
            },
        },
        trolleys = {
            { coords = vec3(-356.81, -61.79, 48.04), heading = 250.0 },
            { coords = vec3(-358.14, -61.33, 48.04), heading = 250.0 },
        },
        secure = {
            coords = vec3(-349.8, -56.7, 49.0),
            size = vec3(0.5, 0.55, 1.4),
            rotation = 340.0,
        }
    },
    [4] = {
        name = 'Boulevard Del Perro',
        vaultcoords = vec3(-1209.85, -337.7, 38.0), -- Vault door (laptop zone)
        laptop = vec4(-1210.18, -337.8, 37.8, 300.97), -- Laptop ped position coords
        object = `kivo_fleeca_vaultdoor`,
        heading = {
            closed = 117.0,
            open = 207.0
        },
        isOpened = false,
        officecoords = vec4(-1213.03, -335.95, 37.8, 119.36), -- Office door box zone
        pc = { -- Office PC box target
            coords = vec3(-1216.7, -334.9, 38.0),
            size = vec3(0.6, 0.75, 1.25),
            rotation = 299.0,
        },
        gate = { -- Security gate box zone
            coords = vec3(-1211.75, -337.15, 38.0),
            size = vec3(1.15, 1.05, 2.6),
            rotation = 26.5,
            heading = 207.26,
        },
        thermite = { -- Thermite box zones
            [1] = {
                coords = vec3(-1206.35, -338.2, 38.0),
                size = vec3(1.45, 1.05, 2.4),
                rotation = 27.25,
                pos = vec4(-1206.21, -338.63, 37.8, 211.13),
            },
            [2] = {
                coords = vec3(-1206.65, -341.35, 38.0),
                size = vec3(1.45, 1.05, 2.4),
                rotation = 117.25,
                pos = vec4(-1207.03, -341.61, 37.8, 121.35),
            }
        },
        lockers = {
            [1] = {
                coords = vec3(-1203.8, -338.65, 38.0),
                size = vec3(0.35, 0.6, 2.4),
                rotation = 26.25,
                pos = vec4(-1204.56, -338.99, 37.8, 297.37),
                isBusy = false,
                isOpened = false
            },
            [2] = {
                coords = vec3(-1203.2, -339.8, 38.0),
                size = vec3(0.35, 0.6, 2.4),
                rotation = 26.25,
                pos = vec4(-1204.02, -340.1, 37.8, 296.62),
                isBusy = false,
                isOpened = false
            },
            [3] = {
                coords = vec3(-1203.6, -341.7, 38.0),
                size = vec3(0.35, 0.6, 2.4),
                rotation = 297.25,
                pos = vec4(-1204.14, -340.94, 37.8, 204.1),
                isBusy = false,
                isOpened = false
            },
            [4] = {
                coords = vec3(-1204.3, -342.1, 38.0),
                size = vec3(0.35, 0.6, 2.4),
                rotation = 297.75,
                pos = vec4(-1204.74, -341.34, 37.8, 207.04),
                isBusy = false,
                isOpened = false
            },
        },
        trolleys = {
            { coords = vec3(-1208.28, -343.43, 36.8), heading = 119.34 },
            { coords = vec3(-1209.83, -343.95, 36.8), heading = 119.34 },
        },
        secure = {
            coords = vec3(-1206.95, -334.6, 38.0),
            size = vec3(0.45, 0.45, 1.2),
            rotation = 26.5,
        }
    },
    [5] = {
        name = 'Great Ocean Highway',
        vaultcoords = vec3(-2955.1, 482.1, 16.0), -- Vault door (laptop zone)
        laptop = vec4(-2955.21, 481.81, 15.7, 2.45), -- Laptop ped position coords
        object = `kivo_fleeca_vaultdoor`,
        heading = {
            closed = 178.0,
            open = 268.0
        },
        isOpened = false,
        officecoords = vec4(-2958.23, 480.13, 15.7, 180.48), -- Office door box zone
        pc = { -- Office PC box target
            coords = vec3(-2960.9, 477.4, 16.0),
            size = vec3(0.6, 0.75, 0.95),
            rotation = 359.0,
        },
        gate = { -- Security gate box zone
            coords = vec3(-2956.55, 480.6, 16.0),
            size = vec3(1, 1.15, 2.65),
            rotation = 358.75,
            heading = 268.49,
        },
        thermite = { -- Thermite box zones
            [1] = {
                coords = vec3(-2952.9, 484.8, 16.0),
                size = vec3(1.0, 1.4, 2.7),
                rotation = 358.0,
                pos = vec4(-2952.49, 484.75, 15.7, 272.3),
            },
            [2] = {
                coords = vec3(-2950.4, 483.0, 16.0),
                size = vec3(1.0, 1.4, 2.7),
                rotation = 268.0,
                pos = vec4(-2950.38, 482.61, 15.7, 183.23),
            }
        },
        lockers = {
            [1] = {
                coords = vec3(-2951.4, 486.75, 16.0),
                size = vec3(0.55, 0.4, 1.7),
                rotation = 356.25,
                pos = vec4(-2951.46, 485.94, 15.7, 357.26),
                isBusy = false,
                isOpened = false
            },
            [2] = {
                coords = vec3(-2949.95, 486.7, 16.0),
                size = vec3(0.55, 0.4, 1.7),
                rotation = 356.75,
                pos = vec4(-2950.22, 485.96, 15.7, 358.0),
                isBusy = false,
                isOpened = false
            },
            [3] = {
                coords = vec3(-2948.6, 485.45, 16.0),
                size = vec3(0.55, 0.4, 1.7),
                rotation = 268.0,
                pos = vec4(-2949.47, 485.5, 15.7, 266.25),
                isBusy = false,
                isOpened = false
            },
            [4] = {
                coords = vec3(-2948.6, 484.6, 16.0),
                size = vec3(0.55, 0.4, 1.7),
                rotation = 268.0,
                pos = vec4(-2949.5, 484.66, 15.7, 269.21),
                isBusy = false,
                isOpened = false
            },
        },
        trolleys = {
            { coords = vec3(-2949.46, 480.84, 14.7), heading = 177.5 },
            { coords = vec3(-2949.49, 478.86, 14.7), heading = 177.5 },
        },
        secure = {
            coords = vec3(-2956.45, 486.05, 16.0),
            size = vec3(0.45, 0.4, 1.4),
            rotation = 356.5,
        }
    },
    [6] = {
        name = 'Route 68',
        vaultcoords = vec3(1175.7, 2714.05, 38.0), -- Vault door (laptop zone)
        laptop = vec4(1175.89, 2714.14, 38.16, 94.02), -- Laptop ped position coords
        object = `kivo_fleeca_vaultdoor`,
        heading = {
            closed = -90.0,
            open = 0.0
        },
        isOpened = false,
        officecoords = vec4(1177.85, 2711.29, 38.16, 270.64), -- Office door box zone
        pc = { -- Office PC box target
            coords = vec3(1180.6, 2708.65, 38.0),
            size = vec3(0.75, 0.7, 1.7),
            rotation = 0.0,
        },
        gate = { -- Security gate box zone
            coords = vec3(1177.15, 2712.9, 38.0),
            size = vec3(1.1, 1.0, 2.75),
            rotation = 359.75,
            heading = 358.19,
        },
        thermite = { -- Thermite box zones
            [1] = {
                coords = vec3(1172.85, 2716.3, 38.0),
                size = vec3(1.55, 1.15, 2.8),
                rotation = 359.5,
                pos = vec4(1172.9, 2716.81, 38.16, 4.31),
            },
            [2] = {
                coords = vec3(1174.5, 2719.0, 38.0),
                size = vec3(1.55, 1.1, 2.8),
                rotation = 269.5,
                pos = vec4(1174.94, 2718.99, 38.16, 273.26),
            }
        },
        lockers = {
            [1] = {
                coords = vec3(1170.7, 2718.0, 38.0),
                size = vec3(0.6, 0.7, 2.45),
                rotation = 0.0,
                pos = vec4(1171.67, 2717.82, 38.16, 90.8),
                isBusy = false,
                isOpened = false
            },
            [2] = {
                coords = vec3(1170.7, 2719.25, 38.0),
                size = vec3(0.6, 0.7, 2.45),
                rotation = 0.0,
                pos = vec4(1171.64, 2719.02, 38.16, 88.73),
                isBusy = false,
                isOpened = false
            },
            [3] = {
                coords = vec3(1172.0, 2720.65, 38.0),
                size = vec3(0.3, 0.6, 2.0),
                rotation = 270.0,
                pos = vec4(1172.09, 2719.77, 38.16, 0.09),
                isBusy = false,
                isOpened = false
            },
            [4] = {
                coords = vec3(1172.9, 2720.65, 38.0),
                size = vec3(0.3, 0.6, 2.0),
                rotation = 270.0,
                pos = vec4(1172.89, 2719.83, 38.16, 359.36),
                isBusy = false,
                isOpened = false
            },
        },
        trolleys = {
            { coords = vec3(1177.12, 2719.85, 37.16), heading = 271.91 },
            { coords = vec3(1178.86, 2719.86, 37.16), heading = 271.91 },
        },
        secure = {
            coords = vec3(1171.7, 2712.8, 38.0),
            size = vec3(0.4, 0.4, 1.45),
            rotation = 0.0,
        }
    },
}