fx_version "cerulean"
game "gta5"
lua54 "yes"

author 'MXC'
description 'REALESTATEAGENCY'
version '1.0.0'

this_is_a_map 'yes'

data_file 'TIMECYCLEMOD_FILE' 'mxc_timecycle_list_01.xml'
data_file 'DLC_ITYP_REQUEST' 'v_int_58.ytyp'
data_file 'DLC_ITYP_REQUEST' 'int_services.ytyp'

files {
    'mxc_timecycle_list_01.xml',
   -- '[audio]/mxc_realestateagency_game.dat151.rel',
}

client_script {
  'realestateagency_entityset_mods.lua',
}
  
escrow_ignore {
      'realestateagency_entityset_mods.lua',
      'stream/[multi-location]/[1-Vinewood]/[gta5files]/*.ydr',
      'stream/[multi-location]/[2-PaletoBay]/[gta5files]/*.ydr',
}
dependency '/assetpacks'