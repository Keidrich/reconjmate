fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'CamsurMotion'
description 'Emergency Pack'
version '1.2.0'

dependency 'ox_lib'
shared_script '@ox_lib/init.lua'

client_scripts {
    'config.lua',
    'client.lua'
}

server_script {
    'server.lua'
}

files {
    'stream/*.ytyp',
    'stream/*.ydr',
    'html/index.html',
    'html/sound.js',
    'html/*.ogg'
}

ui_page 'html/index.html'

data_file 'DLC_ITYP_REQUEST' 'stream/bandage.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bandage2.ytyp'

exports {
    'useBandagearm',
    'useBandageleg',
    'useSyringe',
    'usePills'
}

escrow_ignore {
    'config.lua'
}
dependency '/assetpacks'