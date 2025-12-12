RegisteredMics = {}

local function deleteMic(id, registeredMic)
    if (registeredMic.entities and #registeredMic.entities > 0) then
        for _, entity in ipairs(registeredMic.entities) do
            if DoesEntityExist(entity) then
                DeleteEntity(entity)
            end
        end
        registeredMic.entities = {}
        exports["ps-zones"]:DestroyZone("microphone_busking_"..id)
    end
end

local function spawnMic(id, registeredMic)
    local entities = {}
    local playerCoords = GetEntityCoords(PlayerPedId())
    for prop, pData in pairs(registeredMic.props) do
        if #(playerCoords - pData.position) > 150 then
            deleteMic(id, registeredMic)
            return registeredMic
        end

        if (#registeredMic.entities > 0) then
            return registeredMic
        end

        if not HasModelLoaded(prop) then
            RequestModel(prop)
            while not HasModelLoaded(prop) do
                Wait(100)
            end
        end
        local obj = CreateObject(prop, pData.position.x, pData.position.y, pData.position.z, false, true, false)
        SetEntityHeading(obj, pData.heading)
        FreezeEntityPosition(obj, true)
        SetModelAsNoLongerNeeded(prop)
        table.insert(entities, obj)
    end

    exports.ox_target:addLocalEntity(entities, {
        {
            label = "Pickup Microphone",
            icon = "fas fa-microphone",
            serverEvent = "crp-busking:Server:PickupMicrophone",
            distance = 2.0,
            id = id
        }
    })

    Config.Zone.data.minZ = registeredMic.zonePos.z - 1.0
    Config.Zone.data.maxZ = registeredMic.zonePos.z + 1.0
    Config.Zone.data.heading = registeredMic.zoneHeading

    exports["ps-zones"]:CreateBoxZone("microphone_busking_"..id, registeredMic.zonePos, Config.Zone.length, Config.Zone.width, Config.Zone.data)

    registeredMic.entities = entities

    return registeredMic
end

CreateThread(function()
    while true do
        for id, registeredMic in pairs(RegisteredMics) do
            spawnMic(id, registeredMic)
        end
        Wait(1000) -- Check every second
    end
end)

RegisterNetEvent("crp-busking:Client:PlaceMicrophone", function(id, props, zonePos, zoneHeading)
    local entities = {}

    RegisteredMics[id] = spawnMic(id, { props = props, zonePos = zonePos, zoneHeading = zoneHeading, entities = entities })
end)

RegisterNetEvent("crp-busking:Client:RemoveMicrophone", function(id)
    local registeredMic = RegisteredMics[id] or nil
    if (not registeredMic) then
        print("No microphone found with ID: " .. id)
        return
    end

    RegisteredMics[id] = nil;

    deleteMic(id, registeredMic)
end)

RegisterNetEvent("onResourceStop", function(resourceName)
    if resourceName == GetCurrentResourceName() then
        for id, registeredMic in pairs(RegisteredMics) do
            deleteMic(id, registeredMic)
        end
        RegisteredMics = {}
    end
end)