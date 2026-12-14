// EDSOFTWAREGAME / AETHERIA — Titan War 40v40, King of Titans 20v20, Pilot Ejection & Evolve Titan (2026)

const TITAN_WAR_RESOURCES = [
  "Titan Ore",
  "Void Crystal",
  "Blood Fuel",
  "Astral Energy"
];

const TITAN_WAR_FORGES = [
  { id: "forge_alpha", name: "Forge Alpha", perk: "Ускорява производството на Scout/Siege машини" },
  { id: "forge_beta",  name: "Forge Beta",  perk: "Ускорява ремонта и производството на тежки големи" },
  { id: "forge_omega", name: "Forge Omega", perk: "Отключва ресурси за еволюция до Titan Lord / World Breaker" }
];

const EVOLVE_TITAN_CHAIN = [
  { stage: 1, id: "scout_walker",  name: "Scout Walker",  heightM: 3,  hp: 5000,   crew: 1, cost: 0 },
  { stage: 2, id: "siege_golem",   name: "Siege Golem",   heightM: 8,  hp: 15000,  crew: 2, cost: 150 },
  { stage: 3, id: "titan_crusher", name: "Titan Crusher", heightM: 15, hp: 45000,  crew: 4, cost: 350 },
  { stage: 4, id: "titan_lord",    name: "Titan Lord",    heightM: 28, hp: 110000, crew: 4, cost: 650 },
  { stage: 5, id: "world_breaker", name: "World Breaker", heightM: 50, hp: 250000, crew: 5, cost: 1100 }
];

const BALANCED_WAR_MACHINES = {
  scout_walker: {
    id: "scout_walker",
    name: "Scout Walker",
    heightMeters: 3,
    hp: 5000,
    crew: 1,
    role: "Разузнаване",
    skills: {
      dash: { name: "Dash", pveCd: 8, pvpCd: 10, effect: "Бърз тласък за маневриране" },
      scan: { name: "Scan", pveCd: 14, pvpCd: 16, effect: "Разкрива врагове и прикрити цели" }
    }
  },
  siege_golem: {
    id: "siege_golem",
    name: "Siege Golem",
    heightMeters: 8,
    hp: 15000,
    crew: 2,
    role: "Среден обсаден голем",
    skills: {
      fireball: { name: "Fireball Cannon", pveMult: 2.50, pvpMult: 1.10, pveCd: 5, pvpCd: 6, effect: "Огнен снаряд" },
      mortar:   { name: "Mortar Shot",     pveMult: 4.00, pvpMult: 1.50, pveCd: 20, pvpCd: 25, effect: "Навесен AoE обстрел" }
    }
  },
  titan_crusher: {
    id: "titan_crusher",
    name: "Titan Crusher",
    heightMeters: 15,
    hp: 45000,
    crew: 4,
    role: "Тежък обсаден голем",
    skills: {
      punch: { name: "Titan Punch", pveMult: 5.00, pvpMult: 1.45, pveCd: 10, pvpCd: 12, effect: "Тежък силов удар" },
      slam:  { name: "Ground Slam", pveMult: 8.00, pvpMult: 1.80, pveCd: 45, pvpCd: 55, effect: "Земетръсен удар (силен в PvE, балансиран slow/knock в PvP)" }
    }
  },
  world_breaker: {
    id: "world_breaker",
    name: "World Breaker",
    heightMeters: 50,
    hp: 250000,
    crew: 5,
    role: "Титан (1 на отбор)",
    skills: {
      barrage:      { name: "Hellfire Barrage", pveMult: 10.00, pvpMult: 2.40, pveCd: 30, pvpCd: 45, effect: "Масиран AoE обстрел" },
      siegeLaser:   { name: "Siege Laser",      pveMult: 15.00, pvpMult: 3.50, pveCd: 60, pvpCd: 75, effect: "Пробивен титански лъч" },
      fortressMode: { name: "Fortress Mode",    pveDr: 0.70, pvpDr: 0.45, pveCd: 120, pvpCd: 140, effect: "Намалява входящите щети" }
    }
  }
};

const INFANTRY_OBJECTIVES = [
  { id: "capture_forges",   name: "Превземане на Forge Alpha / Beta / Omega", rewardResources: 120 },
  { id: "gather_nodes",     name: "Добив на Titan Ore, Void Crystal, Blood Fuel и Astral Energy", rewardResources: 90 },
  { id: "repair_and_escort",name: "Ремонт на големи и Титана + охрана на екипажа", rewardResources: 100 },
  { id: "titan_reactor_30m",name: "Битка за TITAN REACTOR на 30-тата минута", rewardResources: 350 }
];

const WAR_MODES = {
  titan_war_40v40: {
    id: "titan_war_40v40",
    name: "TITAN WAR: 40v40 GOLEM BATTLE",
    teamSize: 40,
    lineupPerTeam: {
      infantry: 25,
      mediumMachines: 10,
      heavyGolems: 4,
      titans: 1
    },
    objective: "Унищожаване на противниковия Titan Core",
    dropReactorAtMinute: 30
  },
  king_of_titans_20v20: {
    id: "king_of_titans_20v20",
    name: "KING OF TITANS: 20v20",
    teamSize: 20,
    lineupPerTeam: {
      titans: 1,
      supportAndGatherers: 19
    },
    objective: "Последният оцелял Титан печели",
    dropReactorAtMinute: 20
  },
  cosmic_titan_war_100v100: {
    id: "cosmic_titan_war_100v100",
    name: "COSMIC TITAN WAR: 100v100",
    teamSize: 100,
    mapSizeKm: 5,
    forces: ["Въздушни кораби", "Големи роботи", "Летящи дракони", "Обсадни машини", "Титани"]
  }
};

function triggerPilotEjection(pilotId, machineName) {
  return {
    pilotId,
    previousMachine: machineName,
    status: "ON_FOOT_SURVIVED",
    diedDirectly: false,
    message: `${pilotId} катапултира (Pilot Ejection) от ${machineName} и продължава пеша!`
  };
}

function evolveMachineStage(currentStage, availableResources) {
  const next = EVOLVE_TITAN_CHAIN.find((s) => s.stage === currentStage + 1);
  if (!next) return { evolved: false, reason: "Достигнат е максималният етап World Breaker." };
  if (availableResources < next.cost) {
    return { evolved: false, reason: `Нужни са ${next.cost} ресурса за ${next.name}.` };
  }
  return {
    evolved: true,
    spentResources: next.cost,
    remainingResources: availableResources - next.cost,
    machine: next
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_TITAN_WAR = {
    TITAN_WAR_RESOURCES,
    TITAN_WAR_FORGES,
    EVOLVE_TITAN_CHAIN,
    BALANCED_WAR_MACHINES,
    INFANTRY_OBJECTIVES,
    WAR_MODES,
    triggerPilotEjection,
    evolveMachineStage
  };
}
