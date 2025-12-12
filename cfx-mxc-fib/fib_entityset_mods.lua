local interiors = {
    ["mxc_fib_elrancho"] = {
        coords = vec3(1063.4304, -2399.6050, 30.3964),
        sets = {
            ["mxc_fib_cables"] = false,
            ["mxc_fib_papers"] = false,
        }
    },
}


for name, v in pairs(interiors) do
    RequestIpl(name)
    local interior = GetInteriorAtCoordsWithType(v.coords, "mxc_fib_col")

    if IsValidInterior(interior) then
        for name, enable in pairs(v.sets) do
            if enable then
                ActivateInteriorEntitySet(interior, name)
            else
                DeactivateInteriorEntitySet(interior, name)
            end
        end

        RefreshInterior(interior)
    end
end
