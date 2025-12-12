local EnableOX = true -- Enable use of ox_lib for notifications if available

--- Selects and returns the most appropriate notification function based on the current game setup.
-- This function checks the available libraries and configurations to determine which notification method to use.
-- It then returns a function tailored to use that method for showing notifications.
---@return function A function configured to show notifications using the determined method.
local Notification = function()
    -- Check if lib is available and use lib.notify if it is.
    if lib ~= nil and EnableOX then
        return function(message, type)
            lib.notify({
                description = message,
                type = type or 'info'
            })
        end
    end
end

--- The chosen method for showing notifications, determined at the time of script initialization.
local ShowNotification = Notification()

--- Display a notification to the user.
-- This function triggers a notification with a specific message and type.
---@param message string The text of the notification to be displayed.
---@param type string The type of notification, which may dictate the visual style or urgency.
SD.ShowNotification = function(message, type)
    lib.notify({
        description = message,
        type = type or 'info'
    })
end

return SD.ShowNotification