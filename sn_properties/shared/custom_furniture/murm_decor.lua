local cstmFurniture = {
    ['bathroom'] = {
        { model = 'gcom_dec_pack_bathcab',  price = 50 },
    },
    ['shelves'] = {
        { model = 'gcom_dec_pack_wall',  price = 100 },
    },    
    ['wardrobes'] = {
        { model = 'gcom_dec_pack_wardrobe_1',  price = 200 },
        { model = 'gcom_dec_pack_wardrobe_2',  price = 350 },
        { model = 'murm_dec_pack_dresser', price = 150},
    },
    ['kitchen'] = {
        { model = 'gcom_dec_pack_cabinet',  price = 200 },
    },
    ['tables'] = {
        { model = 'murm_dec_pack_table',  price = 100 },
        { model = 'gcom_dec_pack_table_1',  price = 100 },
        { model = 'gcom_dec_pack_table_2',  price = 150 },
    },
    ['sofas'] = {
        { model = 'murm_dec_pack_sofa', price = 350},
    },
    ['chairs'] = {
        { model = 'murm_dec_pack_chair_1', price = 20},
        { model = 'murm_dec_pack_chair_2', price = 30},
    }
}

--[[
    ["categoryName"] = {

        {
            model = 'hp3d_decorpillows_fall_a', -- The model name
            price = 100, -- Price
            max = 1, -- (optional) sets a max the property can have
            heading = 180, -- (optional) sets the heading the prop spawns at
            options = { -- (optional)
                { model = 'hp3d_decorpillows_fall_b', price = 100}, --other object tables
                { model = 'hp3d_decorpillows_fall_c', price = 100}, --other object tables
                { model = 'hp3d_decorpillows_fall_d', price = 100}, --other object tables
                { model = 'hp3d_decorpillows_fall_e', price = 100}, --other object tables
                { model = 'hp3d_decorpillows_fall_f', price = 100}, --other object tables
                { model = 'hp3d_decorpillows_fall_g', price = 100}, --other object tables
                { model = 'hp3d_decorpillows_fall_h', price = 100}, --other object tables
                { model = 'hp3d_decorpillows_fall_i', price = 100}, --other object tables
                { model = 'hp3d_decorpillows_fall_j', price = 100}, --other object tables
            },
            inventory = true or {label: string, slots: slots: number, maxweight: number} (option), -- makes the furniture inventory storage (you dont need to add this if its in the storages category)
            wardrobe = true, (optional) -- makes the furniture have option to change clothes (you dont need to add this if its in the wardrobe category)
        },

    }
]]

SNLib.mergeTable(customFurniture, cstmFurniture)