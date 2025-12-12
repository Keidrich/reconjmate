local inGarageZone = false
PROPERTIES = {
	Enter = function(self, id)
		
	end,
	GetProperties = function(self)
		return allProperties
	end,
	GetPropertiesWithAccess = function(self)
		--[[if LocalPlayer.state.loggedIn and _propertiesLoaded then
			local props = {}
			for k, v in pairs(_properties) do
				if v and v.keys and v.keys[LocalPlayer.state.Character:GetData("ID")] then
					table.insert(props, v)
				end
			end
	
			return props
		end]]
		return false
	end,
	Get = function(self, id)
		return allProperties[getPropertyIndex(id)]
	end,
	GetUpgradesConfig = function(self)
		return {}
	end,
	GetNearHouse = function(self)
		--[[if LocalPlayer.state.currentRoute ~= 0 or not _propertiesLoaded then
			return false
		end

		local myPos = GetEntityCoords(LocalPlayer.state.ped)
		local closest = nil
		for k, v in pairs(_properties) do
			local dist = #(myPos - vector3(v.location.front.x, v.location.front.y, v.location.front.z))
			if dist < 3.0 and (not closest or dist < closest.dist) then
				closest = {
					dist = dist,
					propertyId = v.id,
				}
			end
		end]]
		return closest
	end,
	GetNearHouseBackdoor = function(self)
		--[[if LocalPlayer.state.currentRoute ~= 0 or not _propertiesLoaded then
			return false
		end

		local myPos = GetEntityCoords(LocalPlayer.state.ped)
		local closest = nil
		for k, v in pairs(_properties) do
			if v.location.backdoor then
				local dist = #(myPos - vector3(v.location.backdoor.x, v.location.backdoor.y, v.location.backdoor.z))
				if dist < 3.0 and (not closest or dist < closest.dist) then
					closest = {
						dist = dist,
						propertyId = v.id,
					}
				end
			end
		end]]
		return closest
	end,
	GetNearHouseGarage = function(self, coordOverride)
		return inGarageZone
	end,
	GetInside = function()
		return inProperty
	end,
	Keys = {
		HasAccessWithData = function(self, key, value) -- Has Access to a Property with a specific data/key value
			--[[if LocalPlayer.state.loggedIn and _propertiesLoaded then
				local propertyKeys = GlobalState[string.format("Char:Properties:%s", LocalPlayer.state.Character:GetData("ID"))]

				for _, propertyId in ipairs(propertyKeys) do
					local property = _properties[propertyId]
					if property and property.data and ((value == nil and property.data[key]) or property.data[key] == value) then
						return property.id
					end
				end
			end]]
			return false
		end,
	},
}

if Config.garage == 'mythic-vehicles' then
    function onGarageEnter(property)
        local garageCoords = property.garage_zone
        garageCoords.h = garageCoords.w
        inGarageZone = {
            propertyId = property.id,
            coords = garageCoords,
        }
    end
    function onGarageExit(property)
        inGarageZone = false
    end
end

AddEventHandler('Proxy:Shared:RegisterReady', function()
	exports['mythic-base']:RegisterComponent('Properties', PROPERTIES)
end)

--[[
AddEventHandler("RealEstate:Client:AcceptTransfer", function()
	TriggerServerEvent("RealEstate:Server:AcceptTransfer")
end)

AddEventHandler("RealEstate:Client:DenyTransfer", function()
	TriggerServerEvent("RealEstate:Server:DenyTransfer")
end)
]]