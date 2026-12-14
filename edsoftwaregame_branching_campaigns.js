// EDSOFTWAREGAME / AETHERIA — Branching Quest Chains, Dialogues, Secret Campaign & PvP Campaign Links (2026)

const HERMIT_UNLOCK_CONVERSATIONS = {
  requiredTalks: 5,
  campaignId: "secret_memory_mage",
  campaignTitle: "Магът на спомените",
  unlocksClass: "Secret Class: Memory Mage",
  unlocksTalentTree: "Memory Manipulation",
  hermitLines: [
    "1/5 — Самотникът: „Стените на Oakheart помнят стъпки, които никоя хроника не е записала.“",
    "2/5 — Самотникът: „Времето не е права линия. Понякога миналото тича след настоящето като ранен звяр.“",
    "3/5 — Самотникът: „Който пипа спомените, рискува да забрави собственото си име.“",
    "4/5 — Самотникът: „Титаните са градили мостове между световете, преди да рухнат.“",
    "5/5 — Самотникът: „Видях, че слушаш без да бързаш. Вземи нишката на спомените — пътят към Memory Mage е отворен.“"
  ]
};

const BRANCHING_CAMPAIGNS = {
  project_titan_engineer: {
    id: "project_titan_engineer",
    role: "Инженер",
    title: "Проект Титан",
    pvpLink: "Подсилва отбраната и ремонта в 40v40 Titan War и контрола над Forge заводите",
    finalRewards: ["Титла: Titan Engineer", "Чертеж: Assault Mech MK-II"],
    missions: [
      {
        step: 1,
        name: "Изгубеният чертеж",
        zone: "Gearhaven",
        dialogue: {
          npc: "Главна ковачка Мара",
          line: "Пет фрагмента от стария титански чертеж са пръснати из Gearhaven. Събери ги, преди да попаднат в чужди ръце."
        },
        choices: [
          { id: "scan_ruins", label: "Претърси старите цехове методично", pvpLink: "Маркира вражески разузнавачи в сектора", outcome: "Намираш чертежите без тревога." },
          { id: "raid_scrapyard", label: "Пробий през охранявания скрап-двор", pvpLink: "Дава +War Effort в ближен PvP фронт", outcome: "Допълнителни части, но по-тежка битка." }
        ]
      },
      {
        step: 2,
        name: "Старите ковачи",
        zone: "Gearhaven",
        dialogue: {
          npc: "Старейшина Брон",
          line: "Три древни ковачници спят под праха. Запали ги и удържи роботите, докато огънят им се върне."
        },
        choices: [
          { id: "steady_ignition", label: "Активирай ковачниците една по една", pvpLink: "Свързано с ремонт на съюзни машини", outcome: "Стабилен старт с умерена съпротива." },
          { id: "overdrive_forge", label: "Пусни пълна мощ на трите ковачници", pvpLink: "Осигурява бонус ресурси за Forge линиите", outcome: "Масирана атака от роботи, но по-богат добив." }
        ]
      },
      {
        step: 3,
        name: "Ядрото",
        zone: "Gearhaven / Titan Ruins",
        dialogue: {
          npc: "Инженер Тал",
          line: "Без стабилен Titan Core всяка машина е просто купчина желязо. Намери ядрото и го стабилизирай."
        },
        choices: [
          { id: "cool_core", label: "Охлади ядрото бавно и безопасно", pvpLink: "Намалява риска от прегряване в обсада", outcome: "Ядрото е непокътнато." },
          { id: "syphon_surge", label: "Източи импулс за фронтовите кули", pvpLink: "Подсилва кулите в активен PvP сектор", outcome: "По-силна защита на предната линия." }
        ]
      },
      {
        step: 4,
        name: "Първият голем",
        zone: "Gearhaven",
        dialogue: {
          npc: "Главна ковачка Мара",
          line: "Време е за първия ни истински голем — Assault Mech MK-I. Сглоби го и го изпробвай в бой."
        },
        choices: [
          { id: "armor_spec", label: "Усили предната броня на MK-I", pvpLink: "Полезно за удържане на точки в 40v40", outcome: "По-висока издръжливост при пробив." },
          { id: "cannon_spec", label: "Настрой оръдейния модул за бърз огън", pvpLink: "Полезно за разчистване на обсадни цели", outcome: "По-бърза стрелба." }
        ]
      },
      {
        step: 5,
        name: "Сърцето на машината",
        zone: "Deep Foundry",
        dialogue: {
          npc: "Arkon",
          line: "Вие строите за да се подчинявате! Аз ще превърна машините в господари на този свят!"
        },
        choices: [
          { id: "shut_down_arkon", label: "Победи Arkon и запечатай ядрото му", pvpLink: "Носи победен принос в кампанията на фронта", outcome: "Получаваш титлата Titan Engineer и чертежа за Assault Mech MK-II." },
          { id: "salvage_arkon_core", label: "Победи Arkon и извлечи данните от ядрото му", pvpLink: "Отключва допълнителни инженерни бележки за PvP", outcome: "Получаваш титлата Titan Engineer и чертежа за Assault Mech MK-II." }
        ]
      }
    ]
  },

  shadows_of_war_saboteur: {
    id: "shadows_of_war_saboteur",
    role: "Саботьор",
    title: "Сенките на войната",
    pvpLink: "Пряко свързана с диверсии около Forge Alpha, реактори и лов на пилоти в PvP",
    finalRewards: ["Ghost Saboteur Armor"],
    missions: [
      {
        step: 1,
        name: "Проникни във Forge Alpha",
        zone: "Forge Alpha",
        dialogue: {
          npc: "Куратор Векс",
          line: "Forge Alpha бълва машини денонощно. Влез незабелязано и виж къде им е слабото място."
        },
        choices: [
          { id: "vent_route", label: "Минаваш през вентилационните шахти", pvpLink: "Дава разузнаване за PvP контрола на Forge Alpha", outcome: "Оставаш скрит." },
          { id: "shadow_ambush", label: "Елиминирай стража в сенките", pvpLink: "Отслабва защитата около завода", outcome: "По-бърз достъп до вътрешния периметър." }
        ]
      },
      {
        step: 2,
        name: "Постави EMP устройство",
        zone: "Forge Alpha",
        dialogue: {
          npc: "Куратор Векс",
          line: "Един точен EMP заряд ще парализира тежките машини в ключовия момент."
        },
        choices: [
          { id: "timed_emp", label: "Настрой закъснен взрив за объркване", pvpLink: "Тренира тактика за изключване на големи в PvP", outcome: "Успешен саботаж." },
          { id: "overcharged_emp", label: "Претовари заряда за максимален импулс", pvpLink: "Свързано с EMP механиките срещу големи", outcome: "Мощен импулс в целия сектор." }
        ]
      },
      {
        step: 3,
        name: "Открадни планове",
        zone: "Command Vault",
        dialogue: {
          npc: "Агент Никс",
          line: "В трезора пазят схемите на новите оръдия. Вземи ги без да оставяш следи."
        },
        choices: [
          { id: "copy_cipher", label: "Копирай шифъра и замени файла", pvpLink: "Помага за контрамерки срещу вражески машини", outcome: "Врагът не знае, че плановете са разкрити." },
          { id: "steal_physical", label: "Открадни оригиналните планове със сила", pvpLink: "Предизвиква тревога в зоната", outcome: "Пълният пакет планове е в твои ръце." }
        ]
      },
      {
        step: 4,
        name: "Убий командир на завод",
        zone: "Forge Command",
        dialogue: {
          npc: "Командир Ворг",
          line: "Плъх в сенките? Ще те смачкам под ботуша си!"
        },
        choices: [
          { id: "silent_strike", label: "Удар в гръб от сенките", pvpLink: "Отразява се на бойния морал на сектора", outcome: "Командирът пада безшумно." },
          { id: "sabotage_turret", label: "Използвай собствената му кула срещу охраната", pvpLink: "Практика за саботаж на укрепления", outcome: "Зоната е разчистена." }
        ]
      },
      {
        step: 5,
        name: "Взриви главния реактор",
        zone: "Reactor Core",
        dialogue: {
          npc: "Куратор Векс",
          line: "Това е финалният удар. Заложи заряда и се измъкни, преди реакторът да помете всичко."
        },
        choices: [
          { id: "detonate_core", label: "Взриви главния реактор", pvpLink: "Осигурява тежък саботажен принос за кампанията", outcome: "Получаваш Ghost Saboteur Armor." },
          { id: "corrupt_core", label: "Дестабилизирай реактора за верижен срив", pvpLink: "Нанася стратегически удар по вражеската инфраструктура", outcome: "Получаваш Ghost Saboteur Armor." }
        ]
      }
    ]
  },

  eyes_of_empire_scout: {
    id: "eyes_of_empire_scout",
    role: "Разузнавач",
    title: "Очите на Империята",
    pvpLink: "Ускорява маркирането на големи, визията на картата и контрола на обективи в PvP",
    finalRewards: ["Spectral Hawk Mount"],
    missions: [
      { step: 1, name: "Картографирай нов регион", zone: "Frontier Ridge", dialogue: { npc: "Разузнавач Кел", line: "Качи се по високите била и начертай проходите." }, choices: [{ id: "high_peaks", label: "Изкачи най-високите точки", pvpLink: "Отваря обзорни точки за PvP", outcome: "Картата е обновена." }, { id: "low_canyons", label: "Проучи скритите дерета", pvpLink: "Помага за флангови маршрути", outcome: "Открити са тайни пътеки." }] },
      { step: 2, name: "Маркирай 20 вражески цели", zone: "Frontline", dialogue: { npc: "Разузнавач Кел", line: "Двайсет цели — всяка маркировка насочва огъня на нашите." }, choices: [{ id: "long_range", label: "Маркирай отдалече без да влизаш в бой", pvpLink: "Директно помага на артилерията в PvP", outcome: "Пълна точност на координатите." }, { id: "close_tag", label: "Маркирай отблизо при движение", pvpLink: "Следи пробивите на вражески големи", outcome: "Актуални позиции в реално време." }] },
      { step: 3, name: "Открий скрита база", zone: "Ash Wastes", dialogue: { npc: "Генерал Валиан", line: "Някъде в пустошта крият снабдителна база. Намери я." }, choices: [{ id: "track_supply", label: "Проследи следите на конвоите", pvpLink: "Помага за пресичане на доставки", outcome: "Базата е локализирана." }, { id: "listen_radio", label: "Прихвани сигналите нощем", pvpLink: "Разкрива нощни придвижвания", outcome: "Точни координати на укритието." }] },
      { step: 4, name: "Проследи титанска армия", zone: "Iron Steppe", dialogue: { npc: "Разузнавач Кел", line: "Колоната тръгна. Дръж дистанция и докладвай всяка стъпка." }, choices: [{ id: "shadow_flank", label: "Следи от фланга в прикритие", pvpLink: "Предупреждава за големи атаки", outcome: "Армията е проследена." }, { id: "scout_vanguard", label: "Изпревари авангарда", pvpLink: "Подготвя защитниците за удар", outcome: "Ранно предупреждение за отбора." }] },
      { step: 5, name: "Разкрий местоположението на World Breaker", zone: "Titan Caldera", dialogue: { npc: "Генерал Валиан", line: "Ако открием къде стои World Breaker, ще ударим първи." }, choices: [{ id: "beacon_lock", label: "Постави маяк за насочване", pvpLink: "Ключов разузнавателен принос срещу Титана", outcome: "Получаваш Spectral Hawk Mount." }, { id: "silent_report", label: "Докладвай лично без да вдигаш шум", pvpLink: "Осигурява тактическо предимство на фронта", outcome: "Получаваш Spectral Hawk Mount." }] }
    ]
  },

  last_healer_medic: {
    id: "last_healer_medic",
    role: "Медик",
    title: "Последният лечител",
    pvpLink: "Подсилва полевото лечение, спасяването на играчи и удържането на точки в PvP",
    finalRewards: ["Angelic Healing Wings"],
    missions: [
      { step: 1, name: "Спаси ранени войници", zone: "Oakheart Outpost", dialogue: { npc: "Сестра Лира", line: "Ранените се връщат от фронта. Превържи ги и ги върни в строя." }, choices: [{ id: "triage_first", label: "Първо най-тежко ранените", pvpLink: "Повишава ефективността при спасяване на съюзници", outcome: "Повечето войници са спасени." }, { id: "field_aura", label: "Разгърни лечебна аура за групата", pvpLink: "Помага при групови сблъсъци", outcome: "Групата е стабилизирана." }] },
      { step: 2, name: "Създай лечебен лагер", zone: "Amber Valley", dialogue: { npc: "Сестра Лира", line: "Нужен ни е сигурен лагер близо до боя." }, choices: [{ id: "fortified_camp", label: "Укрепи лагера с барикади", pvpLink: "Улеснява защитата на тила", outcome: "Лагерът е защитен." }, { id: "mobile_camp", label: "Направи го лек и подвижен", pvpLink: "Бързо преместване между фронтове", outcome: "Висока мобилност." }] },
      { step: 3, name: "Излекувай заразено село", zone: "Blight Hollow", dialogue: { npc: "Старейшина на селото", line: "Тъмната зараза поваля хората ни един по един." }, choices: [{ id: "purify_well", label: "Пречисти кладенеца на селото", pvpLink: "Връща устойчивост на местните съюзници", outcome: "Източникът на заразата е спрян." }, { id: "quarantine_heal", label: "Лекувай изолирано и предпазливо", pvpLink: "Пази екипа от разпространение", outcome: "Селото е спасено без нови жертви." }] },
      { step: 4, name: "Събери Ancient Herbs", zone: "Emerald Wildlands", dialogue: { npc: "Сестра Лира", line: "Само древните билки могат да възстановят изтощените души." }, choices: [{ id: "moonlight_pick", label: "Събери ги през нощта", pvpLink: "Бонус към лечебните запаси", outcome: "Чисти и силни билки." }, { id: "guardian_herb", label: "Защити поляната от зверове", pvpLink: "Осигурява пълен запас", outcome: "Събрани са всички билки." }] },
      { step: 5, name: "Спасяване по време на Titan War", zone: "Titan War Front", dialogue: { npc: "Сестра Лира", line: "Небето гори, а хората ни имат нужда от светлина повече от всякога." }, choices: [{ id: "frontline_rescue", label: "Изтегляй ранени под тежък огън", pvpLink: "Пряк принос към оцеляването в 40v40 Titan War", outcome: "Получаваш Angelic Healing Wings." }, { id: "sanctuary_wave", label: "Вдигни лечебна вълна за защитниците", pvpLink: "Укрепва отбраната на обектите", outcome: "Получаваш Angelic Healing Wings." }] }
    ]
  },

  iron_path_mech_pilot: {
    id: "iron_path_mech_pilot",
    role: "Пилот на мех",
    title: "Железният път",
    pvpLink: "Свързана с Mech Arena 10v10, 20v20 King of Titans и 40v40 Golem Battle",
    finalRewards: ["Legendary Mech Skin"],
    missions: [
      { step: 1, name: "Управлявай Scout Walker", zone: "Training Yard", dialogue: { npc: "Инструктор Крос", line: "Усети баланса на краката и сервомоторите на Scout Walker." }, choices: [{ id: "agile_drills", label: "Фокус върху маневреност и Dash", pvpLink: "Подготвя за Scout ролята в Mech Arena", outcome: "Пълно усещане за машината." }, { id: "recon_drills", label: "Фокус върху сканиране и позиция", pvpLink: "Подготвя за разузнаване в бой", outcome: "Точен контрол." }] },
      { step: 2, name: "Унищожи 50 роботи", zone: "Scrap Front", dialogue: { npc: "Инструктор Крос", line: "Петдесет вражески единици ще покажат дали държиш на натиск." }, choices: [{ id: "burst_fire", label: "Комбинирай основно оръжие и залпове", pvpLink: "Ефективен контрол на темпото", outcome: "50 цели са свалени." }, { id: "tactical_kiting", label: "Дръж дистанция и сменяй укрития", pvpLink: "Пази HP на машината", outcome: "Минимални повреди по корпуса." }] },
      { step: 3, name: "Оцеляване в Titan Siege", zone: "Siege Breach", dialogue: { npc: "Командир Валиан", line: "Обсадата е в разгара си. Не позволявай да пробият линията." }, choices: [{ id: "hold_gate", label: "Застани пред портала", pvpLink: "Свързано с отбрана на обекти", outcome: "Порталът е удържан." }, { id: "flank_siege", label: "Удряй обсадните машини отстрани", pvpLink: "Нарушава вражеския натиск", outcome: "Вражеската атака е разстроена." }] },
      { step: 4, name: "Управлявай Titan Crusher", zone: "Heavy Bay", dialogue: { npc: "Главна ковачка Мара", line: "Titan Crusher е 15 метра чиста сила. Управлявай го с разум." }, choices: [{ id: "crusher_vanguard", label: "Води пробива напред", pvpLink: "Ключова роля при атака на големи цели", outcome: "Тежкият удар е овладян." }, { id: "crusher_guardian", label: "Пази съюзните големи и пехота", pvpLink: "Защитава екипа в масов бой", outcome: "Стабилна линия." }] },
      { step: 5, name: "Победи World Breaker MK-Ω", zone: "Omega Crucible", dialogue: { npc: "Архи-инженер Сорен", line: "Пред теб стои World Breaker MK-Ω. Покажи защо си истински пилот." }, choices: [{ id: "precision_strike", label: "Удряй по уязвимите възли на колоса", pvpLink: "Голям принос към титанските сблъсъци", outcome: "Получаваш Legendary Mech Skin." }, { id: "team_coordinated", label: "Координирай удара с екипа и поддръжката", pvpLink: "Подсилва отборната синергия в режимите с големи", outcome: "Получаваш Legendary Mech Skin." }] }
    ]
  },

  blood_of_dragon_hunter: {
    id: "blood_of_dragon_hunter",
    role: "Ловец на дракони",
    title: "Кръвта на дракона",
    pvpLink: "Отключва Dragon Rider Class и Dragon Mount за въздушно присъствие и събития",
    finalRewards: ["Dragon Rider Class", "Dragon Mount"],
    missions: [
      { step: 1, name: "Убий млад дракон", zone: "Skyrim Crags", dialogue: { npc: "Ловец Дрейк", line: "Дори млад дракон е смъртоносен. Изучи движенията му." }, choices: [{ id: "ground_hunt", label: "Причакай го в каньона", pvpLink: "Тренира контрол на дистанция", outcome: "Първият трофей е твой." }, { id: "aerial_ambush", label: "Атакувай от височина", pvpLink: "Подготвя за въздушен бой", outcome: "Чиста победа." }] },
      { step: 2, name: "Събери 20 драконови люспи", zone: "Cinder Peaks", dialogue: { npc: "Ловец Дрейк", line: "Двайсет закалени люспи ще станат основа за броня и седло." }, choices: [{ id: "shed_scales", label: "Събирай от леговища без излишен риск", pvpLink: "Подготовка за екипировка", outcome: "20 люспи са събрани." }, { id: "battle_scales", label: "Добивай при сблъсък със стада", pvpLink: "По-бързо, но по-опасно", outcome: "20 закалени люспи." }] },
      { step: 3, name: "Открий Dragon Nest", zone: "Cloudspire", dialogue: { npc: "Старейшина на ловците", line: "Гнездото е скрито над облаците. Намери го." }, choices: [{ id: "silent_climb", label: "Изкачи се без да тревожиш стражите", pvpLink: "Помага за разузнаване на височини", outcome: "Гнездото е открито." }, { id: "storm_approach", label: "Влез по време на гръмотевична буря", pvpLink: "Прикритие в лошо време", outcome: "Успешно откриване." }] },
      { step: 4, name: "Победи Storm Dragon", zone: "Tempest Spire", dialogue: { npc: "Storm Dragon", line: "Мълниите ми ще изпепелят всеки дръзнал да се изправи в небето!" }, choices: [{ id: "ground_tether", label: "Приземи го и го притисни", pvpLink: "Контрол над мобилни цели", outcome: "Storm Dragon е победен." }, { id: "storm_counter", label: "Използвай гръмотевиците му срещу самия него", pvpLink: "Висока тактическа прецизност", outcome: "Storm Dragon е победен." }] },
      { step: 5, name: "Победи Azrak the Sky Devourer", zone: "Sky Realms Apex", dialogue: { npc: "Azrak the Sky Devourer", line: "Аз съм бурята над всички светове!" }, choices: [{ id: "sky_duel", label: "Изправи се срещу Azrak в откритото небе", pvpLink: "Отключва Dragon Rider Class и Dragon Mount", outcome: "Получаваш Dragon Rider Class и Dragon Mount." }, { id: "pack_hunt", label: "Координирай решаващия удар със съюзници", pvpLink: "Отключва Dragon Rider Class и Dragon Mount", outcome: "Получаваш Dragon Rider Class и Dragon Mount." }] }
    ]
  },

  whisper_of_void_campaign: {
    id: "whisper_of_void_campaign",
    role: "Void Specialist",
    title: "Шепотът на бездната",
    pvpLink: "Свързана с Void Rift, Shadow Layer, Void Zones и хаотични PvP разломи",
    finalRewards: ["Void Walker Skin"],
    missions: [
      { step: 1, name: "Влез в Void Rift", zone: "Rift Threshold", dialogue: { npc: "Пазител на разломите", line: "Зад разлома гравитацията и разума се огъват. Дръж ума си буден." }, choices: [{ id: "anchor_tether", label: "Закрепи котва към реалността", pvpLink: "Помага за ориентация в разломи", outcome: "Влизаш безопасно." }, { id: "raw_rift", label: "Влез директно в потока", pvpLink: "По-силен Void резонанс", outcome: "Усещаш пулса на Безднaта." }] },
      { step: 2, name: "Затвори 3 разлома", zone: "Shadow Borders", dialogue: { npc: "Пазител на разломите", line: "Три разлома са отворени. Затвори ги, преди да погълнат земята." }, choices: [{ id: "seal_ritual", label: "Запечатай ги с ритуал на спокойствие", pvpLink: "Намалява разпространението на Void зони", outcome: "Разломите са затворени." }, { id: "rupture_collapse", label: "Срини ги отвътре с рязък импулс", pvpLink: "По-бързо затваряне при натиск", outcome: "Разломите са затворени." }] },
      { step: 3, name: "Освободи изгубен учен", zone: "Umbral Sanctum", dialogue: { npc: "Изгубен учен", line: "Те знаеха какво идва отвъд завесата... записките ми са още тук!" }, choices: [{ id: "escort_safe", label: "Изведи го бавно и сигурно", pvpLink: "Пази ключова цел в опасна зона", outcome: "Ученият е спасен." }, { id: "grab_notes", label: "Вземи записките и пробийте напред", pvpLink: "Бърз изход от спорна зона", outcome: "Ценните данни са спасени." }] },
      { step: 4, name: "Победи Void Titan", zone: "Abyssal Gate", dialogue: { npc: "Void Titan", line: "Всичко се връща в нищото!" }, choices: [{ id: "sever_rifts", label: "Прекъсни захранващите му разломи", pvpLink: "Отслабва тежкия контрол на боса", outcome: "Void Titan е съборен." }, { id: "direct_assault", label: "Удряй право в сърцето му", pvpLink: "Висока агресия и темпо", outcome: "Void Titan е съборен." }] },
      { step: 5, name: "Спри пристигането на Void Empress", zone: "Event Horizon", dialogue: { npc: "Void Empress", line: "Короната на Безднaта ще покрие този свят." }, choices: [{ id: "collapse_portal", label: "Срини портала преди да мине напълно", pvpLink: "Голям принос за опазването на зоните", outcome: "Получаваш Void Walker Skin." }, { id: "shatter_crown_shard", label: "Разбий проводника на нейната власт", pvpLink: "Отслабва влиянието на Безднaта", outcome: "Получаваш Void Walker Skin." }] }
    ]
  },

  secret_memory_mage: {
    id: "secret_memory_mage",
    role: "Тайна кампания (след 5 разговора със Самотника)",
    title: "Магът на спомените",
    hiddenUntilUnlocked: true,
    unlockRule: HERMIT_UNLOCK_CONVERSATIONS,
    pvpLink: "Позволява манипулация на времеви/споменови ефекти в специални зони и дуели",
    finalRewards: ["Secret Class: Memory Mage", "Нов Talent Tree: Memory Manipulation"],
    missions: [
      { step: 1, name: "Намери забравен дневник", zone: "Oakheart / Forgotten Study", dialogue: { npc: "Самотникът", line: "Дневникът е скрит там, където никой не търси отговор." }, choices: [{ id: "read_between_lines", label: "Разчети скритите бележки", pvpLink: "Отключва тайни маршрути", outcome: "Откриваш първата следа." }, { id: "restore_pages", label: "Възстанови изгорелите страници", pvpLink: "Засилва връзката със спомените", outcome: "Ясна картина за миналото." }] },
      { step: 2, name: "Открий спомен от миналото", zone: "Echoing Glade", dialogue: { npc: "Самотникът", line: "Споменът е жив, но крехък. Не го разчупвай." }, choices: [{ id: "observe_echo", label: "Наблюдавай го мълчаливо", pvpLink: "Развива възприятието за детайли", outcome: "Споменът се разкрива." }, { id: "weave_echo", label: "Вплети го в собствения си ум", pvpLink: "Подготвя за Memory Manipulation", outcome: "Получаваш нов откъс от хрониката." }] },
      { step: 3, name: "Влез в времеви разлом", zone: "Chrono Fracture", dialogue: { npc: "Самотникът", line: "Тук минало и бъдеще дишат в един такт." }, choices: [{ id: "anchor_present", label: "Дръж нишката на настоящето", pvpLink: "Стабилност при времеви промени", outcome: "Преминаваш разлома." }, { id: "step_echo_step", label: "Следвай ехото на миналото", pvpLink: "По-дълбок достъп до времевите слоеве", outcome: "Разбираш механиката на разлома." }] },
      { step: 4, name: "Срещни първия Архимаг", zone: "Hall of Echoes", dialogue: { npc: "Първият Архимаг", line: "Мало са онези, които носят спомени, без да ги превръщат в оръжие за омраза." }, choices: [{ id: "answer_wisdom", label: "Отговори с мъдрост и търпение", pvpLink: "Отваря пътя към тайния клас", outcome: "Архимагът те признава." }, { id: "prove_resolve", label: "Докажи волята си в изпитанието", pvpLink: "Закалява духа за тежки битки", outcome: "Изпитанието е преминато." }] },
      { step: 5, name: "Възстанови изгубен спомен на света", zone: "Aetheria Core", dialogue: { npc: "Самотникът", line: "Светът си спомни кой е. Сега ти носиш неговата памет." }, choices: [{ id: "awaken_memory_mage", label: "Приеми призванието на Memory Mage", pvpLink: "Отключва Secret Class: Memory Mage и Memory Manipulation", outcome: "Получаваш Secret Class: Memory Mage и Talent Tree: Memory Manipulation." }, { id: "bind_all_echoes", label: "Свържи всички нишки на паметта", pvpLink: "Отключва Secret Class: Memory Mage и Memory Manipulation", outcome: "Получаваш Secret Class: Memory Mage и Talent Tree: Memory Manipulation." }] }
    ]
  },

  grand_campaign_war_for_aetheria: {
    id: "grand_campaign_war_for_aetheria",
    role: "Основна история",
    title: "Войната за Aetheria",
    pvpLink: "Обединява всички 9 континента, World War събитията и финалния рейд Hall of the First Gods",
    finalRewards: ["Титла: Savior of Aetheria", "Маунт: Cosmic Dragon", "Legendary Skin: Aetherborn Ascendant"],
    chapters: [
      { chapter: 1, continent: "Oakheart", dialogue: "Всичко започва в тихите гори на Oakheart, където първите искри на войната се разгарят." },
      { chapter: 2, continent: "Frost Empire", dialogue: "Ледената империя пази древни тайни под снега и бурите." },
      { chapter: 3, continent: "Titan Dominion", dialogue: "Рев на ковачници, големи и мехове — тук желязото решава съдбата на армиите." },
      { chapter: 4, continent: "Blood Empire", dialogue: "Кървавата империя изпитва всяка капка воля и съюз." },
      { chapter: 5, continent: "Sky Realms", dialogue: "В небесните земи битката се води сред ветрове, острови и крила." },
      { chapter: 6, continent: "Abyssal Depths", dialogue: "Дълбините крият чудовища и тайни, по-стари от сушата." },
      { chapter: 7, continent: "Shadow Realm", dialogue: "Светлината тук е рядкост, а всяка сянка има своя цена." },
      { chapter: 8, continent: "Ancient Titan Lands", dialogue: "Следите на създателите водят към истинската причина за разломите." },
      { chapter: 9, continent: "Cosmic Expanse", dialogue: "Отвъд границите на обикновения свят се решава съществуването на Aetheria." }
    ],
    finale: {
      raid: "Hall of the First Gods",
      bosses: ["Archeon Reality Breaker", "The First God"],
      dialogue: {
        npc: "Archeon Reality Breaker & The First God",
        line: "Ако реалността бъде пренаписана, никой спомен няма да остане!"
      },
      choices: [
        { id: "unite_realms", label: "Обедини силата на всички 9 континента във финалния удар", pvpLink: "Завършва Grand Campaign и отключва върховните награди", outcome: "Получаваш титлата Savior of Aetheria, маунт Cosmic Dragon и Legendary Skin: Aetherborn Ascendant." },
        { id: "preserve_balance", label: "Запази равновесието между светлина, бездна и титани", pvpLink: "Завършва Grand Campaign и отключва върховните награди", outcome: "Получаваш титлата Savior of Aetheria, маунт Cosmic Dragon и Legendary Skin: Aetherborn Ascendant." }
      ]
    }
  }
};

function talkToHermit(currentTalks) {
  const nextCount = Math.min(HERMIT_UNLOCK_CONVERSATIONS.requiredTalks, (Number(currentTalks) || 0) + 1);
  const unlocked = nextCount >= HERMIT_UNLOCK_CONVERSATIONS.requiredTalks;
  return {
    conversations: nextCount,
    requiredTalks: HERMIT_UNLOCK_CONVERSATIONS.requiredTalks,
    unlocked,
    dialogue: HERMIT_UNLOCK_CONVERSATIONS.hermitLines[nextCount - 1],
    unlockedCampaign: unlocked ? BRANCHING_CAMPAIGNS.secret_memory_mage : null
  };
}

function chooseCampaignBranch(campaignId, stepNumber, choiceId) {
  const campaign = BRANCHING_CAMPAIGNS[campaignId];
  if (!campaign || !Array.isArray(campaign.missions)) return { ok: false, reason: "Няма такава мисийна верига." };
  const mission = campaign.missions.find((m) => m.step === stepNumber);
  if (!mission) return { ok: false, reason: "Невалидна стъпка от кампанията." };
  const choice = mission.choices.find((c) => c.id === choiceId);
  if (!choice) return { ok: false, reason: "Невалиден избор." };
  return {
    ok: true,
    campaignTitle: campaign.title,
    missionName: mission.name,
    npcDialogue: mission.dialogue,
    selectedChoice: choice,
    pvpConnection: campaign.pvpLink
  };
}

if (typeof window !== "undefined") {
  window.EDSOFTWAREGAME_BRANCHING_CAMPAIGNS = {
    HERMIT_UNLOCK_CONVERSATIONS,
    BRANCHING_CAMPAIGNS,
    talkToHermit,
    chooseCampaignBranch
  };
}
