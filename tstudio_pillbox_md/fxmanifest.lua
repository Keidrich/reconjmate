fx_version 'cerulean'
lua54 'yes'
game "gta5"

author 'TStudio - turbosaif, johanni'
description 'Pillbox Hill Medical Center Interior'
version '1.0'

this_is_a_map 'yes'

dependencies { 
    '/server:4960',     -- ⚠️PLEASE READ⚠️; Requires at least SERVER build 4960.
    '/gameBuild:2545',  -- ⚠️PLEASE READ⚠️; Requires at least GAME build 2545.
    'tstudio_zmapdata'  -- ⚠️PLEASE READ⚠️; Requires to be started before this resource.
}

client_scripts {
    'client/config.lua',
    'locales/**/*.*',
    'src/rageui.lua', 
    'src/rageui_nui.lua', 
    'client/classes/*.*',
    'client/main.lua'
}

ui_page 'src/web/dist/index.html'

files {
    'src/web/dist/**/*'
}

escrow_ignore {
    'stream/ytd/*.ytd', 
    'stream/vanilla/*.*',
    'client/*.lua',
    'locales/*.lua', 
}
dependency '/assetpacks'