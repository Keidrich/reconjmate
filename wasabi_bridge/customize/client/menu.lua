-----------------For support, scripts, and more----------------
--------------- https://discord.gg/wasabiscripts  -------------
---------------------------------------------------------------

-- Checking for if Complete UI Kit is running
-- Get it here: https://wasabiscripts.com/product/7037645
local wasabi_uikit, uikitFound = GetResourceState('wasabi_uikit'), false
if wasabi_uikit == 'started' or wasabi_uikit == 'starting' then uikitFound = true end


-- Modify this to for what menu / context menus you would like to utilize by default

--- Context menu
---@param data table
function WSB.showContextMenu(data)
    local oxLib = GetResourceState('ox_lib')
    if oxLib ~= 'started' and oxLib ~= 'starting' then
        print(
            '^0[^3WARNING^0] ^1ox_lib^0 is not running, please ensure it is started before using ^wsb.showContextMenu or use default!^0')
        return
    end
    exports.ox_lib:registerContext(data)
    exports.ox_lib:showContext(data.id)
end

-- Regular Menu
---@param data table
function WSB.showMenu(data)
    local oxLib = GetResourceState('ox_lib')
    if oxLib ~= 'started' and oxLib ~= 'starting' then
        print(
            '^0[^3WARNING^0] ^1ox_lib^0 is not running, please ensure it is started before using ^wsb.showMenu or use default!^0')
        return
    end
    
    local menuOptions = FormatDataForOxLibMenu(data)

    exports.ox_lib:registerMenu({
        id = data.id,
        title = data.title,
        position = data.position or 'bottom-right',
        options = menuOptions
    }, function(selected, _scrollIndex, args)
        if selected then
            TriggerEvent(args.event, (args.args or false))
        end
    end)

    exports.ox_lib:showMenu(data.id)
end

exports('showContextMenu', WSB.showContextMenu) -- Export for use in other scripts
exports('showMenu', WSB.showMenu)               -- Export for use in other scripts
