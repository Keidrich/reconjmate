fx_version 'cerulean'
lua54 'yes'
game 'gta5'
author 'TStudio - HG-Designs'
description 'Block Budz'
version '1.0.0'

files {
    'hg_blockbudz_timecycle.xml'
}

data_file 'TIMECYCLEMOD_FILE' 'hg_blockbudz_timecycle.xml'

client_script 'hg_bb_entityset.lua'

escrow_ignore {
    'hg_bb_entityset.lua',
    'stream/vanilla/**'
}
dependency '/assetpacks'