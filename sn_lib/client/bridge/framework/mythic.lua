if Config.framework ~= 'mythic' then return end
AddEventHandler('Core:Shared:Ready', function()
	exports['mythic-base']:RequestDependencies('sn_lib', {'Jobs'}, function(error)
		if #error > 0 then
			return
		end
		Jobs = exports['mythic-base']:FetchComponent('Jobs')
	end)
end)


---=============== [[ FUNCTIONS ]] ===============---

local ownerRanks = {
    ['boss'] = true,
    ['owner'] = true,
}

function getPlayerData()
    local Player = LocalPlayer.state.Character
    if not Player then return end
    local currentJob = Jobs.Duty.Get()
    local jobData = currentJob and Jobs.Permissions:HasJob(currentJob) or {}
    return {
        name = Player:GetData("First")..' '..Player:GetData("Last"),
        identifier = tostring(Player:GetData("SID")),
        job = {
            name = currentJob,
            rank = jobData and jobData.Grade and jobData.Grade.Level,
            isBoss = ownerRanks[jobData.Grade.Id]
        },
        gang = {
            name = '', -- add your gang script here 
            rank = '' -- add your gang script here 
        }
    }
end

function checkJobRank(current, needs)
    return current >= needs -- for some reason some servers are backwards?
end

function getMoney(account)
    print('NOT ADDED!!!!!!!!')
end

---=============== [[ EVENTS ]] ===============---

RegisterNetEvent('Job:Client:DutyChanged', function()
    local playerData = LocalPlayer.state.Character
    if not playerData then return end
    local currentJob = Jobs.Duty.Get()
    local jobData = currentJob and Jobs.Permissions:HasJob(currentJob) or {}
    SNLib.setPlayerData('job', {
        name = currentJob,
        rank = jobData and jobData.Grade and jobData.Grade.Level,
        isBoss = ownerRanks[jobData.Grade.Id]
    })
end)