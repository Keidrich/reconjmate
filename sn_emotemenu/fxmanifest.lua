fx_version 'bodacious'
game 'gta5'
lua54 'yes'
description 'SkeletonNetworks'
version '1.0.0'

ui_page 'build/index.html'

files {
    'build/**',
}

shared_scripts {
    '@sn_lib/main.lua',
    'emotes/*.lua',
    'config.lua',
}

client_scripts {'client/*.lua'}
server_script "server.lua"


data_file 'DLC_ITYP_REQUEST' 'stream/taymckenzienz_rpemotes.ytyp'
data_file 'DLC_ITYP_REQUEST' 'badge1.ytyp'
data_file 'DLC_ITYP_REQUEST' 'copbadge.ytyp'
data_file 'DLC_ITYP_REQUEST' 'bzzz_foodpack'
data_file 'DLC_ITYP_REQUEST' 'bzzz_prop_torch_fire001.ytyp'
data_file 'DLC_ITYP_REQUEST' 'natty_props_lollipops.ytyp'
data_file 'DLC_ITYP_REQUEST' 'apple_1.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bzzz_food_icecream_pack.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bzzz_food_dessert_a.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bzzz_prop_give_gift.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/ultra_ringcase.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bzzz_food_xmas22.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/knjgh_pizzas.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/pata_christmasfood.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/pata_cake.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/pata_freevalentinesday.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bzzz_prop_cake_love_001.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bzzz_prop_cake_birthday_001.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bzzz_prop_cake_baby_001.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/bzzz_prop_cake_casino001.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/brum_heart.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/brum_heartfrappe.ytyp'
data_file 'DLC_ITYP_REQUEST' 'stream/kaykaymods_props.ytyp'

escrow_ignore {
    'config.lua',
    'emotes/*.lua',
}
dependency '/assetpacks'