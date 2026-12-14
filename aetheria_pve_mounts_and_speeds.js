// AETHERIA — Rarity & Speed Table, PvE Values/Cooldowns & 5 New Mounts (2026)

const RARITY_SPEED_TABLE = [
  { rarity: "Common",    speedPct: "100%", speedMult: 1.00, maxSkills: 1, notes: "Базово придвижване" },
  { rarity: "Rare",      speedPct: "120%", speedMult: 1.20, maxSkills: 2, notes: "Леко предимство из зоните" },
  { rarity: "Epic",      speedPct: "140%", speedMult: 1.40, maxSkills: 3, notes: "Пълна мобилност и utility" },
  { rarity: "Legendary", speedPct: "160%", speedMult: 1.60, maxSkills: 4, notes: "Епични PvE механики и превоз" },
  { rarity: "Mythic",    speedPct: "180%", speedMult: 1.80, maxSkills: 5, notes: "Междузонови и групови ефекти" },
  { rarity: "Divine",    speedPct: "200%", speedMult: 2.00, maxSkills: 6, notes: "Твърд таван на скоростта (200%) за баланс" }
];

const PVE_MOUNT_ABILITIES = {
  thunder_wolf: {
    passive:  { name: "Storm Paws",   pveEffect: "+15% движение",              cooldownSec: 0 },
    active:   { name: "Lightning Leap",pveEffect: "Скок 25м",                  cooldownSec: 12 },
    ultimate: { name: "Thunderstorm", pveEffect: "300% AoE Damage",            cooldownSec: 60 }
  },
  void_panther: {
    passive:  { name: "Shadow Step",  pveEffect: "+20% скорост през нощта",     cooldownSec: 0 },
    active:   { name: "Phase Jump",   pveEffect: "30м телепорт",               cooldownSec: 15 },
    ultimate: { name: "Void Cloak",   pveEffect: "10 сек невидимост",          cooldownSec: 75 }
  },
  frost_dragon: {
    passive:  { name: "Frozen Wings", pveEffect: "+30% летене",                cooldownSec: 0 },
    active:   { name: "Ice Breath",   pveEffect: "Замразява чудовища 5 сек",   cooldownSec: 16 },
    ultimate: { name: "Blizzard",     pveEffect: "Буря в цял район",           cooldownSec: 90 }
  },
  phoenix: {
    passive:  { name: "Flame Trail",  pveEffect: "Оставя огън зад себе си",     cooldownSec: 0 },
    active:   { name: "Fire Dive",    pveEffect: "Небесен удар (220% щети)",   cooldownSec: 20 },
    ultimate: { name: "Rebirth",      pveEffect: "Възкресява играча",          cooldownSec: 1800 }
  },
  hot_rod_inferno: {
    passive:  { name: "Hell Engine",  pveEffect: "Не губи скорост",             cooldownSec: 0 },
    active:   { name: "Flame Drift",  pveEffect: "Завой с огнена следа",       cooldownSec: 12 },
    ultimate: { name: "Nitro Inferno",pveEffect: "+300% скорост за 5 сек",       cooldownSec: 60 }
  },
  titan_helicopter: {
    passive:  { name: "Heavy Lift",   pveEffect: "Носи 5 играча",              cooldownSec: 0 },
    active:   { name: "Scan Area",    pveEffect: "Показва врагове и ресурси",  cooldownSec: 18 },
    ultimate: { name: "Titan Bombardment", pveEffect: "Маркира зона за атака (само PvE събития)", cooldownSec: 80 }
  }
};

const EXTRA_5_MOUNTS = {
  crystal_leviathan_stallion: {
    id: "crystal_leviathan_stallion",
    name: "Crystal Leviathan Stallion",
    icon: "💎",
    rarity: "epic",
    category: "Abyssal / Exotic Ground",
    skills: {
      passive:   { name: "Prism Hooves",    pveEffect: "Светлинна диря и +10% регенерация на мана в близост до вода", cooldownSec: 0 },
      active:    { name: "Crystal Surge",   pveEffect: "Ускорение за 4 сек и 140% магически удар по цел", cooldownSec: 18 },
      ultimate:  { name: "Shatter Nova",    pveEffect: "260% AoE кристален взрив срещу чудовища", cooldownSec: 75 },
      evolution: { name: "Aegis Sovereign", pveEffect: "На ниво 50 кристалите усилват щита на маунта с +20%", unlockLevel: 50, cooldownSec: 0 }
    }
  },

  titan_siege_ram: {
    id: "titan_siege_ram",
    name: "Titan Siege Ram",
    icon: "🐏",
    rarity: "legendary",
    category: "Titan Dominion / Siege",
    skills: {
      passive:   { name: "Reinforced Hull", pveEffect: "+25% броня на маунта срещу обсадни и бос удари", cooldownSec: 0 },
      active:    { name: "Battering Rush",  pveEffect: "240% щети при таран срещу чудовища и барикади", cooldownSec: 20 },
      ultimate:  { name: "Seismic Breaker", pveEffect: "350% AoE щети в конус пред маунта и 2 сек зашеметяване на NPC", cooldownSec: 85 },
      evolution: { name: "Colossus Ram",    pveEffect: "На ниво 50 добавя втори парен удар след тарана", unlockLevel: 50, cooldownSec: 0 }
    }
  },

  astral_star_manta: {
    id: "astral_star_manta",
    name: "Astral Star Manta",
    icon: "✨",
    rarity: "mythic",
    category: "Cosmic Expanse / Flying",
    skills: {
      passive:   { name: "Starlight Glide", pveEffect: "Безшумно летене и открива скрити астрални аномалии", cooldownSec: 0 },
      active:    { name: "Nebula Wave",     pveEffect: "190% астрална вълна по врагове и леко лекуване за групата", cooldownSec: 22 },
      ultimate:  { name: "Astral Slipstream", pveEffect: "Създава бърз въздушен поток за съюзници за 8 сек", cooldownSec: 110 },
      evolution: { name: "Celestial Manta", pveEffect: "На ниво 50 разширява радиуса на астралната вълна с +30%", unlockLevel: 50, cooldownSec: 0 }
    }
  },

  clockwork_gyro_spider: {
    id: "clockwork_gyro_spider",
    name: "Clockwork Gyro-Spider",
    icon: "🕷️",
    rarity: "legendary",
    category: "Tech / All-Terrain",
    skills: {
      passive:   { name: "Eight-Leg Grip",  pveEffect: "Катери стръмни склонове и скали без загуба на скорост", cooldownSec: 0 },
      active:    { name: "Shock Web",       pveEffect: "170% щети и забавя NPC врагове с 40% за 4 сек", cooldownSec: 16 },
      ultimate:  { name: "Overclock Swarm", pveEffect: "Призовава 3 мини дрона за 10 сек (120% щети на дрон)", cooldownSec: 90 },
      evolution: { name: "Masterwork Arachnid", pveEffect: "На ниво 50 дроновете получават +25% скорост на атака", unlockLevel: 50, cooldownSec: 0 }
    }
  },

  sovereign_sun_chariot: {
    id: "sovereign_sun_chariot",
    name: "Sovereign Sun Chariot",
    icon: "☀️",
    rarity: "divine",
    category: "Ancient Titan Lands / Divine",
    skills: {
      passive:   { name: "Solar Radiance",  pveEffect: "Осветява тъмни зони и дава +15% към PvE щети на маунта (до тавана на класа)", cooldownSec: 0 },
      active:    { name: "Dawn Lance",      pveEffect: "280% слънчев лъч по цел в PvE", cooldownSec: 18 },
      ultimate:  { name: "Helios Eclipse",  pveEffect: "420% AoE слънчев удар в голям радиус в PvE", cooldownSec: 120 },
      evolution: { name: "First Dawn Chariot", pveEffect: "На ниво 50 добавя златен ореол с леко пулсиращо лечение", unlockLevel: 50, cooldownSec: 0 }
    }
  }
};

function printRaritySpeedTable() {
  console.table(
    RARITY_SPEED_TABLE.map((row) => ({
      Rarity: row.rarity,
      Speed: row.speedPct,
      Skills: row.maxSkills,
      Notes: row.notes
    }))
  );
}

if (typeof window !== "undefined") {
  window.AETHERIA_PVE_MOUNTS = {
    RARITY_SPEED_TABLE,
    PVE_MOUNT_ABILITIES,
    EXTRA_5_MOUNTS,
    printRaritySpeedTable
  };
}
