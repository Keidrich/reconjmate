--[[
	THANK YOU FOR YOUR PURCHASE!

	TO SET COLOR ADD TO CFG:

	setr skeletonnetworks:primaryColor [31, 193, 193]
]]

Config = {
	splitTop = 0, -- 0 = shirt and jacket will be one, 1 = shirt and jacket will have sepreate buttons, 2 = split but only for female ped

	disableKeybind = false, -- set to true to disable the use of keybind
	defaultKey = 'n', -- default key used for open/close of menu
	command = 'clothing', -- /command used for open/close of menu
    commandHelpText = 'Toggle Clothing', -- help text when using command

	useCamera = true, -- places the camera where the player can see everything
	useBlur = true, -- blur background (only works with useCamera)
	allowInVehicle = false, -- allow menu to be used in vehicles
	showProps = true, -- true will show prop items (hats, glasses, ear, watch, bracelet)
	hairCommand = true, -- add hair /hair [hairid] command
	iconSize = {
		main = 5.0,
		props = 3.5
	},
}

local linkedFemale = math.random(0,11)
clothingSettings = {
	pants = {
		command = 'pants',
        helpCommand = 'Take pants on/off',
        animation = {animDict = 'rcmextreme3', animName = 'idle', flag = 1, duration = 1000},
		models = {
			[`mp_m_freemode_01`] = {
				[4] = {drawableId = 61, textureId = math.random(0,13)}, -- legs
			},
			[`mp_f_freemode_01`] = {
				[4] = {drawableId = 17, textureId = linkedFemale}, -- legs
			},	
		}
	},
	shirt = {
		command = 'shirt',
        helpCommand = 'Take shirt on/off',
        animation = {animDict = 'missmic4', animName = 'michael_tux_fidget', flag = 16, duration = 1000},
		models = {
			[`mp_m_freemode_01`] = {
				[3] = {drawableId = 15, textureId = 0}, -- hands
				[8] = {drawableId = 15, textureId = 0}, -- shirt
			},
			[`mp_f_freemode_01`] = {
				[3] = {drawableId = 15, textureId = 0}, -- hands
				[8] = {drawableId = 14, textureId = 0}, -- shirt
			},	
		}
    },
	jacket = {
		command = 'jacket',
        helpCommand = 'Take jacket on/off',
        animation = {animDict = 'missmic4', animName = 'michael_tux_fidget', flag = 16, duration = 1000},
		models = {
			[`mp_m_freemode_01`] = {
				[11] = {drawableId = 15, textureId = 0}, -- jacket
			},
			[`mp_f_freemode_01`] = {
				[11] = {drawableId = 18, textureId = linkedFemale}, -- jacket
			},	
		}
    },
	shoes = {
		command = 'shoes',
        helpCommand = 'Take shoes on/off',
        animation = {animDict = 'random@domestic', animName = 'pickup_low', flag = 16, duration = 1000},
		models = {
			[`mp_m_freemode_01`] = {
				[6] = {drawableId = 34, textureId = 0}, -- shoes
			},
			[`mp_f_freemode_01`] = {
				[6] = {drawableId = 35, textureId = 0}, -- shoes
			},	
		}
	},
	bag = {
		command = 'bag',
        helpCommand = 'Take bag on/off',
        animation = {animDict = 'missmic4', animName = 'michael_tux_fidget', flag = 16, duration = 1000},
		models = {
			[`mp_m_freemode_01`] = {
				[5] = {drawableId = 0, textureId = 0}, -- bag
			},
			[`mp_f_freemode_01`] = {
				[5] = {drawableId = 0,textureId = 0}, -- bag
			},	
		}
	},
	vest = {
		command = 'vest',
        helpCommand = 'Take vest on/off',
        animation = {animDict = 'missmic4', animName = 'michael_tux_fidget', flag = 16, duration = 1000},
		models = {
			[`mp_m_freemode_01`] = {
				[9] = {drawableId = 0,textureId = 0}, -- vest
			},
			[`mp_f_freemode_01`] = {
				[9] = {drawableId = 0,textureId = 0}, -- vest
			},	
		}
	},
	mask = {
		command = 'mask',
        helpCommand = 'Take mask on/off',
        animation = {animDict = 'missminuteman_1ig_2', animName = 'tasered_2', flag = 16, duration = 1000},
		models = {
			[`mp_m_freemode_01`] = {
				[1] = {drawableId = 0,textureId = 0}, -- mask
			},
			[`mp_f_freemode_01`] = {
				[1] = {drawableId = 0,textureId = 0}, -- mask
			},	
		}
	},
	necklace = {
		command = 'necklace',
        helpCommand = 'Take necklace on/off',
        animation = {animDict = 'clothingtie', animName = 'try_tie_positive_a', flag = 16, duration = 1000},
		models = {
			[`mp_m_freemode_01`] = {
				[7] = {drawableId = 0,textureId = 0}, -- neck Accessory
			},
			[`mp_f_freemode_01`] = {
				[7] = {drawableId = 0,textureId = 0}, -- neck Accessory
			},	
		}
	},
	hat = {
		command = 'hat',
        helpCommand = 'Take hat on/off',
        animation = {animDict = 'missminuteman_1ig_2', animName = 'tasered_2', flag = 16, duration = 1000},
		propIndex = 0,
	},
	glasses = {
		command = 'glasses',
        helpCommand = 'Take glasses on/off',
        animation = {animDict = 'missminuteman_1ig_2', animName = 'tasered_2', flag = 16, duration = 1000},
		propIndex = 1,
	},
	ear = {
		command = 'ear',
        helpCommand = 'Take ear on/off',
        animation = {animDict = 'missminuteman_1ig_2', animName = 'tasered_2', flag = 16, duration = 1000},
		propIndex = 2,
	},
	watch = {
		command = 'watch',
        helpCommand = 'Take watch on/off',
        animation = {animDict = 'missmic4', animName = 'michael_tux_fidget', flag = 16, duration = 750},
		propIndex = 6,
	},
	bracelet = {
		command = 'bracelet',
        helpCommand = 'Take bracelet on/off',
        animation = {animDict = 'missmic4', animName = 'michael_tux_fidget', flag = 16, duration = 750},
		propIndex = 7,
	},
	hair = {
		command = 'hair',
        helpCommand = 'Hair [id] to change hair style',
        animation = {animDict = 'missminuteman_1ig_2', animName = 'tasered_2', flag = 16, duration = 1000},
	},
}