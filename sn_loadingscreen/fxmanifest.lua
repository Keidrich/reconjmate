fx_version 'cerulean'
game "gta5"
lua54 'yes'

author 'SkeletonNetworks'
version '1.0.0'

shared_script 'config.lua'
server_script 'server.lua'

loadscreen_manual_shutdown 'yes'
loadscreen 'build/index.html'
loadscreen_cursor 'yes'

files {'build/**', 'build/music/*'}

escrow_ignore {'config.lua'}
dependency '/assetpacks'