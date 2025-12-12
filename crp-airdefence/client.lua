local zones = {}

function CreateZones()
    for _, zone in ipairs(Config.Zones) do
        zones[#zones+1] = CreateAirDefenceSphere(zone.coords.x, zone.coords.y, zone.coords.z, zone.radius, zone.weaponCoords.x, zone.weaponCoords.y, zone.weaponCoords.z, `weapon_air_defence_gun`)
        print("Created air defense zone: " .. zone.name)

        SetPlayerAirDefenseZoneFlag(PlayerId(), zones[#zones], true);
    end
end

function fireNearPlayer(zoneId, zone)
    local playerPed = PlayerPedId()
    local playerPos = GetEntityCoords(playerPed)

    RequestNamedPtfxAsset("scr_apartment_mp")
    while not HasNamedPtfxAssetLoaded("scr_apartment_mp") do
        Wait(0)
    end
    UseParticleFxAsset("scr_apartment_mp")

    local offset = vector3(math.random(-20, 20) + 0.0, math.random(-20, 40) + 0.0, math.random(-10, 20) + 0.0)

    local location = GetOffsetFromEntityInWorldCoords(playerPed, offset.x, offset.y, offset.z)

    if #(playerPos - zone.coords) < zone.radius then
        FireAirDefenseWeapon(zoneId, location.x, location.y, location.z)
    end
end

function fireAtPlayer(zoneId, zone)
    local playerPed = PlayerPedId()
    local playerPos = GetEntityCoords(playerPed)
    local vehicle = GetVehiclePedIsIn(playerPed, false)

    RequestNamedPtfxAsset("scr_apartment_mp")
    while not HasNamedPtfxAssetLoaded("scr_apartment_mp") do
        Wait(0)
    end
    UseParticleFxAsset("scr_apartment_mp")

    if #(playerPos - zone.coords) < zone.radius then
        FireAirDefenseWeapon(zoneId, playerPos)
        NetworkExplodeVehicle(vehicle, false, true, false)
    end
end

local timeout = 10000
local fireCount = 0
local lastTime = nil
local blip = nil

local function IsHelicopterLanded(heli)
    if not DoesEntityExist(heli) or not IsEntityAVehicle(heli) then
        return false
    end

    local isInAir = IsEntityInAir(heli)
    local isOnAllWheels = IsVehicleOnAllWheels(heli)
    local velocity = GetEntityVelocity(heli)
    local speed = math.sqrt(velocity.x^2 + velocity.y^2 + velocity.z^2)

    -- Consider it landed if it's on all wheels, not in the air, and velocity is low
    return not isInAir and isOnAllWheels and speed < 1.0
end

CreateThread(function()
    while true do
        local playerPed = PlayerPedId()
        local vehicle = GetVehiclePedIsIn(playerPed, false)
        Wait(0)
        if not IsPedInAnyVehicle(playerPed, false) or not IsPedInAnyHeli(playerPed) or not IsVehicleDriveable(vehicle, false) or (string.find(table.concat(Config.ExemptJobs, ','), QBX.PlayerData.job.name) and QBX.PlayerData.job.onduty) then
            Wait(1000)

            RemoveAllAirDefenseZones()
            zones = {}
            
            if (blip) then
                RemoveBlip(blip)
                blip = nil
            end
        else
            if (#zones == 0) then
                CreateZones()
            end
            for idx, zone in ipairs(zones) do
                SetPlayerAirDefenseZoneFlag(PlayerId(), zone, true);
                local playerPos = GetEntityCoords(PlayerPedId())

                if (IsAnyAirDefenseZoneInsideSphere(playerPos.x, playerPos.y, playerPos.z, 30.0) and not IsHelicopterLanded(vehicle)) then
                    if lastTime == nil then
                        TriggerEvent("InteractSound_CL:PlayOnOne", "restrictedairspace", 0.5)
                        blip = AddBlipForRadius(Config.Zones[idx].coords.x, Config.Zones[idx].coords.y, Config.Zones[idx].coords.z, Config.Zones[idx].radius)
                        SetBlipColour(blip, 1)
                        SetBlipAlpha(blip, 128)
                        lastTime = GetGameTimer()
                    end
                    if GetGameTimer() - lastTime > timeout and GetPedInVehicleSeat(vehicle, -1) == playerPed then
                        fireNearPlayer(zone, Config.Zones[idx])
                        lastTime = GetGameTimer() - timeout + 1400
                        fireCount += 1
                        if fireCount > math.random(5, 7) then
                            fireAtPlayer(zone, Config.Zones[idx])
                            fireCount = 0
                        end
                    end
                else
                    if (blip) then
                        RemoveBlip(blip)
                        blip = nil
                    end
                    lastTime = nil
                end
            end
        end
    end
end)

AddEventHandler('onResourceStop', function(resourceName)
    if resourceName == GetCurrentResourceName() then
        ClearHelp(true)
        for _, zone in ipairs(zones) do
            RemoveAirDefenseZone(zone)
        end
    end
end)