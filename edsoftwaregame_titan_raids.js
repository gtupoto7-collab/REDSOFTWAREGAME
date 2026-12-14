// EDSOFTWAREGAME / AETHERIA — Endgame Titan Raids, Drop Chances, Machine Slots & Role Upgrades (2026)

const TITAN_RAIDS_TABLE = [
  {
    id: "titan_foundry_raid",
    name: "Titan Foundry Raid",
    partyMachines: 25,
    scale: "25 машини срещу 1000 роботи",
    heightMeters: null,
    phases: ["Масирана вълна от 1000 роботи", "Пробив към леярната"],
    rewards: ["Titan Bolts", "Steel Frame", "Iron Plates", "Rare материали"]
  },
  {
    id: "raid_1_iron_colossus",
    name: "Raid 1: Iron Colossus",
    partyMachines: 25,
    scale: "Бос колос",
    heightMeters: 80,
    phases: [
      "Фаза 1: Стреля огнени топки, ракети и плазма",
      "Фаза 2: Пада бронята — унищожаване на Left Arm, Right Arm и Core Shield"
    ],
    rewards: ["Titan Iron Plate", "Titan Reactor", "Titan Laser Lens"]
  },
  {
    id: "raid_2_omega_fortress",
    name: "Raid 2: Omega Fortress",
    partyMachines: 25,
    scale: "Цяла крепост с финален бос Omega Core",
    heightMeters: 200,
    phases: [
      "Разрушаване на стените",
      "Унищожаване на оръдията",
      "Влизане вътре и победа над Omega Core"
    ],
    rewards: ["Flying Titan Blueprints"]
  },
  {
    id: "raid_3_world_forge",
    name: "Raid 3: World Forge",
    partyMachines: 25,
    scale: "Гигантски завод (създава роботи, танкове и титани)",
    heightMeters: null,
    phases: ["Непрекъснато производство на вражески единици", "Унищожаване на производствените линии"],
    rewards: ["World Forge Heart (шанс)", "Epic/Legendary части", "Ускорена MK еволюция"]
  },
  {
    id: "raid_4_titan_emperor",
    name: "Raid 4: Titan Emperor",
    partyMachines: 25,
    scale: "Императорски титан",
    heightMeters: 300,
    phases: [
      "Фаза 1: Армия роботи",
      "Фаза 2: Летящи машини",
      "Фаза 3: Титан срещу титан",
      "Фаза 4: Ядрото се отваря",
      "Фаза 5: Бесен режим"
    ],
    rewards: ["Emperor Core"]
  },
  {
    id: "sky_war_leviathan",
    name: "Sky War: Sky Leviathan",
    partyMachines: 25,
    flyingOnly: true,
    scale: "25 летящи машини срещу въздушен левиатан",
    heightMeters: 500,
    phases: ["Въздушен бой във висините срещу Sky Leviathan"],
    rewards: ["Astral Matrix", "Въздушни компоненти и чертежи"]
  },
  {
    id: "void_titan_reality_breaker",
    name: "Void Titan Raid: Reality Breaker",
    partyMachines: 50,
    scale: "Най-големият световен бос",
    heightMeters: 1000,
    phases: ["50 машини срещу 1000-метров Reality Breaker"],
    rewards: ["Reality Core", "First Titan Core", "World Soul Reactor"]
  }
];

const UPGRADE_MATERIALS_BY_RARITY = {
  common: {
    rarity: "Common",
    baseDropChance: 1.0,
    items: ["Iron Plates", "Steel Frame", "Titan Bolts"]
  },
  rare: {
    rarity: "Rare",
    baseDropChance: 0.28,
    items: ["Void Crystal", "Blood Reactor", "Frost Core"]
  },
  epic: {
    rarity: "Epic",
    baseDropChance: 0.12,
    items: ["Titan Engine", "Gravity Core", "Astral Matrix"]
  },
  legendary: {
    rarity: "Legendary",
    baseDropChance: 0.045,
    items: ["Emperor Reactor", "World Forge Heart", "Chrono Engine"]
  },
  mythic: {
    rarity: "Mythic",
    baseDropChance: 0.012,
    pitySoftCapRuns: 40,
    items: ["Reality Core", "First Titan Core", "World Soul Reactor"]
  }
};

const MACHINE_SLOTS_AND_EVOLUTION = {
  slots: {
    core: "Определя класа на машината",
    weaponSlot: ["Titan Cannon", "Plasma Cannon", "Void Cannon"],
    armorSlot: ["Heavy", "Light", "Astral", "Void"],
    mobilitySlot: ["Tracks", "Legs", "Hover", "Flight"],
    supportSlot: ["Repair Drone", "Shield Drone", "Attack Drone"]
  },
  evolutionStages: ["MK-I", "MK-II", "MK-III", "MK-IV", "MK-V"],
  ascendedTitles: ["Titan Lord", "Titan King", "Titan Emperor"],
  longTermEndgameTargets: {
    heroLevel: 300,
    mountLevel: 100,
    machineTier: "MK-V",
    includesFlyingTitan: true,
    includesGuildFortress: true,
    includesLegendaryClass: true
  }
};

const TITAN_RAID_ROLE_UPGRADES = {
  tank: {
    role: "Tank",
    upgrades: [
      "По-висока устойчивост на Heavy / Void броня",
      "По-силно агро и предни щитове срещу 80м–1000м босове",
      "Намалени щети от удари на колоси и крепости"
    ]
  },
  attack: {
    role: "Attack",
    upgrades: [
      "По-високи щети и пробив на Titan Cannon / Plasma Cannon / Void Cannon",
      "Бонус щети по уязвими части (Left Arm, Right Arm, Core Shield)",
      "По-бързо унищожаване на производствените линии в World Forge"
    ]
  },
  defense: {
    role: "Defense",
    upgrades: [
      "По-ефективен Repair Drone и Shield Drone",
      "По-бързо възстановяване на корпуса при тежък обстрел",
      "Подсилване на вътрешната защита при Omega Fortress"
    ]
  },
  healers: {
    role: "Healers",
    upgrades: [
      "По-силно лечение на екипажа и стабилизиране на системите",
      "По-бързо възстановяване след Фаза 5 (Бесен режим)",
      "Поддръжка при въздушни маневри в Sky War"
    ]
  },
  humanoidBotOperators: {
    role: "HumanoidBot Operators",
    upgrades: [
      "По-силни дронове и хуманоидни помощни единици",
      "По-добър контрол над тълпи от роботи и разузнаване",
      "Допълнителна огнева/защитна поддръжка в 50-машинни рейдове"
    ]
  }
};

function rollDropWithPity(rarityKey, failedRuns = 0) {
  const tier = UPGRADE_MATERIALS_BY_RARITY[rarityKey] || UPGRADE_MATERIALS_BY_RARITY.common;
  const pityBonus = rarityKey === "mythic"
    ? Math.min(0.25, Math.max(0, failedRuns) * 0.008)
    : Math.min(0.15, Math.max(0, failedRuns) * 0.005);
  const effectiveChance = Math.min(1, tier.baseDropChance + pityBonus);
  const pickedItem = tier.items[Math.floor(Math.random() * tier.items.length)];
  return {
    rarity: tier.rarity,
    effectiveChance: Number(effectiveChance.toFixed(4)),
    item: pickedItem
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_TITAN_RAIDS = {
    TITAN_RAIDS_TABLE,
    UPGRADE_MATERIALS_BY_RARITY,
    MACHINE_SLOTS_AND_EVOLUTION,
    TITAN_RAID_ROLE_UPGRADES,
    rollDropWithPity
  };
}
