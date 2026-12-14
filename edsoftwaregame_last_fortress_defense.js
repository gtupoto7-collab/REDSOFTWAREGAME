// EDSOFTWAREGAME / AETHERIA — Last Fortress Defense Mode, Waves, Bosses, Rewards & Roles (2026)

const FORTRESS_ROUTE_STAGES = [
  { order: 1, id: "spawn_zone",  name: "Spawn Zone",  notes: "Начална точка на безкрайната армия от Северните земи" },
  { order: 2, id: "dark_valley", name: "Dark Valley", notes: "Открит коридор за забавяне, капани и AoE от магове" },
  { order: 3, id: "dead_forest", name: "Dead Forest", notes: "Пресечен терен за ловци, лов на елити и шамани" },
  { order: 4, id: "iron_bridge", name: "Iron Bridge", notes: "Най-опасната точка: кули, мини, барикади и тесни проходи" },
  { order: 5, id: "titan_gates", name: "Titan Gates", notes: "Главни порти — ако паднат или влязат 500 чудовища, следва загуба" },
  { order: 6, id: "the_fortress",name: "The Fortress",notes: "Последна цитадела пред реката и източника" }
];

const FORTRESS_WAVES_AND_BOSSES = [
  { wave: 1, count: 100, enemies: ["Скелети", "Зомбита", "Вълци"], boss: null },
  { wave: 2, count: 200, enemies: ["Елити", "Шамани", "Катапулти"], boss: null },
  { wave: 3, count: 1,   enemies: ["Бос вълна"], boss: { id: "bone_crusher", name: "Bone Crusher", hp: 2000000, heightMeters: 12 } },
  { wave: 4, count: 300, enemies: ["Смесена ударна вълна"], boss: null },
  { wave: 5, count: 1,   enemies: ["Бос вълна"], boss: { id: "blood_behemoth", name: "Blood Behemoth", hp: 5000000, heightMeters: 22, note: "Голям колкото къща" } },
  { wave: 6, count: 500, enemies: ["Масирана вълна"], boss: null },
  { wave: 7, count: 1,   enemies: ["Финален бос при източника"], boss: { id: "abyss_titan", name: "Abyss Titan", hp: 20000000, heightMeters: 80, finalBoss: true } }
];

const BOSS_VICTORY_REWARDS = {
  boss_1_bone_crusher: {
    bossName: "Bone Crusher",
    hp: 2000000,
    rewards: ["1 Random Epic"]
  },
  boss_2_blood_behemoth: {
    bossName: "Blood Behemoth",
    hp: 5000000,
    rewards: ["Epic Chest", "Mount XP"]
  },
  boss_3_abyss_titan: {
    bossName: "Abyss Titan",
    hp: 20000000,
    rewards: ["Legendary Chest", "Mount Skin", "Pet"]
  },
  perfect_defense_bonus: {
    condition: "Нито едно чудовище не стигне крепостта",
    title: "Fortress Savior",
    aura: "Легендарна аура"
  }
};

const FORTRESS_DIFFICULTIES = {
  normal:  { id: "normal",  name: "Normal",  players: 20, endless: false },
  heroic:  { id: "heroic",  name: "Heroic",  players: 40, endless: false },
  mythic:  { id: "mythic",  name: "Mythic",  players: 80, endless: false },
  endless: {
    id: "endless",
    name: "Endless",
    players: "Dynamic",
    endless: true,
    bossEscalation: [
      "Bone Crusher",
      "Blood Behemoth",
      "Abyss Titan",
      "Void Colossus",
      "World Eater",
      "Planet Devourer",
      "Cosmic Leviathan"
    ]
  }
};

const FORTRESS_SPECIAL_EVENTS = {
  intervalMinutes: 10,
  events: [
    { id: "dragon_support", name: "Dragon Support", effect: "Дракон прелита и нанася 300% AoE щети по чудовищата" },
    { id: "titan_cannon",   name: "Titan Cannon",   effect: "От крепостта стреля огромно оръдие" },
    { id: "reinforcements", name: "Reinforcements", effect: "NPC армия се включва в защитата" }
  ]
};

const FORTRESS_ROLE_ABILITIES = {
  engineer: {
    role: "Инженери",
    builds: ["Кули", "Оръдия", "Капани", "Барикади на моста"],
    specialSkills: [
      { name: "Iron Bridge Fortification", effect: "Поставя укрепени барикади, мини и кули на моста" },
      { name: "Gate & Reactor Weld",       effect: "Бързо поправя Titan Gates и защитни съоръжения" }
    ]
  },
  hunter: {
    role: "Ловци",
    specialSkills: [
      { name: "Elite & Shaman Bane", effect: "Повишени щети срещу елити, шамани и катапулти" },
      { name: "Target Beacon",       effect: "Маркира опасна цел за фокус от отряда и кулите" }
    ]
  },
  mage: {
    role: "Магове",
    specialSkills: [
      { name: "Tempest AoE", effect: "Мощни площни удари по вълни от 100 до 500 чудовища" },
      { name: "Frost Snare",   effect: "Забавя настъпващата армия в Dark Valley и Iron Bridge" }
    ]
  },
  titan: {
    role: "Титани",
    specialSkills: [
      { name: "Colossus Intercept", effect: "Спира и задържа босовете (Bone Crusher, Blood Behemoth, Abyss Titan)" },
      { name: "Aegis Stance",       effect: "Устойчивост на тежки босови удари пред портите" }
    ]
  },
  healer: {
    role: "Лечители",
    specialSkills: [
      { name: "Frontline Mend", effect: "Поддържа с лечение съюзниците, инженерите и Титаните на фронта" },
      { name: "Guardian Ward",  effect: "Намалява входящите щети по защитната линия" }
    ]
  }
};

const END_OF_MATCH_SCOREBOARD_METRICS = [
  "Kills",
  "Damage",
  "Healing",
  "Repairs",
  "Structures Built",
  "Boss Damage",
  "Resources Gathered"
];

function evaluateFortressMatch({
  defeatedBosses = [],
  monstersEnteredFortress = 0,
  titanGatesIntact = true
}) {
  const required = ["bone_crusher", "blood_behemoth", "abyss_titan"];
  const allThreeDefeated = required.every((id) => defeatedBosses.includes(id));

  if (!titanGatesIntact || monstersEnteredFortress >= 500) {
    return {
      result: "DEFEAT",
      reason: !titanGatesIntact
        ? "Titan Gates паднаха!"
        : `В крепостта влязоха ${monstersEnteredFortress} чудовища (лимит: 500).`
    };
  }

  if (allThreeDefeated) {
    const perfectDefense = monstersEnteredFortress === 0;
    return {
      result: "VICTORY",
      perfectDefense,
      specialReward: perfectDefense ? BOSS_VICTORY_REWARDS.perfect_defense_bonus : null
    };
  }

  return {
    result: "IN_PROGRESS",
    monstersEnteredFortress,
    defeatedCount: defeatedBosses.length
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_LAST_FORTRESS = {
    FORTRESS_ROUTE_STAGES,
    FORTRESS_WAVES_AND_BOSSES,
    BOSS_VICTORY_REWARDS,
    FORTRESS_DIFFICULTIES,
    FORTRESS_SPECIAL_EVENTS,
    FORTRESS_ROLE_ABILITIES,
    END_OF_MATCH_SCOREBOARD_METRICS,
    evaluateFortressMatch
  };
}
