fx_version 'adamant'
game 'gta5'

author 'Samy | iitzsamy'
description 'Samy Shutters'
version '1.1.9'

lua54 'yes'

shared_scripts {
    '@ox_lib/init.lua',
    --'@es_extended/imports.lua',
    'config/*.lua'
}

files {
    'locales/*.json'
}

server_scripts {
    'server/*.lua'
}

client_scripts {
    'client/*.lua'
}

escrow_ignore {
    'config/*.lua',
    --=============--
    'client/*.lua',
    'server/*.lua',
    --=============--
    'client/utils.lua',
    'client/tools.lua',
    'How_To_Install/samy_shutters_maps_fix/stream/*.ydr',
    'locales/*.json'
}
dependency '/assetpacks'