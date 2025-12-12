local identifier = "crp-reputation"
local PlayerJob = nil

while GetResourceState("lb-phone") ~= "started" do
    Wait(500)
end

local function fetchCatRep()
    return lib.callback.await("crp-rep:server:getOverallReputation", false) or {}
end

local function fetchCrimReputation()
    return lib.callback.await("crp-rep:server:getCrimReputation", false) or {}
end

local function fetchCivReputation()
    return lib.callback.await("crp-rep:server:getCivReputation", false) or {}
end

local function refreshRepUI()
    local cats = fetchCatRep()
    exports["lb-phone"]:SendCustomAppMessage(identifier, { type = 'catRepUpdate',  payload = cats })

    local civ = fetchCivReputation()
    exports["lb-phone"]:SendCustomAppMessage(identifier, { type = 'civRepUpdate', payload = civ })

    local crim = fetchCrimReputation()
    exports["lb-phone"]:SendCustomAppMessage(identifier, { type = 'crimRepUpdate', payload = crim })
end

AddEventHandler('QBCore:Client:OnPlayerLoaded', function()
    Wait(2000)
    PlayerJob = QBX.PlayerData.job.name
    refreshRepUI()
end)

RegisterNetEvent('QBCore:Client:OnJobUpdate', function(job)
    PlayerJob = job.name
    refreshRepUI()
end)


local function addApp()
    local added, errorMessage = exports["lb-phone"]:AddCustomApp({
        identifier = identifier,

        name = "Reputation",
        description = "Track your progress, rise to the top.",
        developer = "Tiger",

        defaultApp = true,
        size = 59812, -- the app size in kb

        images = { -- OPTIONAL array of screenshots of the app, used for showcasing the app
            "https://cfx-nui-" .. GetCurrentResourceName() .. "/ui/dist/screenshot-light.png",
            "https://cfx-nui-" .. GetCurrentResourceName() .. "/ui/dist/screenshot-dark.png"
        },

        -- ui = "http://localhost:3000",
        ui = GetCurrentResourceName() .. "/ui/dist/index.html",

        icon = "https://cfx-nui-" .. GetCurrentResourceName() .. "/ui/dist/chess.png",
        fixBlur = true -- set to true if you use em, rem etc instead of px in your css
    })

    if not added then
        print("Could not add app:", errorMessage)
    end
end

addApp()

AddEventHandler("onResourceStart", function(resource)
    if resource == "lb-phone" then
        addApp()
    end
end)

RegisterNUICallback("getCatRep", function(data, cb)
    local rep = fetchCatRep()
    cb(rep)
end)

RegisterNUICallback("getCivRep", function(data, cb)
    local rep = fetchCivReputation()
    cb(rep)
end)

RegisterNUICallback("getCrimRep", function(data, cb)
    local rep = fetchCrimReputation()
    cb(rep)
end)

RegisterNetEvent('crp-rep:updateUI', function(repType, repData)
    local msgType
    if repType == 'cat' then
        msgType = 'catRepUpdate'
    elseif repType == 'civ' then
        msgType = 'civRepUpdate'
    elseif repType == 'crim' then
        msgType = 'crimRepUpdate'
    end

    if msgType then
        exports["lb-phone"]:SendCustomAppMessage(identifier, {
            type = msgType,
            payload = repData
        })
    end
end)

exports("GetRepCatLevel", function(category)
    local level = lib.callback.await("crp-rep:server:getCategoryLevel", false, category)
    return level
end)

exports("GetReputationLevel", function(category, repId)
    local level = lib.callback.await("crp-rep:server:getRepLevel", false, category, repId)
    return level
end)