fx_version 'cerulean'
game 'gta5'
lua54 'yes'

description "CM8 Storage System"

author 'Tiger'

version '1.0.0'

client_scripts {
	'@qbx_core/modules/playerdata.lua',
	'client/*.lua',
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
	'server/*.lua'
}

shared_scripts {
	'@ox_lib/init.lua',
	'config.lua'
}
