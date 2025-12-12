fx_version 'cerulean'
game "gta5"

description 'SkeletonNetworks'
version '1.1.20'
lua54 'yes'

ui_page 'build/index.html'

shared_scripts {
    'config.lua',
    'locales/*.lua',
    'shared/*.lua',
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server/bridge/**/**',
    'server/useless.js',
    'server/*.lua'
}

client_scripts {
    'client/modules/**',
    'client/bridge/**/**',
    'client/*.lua',
}

files {
    'main.lua',
    'build/**',
    'images/**/**',
}

escrow_ignore {
    'client/bridge/**/*.lua',
    'server/bridge/**/*.lua',
    'client/bridge/*.lua',
    'server/bridge/*.lua',
    'locales/*.lua',
    'shared/camera.lua',
    'shared/clothing.lua',
    'config.lua'
}

data_file 'DLC_ITYP_REQUEST' 'stream/sn_lib.ytyp'
data_file 'TIMECYCLEMOD_FILE' 'timecycle_sn_lib.xml'
dependency '/assetpacks'