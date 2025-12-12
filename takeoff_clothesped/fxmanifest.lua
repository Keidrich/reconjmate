fx_version 'cerulean'
game 'gta5'
lua54 'yes'
description 'Original Script from up-clothing, modified by Pewe Studios for Ped'

client_scripts {
    'shared/*',
    'client/*'
}

ui_page 'html/index.html'

escrow_ignore {
    "shared/config.lua"
}

files { 'html/**' }
dependency '/assetpacks'