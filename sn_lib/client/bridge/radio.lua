function getRadio()
    if Config.radio == 'Your Radio Script' then
        -- ADD CODE HERE
    else
        return LocalPlayer.state['radioChannel']
    end
end

function leaveRadio()
    if Config.radio == 'zerio-radio' then
        exports['zerio-radio']:ChangeChannel(0)
    elseif Config.radio == 'mm_radio' then
        exports.mm_radio:LeaveRadio()
    elseif Config.radio == 'Your Radio Script' then
        -- ADD CODE HERE
    else
        exports['pma-voice']:setVoiceProperty('radioEnabled', false)
        exports['pma-voice']:setRadioChannel(0)
    end
end

function setRadioChannel(channel)
    if Config.radio == 'zerio-radio' then
        exports['zerio-radio']:ChangeChannel(channel)
    elseif Config.radio == 'mm_radio' then
        exports.mm_radio:JoinRadio(channel)
    elseif Config.radio == 'Your Radio Script' then
        -- ADD CODE HERE
    else
        exports['pma-voice']:setVoiceProperty('radioEnabled', true)
        exports['pma-voice']:setRadioChannel(channel)
    end
end