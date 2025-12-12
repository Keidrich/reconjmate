fx_version 'cerulean'
game 'gta5'

lua54 'yes'

shared_script {
    '@ox_lib/init.lua',
    'config.lua',
}

server_scripts {
    'editable_server.lua',
	'server.lua'
}

client_scripts {
    'editable_client.lua',
	'client.lua',
    'drilling.lua',
    'hack.lua',
}

data_file "DLC_ITYP_REQUEST" "stream/loq_atm.ytyp"

escrow_ignore {
    '[items]',
    'client.lua',
    'drilling.lua',
    'hack.lua',
    'stream/*.*',
    'config.lua',
    'editable_client.lua',
    'editable_server.lua',
    'server.lua'
}
dependency '/assetpacks'