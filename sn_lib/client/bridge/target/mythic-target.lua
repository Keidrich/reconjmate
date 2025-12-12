if Config.target ~= 'mythic' then return end

---================= [[ TEMP REMOVE!!! ]] =================---

local mythicMenus = {}

local function generateRandomId()
    local charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    local id
    repeat
        id = ""
        for i = 1, 6 do
            local rand = math.random(1, #charset)
            id = id .. charset:sub(rand, rand)
        end
    until not mythicMenus[id] -- Check uniqueness
    return id
end

---================= [[ TEMP REMOVE!!! ]] =================---

AddEventHandler('Core:Shared:Ready', function()
	exports['mythic-base']:RequestDependencies('sn_lib', {'Targeting'}, function(error)
		if #error > 0 then
			return
		end
		Targeting = exports['mythic-base']:FetchComponent('Targeting')
	end)
end)


function convertTargetOptions(options)
    for i,data in pairs(options) do
        options[i].text = options[i].label
        options[i].isEnabled = options[i].canInteract
        options[i].tempjob = options[i].job -- CHECK IF THIS WORKS
        --HAS ITEM AND ITEM(S) CHECK WHICH ONE WORKS
    end
    return options
end

function disableTarget(boolean)
    --Add code here
end

function addTargetEntity(entity, options)
    Targeting:AddPed(entity, options[1].icon, options, 3.0)
end

function addTargetBox(id, coords, size, options)
    Targeting.Zones:AddBox(id, options[1].icon, vector3(coords.x+0.0, coords.y+0.0, coords.z+0.0), size.z, size.z, {
        heading = coords.w or 0.0,
        debugPoly = Config.debug,
        minZ = coords.z - size.z/2,
        maxZ = coords.z + size.z/2
    }, options, 4.0)
    Targeting.Zones:Refresh()
    return id
end

function addTargetModel(models, options)
    if type(models) == 'string' then models = {models} end
    for i, model in pairs(models) do
        Targeting:AddObject(model, options[1].icon, options, 3.0)
    end
end

---================= [[ TEMP REMOVE!!! ]] =================---

function addGlobalPlayer(options)
    local mythicRadial = exports['mythic-base']:FetchComponent('Interaction')
    for i, opt in pairs(options) do
        local id = generateRandomId()
        mythicMenus[id] = {canShow = true, canInteract = opt.canInteract}
        mythicRadial:RegisterMenu(id, opt.label, opt.icon, function()
            mythicRadial:Hide()
            opt.onSelect(opt)
        end, function()
            local target = exports["mythic-base"]:FetchComponent("Targeting"):GetEntityPlayerIsLookingAt()
            if target and target.entity and IsPedAPlayer(target.entity) then
                local canInteract = mythicMenus[id].canInteract()
                if mythicMenus[id].canShow and mythicMenus[id].canInteract() then
                    opt.entity = target.entity
                    return true
                end
            end
            return false
        end)
    end
end

---================= [[ TEMP REMOVE!!! ]] =================---

function removeTargetZone(id)
    local Targeting = exports["mythic-base"]:FetchComponent("Targeting")
    Targeting.Zones:RemoveZone(id)
    Targeting.Zones:Refresh()
end

function removeTargetModel(models, options)
    if type(models) == 'string' then models = {models} end
    local Targeting = exports["mythic-base"]:FetchComponent("Targeting")
    for i, model in pairs(models) do
        Targeting:RemoveObject(model)
    end
end

function removeGlobalPlayer(targetID)
    --print('Mythic targeting does not currently support global player options...')
end