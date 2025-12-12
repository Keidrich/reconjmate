return {
    debugMode = true,      -- Display Debug Information
    notifications = "ox",   -- [ox, qb, esx] [defaults ox]
    ProgressBar = "ox",     -- [ox, qb, esx] [defaults ox]

    -- OVERIDES (This Will Override The Auto Detection and Can Lead to Issues if Resource Does Not Exist)
    framework = "", -- [Leave Blank For Auto Detection] - OPTIONS https://gg-studio.gitbook.io/gg-studio-docs/gg-studio-scripts/go-postal-job/dependencies
    inventory = "", -- [Leave Blank For Auto Detection] - OPTIONS https://gg-studio.gitbook.io/gg-studio-docs/gg-studio-scripts/go-postal-job/dependencies
    target = "",    -- [Leave Blank For Auto Detection] - OPTIONS https://gg-studio.gitbook.io/gg-studio-docs/gg-studio-scripts/go-postal-job/dependencies

    -- FUEL & KEYS HANDLED INSIDE (gg_boosting/core/lib/miniBridge/client.lua)
}