fx_version 'cerulean'
game 'gta5'

lua54 'yes'

shared_scripts {
    'cfg.lua'
}

client_scripts {
    'client/*.lua',
}

server_scripts {
    'server/*.lua',
}

ui_page 'movies/index.html'

files {
    'movies/script.js',
    'movies/style.css',
    'movies/blank.png',
    'movies/retro_intro.gif',
    'movies/retro_success.gif',
    'movies/retro_fail.gif',
    'movies/index.html',
}

escrow_ignore {
    'cfg.lua',
    'client/*.lua',
    'server/*.lua',
    '[items]',
}
dependency '/assetpacks'