// AETHERIA — Mount Level Progression (1-100), Bond Ranks (I-VII), Mastery & Hard Caps (2026)

const MOUNT_BALANCE_CAPS = {
  maxSpeedBonus:   0.20, // +20%
  maxHpBonus:      0.15, // +15%
  maxArmorBonus:   0.10, // +10%
  maxStaminaBonus: 0.15  // +15%
};

const MOUNT_LEVEL_PROGRESSION = [
  { level: 1,   xpNeeded: 0,      bonus: "Базов маунт",     unlock: "Призоваване",        speed: 0.00, hp: 0.00, armor: 0.00, stamina: 0.00 },
  { level: 5,   xpNeeded: 500,    bonus: "+2% скорост",      unlock: "Нов цвят",           speed: 0.02, hp: 0.00, armor: 0.00, stamina: 0.00 },
  { level: 10,  xpNeeded: 1500,   bonus: "+5% скорост",      unlock: "Bond Rank I",        speed: 0.05, hp: 0.00, armor: 0.00, stamina: 0.00 },
  { level: 15,  xpNeeded: 3000,   bonus: "+2% HP",           unlock: "Нова анимация",      speed: 0.00, hp: 0.02, armor: 0.00, stamina: 0.00 },
  { level: 20,  xpNeeded: 5000,   bonus: "+5% Stamina",      unlock: "Trail Effect I",     speed: 0.00, hp: 0.00, armor: 0.00, stamina: 0.05 },
  { level: 25,  xpNeeded: 8000,   bonus: "+5% скорост",      unlock: "Skin Slot I",        speed: 0.05, hp: 0.00, armor: 0.00, stamina: 0.00 },
  { level: 30,  xpNeeded: 12000,  bonus: "+3% HP",           unlock: "Ново седло",         speed: 0.00, hp: 0.03, armor: 0.00, stamina: 0.00 },
  { level: 35,  xpNeeded: 17000,  bonus: "+1% Armor",        unlock: "Mount Emote",        speed: 0.00, hp: 0.00, armor: 0.01, stamina: 0.00 },
  { level: 40,  xpNeeded: 23000,  bonus: "+5% Stamina",      unlock: "Trail Effect II",    speed: 0.00, hp: 0.00, armor: 0.00, stamina: 0.05 },
  { level: 45,  xpNeeded: 30000,  bonus: "+3% HP",           unlock: "Bond Rank II",       speed: 0.00, hp: 0.03, armor: 0.00, stamina: 0.00 },
  { level: 50,  xpNeeded: 40000,  bonus: "Evolution I",      unlock: "Epic Aura",          speed: 0.00, hp: 0.00, armor: 0.00, stamina: 0.00 },
  { level: 55,  xpNeeded: 52000,  bonus: "+5% скорост",      unlock: "Hero Pose",          speed: 0.05, hp: 0.00, armor: 0.00, stamina: 0.00 },
  { level: 60,  xpNeeded: 66000,  bonus: "+5% Stamina",      unlock: "Skin Slot II",       speed: 0.00, hp: 0.00, armor: 0.00, stamina: 0.05 },
  { level: 65,  xpNeeded: 82000,  bonus: "+2% HP",           unlock: "Armor Visual",       speed: 0.00, hp: 0.02, armor: 0.00, stamina: 0.00 },
  { level: 70,  xpNeeded: 100000, bonus: "+2% Armor",        unlock: "Mount Banner",       speed: 0.00, hp: 0.00, armor: 0.02, stamina: 0.00 },
  { level: 75,  xpNeeded: 120000, bonus: "Evolution II",     unlock: "Bond Rank III",      speed: 0.00, hp: 0.00, armor: 0.00, stamina: 0.00 },
  { level: 80,  xpNeeded: 145000, bonus: "+5% скорост",      unlock: "Mythic Effect",      speed: 0.05, hp: 0.00, armor: 0.00, stamina: 0.00 },
  { level: 85,  xpNeeded: 175000, bonus: "+3% HP",           unlock: "Legendary Saddle",   speed: 0.00, hp: 0.03, armor: 0.00, stamina: 0.00 },
  { level: 90,  xpNeeded: 210000, bonus: "+3% Armor",        unlock: "Special Animation",  speed: 0.00, hp: 0.00, armor: 0.03, stamina: 0.00 },
  { level: 95,  xpNeeded: 250000, bonus: "+5% Stamina",      unlock: "Ascension Quest",    speed: 0.00, hp: 0.00, armor: 0.00, stamina: 0.05 },
  { level: 100, xpNeeded: 300000, bonus: "Ascended Form",    unlock: "Divine Visual",      speed: 0.00, hp: 0.02, armor: 0.04, stamina: 0.00 }
];

const BOND_RANKS = [
  { rank: "I",   hoursRequired: 10,   reward: "Специален цвят" },
  { rank: "II",  hoursRequired: 25,   reward: "Следи по земята" },
  { rank: "III", hoursRequired: 50,   reward: "Аура" },
  { rank: "IV",  hoursRequired: 100,  reward: "Уникална броня" },
  { rank: "V",   hoursRequired: 200,  reward: "Име на маунта" },
  { rank: "VI",  hoursRequired: 500,  reward: "Mythic форма" },
  { rank: "VII", hoursRequired: 1000, reward: "Divine форма" }
];

const MOUNT_MASTERY_TIERS = [
  { title: "Novice",            minLevel: 1,   perk: "Начално майсторство" },
  { title: "Rider",             minLevel: 20,  perk: "+2% скорост" },
  { title: "Veteran Rider",     minLevel: 40,  perk: "+3% Stamina" },
  { title: "Elite Rider",       minLevel: 60,  perk: "Нов ефект" },
  { title: "Master Rider",      minLevel: 80,  perk: "Специален скин" },
  { title: "Grandmaster Rider", minLevel: 100, perk: "Легендарна титла (напр. Grandmaster of Thunder Wolves)" }
];

const MOUNT_STAGES_EXAMPLE = {
  thunder_wolf: {
    baseName: "Thunder Wolves",
    baseHp: 5000,
    stages: {
      1:   { icon: "🐺",     name: "Thunder Wolf",      details: ["5000 HP", "Lightning Leap"] },
      25:  { icon: "🐺⚡",   name: "Storm Wolf",        details: ["+5% скорост", "Синя електрическа аура"] },
      50:  { icon: "🐺⚡🌩️", name: "Alpha Storm Wolf",  details: ["Нов модел", "По-голям размер", "Storm Howl"] },
      75:  { icon: "🐺🌩️",  name: "Tempest Beast",     details: ["Мълнии около лапите"] },
      100: { icon: "🐺👑",   name: "God Wolf",          details: ["Легендарна форма", "Уникални ефекти", "Специален skin"] }
    }
  },
  frost_dragon: {
    baseName: "Frost Dragons",
    baseHp: 14000,
    stages: {
      1:   { icon: "🐉",     name: "Frost Dragon",        details: ["Ледена форма"] },
      25:  { icon: "❄️",     name: "Ice Dragon",          details: ["Усилен скреж"] },
      50:  { icon: "❄️👑",   name: "Frost Wyrm",          details: ["Еволюция в леден змей"] },
      75:  { icon: "🌨️",    name: "Ancient Frost Wyrm",  details: ["Древна вихрушка"] },
      100: { icon: "🧊👑",   name: "Eternal Frost King",  details: ["Вечен леден владетел"] }
    }
  }
};

function getMountStage(mountKey, level) {
  const entry = MOUNT_STAGES_EXAMPLE[mountKey];
  if (!entry) return null;
  const clamped = Math.max(1, Math.min(100, Number(level) || 1));
  const milestones = [100, 75, 50, 25, 1];
  for (const m of milestones) {
    if (clamped >= m && entry.stages[m]) return { level: clamped, milestone: m, ...entry.stages[m] };
  }
  return { level: clamped, milestone: 1, ...entry.stages[1] };
}

function getBondRankByHours(hoursRidden) {
  const h = Math.max(0, Number(hoursRidden) || 0);
  let current = null;
  for (const b of BOND_RANKS) {
    if (h >= b.hoursRequired) current = b;
  }
  return current;
}

function getMasteryByLevel(level, mountKey = "thunder_wolf", playerName = "Nikolay") {
  const clamped = Math.max(1, Math.min(100, Number(level) || 1));
  let tier = MOUNT_MASTERY_TIERS[0];
  for (const t of MOUNT_MASTERY_TIERS) {
    if (clamped >= t.minLevel) tier = t;
  }
  const mountName = MOUNT_STAGES_EXAMPLE[mountKey]?.baseName || "Mounts";
  const grandTitle = clamped >= 100 ? `${playerName}, Grandmaster of ${mountName}` : null;
  return { ...tier, grandTitle };
}

function computeCappedMountBonuses(level, mountKey = "thunder_wolf") {
  const clamped = Math.max(1, Math.min(100, Number(level) || 1));
  let rawSpeed = 0;
  let rawHp = 0;
  let rawArmor = 0;
  let rawStamina = 0;

  for (const row of MOUNT_LEVEL_PROGRESSION) {
    if (clamped >= row.level) {
      rawSpeed += row.speed;
      rawHp += row.hp;
      rawArmor += row.armor;
      rawStamina += row.stamina;
    }
  }

  if (clamped >= 20) rawSpeed += 0.02;
  if (clamped >= 40) rawStamina += 0.03;

  return {
    speedBonus:   Math.min(MOUNT_BALANCE_CAPS.maxSpeedBonus,   Number(rawSpeed.toFixed(4))),
    hpBonus:      Math.min(MOUNT_BALANCE_CAPS.maxHpBonus,      Number(rawHp.toFixed(4))),
    armorBonus:   Math.min(MOUNT_BALANCE_CAPS.maxArmorBonus,   Number(rawArmor.toFixed(4))),
    staminaBonus: Math.min(MOUNT_BALANCE_CAPS.maxStaminaBonus, Number(rawStamina.toFixed(4))),
    stage: getMountStage(mountKey, clamped)
  };
}

if (typeof window !== "undefined") {
  window.AETHERIA_MOUNT_PROGRESSION = {
    MOUNT_BALANCE_CAPS,
    MOUNT_LEVEL_PROGRESSION,
    BOND_RANKS,
    MOUNT_MASTERY_TIERS,
    MOUNT_STAGES_EXAMPLE,
    getMountStage,
    getBondRankByHours,
    getMasteryByLevel,
    computeCappedMountBonuses
  };
}
