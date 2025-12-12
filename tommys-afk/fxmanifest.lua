fx_version 'cerulean'
game 'gta5'

name 'Tommy\'s AFK Cinematics'
description 'Clean cinematic camera sequences for AFK mode in FiveM'
author 'Tommy Johnston'
version '1.0'

lua54 'yes'

client_scripts {
    'config.lua',
    'client.lua'
}

files {
    'nui.html',
    'beat.js',
    'audio.js',
    'music/*.*',
}

ui_page 'nui.html'

escrow_ignore {
    'config.lua',
}

dependency '/assetpacks'