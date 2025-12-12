Config = {}

Config.debug = false
Config.framework = 'auto' -- qb /esx / auto
Config.style = '#449abe'
Config.appearance = 'auto' -- sn_appearance / qb-clothing / illenium-appearance / tgiann-clothing / rcore_clothes / auto
Config.housingSystem = 'sn_properties' -- options: qb, ps-housing, sn_properties
Config.apartmentSystem = 'sn_apartments'
Config.lastLocationStreet = false -- display last location street instead of 'last location'
Config.aimation = 'blank' -- bus, wakeup, blank

Config.titles = {
    'SELECT BUS STOP',
    'WELCOME TO CHECKMATE RP',
    'CHOOSE YOUR DESTINATION',
}

Config.locations = {
    {
        label = 'Mission Row PD',
        coords = vector4(423.11, -969.03, 30.24, 182.27),
        busCoords = vector4(403.92, -980.12, 29.32, 356.98),
    },
    {
        label = 'Pillbox Hospital',
        coords = vector4(296.72, -615.65, 43.45, 69.90),
        busCoords = vector4(-247.17, -585.16, 34.32, 249.68),
    },
    {
        label = 'Legion Square',
        coords = vector4(160.28, -969.84, 31.91, 341.50),
        busCoords = vector4(-247.17, -585.16, 34.32, 249.68),
    },
    {
        label = 'Apartments',
        coords = vector4(-481.18, -897.72, 28.12, 180.25),
        busCoords = vector4(-247.17, -585.16, 34.32, 249.68),
    },
}


--- IGNORE

appearanceScripts = {
    'rcore_clothes',
	'tgiann-clothing',
    'sn_appearance',
    'illenium-appearance',
	'qb-clothing',
}

if Config.framework == 'auto' then
	if GetResourceState('qb-core'):find('start') then
		Config.framework = 'qb' 
	elseif GetResourceState('es_extended'):find('start') then
		Config.framework = 'esx'
	end 
end

if Config.appearance == 'auto' then
	for _, resource in ipairs(appearanceScripts) do
		if GetResourceState(resource):find('start') then
			Config.appearance = resource
            print(resource)
			break
		end
	end
end