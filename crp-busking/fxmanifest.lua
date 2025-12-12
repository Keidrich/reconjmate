fx_version 'cerulean'
game 'gta5'
lua54 'yes'
description 'Busking script'
version '1.0.0'
author 'Toxic'

shared_script {
    '@ox_lib/init.lua',
    'config.lua',
}

client_scripts {
    '@qbx_core/modules/playerdata.lua',
    'client/*.lua'
}

server_script {
    'server.lua'
}

