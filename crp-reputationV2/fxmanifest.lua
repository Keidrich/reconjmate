fx_version "cerulean"
game "gta5"
lua54 "yes"

title "Reputation App for LB Phone"
description "A reputation tracking app for the LB Phone."
author "Tiger"

shared_scripts {
    "@ox_lib/init.lua",
}

client_scripts {
    '@qbx_core/modules/playerdata.lua',
    "client.lua"
}

server_scripts { 
    "@oxmysql/lib/MySQL.lua", 
    "server/config.lua", 
    "server/server.lua" 
}

file "ui/dist/**/*"

ui_page "ui/dist/index.html"
-- ui_page "http://localhost:3000"
