// EDSOFTWAREGAME / AETHERIA — Unified 90-Day Chronicle, Role Licenses, Living Map & Anti-Snowball (2026)

const SEASON_CHRONICLE_CONFIG = {
  seasonDurationDays: 90,
  seasonOneName: "Войната за Titan Dominion",
  pveStory: "Титаните се пробуждат",
  pvpStory: "Фракциите се борят за Titan Core",
  grandCampaignPhases: [
    { phase: 1, mode: "PvE",         title: "Titan Gate",    description: "Всички играчи строят Titan Gate" },
    { phase: 2, mode: "PvP",         title: "Titan War",     description: "Започва 40v40 Titan War и борба за заводи и ядра" },
    { phase: 3, mode: "World Event", title: "World Breaker", description: "Появява се World Breaker" },
    { phase: 4, mode: "PvE Raid",    title: "200-Player Raid", players: 200, description: "200 човека се изправят срещу титана" },
    { phase: 5, mode: "World Result",title: "Fate of Dominion",
      winOutcome: "Titan Dominion е освободен — появяват се нови градове",
      loseOutcome: "Titan Dominion пада — половината континент става опасна зона" }
  ]
};

const ROLE_WAR_LICENSES = {
  engineer: {
    questChain: "Проект Титан",
    license: "Titan Walker License",
    pvpPerks: ["Може да управлява Siege Walker", "Може да управлява Assault Mech"],
    restrictedToOthers: true,
    counterRole: "Саботьор (EMP Charges) и Разузнавач (Eyes of Aetheria)"
  },
  saboteur: {
    questChain: "Тихият взрив",
    license: "EMP Charges",
    pvpPerks: ["Спира големи", "Хаква кули", "Саботира реактори"],
    counterRole: "Разузнавач (разкрива стелт/засади) и Пехотна охрана"
  },
  scout: {
    questChain: "Кампания на Разузнавача",
    license: "Eyes of Aetheria",
    pvpPerks: ["Разкрива скрити единици", "Разкрива стелт", "Разкрива засади"],
    counterRole: "Труден в директен тежък сблъсък без подкрепа"
  },
  medic: {
    questChain: "Кампания на Медика",
    license: "Field Surgeon",
    pvpPerks: ["Единствен съживява пилоти", "Стабилизира титани"],
    counterRole: "Уязвим при изолация и фокусиран огън без защита"
  }
};

const COMMANDER_RANKS = [
  { rank: "Captain",  commandsCount: 5,        scope: "Малък ударeн отряд" },
  { rank: "Major",    commandsCount: 20,       scope: "Тактическа група / фланг" },
  { rank: "General",  commandsCount: 40,       scope: "Пълна 40-човекова армия" },
  { rank: "Warlord",  commandsCount: "Whole Army", scope: "Цяла армия и фронтова координация" }
];

const LEGENDARY_CHRONICLE_TITLES = [
  { id: "titan_lord",         name: "Titan Lord",         requirement: "Спечели 50 Titan Wars" },
  { id: "void_conqueror",     name: "Void Conqueror",     requirement: "Затвори 100 Void Rifts" },
  { id: "savior_of_aetheria", name: "Savior of Aetheria", requirement: "Завърши PvE историята, PvP войната и World Events", rewards: ["Летящ трон", "Legendary Skin", "Уникална аура"] }
];

const ANTI_SNOWBALL_RULES = {
  underdogCatchup: {
    enabled: true,
    trigger: "Изоставане по контрол на Forge точки или територии",
    effects: ["По-бързо натрупване на резервни ресурси", "По-ниска цена за ремонт и защитни кули за изоставащата страна"]
  },
  machineCapsPerTeam: {
    enabled: true,
    note: "Ограничение на едновременните тежки големи и титани на картата независимо от натрупаните ресурси"
  },
  extendedSupplyLines: {
    enabled: true,
    note: "По-големите територии имат повече точки за саботаж, хакване на кули и разузнаване"
  },
  climacticRaidGate: {
    enabled: true,
    note: "Фаза 4 (200-човеков Raid) и Фаза 5 (World Result) изискват координация, а не само натрупано ранно предимство"
  }
};

function updateLivingMapForge(forgeState, forgeId, newOwnerFaction, weekNumber) {
  const updated = {
    ...forgeState,
    [forgeId]: {
      owner: newOwnerFaction,
      week: weekNumber,
      updates: ["Знамената в града са сменени", "NPC-тата са обновени", "Активните куестове са сменени"]
    }
  };
  return updated;
}

function getAntiSnowballModifiers(ownedForgesCount, enemyForgesCount) {
  const deficit = Math.max(0, enemyForgesCount - ownedForgesCount);
  if (deficit === 0) {
    return { underdogActive: false, supplyRateMult: 1.0, repairCostMult: 1.0 };
  }
  const boost = Math.min(0.35, deficit * 0.15);
  return {
    underdogActive: true,
    deficitForges: deficit,
    supplyRateMult: Number((1 + boost).toFixed(2)),
    repairCostMult: Number(Math.max(0.70, 1 - deficit * 0.10).toFixed(2))
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_WAR_CHRONICLE = {
    SEASON_CHRONICLE_CONFIG,
    ROLE_WAR_LICENSES,
    COMMANDER_RANKS,
    LEGENDARY_CHRONICLE_TITLES,
    ANTI_SNOWBALL_RULES,
    updateLivingMapForge,
    getAntiSnowballModifiers
  };
}
