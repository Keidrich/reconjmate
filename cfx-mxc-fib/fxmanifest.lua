fx_version "cerulean"
game "gta5"
lua54 "yes"

author 'MXC'
description 'FIB'
version '1.0.0'

this_is_a_map 'yes'

data_file 'TIMECYCLEMOD_FILE' 'mxc_timecycle_list_01.xml'

files {
    'mxc_timecycle_list_01.xml',
}

client_script {
    'fib_entityset_mods.lua',
}

escrow_ignore {
    'fib_entityset_mods.lua',
    'stream/[multi-location]/[1-ElRancho]/[gta5files]/*.ydr',
    'stream/[multi-location]/[2-Grapeseed]/[gta5files]/*.ydr',
}
dependency '/assetpacks'