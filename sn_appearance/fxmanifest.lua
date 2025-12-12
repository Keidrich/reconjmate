fx_version 'cerulean'
game "gta5"

description 'SkeletonNetworks'
version '2.0.10'
lua54 'yes'

ui_page 'build/index.html'
--ui_page 'http://localhost:3000/'

shared_scripts {
    '@sn_lib/main.lua',
    'config.lua',
    'shared/zones.lua',
    'shared/*.lua',
    'locales/*.lua',
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server.lua',
    'bridge/**/server.lua',
}

client_scripts {
    'client/int.lua',
    'bridge/**/client.lua',
    'client/main.lua',
    'client/nui.lua',
    'client/functions.lua',
    'client/events.lua',
    'client/zones.lua',
    'client/outfitbag.lua',
}

files {'build/**', 'shared/tattoos/**'}

dependencies {'sn_lib'}

escrow_ignore {
    'config.lua',
    'shared/*.lua',
    'bridge/**/*.lua',
    'locales/*.lua',
}

provide 'illenium-appearance'
dependency '/assetpacks'