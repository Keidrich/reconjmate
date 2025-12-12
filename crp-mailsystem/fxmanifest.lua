fx_version 'cerulean'
game 'gta5'
lua54 "yes"

author 'Tiger'
description 'Mailbox Robbery System'

shared_scripts {
    "config.lua",
    '@ox_lib/init.lua',
}

client_scripts {
    "client/client.lua",
}

server_scripts {
    "server/*.lua",
}