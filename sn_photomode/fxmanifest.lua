fx_version 'bodacious'
game 'gta5'
lua54 'yes'
description 'SkeletonNetworks'
version '1.0.0'

ui_page 'build/index.html'

files {
    'build/**',
}

shared_scripts {
    '@sn_lib/main.lua',
    'config.lua'
}

client_script 'client.lua'
server_script 'server.lua'

escrow_ignore {'config.lua'}
dependency '/assetpacks'