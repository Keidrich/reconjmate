function openOXClothing()
    if playerOrganisationData.isInOrg then
        if playerOrganisationData.jobId then
            Fr.TriggerServerCallback('op-crime:getClothingData', function(data)
                local userOrgCloakRoom = data.clothing
                if userOrgCloakRoom then
                    local shouldDisable = true

                    if data.hasPerms then
                        shouldDisable = false
                    end

                    local usedSlotes = 0
                    if type(userOrgCloakRoom) ~= "table" then
                        print('[error] - userOrgCloakRoom type is not table!! (oxLibCloakRoom.lua:17) ', type(userOrgCloakRoom))
                    else
                        for k, v in pairs(userOrgCloakRoom) do
                            usedSlotes = usedSlotes + 1
                        end
                    end
                    local orgMaxSlotes = data.clotheSlots

                    local options = {
                        {
                            title = TranslateIt('cloakRoom_main_wearHeader'),
                            description = TranslateIt('cloakRoom_main_wearDesc'),
                            onSelect = function()
                                WearOutfit()
                            end,
                        },
                        {
                            title = TranslateIt('cloakRoom_main_createHeader'),
                            description = TranslateIt('cloakRoom_main_createDesc'),
                            onSelect = function()
                                if usedSlotes >= orgMaxSlotes then
                                    sendNotify(TranslateIt('cloakRoom_noslotsNotify'), "error", 5)
                                else
                                    CreateOutFit()
                                end
                            end,
                            disabled = shouldDisable
                        },
                        {
                            title = TranslateIt('cloakRoom_main_deleteHeader'),
                            description = TranslateIt('cloakRoom_main_deleteDesc'),
                            onSelect = function()
                                DeleteOutfit()
                            end,
                            disabled = shouldDisable
                        },
                    }

                    lib.registerContext({
                        id = 'orgCloakRoom',
                        title = TranslateIt('orgCloakHeader', usedSlotes, orgMaxSlotes, data.label),
                        options = options
                    })
                
                    lib.showContext('orgCloakRoom')
                end
            end, playerOrganisationData.jobId)
        end
    end
end

function CreateOutFit()

    local input = lib.inputDialog(TranslateIt('cloakRoom_createnew_header'), {
        {type = 'input', label = TranslateIt('cloakRoom_createnew_desc'), description = TranslateIt('cloakRoom_createnew_placeholder'), required = true, min = 1, max = 25}
    })

    if input then
        local outfitName = input[1]

        local result = lib.alertDialog({
            header = TranslateIt('createFitDialogHeader'),
            content = TranslateIt('createFitDialogContent', outfitName),
            centered = true,
            cancel = true
        })

        if result == 'confirm' then
            Fr.TriggerServerCallback('op-crime:getClothingData', function(data)
                local userOrgCloakRoom = data.clothing

                local usedSlotes = 0
                if type(userOrgCloakRoom) ~= "table" then
                    print('[error] - userOrgCloakRoom type is not table!! (oxLibCloakRoom.lua:90) ', type(userOrgCloakRoom))
                else
                    for k, v in pairs(userOrgCloakRoom) do
                        usedSlotes = usedSlotes + 1
                    end
                end
                local orgMaxSlotes = data.clotheSlots

                if usedSlotes >= orgMaxSlotes then
                    sendNotify(TranslateIt('cloakRoom_noslotsNotify'), "error", 5)
                else
                    getPlayerClothes(function(outfit)
                        TriggerServerEvent('op-crime:saveOutfitToDatabase', outfit, outfitName)
                    end)
                end       
            end, playerOrganisationData.jobId)     
        end
    end

end

function WearOutfit()
    local menu = {}

    Fr.TriggerServerCallback('op-crime:getClothingData', function(data)
        local clothes = data.clothing

        if type(clothes) ~= "table" then
            print('[error] - clothes type is not table!! (oxLibCloakRoom.lua:115) ', type(clothes))
        else
            for _, cloth in pairs(clothes) do
                table.insert(menu, {
                    title = cloth.name,
                    onSelect = function()
                        setPlayerClothes(cloth.clothesObject)
                    end
                })
            end
        end

        local usedSlotes = 0
        if type(clothes) ~= "table" then
            print('[error] - clothes type is not table!! (oxLibCloakRoom.lua:131) ', type(clothes))
        else
            for k, v in pairs(clothes) do
                usedSlotes = usedSlotes + 1
            end
        end
        local orgMaxSlotes = data.clotheSlots

        lib.registerContext({
            id = 'orgOutFits',
            title = TranslateIt('orgCloakHeader', usedSlotes, orgMaxSlotes, data.label),
            options = menu
        })

        lib.showContext('orgOutFits')
    end, playerOrganisationData.jobId)
end

function DeleteOutfit()
    local menu = {}

    Fr.TriggerServerCallback('op-crime:getClothingData', function(data)
        local clothes = data.clothing
        if type(clothes) ~= "table" then
            print('[error] - clothes type is not table!! (oxLibCloakRoom.lua:154) ', type(clothes))
        else
            for _, cloth in pairs(clothes) do
                table.insert(menu, {
                    title = cloth.name,
                    onSelect = function()
                        deleteOutFitConfirm(cloth.name)
                    end
                })
            end
        end

        lib.registerContext({
            id = 'orgOutFitsDelete',
            title = TranslateIt('outfitDeleteHeader'),
            options = menu
        })

        lib.showContext('orgOutFitsDelete')
    end)
end

function deleteOutFitConfirm(name) 
    local result = lib.alertDialog({
        header = TranslateIt('outfitDeleteDialogHeader'),
        content = TranslateIt('outfitDeleteDialogDesc', name),
        centered = true,
        cancel = true
    })

    if result == 'confirm' then
        TriggerServerEvent('op-crime:deleteOutfit', name)
    end
end