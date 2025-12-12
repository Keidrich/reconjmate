fx_version 'bodacious'
game 'gta5'
author 'SkeletonNetworks'
version '1.0.1'
lua54 'yes'
this_is_a_map 'yes'
shared_script '@sn_lib/main.lua'

files {
	"stream/**/*.ytyp",
}

data_file 'DLC_ITYP_REQUEST' 'stream/props/sn_furniture.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/props/int_residential.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/shells/sn_shells.ytyp'
dependency '/assetpacks'