function ProgressBar(coords, duration, baseScale, distance)
    if lib.progressBar({
        duration = duration,
        label = 'Stealing bag...',
        useWhileDead = false,
        canCancel = true,
        disable = { move = true, combat = true, car = true },
        anim = { dict = 'mini@repair', clip = 'fixing_a_ped' }
    }) then
        return true
    else
        return false
    end
end
