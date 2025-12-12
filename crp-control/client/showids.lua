local isShowing = false

local function drawPlayerNumbers()
    CreateThread(function()
        while isShowing do
            local players = cache('nearbyPlayers', function()
                local p = lib.getNearbyPlayers(GetEntityCoords(cache.ped), 15.0, true)

                for i = #p, 1, -1 do
                    p[i].serverId = GetPlayerServerId(p[i].id)
                end

                return p
            end, 1000)

            for i = 1, #players do
                local player = players[i]
                local pedCoords = GetEntityCoords(player.ped)
                qbx.drawText3d({
                    text = '['..player.serverId..']',
                    coords = vec3(pedCoords.x, pedCoords.y, pedCoords.z + 1.0),
                })
            end
            Wait(0)
        end
    end)
end

local function showIds()
    isShowing = true
    drawPlayerNumbers()
end

local function hideIds()
    isShowing = false
end

lib.addKeybind({
    name = 'show_player_ids',
    description = 'Show Nearby Player IDs',
    defaultKey = 'HOME',
    onPressed = function()
        if isShowing then
            hideIds()
        else
            showIds()
        end
    end,
})