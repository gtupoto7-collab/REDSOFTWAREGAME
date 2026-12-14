// EDSOFTWAREGAME / AETHERIA — Role Quests, Quest Chains, Daily PvP Tasks & XP Balance (2026)

const ROLE_XP_BALANCE = {
  baseXpPerLevel: 250,
  exponent: 1.38,
  maxStandardLevel: 100,
  diminishingMultipliers: [1.0, 0.75, 0.50, 0.25],
  everyTenLevelsUnlocks: [
    "Нови титли",
    "Брони",
    "Маунтове",
    "Титани",
    "Специални мисии",
    "Уникални цветове и ефекти"
  ]
};

const ROLE_MISSIONS_CATALOG = {
  engineer: {
    roleName: "Инженер",
    icon: "⚔️👷",
    dailyMissions: [
      { id: "eng_repair_5", name: "Поправи фронтовата линия", goal: "Ремонтирай 5 голема", rewards: ["300 Engineer XP", "Titan Parts"] },
      { id: "eng_build_3",  name: "Построй отбранителна кула", goal: "Построи 3 кули", rewards: ["Siege Tokens"] },
      { id: "eng_save_20",  name: "Авариен ремонт", goal: "Спаси титан с под 20% HP", rewards: ["Hero Engineer Chest"] }
    ],
    questChain: [
      { step: 1, title: "Първи бетон", objective: "Построй 3 защитни кули", xp: 350 },
      { step: 2, title: "Фронтова поддръжка", objective: "Ремонтирай 5 голема и изгради 1 ремонтна станция", xp: 650 },
      { step: 3, title: "На ръба на взрива", objective: "Спаси титан с под 20% HP", xp: 1100 },
      { step: 4, title: "Майстор на укрепленията", objective: "Удържи линията до края на рунда", xp: 1800, rewardItem: "Siege Bastion Blueprint" }
    ]
  },

  saboteur: {
    roleName: "Саботьор",
    icon: "🥷",
    dailyMissions: [
      { id: "sab_gen",    name: "Тихият взрив", goal: "Унищожи генератор без да бъдеш открит", rewards: ["450 Saboteur XP", "EMP Charge x2"] },
      { id: "sab_fuel",   name: "Вражеско гориво", goal: "Открадни 3 Titan Fuel Crates", rewards: ["400 Saboteur XP", "Blood Fuel x20"] },
      { id: "sab_pilots", name: "Убий пилота", goal: "Ликвидирай 5 пилота след унищожени големи", rewards: ["550 Saboteur XP", "Shadow Marks"] }
    ],
    questChain: [
      { step: 1, title: "Късо съединение", objective: "Изключи голем за 8 сек с EMP Charge", xp: 400 },
      { step: 2, title: "Контрабанда в мрака", objective: "Открадни 3 Titan Fuel Crates", xp: 750 },
      { step: 3, title: "Без пощада към екипажа", objective: "Ликвидирай 5 катапултирали пилота", xp: 1200 },
      { step: 4, title: "Сърцето на генератора", objective: "Унищожи вражески генератор в тила", xp: 1900, rewardItem: "Phantom Saboteur Cloak" }
    ]
  },

  scout: {
    roleName: "Разузнавач",
    icon: "🏹",
    dailyMissions: [
      { id: "sct_mark_10", name: "Маркирай цели", goal: "Маркирай 10 вражески голема", rewards: ["350 Scout XP", "Recon Flare x5"] },
      { id: "sct_factory", name: "Издирване", goal: "Открий скрит завод", rewards: ["500 Scout XP", "War Intel"] },
      { id: "sct_deep_5m", name: "Deep Recon", goal: "Остани 5 минути зад вражеските линии", rewards: ["600 Scout XP", "Swift Boots Token"] }
    ],
    questChain: [
      { step: 1, title: "Първи сигнал", objective: "Маркирай 10 вражески голема", xp: 350 },
      { step: 2, title: "Скритият цех", objective: "Открий скрит завод", xp: 700 },
      { step: 3, title: "Във вражеския тил", objective: "Остани 5 минути зад вражеските линии", xp: 1150 },
      { step: 4, title: "Точен удар", objective: "Осигури разузнаване при сваляне на тежък голем", xp: 1750, rewardItem: "Eagle-Eye Rangefinder" }
    ]
  },

  logistics: {
    roleName: "Логистик",
    icon: "⛏️🚚",
    dailyMissions: [
      { id: "log_ore_500",  name: "Titan Ore", goal: "Донеси 500 руда", rewards: ["400 Logistics XP", "Supply Crate"] },
      { id: "log_fuel_100", name: "Blood Fuel", goal: "Донеси 100 резервоара", rewards: ["500 Logistics XP", "Convoy Seal"] },
      { id: "log_cry_50",   name: "Crystal Run", goal: "Донеси 50 Void Crystal", rewards: ["550 Logistics XP", "Astral Core x10"] }
    ],
    questChain: [
      { step: 1, title: "Тежък товар", objective: "Донеси 500 Titan Ore", xp: 400 },
      { step: 2, title: "Кърваво гориво", objective: "Донеси 100 Blood Fuel резервоара", xp: 750 },
      { step: 3, title: "Кристален коридор", objective: "Донеси 50 Void Crystal", xp: 1200 },
      { step: 4, title: "Непрекъснат фронт", objective: "Зареди 10 машини с Ammo/Fuel/Energy в един мач", xp: 1850, rewardItem: "Master Quartermaster Emblem" }
    ]
  },

  medic: {
    roleName: "Медик",
    icon: "⚕️",
    dailyMissions: [
      { id: "med_heal_50k", name: "Спаси съюзници", goal: "Излекувай 50000 HP", rewards: ["400 Medic XP", "Field Medkit x5"] },
      { id: "med_evac_10",  name: "Евакуация", goal: "Спаси 10 играчи", rewards: ["500 Medic XP", "Rescue Banner"] },
      { id: "med_rev_5",    name: "Последна надежда", goal: "Възкреси 5 играчи", rewards: ["650 Medic XP", "Phoenix Ward"] }
    ],
    questChain: [
      { step: 1, title: "Първа помощ", objective: "Излекувай 50000 HP", xp: 400 },
      { step: 2, title: "Под обстрел", objective: "Спаси 10 играчи", xp: 750 },
      { step: 3, title: "Връщане от бездната", objective: "Възкреси 5 играчи", xp: 1250 },
      { step: 4, title: "Ангел на фронта", objective: "Излекувай 150000 HP общо по веригата", xp: 1900, rewardItem: "Aegis Medic Staff Skin" }
    ]
  },

  pilot: {
    roleName: "Пилот на голем",
    icon: "🤖",
    dailyMissions: [
      { id: "pil_50",     name: "Rookie Pilot", goal: "Унищожи 50 цели", rewards: ["400 Pilot XP", "Machine Core"] },
      { id: "pil_siege",  name: "Siege Specialist", goal: "Унищожи 10 обсадни машини", rewards: ["550 Pilot XP", "Siege Plating"] },
      { id: "pil_titans", name: "Titan Hunter", goal: "Участвай в унищожението на 3 титана", rewards: ["800 Pilot XP", "Titan Trophy"] }
    ],
    questChain: [
      { step: 1, title: "Бойно кръщение", objective: "Унищожи 50 цели", xp: 450 },
      { step: 2, title: "Анти-обсада", objective: "Унищожи 10 обсадни машини", xp: 850 },
      { step: 3, title: "Падение на колосите", objective: "Участвай в унищожението на 3 титана", xp: 1500 },
      { step: 4, title: "Пътят към титана", objective: "Еволюирай машина до най-висок етап в битка", xp: 2200, rewardItem: "Ace Golem Pilot Visor" }
    ]
  },

  commander: {
    roleName: "Командир",
    icon: "👑",
    leaderOnly: true,
    dailyMissions: [
      { id: "cmd_alpha_10m", name: "Battle Orders", goal: "Превземи Forge Alpha и задръж 10 минути", rewards: ["600 Commander XP", "Command Seal"] },
      { id: "cmd_def_base",  name: "Fortress Defense", goal: "Опази базата", rewards: ["650 Commander XP", "Citadel Standard"] },
      { id: "cmd_win_5",     name: "Supreme Commander", goal: "Спечели 5 битки", rewards: ["900 Commander XP", "Warlord Crest"] }
    ],
    questChain: [
      { step: 1, title: "Първа заповед", objective: "Задръж Forge Alpha за 10 минути", xp: 600 },
      { step: 2, title: "Непоклатим тил", objective: "Опази базата при масирана атака", xp: 1000 },
      { step: 3, title: "Победна серия", objective: "Спечели 5 битки като командир", xp: 1800 }
    ]
  },

  defender: {
    roleName: "Защитник",
    icon: "🏰",
    dailyMissions: [
      { id: "def_hold_15m", name: "Hold The Line", goal: "Остани 15 минути на контролна точка", rewards: ["450 Defender XP", "Bulwark Token"] },
      { id: "def_wall_50",  name: "Wall Defender", goal: "Убий 50 врага до укрепления", rewards: ["500 Defender XP", "Bastion Plate"] },
      { id: "def_core",     name: "Shield of Aetheria", goal: "Защити Titan Core", rewards: ["700 Defender XP", "Aetheria Shield Crest"] }
    ],
    questChain: [
      { step: 1, title: "Страж на поста", objective: "Остани 15 минути на контролна точка", xp: 450 },
      { step: 2, title: "Стена от стомана", objective: "Убий 50 врага до укрепления", xp: 850 },
      { step: 3, title: "Последен рубеж", objective: "Защити Titan Core до победа", xp: 1500 }
    ]
  },

  boss_hunter: {
    roleName: "Ловец на босове",
    icon: "🐉",
    dailyMissions: [
      { id: "bh_rogue_1",   name: "Rogue Titan", goal: "Убий 1 Rogue Titan", rewards: ["750 Boss Hunter XP", "Titan Core"] },
      { id: "bh_leviathan", name: "Leviathan Hunt", goal: "Участвай в световен бос", rewards: ["650 Boss Hunter XP", "Leviathan Scale"] },
      { id: "bh_ancient_10",name: "Ancient Slayer", goal: "Убий 10 световни босове", rewards: ["1100 Boss Hunter XP", "Dragonbane Seal"] }
    ],
    questChain: [
      { step: 1, title: "Неутрална заплаха", objective: "Убий 1 Rogue Titan", xp: 750 },
      { step: 2, title: "Сянка в дълбините", objective: "Участвай в световен бос", xp: 1100 },
      { step: 3, title: "Погубител на древни", objective: "Убий 10 световни босове", xp: 2000 }
    ]
  },

  void_specialist: {
    roleName: "Void Specialist",
    icon: "🌌",
    dailyMissions: [
      { id: "vs_rift_3",   name: "Rift Closure", goal: "Затвори 3 Void Rift", rewards: ["550 Void Specialist XP", "Void Seal Shard"] },
      { id: "vs_shadow",   name: "Shadow Walker", goal: "Изследвай Shadow Layer", rewards: ["600 Void Specialist XP", "Umbral Essence"] },
      { id: "vs_fracture", name: "Reality Breach", goal: "Поправи времеви разлом", rewards: ["750 Void Specialist XP", "Chrono Thread"] }
    ],
    questChain: [
      { step: 1, title: "Запечатване", objective: "Затвори 3 Void Rift", xp: 550 },
      { step: 2, title: "Отвъд сенките", objective: "Изследвай Shadow Layer", xp: 950 },
      { step: 3, title: "Нишки на времето", objective: "Поправи времеви разлом", xp: 1650 }
    ]
  }
};

const LEGENDARY_ROLE_MISSIONS = [
  { id: "leg_master_eng",  role: "Инженер",         minRoleLevel: 100, title: "Master Engineer", objective: "Построй Titan Fortress" },
  { id: "leg_ghost_sab",   role: "Саботьор",        minRoleLevel: 100, title: "Ghost Saboteur",  objective: "Унищожи 100 реактора" },
  { id: "leg_grand_cmd",   role: "Командир",        minRoleLevel: 100, title: "Grand Commander", objective: "Спечели 100 войни" },
  { id: "leg_titan_lord",  role: "Пилот на голем",  minRoleLevel: 100, title: "Titan Lord",      objective: "Управлявай World Breaker MK-Ω" }
];

const DAILY_PVP_TASKS = [
  { id: "pvp_forge_capture", title: "Заводски пробив", desc: "Участвай в превземане или защита на Forge Alpha / Beta / Gamma в PvP.", xp: 450, marks: 120 },
  { id: "pvp_emp_golem",     title: "Късо съединение", desc: "Изключи вражески голем с EMP Charge или помогни за свалянето му в PvP.", xp: 500, marks: 150 },
  { id: "pvp_pilot_hunt",    title: "Лов на пилоти", desc: "Елиминирай 3 катапултирали пилота или спаси съюзни пилоти в PvP.", xp: 400, marks: 110 },
  { id: "pvp_reactor_fight", title: "Сърцето на реактора", desc: "Участвай в контрола на Titan Reactor или битката за Rogue Titan в PvP.", xp: 600, marks: 180 },
  { id: "pvp_role_duty",     title: "Дълг на фронта", desc: "Изпълни ролева задача (ремонт, лечение, маркиране или доставка) в PvP мач.", xp: 350, marks: 100 }
];

function xpRequiredForLevel(level) {
  const lv = Math.max(1, Number(level) || 1);
  return Math.round(ROLE_XP_BALANCE.baseXpPerLevel * Math.pow(lv, ROLE_XP_BALANCE.exponent));
}

function getDiminishedXp(rawXp, repeatIndex = 0) {
  const idx = Math.min(Math.max(0, repeatIndex), ROLE_XP_BALANCE.diminishingMultipliers.length - 1);
  return Math.round(Math.max(0, rawXp) * ROLE_XP_BALANCE.diminishingMultipliers[idx]);
}

function getTenLevelMilestone(level) {
  const clamped = Math.max(1, Number(level) || 1);
  const tier = Math.floor(clamped / 10) * 10;
  return {
    level: clamped,
    milestoneLevel: tier,
    unlockedPerks: tier >= 10 ? ROLE_XP_BALANCE.everyTenLevelsUnlocks : []
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_ROLE_QUESTS = {
    ROLE_XP_BALANCE,
    ROLE_MISSIONS_CATALOG,
    LEGENDARY_ROLE_MISSIONS,
    DAILY_PVP_TASKS,
    xpRequiredForLevel,
    getDiminishedXp,
    getTenLevelMilestone
  };
}
