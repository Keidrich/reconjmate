----------------- For support, scripts, mlo's, and more ----------------
--------------------- https://dsc.gg/nothinstudio ---------------------
------------------------------------------------------------------------

fx_version 'cerulean'
game 'gta5'

lua54 "yes"

this_is_a_map 'yes'

author 'Nothin Studio'
description 'Sandy Dealership MLO'
version '1.0.3'

server_script 'version_check.lua'

replace_level_meta 'gta5'

files {
    'gta5.meta',
    'doortuning.ymt'
}

escrow_ignore {
    'stream/nth_sandy_dealership_txd.ytd'
}
dependency '/assetpacks'