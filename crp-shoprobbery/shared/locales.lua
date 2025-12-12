function Text(key, ...)
    local translation = Config.Locales[Config.Lang][key]
    if translation then
        return (translation):format(...)
    else
        return 'Not locale: ' .. key
    end
end

Config.title = "Store robbery"
Config.hackpc = "Hack"
Config.entercode = "Enter code"
Config.steal = "Steal"

Config.Locales = {
    ['EN'] = {
        nolockpick = "You do not have a lockpick!",
        nousb = "You do not have hacking usb!",
        nokey = "You do not have this door key, key can be obtained from the register!",
        failedlockpick = "You failed to pick the lock!",
        failedhack = "You failed to find safe code",
        searchingcode = "Searching for safe code!",
        nothingfound = "You did not find the code!",
        nocode = "You don't know the code for this safe yet, find it!",
        openfirst = "Break into the other register first",
        toopen = "You need find a key to open this door, or this key does not match to this door!",
        touse = "To use PC or to search you need to rob the cash register first!",
        foundkeys = "You found keys to store back room!",
        dooropen = "You unlocked the back room door with found keys!",
        unlocking = "Unlocking Door",
        wrongcode = "You've entered wrong code, look up code from the given paper",
        safecode = "Safe code is: ",
        insertingcode = "Inserting code",
        hackfailed = "Hacking failed!",
        takingmoney = "Stealing cash",
        takingfromsafe = "Stealing items",
        nocops = "Not enough of cops for this action",
        wait = "You have to wait for: ",
        bankrobbery = "Fleeca Bank is being robbed",
        minutes = " minutes",
        cantcarry = "You can not carry more!",
        cashregister = "Cash register",
        safecodenote = "Safe Code: ",
        securitycode = "Safe security code",
        insertcode = "Insert the code",


       --- Discord webhook translations
       robregister = "Robbed store cash register and got: ",
       robsafe = "Robbed store safe and got: ",
       dirtymoneyregister = "Stole dirty money from register in amount: ",
       cleanmoneyregister = "Stole money from register in amount: ",
       dirtymoneysafe = "Stole dirty money from store safe in amount: ",
       cleanmoneysafe = "Stole clean money from store safe in amount: ",
       itemsafe = "Has stolen from store safe: ",
       Citizenid = "Identifier: ",
       Name = "Name: ",

    },
}
