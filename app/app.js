/* Fortnite Missions app v2.1.0 — same lists, ranking and filters as the bot.
 * data/data.json is built daily by app/tools/build_data.py with the bot's code. */
(function () {
  "use strict";

  var VERSION = "2.1.0";
  // Inside the Android app the WebView adds "FNMissionsApp/<version> build/<n>".
  var APK = /FNMissionsApp\/([\d.]+)(?: build\/(\d+))?/.exec(navigator.userAgent || "");
  var VERSION_LABEL = "v" + VERSION + (APK && APK[2] && APK[2] !== "0" ? " build " + APK[2] : "");

  // UI icons: Iconoir (MIT, iconoir.com), regular, 1.5 stroke. The strings keep
  // their emoji (the bot shares them); iconize() swaps the known ones for these
  // line icons when a page is drawn. Text mode and the terms keep emoji.
  var ICONS = {"💎": "<path d=\"M16 13C13.2386 13 11 11.8807 11 10.5C11 9.11929 13.2386 8 16 8C18.7614 8 21 9.11929 21 10.5C21 11.8807 18.7614 13 16 13Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M11 14.5C11 15.8807 13.2386 17 16 17C18.7614 17 21 15.8807 21 14.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M3 9.5C3 10.8807 5.23858 12 8 12C9.12583 12 10.1647 11.814 11.0005 11.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M3 13C3 14.3807 5.23858 15.5 8 15.5C9.12561 15.5 10.1643 15.314 11 15.0002\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M3 5.5V16.5C3 17.8807 5.23858 19 8 19C9.12563 19 10.1643 18.8139 11 18.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M13 8.5V5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M11 10.5V18.5C11 19.8807 13.2386 21 16 21C18.7614 21 21 19.8807 21 18.5V10.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M8 8C5.23858 8 3 6.88071 3 5.5C3 4.11929 5.23858 3 8 3C10.7614 3 13 4.11929 13 5.5C13 6.88071 10.7614 8 8 8Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "⚡": "<path d=\"M13 10V3L5 14H11V21L19 10H13Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🌴": "<path d=\"M10.5857 10.5857L16.9496 7.0502L13.4141 13.4142L7.05012 16.9497L10.5857 10.5857Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🔥": "<path d=\"M8 18C8 20.4148 9.79086 21 12 21C15.7587 21 17 18.5 14.5 13.5C11 18 10.5 11 11 9C9.5 12 8 14.8177 8 18Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 21C17.0495 21 20 18.0956 20 13.125C20 8.15444 12 3 12 3C12 3 4 8.15444 4 13.125C4 18.0956 6.95054 21 12 21Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🔎": "<path d=\"M17 17L21 21\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M3 11C3 15.4183 6.58172 19 11 19C13.213 19 15.2161 18.1015 16.6644 16.6493C18.1077 15.2022 19 13.2053 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🛠": "<path d=\"M20 12V21.4C20 21.7314 19.7314 22 19.4 22H4.6C4.26863 22 4 21.7314 4 21.4V12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M21.4 7H2.6C2.26863 7 2 7.26863 2 7.6V11.4C2 11.7314 2.26863 12 2.6 12H21.4C21.7314 12 22 11.7314 22 11.4V7.6C22 7.26863 21.7314 7 21.4 7Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 22V7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 7H7.5C6.83696 7 6.20107 6.73661 5.73223 6.26777C5.26339 5.79893 5 5.16304 5 4.5C5 3.83696 5.26339 3.20107 5.73223 2.73223C6.20107 2.26339 6.83696 2 7.5 2C11 2 12 7 12 7Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 7H16.5C17.163 7 17.7989 6.73661 18.2678 6.26777C18.7366 5.79893 19 5.16304 19 4.5C19 3.83696 18.7366 3.20107 18.2678 2.73223C17.7989 2.26339 17.163 2 16.5 2C13 2 12 7 12 7Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "⏱": "<path d=\"M9 2L15 2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 10L12 14\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 22C16.4183 22 20 18.4183 20 14C20 9.58172 16.4183 6 12 6C7.58172 6 4 9.58172 4 14C4 18.4183 7.58172 22 12 22Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "⚙": "<path d=\"M3 6H21\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M7 12L17 12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M11 18L13 18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🖼": "<path d=\"M21 3.6V20.4C21 20.7314 20.7314 21 20.4 21H3.6C3.26863 21 3 20.7314 3 20.4V3.6C3 3.26863 3.26863 3 3.6 3H20.4C20.7314 3 21 3.26863 21 3.6Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M3 16L10 13L21 18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M16 10C14.8954 10 14 9.10457 14 8C14 6.89543 14.8954 6 16 6C17.1046 6 18 6.89543 18 8C18 9.10457 17.1046 10 16 10Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "📝": "<path d=\"M12 8L12 16M12 8H8M12 8H16\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M21 13.5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V13.5M21 10.5V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V10.5\" stroke-linejoin=\"round\"/> <path d=\"M19.5 13.5V10.5H22.5V13.5H19.5Z\" stroke-linejoin=\"round\"/> <path d=\"M1.5 13.5V10.5H4.5V13.5H1.5Z\" stroke-linejoin=\"round\"/>",
    "❌": "<path d=\"M9.17218 14.8284L12.0006 12M14.829 9.17157L12.0006 12M12.0006 12L9.17218 9.17157M12.0006 12L14.829 14.8284\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "⏳": "<path d=\"M12 12C15.866 12 19 8.86599 19 5H5C5 8.86599 8.13401 12 12 12ZM12 12C15.866 12 19 15.134 19 19H5C5 15.134 8.13401 12 12 12Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M5 2L12 2L19 2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M5 22H12L19 22\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🏆": "<path d=\"M6.74534 4H17.3132C17.3132 4 16.4326 17.2571 12.0293 17.2571C9.87826 17.2571 8.56786 14.0935 7.79011 10.8571C6.97574 7.46844 6.74534 4 6.74534 4Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M17.3132 4C17.3132 4 18.2344 3.01733 19 2.99999C20.5 2.96603 20.7773 4 20.7773 4C21.0709 4.60953 21.3057 6.19429 19.8967 7.65715C18.4876 9.12 16.9103 10.4 16.2684 10.8571\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M6.74527 4.00001C6.74527 4.00001 5.78547 3.00614 4.99995 3.00001C3.49995 2.9883 3.22264 4.00001 3.22264 4.00001C2.92908 4.60953 2.69424 6.19429 4.1033 7.65715C5.51235 9.12001 7.14823 10.4 7.79004 10.8572\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M8.50662 20C8.50662 18.1714 12.0292 17.2571 12.0292 17.2571C12.0292 17.2571 15.5519 18.1714 15.5519 20H8.50662Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "📊": "<path d=\"M17 19C15.8954 19 15 18.1046 15 17C15 15.8954 15.8954 15 17 15C18.1046 15 19 15.8954 19 17C19 18.1046 18.1046 19 17 19Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M7 9C5.89543 9 5 8.10457 5 7C5 5.89543 5.89543 5 7 5C8.10457 5 9 5.89543 9 7C9 8.10457 8.10457 9 7 9Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M19 5L5 19\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🗓": "<path d=\"M15 4V2M15 4V6M15 4H10.5M3 10V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V10H3Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M3 10V6C3 4.89543 3.89543 4 5 4H7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M7 2V6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M21 10V6C21 4.89543 20.1046 4 19 4H18.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🚀": "<path d=\"M18 7V17\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M6.97179 5.2672C6.57832 4.95657 6 5.23682 6 5.73813V18.2619C6 18.7632 6.57832 19.0434 6.97179 18.7328L14.9035 12.4709C15.2078 12.2307 15.2078 11.7693 14.9035 11.5291L6.97179 5.2672Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "⚠": "<path d=\"M20.0429 21H3.95705C2.41902 21 1.45658 19.3364 2.22324 18.0031L10.2662 4.01533C11.0352 2.67792 12.9648 2.67791 13.7338 4.01532L21.7768 18.0031C22.5434 19.3364 21.581 21 20.0429 21Z\" stroke-linecap=\"round\"/> <path d=\"M12 9V13\" stroke-linecap=\"round\"/> <path d=\"M12 17.01L12.01 16.9989\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "♻": "<path d=\"M21.1679 8C19.6247 4.46819 16.1006 2 11.9999 2C6.81459 2 2.55104 5.94668 2.04932 11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M17 8H21.4C21.7314 8 22 7.73137 22 7.4V3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M2.88146 16C4.42458 19.5318 7.94874 22 12.0494 22C17.2347 22 21.4983 18.0533 22 13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M7.04932 16H2.64932C2.31795 16 2.04932 16.2686 2.04932 16.6V21\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "✅": "<path d=\"M7 12.5L10 15.5L17 8.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "📴": "<path d=\"M12 19.51L12.01 19.4989\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M3 3L21 21\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M2 8C3.18476 7.11143 4.4475 6.39832 5.75742 5.86066M22 8C18.4276 5.32068 14.1461 4.23664 10 4.74787\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M5 12C6.3333 11 7.8888 10.3333 9.51838 10M19 12C17.7314 11.0486 16.2617 10.3989 14.7183 10.0509\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M8.5 15.5C10.7504 14.1 13.2498 14.0996 15.5001 15.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🌐": "<path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M2.5 12.5L8 14.5L7 18L8 21\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M17 20.5L16.5 18L14 17V13.5L17 12.5L21.5 13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M19 5.5L18.5 7L15 7.5V10.5L17.5 9.5H19.5L21.5 10.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/> <path d=\"M2.5 10.5L5 8.5L7.5 8L9.5 5L8.5 3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "🏠": "<path d=\"M9 21H7C4.79086 21 3 19.2091 3 17V10.7076C3 9.30887 3.73061 8.01175 4.92679 7.28679L9.92679 4.25649C11.2011 3.48421 12.7989 3.48421 14.0732 4.25649L19.0732 7.28679C20.2694 8.01175 21 9.30887 21 10.7076V17C21 19.2091 19.2091 21 17 21H15M9 21V17C9 15.3431 10.3431 14 12 14V14C13.6569 14 15 15.3431 15 17V21M9 21H15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"};
  var ICON_RE = new RegExp("(" + Object.keys(ICONS).join("|") + ")\uFE0F?", "g");
  function svgIcon(inner) {
    return '<svg class="uic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
  }
  function iconize(html) {
    var cut = html.indexOf('<div class="txt"'), head = cut < 0 ? html : html.slice(0, cut);
    head = head.replace(ICON_RE, function (all, e) { return svgIcon(ICONS[e]); });
    return cut < 0 ? head : head + html.slice(cut);
  }
  var LANG_ICON = svgIcon('<path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12Z" stroke-linecap="round" stroke-linejoin="round"/> <path d="M13 2.04932C13 2.04932 16 5.99994 16 11.9999C16 17.9999 13 21.9506 13 21.9506" stroke-linecap="round" stroke-linejoin="round"/> <path d="M11 21.9506C11 21.9506 8 17.9999 8 11.9999C8 5.99994 11 2.04932 11 2.04932" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2.62964 15.5H21.3704" stroke-linecap="round" stroke-linejoin="round"/> <path d="M2.62964 8.5H21.3704" stroke-linecap="round" stroke-linejoin="round"/>');
  var DATA_URL = "data/data.json";

  // ---- strings: the bot's own wording (HTML stripped) -------------------
  var S = {
    en: {
      brand: "Fortnite Missions", brand_sub: "Save the World", langBtn: "فارسی", back: "Back",
      nav_home: "Home", nav_vbucks: "V-Bucks", nav_160: "Power 160", nav_top: "Top", nav_finder: "Finder",
      hero_title: "Daily Missions", hero_sub: "{} missions from Stonewood to Ventures — refreshed at every reset.",
      stat_all: "All missions", stat_160: "Power 160", stat_top: "Top picks",
      sec_today: "Today", sec_missions: "Missions", vb_today: "V-Bucks today", vb_none: "No V-Bucks missions today.",
      weekly_short: "Weekly reward",
      d_days: "Days", d_hours: "Hours", d_min: "Min", d_sec: "Sec",
      btn_vbucks: "💎 V-Bucks Missions", btn_160: "⚡ Power 160 Missions", btn_v140: "🌴 Ventures 140 Missions",
      btn_top: "🔥 Top Missions", btn_finder: "🔎 Reward Finder", btn_weekly: "🛠 Weekly Reward",
      btn_timer: "⏱ Season Timers", btn_filters: "⚙️ My Filters",
      mode_cards: "🖼 Image mode", mode_text: "📝 Text mode",
      vbucks_title: "💎 Today's V-Bucks Missions", p160_title: "⚡ Today's Power 160 Missions",
      v140_title: "🌴 Ventures — Power 140 Missions", top_title: "🔥 Top Missions",
      finder_title: "🔎 Reward Finder — all zones", top_zone: "🔥 Top — {}",
      vbucks_none: "❌ No V-Bucks missions available today.",
      p160_none: "❌ No Power 160 missions available today.",
      v140_none: "❌ No Ventures 140 missions today (dungeons excluded).",
      top_none: "❌ No notable missions today.",
      finder_none: "❌ No mission in any zone has the rewards you picked today.",
      finder_need: "🔎 Pick at least one reward in ⚙️ My Filters first — the finder then searches every mission in every zone (Stonewood → Twine Peaks and Ventures).",
      open_filters: "⚙️ Open My Filters",
      none: "None",
      weekly_title: "🛠 This Week's Reward", weekly_none: "❌ Could not determine this week's reward.",
      weekly_stale: "⏳ FortniteDB has not published this week's reward yet — showing last week's. Try again a bit later.",
      weekly_week: "Week of {}", weekly_sub: "Complete 10 mission alerts in a 160+ zone",
      timer_bp: "🏆 Battle Pass", timer_venture: "⚡ Ventures", current_season: "Current Season",
      progress: "📊 Progress", remaining: "⏳ Remaining", days: "days", ends: "🗓 Ends", next: "🚀 Next",
      season_ended: "⚠️ The {} has ended — waiting for the next one.", tba: "TBA",
      filters_title: "⚙️ My Filters",
      filters_intro: "These filters are used only by 🔎 Reward Finder.\nV-Bucks, Power 160, Ventures and the daily alerts always show everything.",
      filters_zones: "— Zones —", filters_rewards: "— Rewards —", filters_reset: "♻️ Reset", filters_done: "✅ Done",
      missions: "missions", updated: "Updated {} UTC", reset_in: "Next reset in",
      stale: "⏳ Today's missions are still being published — showing the data from {}. It refreshes by itself.",
      offline: "📴 Offline — showing the last saved data.",
      load_fail: "❌ Could not load mission data. Check your connection.", retry: "Retry",
      terms_title: "⚖️ Terms of use",
      terms: [
        "This app is free and open source, for PERSONAL use only. It is NOT for sale and must not be sold or used commercially.",
        "Fortnite, its names, icons and artwork are the property of Epic Games, Inc. This project is not affiliated with or endorsed by Epic Games.",
        "Mission data comes from third-party community sites and may be late or wrong.",
        "You use this app entirely at your own risk and responsibility."
      ],
      terms_ok: "I accept", terms_no: "Decline",
      declined: "You declined the terms, so the app stays closed. Reload the page to see them again.",
      foot: "Personal use only · not for sale · Fortnite names, icons and art © Epic Games, Inc. · Use at your own risk."
    },
    fa: {
      brand: "ماموریت‌های فورتنایت", brand_sub: "نجات جهان", langBtn: "English", back: "بازگشت",
      nav_home: "خانه", nav_vbucks: "ویباکس", nav_160: "پاور ۱۶۰", nav_top: "برتر", nav_finder: "جستجو",
      hero_title: "ماموریت‌های روزانه", hero_sub: "{} ماموریت از استون‌وود تا ونچر — با هر ریست به‌روز می‌شود.",
      stat_all: "همه ماموریت‌ها", stat_160: "پاور ۱۶۰", stat_top: "برترها",
      sec_today: "امروز", sec_missions: "ماموریت‌ها", vb_today: "ویباکس امروز", vb_none: "امروز ماموریت ویباکس نیست.",
      weekly_short: "جایزه هفتگی",
      d_days: "روز", d_hours: "ساعت", d_min: "دقیقه", d_sec: "ثانیه",
      btn_vbucks: "💎 ماموریت‌های ویباکس", btn_160: "⚡ ماموریت‌های پاور ۱۶۰", btn_v140: "🌴 ماموریت‌های ونچر ۱۴۰",
      btn_top: "🔥 ماموریت‌های برتر", btn_finder: "🔎 جستجوی جایزه", btn_weekly: "🛠 جایزه هفتگی",
      btn_timer: "⏱ تایمر سیزن‌ها", btn_filters: "⚙️ فیلترهای من",
      mode_cards: "🖼 حالت عکس", mode_text: "📝 حالت متن",
      vbucks_title: "💎 ماموریت‌های ویباکس امروز", p160_title: "⚡ ماموریت‌های پاور ۱۶۰ امروز",
      v140_title: "🌴 ماموریت‌های ونچر — پاور ۱۴۰", top_title: "🔥 ماموریت‌های برتر امروز",
      finder_title: "🔎 جستجوی جایزه — همه زون‌ها", top_zone: "🔥 Top — {}",
      vbucks_none: "❌ امروز ماموریت ویباکس موجود نیست.",
      p160_none: "❌ امروز ماموریت پاور ۱۶۰ موجود نیست.",
      v140_none: "❌ امروز ماموریت ونچر ۱۴۰ موجود نیست (دانجن‌ها حذف شدند).",
      top_none: "❌ امروز ماموریت برجسته‌ای نیست.",
      finder_none: "❌ امروز در هیچ زونی ماموریتی با جوایز انتخابی تو نیست.",
      finder_need: "🔎 اول در ⚙️ فیلترهای من حداقل یک جایزه انتخاب کن؛ بعد این بخش همه ماموریت‌های همه زون‌ها (استون‌وود تا توئین پیکس و ونچر) را می‌گردد.",
      open_filters: "⚙️ باز کردن فیلترهای من",
      none: "ندارد",
      weekly_title: "🛠 جایزه این هفته", weekly_none: "❌ جایزه این هفته مشخص نشد.",
      weekly_stale: "⏳ سایت FortniteDB هنوز جایزه این هفته را منتشر نکرده؛ جایزه هفته قبل نمایش داده شده. کمی بعد دوباره امتحان کن.",
      weekly_week: "هفته {}", weekly_sub: "۱۰ ماموریت آلرت در زون ۱۶۰+ را کامل کنید",
      timer_bp: "🏆 بتل‌پس", timer_venture: "⚡ ونچر", current_season: "سیزن جاری",
      progress: "📊 پیشرفت", remaining: "⏳ باقی‌مانده", days: "روز", ends: "🗓 پایان", next: "🚀 بعدی",
      season_ended: "⚠️ زمان {} تمام شده — منتظر شروع بعدی هستیم.", tba: "اعلام نشده",
      filters_title: "⚙️ فیلترهای من",
      filters_intro: "این فیلترها فقط برای 🔎 جستجوی جایزه استفاده می‌شوند.\nویباکس، پاور ۱۶۰، ونچر و اعلان‌های روزانه همیشه همه چیز را نشان می‌دهند.",
      filters_zones: "— زون‌ها —", filters_rewards: "— جوایز —", filters_reset: "♻️ بازنشانی", filters_done: "✅ تمام",
      missions: "ماموریت", updated: "به‌روزرسانی {} UTC", reset_in: "ریست بعدی تا",
      stale: "⏳ ماموریت‌های امروز هنوز در حال انتشارند — داده {} نمایش داده شده. خودش به‌روز می‌شود.",
      offline: "📴 آفلاین — آخرین داده ذخیره‌شده نمایش داده شده.",
      load_fail: "❌ داده ماموریت‌ها دریافت نشد. اتصال اینترنت را بررسی کن.", retry: "تلاش دوباره",
      terms_title: "⚖️ شرایط استفاده",
      terms: [
        "این اپ رایگان و متن‌باز است و فقط برای استفاده شخصی ساخته شده. برای فروش نیست و نباید فروخته یا تجاری استفاده شود.",
        "نام، آیکن‌ها و تصاویر فورتنایت تحت انحصار و مالکیت Epic Games هستند و این پروژه هیچ ارتباطی با Epic Games ندارد و مورد تأیید آن نیست.",
        "داده ماموریت‌ها از سایت‌های جامعه کاربری گرفته می‌شود و ممکن است دیر یا اشتباه باشد.",
        "مسئولیت استفاده از این اپ کاملاً با خودتان است."
      ],
      terms_ok: "می‌پذیرم", terms_no: "نمی‌پذیرم",
      declined: "شرایط را نپذیرفتید، پس اپ بسته می‌ماند. برای دیدن دوباره شرایط، صفحه را دوباره بارگذاری کنید.",
      foot: "فقط برای استفاده شخصی · برای فروش نیست · نام، آیکن‌ها و تصاویر فورتنایت متعلق به Epic Games · مسئولیت استفاده با خودتان."
    }
  };

  // ---- storage (never fatal) -----------------------------------------------
  function load(key, fallback) {
    try { var v = localStorage.getItem("fn." + key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem("fn." + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }

  var state = {
    lang: load("lang", /^fa\b/i.test(navigator.language || "") ? "fa" : "en"),
    mode: load("mode", "cards"),
    filters: load("filters", { zones: [], rewards: [] }),
    data: null, offline: false, error: false
  };
  if (!state.filters || !Array.isArray(state.filters.zones)) state.filters = { zones: [], rewards: [] };

  function t(key) { var v = S[state.lang][key]; return v === undefined ? S.en[key] : v; }
  function fmt(s, v) { return String(s).replace("{}", v); }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function num(n) { return Number(n).toLocaleString("en-US"); }
  // Dates/times stay left-to-right inside Persian text.
  function fmtLtr(s, v) { return esc(s).replace("{}", '<bdi dir="ltr">' + esc(v) + "</bdi>"); }
  function stamp() { return new Date(state.data.generated).toISOString().slice(0, 16).replace("T", " "); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var $ = function (id) { return document.getElementById(id); };
  var view = $("view");

  // ---- bot logic ports ----------------------------------------------------
  // mission_matches_rewards(): types OR-ed; a selected rarity must hold for
  // the SAME alert reward. Tags were computed with the bot's REWARD_FILTERS.
  function matchesRewards(m, selected) {
    var rar = state.data.rarityFilters;
    var names = selected.filter(function (n) { return state.data.filterRewards.indexOf(n) >= 0; });
    if (!names.length) return true;
    var rarities = names.filter(function (n) { return rar.indexOf(n) >= 0; });
    var types = names.filter(function (n) { return rar.indexOf(n) < 0; });
    var pool = rarities.length ? m.a : m.a.concat(m.k);
    return pool.some(function (r) {
      if (types.length && !types.some(function (n) { return r.t.indexOf(n) >= 0; })) return false;
      if (rarities.length && !rarities.some(function (n) { return r.t.indexOf(n) >= 0; })) return false;
      return true;
    });
  }
  function applyFilters(list) {
    var zones = state.filters.zones, rewards = state.filters.rewards;
    return list.filter(function (m) {
      return (!zones.length || zones.indexOf(m.zk) >= 0) && matchesRewards(m, rewards);
    });
  }
  // venture_window()
  function ventureWindow(now) {
    var cycles = state.data.season.ventures;
    for (var yo = -1; yo <= 0; yo++) {
      for (var i = 0; i < cycles.length; i++) {
        var c = cycles[i], y = now.getUTCFullYear() + yo;
        var start = Date.UTC(y, c.start[0] - 1, c.start[1]);
        var wraps = c.end[0] < c.start[0] || (c.end[0] === c.start[0] && c.end[1] <= c.start[1]);
        var end = Date.UTC(y + (wraps ? 1 : 0), c.end[0] - 1, c.end[1]);
        if (start <= now.getTime() && now.getTime() < end) {
          return { name: c.name, start: start, end: end, next: cycles[(i + 1) % cycles.length].name };
        }
      }
    }
    return null;
  }

  function vbucksToday() {
    var list = missionsOf("vbucks"), total = 0;
    list.forEach(function (m) { m.a.forEach(function (r) { if (r.vb) total += r.q; }); });
    return { missions: list.length, total: total };
  }
  function missionsOf(listName) {
    return (state.data.lists[listName] || []).map(function (i) { return state.data.missions[i]; });
  }

  // ---- rendering ----------------------------------------------------------
  function title(text, count) {
    return '<h1 class="title"><span>' + esc(text) + "</span>" +
      (count !== undefined ? '<span class="count">' + num(count) + " " + esc(t("missions")) + "</span>" : "") + "</h1>";
  }
  function zoneChip(zoneName, label) {
    var z = state.data.zones[zoneName] || {};
    return '<div class="zone' + (z.i ? "" : " plain") + '">' +
      (z.i ? '<img src="' + esc(z.i) + '" alt="" width="26" height="26">' : "") +
      "<span>" + esc(label || zoneName) + "</span></div>";
  }
  function card(m) {
    var alerts = m.a.slice().sort(function (x, y) { return (y.vb ? 1 : 0) - (x.vb ? 1 : 0); });
    var vb = alerts.some(function (r) { return r.vb; });
    var chips = alerts.length ? alerts.map(function (r) {
      return '<span class="chip"><img src="' + esc(r.i) + '" alt="" width="34" height="34" loading="lazy">' +
        (r.q > 1 ? '<span class="q">' + num(r.q) + "</span>" : "") +
        '<span class="l"' + (r.c ? ' style="color:' + esc(r.c) + '"' : "") + ">" + esc(r.l) + "</span></span>";
    }).join("") : '<span class="dash">-</span>';
    var seen = {}, basics = m.k.filter(function (r) {
      if (!r.l || seen[r.l]) return false; seen[r.l] = 1; return true;
    }).map(function (r) {
      return '<span class="basic"><img src="' + esc(r.i) + '" alt="" width="20" height="20" loading="lazy">' +
        esc((r.q > 1 ? num(r.q) + " " : "") + r.l) + "</span>";
    }).join("");
    return '<article class="card' + (vb ? " vb" : "") + '">' +
      '<img class="scene" src="' + esc(m.s) + '" alt="" width="64" height="64" loading="lazy">' +
      '<div class="body"><div class="head">' +
      (m.p ? '<span class="pw">' + m.p + "</span>" : "") +
      '<span class="name">' + esc(m.n) + "</span>" +
      (m.b ? '<span class="biome">– ' + esc(m.b) + "</span>" : "") + "</div>" +
      '<div class="chips">' + chips + "</div>" +
      (basics ? '<div class="basics">' + basics + "</div>" : "") + "</div></article>";
  }
  function cards(list, groupKey) {
    var html = "", last = null;
    list.forEach(function (m) {
      var key = groupKey === "zk" ? m.zk : m.z;
      if (key !== last) {
        html += groupKey === "zk" ? zoneChip(m.z, fmt(t("top_zone"), m.zk)) : zoneChip(m.z);
        last = key;
      }
      html += card(m);
    });
    return html;
  }
  // format_missions() / _reward_lines(), bot text mode
  function textBlock(list) {
    var parts = list.map(function (m) {
      var place = esc(m.z) + (m.b ? " · " + esc(m.b) : "");
      var lines = [m.e + " <b>" + m.p + "</b>  <code>" + esc(m.n) + "</code>", "🌍 <i>" + place + "</i>"];
      m.a.forEach(function (r) { lines.push("   " + r.e + " " + esc(r.raw) + " <code>x" + num(r.q) + "</code>"); });
      if (m.k.length) {
        lines.push("   📦 <i>" + m.k.slice(0, 6).map(function (r) {
          return esc(r.raw) + (r.q > 1 ? " x" + num(r.q) : "");
        }).join(" · ") + "</i>");
      }
      if (!m.a.length && !m.k.length) lines.push("   — " + esc(t("none")));
      return lines.join("\n");
    });
    return '<div class="txt" dir="ltr">' + parts.join('\n<span class="sep">┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄</span>\n') + "</div>";
  }
  function listPage(titleKey, noneKey, list, groupKey) {
    var html = title(t(titleKey), list.length);
    if (!list.length) return html + '<p class="note">' + esc(t(noneKey)) + "</p>";
    return html + (state.mode === "text" ? textBlock(list) : '<div class="list">' + cards(list, groupKey) + "</div>");
  }

  function statusNotes() {
    var d = state.data, out = "";
    if (state.offline) out += '<p class="note warn">' + esc(t("offline")) + "</p>";
    if (d && d.day !== new Date().toISOString().slice(0, 10)) out += '<p class="note warn">' + fmtLtr(t("stale"), d.day) + "</p>";
    return out;
  }

  var pages = {
    "": function () {
      var vb = vbucksToday(), d = state.data, w = d.weekly, all = (d.lists.all || []).length;
      function tile(route, key, cls, count) {
        var label = t(key), ic = label.split(" ")[0];
        return '<a class="tile ' + cls + '" href="#/' + route + '"><span class="ic">' + ic + "</span>" +
          (count !== undefined ? '<span class="n">' + num(count) + "</span>" : "") +
          '<span class="lb">' + esc(label.slice(ic.length + 1)) + "</span></a>";
      }
      function stat(route, n, key) {
        return (route ? '<a class="stat" href="#/' + route + '">' : '<div class="stat">') + "<b>" + num(n) + "</b><span>" +
          esc(t(key)) + "</span>" + (route ? "</a>" : "</div>");
      }
      // V-Bucks and the weekly reward change by themselves (daily / weekly):
      // shown in full here, side by side, nothing to open.
      var vbRows = missionsOf("vbucks").map(function (m) {
        var q = m.a.reduce(function (sum, r) { return sum + (r.vb ? r.q : 0); }, 0);
        return '<li><img src="' + esc(m.s) + '" alt="" width="40" height="40" loading="lazy"><span class="t"><b>' + esc(m.n) +
          "</b><small>" + esc(m.z) + ' · <span class="pw">' + m.p + "</span></small></span>" +
          '<span class="q">' + num(q) + "</span></li>";
      }).join("");
      var today = '<div class="today">' +
        '<section class="panel vbp"><div class="ph"><span>💎 ' + esc(t("vb_today")) + "</span><b>" + num(vb.total) + "</b></div>" +
        (vbRows ? '<ul class="vbl">' + vbRows + "</ul>" : '<p class="none">' + esc(t("vb_none")) + "</p>") + "</section>" +
        '<section class="panel wkp"><div class="ph"><span>🛠 ' + esc(t("weekly_short")) + "</span></div>" +
        (w ? '<img src="' + esc(w.icon) + '" alt="" width="120" height="120"><b dir="ltr">' + esc(w.label) + "</b>" +
          "<small>" + esc(t("weekly_sub")) + "</small>" +
          (w.week ? '<span class="chip-week">' + fmtLtr(t("weekly_week"), w.week) + "</span>" : "") +
          (w.current ? "" : '<small class="warn">' + esc(t("weekly_stale")) + "</small>")
          : '<p class="none">' + esc(t("weekly_none")) + "</p>") + "</section></div>";
      return statusNotes() + '<div class="home">' +
        '<div class="lead"><a class="hero" href="#/top"><span class="art"></span>' +
        '<span class="tag">⏱ ' + esc(t("reset_in")) + ' <b id="reset-clock">--:--:--</b></span>' +
        "<h1>" + esc(t("hero_title")) + "</h1><p>" + esc(t("hero_sub")).replace("{}", "<b>" + num(all) + "</b>") + "</p>" +
        '<span class="cta">' + esc(t("btn_top")) + "</span></a>" +
        '<div class="stats">' + stat("", all, "stat_all") +
        stat("p160", (d.lists.p160 || []).length, "stat_160") + stat("top", (d.lists.top || []).length, "stat_top") + "</div></div>" +
        '<div class="side"><div class="sec"><h2>' + esc(t("sec_today")) + "</h2><span>" + fmtLtr(t("updated"), stamp()) + "</span></div>" +
        today + "</div>" +
        '<div class="tms"><div class="sec"><h2>' + esc(t("btn_timer").replace(/^\S+\s/, "")) + "</h2></div>" +
        '<div class="timers"><section class="timer" id="t-bp"></section><section class="timer" id="t-vn"></section></div></div>' +
        '<div class="wide"><div class="sec"><h2>' + esc(t("sec_missions")) + "</h2></div>" +
        '<nav class="grid">' +
        tile("vbucks", "btn_vbucks", "t-vbucks", (d.lists.vbucks || []).length) +
        tile("p160", "btn_160", "t-p160", (d.lists.p160 || []).length) +
        tile("v140", "btn_v140", "t-v140", (d.lists.v140 || []).length) +
        tile("top", "btn_top", "t-top", (d.lists.top || []).length) +
        tile("finder", "btn_finder", "t-finder") + tile("filters", "btn_filters", "t-filters") + "</nav>" +
        '<div class="toggle" role="group">' +
        '<button type="button" data-mode="cards" aria-pressed="' + (state.mode === "cards") + '">' + esc(t("mode_cards")) + "</button>" +
        '<button type="button" data-mode="text" aria-pressed="' + (state.mode === "text") + '">' + esc(t("mode_text")) + "</button></div></div></div>";
    },
    vbucks: function () { return statusNotes() + listPage("vbucks_title", "vbucks_none", missionsOf("vbucks")); },
    p160: function () { return statusNotes() + listPage("p160_title", "p160_none", missionsOf("p160")); },
    v140: function () { return statusNotes() + listPage("v140_title", "v140_none", missionsOf("v140")); },
    top: function () { return statusNotes() + listPage("top_title", "top_none", missionsOf("top"), "zk"); },
    finder: function () {
      if (!state.filters.rewards.length) {
        return title(t("finder_title")) + '<div class="note">' + esc(t("finder_need")) +
          '<div><a class="btn primary" href="#/filters">' + esc(t("open_filters")) + "</a></div></div>";
      }
      return statusNotes() + listPage("finder_title", "finder_none", applyFilters(missionsOf("all")));
    },
    weekly: function () {
      var w = state.data.weekly, html = title(t("weekly_title"));
      if (!w) return html + '<p class="note err">' + esc(t("weekly_none")) + "</p>";
      if (!w.current) html += '<p class="note warn">' + esc(t("weekly_stale")) + "</p>";
      return html + '<div class="weekly"><img src="' + esc(w.icon) + '" alt="" width="132" height="132">' +
        '<div><h2 dir="ltr">' + esc(w.e + " " + w.label) + "</h2><p>" + esc(t("weekly_sub")) + "</p>" +
        (w.week ? '<span class="chip-week">' + fmtLtr(t("weekly_week"), w.week) + "</span>" : "") + "</div></div>";
    },
    timers: function () {
      return title(t("btn_timer")) + '<div class="timers"><section class="timer" id="t-bp"></section><section class="timer" id="t-vn"></section></div>';
    },
    filters: function () {
      var f = state.filters, d = state.data;
      function opts(kind, names) {
        return '<div class="opts">' + names.map(function (n) {
          return '<button type="button" class="opt" data-kind="' + kind + '" data-name="' + esc(n) +
            '" aria-pressed="' + (f[kind].indexOf(n) >= 0) + '">' + esc(n) + "</button>";
        }).join("") + "</div>";
      }
      return title(t("filters_title")) + '<p class="intro">' + esc(t("filters_intro")) + "</p>" +
        '<div class="fgroup"><h3>' + esc(t("filters_zones")) + "</h3>" + opts("zones", d.filterZones) + "</div>" +
        '<div class="fgroup"><h3>' + esc(t("filters_rewards")) + "</h3>" + opts("rewards", d.filterRewards) + "</div>" +
        '<div class="row"><a class="btn primary" href="#/finder">' + esc(t("btn_finder")) + "</a>" +
        '<button type="button" class="btn ghost" id="f-reset">' + esc(t("filters_reset")) + "</button></div>";
    }
  };

  // ---- timers (format_countdown) -----------------------------------------
  function timerHtml(label, name, start, end, next) {
    var now = Date.now();
    if (!end) return "<h2>" + esc(label) + '</h2><p class="note err">' + esc(t("load_fail")) + "</p>";
    var left = end - now;
    if (left <= 0) return "<h2>" + esc(label) + '</h2><p class="note warn">' + esc(fmt(t("season_ended"), label)) + "</p>";
    var pct = start && end > start ? Math.max(0, Math.min(100, (now - start) / (end - start) * 100)) : null;
    var s = Math.floor(left / 1000), days = Math.floor(s / 86400);
    var h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    return "<h2>🌐 Fortnite " + esc(label) + " — " + esc(name) + "</h2>" +
      (pct !== null ? '<div class="kv"><span>' + esc(t("progress")) + "</span><b>" + pct.toFixed(1) + "%</b></div>" +
        '<div class="progress"><span style="width:' + pct.toFixed(2) + '%"></span></div>' : "") +
      '<div class="digits">' + [[days, "d_days"], [h, "d_hours"], [m, "d_min"], [sec, "d_sec"]].map(function (x) {
        return "<div><b>" + pad(x[0]) + "</b><span>" + esc(t(x[1])) + "</span></div>";
      }).join("") + "</div>" +
      '<div class="kv rem"><span>' + esc(t("remaining")) + "</span><b>" + days + " " + esc(t("days")) + "</b></div>" +
      '<div class="kv"><span>' + esc(t("ends")) + "</span><b>" + new Date(end).toISOString().slice(0, 16).replace("T", " ") + " UTC</b></div>" +
      '<div class="kv"><span>' + esc(t("next")) + "</span><b>" + esc(next) + "</b></div>";
  }
  function tick() {
    var clock = $("reset-clock");
    if (clock) {
      var now = new Date(), next = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
      var s = Math.max(0, Math.floor((next - now.getTime()) / 1000));
      clock.textContent = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s % 3600 / 60)) + ":" + pad(s % 60);
    }
    var bp = $("t-bp"), vn = $("t-vn");
    if (bp && state.data) {
      var se = state.data.season;
      bp.innerHTML = iconize(timerHtml(state.lang === "fa" ? "بتل‌پس" : "Battle Pass", t("current_season"),
        se.bpStart ? Date.parse(se.bpStart) : null, se.bpEnd ? Date.parse(se.bpEnd) : null, t("tba")));
    }
    if (vn && state.data) {
      var w = ventureWindow(new Date());
      vn.innerHTML = iconize(w ? timerHtml(state.lang === "fa" ? "ونچر" : "Ventures", w.name, w.start, w.end, w.next)
        : timerHtml("Ventures", "", null, null, ""));
    }
  }

  // ---- routing / chrome ---------------------------------------------------
  function route() { return (location.hash.replace(/^#\/?/, "").split("?")[0]) || ""; }
  function render() {
    var r = route();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "fa" ? "rtl" : "ltr";
    $("brand").textContent = t("brand");
    $("brand-sub").textContent = t("brand_sub");
    dock(r);
    $("lang").innerHTML = LANG_ICON + "<span>" + esc(t("langBtn")) + "</span>";
    $("back").hidden = r === "";
    $("back").setAttribute("aria-label", t("back"));
    $("foot-terms").textContent = t("foot");
    if (load("terms", "") !== "yes") return showTerms();
    if (!state.data) {
      view.innerHTML = state.error
        ? '<div class="note err">' + esc(t("load_fail")) + '<div><button class="btn primary" id="retry" type="button">' +
          esc(t("retry")) + "</button></div></div>"
        : '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
      return;
    }
    var page = pages[r] || pages[""];
    view.dataset.page = pages[r] ? r || "home" : "home";
    view.innerHTML = iconize(page());
    $("foot-status").innerHTML = fmtLtr(t("updated"), stamp());
    var vb = vbucksToday();
    $("vb-total").textContent = num(vb.total);
    $("vb-pill").hidden = !vb.total || r !== "";
    tick();
  }

  // Centre nav button: the art pack's V-Bucks picture (data.vbIcon) when the
  // pack has one, else the 💎 emoji.
  function vbIcon() {
    var src = state.data && state.data.vbIcon;
    return src ? '<img class="vbi" src="' + esc(src) + '" alt="" width="34" height="34">' : "💎";
  }
  function dock(r) {
    var el = $("dock"), items = [["", "🏠", "nav_home"], ["p160", "⚡", "nav_160"], ["vbucks", "💎", "nav_vbucks", "mid"],
      ["top", "🔥", "nav_top"], ["finder", "🔎", "nav_finder"]];
    el.hidden = load("terms", "") !== "yes";
    el.innerHTML = items.map(function (x) {
      return '<a href="#/' + x[0] + '"' + (x[3] ? ' class="mid"' : "") + (r === x[0] ? ' aria-current="page"' : "") +
        '><span class="i">' + (x[3] ? vbIcon() : iconize(x[1])) + "</span><span>" + esc(t(x[2])) + "</span></a>";
    }).join("");
  }

  function showTerms() {
    var box = $("terms");
    $("terms-title").textContent = t("terms_title");
    $("terms-list").innerHTML = t("terms").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    $("terms-ok").textContent = t("terms_ok");
    $("terms-no").textContent = t("terms_no");
    $("terms-lang").textContent = t("langBtn");
    box.hidden = false;
    view.innerHTML = "";
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("button, a");
    if (!el) return;
    if (el.id === "lang" || el.id === "terms-lang") {
      state.lang = state.lang === "fa" ? "en" : "fa"; save("lang", state.lang);
      if (el.id === "terms-lang") showTerms();
      render();
    } else if (el.id === "back") {
      location.hash = "#/";
    } else if (el.id === "terms-ok") {
      save("terms", "yes"); $("terms").hidden = true; render();
    } else if (el.id === "terms-no") {
      $("terms").hidden = true; view.innerHTML = '<p class="blocked">' + esc(t("declined")) + "</p>";
    } else if (el.id === "retry") {
      state.error = false; render(); fetchData();
    } else if (el.id === "f-reset") {
      state.filters = { zones: [], rewards: [] }; save("filters", state.filters); render();
    } else if (el.dataset.mode) {
      state.mode = el.dataset.mode; save("mode", state.mode); render();
    } else if (el.dataset.kind) {
      var list = state.filters[el.dataset.kind], n = el.dataset.name, at = list.indexOf(n);
      if (at >= 0) list.splice(at, 1); else list.push(n);
      save("filters", state.filters);
      el.setAttribute("aria-pressed", String(at < 0));
    }
  });
  window.addEventListener("hashchange", function () { render(); window.scrollTo(0, 0); view.focus({ preventScroll: true }); });

  // ---- data -------------------------------------------------------------------
  function useData(d, offline) {
    if (!d || !d.missions) throw new Error("bad data");
    state.data = d; state.offline = !!offline; state.error = false;
    if (d.background) document.body.style.setProperty("--bg", 'url("' + d.background + '")');
    render();
  }
  function fetchData() {
    return fetch(DATA_URL, { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { useData(d, navigator.onLine === false); })
      .catch(function () {
        // The service worker answers from its cache when it can; this is
        // only reached with nothing cached at all.
        if (!state.data) { state.error = true; render(); } else { state.offline = true; render(); }
      });
  }

  render();
  fetchData();
  setInterval(tick, 1000);
  // New game day: fetch again shortly after 00:00 UTC.
  setInterval(function () {
    if (state.data && state.data.day !== new Date().toISOString().slice(0, 10)) fetchData();
  }, 5 * 60 * 1000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && state.data && state.data.day !== new Date().toISOString().slice(0, 10)) fetchData();
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* not fatal */ });
    });
  }
  var verEl = document.querySelector(".foot .ver");
  if (verEl) verEl.textContent = VERSION_LABEL;
  window.FN_APP = { version: VERSION, state: state, applyFilters: applyFilters, ventureWindow: ventureWindow };
})();
