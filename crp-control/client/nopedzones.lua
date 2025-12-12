local zones = {
    {
        coords = vector3(-1390.69, -617.91, 30.71),
        radius = 30.0,
    }
}

for k, v in pairs(zones) do
    AddScenarioBlockingArea(v.coords - v.radius, v.coords + v.radius, false, false, true, true)
    AddPopMultiplierArea(v.coords - v.radius, v.coords + v.radius, 0.0, 0.0, false)
    SetPedNonCreationArea(v.coords - v.radius, v.coords + v.radius)
end