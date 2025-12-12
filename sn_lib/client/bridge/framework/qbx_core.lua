
if Config.framework ~= 'qbx' then return end

CreateThread(function()
    QBX = exports.qbx_core
end)

---=============== [[ FUNCTIONS ]] ===============---

function getPlayerData()
    local Player = QBX:GetPlayerData()
    if not Player or not Player.charinfo then return {} end
    return {
        name = Player.charinfo.firstname..' '..Player.charinfo.lastname,
        identifier = tostring(Player.citizenid),
        job = {
            name = Player.job.name,
            rank = tonumber(Player.job.grade.level),
            isBoss = Player.job.isboss
        },
        gang = {
            name = Player.gang.name,
            rank = tonumber(Player.gang.grade.level)
        }
    }
end

function checkJobRank(current, needs)
    return current >= needs -- for some reason some servers are backwards?
end

function getMoney(account)
    local Player = QBX:GetPlayerData()
    if not Player then return 0 end
    return Player.money[account]
end

function getStats()
    local Player = QBX:GetPlayerData()
    if not Player then return {} end
    return {
        hunger = Player.metadata.hunger,
        thirst = Player.metadata.thirst,
        stress = Player.metadata.stress,
    }
end

---=============== [[ EVENTS ]] ===============---

RegisterNetEvent('QBCore:Client:OnJobUpdate', function(newData)
    SNLib.setPlayerData('job', {
        name = newData.name,
        rank = newData.grade.level,
        isBoss = newData.isboss
    })
end)

---=============== [[ BASE VEHICLES ]] ===============---

function getAllVehicles()
    return QBX:GetVehiclesByName()
end

function getVehicleProperties(vehicle)
    if not vehicle then return end
    local mods = exports.ox_lib:getVehicleProperties(vehicle)
    mods = mods or {}
    if Config.fuelSystem == 'Renewed-Fuel' then
        local _, fuelType = exports['Renewed-Fuel']:GetFuel(vehicle)
        mods.fuelType = fuelType
    end
    return mods
end

function setVehicleProperties(vehicle, mods)
    if not vehicle or not mods then return end
    exports.ox_lib:setVehicleProperties(vehicle, mods)
    if mods.fuelType and Config.fuelSystem == 'Renewed-Fuel' then
        Entity(vehicle).state.fuelType = mods.fuelType
    end
end