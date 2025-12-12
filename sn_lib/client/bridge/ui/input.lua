local function convertOptions(options)
    if Config.input == 'qb-input' then
        for index, option in ipairs(options) do
            if option.type == 'input' then
                option.type = 'text'
            elseif option.type == 'select' then
                for _, op in ipairs(option.options) do op.text = op.label end
            elseif option.type == 'slider' then
                -- Slider code
            end
            option.name = tostring(index)
            option.text = option.label
            option.isRequired = option.required
        end
        return options
    end
end

function inputMenu(title, questions)
    if Config.input == 'ox_lib' then
        return exports.ox_lib:inputDialog(title, questions)
    elseif Config.input == 'qb-input' then
        local length = #questions 
        questions = convertOptions(questions)
        local answers = exports['qb-input']:ShowInput({header = title, inputs = questions})
        if answers then 
            local array = {}
            for i=0, length, 1 do
                array[#array+1] = answers[tostring(i)]
            end
            return array
        else
            return nil
        end
    end
end
