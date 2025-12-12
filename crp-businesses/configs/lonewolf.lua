local lonewolf = {}

lonewolf.JobName = 'lonewolf'

lonewolf.Blip = {
    coords = vector3(-1005.99, -266.74, 39.04),
    sprite = 614,
    color = 1,
    scale = 0.6,
    label = "Lonewolf Records"
}

lonewolf.Duty = false

lonewolf.Stashes = {
    {
        id = 'lonewolf_stash',
        label = 'Lonewolf Stash',
        icon = 'fa-solid fa-boxes-stacked',
        coords = vec3(-1011.05, -284.65, 39.0),
        size = vec3(0.95, 2, 2.9),
        rotation = 325.0,
        slots = 100,
        weight = 3000000,
    },
}

return lonewolf
