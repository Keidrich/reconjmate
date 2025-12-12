fx_version 'cerulean'
game 'gta5'

Author 'Samuel#0008'
Version '1.0.7'

client_scripts { 'client/*.lua' }

shared_scripts { '@sd_lib/init.lua', '@ox_lib/init.lua', 'config.lua', }

server_scripts { 'server/*.lua', }

files { 'locales/*.json' }

lua54 'yes'

escrow_ignore { '**/*.lua', 'config.lua' }
dependency '/assetpacks'