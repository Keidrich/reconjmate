local function flipCar()
    local player = cache.ped
    local playerCoords = GetEntityCoords(player)

    local vehicle = lib.getClosestVehicle(playerCoords, 5.0)

    if not vehicle then
        lib.notify({
            title = 'Flip Car',
            description = 'No vehicle nearby to flip.',
            type = 'error'
        })
        return
    end

    if IsVehicleOnAllWheels(vehicle) then
        lib.notify({
            title = 'Flip Car',
            description = 'The vehicle doesn\'t need to be flipped.',
            type = 'error'
        })
        return
    end

    if lib.progressBar({
        duration = 6000,
        label = 'Flipping Vehicle...',
        useWhileDead = false,
        canCancel = true,
        disable = {
            move = true,
            combat = true,
            car = true,
            mouse = false,
        },
        anim = {
            dict = 'missfinale_c2ig_11',
            clip = 'pushcar_offcliff_f'
        },
    }) then
        local vehicleRot = GetEntityRotation(vehicle, 2)
        SetEntityRotation(vehicle, vehicleRot[1], 0.0, vehicleRot[3], 2, true)
        SetVehicleOnGroundProperly(vehicle)

        lib.notify({
            title = 'Flip Car',
            description = 'Vehicle flipped successfully!',
            type = 'success'
        })
    end
end

AddEventHandler('flipcar:client:flipVehicle', flipCar)