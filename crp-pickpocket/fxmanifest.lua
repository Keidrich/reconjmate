fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'Tiger'
description 'Pickpocketing Script'

shared_scripts { '@ox_lib/init.lua', 'config.lua', }

client_scripts { '@qbx_core/modules/playerdata.lua', 'client/*.lua', }

server_scripts {'server/*.lua', }

dependencies { '/onesync', 'ox_lib' }