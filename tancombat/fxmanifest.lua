fx_version 'cerulean'
games {'gta5'}
description 'MarkoMods.com Combat Pistol Addon'

files{
	'**/markomods-combatpistol-components.meta',
	'**/markomods-combatpistol-archetypes.meta',
	'**/**/markomods-combatpistol-animations.meta',
	'**/**/markomods-combatpistol-pedpersonality.meta',
	'**/**/markomods-combatpistol.meta',
}

data_file 'WEAPONCOMPONENTSINFO_FILE' '**/markomods-combatpistol-components.meta'
data_file 'WEAPON_METADATA_FILE' '**/markomods-combatpistol-archetypes.meta'
data_file 'WEAPON_ANIMATIONS_FILE' '**/**/markomods-combatpistol-animations.meta'
data_file 'PED_PERSONALITY_FILE' '**/**/markomods-combatpistol-pedpersonality.meta'
data_file 'WEAPONINFO_FILE' '**/**/markomods-combatpistol.meta'

client_script 'cl_weaponNames.lua'

escrow_ignore {
	'stream/*.ytd',
	'meta/*.meta',
	'cl_weaponNames.lua'
}

lua54 'yes'
dependency '/assetpacks'