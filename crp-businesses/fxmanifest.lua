fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'Tiger'
description 'Job Script'
version '1.0.0'

-- ui_page 'http://localhost:5173'
ui_page('ui/build/index.html')

shared_script '@ox_lib/init.lua'
shared_script 'configs/*.lua'

client_scripts {'client/*.lua', "@qbx_core/modules/playerdata.lua"}
server_scripts {'@oxmysql/lib/MySQL.lua', 'server/*.lua'}

files {
    'ui/build/index.html',
    'ui/build/assets/*.css',
    'ui/build/assets/*.js',
}

dependencies {
    'ox_inventory',
    'ox_target',
    'ox_lib'
}
