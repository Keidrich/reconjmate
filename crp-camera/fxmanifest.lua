fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'ByteXcripts'
description 'Camera Mode Script for FiveM'
version '1.0.0'

ui_page 'html/index.html'

client_scripts {
    'config.lua',
    'client/main.lua',
    'client/timecycles.lua'
}

files {
    'html/index.html',
    'html/styles.css',
    'html/*.js'
}

escrow_ignore {
    'config.lua',
    'client/timecycles.lua',
    'client/main.lua'
}
dependency '/assetpacks'