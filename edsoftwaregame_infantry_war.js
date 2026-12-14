// EDSOFTWAREGAME / AETHERIA — 40v40 Titan War Infantry Doctrine, Roles XP, Missions & Map Plan (2026)

const INFANTRY_ROLES = {
  engineer: {
    id: "engineer",
    icon: "👷",
    name: "Инженер",
    roleXpKey: "engineering",
    combatFocus: "Нисък директен убийствен потенциал; висок строителен и ремонтен принос",
    canBuild: ["Кули", "Стени", "Барикади", "Ремонтни станции"],
    antiGolemWeapons: ["Harpoon Cannon", "Titan Mine", "EMP Tower"],
    specialAbility: "Ремонт на огромни големи и Титани",
    missions: [
      "Построй 3 защитни постройки или ремонтни станции близо до фронта или завод",
      "Поправи 15 000 HP на големи или Титан",
      "Разположи Harpoon Cannon, Titan Mine или EMP Tower на ключов проход"
    ]
  },

  saboteur: {
    id: "saboteur",
    icon: "🥷",
    name: "Саботьор",
    roleXpKey: "sabotage",
    combatFocus: "Тайна единица за диверсии, пробив на линии и изключване на машини",
    empDisableSeconds: 8,
    demolitionTargets: ["Мостове", "Реактори", "Фабрики"],
    missions: [
      "Взриви вражески мост, реактор или фабричен възел",
      "Изключи вражески голем за 8 секунди с EMP Charge",
      "Прекъсни снабдяването с Ammo, Fuel или Energy към предна линия"
    ]
  },

  scout: {
    id: "scout",
    icon: "🏹",
    name: "Разузнавач",
    roleXpKey: "reconnaissance",
    combatFocus: "Визия, маркиране на цели и координация на артилерия",
    missions: [
      "Маркирай вражески Титан или група големи за артилерията",
      "Открий флангова атака или саботьор преди да достигне базата",
      "Осигури разузнаване около Titan Reactor и Rogue Titan"
    ]
  },

  logistics_miner: {
    id: "logistics_miner",
    icon: "⛏️🚚",
    name: "Добив и логистика",
    roleXpKey: "logistics",
    combatFocus: "Суровини, превземане на заводи и зареждане на големите",
    resources: ["Titan Ore", "Void Crystal", "Astral Core", "Blood Fuel"],
    suppliesRequiredByGolems: ["Ammo", "Fuel", "Energy"],
    missions: [
      "Донеси Titan Ore, Void Crystal, Astral Core или Blood Fuel до базата",
      "Зареди Ammo, Fuel и Energy на голем (без тях Titan Cannon спира)",
      "Превземи Forge Alpha, Forge Beta или Forge Gamma (само пехотата може да превзема)"
    ]
  },

  medic_hunter: {
    id: "medic_hunter",
    icon: "⚕️",
    name: "Лечител и ловец на пилоти",
    roleXpKey: "healing",
    combatFocus: "Repair Beam и елиминиране на катапултирали пилоти",
    missions: [
      "Лекувай големи, машини и пехота с Repair Beam",
      "Хвани и елиминирай катапултирал пилот след падане на голем и вземи ресурсите му",
      "Участвай в контрола на Titan Reactor (+30% Damage) и боя за Rogue Titan"
    ]
  }
};

const FORGE_FACTORIES = [
  { id: "forge_alpha", name: "Forge Alpha", productionBonus: 0.20, infantryOnlyCapture: true },
  { id: "forge_beta",  name: "Forge Beta",  productionBonus: 0.20, infantryOnlyCapture: true },
  { id: "forge_gamma", name: "Forge Gamma", productionBonus: 0.20, infantryOnlyCapture: true }
];

const SPECIAL_WAR_OBJECTS = {
  titanReactor: {
    name: "Titan Reactor",
    controllingTeamBonus: "+30% Damage",
    description: "Контролираният от отбора реактор дава +30% Damage."
  },
  rogueTitan: {
    name: "Rogue Titan",
    spawnTiming: "По средата на битката",
    alignment: "Неутрален бос",
    reward: "Titan Core",
    description: "И двата отбора се бият за неутралния Rogue Titan; наградата е Titan Core."
  }
};

const BATTLEFIELD_HERO_BUFF = {
  name: "Battlefield Hero",
  requiredActions: ["ремонт", "доставки", "защита", "превземане"],
  buffs: {
    hpBonus: 0.10,
    damageBonus: 0.10
  }
};

const WAR_MAP_PLAN = {
  mode: "40v40 TITAN WAR",
  sectors: [
    { zone: "West Base",    feature: "Titan Core A + складове за доставка и ремонт" },
    { zone: "North/South",  feature: "Forge Alpha & Forge Gamma (+20% производство, само пехота)" },
    { zone: "Bridges/Passes", feature: "Мостове и реактори — цели за взривяване от Саботьори" },
    { zone: "Center",       feature: "Forge Beta + Titan Reactor (+30% Damage) + Rogue Titan (Titan Core)" },
    { zone: "East Base",    feature: "Titan Core B + складове за доставка и ремонт" }
  ]
};

function createSoldierProgress(name = "Soldier") {
  return {
    name,
    rolesXp: {
      engineering: 0,
      sabotage: 0,
      reconnaissance: 0,
      logistics: 0,
      defense: 0,
      capture: 0,
      repair: 0,
      healing: 0
    },
    completedHeroPillars: new Set(),
    awardRoleXp(roleKey, amount) {
      if (!(roleKey in this.rolesXp)) return null;
      this.rolesXp[roleKey] += Math.max(0, amount);
      const level = Math.max(1, Math.floor(this.rolesXp[roleKey] / 100) + 1);
      return { roleKey, xp: this.rolesXp[roleKey], level };
    },
    recordHeroAction(pillar) {
      if (BATTLEFIELD_HERO_BUFF.requiredActions.includes(pillar)) {
        this.completedHeroPillars.add(pillar);
      }
      return this.hasBattlefieldHero();
    },
    hasBattlefieldHero() {
      return BATTLEFIELD_HERO_BUFF.requiredActions.every((p) => this.completedHeroPillars.has(p));
    }
  };
}

function captureForge(forgeId, actorType) {
  const forge = FORGE_FACTORIES.find((f) => f.id === forgeId);
  if (!forge) return { ok: false, reason: "Непознат завод." };
  if (actorType !== "infantry") {
    return {
      ok: false,
      reason: `Само пехотата може да превзема ${forge.name}. Големите машини не могат да превземат заводи.`
    };
  }
  return {
    ok: true,
    forge: forge.name,
    bonus: "+20% производство",
    message: `Пехотата превзе ${forge.name} (+20% производство)!`
  };
}

function checkGolemWeaponReadiness(golemState) {
  const hasAmmo = (golemState.ammo || 0) > 0;
  const hasFuel = (golemState.fuel || 0) > 0;
  const hasEnergy = (golemState.energy || 0) > 0;
  return {
    titanCannonOperational: hasAmmo && hasEnergy,
    mobile: hasFuel && hasEnergy,
    missing: [
      !hasAmmo ? "Ammo" : null,
      !hasFuel ? "Fuel" : null,
      !hasEnergy ? "Energy" : null
    ].filter(Boolean)
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_INFANTRY_WAR = {
    INFANTRY_ROLES,
    FORGE_FACTORIES,
    SPECIAL_WAR_OBJECTS,
    BATTLEFIELD_HERO_BUFF,
    WAR_MAP_PLAN,
    createSoldierProgress,
    captureForge,
    checkGolemWeaponReadiness
  };
}
