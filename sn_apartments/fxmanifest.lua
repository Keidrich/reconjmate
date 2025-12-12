fx_version 'cerulean'
game "gta5"
lua54 'yes'

author 'SkeletonNetworks'
version '1.0.0'

ui_page 'web/build/index.html'

shared_scripts {
    '@sn_lib/main.lua',
    'config.lua',
    'locales/*.lua',
    'shared/*.lua',
    'init.lua'
}

files {
    'app/**',
    'web/build/**',
    'web/assets/**',
    'web/assets/**/**'
}

client_scripts {
    'bridge/client/*.lua',
    'client/*.lua'
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server/*.lua'
}
dependencies {'sn_lib'}

escrow_ignore {
    'locales/*.lua',
    'shared/*.lua',
    'config.lua'
}

--provide 'qb-apartments'
dependency '/assetpacks'