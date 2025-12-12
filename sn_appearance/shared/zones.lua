Zones = {}

--[[ TEMPLATE EXAMPLE
    Zones[#Zones+1] = {
        type = 'clothing',  (REQUIRED) options: clothing, barber, surgeon, locker
        label = 'Clothing Store', (OPTIONAL) will override default label for the type
        categories = { 'peds', 'face', 'faceFeatures', 'skin', 'hair', 'makeup', 'clothing', 'accessories', 'outfits'},  (OPTIONAL TABLE) will override the default type options
        charge = 999, (OPTIONAL) will override default cost for the type
        coords = vec4(0.0, 0.0, 0.0, 0.0), (REQUIRED)
        size = vec3(0.0, 0.0, 0.0), (OPTIONAL NOT NEEDED IF USING zone) 
        points = {    (OPTIONAL TABLE NOT NEEDED IF USING size) 
            vec3(0.0, 0.0, 0.0),
            vec3(0.0, 0.0, 0.0),
            vec3(0.0, 0.0, 0.0),
            vec3(0.0, 0.0, 0.0)
        },
        hideBlip = true,    (OPTIONAL)
        blip = { (OPTIONAL TABLE REMOVE IF NOT NEEDED WILL OVERRIDE DEFAULT)
            label = 'something',
            sprite = 0,
            color = 0,
            size = 0.7,
        },
        target = {  (OPTIONAL TABLE REMOVE IF NOT NEEDED)
            model = `modelName`,
            scenario = 'scenarioName',
            icon = 'iconName',
            label = 'targetLabel',
        },
        job = 'jobName', (OPTIONAL)
        jobs = {
            ['jobID'] = admin ranked,
            ['police'] = 2,
        },
        gang = 'gangName', (OPTIONAL)
        gangs = {
            ['jobID'] = admin ranked, 
            ['police'] = 2,
        },
        admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    }
]]

--------------- [[ JOB ZONES ]] ---------------

Zones[#Zones+1] = { -- mrpd example
    type = 'clothing',
    job = 'police',
    hideBlip = true,
    admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    coords = vec3(470.75, -974.9, 29.9),
    size = vec3(4.1, 5.1, 3.95),
    rotation = 0.0,
}

Zones[#Zones+1] = { -- mrpd example
    type = 'clothing',
    job = 'ambulance',
    hideBlip = true,
    admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    coords = vec3(-347.3, -589.1, 33.0),
	size = vec3(3.8, 2.9, 3.1),
	rotation = 305.0,
}

Zones[#Zones+1] = { -- mrpd example
    type = 'clothing',
    categories = { 'outfits' }, -- limit to only outfits
    hideBlip = true,
    job = 'autoexotics',
    admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    coords = vec3(538.85, -167.5, 55.0),
	size = vec3(2.8, 3.05, 3.1),
	rotation = 0.0,
}

Zones[#Zones+1] = { -- mrpd example
    type = 'clothing',
    categories = { 'outfits' }, -- limit to only outfits
    hideBlip = true,
    job = 'snrbuns',
    admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    coords = vec3(-500.75, -700.65, 34.0),
	size = vec3(1.65, 2.0, 3.0),
	rotation = 0.0,
}

Zones[#Zones+1] = { -- mrpd example
    type = 'clothing',
    categories = { 'outfits' }, -- limit to only outfits
    hideBlip = true,
    job = 'bahamamamas',
    admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    coords = vec3(-1380.1, -635.55, 30.0),
	size = vec3(2.6, 3.0, 4.0),
	rotation = 303.75,
}

Zones[#Zones+1] = { -- mrpd example
    type = 'barber',
    categories = { 'hair' }, -- limit to only outfits
    hideBlip = true,
    job = 'bahamamamas',
    admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    coords = vec3(-1381.7, -632.5, 30.0),
	size = vec3(1.75, 1.65, 4.0),
	rotation = 32.5,
}

Zones[#Zones+1] = { -- mrpd example
    type = 'clothing', 
    categories = { 'outfits' }, -- limit to only outfits
    hideBlip = true,
    job = 'bennys',
    admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    coords = vec3(136.75, -3052.25, 7.0),
	size = vec3(1.75, 3.0, 3.5),
	rotation = 0.0,
}

Zones[#Zones+1] = { -- mrpd example
    type = 'clothing', 
    categories = { 'outfits' }, -- limit to only outfits
    hideBlip = true,
    job = 'lonewolf',
    admin = 1, -- can create or delete outfits if you have Config.adminOutfits = true
    coords = vec3(-1001.7, -307.15, 45.0),
	size = vec3(1.55, 1.8, 4.0),
	rotation = 27.5,
}

--------------- [[ CLOTHING STORES ]] ---------------

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(74.95, -1400.1, 28.38, 356.76),
    charge = 100,
    points = {
        vec3(82.325272, -1401.202148, 29.924128),
        vec3(69.723412, -1400.625366, 29.924128),
        vec3(70.355408, -1386.656616, 29.924128),
        vec3(81.740181, -1386.783691, 29.924128),
    },
}

Zones[#Zones+1] = { -- Casino
    type = 'clothing',
    hideBlip = true,
    coords = vec4(963.12, 25.38, 71.46, 157.67),
    charge = 100,
    points = {
        vec3(961.87, 24.8, 71.46),
        vec3(961.09, 27.18, 72.54),
        vec3(963.62, 27.73, 71.46),
        vec3(964.11, 25.25, 71.46),
    },
}

Zones[#Zones+1] = { 
    type = 'clothing',
    hideBlip = true,
    coords = vec4(-2595.8, 1915.38, 163.73, 185.64),
    charge = 100,
    points = {
        vec3(-2595.23, 1916.79, 164.36),
        vec3(-2594.54, 1911.62, 163.73),
        vec3(-2596.54, 1911.28, 163.73),
        vec3(-2596.63, 1916.62, 164.3),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(425.84, -799.1, 28.49, 180.08),
    charge = 100,
    points = {
        vec3(418.885529, -798.462341, 30.341454),
        vec3(418.912292, -812.388123, 30.341454),
        vec3(430.562347, -812.444580, 30.341454),
        vec3(431.148315, -798.452026, 30.341454),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(-828.74, -1076.86, 10.33, 295.98),
    charge = 100,
    points = {
        vec3(-826.124939, -1083.722412, 12.147944),
        vec3(-813.558960, -1076.364014, 12.147944),
        vec3(-819.495300, -1066.080200, 12.147944),
        vec3(-831.878784, -1072.360596, 12.147944),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(-710.04, -152.57, 36.42, 124.26),
    charge = 100,
    points = {
        vec3(-702.949463, -159.870407, 38.099480),
        vec3(-711.291199, -164.742142, 38.099480),
        vec3(-720.964050, -147.988647, 38.099480),
        vec3(-712.859924, -144.428833, 38.099480),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(-1192.09, -767.22, 16.32, 217.57),
    charge = 100,
    points = {
        vec3(-1207.375488, -774.939819, 18.372007),
        vec3(-1206.264160, -776.579041, 18.372007),
        vec3(-1204.243530, -777.003784, 18.372007),
        vec3(-1202.217041, -775.549377, 18.372007),
        vec3(-1199.463623, -779.253296, 18.372007),
        vec3(-1201.429932, -780.744141, 18.372007),
        vec3(-1201.749023, -782.833740, 18.372007),
        vec3(-1200.561646, -783.657104, 18.372007),
        vec3(-1182.316406, -769.498901, 18.372007),
        vec3(-1187.645142, -762.314331, 18.372007),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(-163.59, -303.17, 38.73, 253.99),
    charge = 100,
    points = {
        vec3(-159.935150, -314.694214, 40.909576),
        vec3(-153.813858, -296.151276, 40.909576),
        vec3(-162.890366, -292.522644, 40.909576),
        vec3(-169.517349, -311.844666, 40.909576),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(-1449.98, -237.15, 48.81, 50.59),
    charge = 100,
    points = {
        vec3(-1448.984741, -224.729431, 51.849998),
        vec3(-1461.871094, -239.756836, 51.849998),
        vec3(-1454.920898, -246.847870, 51.849998),
        vec3(-1441.307739, -231.730347, 51.849998),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(125.43, -224.77, 53.56, 72.96),
    charge = 100,
    points = {
        vec3(134.086258, -210.018524, 55.920986),
        vec3(131.990143, -209.276337, 55.920986),
        vec3(130.074921, -210.170853, 55.920986),
        vec3(129.216080, -212.475250, 55.920986),
        vec3(124.852821, -210.909271, 55.920986),
        vec3(125.677734, -208.578033, 55.920986),
        vec3(124.791481, -206.659683, 55.920986),
        vec3(122.877518, -205.972336, 55.920986),
        vec3(115.901817, -228.488647, 55.920986),
        vec3(124.404594, -231.594299, 55.920986),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(-1106.94, 2706.07, 18.11, 312.4),
    charge = 100,
    points = {
        vec3(-1103.028809, 2699.822510, 19.484772),
        vec3(-1092.025635, 2709.660400, 19.484772),
        vec3(-1100.145874, 2718.405762, 19.484772),
        vec3(-1110.969727, 2709.693848, 19.484772),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(-3171.34, 1042.3, 19.86, 60.17),
    charge = 100,
    points = {
        vec3(-3161.616211, 1056.744751, 22.007656),
        vec3(-3163.399902, 1057.808960, 22.007656),
        vec3(-3165.403320, 1057.038818, 22.007656),
        vec3(-3166.406006, 1054.783325, 22.007656),
        vec3(-3170.650879, 1056.645508, 22.007656),
        vec3(-3169.676270, 1058.909180, 22.007656),
        vec3(-3170.436523, 1060.891479, 22.007656),
        vec3(-3172.289551, 1061.725708, 22.007656),
        vec3(-3180.732422, 1039.688599, 22.007656),
        vec3(-3172.437012, 1036.028931, 22.007656),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(1189.48, 2710.46, 37.22, 265.93),
    charge = 100,
    points = {
        vec3(1188.354004, 2703.277344, 38.909565),
        vec3(1202.507324, 2703.748047, 38.909565),
        vec3(1202.923950, 2715.242676, 38.909565),
        vec3(1188.328613, 2716.614990, 38.909565),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(614.12, 2763.92, 41.09, 279.1),
    charge = 100,
    points = {
        vec3(612.293518, 2746.828613, 42.861946),
        vec3(614.423157, 2746.980957, 42.861946),
        vec3(615.707336, 2751.065674, 42.861946),
        vec3(620.337219, 2751.394287, 42.861946),
        vec3(620.528870, 2748.924561, 42.861946),
        vec3(622.139160, 2747.531250, 42.861946),
        vec3(624.129028, 2747.658447, 42.861946),
        vec3(621.340332, 2771.090820, 42.861946),
        vec3(612.308167, 2770.464355, 42.861946),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(10.25, 6517.36, 30.88, 133.65),
    charge = 100,
    points = {
        vec3(6.172982, 6522.990234, 32.365734),
        vec3(-4.114038, 6513.082031, 32.365734),
        vec3(3.646380, 6504.499023, 32.365734),
        vec3(14.326038, 6513.410645, 32.365734),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vec4(1693.44, 4829.94, 41.06, 179.27),
    charge = 100,
    points = {
        vec3(1685.924438, 4830.168457, 43.022179),
        vec3(1688.066162, 4815.903809, 43.022179),
        vec3(1699.704468, 4817.282227, 43.022179),
        vec3(1699.146729, 4831.918457, 43.022179),
    },
}

Zones[#Zones+1] = {
    type = 'clothing',
    coords = vector4(-1449.41, -238.53, 48.81, 48.93),
    charge = 100,
    points = {
        vec3(-1461.34, -239.85, 49.4),
        vec3(-1454.77, -246.62, 49.4),
        vec3(-1440.29, -233.7, 49.4),
        vec3(-1448.5, -224.26, 49.4),
    },
}

--------------- [[ BARBER SHOP ]] ---------------

Zones[#Zones+1] = {
    type = 'barber',
    coords = vec4(134.76, -1707.9, 28.29, 143.48),
    charge = 100,
    points = {
        vec3(131.896896, -1710.254150, 29.620100),
        vec3(136.269470, -1713.879639, 29.620100),
        vec3(142.635956, -1706.379639, 29.620100),
        vec3(138.245499, -1702.695557, 29.620100),
    },
}

Zones[#Zones+1] = {
    type = 'barber',
    hideBlip = true,
    coords = vec4(-2599.63, 1914.43, 163.73, 217.31),
    charge = 100,
    points = {
        vec3(-2600.35, 1911.89, 163.73),
        vec3(-2600.55, 1916.14, 164.17),
        vec3(-2598.86, 1916.27, 164.4),
        vec3(-2598.56, 1913.11, 163.73),
    },
}

Zones[#Zones+1] = {
    type = 'barber',
    coords = vector4(-815.05, -186.77, 36.57, 60.66),
    charge = 100,
    points = {
        vec3(-825.693542, -182.274368, 37.927597),
        vec3(-819.502991, -192.987915, 37.927597),
        vec3(-798.863281, -181.780609, 37.927597),
        vec3(-805.132812, -169.255508, 37.927597),
    },
}

Zones[#Zones+1] = {
    type = 'barber',
    coords = vector4(-1284.13, -1115.79, 5.99, 167.83),
    charge = 100,
    points = {
        vec3(-1287.722168, -1114.759399, 7.656530),
        vec3(-1288.794189, -1120.511353, 7.656530),
        vec3(-1277.968018, -1120.511353, 7.656530),
        vec3(-1277.842285, -1114.759399, 7.656530),
    },
}

Zones[#Zones+1] = {
    type = 'barber',
    coords = vector4(1931.04, 3728.62, 31.84, 316.7),
    charge = 100,
    points = {
        vec3(1932.027588, 3724.789551, 33.488934),
        vec3(1937.560181, 3726.711914, 33.488934),
        vec3(1932.076904, 3736.200928, 33.488934),
        vec3(1927.092651, 3733.330078, 33.488934),
    },
}

Zones[#Zones+1] = {
    type = 'barber',
    coords = vector4(1211.76, -471.11, 65.21, 162.4),
    charge = 100,
    points = {
        vec3(1208.541626, -469.555786, 66.831665),
        vec3(1205.719116, -474.397156, 66.831665),
        vec3(1215.997803, -476.656494, 66.831665),
        vec3(1217.392578, -471.928162, 66.831665),
    },
}

Zones[#Zones+1] = {
    type = 'barber',
    coords = vector4(-31.15, -151.83, 56.08, 79.8),
    charge = 100,
    points = {
        vec3(-28.992392, -148.620041, 57.567703),
        vec3(-33.707726, -146.441528, 57.567703),
        vec3(-37.214718, -155.577957, 57.567703),
        vec3(-32.382214, -157.900070, 57.567703),
    },
}

Zones[#Zones+1] = {
    type = 'barber',
    coords = vector4(-277.98, 6230.13, 30.7, 139.58),
    charge = 100,
    points = {
        vec3(-279.988953, 6233.375488, 32.093445),
        vec3(-284.567200, 6230.173340, 32.093445),
        vec3(-277.152283, 6222.801758, 32.093445),
        vec3(-273.000061, 6226.409180, 32.093445),
    },
}

--------------- [[ TATTOO SHOPS ]] ---------------

Zones[#Zones+1] = {
    type = 'tattoo',
    coords = vec4(-1155.26, -1428.0, 3.95, 3.49),
    charge = 100,
    points = {
        vec3(-1151.8, -1421.44, 4.96),
        vec3(-1148.77, -1426.19, 5.0),
        vec3(-1156.1, -1431.44, 5.27),
        vec3(-1158.28, -1426.49, 5.25),
    },
}

Zones[#Zones+1] = {
    type = 'tattoo',
    coords = vec4(1323.41, -1653.81, 51.28, 56.79),
    charge = 100,
    points = {
        vec3(1322.34, -1660.35, 52.3),
        vec3(1317.88, -1653.57, 51.83),
        vec3(1324.33, -1648.58, 51.93),
        vec3(1329.34, -1653.99, 52.34),
    },
}

Zones[#Zones+1] = {
    type = 'tattoo',
    coords = vec4(323.5, 182.17, 102.59, 189.43),
    charge = 100,
    points = {
        vec3(328.43, 183.84, 103.52),
        vec3(325.89, 177.79, 103.59),
        vec3(318.09, 180.15, 103.86),
        vec3(320.55, 186.69, 103.8),
    },
}

Zones[#Zones+1] = {
    type = 'tattoo',
    coords = vec4(-3171.51, 1076.7, 19.83, 280.05),
    charge = 100,
    points = {
        vec3(-3169.38, 1070.58, 20.87),
        vec3(-3177.16, 1073.99, 20.86),
        vec3(-3172.78, 1081.99, 21.04),
        vec3(-3165.92, 1078.58, 21.05),
    },
}

Zones[#Zones+1] = {
    type = 'tattoo',
    coords = vec4(1865.39, 3748.35, 32.03, 146.13),
    charge = 100,
    points = {
        vec3(1863.86, 3743.92, 32.97),
        vec3(1860.0, 3750.38, 32.94),
        vec3(1865.95, 3754.22, 32.95),
        vec3(1870.3, 3747.0, 32.98),
    },
}

Zones[#Zones+1] = {
    type = 'tattoo',
    coords = vec4(-294.49, 6198.85, 30.49, 343.95),
    charge = 100,
    points = {
        vec3(-294.28, 6193.92, 31.39),
        vec3(-299.46, 6199.08, 31.44),
        vec3(-294.52, 6203.75, 31.47),
        vec3(-288.67, 6198.38, 31.28),
    },
}

-- Plastic Surgeon

Zones[#Zones+1] = {
    type = 'surgeon',
    categories = { 'face', 'faceFeatures', 'skin', 'makeup' },
    coords = vec4(-318.48, -565.34, 37.34, 305.76),
    charge = 100,
    points = {
        vec3(-321.29998779297, -564.70001220703, 37.0),
		vec3(-318.39999389648, -569.0, 37.0),
		vec3(-314.79998779297, -566.5, 37.0),
		vec3(-317.5, -563.0, 37.0),
    },
}