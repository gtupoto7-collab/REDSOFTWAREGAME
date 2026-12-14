// EDSOFTWAREGAME / AETHERIA — Titan Ascension Raid (25p Lv.105+), Class Frames, Core+4 Slots & 60m World Titan (2026)

const TITAN_ASCENSION_RAID_CONFIG = {
  id: "titan_ascension_raid",
  name: "TITAN ASCENSION RAID",
  minLevel: 105,
  partySize: 25,
  machineHeightMetersRange: [25, 40],
  squads: [
    { role: "Tank",                count: 5, duties: ["Броня", "Щитове", "Агро"] },
    { role: "Attack",              count: 5, duties: ["Оръдия", "Ракеты", "Лазери"] },
    { role: "Defense",             count: 5, duties: ["Ремонти", "Защита", "Енергийни щитове"] },
    { role: "Healers",             count: 5, duties: ["Лечение на играчи", "Лечение на машината"] },
    { role: "HumanoidBotOperators",count: 5, duties: ["Дронове", "Роботи", "Помощни единици"] }
  ],
  firstKillRecipeReward: "Random Titan Blueprint"
};

const CLASS_TITAN_BLUEPRINTS = {
  mage: {
    className: "Mage",
    blueprint: "Arcane Titan Frame",
    skills: ["Arcane Barrage", "Mana Prism"]
  },
  necromancer: {
    className: "Necromancer",
    blueprint: "Soul Titan",
    skills: ["Soul Harvest", "Bone Bastion"]
  },
  blood_mage: {
    className: "Blood Mage",
    blueprint: "Crimson Juggernaut",
    skills: ["Crimson Pulse", "Sanguine Aegis"]
  },
  void_mage: {
    className: "Void Mage",
    blueprint: "Void Walker Colossus",
    skills: [
      { name: "Rift Cannon", effect: "Отваря разлом" },
      { name: "Black Hole Launcher", effect: "Засмуква чудовища" }
    ]
  },
  fire_mage: {
    className: "Fire Mage",
    blueprint: "Pyro Sovereign Frame",
    skills: [
      { name: "Inferno Beam", effect: "Концентриран огнен лъч" },
      { name: "Meteor Launcher", effect: "Метеоритен залп" }
    ]
  },
  time_mage: {
    className: "Time Mage",
    blueprint: "Chrono Warden Frame",
    skills: [
      { name: "Time Freeze Cannon", effect: "Замразява времеви прозорец" },
      { name: "Chrono Shield", effect: "Времеви защитен купол" }
    ]
  }
};

const TITAN_FLYING_AND_CAPITAL_MACHINES = [
  { id: "titan_sky_cruiser", name: "Titan Sky Cruiser", heightMeters: 30, mode: "Полет по света" },
  { id: "void_battleship",   name: "Void Battleship",   heightMeters: 40, mode: "Левитация" },
  { id: "dragon_mech",       name: "Dragon Mech",       heightMeters: 32, mode: "Механичен дракон" },
  { id: "astral_carrier",    name: "Astral Carrier",    heightMeters: 45, mode: "Летящ самолет-майка" }
];

const WORLD_TITAN_UNLOCK = {
  requiredSuccessfulRaids: 20,
  name: "WORLD TITAN",
  heightMeters: 60,
  crewRequired: 50,
  structure: "Различни отделения и различни екипажи — като летящ град"
};

const TITAN_WARFARE_RULES = {
  allowedTargets: ["Titan vs Titan", "Titan vs World Boss", "Titan vs Titan Fortress"],
  allowedZones: ["Специални Titan PvP зони", "Titan Wars", "Светови маршрути"],
  forbiddenTargets: [
    "Обикновени играчи пеша",
    "Ниски нива",
    "Играчи на маунтове"
  ]
};

const PLAYER_MULTI_PATH_PROGRESSION = {
  examplePersona: ["Mage", "Pilot", "Engineer", "Titan Commander", "Guild Officer", "World Defender"],
  separateTracks: [
    "Герой",
    "Маунтове",
    "Титан",
    "Професии",
    "Роля във войната"
  ]
};

function buildTitanHybrid({ core, slots = [] }) {
  const normalizedSlots = Array.from({ length: 4 }, (_, i) => slots[i] || "Empty");
  const activeParts = [core, ...normalizedSlots.filter((s) => s && s !== "Empty")];
  return {
    core,
    slots: normalizedSlots,
    hybridTitle: `${activeParts.join("-")} Hybrid`
  };
}

function canTitanEngageTarget(targetType) {
  const allowed = ["titan", "world_boss", "titan_fortress"];
  const isAllowed = allowed.includes(targetType);
  return {
    allowed: isAllowed,
    targetType,
    reason: isAllowed
      ? "Разрешена цел по правилата на Titan Warfare."
      : "Забранено: титаните атакуват само други титани, световни босове или титански крепости, не и пешаходци/ниски нива/маунтове."
  };
}

function checkWorldTitanStatus(completedRaids) {
  const count = Math.max(0, Number(completedRaids) || 0);
  return {
    completedRaids: count,
    requiredRaids: WORLD_TITAN_UNLOCK.requiredSuccessfulRaids,
    unlocked: count >= WORLD_TITAN_UNLOCK.requiredSuccessfulRaids,
    spec: WORLD_TITAN_UNLOCK
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_TITAN_ASCENSION = {
    TITAN_ASCENSION_RAID_CONFIG,
    CLASS_TITAN_BLUEPRINTS,
    TITAN_FLYING_AND_CAPITAL_MACHINES,
    WORLD_TITAN_UNLOCK,
    TITAN_WARFARE_RULES,
    PLAYER_MULTI_PATH_PROGRESSION,
    buildTitanHybrid,
    canTitanEngageTarget,
    checkWorldTitanStatus
  };
}
