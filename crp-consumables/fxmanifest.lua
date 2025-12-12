name "CRP-Consumables"
author "Tiger"
version "1.0.0"
description "CRP Consumables Script"
fx_version "cerulean"
game "gta5"
lua54 'yes'

server_script '@oxmysql/lib/MySQL.lua'

shared_scripts {
    '@ox_lib/init.lua',
    'config.lua',
    'shared/emotes.lua',
    'shared/consumables.lua',
    'shared/shared.lua',
    'shared/effects.lua',
}

client_scripts {
    '@qbx_core/modules/playerdata.lua',
    'client/*.lua',
}

server_script 'server/*.lua'