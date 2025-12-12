function openTablet()
    if Config.tablet.system == 'av_laptop' then
        exports['av_laptop']:showLaptop()
    else
        -- add code here
    end
end

function closeTablet()
    if Config.tablet.system == 'av_laptop' then
        exports['av_laptop']:hideLaptop()
    else
        -- add code here
    end
end

function openTabletApp()
    if Config.tablet.system == 'av_laptop' then  -- doesnt have...
        exports['av_laptop']:showLaptop()
    else
        -- add code here
    end
end

function sendAppMessage()
    if Config.tablet.system == 'av_laptop' then -- doesnt have...
        --exports['av_laptop']:hideLaptop() -- this looks a bit weird but should work as a loophole
        --exports['av_laptop']:showLaptop()
    else
        -- add code here
    end
end

function registerApp(data)
    if Config.tablet.system == 'av_laptop' then
        local isEnabled = data.canOpen or function() return true end
        exports['av_apps']:registerApp({
            name = data.id, -- You can modify this just make sure don't use duplicated app names
            label = data.label, -- You can modify this
            resource = 'sn_lib', -- don't modify this
            icon = string.gsub(data.icon, 'nui://', ''), -- don't modify this?
            website = data.url,
            isEnabled = isEnabled
        })
    else
        -- add code here
    end
end

exports("getState", function() return true end) -- WHY IS THIS NEEDED AV?