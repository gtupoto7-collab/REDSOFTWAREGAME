// AETHERIA — Balanced Mounts, 5 New Mounts, Level Milestones (1-100) & Bond System (2026)

const MOUNT_RARITY_SPEEDS = {
  common:    { label: "Common",    baseSpeed: 1.00, capSpeed: 1.05 },
  rare:      { label: "Rare",      baseSpeed: 1.20, capSpeed: 1.25 },
  epic:      { label: "Epic",      baseSpeed: 1.40, capSpeed: 1.45 },
  legendary: { label: "Legendary", baseSpeed: 1.60, capSpeed: 1.65 },
  mythic:    { label: "Mythic",    baseSpeed: 1.80, capSpeed: 1.85 },
  divine:    { label: "Divine",    baseSpeed: 2.00, capSpeed: 2.00 }
};

const MOUNT_LEVEL_MILESTONES = [
  { level: 1,   reward: "Base Form",      speedBonus: 0.00, cosmetic: "Начален облик" },
  { level: 10,  reward: "+5% speed",      speedBonus: 0.05, cosmetic: "Ускорение +5%" },
  { level: 25,  reward: "New Skin",       speedBonus: 0.05, cosmetic: "Нов скин" },
  { level: 50,  reward: "New Effect",     speedBonus: 0.05, cosmetic: "Нов визуален ефект" },
  { level: 75,  reward: "New Animation",  speedBonus: 0.05, cosmetic: "Нова анимация" },
  { level: 100, reward: "Ascended Form",  speedBonus: 0.05, cosmetic: "Ascended форма" }
];

const MOUNT_BOND_MILESTONES = [
  { bond: 1,   unlocks: ["Начална връзка"] },
  { bond: 10,  unlocks: ["Брони за маунта (Lv.10)"] },
  { bond: 25,  unlocks: ["Нови цветове"] },
  { bond: 50,  unlocks: ["Нови частици"] },
  { bond: 75,  unlocks: ["Нови брони и акценти"] },
  { bond: 100, unlocks: ["Титли", "Пълен козметичен арсенал (без бонус DPS)"] }
];

const BALANCED_MOUNTS_V2 = {
  sovereign_sun_chariot: {
    id: "sovereign_sun_chariot",
    name: "Sovereign Sun Chariot",
    icon: "☀️👑",
    rarity: "divine",
    hp: 18000,
    armor: 1600,
    skills: {
      rally: {
        name: "Sunburst Rally",
        movementBonus: 0.10,
        attackSpeedBonus: 0.05,
        durationSec: 10,
        cooldownSec: 120,
        effect: "+10% Movement и +5% Attack Speed за 10 сек (120s CD)"
      },
      aoe: {
        name: "Solar Wave",
        damageMult: 1.80,
        cooldownSec: 25,
        effect: "180% AoE Damage (намалено от 280% за баланс)"
      }
    }
  },

  titan_siege_ram: {
    id: "titan_siege_ram",
    name: "Titan Siege Ram",
    icon: "🐏",
    rarity: "legendary",
    hp: 16500,
    armor: 1500,
    skills: {
      hornBreaker: {
        name: "Horn Breaker",
        damageMult: 2.20,
        cooldownSec: 22,
        effect: "220% удар (22s CD)"
      },
      seismicQuake: {
        name: "Seismic Quake",
        aoeDamageMult: 2.00,
        stunSec: 1.5,
        cooldownSec: 90,
        effect: "200% AoE и 1.5 сек зашеметяване (90s CD)"
      }
    }
  },

  astral_star_manta: {
    id: "astral_star_manta",
    name: "Astral Star Manta",
    icon: "✨",
    rarity: "mythic",
    hp: 15000,
    armor: 1100,
    skills: {
      starPulse: {
        name: "Astral Tide",
        aoeDamageMult: 2.40,
        healMaxHpPercent: 0.06,
        cooldownSec: 120,
        effect: "240% AoE и 6% Max HP лечение (120s CD)"
      }
    }
  },

  void_leviathan: {
    id: "void_leviathan",
    name: "Void Leviathan",
    icon: "🌌",
    rarity: "mythic",
    hp: 18000,
    armor: 1350,
    skills: {
      passive: {
        name: "Void Drift",
        speedBonus: 0.25,
        cooldownSec: 0,
        effect: "+25% Speed"
      },
      active: {
        name: "Abyss Dive",
        damageMult: 2.50,
        cooldownSec: 18,
        effect: "250% damage (18s CD)"
      },
      ultimate: {
        name: "Black Tide",
        aoeDamageMult: 3.50,
        cooldownSec: 120,
        effect: "350% AoE (120s CD)"
      }
    }
  },

  nightmare_wyvern: {
    id: "nightmare_wyvern",
    name: "Nightmare Wyvern",
    icon: "🦇",
    rarity: "epic",
    hp: 13500,
    armor: 950,
    skills: {
      passive: {
        name: "Fear Presence",
        cooldownSec: 0,
        effect: "Аура на ужас край маунта"
      },
      active: {
        name: "Shadow Scream",
        fearSec: 6,
        cooldownSec: 40,
        effect: "Страх на чудовища за 6 сек (40s CD)"
      },
      ultimate: {
        name: "Nightmare Storm",
        damageMult: 2.80,
        cooldownSec: 90,
        effect: "280% damage (90s CD)"
      }
    }
  },

  titan_beetle: {
    id: "titan_beetle",
    name: "Titan Beetle",
    icon: "🪲",
    rarity: "legendary",
    hp: 17500,
    armor: 1650,
    skills: {
      passive: {
        name: "Living Armor",
        armorBonus: 0.35,
        cooldownSec: 0,
        effect: "+35% Armor"
      },
      active: {
        name: "Shell Charge",
        damageMult: 1.80,
        cooldownSec: 15,
        effect: "180% damage (15s CD)"
      },
      ultimate: {
        name: "Titan Fortress",
        damageReduction: 0.30,
        durationSec: 8,
        cooldownSec: 100,
        effect: "-30% incoming damage за 8 сек (100s CD)"
      }
    }
  },

  cosmic_whale: {
    id: "cosmic_whale",
    name: "Cosmic Whale",
    icon: "🌌🐋",
    rarity: "divine",
    hp: 25000,
    armor: 1900,
    skills: {
      passive: {
        name: "Star Navigation",
        cooldownSec: 0,
        effect: "Вижда тайни зони"
      },
      active: {
        name: "Nebula Jump",
        teleportMeters: 50,
        cooldownSec: 20,
        effect: "Телепорт 50м (20s CD)"
      },
      ultimate: {
        name: "Astral Migration",
        groupTeleport: true,
        cooldownSec: 1800,
        effect: "Цялата група се телепортира (30 мин CD)"
      }
    }
  },

  flying_dutchman: {
    id: "flying_dutchman",
    name: "Flying Dutchman",
    icon: "👻🚢",
    rarity: "mythic",
    hp: 21000,
    armor: 1450,
    skills: {
      passive: {
        name: "Ghost Winds",
        speedBonus: 0.20,
        cooldownSec: 0,
        effect: "+20% Speed"
      },
      active: {
        name: "Phantom Dash",
        cooldownSec: 25,
        effect: "Призрачен тласък (25s CD)"
      },
      ultimate: {
        name: "Call of the Dead",
        durationSec: 20,
        cooldownSec: 120,
        effect: "Призовава NPC екипаж за 20 сек (120s CD)"
      }
    }
  }
};

function computeMountSpeed(mountId, mountLevel = 1, extraBonus = 0) {
  const mount = BALANCED_MOUNTS_V2[mountId];
  const rarityCfg = MOUNT_RARITY_SPEEDS[mount?.rarity] || MOUNT_RARITY_SPEEDS.common;
  const levelSpeed = mountLevel >= 10 ? 0.05 : 0;
  const raw = rarityCfg.baseSpeed + levelSpeed + extraBonus;
  return Math.min(rarityCfg.capSpeed, Number(raw.toFixed(2)));
}

function getUnlockedBondPerks(bondLevel) {
  const clamped = Math.max(1, Math.min(100, Number(bondLevel) || 1));
  return MOUNT_BOND_MILESTONES
    .filter((m) => clamped >= m.bond)
    .flatMap((m) => m.unlocks);
}

if (typeof window !== "undefined") {
  window.AETHERIA_MOUNTS_V2 = {
    MOUNT_RARITY_SPEEDS,
    MOUNT_LEVEL_MILESTONES,
    MOUNT_BOND_MILESTONES,
    BALANCED_MOUNTS_V2,
    computeMountSpeed,
    getUnlockedBondPerks
  };
}
