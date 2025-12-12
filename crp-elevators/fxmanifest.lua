fx_version 'cerulean'
game 'gta5'
lua54 'yes'

description "CM8 Elevator Script"

author 'Tiger'

version '1.0.0'

client_scripts {
	'@qbx_core/modules/playerdata.lua',
	'client/*.lua',
}

server_scripts {
	'server/*.lua'
}

shared_scripts {
	'@ox_lib/init.lua',
	'config.lua'
}

dependencies {
	'ox_lib'
}
