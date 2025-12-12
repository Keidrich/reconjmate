--[[ FX Information ]]--
fx_version   'cerulean'
use_experimental_fxv2_oal 'yes'
lua54        'yes'
game         'gta5'

--[[ Resource Information ]]--
name         'bzzz_recycler'
version      '1.1.0'
description  'Recycler'
author       'BzZz'

--[[ Manifest ]]--
shared_scripts {
}

client_scripts {
}

server_scripts {
}

escrow_ignore {

}

dependencies {

}



data_file 'DLC_ITYP_REQUEST' 'stream/*.ytyp'

files {
    'stream/*.ytyp',
}




--[[
Update:
21/08/2024

- bzzz_prop_recycler_a = added animation
- added prop b and c (off machine)
- edited textures + created external archive
- sound has been added to props "a" and "b"


]]--



dependency '/assetpacks'