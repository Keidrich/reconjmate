fx_version 'cerulean'
game 'gta5'
lua54 'yes'

description "Player Control Script"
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
	'@qbx_core/modules/lib.lua'
}

dependencies {
	'ox_lib'
}
