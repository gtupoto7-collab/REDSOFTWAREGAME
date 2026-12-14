// AETHERIA — Mount Paradise & Companion Catalog (2026)
// Класове (Rarity Tiers): Common -> Rare -> Epic -> Legendary -> Mythic -> Ancient -> Divine

const MOUNT_RARITIES = {
  common:    { tier: 1, name: "Common",    color: "#9ca3af", speedBonus: 0.60, aura: "none" },
  rare:      { tier: 2, name: "Rare",      color: "#38bdf8", speedBonus: 0.80, aura: "subtle" },
  epic:      { tier: 3, name: "Epic",      color: "#a855f7", speedBonus: 1.00, aura: "elemental" },
  legendary: { tier: 4, name: "Legendary", color: "#f97316", speedBonus: 1.25, aura: "infernal_relic" },
  mythic:    { tier: 5, name: "Mythic",    color: "#f43f5e", speedBonus: 1.45, aura: "reality_rift" },
  ancient:   { tier: 6, name: "Ancient",   color: "#facc15", speedBonus: 1.65, aura: "primordial_runes" },
  divine:    { tier: 7, name: "Divine",    color: "#67e8f9", speedBonus: 2.00, aura: "celestial_halo" }
};

const MOUNTS = {
  ground_animals: [
    { id: "black_war_wolf",     name: "Черен боен вълк",     type: "ground", rarity: "common", effect: "Устойчивост в гора и нощ" },
    { id: "frost_mammoth",      name: "Леден мамут",          type: "ground", rarity: "rare",   effect: "Разбива ледени бариери и снежни преспи" },
    { id: "armored_rhino",      name: "Броненосен носорог",   type: "ground", rarity: "rare",   effect: "Таран с отблъскване на цели" },
    { id: "giant_tiger",        name: "Гигантски тигър",      type: "ground", rarity: "rare",   effect: "Бърз спринт и безшумно движение" },
    { id: "sabertooth_lion",    name: "Саблезъб лъв",         type: "ground", rarity: "epic",   effect: "Свиреп скок и критичен бонус при следене" },
    { id: "forest_stag",        name: "Горски елен",          type: "ground", rarity: "common", effect: "Възстановяване на издръжливост в Emerald Wildlands" },
    { id: "void_panther",       name: "Void Пантера",         type: "ground", rarity: "epic",   effect: "Кратък сенчест скок през препятствия" },
    { id: "titan_bison",        name: "Titan Бизон",          type: "ground", rarity: "epic",   effect: "Тежка броня и стабилност при сблъсък" },
    { id: "war_gorilla",        name: "Бойна горила",         type: "ground", rarity: "rare",   effect: "Катерене по скални склонове" },
    { id: "demonic_boar",       name: "Демоничен глиган",     type: "ground", rarity: "rare",   effect: "Ярост при нисък HP на маунта" }
  ],

  ground_exotic: [
    { id: "crystal_stag",       name: "Crystal Stag",         type: "ground", rarity: "epic",      effect: "Оставя светлинни следи" },
    { id: "lava_rhino",         name: "Lava Rhino",           type: "ground", rarity: "legendary", effect: "Тича по лава без щети" },
    { id: "thunder_wolf",       name: "Thunder Wolf",         type: "ground", rarity: "epic",      effect: "Електрически ефекти и дъги при движение" },
    { id: "blood_tiger",        name: "Blood Tiger",          type: "ground", rarity: "legendary", effect: "Червена аура и хищнически пулс" }
  ],

  flying_dragons: [
    { id: "emerald_dragon",     name: "Emerald Dragon",       type: "flying", rarity: "epic",      effect: "Изумруден полет и горски ветрове" },
    { id: "frost_dragon",       name: "Frost Dragon",         type: "flying", rarity: "epic",      effect: "Леден дъх и скреж по крилата" },
    { id: "blood_dragon",       name: "Blood Dragon",         type: "flying", rarity: "legendary", effect: "Пурпурни криле и кървава следа" },
    { id: "void_dragon",        name: "Void Dragon",          type: "flying", rarity: "mythic",    effect: "Пространствени пукнатини в небето" },
    { id: "titan_dragon",       name: "Titan Dragon",         type: "flying", rarity: "ancient",   effect: "Златни бронирани люспи и гръмовен тласък" },
    { id: "astral_dragon",      name: "Astral Dragon",        type: "flying", rarity: "ancient",   effect: "Звезден шлейф и астрална навигация" },
    { id: "cosmic_dragon",      name: "Cosmic Dragon",        type: "flying", rarity: "divine",    effect: "Космическа аура — знак за ветеран на AETHERIA" },
    { id: "nightmare_dragon",   name: "Nightmare Dragon",     type: "flying", rarity: "mythic",    effect: "Сенчести искри и дим от кошмари" },
    { id: "storm_dragon",       name: "Storm Dragon",         type: "flying", rarity: "legendary", effect: "Светкавици около крилата в буря" },
    { id: "ancient_dragon",     name: "Ancient Dragon",       type: "flying", rarity: "ancient",   effect: "Древна аура на първите епохи" }
  ],

  flying_rare: [
    { id: "flying_whale",       name: "Flying Whale",         type: "flying", rarity: "mythic",    effect: "Летящ космически кит с гравитационни вълни" },
    { id: "phoenix",            name: "Phoenix",              type: "flying", rarity: "legendary", effect: "Оставя огнена следа и възпламенява небето" },
    { id: "arcane_manta",       name: "Arcane Manta",         type: "flying", rarity: "epic",      effect: "Летящ скат с плавно плъзгане" },
    { id: "sky_serpent",        name: "Sky Serpent",          type: "flying", rarity: "legendary", effect: "Китайски стил дракон със змийско извиване" },
    { id: "void_ray",           name: "Void Ray",             type: "flying", rarity: "epic",      effect: "Лилав енергиен звяр от бездната" }
  ],

  flying_brooms: [
    { id: "witch_broom",        name: "Witch Broom",          type: "flying", rarity: "rare",      effect: "Много бързо маневриране във въздуха" },
    { id: "frost_broom",        name: "Frost Broom",          type: "flying", rarity: "epic",      effect: "Снежна диря и бърз старт" },
    { id: "blood_broom",        name: "Blood Broom",          type: "flying", rarity: "epic",      effect: "Алена опашка от искри" },
    { id: "void_broom",         name: "Void Broom",           type: "flying", rarity: "legendary", effect: "Светкавична скорост и сенчест шлейф" }
  ],

  flying_carpets: [
    { id: "emerald_carpet",     name: "Emerald Carpet",       type: "flying", rarity: "rare",      effect: "Зелен магически килим с меко реене" },
    { id: "sultan_carpet",      name: "Sultan Carpet",        type: "flying", rarity: "epic",      effect: "Златен килим с кралски пискюли" },
    { id: "astral_carpet",      name: "Astral Carpet",        type: "flying", rarity: "mythic",    effect: "Звезден килим с пулсиращи съзвездия" },
    { id: "void_carpet",        name: "Void Carpet",          type: "flying", rarity: "legendary", effect: "Левитиращ килим с тъмна енергия" }
  ],

  tech_bikes: [
    { id: "hover_bike",         name: "Hover Bike",           type: "tech",   rarity: "epic",      effect: "Футуристичен мотор на въздушна възглавница" },
    { id: "titan_bike",         name: "Titan Bike",           type: "tech",   rarity: "legendary", effect: "Механичен мотор с огромни гуми" },
    { id: "plasma_bike",        name: "Plasma Bike",          type: "tech",   rarity: "mythic",    effect: "Светещ плазмен двигател и неонова диря" },
    { id: "shadow_bike",        name: "Shadow Bike",          type: "tech",   rarity: "legendary", effect: "Черен като Batmobile стелт мотор" }
  ],

  tech_scooters: [
    { id: "rocket_scooter",     name: "Rocket Scooter",       type: "tech",   rarity: "rare",      effect: "Пуска огън при ускорение" },
    { id: "titan_scooter",      name: "Titan Scooter",        type: "tech",   rarity: "epic",      effect: "Механична тротинетка с тежко окачване" },
    { id: "neon_scooter",       name: "Neon Scooter",         type: "tech",   rarity: "rare",      effect: "Киберпънк неонова подсветка" }
  ],

  tech_cars: [
    { id: "hot_rod_inferno",    name: "Hot Rod Inferno",      type: "tech",   rarity: "legendary", effect: "Черен хот-род с червени пламъци и ревящ двигател" },
    { id: "titan_roadster",     name: "Titan Roadster",       type: "tech",   rarity: "mythic",    effect: "Титанска технология и висока скорост по пътищата" },
    { id: "blood_racer",        name: "Blood Racer",          type: "tech",   rarity: "legendary", effect: "Вампирска кола с пурпурни фарове и диря" },
    { id: "void_cruiser",       name: "Void Cruiser",         type: "tech",   rarity: "mythic",    effect: "Левитираща кола над терена" },
    { id: "emerald_jeep",       name: "Emerald Jeep",         type: "tech",   rarity: "rare",      effect: "Офроуд джип за пресечен терен и кал" }
  ],

  tech_helicopters: [
    { id: "gyrocopter_mk1",     name: "Gyrocopter MK1",       type: "air",    rarity: "rare",      effect: "WoW стил жирокоптер за разузнаване" },
    { id: "titan_helicopter",   name: "Titan Helicopter",     type: "air",    rarity: "legendary", effect: "Голям механичен хеликоптер с двоен ротор" },
    { id: "steam_chopper",      name: "Steam Chopper",        type: "air",    rarity: "epic",      effect: "Парен двигател с меден корпус и пара" },
    { id: "void_rotor",         name: "Void Rotor",           type: "air",    rarity: "mythic",    effect: "Летящ чрез магия без обикновен витлов шум" }
  ],

  tech_airships: [
    { id: "titan_zeppelin",     name: "Titan Zeppelin",       type: "ship",   rarity: "ancient",   effect: "Въздушен кораб за до 50 играчи" },
    { id: "emerald_cruiser",    name: "Emerald Cruiser",      type: "ship",   rarity: "legendary", effect: "Гилдийски кораб за междузонови рейдове" },
    { id: "blood_dreadnought",  name: "Blood Dreadnought",    type: "ship",   rarity: "mythic",    effect: "Тежък военен кораб с оръдейни бордове" },
    { id: "astral_ark",         name: "Astral Ark",           type: "ship",   rarity: "divine",    effect: "Луксозен летящ кораб между измеренията" }
  ],

  world_boss_drops: [
    { id: "azrak_mount",        name: "Azrak Mount",          type: "flying", rarity: "legendary", dropChance: 0.01,   source: "World Boss: Azrak" },
    { id: "leviathan_hatchling",name: "Leviathan Hatchling",  type: "flying", rarity: "mythic",    dropChance: 0.005,  source: "World Boss: Leviathan" },
    { id: "kronos_chrono_drake",name: "Kronos Chrono Drake",  type: "flying", rarity: "ancient",   dropChance: 0.002,  source: "World Boss: Kronos" },
    { id: "void_empress_dragon",name: "Void Empress Dragon",  type: "flying", rarity: "ancient",   dropChance: 0.001,  source: "World Boss: Void Empress" },
    { id: "archeon_reality_beast",name:"Archeon Reality Beast",type: "flying", rarity: "divine",    dropChance: 0.0001, source: "World Boss: Archeon" }
  ],

  legendary_endgame: [
    { id: "world_eater_mount",  name: "World Eater Mount",    type: "ground", rarity: "ancient",   effect: "Огромен червей, разтърсващ земята" },
    { id: "titan_colossus",     name: "Titan Colossus",       type: "ground", rarity: "divine",    effect: "Играчът стои върху рамото на мини титан" },
    { id: "reality_glider",     name: "Reality Glider",       type: "flying", rarity: "mythic",    effect: "Криле от чиста енергия" },
    { id: "cosmic_hover_throne",name: "Cosmic Hover Throne",  type: "flying", rarity: "divine",    effect: "Плаващ космически трон" },
    { id: "throne_of_first_god",name: "Throne of the First God",type:"flying",rarity: "divine",    effect: "Най-редкият маунт в света на AETHERIA" }
  ]
};

const PETS = [
  { id: "mini_dragon",       name: "Mini Dragon",       rarity: "rare",      perk: "Малък драконов спътник" },
  { id: "mini_titan",        name: "Mini Titan",        rarity: "epic",      perk: "Мини титан с руническа каска" },
  { id: "baby_void_walker",  name: "Baby Void Walker",  rarity: "epic",      perk: "Малък ходец от бездната" },
  { id: "mechanical_fox",    name: "Mechanical Fox",    rarity: "rare",      perk: "Механична лисица със светещи сензори" },
  { id: "astral_cat",        name: "Astral Cat",        rarity: "legendary", perk: "Звездна котка с аура от съзвездия" },
  { id: "frost_wolf_pup",    name: "Frost Wolf Pup",    rarity: "common",    perk: "Малко ледено вълче" },
  { id: "blood_bat",         name: "Blood Bat",         rarity: "rare",      perk: "Кървав прилеп" },
  { id: "crystal_butterfly", name: "Crystal Butterfly", rarity: "rare",      perk: "Кристална пеперуда с прашец" },
  { id: "tiny_leviathan",    name: "Tiny Leviathan",    rarity: "mythic",    perk: "Мини левиатан" },
  { id: "mini_phoenix",      name: "Mini Phoenix",      rarity: "legendary", perk: "Мини феникс с огнена опашка" }
];

function getAllMounts() {
  return Object.values(MOUNTS).flat();
}

function equipMount(mountId) {
  const mount = getAllMounts().find((m) => m.id === mountId);
  if (!mount) return null;
  const rarityInfo = MOUNT_RARITIES[mount.rarity] || MOUNT_RARITIES.common;
  return {
    ...mount,
    rarityLabel: rarityInfo.name,
    rarityColor: rarityInfo.color,
    speedMultiplier: 1 + rarityInfo.speedBonus
  };
}

function rollWorldBossMount(bossId) {
  const entry = MOUNTS.world_boss_drops.find((m) => m.id === bossId || m.source.toLowerCase().includes(String(bossId).toLowerCase()));
  if (!entry) return null;
  const won = Math.random() < entry.dropChance;
  return { won, mount: entry };
}

if (typeof window !== "undefined") {
  window.AETHERIA_MOUNTS = {
    MOUNT_RARITIES,
    MOUNTS,
    PETS,
    getAllMounts,
    equipMount,
    rollWorldBossMount
  };
}
