function toggleHud(boolean)
    --DisplayRadar(boolean)
    if GetResourceState('sn_hud'):find('start') then 
        exports.sn_hud:toggleHud(boolean) -- sn_hud
    end
    if GetResourceState('sn_ui'):find('start') then 
        exports.sn_ui:toggleHud(boolean) -- sn_ui
    end
    if boolean then
        if GetResourceState('mythic-hud'):find('start') then exports['mythic-base']:FetchComponent('Hud'):Show() end -- mythic-hud
        -- add code here
    else
        if GetResourceState('mythic-hud'):find('start') then exports['mythic-base']:FetchComponent('Hud'):Hide() end -- mythic-hud
       -- add code here
    end
end