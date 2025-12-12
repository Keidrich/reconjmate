function showTextUI(text)
    if Config.drawtext == 'mythic' then
        exports['mythic-base']:FetchComponent('Action'):Show(text)
    elseif Config.drawtext == 'ox_lib' then
        exports.ox_lib:showTextUI(text)
    elseif Config.drawtext == 'qb-core' then
        exports['qb-core']:DrawText(text, 'left')
    elseif Config.drawtext == 'esx' then
        exports.es_extended:TextUI(text)
    elseif Config.drawtext == 'okokTextUI' then
        exports["okokTextUI"]:Open(text, 'lightgrey', 'left')
    end
end

function hideTextUI()
    if Config.drawtext == 'mythic' then
        exports['mythic-base']:FetchComponent('Action'):Hide()
    elseif Config.drawtext == 'ox_lib' then
        exports.ox_lib:hideTextUI()
    elseif Config.drawtext == 'qb-core' then
        exports['qb-core']:HideText()
    elseif Config.drawtext == 'esx' then
        exports.es_extended:HideUI()
    elseif Config.drawtext == 'okokTextUI' then
        exports['okokTextUI']:Close()
    end
end