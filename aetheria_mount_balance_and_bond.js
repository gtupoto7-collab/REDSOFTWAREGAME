// AETHERIA — PvE/PvP Mount Balance, Combat Lock, Knockdown, Talents & Mount Bond (2026)
// Принцип: Маунтовете не трябва да чупят PvP или да заменят силата на основния клас.

const MOUNT_SPEED_CAPS = {
  common:    1.00, // 100%
  rare:      1.20, // 120%
  epic:      1.40, // 140%
  legendary: 1.60, // 160%
  mythic:    1.80, // 180%
  divine:    2.00  // 200% — максимален таван за да не стане недостижимо за новите играчи
};

const MOUNT_TALENT_TREES = {
  speed:    { id: "speed",    name: "Speed Tree",    focus: "По-бърз",         perRankBonus: { speedAdd: 0.02 } },
  tank:     { id: "tank",     name: "Tank Tree",     focus: "Повече живот",    perRankBonus: { hpMult: 0.08, armorMult: 0.06 } },
  explorer: { id: "explorer", name: "Explorer Tree", focus: "Намира тайни места",perRankBonus: { secretSense: 10 } },
  utility:  { id: "utility",  name: "Utility Tree",  focus: "Носи повече багаж",perRankBonus: { carrySlots: 6 } }
};

const BALANCED_MOUNT_SKILLS = {
  thunder_wolf: {
    baseHp: 5000,
    baseArmor: 450,
    baseStamina: 100,
    pve: {
      leap: { name: "Lightning Leap", rangeMeters: 25, cooldownSec: 12, effect: "Скок 25м" },
      ultimate: { name: "Thunderstorm", damageMult: 3.0, aoe: true, cooldownSec: 60, effect: "300% AoE Damage" }
    },
    pvp: {
      leap: { name: "Lightning Leap", rangeMeters: 15, cooldownSec: 15, effect: "Скок 15м (мобилност)" },
      ultimate: { name: "Thunderstorm", damageMult: 0, slowPercent: 0.30, cooldownSec: 90, effect: "Само забавя враговете с 30%, няма damage" }
    }
  },
  void_panther: {
    baseHp: 6500,
    baseArmor: 520,
    baseStamina: 110,
    pve: {
      leap: { name: "Phase Jump", teleportMeters: 30, cooldownSec: 15, effect: "30м телепорт" },
      ultimate: { name: "Void Cloak", stealthSec: 10, cooldownSec: 75, effect: "10 сек невидимост" }
    },
    pvp: {
      leap: { name: "Phase Jump", teleportMeters: 15, cooldownSec: 25, effect: "15м телепорт" },
      ultimate: { name: "Void Cloak", stealthSec: 3, cooldownSec: 60, effect: "3 сек невидимост" }
    }
  },
  frost_dragon: {
    baseHp: 14000,
    baseArmor: 1100,
    baseStamina: 140,
    isFlying: true,
    pve: {
      active: { name: "Ice Breath", freezeSec: 5, cooldownSec: 16, effect: "Замразява чудовища 5 сек" },
      ultimate: { name: "Blizzard", areaWide: true, cooldownSec: 90, effect: "Буря в цял район" }
    },
    pvp: {
      active: { name: "Ice Breath", freezeSec: 0, slowPercent: 0.25, slowSec: 3, cooldownSec: 20, effect: "Не може да замразява — само 25% забавяне за 3 сек" },
      ultimate: { name: "Blizzard", areaWide: false, slowPercent: 0.20, slowSec: 3, cooldownSec: 120, effect: "Ограничено забавяне без тежък контрол" }
    }
  },
  phoenix: {
    baseHp: 12000,
    baseArmor: 900,
    baseStamina: 130,
    isFlying: true,
    pve: {
      ultimate: { name: "Rebirth", resurrectsPlayer: true, cooldownSec: 1800, effect: "Възкресява играча (30 мин CD)" }
    },
    pvp: {
      ultimate: { name: "Rebirth", allowed: false, blockedModes: ["Arena", "Battleground", "Rated"], effect: "Забранено в PvP / Arena / Battleground / Rated" }
    }
  },
  hot_rod_inferno: {
    baseHp: 10000,
    baseArmor: 1250,
    baseStamina: 120,
    isVehicle: true,
    pve: {
      ultimate: { name: "Nitro Inferno", speedBonus: 3.0, durationSec: 5, cooldownSec: 60, effect: "+300% скорост за 5 сек" }
    },
    pvp: {
      ultimate: { name: "Nitro Inferno", speedBonus: 1.0, durationSec: 3, cooldownSec: 75, effect: "+100% скорост за 3 сек" }
    }
  },
  titan_bike: {
    baseHp: 10000,
    baseArmor: 1200,
    baseStamina: 120,
    isVehicle: true,
    pve: {
      ultimate: { name: "Titan Charge", ramDamage: true, cooldownSec: 45, effect: "Прегазва противници в PvE" }
    },
    pvp: {
      ultimate: { name: "Titan Charge", ramDamage: false, knockbackSmall: true, cooldownSec: 60, effect: "Само леко отблъскване без тежък damage" }
    }
  },
  titan_helicopter: {
    baseHp: 16000,
    baseArmor: 1500,
    baseStamina: 150,
    isFlying: true,
    isHelicopter: true,
    pve: {
      ultimate: { name: "Titan Bombardment", pveOnly: true, cooldownSec: 80, effect: "Маркира зона за атака (само PvE събития)" }
    },
    pvp: {
      allowed: false,
      blockedActions: ["flight_in_combat", "shooting", "bombardment"],
      effect: "В PvP: НЕ МОЖЕ летене по време на битка, стрелба или бомбардировка"
    }
  },
  ancient_dragon: {
    baseHp: 25000,
    baseArmor: 2200,
    baseStamina: 180,
    isFlying: true,
    pve: {
      ultimate: { name: "Ancient Cataclysm", damageMult: 3.5, cooldownSec: 120, effect: "Мощен PvE удар" }
    },
    pvp: {
      flightAllowedOutOfCombat: true,
      combatSkillsDisabled: true,
      effect: "Ограничени бойни умения в PvP — фокус върху придвижване"
    }
  }
};

function createMountBalanceController(mountId, rarity = "epic") {
  const spec = BALANCED_MOUNT_SKILLS[mountId] || BALANCED_MOUNT_SKILLS.thunder_wolf;
  return {
    mountId,
    rarity,
    hp: spec.baseHp,
    maxHp: spec.baseHp,
    armor: spec.baseArmor,
    stamina: spec.baseStamina,
    bondLevel: 1, // Bond Lv1 -> Bond Lv100 (козметични отключвания без директен damage power creep)
    bondXp: 0,
    talentTree: "speed",
    talentPoints: 0,
    combatLockUntil: 0,
    dismountedLockUntil: 0,

    onPlayerHit(nowSec = Math.floor(Date.now() / 1000)) {
      this.combatLockUntil = nowSec + 10; // 10 секунди Combat Mode при удар по играча
      return { combatMode: true, lockSeconds: 10 };
    },

    canSummonOrUseMount(nowSec = Math.floor(Date.now() / 1000), context = { isPvp: false, isFlying: false, isCarOrTele: false }) {
      if (nowSec < this.dismountedLockUntil) {
        return { ok: false, reason: `Dismounted! Не може да призовеш същия маунт още ${this.dismountedLockUntil - nowSec} сек.` };
      }
      const inCombat = nowSec < this.combatLockUntil;
      if (inCombat && (context.isFlying || context.isCarOrTele || spec.isFlying || spec.isVehicle)) {
        return {
          ok: false,
          reason: `Combat Lock (остават ${this.combatLockUntil - nowSec} сек): забранени са летене, хеликоптери, дракони, коли и телепортиращи маунтове.`
        };
      }
      if (context.isPvp && spec.isHelicopter && inCombat) {
        return { ok: false, reason: "В PvP хеликоптерите не могат да летят по време на битка, да стрелят или да бомбардират." };
      }
      return { ok: true };
    },

    takeMountDamage(amount, nowSec = Math.floor(Date.now() / 1000)) {
      const mitigated = Math.max(1, Math.round(amount * (1000 / (1000 + this.armor))));
      this.hp = Math.max(0, this.hp - mitigated);
      if (this.hp === 0) {
        this.dismountedLockUntil = nowSec + 20; // 20 сек преди повторно призоваване на същия маунт
        return { knockedDown: true, dismounted: true, cooldownSec: 20 };
      }
      return { knockedDown: false, hp: this.hp, maxHp: this.maxHp };
    },

    addBondUse(ticks = 1) {
      if (this.bondLevel >= 100) return { bondLevel: 100, leveledUp: false };
      this.bondXp += ticks * 25;
      let leveledUp = false;
      while (this.bondLevel < 100 && this.bondXp >= 100) {
        this.bondXp -= 100;
        this.bondLevel += 1;
        leveledUp = true;
      }
      return {
        bondLevel: this.bondLevel,
        leveledUp,
        cosmeticUnlocks: leveledUp
          ? ["Нови цветове", "Нови анимации", "Нови ефекти", "Нови кожи (без бонус damage)"]
          : []
      };
    },

    getEffectiveSpeedMultiplier() {
      const cap = MOUNT_SPEED_CAPS[this.rarity] || 1.0;
      const speedTalentBonus = this.talentTree === "speed" ? this.talentPoints * 0.02 : 0;
      return Math.min(cap + speedTalentBonus, cap + 0.10);
    },

    getSkillForContext(slot, isPvp = false) {
      const modeBucket = isPvp ? spec.pvp : spec.pve;
      return modeBucket?.[slot] || null;
    }
  };
}

if (typeof window !== "undefined") {
  window.AETHERIA_MOUNT_BALANCE = {
    MOUNT_SPEED_CAPS,
    MOUNT_TALENT_TREES,
    BALANCED_MOUNT_SKILLS,
    createMountBalanceController
  };
}
