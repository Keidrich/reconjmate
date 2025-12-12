fx_version 'cerulean'
game "gta5"
lua54 'yes'

author 'SkeletonNetworks'
version '2.1.6'

ui_page 'web/build/index.html'

shared_scripts {
    '@sn_lib/main.lua',
    'shared/*.lua',
    'shared/custom_furniture/*.lua',
    'config.lua',
    'locales/*.lua',
}

files {
    'app/**',
    'web/build/**',
    'web/assets/**',
    'web/assets/**/**'
}

client_scripts {
    'client/framework/*.lua',
    'client/framework/garages/*.lua',
    'client/*.lua'
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server/framework/*.lua',
    'server/framework/garages/*.lua',
    'server/*.lua'
}

dependencies {'sn_lib'}

escrow_ignore {
    'config.lua',
    'shared/*.lua',
    'locales/*.lua',
    'shared/custom_furniture/*.lua',
    'server/framework/*.lua',
    'server/framework/garages/*.lua',
    'client/framework/*.lua',
    'client/framework/garages/*.lua',
}
dependency '/assetpacks'