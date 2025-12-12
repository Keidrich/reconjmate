if Config.framework ~= 'qb' then return end
CreateThread(function()
    QBCore = exports['qb-core']:GetCoreObject()
end)

---=============== [[ FUNCTIONS ]] ===============---

function getPlayerData()
    local Player = QBCore.Functions.GetPlayerData()
    if not Player or not Player.charinfo then return {} end
    return {
        name = Player.charinfo.firstname..' '..Player.charinfo.lastname,
        identifier = Player.citizenid,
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
    local Player = QBCore.Functions.GetPlayerData()
    if not Player then return 0 end
    return Player.money[account]
end

function getStats()
    local Player = QBCore.Functions.GetPlayerData()
    if not Player then return {} end
    return {
        hunger = Player.metadata.hunger,
        thirst = Player.metadata.thirst,
        stress = Player.metadata.stress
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

---=============== [[ BASE INVENTORY ]] ===============---

function hasItem(item, count)
    return QBCore.Functions.HasItem(item, count)
end

function getAllItems()
    return QBCore.Shared.Items
end

---=============== [[ BASE VEHICLES ]] ===============---

function getAllVehicles()
    return QBCore.Shared.Vehicles
end

function getVehicleProperties(vehicle)
    return QBCore.Functions.GetVehicleProperties(vehicle)
end

function setVehicleProperties(vehicle, props)
    QBCore.Functions.SetVehicleProperties(vehicle, props)
end