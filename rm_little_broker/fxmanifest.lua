fx_version 'cerulean'
games { 'gta5' }

author 'Razed Mods Store'
description 'Little Broker Map'
version '1.0.0'

lua54 'yes'

this_is_a_map 'yes'

data_file 'GTXD_PARENTING_DATA' 'data/gtxd_lbrkr.meta'

files {	
'data/gtxd_lbrkr.meta'
}

escrow_ignore {
    'stream/**/*.ytd',
	'stream/replacement/*.ydr',
	'stream/replacement/*.ybn',
	'stream/replacement/*.ydd',
	'stream/replacement/*.ymap'
  }
dependency '/assetpacks'