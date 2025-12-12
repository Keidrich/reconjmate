fx_version 'cerulean'
game 'gta5'
lua54 'yes'
author 'Tiger'
version '1.3.0'

shared_scripts {
	'@ox_lib/init.lua',
	'shared/*.lua',
}

client_scripts {
	'@qbx_core/modules/playerdata.lua',
	'client/*.lua',
	'shared/*.lua',
}
server_scripts {
	'server/*.lua',
	'shared/*.lua',
}

dependency '/assetpacks'