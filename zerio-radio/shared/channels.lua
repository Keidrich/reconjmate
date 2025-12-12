Shared = Shared or {}

Shared.Channels = {
	[1] = {
		label = "Police Tac 1",
		jobs = { "police", "ambulance" },
	},
	[2] = {
		label = "Police Tac 2",
		jobs = { "police" },
	},
	[3] = {
		label = "Police Tac 3",
		jobs = { "police" },
	},
	[4] = {
		label = "Police Tac 4",
		jobs = { "police" },
	},
	[5] = {
		label = "Police Tac 5",
		jobs = { "police" },
	},
	[6] = {
		label = "Police Tac 6",
		jobs = { "police" },
	},
	[7] = {
		label = "Police Tac 7",
		jobs = { "police" },
	},
	[8] = {
		label = "Police Tac 8",
		jobs = { "police" },
	},
	[9] = {
		label = "EMS Tac 9",
		jobs = { "police", "ambulance" },
	},
	[10] = {
		label = "EMS Tac 10",
		jobs = { "police", "ambulance" },
	},
	-- Example for Gangs, requires qbcore
	-- [420] = {
	-- 	label = "Gang Radio",
	-- 	gangs = { "ballas" },
	-- },
	-- Example for identifiers, citizenid's etc
	-- [321] = {
	-- 	label = "Identifier Radio",
	-- 	-- List of whitelisted values
	-- 	whitelisted = { "license:66f114916edbe95a1fbb0928800533106de1ac2c" },
	-- },
	-- -- Example for Discord Roles, requires zdiscord or Badger_Discord_API
	-- [123] = {
	-- 	label = "Discord Radio",
	-- 	-- Role IDs, has to be strings not numbers
	-- 	discordRoles = {
	-- 		"931643836562804798",
	-- 	},
	-- },
	-- -- Example for Ace Permissions
	-- [1337] = {
	-- 	label = "Ace Permissions Radio",
	-- 	-- Ace permissions list
	-- 	acePermissions = {
	-- 		"example.permission",
	-- 	},
	-- },
	-- Example for custom check
	-- [1234] = {
	-- 	label = "Custom Radio",
	-- 	-- Custom functionality for radio access
	-- 	customCheck = function(src)
	-- 		print("source " .. tostring(src) .. " tried to join channel 1234")

	-- 		-- return true or false, depending on if the person should be let in or not
	-- 		return true
	-- 	end
	-- },
}
