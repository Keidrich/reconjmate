local bedModels = {
    'v_med_bed2',
}

local function lieDown(bedEntity)
    local playerPed = PlayerPedId()
    local bedCoords = GetEntityCoords(bedEntity)
    local bedHeading = GetEntityHeading(bedEntity)

    ClearPedTasks(playerPed)

    SetEntityCoords(playerPed, bedCoords.x, bedCoords.y, bedCoords.z + 1.0)
    SetEntityHeading(playerPed, bedHeading - 180.0)

    FreezeEntityPosition(playerPed, true)

    if not LocalPlayer.state.isDead or not IsPlayerDead(PlayerId()) then
        lib.playAnim(playerPed, 'mini@cpr@char_b@cpr_def', 'cpr_pumpchest_idle', 8.0, 8.0, -1, 1, 0, false, false, false)

        lib.showTextUI('[E] Get Up', {
            position = 'right-center',
            icon = 'fa-solid fa-bed-pulse',
        })

        while true do
            Wait(0)
            if IsControlJustReleased(0, 38) then -- E key
                ClearPedTasks(playerPed)
                FreezeEntityPosition(playerPed, false)
                lib.hideTextUI()
                break
            end
        end
    end
end

exports.ox_target:addModel(bedModels, {
    {
        label = 'Lie Down',
        name = 'hospital_bed_targets',
        icon = 'fa-solid fa-bed-pulse',
        distance = 2.0,
        onSelect = function(data)
            lieDown(data.entity)
        end,
    }
})