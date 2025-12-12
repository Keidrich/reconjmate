fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'Tony the Tiger'
description 'Clothing item script, saved Kryp $120'
version '1.0'

shared_scripts {
    '@ox_lib/init.lua',
    'config.lua',
}

client_scripts{
    'client.lua',
}

server_scripts{
    'server.lua',
}

exports {
    'SetClothingItem',
}