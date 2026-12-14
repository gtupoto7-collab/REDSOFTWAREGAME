// EDSOFTWAREGAME / AETHERIA — Fall of the Last Fortress Mode, Free Fortress Victory Rewards, Map & MVP (2026)

const FORTRESS_DEFENSE_LINES = [
  {
    line: 1,
    id: "bone_fields",
    name: "Bone Fields",
    terrain: "Открито бойно поле",
    enemies: ["Скелети", "Гулове", "Вълци", "Паяци"],
    buildables: [
      { name: "Дървени барикади", hp: 5000 },
      { name: "Стрелкови кули", hp: 3000 }
    ]
  },
  {
    line: 2,
    id: "dark_canyon",
    name: "Dark Canyon",
    terrain: "Тесен проход (идеален за магове, артилерия и огнени кули)",
    landmarks: [
      { name: "Watchtower Alpha", effect: "+20% видимост" },
      { name: "Watchtower Beta",  effect: "Извиква Drone Scout" }
    ]
  },
  {
    line: 3,
    id: "titan_bridge",
    name: "Titan Bridge",
    terrain: "Един мост над реката — критична точка",
    defenses: [
      { name: "Harpoon Cannons", effect: "Големи балисти • +300% щети срещу босове" },
      { name: "Flame Towers",    effect: "Стрелят огнени кълба" },
      { name: "Titan Mortars",   effect: "Бавни, много силни" }
    ]
  },
  {
    line: 4,
    id: "titan_gates",
    name: "Titan Gates",
    gateHp: 1000000,
    behindGates: [
      { name: "Repair Stations", effect: "Ремонт на машини, кули и порти" },
      { name: "Ammo Depot",      effect: "Съдържа снаряди, гориво и ресурси" }
    ]
  },
  {
    line: 5,
    id: "last_fortress",
    name: "Last Fortress",
    coreName: "Fortress Core",
    coreHp: 5000000,
    onCoreFall: "GAME OVER"
  }
];

const FORTRESS_BOSS_ZONES = [
  { waveAfter: 3, zone: "Bone Crusher Arena",  boss: "Bone Crusher",  hp: 2000000,  note: "Първи бос след Вълна 3" },
  { waveAfter: 5, zone: "Blood Behemoth Ravine", boss: "Blood Behemoth", hp: 5000000, note: "Излиза от каньона, голям колкото къща и руши стени" },
  { waveAfter: 6, zone: "Abyss Titan Valley",  boss: "Abyss Titan",   hp: 20000000, heightMeters: 80, note: "Играчите излизат от крепостта да го пресрещнат преди моста" }
];

const FORTRESS_MAP_NODES = {
  resources: [
    { name: "Iron Mine",         yield: "Желязо" },
    { name: "Titan Ore Quarry",  yield: "Titan Ore" },
    { name: "Void Crystal Cave", yield: "Void Crystals" }
  ],
  specialZones: [
    { name: "Airship Platform", trigger: "Призоваване", effect: "Въздушни кораби и подкрепления" },
    { name: "Dragon Nest",      trigger: "На всеки 15 минути", effect: "Появява се Friendly Dragon за кратка подкрепа" }
  ],
  heroicObjects: [
    { name: "Titan Cannon Omega", unlockMinute: 20, damageToBoss: 50000, cooldownSec: 120, effect: "50 000 щети по бос на всеки 2 минути" }
  ]
};

const MVP_POINT_TABLE = {
  monsterKill: 1,
  eliteKill: 5,
  bossHit: 3,
  repair: 2,
  towerBuilt: 10,
  playerSaved: 4,
  resourceDelivered: 5,
  bridgeDefended: 15
};

const FREE_FORTRESS_VICTORY_REWARDS = {
  paidRequired: false,
  perWinningDefenderCount: 3,
  standardThreeFreeRewards: [
    "1 Random Epic (или Legendary Chest при победа над Abyss Titan)",
    "Mount XP / Mount Token за развитие на маунта",
    "Pet или Fortress Skin за укрепленията"
  ],
  perfectVictoryConditions: [
    "Bone Crusher убит",
    "Blood Behemoth убит",
    "Abyss Titan убит",
    "Нито един бос не стига моста",
    "Портите остават живи"
  ],
  perfectVictoryBundle: [
    "3 Legendary Chests",
    "1 Mount Token",
    "1 Fortress Skin",
    "1 Random Pet"
  ]
};

function calculateMvpScore(stats = {}) {
  const breakdown = {
    monsterKills:      (stats.monsterKills || 0) * MVP_POINT_TABLE.monsterKill,
    eliteKills:        (stats.eliteKills || 0) * MVP_POINT_TABLE.eliteKill,
    bossHits:          (stats.bossHits || 0) * MVP_POINT_TABLE.bossHit,
    repairs:           (stats.repairs || 0) * MVP_POINT_TABLE.repair,
    towersBuilt:       (stats.towersBuilt || 0) * MVP_POINT_TABLE.towerBuilt,
    playersSaved:      (stats.playersSaved || 0) * MVP_POINT_TABLE.playerSaved,
    resourcesDelivered:(stats.resourcesDelivered || 0) * MVP_POINT_TABLE.resourceDelivered,
    bridgesDefended:   (stats.bridgesDefended || 0) * MVP_POINT_TABLE.bridgeDefended
  };
  const totalPoints = Object.values(breakdown).reduce((sum, v) => sum + v, 0);
  return { totalPoints, breakdown };
}

function grantFreeFortressVictoryRewards(isPerfectVictory = false) {
  return {
    free: true,
    cost: 0,
    rewardsCount: isPerfectVictory ? 4 : 3,
    items: isPerfectVictory
      ? FREE_FORTRESS_VICTORY_REWARDS.perfectVictoryBundle
      : FREE_FORTRESS_VICTORY_REWARDS.standardThreeFreeRewards
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_FALL_OF_FORTRESS = {
    FORTRESS_DEFENSE_LINES,
    FORTRESS_BOSS_ZONES,
    FORTRESS_MAP_NODES,
    MVP_POINT_TABLE,
    FREE_FORTRESS_VICTORY_REWARDS,
    calculateMvpScore,
    grantFreeFortressVictoryRewards
  };
}
