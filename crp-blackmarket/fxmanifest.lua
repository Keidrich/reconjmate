fx_version 'cerulean'
game 'gta5'

description 'Black Market'
lua54 'yes'

shared_scripts {
    '@ox_lib/init.lua',
    'config.lua',
}

client_scripts {
    '@qbx_core/modules/playerdata.lua',
    'client/main.lua',
    'client/moneywash.lua',
}

server_scripts {
    'server/utils.lua',
    'server/main.lua',
    'server/bounties.lua',
    'server/moneywash.lua',
}

