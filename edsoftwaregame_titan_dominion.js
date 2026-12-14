// EDSOFTWAREGAME / AETHERIA — Titan Dominion War Machines, Machine Levels (1-50), Talents & PvP Modes (2026)

const TITAN_MACHINES = {
  flame_thrower_mk1: {
    id: "flame_thrower_mk1",
    name: "Flame Thrower MK-I",
    roleClass: "Small Siege Golem",
    heightMeters: 3,
    crewMax: 1,
    hp: 5000,
    pvpCapPerTeam: 4,
    skills: [
      { name: "Fire Bolt", type: "Active", pveDamageMult: 1.80, pvpDamageMult: 0.75, cooldownSec: 3, effect: "180% щети" },
      { name: "Flame Burst", type: "AoE", pveDamageMult: 2.50, pvpDamageMult: 0.90, cooldownSec: 15, effect: "AoE 250% щети" }
    ]
  },

  siege_walker_mk2: {
    id: "siege_walker_mk2",
    name: "Siege Walker MK-II",
    roleClass: "Medium Siege Golem",
    heightMeters: 8,
    crewMax: 2,
    hp: 12000,
    pvpCapPerTeam: 3,
    skills: [
      { name: "Titan Cannon", type: "Projectile", pveDamageMult: 3.00, pvpDamageMult: 1.05, cooldownSec: 8, effect: "Огнено кълбо 300% щети" },
      { name: "Rocket Volley", type: "Salvo", rockets: 6, pveDamageMult: 2.60, pvpDamageMult: 0.95, cooldownSec: 25, effect: "6 ракети" }
    ]
  },

  iron_colossus: {
    id: "iron_colossus",
    name: "Iron Colossus",
    roleClass: "Heavy Siege Golem",
    heightMeters: 15,
    crewMax: 4,
    hp: 25000,
    pvpCapPerTeam: 2,
    skills: [
      { name: "Magma Cannon", type: "AoE", pveDamageMult: 4.50, pvpDamageMult: 1.25, cooldownSec: 12, effect: "450% AoE" },
      { name: "Shockwave", type: "CrowdControl", stunSecPvE: 2.5, stunSecPvP: 1.0, cooldownSec: 30, effect: "Зашеметяване" }
    ]
  },

  titan_gyrocopter: {
    id: "titan_gyrocopter",
    name: "Titan Gyrocopter",
    icon: "🚁",
    roleClass: "Flying Machine",
    heightMeters: 5,
    crewMax: 2,
    hp: 9500,
    pvpCapPerTeam: 3,
    skills: [
      { name: "Fireball Launcher", type: "AirAttack", pveDamageMult: 2.20, pvpDamageMult: 0.80, cooldownSec: 4, effect: "220% щети" },
      { name: "Bomb Drop", type: "AirAoE", pveDamageMult: 3.50, pvpDamageMult: 1.00, cooldownSec: 20, effect: "350% щети от въздуха" }
    ]
  },

  sky_fortress: {
    id: "sky_fortress",
    name: "Sky Fortress",
    roleClass: "Flying Siege Citadel",
    heightMeters: 35,
    crewMax: 20,
    hp: 180000,
    eventOnlyPvE: true,
    weapons: { cannons: 8, mortars: 4, superWeapon: "Titan Beam" },
    skills: [
      { name: "Broadside Cannons", type: "Siege", cannons: 8, pveDamageMult: 3.20, cooldownSec: 10, effect: "8 оръдия" },
      { name: "Mortar Salvo", type: "Artillery", mortars: 4, pveDamageMult: 4.00, cooldownSec: 22, effect: "4 мортири" },
      { name: "Titan Beam", type: "Beam", pveDamageMult: 12.00, cooldownSec: 90, effect: "Титански лъч за обсадни събития" }
    ]
  },

  assault_mech: {
    id: "assault_mech",
    name: "Assault Mech",
    roleClass: "Mech",
    heightMeters: 4,
    crewMax: 1,
    hp: 8500,
    pvpCapPerTeam: 4,
    skills: [
      { name: "Machine Gun", type: "Rapid", pveDamageMult: 1.60, pvpDamageMult: 0.70, cooldownSec: 2, effect: "Непрекъснат огън" },
      { name: "Missile Barrage", type: "Burst", pveDamageMult: 2.80, pvpDamageMult: 1.00, cooldownSec: 16, effect: "Залп от ракети" },
      { name: "Dash", type: "Mobility", dashMeters: 14, cooldownSec: 8, effect: "Бърз тласък встрани" }
    ]
  },

  titan_mech: {
    id: "titan_mech",
    name: "Titan Mech",
    roleClass: "Heavy Mech",
    heightMeters: 12,
    crewMax: 1,
    hp: 22000,
    pvpCapPerTeam: 2,
    skills: [
      { name: "Plasma Cannon", type: "Heavy", pveDamageMult: 5.00, pvpDamageMult: 1.35, cooldownSec: 14, effect: "500% щети" },
      { name: "Titan Punch", type: "Melee", pveDamageMult: 4.00, pvpDamageMult: 1.20, cooldownSec: 9, effect: "400% силов удар" },
      { name: "Overload", type: "Buff", damageBonusPvE: 0.50, damageBonusPvP: 0.20, durationSec: 10, cooldownSec: 60, effect: "+50% Damage" }
    ]
  },

  world_breaker_mk_omega: {
    id: "world_breaker_mk_omega",
    name: "World Breaker MK-Ω",
    roleClass: "Legendary Siege Behemoth",
    heightMeters: 50,
    crewMax: 10,
    hp: 250000,
    legendary: true,
    pvpCapPerTeam: 1,
    skills: [
      { name: "Hellfire Barrage", type: "AoE", pveDamageMult: 10.00, pvpDamageMult: 1.80, cooldownSec: 60, effect: "1000% AoE" },
      { name: "Titan Laser", type: "Beam", pveDamageMult: 20.00, pvpDamageMult: 2.50, cooldownSec: 120, effect: "2000% Damage" },
      { name: "Fortress Mode", type: "Defense", damageReductionPvE: 0.75, damageReductionPvP: 0.45, durationSec: 12, cooldownSec: 180, effect: "-75% входящи щети" }
    ]
  }
};

const MACHINE_TALENT_TREES = {
  siege_artillery: {
    id: "siege_artillery",
    name: "Siege & Artillery",
    perRank: { weaponDamagePct: 3, splashRadiusPct: 4 }
  },
  armor_reactor: {
    id: "armor_reactor",
    name: "Armor & Reactor",
    perRank: { maxHpPct: 5, damageReductionPct: 2 }
  },
  mobility_thrusters: {
    id: "mobility_thrusters",
    name: "Mobility & Thrusters",
    perRank: { moveSpeedPct: 4, cooldownHastePct: 2 }
  },
  crew_engineering: {
    id: "crew_engineering",
    name: "Crew & Engineering",
    perRank: { repairEfficiencyPct: 6, siegeEventScorePct: 5 }
  }
};

const TITAN_PVP_MODES = {
  mech_arena_10v10: {
    id: "mech_arena_10v10",
    name: "MECH ARENA (10v10)",
    format: "10v10",
    requiresMachine: true,
    classes: [
      { id: "scout",     name: "Scout",     trait: "Бърз" },
      { id: "tank",      name: "Tank",      trait: "Издръжлив" },
      { id: "artillery", name: "Artillery", trait: "Далекобоен" },
      { id: "support",   name: "Support",   trait: "Поправя машини" },
      { id: "titan",     name: "Titan",     trait: "Бавен, но мощен" }
    ]
  },
  colossus_conquest_pvp: {
    id: "colossus_conquest_pvp",
    name: "COLOSSUS CONQUEST (Big Machines PvP)",
    format: "16v16",
    objective: "Превземане на титански кули и разрушаване на вражески големи/мехове",
    balanceRules: [
      "Ограничен брой големи и мехове на отбор спрямо контролните точки",
      "Снижен PvP множител спрямо PvE за да не падат играчи мигновено",
      "Support механиците могат да поправят големите под обстрел"
    ]
  },
  titan_siege_event_100p: {
    id: "titan_siege_event_100p",
    name: "TITAN SIEGE EVENT (100 Играчи)",
    players: 100,
    targetFactory: "Титански завод",
    boss: "Omega Forge Core",
    allowedUnits: ["Танкове", "Големи роботи", "Летящи машини", "Sky Fortress"]
  }
};

function createMachineInstance(machineId, level = 1) {
  const spec = TITAN_MACHINES[machineId] || TITAN_MACHINES.flame_thrower_mk1;
  const clampedLevel = Math.max(1, Math.min(50, Number(level) || 1));
  const talentPoints = Math.floor(clampedLevel / 5);

  return {
    machineId: spec.id,
    name: spec.name,
    level: clampedLevel,
    maxLevel: 50,
    xp: 0,
    talentPoints,
    allocatedTalents: {
      siege_artillery: 0,
      armor_reactor: 0,
      mobility_thrusters: 0,
      crew_engineering: 0
    },
    addXp(amount) {
      if (this.level >= this.maxLevel) return { leveledUp: false, level: this.level };
      this.xp += Math.max(0, amount);
      let leveledUp = false;
      const prevTalentPts = this.talentPoints;
      while (this.level < this.maxLevel && this.xp >= this.level * 400) {
        this.xp -= this.level * 400;
        this.level += 1;
        leveledUp = true;
      }
      this.talentPoints = Math.floor(this.level / 5) - Object.values(this.allocatedTalents).reduce((a, b) => a + b, 0);
      return {
        leveledUp,
        level: this.level,
        newTalentPoints: Math.max(0, Math.floor(this.level / 5) - prevTalentPts)
      };
    },
    investTalent(treeId) {
      if (!MACHINE_TALENT_TREES[treeId] || this.talentPoints <= 0) return false;
      this.allocatedTalents[treeId] += 1;
      this.talentPoints -= 1;
      return true;
    },
    getStats(isPvp = false) {
      const hpTree = this.allocatedTalents.armor_reactor * 0.05;
      const levelHpBonus = (this.level - 1) * 0.02;
      const effectiveHp = Math.round(spec.hp * (1 + levelHpBonus + hpTree));
      const dmgMult = 1 + (this.level - 1) * 0.015 + this.allocatedTalents.siege_artillery * 0.03;
      return {
        hp: effectiveHp,
        crewMax: spec.crewMax,
        heightMeters: spec.heightMeters,
        damageMultiplier: Number(dmgMult.toFixed(3)),
        mode: isPvp ? "PvP" : "PvE"
      };
    }
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_TITAN_DOMINION = {
    TITAN_MACHINES,
    MACHINE_TALENT_TREES,
    TITAN_PVP_MODES,
    createMachineInstance
  };
}
