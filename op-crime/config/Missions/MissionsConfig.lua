-- ⚠️ Each mission must be configured using the structure below! ⚠️

--- @param type: car / weapon / money / black_money / item
--- Description:
---   - "car" → Must be a vehicle available in the Vehicle Store. Otherwise, it will not appear.
---   - To assign a vehicle as a mission reward, enable "vehicle visibility" from the Admin Panel
---     and provide the model name using:
---       @param ModelName

-- 💡 Mission-related functions are located in:
--    config/Missions/MissionsFunctions.lua

Config.Missions = {
    ["find_vehicle"] = {
        UI = {
            missionLabel = "FIND VEHICLE ON STREET",
            missionDescription = "Find vehicle model which we will send to you and bring us, no damaged.",
            missionExp = 100,
            missionReward = {
                label = "Ammo 9mm x500",
                nameSpawn = "test_item",
                amount = 5,
                img = "https://cdn3d.iconscout.com/3d/premium/thumb/ammo-3d-icon-download-in-png-blend-fbx-gltf-file-formats--ammunition-case-metal-box-bullet-military-pack-weapon-icons-9555390.png",
                rare = "red",
                type = "item",
                -- Meta data currently work only for ox_inventory!
                -- If you want to add other inventories compatible: `integrations/server/inventory`
                metadata = {
                    durability = 50
                }
            }
        },
        OnMissionStart = function()
            startFindVehicleMission()
        end,
    },
    ["laundry_100k"] = {
        UI = {
            missionLabel = "LAUNDRY 100 000$ OF DIRTY MONEY",
            missionDescription = "Laundry 100 000$ of dirty money at laundry point. To do this your organisation have to unlock Laundry upgrade!",
            missionExp = 250,
            missionReward = {
                label = "15x Vintage Pistol",
                nameSpawn = "weapon_vintagepistol",
                amount = 15,
                img = "https://data.otherplanet.dev/fivemicons/%5bweapons%5d/weapon_vintagepistol.png",
                rare = "purple",
                type = "item"
            }
        },
        OnMissionStart = function()
            startLaundryMission()
        end,
    },
    ["capture_1Zone"] = {
        UI = {
            missionLabel = "Capture at least 1 Zone.",
            missionDescription = "Capture at least 1 zone to claim extra rewards and EXP points for your organisation.",
            missionExp = 150,
            missionReward = {
                label = "20 000$",
                nameSpawn = "",
                amount = 20000,
                img = "https://cdn-icons-png.flaticon.com/512/7630/7630510.png",
                rare = "blue",
                type = "money"
            }
        },
        OnMissionStart = function()
            startZoneCaptureMission()
        end,
    },
    ["spray_graffiti"] = {
        UI = {
            missionLabel = "Graffiti Mission",
            missionDescription = "Spray at least 3 graffiti in Turf Zones",
            missionExp = 180,
            missionReward = {
                label = "20 000$",
                nameSpawn = "",
                amount = 20000,
                img = "https://cdn-icons-png.flaticon.com/512/7630/7630510.png",
                rare = "blue",
                type = "money"
            }
        },
        OnMissionStart = function()
            startSprayGraffitiMission()
        end,
    },
    ["remove_graffiti"] = {
        UI = {
            missionLabel = "Graffiti Mission",
            missionDescription = "Remove at least 5 graffiti of enemy's gang",
            missionExp = 180,
            missionReward = {
                label = "20 000$",
                nameSpawn = "",
                amount = 20000,
                img = "https://cdn-icons-png.flaticon.com/512/7630/7630510.png",
                rare = "blue",
                type = "money"
            }
        },
        OnMissionStart = function()
            startRemoveGraffitiMission()
        end,
    },
    ["sell_drugs"] = {
        UI = {
            missionLabel = "Sell Drugs",
            missionDescription = "Sell Drugs to 50 people of any choosen drug inside Turf Zone",
            missionExp = 180,
            missionReward = {
                label = "20 000$",
                nameSpawn = "",
                amount = 20000,
                img = "https://cdn-icons-png.flaticon.com/512/7630/7630510.png",
                rare = "blue",
                type = "money"
            }
        },
        OnMissionStart = function()
            startSellingDrugsMission()
        end,
    },
    ["steal_van"] = {
        UI = {
            missionLabel = "Steal Van",
            missionDescription = "Steal Van with Drugs from armored Gangsters and deliver it safely",
            missionExp = 180,
            missionReward = {
                label = "weapon_vintagepistol",
                nameSpawn = "weapon_vintagepistol",
                amount = 10,
                img = "https://cdn-icons-png.flaticon.com/512/7630/7630510.png",
                rare = "purple",
                type = "item"
            }
        },
        OnMissionStart = function()
            deliverVanMission()
        end,
    },
    ["drug_sell_npc"] = {
        UI = {
            missionLabel = "Deliver Drugs",
            missionDescription = "Deliver 50G of Marihuana to Marked Location.",
            missionExp = 120,
            missionReward = {
                label = "15 000$",
                nameSpawn = "",
                amount = 15000,
                img = "https://cdn-icons-png.flaticon.com/512/7630/7630510.png",
                rare = "purple",
                type = "money"
            }
        },
        OnMissionStart = function()
            startWeedDelivey()
        end,
    },

    --[[ 

    -------------------------------------------------
    -- ONLY FOR VEHICLE THEFT SCRIPT ----------------
    -- https://www.otherplanet.dev/product/6503031 --
    -------------------------------------------------

    ["vehicleTheft"] = {
        UI = {
            missionLabel = "Complete Vehicle Theft Hacking",
            missionDescription = "Start and complete vehicle theft hacking proccess.",
            missionExp = 350,
            missionReward = {
                label = "50 000$",
                nameSpawn = "",
                amount = 15,
                img = "https://cdn-icons-png.flaticon.com/512/7630/7630510.png",
                rare = "blue",
                type = "money"
            }
        },
        OnMissionStart = function()
            startVehicleTheftMission()
        end,
    },]]--
}