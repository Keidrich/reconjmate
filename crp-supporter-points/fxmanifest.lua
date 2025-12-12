fx_version 'cerulean'
game 'gta5'
lua54 'yes'
description 'Supporter Points System'
version '1.0.0'
author 'Toxic'

shared_script {
    '@ox_lib/init.lua',
}

server_script {
    '@oxmysql/lib/MySQL.lua',
    'server/**/*.lua'
}

dependancies {
    'oxmysql',
}