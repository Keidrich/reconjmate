local config = require 'config.general'
local isPlacing = false
local currentProp = nil
local moveStep = 0.01
local rotateStep = 1.0
local verticalStep = 0.02
local propModel = nil
local function DrawText3D(x, y, z, text)
    SetDrawOrigin(x, y, z, 0)
    SetTextScale(0.35, 0.35)
    SetTextFont(4)
    SetTextProportional(1)
    SetTextColour(255, 255, 255, 215)
    SetTextOutline()
    SetTextEntry("STRING")
    AddTextComponentString(text)
    DrawText(0.0, 0.0)
    ClearDrawOrigin()
end

if config.EnableTools then
    RegisterCommand("shutterplacer", function()
        if isPlacing then return end
        local input = lib.inputDialog('Placer Tool', {
            {type = 'input', label = 'Model Name', description = 'name of the model you want to place', required = true, default = propModel},
        })
        if input then 
            propModel = input[1]
            if not IsModelValid(propModel) then print("Invalid Model") return end
            lib.requestModel(propModel)
            local playerCoords = GetEntityCoords(cache.ped)
            currentProp = CreateObjectNoOffset(propModel, playerCoords.x, playerCoords.y, playerCoords.z, false, true, true)
            FreezeEntityPosition(currentProp, true)
            SetEntityCollision(currentProp, false, true)
            SetModelAsNoLongerNeeded(propModel)
            lib.showTextUI(
                "__***CONTROLS***__  \n  ―――――――――――――――  \n  __[ARROWS]__ Move  \n  __[Q/E]__ Rotate  \n  __[Mouse Wheel]__ Up/Down  \n  __[ENTER]__ Finish  \n  __[BACKSPACE]__ Cancel  \n  __[LEFT ALT]__ Slow Mode"
            )
            isPlacing = true
            while isPlacing do
                local x, y, z = table.unpack(GetEntityCoords(currentProp))
                local heading = GetEntityHeading(currentProp)
                local rad = math.rad(heading)
                local speedMultiplier = (IsControlPressed(0, 19) and 0.1 or 1.0)
                if IsControlPressed(0, 172) then
                    x = x + moveStep * speedMultiplier * math.cos(rad + math.pi / 2)
                    y = y + moveStep * speedMultiplier * math.sin(rad + math.pi / 2)
                end
                if IsControlPressed(0, 173) then
                    x = x + moveStep * speedMultiplier * math.cos(rad - math.pi / 2)
                    y = y + moveStep * speedMultiplier * math.sin(rad - math.pi / 2)
                end
                if IsControlPressed(0, 174) then
                    x = x - moveStep * speedMultiplier * math.cos(rad)
                    y = y - moveStep * speedMultiplier * math.sin(rad)
                end
                if IsControlPressed(0, 175) then
                    x = x + moveStep * speedMultiplier * math.cos(rad)
                    y = y + moveStep * speedMultiplier * math.sin(rad)
                end
                if IsControlPressed(0, 14) then
                    z = z - verticalStep * speedMultiplier
                end
                if IsControlPressed(0, 15) then
                    z = z + verticalStep * speedMultiplier
                end
                if IsControlPressed(0, 152) then
                    heading = heading - rotateStep * speedMultiplier
                end
                if IsControlPressed(0, 153) then
                    heading = heading + rotateStep * speedMultiplier
                end
                if not IsControlPressed(0, 25) then
                    DisableControlAction(0, 44, true)
                    DisableControlAction(0, 46, true)
                end
                SetEntityCoords(currentProp, x, y, z, false, false, false, true)
                SetEntityHeading(currentProp, heading)
                local displayText = string.format("Pos: %.2f, %.2f, %.2f\nRot: %.2f", x, y, z, heading)
                DrawText3D(x, y, z + 0.5, displayText)
                if IsControlJustPressed(0, 191) then
                    local coordsString = string.format([[
                        coords = vec3(%.3f, %.3f, %.3f),
                        model = '%s',
                        heading = %.2f,]], 
                    x, y, z, propModel, heading)
                    lib.setClipboard(coordsString)
                    print("Copied: " .. coordsString)
                    DeleteObject(currentProp)
                    isPlacing = false
                    lib.hideTextUI()
                    break
                end
                if IsControlJustPressed(0, 194) then
                    DeleteObject(currentProp)
                    isPlacing = false
                    lib.hideTextUI()
                    break
                end
                Wait(0)
            end
        end
    end)
end