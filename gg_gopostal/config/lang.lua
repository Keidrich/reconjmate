lang = {}
--  lang:get("noti_stop_working")
lang.translations = {
    gg = "[WARN] Placeholder Text Form: %s", -- Placeholder Text Ignore

    ds_veh_exist = "Vehicle No Longer Exists",
    ds_veh_dist = "You went to far away from work vehicle, job stopped",
    ws_slow_down = "Slow down on this action.",
    noti_couldnt_afford = "You can not afford this rental",

    target_wh_pp = "Pickup Package",
    target_wh_dp = "Dropoff Package",
    target_wh_exit = "Exit Warehouse",
    target_ds_pp = "Place Package",
    target_ds_gp = "Get Package",
    target_gc_su = "Swap Uniform",

    inv_couldnt_additem = "You could not add the item to your inventory",

    popup_wh_01 = "Find the outlined box to pick up the package.",
    popup_wh_02 = "Head to the conveyor belt to drop off the package.",

    popup_ds_01 = "You've arrived at the location. Please exit the vehicle.",
    popup_ds_02 = "Head to the back of the truck to retrieve the package.",
    popup_ds_03 = "Deliver the package to the door to drop it off.",

    nav_overview = 'Overview',
    nav_progress = 'Progress',
    nav_jobs = 'Jobs',
    nav_leaderboard = 'Leaderboards',
}

lang.ui_translations = {
    -- Utility
    util_close_btn = "Close",
    util_esc_btn = "ESC",
    util_xp = "XP",

    -- Overview
    overview_level_progress = "Progress to Next Level",
    overview_daily_earnings = "Daily Earnings",
    overview_total_packages = "Packages Delivered Today",
    overview_claim_reward_packages_title = "Packages to Reward",
    overview_claim_reward_title = "Claim Reward",
    overview_claim_reward_desc = "Click The Present at Top Left",
    overview_claim_reward_title2 = "Reward Claimed",
    overview_claim_reward_desc2 = "Enjoy your reward!",
    overview_streak_title = "Longest Packaging Streak",

    -- Progress
    progress_current_level = "Current Level Progress",
    progress_level = "Level:",
    progress_money_bonus = "Experience Bonus",
    progress_money_bonus2 = "Bonus Experience",
    progress_exp_bonus = "Money Bonus",
    progress_exp_bonus2 = "Bonus Money",
    progress_new_unlocks = "New Unlocks",

    -- Jobs
    jobs_startwork = "Start Working",
    jobs_rentvehicle = "Rent Work Vehicle",
    jobs_returnvehicle = "Return Work Vehicle",
    jobs_worklocked = "Locked",
    jobs_ph_title = "Package Handler",
    jobs_ph_desc = "Take on the crucial role of a Package Handler! Efficiently pick up packages and load them onto the conveyor belt to ensure smooth delivery operations.",
    jobs_info_title = "Information",
    jobs_req_tag1 = "Required Level:",
    jobs_req_tag2 = "Base Pay:",
    jobs_req_tag2_01 = "/drop-off",
    jobs_req_tag2_02 = "/package",
    jobs_req_tag3 = "Experience:",
    jobs_req_tag3_01 = "XP/package",
    jobs_perf_title = "Performance",
    jobs_perf_tag1 = "Highest Streak:",
    jobs_perf_tag1_01 = "packages",
    jobs_perf_tag2 = "Best Earnings:",
    jobs_perf_tag2_01 = "/session",
    jobs_perf_tag3 = "Leaderboard Pos:",
    jobs_perf_tag3_01 = "Rank",
    jobs_streaks_title = "Streak System",
    jobs_streaks_desc = "Your streak represents consecutive successful package deliveries within a single warehouse session. Maintain your streak to climb the ranks on the leaderboard.",
    jobs_pd_title = "Package Delivery",
    jobs_pd_desc = "Deliver packages to designated locations using a delivery van. The more experienced you become, the more valuable packages you can unlock for higher earnings.",
    jobs_pd_bonus_title = "Daily Delivery Bonus",
    jobs_pd_bonus_desc = "Complete deliveries each day to earn bonus rewards.",
    jobs_pd_tier_title = "Package Tiers",
    jobs_pd_tier_desc = "Higher tier packages will earn you a higher delivery payout. As well, when delivering higher tier packages, you have a chance to earn rare items.",

    -- Leaderboards
    leaderboards_header_pname = "Player Names",
    leaderboards_header_streak = "Highest Streak",
    leaderboards_right_yourplacement = "Your Placement",
}

-- IGNORE CODE BELOW
function lang:get(key, ...)
    local translation = self.translations[key]
    if not translation then
        return "Translation not found for key: " .. key
    end
    return string.format(translation, ...)
end