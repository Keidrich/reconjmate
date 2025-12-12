fx_version 'cerulean'
game 'gta5'

name "Money Wash"
author "CRP"
Version "1.0.0"

client_scripts { 'client/*.lua' }

shared_scripts { '@ox_lib/init.lua', 'config.lua' }

server_scripts { 'server/main.lua', }

lua54 'yes'
