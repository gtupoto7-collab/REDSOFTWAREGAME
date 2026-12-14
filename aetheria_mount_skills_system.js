// AETHERIA — Mount Skills, Leveling (1-100) & Evolution System (2026)
// Маунтът действа като втори клас герой: Passive, Active, Ultimate и Evolution умения.

const MOUNT_LEVEL_STAGES = [
  { minLevel: 1,   maxLevel: 24,  stage: 1, title: "Awakened" },
  { minLevel: 25,  maxLevel: 49,  stage: 2, title: "Ascendant" },
  { minLevel: 50,  maxLevel: 74,  stage: 3, title: "Apex / Evolution" },
  { minLevel: 75,  maxLevel: 99,  stage: 4, title: "Primordial" },
  { minLevel: 100, maxLevel: 100, stage: 5, title: "Godform" }
];

const RARITY_SKILL_SLOTS = {
  common:    { rarity: "Common",    maxSkills: 1 },
  rare:      { rarity: "Rare",      maxSkills: 2 },
  epic:      { rarity: "Epic",      maxSkills: 3 },
  legendary: { rarity: "Legendary", maxSkills: 4 },
  mythic:    { rarity: "Mythic",    maxSkills: 5 },
  divine:    { rarity: "Divine",    maxSkills: 6 }
};

const MOUNT_PROFILES = {
  thunder_wolf: {
    id: "thunder_wolf",
    name: "Thunder Wolf",
    icon: "⚡",
    rarity: "epic",
    levelLine: {
      1:   "Thunder Wolf",
      25:  "Storm Wolf",
      50:  "Thunder Alpha",
      75:  "Tempest Beast",
      100: "God Wolf"
    },
    skills: {
      passive: {
        name: "Storm Paws",
        description: "+15% движение",
        moveSpeedBonus: 0.15,
        cooldownSec: 0
      },
      active: {
        name: "Lightning Leap",
        description: "Скок 20 метра",
        rangeMeters: 20,
        cooldownSec: 15
      },
      ultimate: {
        name: "Thunderstorm",
        description: "Електрическа буря",
        cooldownSec: 60
      },
      evolution: {
        name: "Storm Alpha",
        unlockLevel: 50,
        description: "Еволюция на ниво 50 към Storm Alpha / Thunder Alpha",
        cooldownSec: 0
      }
    }
  },

  void_panther: {
    id: "void_panther",
    name: "Void Panther",
    icon: "🌌",
    rarity: "epic",
    levelLine: {
      1:   "Void Panther",
      25:  "Umbral Stalker",
      50:  "Nightmare Panther",
      75:  "Rift Predator",
      100: "Abyss Sovereign"
    },
    skills: {
      passive: {
        name: "Shadow Step",
        description: "+20% скорост през нощта",
        nightSpeedBonus: 0.20,
        cooldownSec: 0
      },
      active: {
        name: "Phase Jump",
        description: "Телепортация 30 метра",
        teleportMeters: 30,
        cooldownSec: 18
      },
      ultimate: {
        name: "Void Cloak",
        description: "Невидимост 10 сек",
        durationSec: 10,
        cooldownSec: 75
      },
      evolution: {
        name: "Nightmare Panther",
        unlockLevel: 50,
        description: "Еволюция в Nightmare Panther",
        cooldownSec: 0
      }
    }
  },

  frost_dragon: {
    id: "frost_dragon",
    name: "Frost Dragon",
    icon: "❄️",
    rarity: "legendary",
    levelLine: {
      1:   "Frost Drakelet",
      25:  "Frost Dragon",
      50:  "Glacier Wyrm",
      75:  "Rime Sovereign",
      100: "Eternal Frost Dragon"
    },
    skills: {
      passive: {
        name: "Frozen Wings",
        description: "+30% летене",
        flightSpeedBonus: 0.30,
        cooldownSec: 0
      },
      active: {
        name: "Ice Breath",
        description: "Замразява врагове",
        cooldownSec: 16
      },
      ultimate: {
        name: "Blizzard",
        description: "Буря в цял район",
        cooldownSec: 90
      },
      evolution: {
        name: "Glacier Wyrm",
        unlockLevel: 50,
        description: "Ледена еволюция на ниво 50",
        cooldownSec: 0
      }
    }
  },

  phoenix: {
    id: "phoenix",
    name: "Phoenix",
    icon: "🔥",
    rarity: "legendary",
    levelLine: {
      1:   "Ember Chick",
      25:  "Ash Phoenix",
      50:  "Phoenix",
      75:  "Solar Seraph",
      100: "Immortal Sunbird"
    },
    skills: {
      passive: {
        name: "Flame Trail",
        description: "Оставя огън зад себе си",
        cooldownSec: 0
      },
      active: {
        name: "Fire Dive",
        description: "Небесен удар",
        cooldownSec: 20
      },
      ultimate: {
        name: "Rebirth",
        description: "Възкресява играча",
        cooldownSec: 1800 // 30 минути
      },
      evolution: {
        name: "Solar Seraph",
        unlockLevel: 50,
        description: "Огнена еволюция на ниво 50",
        cooldownSec: 0
      }
    }
  },

  cosmic_dragon: {
    id: "cosmic_dragon",
    name: "Cosmic Dragon",
    icon: "🌠",
    rarity: "mythic",
    levelLine: {
      1:   "Starhatchling",
      25:  "Nebula Drake",
      50:  "Cosmic Dragon",
      75:  "Astral Leviathan",
      100: "Celestial Starlord"
    },
    skills: {
      passive: {
        name: "Star Navigation",
        description: "Показва тайни места",
        cooldownSec: 0
      },
      active: {
        name: "Warp Flight",
        description: "Мигновено пътуване",
        cooldownSec: 25
      },
      ultimate: {
        name: "Cosmic Gate",
        description: "Отваря портал за партията",
        cooldownSec: 120
      },
      evolution: {
        name: "Astral Leviathan",
        unlockLevel: 50,
        description: "Космическа еволюция на ниво 50",
        cooldownSec: 0
      }
    }
  },

  titan_motorcycle: {
    id: "titan_motorcycle",
    name: "Titan Motorcycle",
    icon: "🏍️",
    rarity: "legendary",
    levelLine: {
      1:   "Scrap Bike",
      25:  "Titan Motorcycle",
      50:  "Overdrive Chopper",
      75:  "Forge Crusher",
      100: "Apex Titan Cycle"
    },
    skills: {
      passive: {
        name: "Overclock",
        description: "+40% скорост по пътища",
        roadSpeedBonus: 0.40,
        cooldownSec: 0
      },
      active: {
        name: "Turbo Boost",
        description: "3 секунди ускорение",
        durationSec: 3,
        cooldownSec: 14
      },
      ultimate: {
        name: "Titan Charge",
        description: "Прегазва противници",
        cooldownSec: 45
      },
      evolution: {
        name: "Forge Crusher",
        unlockLevel: 50,
        description: "Механична еволюция на ниво 50",
        cooldownSec: 0
      }
    }
  },

  hot_rod_inferno: {
    id: "hot_rod_inferno",
    name: "Hot Rod Inferno",
    icon: "🚗",
    rarity: "legendary",
    levelLine: {
      1:   "Garage Coupe",
      25:  "Street Hot Rod",
      50:  "Hot Rod Inferno",
      75:  "Hellfire Interceptor",
      100: "Infernal Overlord V8"
    },
    skills: {
      passive: {
        name: "Hell Engine",
        description: "Не губи скорост",
        noSpeedLoss: true,
        cooldownSec: 0
      },
      active: {
        name: "Flame Drift",
        description: "Завой с огнена следа",
        cooldownSec: 12
      },
      ultimate: {
        name: "Nitro Inferno",
        description: "+300% скорост за 5 секунди",
        speedMultiplier: 4.0,
        durationSec: 5,
        cooldownSec: 60
      },
      evolution: {
        name: "Hellfire Interceptor",
        unlockLevel: 50,
        description: "Инфернална еволюция на ниво 50",
        cooldownSec: 0
      }
    }
  },

  rocket_scooter: {
    id: "rocket_scooter",
    name: "Rocket Scooter",
    icon: "🛴",
    rarity: "rare",
    levelLine: {
      1:   "Kick Scooter",
      25:  "Rocket Scooter",
      50:  "Jet Thruster Scooter",
      75:  "Rooftop Striker",
      100: "Hypervolt Glider"
    },
    skills: {
      passive: {
        name: "Urban Rider",
        description: "Малък размер за тесни пространства",
        smallHitbox: true,
        cooldownSec: 0
      },
      active: {
        name: "Rocket Jump",
        description: "Скок върху покриви",
        cooldownSec: 10
      },
      ultimate: {
        name: "Hyperspeed",
        description: "10 секунди суперскорост",
        durationSec: 10,
        cooldownSec: 50
      },
      evolution: {
        name: "Jet Thruster Scooter",
        unlockLevel: 50,
        description: "Реактивна еволюция на ниво 50",
        cooldownSec: 0
      }
    }
  },

  titan_helicopter: {
    id: "titan_helicopter",
    name: "Titan Helicopter",
    icon: "🚁",
    rarity: "mythic",
    levelLine: {
      1:   "Scout Gyro",
      25:  "Assault Chopper",
      50:  "Titan Helicopter",
      75:  "Siege Gunship",
      100: "Citadel Skycarrier"
    },
    skills: {
      passive: {
        name: "Heavy Lift",
        description: "Носи 5 играча",
        passengerCapacity: 5,
        cooldownSec: 0
      },
      active: {
        name: "Scan Area",
        description: "Показва врагове",
        cooldownSec: 18
      },
      ultimate: {
        name: "Titan Bombardment",
        description: "Маркира зона за атака (само PvE събития)",
        pveOnly: true,
        cooldownSec: 80
      },
      evolution: {
        name: "Siege Gunship",
        unlockLevel: 50,
        description: "Бойна еволюция на ниво 50",
        cooldownSec: 0
      }
    }
  },

  magic_carpet: {
    id: "magic_carpet",
    name: "Magic Carpet",
    icon: "🪄",
    rarity: "epic",
    levelLine: {
      1:   "Woven Rug",
      25:  "Magic Carpet",
      50:  "Dune Weaver",
      75:  "Astral Tapestry",
      100: "Sovereign Flying Palace"
    },
    skills: {
      passive: {
        name: "Levitate Over Water",
        description: "Левитира над вода",
        hoversOverWater: true,
        cooldownSec: 0
      },
      active: {
        name: "Sand Wind",
        description: "Ускорение",
        cooldownSec: 12
      },
      ultimate: {
        name: "Flying Palace",
        description: "Извиква малка летяща платформа за групата",
        cooldownSec: 90
      },
      evolution: {
        name: "Dune Weaver",
        unlockLevel: 50,
        description: "Магическа еволюция на ниво 50",
        cooldownSec: 0
      }
    }
  },

  throne_of_the_first_god: {
    id: "throne_of_the_first_god",
    name: "Throne of the First God",
    icon: "👑",
    rarity: "divine",
    levelLine: {
      1:   "Starlit Seat",
      25:  "Celestial Throne",
      50:  "Sovereign Seat",
      75:  "Primordial Throne",
      100: "Throne of the First God"
    },
    skills: {
      passive: {
        name: "Divine Stride",
        description: "+50% движение и плаващ трон със звезди около него",
        moveSpeedBonus: 0.50,
        starOrbit: true,
        cooldownSec: 0
      },
      activeFlight: {
        name: "Divine Flight",
        description: "Летене в небесата",
        cooldownSec: 0
      },
      activeTeleport: {
        name: "Divine Teleport",
        description: "Телепорт",
        cooldownSec: 20
      },
      activePortal: {
        name: "Divine Portal",
        description: "Портал",
        cooldownSec: 60
      },
      ultimate: {
        name: "Personal Island",
        description: "Призовава личен остров",
        cooldownSec: 300
      },
      divineAura: {
        name: "Primordial Starhalo",
        description: "Divine статус — плаващ трон със звезди около него",
        cooldownSec: 0
      }
    }
  }
};

function getMountFormByLevel(mountProfile, level) {
  const clamped = Math.max(1, Math.min(100, Number(level) || 1));
  const milestones = [100, 75, 50, 25, 1];
  for (const m of milestones) {
    if (clamped >= m && mountProfile.levelLine[m]) {
      return { level: clamped, milestone: m, formName: mountProfile.levelLine[m] };
    }
  }
  return { level: clamped, milestone: 1, formName: mountProfile.name };
}

function getMountSkillSet(mountId, level = 1) {
  const profile = MOUNT_PROFILES[mountId];
  if (!profile) return null;
  const slotRule = RARITY_SKILL_SLOTS[profile.rarity] || RARITY_SKILL_SLOTS.common;
  const form = getMountFormByLevel(profile, level);
  const allSkills = Object.entries(profile.skills).map(([slotKey, skill]) => ({
    slotKey,
    ...skill,
    unlocked: !(skill.unlockLevel && form.level < skill.unlockLevel)
  }));

  return {
    mountId: profile.id,
    icon: profile.icon,
    rarity: profile.rarity,
    rarityName: slotRule.rarity,
    maxSkillsByRarity: slotRule.maxSkills,
    form,
    skills: allSkills
  };
}

function createMountCompanion(mountId, startLevel = 1) {
  const profile = MOUNT_PROFILES[mountId];
  if (!profile) return null;
  return {
    mountId: profile.id,
    level: Math.max(1, Math.min(100, startLevel)),
    xp: 0,
    cooldowns: {},
    gainXp(amount) {
      if (this.level >= 100) return { leveledUp: false, level: this.level };
      this.xp += Math.max(0, amount);
      let leveledUp = false;
      while (this.level < 100 && this.xp >= this.level * 100) {
        this.xp -= this.level * 100;
        this.level += 1;
        leveledUp = true;
      }
      return {
        leveledUp,
        level: this.level,
        form: getMountFormByLevel(profile, this.level)
      };
    },
    useSkill(slotKey, nowSec = Math.floor(Date.now() / 1000)) {
      const skill = profile.skills[slotKey];
      if (!skill) return { ok: false, reason: "Няма такова умение." };
      if (skill.unlockLevel && this.level < skill.unlockLevel) {
        return { ok: false, reason: `Изисква маунт ниво ${skill.unlockLevel} (${skill.name}).` };
      }
      const readyAt = this.cooldowns[slotKey] || 0;
      if (nowSec < readyAt) {
        return { ok: false, reason: `Cooldown: остават ${readyAt - nowSec} сек.` };
      }
      if (skill.cooldownSec > 0) {
        this.cooldowns[slotKey] = nowSec + skill.cooldownSec;
      }
      return {
        ok: true,
        mount: getMountFormByLevel(profile, this.level).formName,
        skill
      };
    }
  };
}

if (typeof window !== "undefined") {
  window.AETHERIA_MOUNT_SKILLS = {
    MOUNT_LEVEL_STAGES,
    RARITY_SKILL_SLOTS,
    MOUNT_PROFILES,
    getMountFormByLevel,
    getMountSkillSet,
    createMountCompanion
  };
}
