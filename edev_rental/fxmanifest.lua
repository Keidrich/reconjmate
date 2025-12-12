-- QBox Version
fx_version 'cerulean'
lua54 'yes'
game 'gta5'
description 'Ewony Development Rental System'
author 'ewony.tebex.io'

version '1.5'

client_scripts {'client/*.lua'}
server_scripts {'server/*.lua'}
shared_script {
    '@ox_lib/init.lua',
    'shared/*.lua',
    "shared.lua"
}

data_file 'DLC_ITYP_REQUEST' 'stream/lmn_car_rental_call.ytyp'

ui_page 'nui/index.html'

files {
    "nui/script.js",
    "nui/style.css",
    "nui/index.html",
    "nui/data/*.png",
    "nui/def.png"
}  

escrow_ignore {
	'shared.lua',
	'client/cl-editable.lua',
	'server/sv-editable.lua'
}
dependency '/assetpacks'