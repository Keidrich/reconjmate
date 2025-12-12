fx_version 'cerulean'
game 'gta5'

Author 'Samuel#0008'
Version '1.1.9'

shared_scripts { '@ox_lib/init.lua', 'bridge/init.lua', 'bridge/shared.lua', 'config.lua' }

client_scripts { 'bridge/client.lua', 'client/*.lua', }

server_scripts { '@oxmysql/lib/MySQL.lua', 'bridge/server.lua', 'server/*.lua' } 

files { 'locales/*.json' }

lua54 'yes'

dependency '/assetpacks'