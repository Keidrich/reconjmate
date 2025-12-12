fx_version 'cerulean'
game 'gta5'

Author 'Samuel#0008'
Version '1.3.2'

client_scripts { 'bridge/client.lua', 'client/*.lua', }

shared_scripts { '@ox_lib/init.lua', 'bridge/init.lua', 'bridge/shared.lua', 'configs/*.lua', }

server_scripts { '@oxmysql/lib/MySQL.lua', 'bridge/server.lua', 'server/*.lua' } 

files { 'locales/*.json' }

lua54 'yes'

escrow_ignore { '**/*.lua', 'configs/*.lua' }
dependency '/assetpacks'