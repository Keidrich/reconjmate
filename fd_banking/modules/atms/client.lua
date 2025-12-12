function prepareAtms()
    if Config.ForInteractionsUse == 'ox_target' then
        if Config.ATMModels then
            exports.ox_target:addModel(Config.ATMModels, {
                {
                    name = 'box',
                    onSelect = function()
                        openAtm()
                    end,
                    icon = 'fa-solid fa-piggy-bank',
                    label = locale('open_atm_target'),
                    distance = 2.0,
                }
            })
        end
    end
end

Citizen.CreateThread(function()
    prepareAtms()
end)