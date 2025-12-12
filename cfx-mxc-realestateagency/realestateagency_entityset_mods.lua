local interiors = {

    ["mxc_realestate-paleto-old"] = {
        coords = vec3(-141.3190, 6292.4355, 31.4911),
        sets = {
            ["mxc_realestate_modernstyle"] = false,
            ["mxc_realestate_vintagestyle"] = true,
            ["mxc_realestate_messypaper"] = true,

        }
    },
    ["mxc_realestate-lossantos-modern"] = {
        coords = vec3(75.4036, -253.0999, 48.1971),
        sets = {
            ["mxc_realestate_modernstyle"] = true,
            ["mxc_realestate_vintagestyle"] = false,
            ["mxc_realestate_messypaper"] = false,
        }
    },
}


for name, v in pairs(interiors) do
    RequestIpl(name)
    local interior = GetInteriorAtCoordsWithType(v.coords, "mxc_realestate_col")
    print(interior)
    print(IsValidInterior(interior))
    if IsValidInterior(interior) then
        for name, enable in pairs(v.sets) do
            if enable then
                ActivateInteriorEntitySet(interior, name)
                print("enable", interior, name)
            else
                DeactivateInteriorEntitySet(interior, name)
                print("disable", interior, name)
            end
        end

        RefreshInterior(interior)
    end
end
