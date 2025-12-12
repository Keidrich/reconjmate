AddEventHandler("Wardrobe:Shared:DependencyUpdate", RetrieveWardrobeComponents)
AddEventHandler("Ped:Shared:DependencyUpdate", RetrieveWardrobeComponents)
function RetrieveWardrobeComponents()
	Callbacks = exports["mythic-base"]:FetchComponent("Callbacks")
	Notification = exports["mythic-base"]:FetchComponent("Notification")
	Utils = exports["mythic-base"]:FetchComponent("Utils")
	ListMenu = exports["mythic-base"]:FetchComponent("ListMenu")
	Input = exports["mythic-base"]:FetchComponent("Input")
	Confirm = exports["mythic-base"]:FetchComponent("Confirm")
	Sounds = exports["mythic-base"]:FetchComponent("Sounds")
	Ped = exports["mythic-base"]:FetchComponent("Ped")
	Wardrobe = exports["mythic-base"]:FetchComponent("Wardrobe")
	Admin = exports['mythic-base']:FetchComponent('Admin')
	Spawn = exports['mythic-base']:FetchComponent('Spawn')
end

AddEventHandler("Core:Shared:Ready", function()
	exports["mythic-base"]:RequestDependencies("ListMenu", {
		"Callbacks",
		"Notification",
		"Utils",
		"ListMenu",
		"Input",
		"Confirm",
		"Sounds",
		"Wardrobe",
		"Admin",
		"Ped",
	}, function(error)
		if #error > 0 then
			return
		end
		RetrieveWardrobeComponents()
	end)
end)

PED = {
	_required = {},
	Creator = {
		Start = function(self, data)
			_data = data
			LocalPlayer.state.inCreator = true
			local gender = 'female'
			if tonumber(data.Gender) == 0 then gender = 'male' end
			local ped = PlayerPedId()
			NetworkSetEntityInvisibleToNetwork(ped, false)
			SetEntityVisible(ped, true)
			--if data.Ped.model ~= "" then model = GetHashKey(data.Ped.model) end -- idk if I need this....
			setAppearance(Config.startupClothing[gender])
			DoScreenFadeIn(500)
			while not IsScreenFadedIn() do Wait(10) end
			TransitionFromBlurred(500)
			inCreator = true
			openMenu(function(changed, appearance)
				inCreator = false
				saveAppearance(appearance)
				_data.Ped.model = appearance.model
				Spawn:PlacePedIntoWorld(_data)		
				TriggerServerEvent("Ped:LeaveCreator")
				LocalPlayer.state.inCreator = false
				Callbacks:ServerCallback("Apartment:SpawnInside", {})
			end, {
				label = 'Character Creator',
				categories = { 'peds', 'face', 'faceFeatures', 'skin', 'hair', 'makeup', 'clothing', 'accessories'},
				charge = 0,
				canLeave = false,
				bucket = true,
				coords = vec4(-811.74, 175.18, 75.75, 108.62),
			})
		end,
		ApplyToPed = function(self, ped, skip, entityOverride)
			local playerPed = entityOverride or PlayerPedId()
	
			if not skip then
				local gender = LocalPlayer.state.Character:GetData("Gender")
				local gangChain = LocalPlayer.state.Character:GetData("GangChain")
				local gangChainData = gangChain ~= nil and GlobalState["GangChains"][gangChain] or nil
				for i = 0, 20 do
					local val = 0.0
					if ped.customization.face.features[i] then
						val = (ped.customization.face.features[i] / 100) + 0.0
					elseif ped.customization.face.features[tostring(i)] then
						val = (ped.customization.face.features[tostring(i)] / 100) + 0.0
					end
	
					SetPedFaceFeature(playerPed, i, val)
				end
	
				for k, value in pairs(ped.customization.overlay) do
					if value.disabled then
						SetPedHeadOverlay(playerPed, value.id, 255, (value.opacity / 100) + 0.0)
					else
						SetPedHeadOverlay(playerPed, value.id, value.index, (value.opacity / 100) + 0.0)
	
						if value.color1 and value.color1 > 0 then
							if type(value.color2) == "number" then
								SetPedHeadOverlayColor(playerPed, value.id, 2, value.color1, 0)
							else
								SetPedHeadOverlayColor(playerPed, value.id, 2, value.color1, value.color2)
							end
						else
							SetPedHeadOverlayColor(playerPed, value.id, 0, 0, 0)
						end
					end
				end
				for k, component in pairs(ped.customization.components) do
					if gangChain ~= nil and gangChain ~= "NONE" and gangChainData ~= nil and gangChainData.type == "component" and gangChainData.componentId == component.componentId then
						SetPedComponentVariation(
							playerPed,
							gangChainData.componentId,
							gangChainData.data[gender].drawableId,
							gangChainData.data[gender].textureId,
							gangChainData.data[gender].paletteId
						)
					else
						SetPedComponentVariation(
							playerPed,
							component.componentId,
							component.drawableId,
							component.textureId,
							component.paletteId
						)
					end
				end
				SetPedHairColor(
					playerPed,
					ped.customization.colors.hair.color1.index,
					ped.customization.colors.hair.color2.index
				)
				SetPedHeadOverlayColor(
					playerPed,
					1,
					1,
					ped.customization.colors.facialhair.color1.index,
					ped.customization.colors.facialhair.color2.index
				)
				SetPedHeadOverlayColor(
					playerPed,
					2,
					1,
					ped.customization.colors.eyebrows.color1.index,
					ped.customization.colors.eyebrows.color2.index
				)
				for k, prop in pairs(ped.customization.props) do
					if prop.disabled or (not FROZEN and k == "glass" and _glassesOff) then
						ClearPedProp(playerPed, prop.componentId)
					else
						SetPedPropIndex(playerPed, prop.componentId, prop.drawableId, prop.textureId)
					end
				end
			end
		end,
	},
}

AddEventHandler('Proxy:Shared:ExtendReady', function(component)
	if component == 'Ped' then
		exports["mythic-base"]:ExtendComponent(component, PED)
	end
	if component == 'Wardrobe' then
		exports["mythic-base"]:ExtendComponent(component, {
			Show = function(self)
				TriggerEvent('sn_appearance:client:openMenu', 'outfitMenu')
			end,
			Close = function(self)
				closeMenu()
			end,
		})
	end
end)