if Config.framework ~= 'esx' then return end
local ESX = exports['es_extended']:getSharedObject()

---=============== [[ FUNCTIONS ]] ===============---

local ownerRanks = {
    ['boss'] = true,
    ['owner'] = true,
}

function getPlayerData()
    while not ESX.IsPlayerLoaded() do Wait(10) end
    local Player = ESX.GetPlayerData()
    if not Player then return print('Error getting player data') end
    return {
        name = Player.name,
        identifier = Player.identifier,
        job = {
            name = Player.job.name or "unemployed",
            rank = tonumber(Player.job.grade) or 0,
            isBoss = ownerRanks[Player.job.grade_name] or false
        },
        gang = {
            name = '', -- add your gang script here 
            rank = 0 -- add your gang script here 
        }
    }
end

function checkJobRank(current, needs)
    return current >= needs -- for some reason some servers are backwards?
end

function getMoney(account)
    return ESX.PlayerData.accounts[account=='cash' and 'money' or account]
end

function addStatus(id, amount)
    TriggerEvent('esx_status:add', id, amount * 10000)
end

---=============== [[ EVENTS ]] ===============---

RegisterNetEvent('esx:setJob', function(jobData)
    SNLib.setPlayerData('job', {
        name = jobData.name,
        rank = tonumber(jobData.grade),
        isBoss = ownerRanks[jobData.grade_name]
    })
end)

---=============== [[ BASE VEHICLES ]] ===============---

function getAllVehicles()
    return {} -- add
end

function getVehicleProperties(vehicle)
    return ESX.Game.GetVehicleProperties(vehicle)
end

function setVehicleProperties(vehicle, props)
    ESX.Game.SetVehicleProperties(vehicle, props)
end