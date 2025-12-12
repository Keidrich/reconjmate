lua54 'yes'

fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'

files {
      'stream/k4mb1_vaultprops.ytyp'
}

data_file 'DLC_ITYP_REQUEST' 'stream/k4mb1_vaultprops.ytyp'

escrow_ignore {
  'stream/extra/*.ydr'   -- Ignore all .ydr files in any subfolder
}
dependency '/assetpacks'