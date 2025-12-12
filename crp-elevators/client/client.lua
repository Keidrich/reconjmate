-- local PlayerJob = nil

-- AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
--     PlayerJob = QBX.PlayerData.job.name
-- end)

-- RegisterNetEvent('QBCore:Client:OnJobUpdate', function(job)
--     PlayerJob = job.name
-- end)

AddEventHandler('crp-elevators:goToFloor', function(data)
    local elevator, floor = data.elevator, data.floor
    local coords = Config.Elevators[elevator][floor].coords
    local heading = Config.Elevators[elevator][floor].heading
    local ped = cache.ped
	DoScreenFadeOut(500)
	while not IsScreenFadedOut() do
		Wait(10)
	end
	RequestCollisionAtCoord(coords.x, coords.y, coords.z)
	while not HasCollisionLoadedAroundEntity(ped) do
		Wait()
	end
	SetEntityCoords(ped, coords.x, coords.y, coords.z, false, false, false, false)
	SetEntityHeading(ped, heading and heading or 0.0)
	Wait(1000)
    local soundId = exports['mx-surround']:Play(nil, '/ui/sounds/elevator_bell.ogg', coords)
    Wait(1000)
	DoScreenFadeIn(500)
    Wait(5000)
    exports['mx-surround']:Destroy(soundId)
end)

AddEventHandler('crp-elevators:noAccess', function()
    lib.notify({
        title = 'No Access',
        description = 'You do not have access to this floor',
        type = 'error'
    })
end)

AddEventHandler('crp-elevators:openMenu', function(data)
    local elevatorInfo = data.args
    local elevator = elevatorInfo.elevator
    local floor = elevatorInfo.floor

    local elevatorData = Config.Elevators[elevator]
    local Options = {}

    for k,v in ipairs(elevatorData) do
        if k == floor then
            table.insert(Options, {
                title = v.title..' (Current)',
                description = v.description,
                event = '',
                --args = { elevator = elevator, floor = k }
            })
        else
            table.insert(Options, {
                title = v.title,
                description = v.description,
                event = 'crp-elevators:goToFloor',
                args = { elevator = elevator, floor = k }
            })
        end
    end

    lib.registerContext({
		id = 'elevator_menu',
		title = 'Elevator Menu',
		options = Options
	})

	lib.showContext('elevator_menu')
end)

-- AddEventHandler('crp-elevators:openMenu', function(data)
--     local elevatorInfo = data.args
--     local elevator = elevatorInfo.elevator
--     local floor = elevatorInfo.floor

--     local elevatorData = Config.Elevators[elevator]
--     local Options = {}

--     for k,v in ipairs(elevatorData) do
--         if k == floor then
--             table.insert(Options, {
--                 title = v.title..' (Current)',
--                 description = v.description,
--                 event = '',
--                 --args = { elevator = elevator, floor = k }
--             })
--         elseif v.groups then
--             local found
--             for i=1, #v.groups do
--                 if PlayerJob == v.groups[i] then
--                     found = true
--                 end
--             end
--             if found then
--                 table.insert(Options, {
--                     title = v.title,
--                     description = v.description,
--                     event = 'crp-elevators:goToFloor',
--                     args = { elevator = elevator, floor = k }
--                 })
--             else
--                 table.insert(Options, {
--                     title = v.title,
--                     description = v.description,
--                     event = 'crp-elevators:noAccess'
--                 })
--             end
--         elseif not v.groups then
--             table.insert(Options, {
--                 title = v.title,
--                 description = v.description,
--                 event = 'crp-elevators:goToFloor',
--                 args = { elevator = elevator, floor = k }
--             })
--         else
--             table.insert(Options, {
--                 title = v.title,
--                 description = v.description,
--                 event = 'crp-elevators:noAccess'
--             })
--         end
--     end

--     lib.registerContext({
-- 		id = 'elevator_menu',
-- 		title = 'Elevator Menu',
-- 		options = Options
-- 	})

-- 	lib.showContext('elevator_menu')
-- end)


for k,v in pairs(Config.Elevators) do
    for a,b in pairs(Config.Elevators[k]) do
        exports.ox_target:addBoxZone({
            name = k..':'..a,
            coords = b.target.coords,
            size = b.target.size,
            rotation = b.target.rotation,
            debug = false,
            options = {
                {
                    icon = 'fa-solid fa-elevator',
                    label = 'Use Elevator',
                    distance = 2.0,
                    event = 'crp-elevators:openMenu',
                    args = { elevator = k, floor = a },
                }
            }
        })
    end
end

-- AddEventHandler('onResourceStart', function(res)
--     if res == GetCurrentResourceName() then
--         PlayerJob = QBX.PlayerData.job.name
--     end
-- end)
