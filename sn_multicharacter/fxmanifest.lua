fx_version 'cerulean'
game "gta5"
lua54 'yes'

author 'SkeletonNetworks'
version '1.0.0'

ui_page 'build/index.html'
--ui_page 'http://localhost:3000'

shared_scripts {
    '@sn_lib/main.lua',
    'config.lua',
    'bridge/**/*.lua',
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server.lua',
}

client_script 'client.lua'

files {
    'locales/*.json',
    'build/**',
}

escrow_ignore {
    'config.lua',
    'bridge/**/*.lua',
}

dependency '/assetpacks'