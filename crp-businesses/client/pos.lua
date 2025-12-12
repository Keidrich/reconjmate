AddEventHandler('crp-businesses:openPOS', function(data)
    local posInfo = data.args
    local jobLabel
    local employeeName = QBX.PlayerData.charinfo.firstname .. ' ' .. QBX.PlayerData.charinfo.lastname

    local posData = {
        job = posInfo.job,
        jobName = posInfo.jobLabel or 'Unknown',
        posType = posInfo.posType,
        employee = {}
    }

    if posInfo.posType == 'employee' then
        posData.employee = {
            name = employeeName,
            grade = QBX.PlayerData.job.grade.name
        }
        
        SetNuiFocus(true, true)
        SendNUIMessage({
            action = 'openPosSystem',
            data = posData,
        })
    else
        SetNuiFocus(true, true)
        SendNUIMessage({
            action = 'openPosSystem',
            data = posData,
        })
    end
end)

RegisterNUICallback('fetchPOSItems', function(data, cb)
    if not data or not data.job then
        lib.notify({ description = 'Invalid job data for POS.', type = 'error' })
        return
    end

    local posItems = lib.callback.await('crp-businesses:server:getPOSItems', false, data.job)
    
    if posItems then
        cb({
            status = true,
            items = posItems
        })
    else
        cb({
            status = false,
            message = 'Failed to fetch POS items.'
        })
    end
end)

RegisterNUICallback('fetchPOSOrder', function(data, cb)
    if not data or not data.job then
        lib.notify({ description = 'Invalid job data for POS order.', type = 'error' })
        return
    end

    local posOrder = lib.callback.await('crp-businesses:server:getPOSOrder', false, data.job)

    if posOrder then
        cb({
            status = true,
            orders = posOrder
        })
    else
        cb({
            status = true,
            orders = {},
            message = 'No orders found.'
        })
    end
end)

RegisterNUICallback('posSetCart', function(data, cb)
    if not data or not data.job or not data.cart then
        lib.notify({ description = 'Invalid data for setting POS cart.', type = 'error' })

        cb({
            status = false,
            message = 'Invalid data.'
        })
        return
    end

    local orderData = {
        job = data.job,
        cart = data.cart,
        discount = data.discount or 0,
        total = data.total,
        employeeName = data.employeeName or 'Unknown',
    }

    local order = lib.callback.await('crp-businesses:server:setPOSOrder', false, orderData)

    if order then
        lib.notify({ description = 'Order set successfully.', type = 'success' })

        cb({
            status = true,
            orderId = 1,
        })
    else
        lib.notify({ description = 'Failed to set order.', type = 'error' })

        cb({
            status = false,
            message = 'Failed to set order.'
        })
    end
end)

RegisterNUICallback('clearPosCheckout', function(data, cb)
    if not data or not data.job then
        lib.notify({
            description = 'Invalid job data for clearing POS order.',
            type = 'error'
        })

        return
    end

    local successfulClear = lib.callback.await('crp-businesses:server:clearPosOrder', false, data.job)

    if successfulClear then
        cb({status = true, message = 'Order cleared successfully.'})
    else
        lib.notify({ description = 'Failed to clear POS order.', type = 'error' })

        cb({ status = false, message = 'Failed to clear order.' })
    end
end)

RegisterNUICallback('posCheckout', function(data, cb)
    if not data then
        lib.notify({ description = 'Invalid data for POS checkout.', type = 'error' })

        cb({ status = false, message = 'Invalid checkout data.' })
        return
    end

    local cartData = {
        total = data.total,
        employeeName = data.employeeName or 'Unknown',
        paymentMethod = data.paymentMethod,
        job = data.job,
        cart = data.cart,
        discount = data.discount or 0,
    }

    local coords = GetEntityCoords(cache.ped)

    local success = lib.callback.await('crp-businesses:server:processPOSCheckout', false, cartData, coords)

    if success then
        lib.notify({ description = 'Purchase successful.', type = 'success' })

        cb({ status = true, money = 'rich' })
    else
        lib.notify({ description = 'Checkout failed.', type = 'error' })

        cb({ status = false, money = 'broke', message = 'Insufficient funds.' })
    end
end)

RegisterNUICallback('closePosSystem', function(data, cb)
    SetNuiFocus(false, false)
    cb({ status = true })
end)