function disableWeather()
    if (GetResourceState('qb-weathersync') == 'started') or (GetResourceState('qbx_weathersync') == 'started') then
        TriggerEvent('qb-weathersync:client:DisableSync')
    elseif GetResourceState('weathersync') == 'started' then
        TriggerEvent('weathersync:toggleSync')
    elseif GetResourceState('cd_easytime') == 'started' then
        TriggerEvent('cd_easytime:PauseSync', false)
    elseif (GetResourceState('vSync') == 'started' or GetResourceState('Renewed-Weathersync') == 'started') then
        TriggerEvent('vSync:toggle', false)
    elseif GetResourceState('mythic-sync') == 'started' then
        exports["mythic-base"]:FetchComponent("Sync").Stop()
    end
    Wait(500)
    SetWeatherTypeNowPersist('CLEAR')
end

function enableWeather()
    if (GetResourceState('qb-weathersync') == 'started') or (GetResourceState('qbx_weathersync') == 'started') then
        TriggerEvent('qb-weathersync:client:EnableSync')
    elseif GetResourceState('weathersync') == 'started' then
        TriggerEvent('weathersync:toggleSync')
    elseif GetResourceState('cd_easytime') == 'started' then
        TriggerEvent('cd_easytime:PauseSync', true)
    elseif (GetResourceState('vSync') == 'started' or GetResourceState('Renewed-Weathersync') == 'started') then
        TriggerEvent('vSync:toggle', true)
    elseif GetResourceState('mythic-sync') == 'started' then
        exports["mythic-base"]:FetchComponent("Sync").Start()
    end
end

