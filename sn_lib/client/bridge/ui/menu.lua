function openMenu(id, title, options)
    if Config.menu == 'ox_lib' then
        exports.ox_lib:registerContext({id = id, title = title, options = options})
        exports.ox_lib:showContext(id)
    elseif Config.menu == 'qb-menu' then
        for i, opt in pairs(options) do
            opt.header = opt.title
            opt.txt = opt.description
            opt.icon = 'fas fa-'..opt.icon
            opt.action = opt.onSelect
        end
        table.insert(options, 1, {
            header = title,
            icon = 'fas fa-circle',
            isMenuHeader = true,
        })
        exports['qb-menu']:openMenu(options)
    end
end