fx_version 'cerulean'
game 'gta5'

description 'CM8 Printer'
author 'Tiger'
version '1.0.0'

shared_script {
    '@ox_lib/init.lua',
    'shared/config.lua',
    'shared/framework.lua',
}

client_scripts {
    'client.lua',
}

server_scripts {
    'server.lua',
}

ui_page "html/index.html"

files {
    "html/*",
}

lua54 'yes'
