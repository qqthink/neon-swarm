/**
 * NEON SWARM: CORE SURVIVOR — 60 FPS Auto-Shooter Action Roguelite Engine
 * Luminous Neon Cyber-Arena | 6 Weapons + Evolutions | 5 Enemy Types + 60s Reactor Bosses
 * Persistent Core Lab Meta-Progression | Rewarded Ad Hooks | Full EN/RU Localization
 */
(function (global) {
  'use strict';

  const SDK = global.NeonSwarmSDK;
  const Audio = global.NeonSwarmAudio;

  const META_KEY = 'neonswarm_meta_v1';
  const LANG_KEY = 'neonswarm_lang_v1';

  const WORLD_SIZE = 2400;
  const HALF_WORLD = WORLD_SIZE / 2;

  // =========================================================================
  // 1. LOCALIZATION (Native English & Russian)
  // =========================================================================
  const I18N = {
    en: {
      pageTitle: 'NEON SWARM: CORE SURVIVOR',
      titleKicker: 'AUTO-SHOOTER CYBER ARENA',
      gameTitle: 'NEON SWARM',
      gameSubtitle: 'CORE SURVIVOR',
      bestTime: 'BEST TIME',
      bestKills: 'BEST KILLS',
      shards: 'SHARDS',
      deployCore: 'DEPLOY CORE',
      coreLab: 'CORE LAB',
      controlsHint: 'WASD / ARROWS · MOUSE FOLLOW (F) · AUTO-FIRE · TOUCH JOYSTICK',
      lv: 'LV',
      wave: 'WAVE',
      follow: 'FOLLOW',
      levelUpKicker: 'SYSTEM OVERCLOCK',
      levelUpTitle: 'LEVEL UP!',
      levelUpSub: 'Choose 1 synergistic module',
      rerollFree: 'REROLL (1 FREE)',
      rerollAd: 'AD: REROLL CARDS',
      jackpotKicker: 'REACTOR CORE BREACHED',
      jackpotTitle: 'GOLDEN JACKPOT!',
      claimResume: 'CLAIM & RESUME',
      labKicker: 'PERMANENT META-UPGRADES',
      labTitle: 'CORE LAB',
      back: 'BACK',
      maxed: 'MAXED',
      upgrade: 'UPGRADE',
      pauseKicker: 'SIMULATION PAUSED',
      pauseTitle: 'PAUSED',
      resume: 'RESUME',
      restartRun: 'RESTART RUN',
      mainMenu: 'MAIN MENU',
      mouseFollowOn: 'MOUSE FOLLOW: ON',
      mouseFollowOff: 'MOUSE FOLLOW: OFF',
      synthwaveOn: 'SYNTHWAVE: ON',
      synthwaveOff: 'SYNTHWAVE: OFF',
      soundOn: 'SOUND: ON',
      soundOff: 'SOUND: OFF',
      gameOverKicker: 'CORE INTEGRITY LOST',
      gameOverTitle: 'RUN COMPLETE',
      newRecord: '★ NEW RECORD!',
      reviveBtn: 'FREE REVIVE + EMP SHOCKWAVE',
      reviveUsed: 'REVIVE USED',
      survived: 'SURVIVED',
      kills: 'KILLS',
      level: 'LEVEL',
      shardsEarned: 'SHARDS EARNED',
      doubleShards: 'DOUBLE RUN SHARDS (2×)',
      shardsDoubled: 'SHARDS DOUBLED (2×)!',
      playAgain: 'PLAY AGAIN',
      tagNew: 'NEW WEAPON',
      tagUpgrade: 'UPGRADE LV',
      tagEvolve: '★ EVOLUTION',
      tagPassive: 'PASSIVE LV',
      tagBonus: 'CORE BONUS',
      bossName: 'SHIELDED REACTOR BOSS',
      alertBoss: '⚠ REACTOR BOSS INCOMING!',
      alertBossSlain: '★ BOSS DESTROYED! CLAIM GOLDEN CHEST!',
      alertRevive: '⚡ CORE REVIVED! EMP SHOCKWAVE!',
      alertEvolve: '★ WEAPON EVOLVED!',
      chestBonusShards: 'Neon Shard Cache',
      chestHeal: 'Emergency Core Repair (+45% HP)',
      weapons: {
        pulse: {
          name: 'Pulse Blaster',
          evoName: 'Hyper-Nova Gatling',
          desc: 'Rapid auto-aimed plasma bolts locking onto nearest threats.',
          evoDesc: 'Tri-stream piercing magenta-cyan hyperbolts with explosive sparks!',
        },
        blades: {
          name: 'Orbital Blades',
          evoName: 'Phantom Sawstorm',
          desc: 'Spinning neon sawblades orbiting your core, slicing swarms.',
          evoDesc: 'Dual counter-rotating razor rings shredding everything nearby!',
        },
        tesla: {
          name: 'Chain Arc Tesla',
          evoName: 'Storm Conduit',
          desc: 'Crackling cyan lightning jumping across 3–6 clustered enemies.',
          evoDesc: 'Twin high-voltage storm arcs chaining across up to 10 targets!',
        },
        nova: {
          name: 'Nova Shockwave',
          evoName: 'Singularity Pulse',
          desc: 'Periodic expanding EMP ring pushing back and blasting swarms.',
          evoDesc: 'Resonant double EMP shockwaves crushing massive radius!',
        },
        missiles: {
          name: 'Homing Micro-Missiles',
          evoName: 'Swarm Barrage',
          desc: 'Curved neon exhaust missiles locking onto elite & boss threats.',
          evoDesc: 'Rapid 6-missile cluster barrages with wide plasma blast rings!',
        },
        laser: {
          name: 'Laser Prism Beam',
          evoName: 'Solar Annihilator',
          desc: 'Sweeping piercing neon beam melting entire lines of swarmers.',
          evoDesc: 'Twin opposing crossing hyper-beams searing the entire arena!',
        },
      },
      passives: {
        haste: { name: 'Overclock Matrix', desc: 'Accelerates all weapon fire rates & cooldowns.' },
        magnet: { name: 'Quantum Magnet', desc: 'Expands XP shard pull radius and XP yield.' },
        speed: { name: 'Kinetic Thrusters', desc: 'Boosts Cyber-Core arena movement speed.' },
        power: { name: 'Plasma Amplifier', desc: 'Amplifies damage across all active weapons.' },
        armor: { name: 'Nano-Plating', desc: 'Increases Max HP and immediately repairs hull.' },
        crit: { name: 'Crit Capacitor', desc: 'Raises critical strike chance & crit multiplier.' },
      },
      lab: {
        hp: { name: 'Max HP', unit: '+{v} HP' },
        fireRate: { name: 'Fire Rate', unit: '+{v}% Haste' },
        magnet: { name: 'Magnet Radius', unit: '+{v}% Pull' },
        speed: { name: 'Move Speed', unit: '+{v}% Speed' },
        shield: { name: 'Starting Shield', unit: '+{v} Aegis' },
      },
    },
    ru: {
      pageTitle: 'НЕОНОВЫЙ РОЙ: ЯДРО ВЫЖИВАНИЯ',
      titleKicker: 'АВТО-ШУТЕР КИБЕР-АРЕНА',
      gameTitle: 'НЕОНОВЫЙ РОЙ',
      gameSubtitle: 'ЯДРО ВЫЖИВАНИЯ',
      bestTime: 'РЕКОРД',
      bestKills: 'УНИЧТОЖЕНО',
      shards: 'ОСКОЛКИ',
      deployCore: 'ЗАПУСТИТЬ ЯДРО',
      coreLab: 'ЛАБОРАТОРИЯ',
      controlsHint: 'WASD / СТРЕЛКИ · ЗА КУРСОРОМ (F) · АВТО-ОГОНЬ · ДЖОЙСТИК',
      lv: 'УР',
      wave: 'ВОЛНА',
      follow: 'КУРСОР',
      levelUpKicker: 'РАЗГОН СИСТЕМЫ',
      levelUpTitle: 'НОВЫЙ УРОВЕНЬ!',
      levelUpSub: 'Выберите 1 модуль синергии',
      rerollFree: 'ОБНОВИТЬ (1 БЕСПЛ.)',
      rerollAd: 'РЕКЛАМА: ОБНОВИТЬ',
      jackpotKicker: 'РЕАКТОР УНИЧТОЖЕН',
      jackpotTitle: 'ЗОЛОТОЙ ДЖЕКПОТ!',
      claimResume: 'ЗАБРАТЬ И ПРОДОЛЖИТЬ',
      labKicker: 'ПОСТОЯННЫЕ УЛУЧШЕНИЯ',
      labTitle: 'ЛАБОРАТОРИЯ ЯДРА',
      back: 'НАЗАД',
      maxed: 'МАКС.',
      upgrade: 'УЛУЧШИТЬ',
      pauseKicker: 'СИМУЛЯЦИЯ НА ПАУЗЕ',
      pauseTitle: 'ПАУЗА',
      resume: 'ПРОДОЛЖИТЬ',
      restartRun: 'ЗАНОВО',
      mainMenu: 'ГЛАВНОЕ МЕНЮ',
      mouseFollowOn: 'ЗА КУРСОРОМ: ВКЛ',
      mouseFollowOff: 'ЗА КУРСОРОМ: ВЫКЛ',
      synthwaveOn: 'СИНТВЕЙВ: ВКЛ',
      synthwaveOff: 'СИНТВЕЙВ: ВЫКЛ',
      soundOn: 'ЗВУК: ВКЛ',
      soundOff: 'ЗВУК: ВЫКЛ',
      gameOverKicker: 'ЯДРО РАЗРУШЕНО',
      gameOverTitle: 'ЗАБЕГ ЗАВЕРШЁН',
      newRecord: '★ НОВЫЙ РЕКОРД!',
      reviveBtn: 'ВОЗРОДИТЬСЯ + ЭМИ-ВОЛНА',
      reviveUsed: 'ВОЗРОЖДЕНИЕ ИСПОЛЬЗОВАНО',
      survived: 'ВРЕМЯ',
      kills: 'УБИЙСТВА',
      level: 'УРОВЕНЬ',
      shardsEarned: 'ОСКОЛКОВ ПОЛУЧЕНО',
      doubleShards: 'УДВОИТЬ ОСКОЛКИ (2×)',
      shardsDoubled: 'ОСКОЛКИ УДВОЕНЫ (2×)!',
      playAgain: 'ИГРАТЬ СНОВА',
      tagNew: 'НОВОЕ ОРУЖИЕ',
      tagUpgrade: 'УЛУЧШЕНИЕ УР.',
      tagEvolve: '★ ЭВОЛЮЦИЯ',
      tagPassive: 'ПАССИВ УР.',
      tagBonus: 'БОНУС ЯДРА',
      bossName: 'ЩИТОВОЙ БОСС-РЕАКТОР',
      alertBoss: '⚠ ПРИБЛИЖАЕТСЯ БОСС-РЕАКТОР!',
      alertBossSlain: '★ БОСС ПОВЕРЖЕН! ЗАБЕРИТЕ ЗОЛОТОЙ СУНДУК!',
      alertRevive: '⚡ ЯДРО ВОЗРОЖДЕНО! ЭМИ-ВЗРЫВ!',
      alertEvolve: '★ ОРУЖИЕ ЭВОЛЮЦИОНИРОВАЛО!',
      chestBonusShards: 'Тайник Неоновых Осколков',
      chestHeal: 'Экстренный ремонт (+45% ОЗ)',
      weapons: {
        pulse: {
          name: 'Импульсный Бластер',
          evoName: 'Гипер-Нова Гатлинг',
          desc: 'Скорострельные плазменные заряды по ближайшим врагам.',
          evoDesc: 'Тройной поток пробивающих гипер-зарядов с искрами!',
        },
        blades: {
          name: 'Орбитальные Клинки',
          evoName: 'Фантомный Вихрь Пил',
          desc: 'Вращающиеся неоновые пилы вокруг ядра, рассекающие рой.',
          evoDesc: 'Два встречных кольца клинков, стирающих всё вокруг!',
        },
        tesla: {
          name: 'Цепная Тесла',
          evoName: 'Штормовой Контур',
          desc: 'Трескучая молния, скачущая по 3–6 целям в толпе.',
          evoDesc: 'Двойная цепь молний высокого напряжения до 10 целей!',
        },
        nova: {
          name: 'ЭМИ-Волна Новы',
          evoName: 'Импульс Сингулярности',
          desc: 'Расширяющееся ЭМИ-кольцо отбрасывает и взрывает врагов.',
          evoDesc: 'Двойная резонансная волна огромного радиуса!',
        },
        missiles: {
          name: 'Самонаводящиеся Ракеты',
          evoName: 'Шквал Роя',
          desc: 'Маневренные микро-ракеты наводятся на элиту и боссов.',
          evoDesc: 'Частые залпы по 6 ракет с мощными плазменными взрывами!',
        },
        laser: {
          name: 'Призматический Луч',
          evoName: 'Солнечный Аннигилятор',
          desc: 'Вращающийся пронзающий луч, сжигающий линии роя.',
          evoDesc: 'Два встречных гипер-луча, разрезающих всю арену!',
        },
      },
      passives: {
        haste: { name: 'Матрица Разгона', desc: 'Ускоряет скорострельность и перезарядку оружия.' },
        magnet: { name: 'Квантовый Магнит', desc: 'Увеличивает радиус притяжения и бонус опыта.' },
        speed: { name: 'Кинетические Двигатели', desc: 'Повышает скорость передвижения Кибер-Ядра.' },
        power: { name: 'Плазменный Усилитель', desc: 'Увеличивает урон всех активных орудий.' },
        armor: { name: 'Нано-Броня', desc: 'Увеличивает макс. ОЗ и восстанавливает корпус.' },
        crit: { name: 'Крит-Конденсатор', desc: 'Повышает шанс и силу критических попаданий.' },
      },
      lab: {
        hp: { name: 'Макс. ОЗ', unit: '+{v} ОЗ' },
        fireRate: { name: 'Скорострельность', unit: '+{v}% Темп' },
        magnet: { name: 'Радиус Магнита', unit: '+{v}% Магнит' },
        speed: { name: 'Скорость', unit: '+{v}% Ход' },
        shield: { name: 'Стартовый Щит', unit: '+{v} Эгида' },
      },
    },
  };

  // =========================================================================
  // 2. WEAPON, PASSIVE & CORE LAB DEFINITIONS + CRISP GEOMETRIC SVG ICONS
  // =========================================================================
  const WEAPON_IDS = ['pulse', 'blades', 'tesla', 'nova', 'missiles', 'laser'];
  const PASSIVE_IDS = ['haste', 'magnet', 'speed', 'power', 'armor', 'crit'];

  const WEAPON_META = {
    pulse: { color: '#00f0ff', glow: 'rgba(0,240,255,0.45)', maxLv: 6 },
    blades: { color: '#00ff9d', glow: 'rgba(0,255,157,0.45)', maxLv: 6 },
    tesla: { color: '#45d9ff', glow: 'rgba(69,217,255,0.45)', maxLv: 6 },
    nova: { color: '#b86bff', glow: 'rgba(184,107,255,0.45)', maxLv: 6 },
    missiles: { color: '#ff8c3a', glow: 'rgba(255,140,58,0.45)', maxLv: 6 },
    laser: { color: '#ff2e93', glow: 'rgba(255,46,147,0.45)', maxLv: 6 },
  };

  const PASSIVE_META = {
    haste: { color: '#00e5ff', glow: 'rgba(0,229,255,0.35)', maxLv: 5 },
    magnet: { color: '#5effb1', glow: 'rgba(94,255,177,0.35)', maxLv: 5 },
    speed: { color: '#70a9ff', glow: 'rgba(112,169,255,0.35)', maxLv: 5 },
    power: { color: '#ff527b', glow: 'rgba(255,82,123,0.35)', maxLv: 5 },
    armor: { color: '#9dff66', glow: 'rgba(157,255,102,0.35)', maxLv: 5 },
    crit: { color: '#ffd447', glow: 'rgba(255,212,71,0.35)', maxLv: 5 },
  };

  const LAB_DEFS = [
    { id: 'hp', step: 20, max: 5, costs: [20, 45, 85, 140, 220] },
    { id: 'fireRate', step: 8, max: 5, costs: [25, 55, 100, 165, 250] },
    { id: 'magnet', step: 22, max: 5, costs: [20, 40, 75, 125, 195] },
    { id: 'speed', step: 6, max: 5, costs: [20, 45, 85, 140, 210] },
    { id: 'shield', step: 1, max: 5, costs: [30, 65, 115, 185, 280] },
  ];

  const ICONS = {
    pulse: '<svg viewBox="0 0 32 32" fill="none"><path d="M5 16h12M19 16l8-6-3 6 3 6-8-6z" stroke="#00f0ff" stroke-width="2.4" stroke-linejoin="round"/><circle cx="8" cy="16" r="3" fill="#00f0ff"/></svg>',
    blades: '<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="5" stroke="#00ff9d" stroke-width="2.2"/><path d="M16 3l3 7-6 1 3-8zm13 13l-7 3-1-6 8 3zM16 29l-3-7 6-1-3 8zM3 16l7-3 1 6-8-3z" fill="#00ff9d"/></svg>',
    tesla: '<svg viewBox="0 0 32 32" fill="none"><path d="M18 3L7 17h8l-2 12 12-15h-8l1-11z" fill="#45d9ff" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    nova: '<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="4" fill="#d9a6ff"/><circle cx="16" cy="16" r="9" stroke="#b86bff" stroke-width="2.2" stroke-dasharray="4 3"/><circle cx="16" cy="16" r="13.5" stroke="#00f0ff" stroke-width="1.6"/></svg>',
    missiles: '<svg viewBox="0 0 32 32" fill="none"><path d="M26 6l-6 14-4-4-4-4L26 6z" fill="#ff8c3a"/><path d="M12 16l-6 10 10-6" stroke="#ffd447" stroke-width="2.2" stroke-linecap="round"/></svg>',
    laser: '<svg viewBox="0 0 32 32" fill="none"><polygon points="6,16 14,10 14,22" fill="#ff2e93"/><line x1="14" y1="16" x2="29" y2="16" stroke="#ff2e93" stroke-width="4" stroke-linecap="round"/><line x1="14" y1="16" x2="29" y2="16" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/></svg>',
    haste: '<svg viewBox="0 0 32 32" fill="none"><path d="M7 22l7-6-7-6m10 12l7-6-7-6" stroke="#00e5ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    magnet: '<svg viewBox="0 0 32 32" fill="none"><path d="M9 7v10a7 7 0 0014 0V7" stroke="#5effb1" stroke-width="3.2" stroke-linecap="round"/><line x1="9" y1="7" x2="9" y2="11" stroke="#fff" stroke-width="3.2"/><line x1="23" y1="7" x2="23" y2="11" stroke="#fff" stroke-width="3.2"/></svg>',
    speed: '<svg viewBox="0 0 32 32" fill="none"><path d="M4 20h10l6-8h8M6 13h7m-5 13h11" stroke="#70a9ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    power: '<svg viewBox="0 0 32 32" fill="none"><polygon points="16,4 27,25 5,25" stroke="#ff527b" stroke-width="2.4" fill="rgba(255,82,123,0.22)"/><circle cx="16" cy="18" r="3" fill="#ff527b"/></svg>',
    armor: '<svg viewBox="0 0 32 32" fill="none"><path d="M16 4l10 4v8c0 6-4 10-10 12C10 26 6 22 6 16V8l10-4z" stroke="#9dff66" stroke-width="2.4" fill="rgba(157,255,102,0.16)"/></svg>',
    crit: '<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="9" stroke="#ffd447" stroke-width="2.2"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5" stroke="#ffd447" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="2.5" fill="#ffd447"/></svg>',
    shard: '<svg viewBox="0 0 32 32" fill="none"><polygon points="16,3 27,16 16,29 5,16" fill="#ffd447" stroke="#fff" stroke-width="1.5"/></svg>',
  };

  // =========================================================================
  // 3. PERSISTENT META STORAGE
  // =========================================================================
  function defaultMeta() {
    return {
      shards: 0,
      bestTime: 0,
      bestKills: 0,
      bestLevel: 1,
      lab: { hp: 0, fireRate: 0, magnet: 0, speed: 0, shield: 0 },
    };
  }

  function loadMeta() {
    const base = defaultMeta();
    try {
      const raw = global.localStorage.getItem(META_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      base.shards = Math.max(0, Number(parsed.shards) || 0);
      base.bestTime = Math.max(0, Number(parsed.bestTime) || 0);
      base.bestKills = Math.max(0, Number(parsed.bestKills) || 0);
      base.bestLevel = Math.max(1, Number(parsed.bestLevel) || 1);
      if (parsed.lab && typeof parsed.lab === 'object') {
        LAB_DEFS.forEach((def) => {
          base.lab[def.id] = Math.min(def.max, Math.max(0, Math.floor(Number(parsed.lab[def.id]) || 0)));
        });
      }
    } catch (_e) {}
    return base;
  }

  function saveMeta(meta) {
    try {
      global.localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (_e) {}
  }

  // =========================================================================
  // 4. DOM REFERENCES
  // =========================================================================
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const els = {
    xpBarWrap: document.getElementById('xpBarWrap'),
    xpBarFill: document.getElementById('xpBarFill'),
    xpBarLabel: document.getElementById('xpBarLabel'),
    hud: document.getElementById('hud'),
    hudLevel: document.getElementById('hudLevel'),
    hudHpFill: document.getElementById('hudHpFill'),
    hudHpText: document.getElementById('hudHpText'),
    hudShieldRow: document.getElementById('hudShieldRow'),
    hudTimer: document.getElementById('hudTimer'),
    hudWave: document.getElementById('hudWave'),
    hudKills: document.getElementById('hudKills'),
    hudShards: document.getElementById('hudShards'),
    btnMouseFollow: document.getElementById('btnMouseFollow'),
    txtMouseFollow: document.getElementById('txtMouseFollow'),
    btnMusic: document.getElementById('btnMusic'),
    btnMute: document.getElementById('btnMute'),
    btnLangHud: document.getElementById('btnLangHud'),
    btnPause: document.getElementById('btnPause'),
    bossHud: document.getElementById('bossHud'),
    bossBadge: document.getElementById('bossBadge'),
    bossHpText: document.getElementById('bossHpText'),
    bossHpFill: document.getElementById('bossHpFill'),
    alertBanner: document.getElementById('alertBanner'),
    loadoutDock: document.getElementById('loadoutDock'),
    weaponSlots: document.getElementById('weaponSlots'),
    passiveChips: document.getElementById('passiveChips'),

    titleOverlay: document.getElementById('titleOverlay'),
    btnTitleMusic: document.getElementById('btnTitleMusic'),
    btnTitleMute: document.getElementById('btnTitleMute'),
    btnLangTitle: document.getElementById('btnLangTitle'),
    txtTitleKicker: document.getElementById('txtTitleKicker'),
    txtGameTitle: document.getElementById('txtGameTitle'),
    txtGameSubtitle: document.getElementById('txtGameSubtitle'),
    lblBestTime: document.getElementById('lblBestTime'),
    valBestTime: document.getElementById('valBestTime'),
    lblBestKills: document.getElementById('lblBestKills'),
    valBestKills: document.getElementById('valBestKills'),
    lblShardBank: document.getElementById('lblShardBank'),
    valShardBank: document.getElementById('valShardBank'),
    btnPlay: document.getElementById('btnPlay'),
    btnOpenLabTitle: document.getElementById('btnOpenLabTitle'),
    txtCoreLabBtn: document.getElementById('txtCoreLabBtn'),
    labAffordDot: document.getElementById('labAffordDot'),
    txtControlsHint: document.getElementById('txtControlsHint'),

    levelUpOverlay: document.getElementById('levelUpOverlay'),
    txtLevelUpKicker: document.getElementById('txtLevelUpKicker'),
    txtLevelUpTitle: document.getElementById('txtLevelUpTitle'),
    txtLevelUpSub: document.getElementById('txtLevelUpSub'),
    upgradeCards: document.getElementById('upgradeCards'),
    btnReroll: document.getElementById('btnReroll'),

    jackpotOverlay: document.getElementById('jackpotOverlay'),
    txtJackpotKicker: document.getElementById('txtJackpotKicker'),
    txtJackpotTitle: document.getElementById('txtJackpotTitle'),
    jackpotList: document.getElementById('jackpotList'),
    btnJackpotClaim: document.getElementById('btnJackpotClaim'),

    labOverlay: document.getElementById('labOverlay'),
    txtLabKicker: document.getElementById('txtLabKicker'),
    txtLabTitle: document.getElementById('txtLabTitle'),
    labShardCount: document.getElementById('labShardCount'),
    labList: document.getElementById('labList'),
    btnLabBack: document.getElementById('btnLabBack'),
    btnLabDeploy: document.getElementById('btnLabDeploy'),

    pauseOverlay: document.getElementById('pauseOverlay'),
    txtPauseKicker: document.getElementById('txtPauseKicker'),
    txtPauseTitle: document.getElementById('txtPauseTitle'),
    btnPauseFollow: document.getElementById('btnPauseFollow'),
    btnPauseMusic: document.getElementById('btnPauseMusic'),
    btnPauseMute: document.getElementById('btnPauseMute'),
    btnResume: document.getElementById('btnResume'),
    btnPauseRestart: document.getElementById('btnPauseRestart'),
    btnPauseMenu: document.getElementById('btnPauseMenu'),

    gameOverOverlay: document.getElementById('gameOverOverlay'),
    txtGameOverKicker: document.getElementById('txtGameOverKicker'),
    txtGameOverTitle: document.getElementById('txtGameOverTitle'),
    newRecordBadge: document.getElementById('newRecordBadge'),
    btnReviveAd: document.getElementById('btnReviveAd'),
    txtReviveBtn: document.getElementById('txtReviveBtn'),
    lblRunTime: document.getElementById('lblRunTime'),
    valRunTime: document.getElementById('valRunTime'),
    lblRunKills: document.getElementById('lblRunKills'),
    valRunKills: document.getElementById('valRunKills'),
    lblRunLevel: document.getElementById('lblRunLevel'),
    valRunLevel: document.getElementById('valRunLevel'),
    lblRunShards: document.getElementById('lblRunShards'),
    valRunShards: document.getElementById('valRunShards'),
    btnDoubleShards: document.getElementById('btnDoubleShards'),
    txtDoubleShards: document.getElementById('txtDoubleShards'),
    btnOpenLabOver: document.getElementById('btnOpenLabOver'),
    txtLabOverBtn: document.getElementById('txtLabOverBtn'),
    valOverBank: document.getElementById('valOverBank'),
    btnRestart: document.getElementById('btnRestart'),
  };

  // =========================================================================
  // 5. ENGINE STATE
  // =========================================================================
  let meta = loadMeta();
  let lang = 'en';
  let vw = 1280;
  let vh = 720;
  let dpr = 1;

  // 'title' | 'playing' | 'levelup' | 'jackpot' | 'paused' | 'gameover' | 'lab'
  let phase = 'title';
  let labReturnPhase = 'title';
  let mouseFollow = false;

  const keys = Object.create(null);
  const pointer = {
    x: 640,
    y: 360,
    inside: false,
  };

  // Virtual touch joystick state
  const joy = {
    active: false,
    pointerId: null,
    originX: 0,
    originY: 0,
    curX: 0,
    curY: 0,
    dx: 0,
    dy: 0,
    maxRadius: 56,
  };

  const camera = {
    x: 0,
    y: 0,
    shake: 0,
  };

  let alertTimeout = null;
  let lastFrameTime = performance.now();
  let hudAccum = 0;

  // Live Run State
  let run = null;

  // Background attract simulation for title screen
  const attract = {
    t: 0,
    cx: 0,
    cy: 0,
    angle: 0,
    enemies: [],
    bolts: [],
    sparks: [],
    arcs: [],
    fireCd: 0,
    teslaCd: 0,
  };

  function seedAttractScene() {
    attract.enemies.length = 0;
    const cols = ['#ff3864', '#a755ff', '#ff9900', '#00f5a0'];
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16 + (i % 2) * 0.14;
      const r = 240 + (i % 3) * 105;
      attract.enemies.push({
        x: Math.cos(a) * r,
        y: Math.sin(a) * r * 0.72,
        color: cols[i % cols.length],
        r: 14 + (i % 3) * 3,
        sides: i % 3 === 0 ? 6 : 3,
      });
    }
  }

  function createFreshRun() {
    const labMaxHp = 100 + meta.lab.hp * 20;
    const labShield = meta.lab.shield;
    return {
      elapsed: 0,
      wave: 1,
      nextBossAt: 60,
      bossCount: 0,
      kills: 0,
      bossesSlain: 0,
      runShards: 0,
      finalShardsAwarded: 0,
      shardsDoubled: false,
      reviveUsed: false,
      freeRerollsLeft: 1,
      level: 1,
      xp: 0,
      xpNeeded: 5,
      pendingLevelUps: 0,
      currentChoices: [],
      newRecord: false,

      player: {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        radius: 17,
        angle: 0,
        hp: labMaxHp,
        maxHp: labMaxHp,
        shield: labShield,
        maxShield: labShield,
        shieldRecharge: 0,
        invuln: 0,
        hitFlash: 0,
      },

      weapons: {
        pulse: 1,
        blades: 0,
        tesla: 0,
        nova: 0,
        missiles: 0,
        laser: 0,
      },

      passives: {
        haste: 0,
        magnet: 0,
        speed: 0,
        power: 0,
        armor: 0,
        crit: 0,
      },

      timers: {
        pulse: 0.2,
        tesla: 1.0,
        nova: 1.6,
        missiles: 1.2,
        laser: 2.0,
        spawn: 0.3,
        bladeAngle: 0,
        outerBladeAngle: 0,
      },

      enemies: [],
      projectiles: [],
      enemyBullets: [],
      missiles: [],
      novas: [],
      arcs: [],
      lasers: [],
      pickups: [],
      chests: [],
      particles: [],
      floatTexts: [],
      nextEnemyId: 1,
    };
  }

  // =========================================================================
  // 6. HELPERS & STAT COMPUTATION
  // =========================================================================
  function t(key) {
    const pack = I18N[lang] || I18N.en;
    return pack[key] || I18N.en[key] || key;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function distSq(ax, ay, bx, by) {
    const dx = ax - bx;
    const dy = ay - by;
    return dx * dx + dy * dy;
  }

  function getPlayerStats() {
    if (!run) return { moveSpeed: 235, haste: 1, damageMult: 1, magnetRadius: 115, xpMult: 1, critChance: 0.08, critMult: 1.75 };
    const p = run.passives;
    const moveSpeed = 235 * (1 + meta.lab.speed * 0.06 + p.speed * 0.12);
    const haste = 1 + meta.lab.fireRate * 0.08 + p.haste * 0.15;
    const damageMult = 1 + p.power * 0.18;
    const magnetRadius = 145 * (1 + meta.lab.magnet * 0.22 + p.magnet * 0.35);
    const xpMult = 1 + p.magnet * 0.15;
    const critChance = 0.08 + p.crit * 0.12;
    const critMult = 1.75 + p.crit * 0.35;
    return { moveSpeed, haste, damageMult, magnetRadius, xpMult, critChance, critMult };
  }

  function canAffordAnyLabUpgrade() {
    for (let i = 0; i < LAB_DEFS.length; i++) {
      const def = LAB_DEFS[i];
      const lv = meta.lab[def.id] || 0;
      if (lv < def.max && meta.shards >= def.costs[lv]) return true;
    }
    return false;
  }

  function showAlert(msg, isDanger, durationMs) {
    els.alertBanner.textContent = msg;
    els.alertBanner.classList.toggle('danger', !!isDanger);
    els.alertBanner.classList.remove('hidden');
    if (alertTimeout) global.clearTimeout(alertTimeout);
    alertTimeout = global.setTimeout(() => {
      els.alertBanner.classList.add('hidden');
    }, durationMs || 2600);
  }

  function addShake(amount) {
    camera.shake = Math.min(18, Math.max(camera.shake, amount));
  }

  function spawnParticles(list, x, y, color, count, speedMin, speedMax, lifeMin, lifeMax, size) {
    if (list.length > 360) count = Math.min(count, 4);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      const life = lifeMin + Math.random() * (lifeMax - lifeMin);
      list.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color,
        life,
        maxLife: life,
        size: size || (2 + Math.random() * 2.5),
      });
    }
  }

  function spawnFloatText(x, y, text, color, scale) {
    if (!run) return;
    if (run.floatTexts.length > 52) run.floatTexts.shift();
    run.floatTexts.push({
      x: x + (Math.random() - 0.5) * 14,
      y: y - 8,
      vy: -42,
      text,
      color,
      scale: scale || 1,
      life: 0.65,
      maxLife: 0.65,
    });
  }

  // =========================================================================
  // 7. LOCALIZATION & UI REFRESH
  // =========================================================================
  function detectInitialLang() {
    if (SDK && typeof SDK.getQueryLang === 'function') {
      const q = SDK.getQueryLang();
      if (q) return q;
    }
    try {
      const saved = global.localStorage.getItem(LANG_KEY);
      if (saved === 'ru' || saved === 'en') return saved;
    } catch (_e) {}
    if (SDK && typeof SDK.getDetectedLang === 'function') {
      return SDK.getDetectedLang();
    }
    return 'en';
  }

  function setLang(nextLang, persist) {
    lang = nextLang === 'ru' ? 'ru' : 'en';
    document.documentElement.lang = lang;
    document.title = t('pageTitle');
    if (persist) {
      try {
        global.localStorage.setItem(LANG_KEY, lang);
      } catch (_e) {}
    }
    applyLocalization();
  }

  function applyLocalization() {
    els.btnLangTitle.textContent = lang.toUpperCase();
    els.btnLangHud.textContent = lang.toUpperCase();
    els.txtTitleKicker.textContent = t('titleKicker');
    els.txtGameTitle.textContent = t('gameTitle');
    els.txtGameSubtitle.textContent = t('gameSubtitle');
    els.lblBestTime.textContent = t('bestTime');
    els.lblBestKills.textContent = t('bestKills');
    els.lblShardBank.textContent = t('shards');
    els.btnPlay.textContent = t('deployCore');
    els.txtCoreLabBtn.textContent = t('coreLab');
    els.txtControlsHint.textContent = t('controlsHint');
    els.txtMouseFollow.textContent = t('follow');
    els.bossBadge.textContent = t('bossName');

    els.txtLevelUpKicker.textContent = t('levelUpKicker');
    els.txtLevelUpTitle.textContent = t('levelUpTitle');
    els.txtLevelUpSub.textContent = t('levelUpSub');
    els.txtJackpotKicker.textContent = t('jackpotKicker');
    els.txtJackpotTitle.textContent = t('jackpotTitle');
    els.btnJackpotClaim.textContent = t('claimResume');

    els.txtLabKicker.textContent = t('labKicker');
    els.txtLabTitle.textContent = t('labTitle');
    els.btnLabBack.textContent = t('back');
    els.btnLabDeploy.textContent = t('deployCore');

    els.txtPauseKicker.textContent = t('pauseKicker');
    els.txtPauseTitle.textContent = t('pauseTitle');
    els.btnResume.textContent = t('resume');
    els.btnPauseRestart.textContent = t('restartRun');
    els.btnPauseMenu.textContent = t('mainMenu');

    els.txtGameOverKicker.textContent = t('gameOverKicker');
    els.txtGameOverTitle.textContent = t('gameOverTitle');
    els.newRecordBadge.textContent = t('newRecord');
    els.lblRunTime.textContent = t('survived');
    els.lblRunKills.textContent = t('kills');
    els.lblRunLevel.textContent = t('level');
    els.lblRunShards.textContent = t('shardsEarned');
    els.txtLabOverBtn.textContent = t('coreLab');
    els.btnRestart.textContent = t('playAgain');

    refreshTitleMetaUI();
    refreshAudioButtons();
    refreshFollowButtons();
    if (phase === 'levelup') renderLevelUpCards();
    if (phase === 'lab') renderLabList();
    if (phase === 'gameover') refreshGameOverButtons();
    if (run) {
      renderLoadoutDock();
      updateHudDOM();
    }
  }

  function refreshTitleMetaUI() {
    els.valBestTime.textContent = formatTime(meta.bestTime);
    els.valBestKills.textContent = String(meta.bestKills);
    els.valShardBank.textContent = '◆ ' + meta.shards;
    els.labAffordDot.classList.toggle('hidden', !canAffordAnyLabUpgrade());
  }

  function refreshAudioButtons() {
    const muted = Audio.userMuted || Audio.sdkMuted;
    const muteIcon = muted ? '🔇' : '🔊';
    els.btnMute.textContent = muteIcon;
    els.btnTitleMute.textContent = muteIcon;
    els.btnMute.classList.toggle('active', !muted);
    els.btnTitleMute.classList.toggle('active', !muted);
    els.btnPauseMute.textContent = muted ? t('soundOff') : t('soundOn');

    const musicOn = Audio.musicEnabled && !muted;
    els.btnMusic.classList.toggle('active', musicOn);
    els.btnTitleMusic.classList.toggle('active', musicOn);
    els.btnPauseMusic.textContent = Audio.musicEnabled ? t('synthwaveOn') : t('synthwaveOff');
  }

  function refreshFollowButtons() {
    els.btnMouseFollow.classList.toggle('active', mouseFollow);
    els.btnMouseFollow.setAttribute('aria-pressed', mouseFollow ? 'true' : 'false');
    els.btnPauseFollow.textContent = mouseFollow ? t('mouseFollowOn') : t('mouseFollowOff');
  }

  function hideAllOverlays() {
    els.titleOverlay.classList.add('hidden');
    els.levelUpOverlay.classList.add('hidden');
    els.jackpotOverlay.classList.add('hidden');
    els.labOverlay.classList.add('hidden');
    els.pauseOverlay.classList.add('hidden');
    els.gameOverOverlay.classList.add('hidden');
  }

  function setGameplayHudVisible(visible) {
    els.xpBarWrap.classList.toggle('hidden', !visible);
    els.hud.classList.toggle('hidden', !visible);
    els.loadoutDock.classList.toggle('hidden', !visible);
    if (!visible) els.bossHud.classList.add('hidden');
  }

  function renderLoadoutDock() {
    if (!run) return;
    let wHtml = '';
    for (let i = 0; i < WEAPON_IDS.length; i++) {
      const id = WEAPON_IDS[i];
      const lv = run.weapons[id] || 0;
      const wm = WEAPON_META[id];
      if (lv > 0) {
        const evo = lv >= 6;
        wHtml +=
          '<div class="w-slot filled' + (evo ? ' evolved' : '') + '" style="--slot-color:' + wm.color + '">' +
          ICONS[id] +
          '<span class="w-slot-lv">' + (evo ? 'EVO' : 'L' + lv) + '</span>' +
          '</div>';
      } else {
        wHtml += '<div class="w-slot" style="opacity:0.35"></div>';
      }
    }
    els.weaponSlots.innerHTML = wHtml;

    let pHtml = '';
    const pDict = (I18N[lang] || I18N.en).passives;
    for (let i = 0; i < PASSIVE_IDS.length; i++) {
      const pid = PASSIVE_IDS[i];
      const lv = run.passives[pid] || 0;
      if (lv > 0) {
        pHtml += '<span class="p-chip">' + pDict[pid].name + ' L' + lv + '</span>';
      }
    }
    els.passiveChips.innerHTML = pHtml;
  }

  function updateHudDOM() {
    if (!run) return;
    const p = run.player;
    const xpPct = clamp((run.xp / Math.max(1, run.xpNeeded)) * 100, 0, 100);
    els.xpBarFill.style.width = xpPct.toFixed(1) + '%';
    els.xpBarLabel.textContent = t('lv') + ' ' + run.level + '  ·  ' + Math.floor(run.xp) + ' / ' + run.xpNeeded + ' XP';

    els.hudLevel.textContent = t('lv') + ' ' + run.level;
    const hpPct = clamp((p.hp / Math.max(1, p.maxHp)) * 100, 0, 100);
    els.hudHpFill.style.width = hpPct.toFixed(1) + '%';
    els.hudHpText.textContent = Math.ceil(p.hp) + ' / ' + Math.ceil(p.maxHp);

    let sHtml = '';
    for (let i = 0; i < p.maxShield; i++) {
      sHtml += '<span class="shield-pip' + (i < p.shield ? ' active' : '') + '"></span>';
    }
    els.hudShieldRow.innerHTML = sHtml;

    els.hudTimer.textContent = formatTime(run.elapsed);
    els.hudWave.textContent = t('wave') + ' ' + run.wave;
    els.hudKills.textContent = String(run.kills);
    els.hudShards.textContent = String(run.runShards);

    // Boss HP bar
    const boss = run.enemies.find((e) => e.type === 'boss');
    if (boss) {
      els.bossHud.classList.remove('hidden');
      const bPct = clamp((boss.hp / boss.maxHp) * 100, 0, 100);
      els.bossHpFill.style.width = bPct.toFixed(1) + '%';
      els.bossHpText.textContent = Math.ceil(bPct) + '%';
    } else {
      els.bossHud.classList.add('hidden');
    }
  }

  // =========================================================================
  // 8. CORE LAB META-UPGRADE MODAL
  // =========================================================================
  function openCoreLab(returnTo) {
    Audio.unlock();
    Audio.playUiClick();
    labReturnPhase = returnTo || 'title';
    phase = 'lab';
    hideAllOverlays();
    setGameplayHudVisible(false);
    renderLabList();
    els.labOverlay.classList.remove('hidden');
    if (SDK) SDK.gameplayStop();
  }

  function renderLabList() {
    els.labShardCount.textContent = String(meta.shards);
    const dict = (I18N[lang] || I18N.en).lab;
    let html = '';
    LAB_DEFS.forEach((def) => {
      const lv = meta.lab[def.id] || 0;
      const isMax = lv >= def.max;
      const cost = isMax ? 0 : def.costs[lv];
      const canBuy = !isMax && meta.shards >= cost;
      const totalBonus = lv * def.step;
      const nextBonus = (lv + 1) * def.step;
      const bonusTxt = isMax
        ? dict[def.id].unit.replace('{v}', String(totalBonus))
        : dict[def.id].unit.replace('{v}', String(totalBonus)) + ' → ' + dict[def.id].unit.replace('{v}', String(nextBonus));

      let pips = '';
      for (let i = 0; i < def.max; i++) {
        pips += '<span class="lab-pip' + (i < lv ? ' on' : '') + '"></span>';
      }

      html +=
        '<div class="lab-row">' +
        '<div class="lab-info">' +
        '<div class="lab-name-line"><span class="lab-name">' + dict[def.id].name + '</span><span class="lab-bonus">' + bonusTxt + '</span></div>' +
        '<div class="lab-pips">' + pips + '</div>' +
        '</div>' +
        '<button class="btn ' + (canBuy ? 'btn-gold' : 'btn-outline') + ' lab-buy-btn" data-lab-id="' + def.id + '"' + (canBuy ? '' : ' disabled') + '>' +
        (isMax ? t('maxed') : t('upgrade') + ' ◆' + cost) +
        '</button>' +
        '</div>';
    });
    els.labList.innerHTML = html;

    els.labList.querySelectorAll('[data-lab-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-lab-id');
        purchaseLabUpgrade(id);
      });
    });
  }

  function purchaseLabUpgrade(id) {
    const def = LAB_DEFS.find((d) => d.id === id);
    if (!def) return;
    const lv = meta.lab[id] || 0;
    if (lv >= def.max) return;
    const cost = def.costs[lv];
    if (meta.shards < cost) return;

    meta.shards -= cost;
    meta.lab[id] = lv + 1;
    saveMeta(meta);
    Audio.unlock();
    Audio.playLevelUp();
    renderLabList();
    refreshTitleMetaUI();
    els.valOverBank.textContent = '◆ ' + meta.shards;
  }

  function closeCoreLab() {
    Audio.playUiClick();
    hideAllOverlays();
    if (labReturnPhase === 'gameover' && run) {
      phase = 'gameover';
      refreshGameOverButtons();
      els.gameOverOverlay.classList.remove('hidden');
    } else {
      phase = 'title';
      refreshTitleMetaUI();
      els.titleOverlay.classList.remove('hidden');
    }
  }

  // =========================================================================
  // 9. UPGRADE CARD SYSTEM (LEVEL-UP + EVOLUTIONS + REROLL + JACKPOT)
  // =========================================================================
  function getWeaponDeltaText(id, nextLv) {
    if (nextLv === 1) return lang === 'ru' ? 'Активация модуля' : 'Unlock Auto-Weapon';
    if (nextLv === 6) return lang === 'ru' ? '★ ЭВОЛЮЦИЯ ОВЕРДРАЙВ' : '★ OVERDRIVE EVOLUTION';
    const map = {
      pulse: ['+25% DMG', '+1 Bolt', '+1 Pierce', '+25% Fire Rate'],
      blades: ['+1 Blade', '+22% Orbit Speed', '+1 Blade & DMG', '+1 Blade & Radius'],
      tesla: ['+1 Chain Jump', '+30% Voltage', '+2 Chain Jumps', '-20% Cooldown'],
      nova: ['+25% Radius', '+30% Blast DMG', '+30% Knockback', '-20% Cooldown'],
      missiles: ['+1 Missile', '+25% Splash', '+1 Missile & DMG', '-22% Cooldown'],
      laser: ['+35% Beam Width', '+1 Sweeping Beam', '+35% Burn DMG', '+1 Sweeping Beam'],
    };
    const arr = map[id] || ['+25% Power'];
    return arr[clamp(nextLv - 2, 0, arr.length - 1)];
  }

  function getPassiveDeltaText(id) {
    const map = {
      haste: '+15% Haste',
      magnet: '+35% Pull · +15% XP',
      speed: '+12% Speed',
      power: '+18% Weapon DMG',
      armor: '+25 Max HP · +35 Heal',
      crit: '+12% Crit · +35% Crit DMG',
    };
    return map[id] || '+15%';
  }

  function buildUpgradePool() {
    const pool = [];
    for (let i = 0; i < WEAPON_IDS.length; i++) {
      const id = WEAPON_IDS[i];
      const lv = run.weapons[id] || 0;
      if (lv < WEAPON_META[id].maxLv) {
        const nextLv = lv + 1;
        // Weight evolutions and new weapons nicely for exciting progression
        const weight = nextLv === 6 ? 4.5 : lv === 0 ? 2.4 : 2.0;
        pool.push({ kind: 'weapon', id, nextLv, weight });
      }
    }
    for (let i = 0; i < PASSIVE_IDS.length; i++) {
      const id = PASSIVE_IDS[i];
      const lv = run.passives[id] || 0;
      if (lv < PASSIVE_META[id].maxLv) {
        pool.push({ kind: 'passive', id, nextLv: lv + 1, weight: 1.45 });
      }
    }
    return pool;
  }

  function rollThreeChoices() {
    const pool = buildUpgradePool();
    const picks = [];
    while (picks.length < 3 && pool.length > 0) {
      let totalW = 0;
      for (let i = 0; i < pool.length; i++) totalW += pool[i].weight;
      let r = Math.random() * totalW;
      let chosenIdx = 0;
      for (let i = 0; i < pool.length; i++) {
        r -= pool[i].weight;
        if (r <= 0) {
          chosenIdx = i;
          break;
        }
      }
      picks.push(pool.splice(chosenIdx, 1)[0]);
    }

    // Fallback bonus cards if player maxed everything
    while (picks.length < 3) {
      picks.push({ kind: 'bonus', id: picks.length % 2 === 0 ? 'heal' : 'shards', nextLv: 1 });
    }
    return picks;
  }

  function openLevelUpModal() {
    if (!run) return;
    phase = 'levelup';
    if (SDK) SDK.gameplayStop();
    Audio.playLevelUp();
    run.currentChoices = rollThreeChoices();
    renderLevelUpCards();
    els.levelUpOverlay.classList.remove('hidden');
  }

  function renderLevelUpCards() {
    if (!run) return;
    const wDict = (I18N[lang] || I18N.en).weapons;
    const pDict = (I18N[lang] || I18N.en).passives;
    let html = '';

    run.currentChoices.forEach((choice, idx) => {
      let tag = '';
      let name = '';
      let desc = '';
      let stat = '';
      let accent = '#00f0ff';
      let glow = 'rgba(0,240,255,0.35)';
      let icon = ICONS.shard;
      let isEvo = false;

      if (choice.kind === 'weapon') {
        const wm = WEAPON_META[choice.id];
        accent = wm.color;
        glow = wm.glow;
        icon = ICONS[choice.id];
        if (choice.nextLv === 6) {
          isEvo = true;
          tag = t('tagEvolve');
          name = wDict[choice.id].evoName;
          desc = wDict[choice.id].evoDesc;
        } else {
          tag = choice.nextLv === 1 ? t('tagNew') : t('tagUpgrade') + ' ' + choice.nextLv;
          name = wDict[choice.id].name;
          desc = wDict[choice.id].desc;
        }
        stat = getWeaponDeltaText(choice.id, choice.nextLv);
      } else if (choice.kind === 'passive') {
        const pm = PASSIVE_META[choice.id];
        accent = pm.color;
        glow = pm.glow;
        icon = ICONS[choice.id];
        tag = t('tagPassive') + ' ' + choice.nextLv;
        name = pDict[choice.id].name;
        desc = pDict[choice.id].desc;
        stat = getPassiveDeltaText(choice.id);
      } else {
        accent = '#ffd447';
        glow = 'rgba(255,212,71,0.4)';
        tag = t('tagBonus');
        if (choice.id === 'heal') {
          icon = ICONS.armor;
          name = t('chestHeal');
          desc = lang === 'ru' ? 'Мгновенное восстановление корпуса.' : 'Instant emergency hull restoration.';
          stat = '+45% HP';
        } else {
          icon = ICONS.shard;
          name = t('chestBonusShards');
          desc = lang === 'ru' ? 'Дополнительные неоновые осколки для Лаборатории.' : 'Bonus Neon Shards banked for Core Lab.';
          stat = '+25 ◆';
        }
      }

      html +=
        '<button type="button" class="up-card' + (isEvo ? ' evolve-card' : '') + '" data-choice-idx="' + idx + '" style="--card-accent:' + accent + ';--card-glow:' + glow + '">' +
        '<span class="up-key">[' + (idx + 1) + ']</span>' +
        '<div class="up-icon">' + icon + '</div>' +
        '<div class="up-body">' +
        '<div class="up-tag">' + tag + '</div>' +
        '<div class="up-name">' + name + '</div>' +
        '<div class="up-desc">' + desc + '</div>' +
        '<div class="up-stat">' + stat + '</div>' +
        '</div>' +
        '</button>';
    });

    els.upgradeCards.innerHTML = html;
    els.upgradeCards.querySelectorAll('[data-choice-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.getAttribute('data-choice-idx'), 10);
        selectUpgradeChoice(i);
      });
    });

    if (run.freeRerollsLeft > 0) {
      els.btnReroll.innerHTML = t('rerollFree');
      els.btnReroll.className = 'btn btn-outline';
    } else {
      els.btnReroll.innerHTML = '<span class="ad-tag">AD</span> ' + t('rerollAd');
      els.btnReroll.className = 'btn btn-gold';
    }
  }

  function applyUpgradeChoice(choice) {
    if (!run || !choice) return;
    if (choice.kind === 'weapon') {
      run.weapons[choice.id] = Math.min(WEAPON_META[choice.id].maxLv, (run.weapons[choice.id] || 0) + 1);
      if (run.weapons[choice.id] === 6) {
        showAlert(t('alertEvolve'), false, 2400);
        if (SDK) SDK.happytime();
      }
      // Reset weapon timer so new weapons fire immediately!
      if (run.timers[choice.id] !== undefined) run.timers[choice.id] = 0.05;
    } else if (choice.kind === 'passive') {
      run.passives[choice.id] = Math.min(PASSIVE_META[choice.id].maxLv, (run.passives[choice.id] || 0) + 1);
      if (choice.id === 'armor') {
        run.player.maxHp += 25;
        run.player.hp = Math.min(run.player.maxHp, run.player.hp + 35);
      }
    } else if (choice.kind === 'bonus') {
      if (choice.id === 'heal') {
        run.player.hp = Math.min(run.player.maxHp, run.player.hp + run.player.maxHp * 0.45);
      } else {
        run.runShards += 25;
      }
    }
    renderLoadoutDock();
    updateHudDOM();
  }

  function selectUpgradeChoice(index) {
    if (phase !== 'levelup' || !run) return;
    const choice = run.currentChoices[index];
    if (!choice) return;
    Audio.unlock();
    Audio.playUiClick();
    applyUpgradeChoice(choice);

    if (run.pendingLevelUps > 0) {
      run.pendingLevelUps--;
      run.currentChoices = rollThreeChoices();
      renderLevelUpCards();
      return;
    }

    els.levelUpOverlay.classList.add('hidden');
    phase = 'playing';
    lastFrameTime = performance.now();
    if (SDK) SDK.gameplayStart();
  }

  function handleRerollClick() {
    if (phase !== 'levelup' || !run) return;
    Audio.unlock();
    Audio.playUiClick();

    if (run.freeRerollsLeft > 0) {
      run.freeRerollsLeft--;
      run.currentChoices = rollThreeChoices();
      renderLevelUpCards();
      return;
    }

    if (SDK && typeof SDK.requestRewardedAd === 'function') {
      SDK.requestRewardedAd({
        onStart: () => Audio.setAdMuted(true),
        onReward: () => {
          Audio.setAdMuted(false);
          if (phase === 'levelup' && run) {
            run.currentChoices = rollThreeChoices();
            renderLevelUpCards();
          }
        },
        onError: () => {
          Audio.setAdMuted(false);
        },
      });
    }
  }

  function openGoldenJackpotModal() {
    if (!run) return;
    phase = 'jackpot';
    if (SDK) {
      SDK.gameplayStop();
      SDK.happytime();
    }
    Audio.playJackpot();

    const rewards = rollThreeChoices();
    const wDict = (I18N[lang] || I18N.en).weapons;
    const pDict = (I18N[lang] || I18N.en).passives;
    const bonusShards = 30 + run.bossesSlain * 10;
    run.runShards += bonusShards;

    let html = '';
    rewards.forEach((choice) => {
      applyUpgradeChoice(choice);
      let title = '';
      let sub = '';
      let icon = ICONS.shard;
      if (choice.kind === 'weapon') {
        icon = ICONS[choice.id];
        title = choice.nextLv === 6 ? wDict[choice.id].evoName : wDict[choice.id].name;
        sub = getWeaponDeltaText(choice.id, choice.nextLv);
      } else if (choice.kind === 'passive') {
        icon = ICONS[choice.id];
        title = pDict[choice.id].name;
        sub = getPassiveDeltaText(choice.id);
      } else {
        title = choice.id === 'heal' ? t('chestHeal') : t('chestBonusShards');
        sub = choice.id === 'heal' ? '+45% HP' : '+25 ◆';
      }
      html +=
        '<div class="jackpot-item">' +
        '<div class="up-icon" style="width:40px;height:40px;flex-shrink:0">' + icon + '</div>' +
        '<div><div class="jackpot-item-name">' + title + '</div><div class="jackpot-item-sub">' + sub + '</div></div>' +
        '</div>';
    });

    html +=
      '<div class="jackpot-item">' +
      '<div class="up-icon" style="width:40px;height:40px;flex-shrink:0;border-color:#ffd447">' + ICONS.shard + '</div>' +
      '<div><div class="jackpot-item-name">' + t('chestBonusShards') + '</div><div class="jackpot-item-sub">+' + bonusShards + ' ◆</div></div>' +
      '</div>';

    els.jackpotList.innerHTML = html;
    els.jackpotOverlay.classList.remove('hidden');
  }

  // =========================================================================
  // 10. RUN LIFECYCLE (START, PAUSE, REVIVE, GAME OVER)
  // =========================================================================
  function startNewRun() {
    Audio.unlock();
    Audio.playUiClick();
    Audio.startMusic();
    run = createFreshRun();
    camera.x = 0;
    camera.y = 0;
    camera.shake = 0;
    joy.active = false;
    joy.dx = 0;
    joy.dy = 0;

    hideAllOverlays();
    setGameplayHudVisible(true);
    phase = 'playing';
    renderLoadoutDock();
    updateHudDOM();
    lastFrameTime = performance.now();

    // Immediate opening swarm ring so neon combat bursts to life in <1s
    for (let i = 0; i < 9; i++) {
      const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.25;
      spawnEnemyAt('swarmer', Math.cos(a) * 320, Math.sin(a) * 320);
    }

    if (SDK) SDK.gameplayStart();
  }

  function pauseGame() {
    if (phase !== 'playing') return;
    phase = 'paused';
    refreshAudioButtons();
    refreshFollowButtons();
    els.pauseOverlay.classList.remove('hidden');
    if (SDK) SDK.gameplayStop();
  }

  function resumeGame() {
    if (phase !== 'paused') return;
    Audio.unlock();
    Audio.playUiClick();
    els.pauseOverlay.classList.add('hidden');
    phase = 'playing';
    lastFrameTime = performance.now();
    if (SDK) SDK.gameplayStart();
  }

  function returnToTitle() {
    Audio.playUiClick();
    Audio.stopMusic();
    phase = 'title';
    run = null;
    hideAllOverlays();
    setGameplayHudVisible(false);
    refreshTitleMetaUI();
    els.titleOverlay.classList.remove('hidden');
    if (SDK) SDK.gameplayStop();
  }

  function triggerGameOver() {
    if (!run || phase === 'gameover') return;
    phase = 'gameover';
    Audio.playGameOver();
    if (SDK) SDK.gameplayStop();

    // Calculate total run shards earned (collected drops + kills + survival bonus)
    const computedBonus = Math.floor(run.kills * 0.65) + Math.floor(run.elapsed / 5) + run.bossesSlain * 20;
    const totalEarned = Math.max(run.kills > 0 ? 12 : 5, run.runShards + computedBonus);

    // Only credit the delta once (in case player revived and later died again)
    const creditDelta = Math.max(0, totalEarned - run.finalShardsAwarded);
    run.finalShardsAwarded = totalEarned;
    meta.shards += creditDelta;

    let isRecord = false;
    if (run.elapsed > meta.bestTime + 0.5) {
      meta.bestTime = Math.floor(run.elapsed);
      isRecord = true;
    }
    if (run.kills > meta.bestKills) {
      meta.bestKills = run.kills;
      isRecord = true;
    }
    if (run.level > meta.bestLevel) {
      meta.bestLevel = run.level;
    }
    run.newRecord = isRecord;
    saveMeta(meta);

    if (isRecord && SDK) {
      SDK.happytime();
    }

    els.valRunTime.textContent = formatTime(run.elapsed);
    els.valRunKills.textContent = String(run.kills);
    els.valRunLevel.textContent = String(run.level);
    els.valRunShards.textContent = '+' + run.finalShardsAwarded;
    els.newRecordBadge.classList.toggle('hidden', !isRecord);
    refreshGameOverButtons();
    els.gameOverOverlay.classList.remove('hidden');
  }

  function refreshGameOverButtons() {
    if (!run) return;
    els.valOverBank.textContent = '◆ ' + meta.shards;
    els.btnReviveAd.disabled = run.reviveUsed;
    els.btnReviveAd.classList.toggle('hidden', run.reviveUsed);
    els.txtReviveBtn.textContent = run.reviveUsed ? t('reviveUsed') : t('reviveBtn');

    els.btnDoubleShards.disabled = run.shardsDoubled;
    els.txtDoubleShards.textContent = run.shardsDoubled ? t('shardsDoubled') : t('doubleShards');
  }

  function handleReviveAd() {
    if (!run || run.reviveUsed || phase !== 'gameover') return;
    Audio.unlock();
    Audio.playUiClick();

    const performRevive = () => {
      if (!run) return;
      run.reviveUsed = true;
      run.player.hp = Math.ceil(run.player.maxHp * 0.65);
      run.player.shield = run.player.maxShield;
      run.player.invuln = 2.6;

      // Giant EMP shockwave clearing non-boss enemies nearby and blasting enemy bullets
      run.enemyBullets.length = 0;
      run.novas.push({ x: run.player.x, y: run.player.y, radius: 20, maxRadius: 420, color: '#00ff9d', life: 0.55, maxLife: 0.55 });
      for (let i = run.enemies.length - 1; i >= 0; i--) {
        const e = run.enemies[i];
        const d = Math.hypot(e.x - run.player.x, e.y - run.player.y);
        if (d < 420) {
          if (e.type === 'boss') {
            damageEnemy(e, 180, false);
          } else {
            spawnParticles(run.particles, e.x, e.y, '#00ff9d', 8, 60, 220, 0.2, 0.45, 3);
            run.enemies.splice(i, 1);
          }
        }
      }

      Audio.playNova();
      addShake(12);
      showAlert(t('alertRevive'), false, 2400);
      els.gameOverOverlay.classList.add('hidden');
      phase = 'playing';
      lastFrameTime = performance.now();
      updateHudDOM();
      if (SDK) SDK.gameplayStart();
    };

    if (SDK && typeof SDK.requestRewardedAd === 'function') {
      SDK.requestRewardedAd({
        onStart: () => Audio.setAdMuted(true),
        onReward: () => {
          Audio.setAdMuted(false);
          performRevive();
        },
        onError: () => {
          Audio.setAdMuted(false);
        },
      });
    } else {
      performRevive();
    }
  }

  function handleDoubleShardsAd() {
    if (!run || run.shardsDoubled || phase !== 'gameover') return;
    Audio.unlock();
    Audio.playUiClick();

    const grantDouble = () => {
      if (!run || run.shardsDoubled) return;
      run.shardsDoubled = true;
      meta.shards += run.finalShardsAwarded;
      run.finalShardsAwarded *= 2;
      saveMeta(meta);
      Audio.playJackpot();
      els.valRunShards.textContent = '+' + run.finalShardsAwarded + ' (2×)';
      refreshGameOverButtons();
      refreshTitleMetaUI();
    };

    if (SDK && typeof SDK.requestRewardedAd === 'function') {
      SDK.requestRewardedAd({
        onStart: () => Audio.setAdMuted(true),
        onReward: () => {
          Audio.setAdMuted(false);
          grantDouble();
        },
        onError: () => {
          Audio.setAdMuted(false);
        },
      });
    } else {
      grantDouble();
    }
  }

  function handlePlayAgain() {
    Audio.unlock();
    Audio.playUiClick();
    if (SDK && typeof SDK.requestMidgameAd === 'function') {
      SDK.requestMidgameAd({
        onStart: () => Audio.setAdMuted(true),
        onFinish: () => {
          Audio.setAdMuted(false);
          startNewRun();
        },
      });
    } else {
      startNewRun();
    }
  }

  // =========================================================================
  // 11. ENEMY SPAWNING & AI
  // =========================================================================
  function spawnEnemyAt(type, x, y) {
    if (!run) return;
    const tMin = run.elapsed / 60;
    const hpScale = 1 + tMin * 0.55 + Math.max(0, run.wave - 1) * 0.16;
    const spdScale = 1 + Math.min(0.45, tMin * 0.08);
    const id = run.nextEnemyId++;

    const clampedX = clamp(x, -HALF_WORLD + 32, HALF_WORLD - 32);
    const clampedY = clamp(y, -HALF_WORLD + 32, HALF_WORLD - 32);

    if (type === 'swarmer') {
      run.enemies.push({
        id,
        type,
        x: clampedX,
        y: clampedY,
        vx: 0,
        vy: 0,
        radius: 13,
        hp: 26 * hpScale,
        maxHp: 26 * hpScale,
        speed: 98 * spdScale,
        damage: 14,
        xp: 1.5,
        color: '#ff3864',
        angle: 0,
        hitFlash: 0,
        stun: 0,
        bladeCd: 0,
      });
    } else if (type === 'dasher') {
      run.enemies.push({
        id,
        type,
        x: clampedX,
        y: clampedY,
        vx: 0,
        vy: 0,
        radius: 15,
        hp: 42 * hpScale,
        maxHp: 42 * hpScale,
        speed: 108 * spdScale,
        damage: 19,
        xp: 2.5,
        color: '#ff9900',
        angle: 0,
        hitFlash: 0,
        stun: 0,
        bladeCd: 0,
        dashState: 'chase', // 'chase' | 'charge' | 'dash'
        dashTimer: 1.8 + Math.random() * 1.4,
        dashDirX: 0,
        dashDirY: 0,
      });
    } else if (type === 'hex') {
      run.enemies.push({
        id,
        type,
        x: clampedX,
        y: clampedY,
        vx: 0,
        vy: 0,
        radius: 21,
        hp: 105 * hpScale,
        maxHp: 105 * hpScale,
        speed: 68 * spdScale,
        damage: 24,
        xp: 5,
        color: '#a755ff',
        angle: 0,
        hitFlash: 0,
        stun: 0,
        bladeCd: 0,
      });
    } else if (type === 'splitter') {
      run.enemies.push({
        id,
        type,
        x: clampedX,
        y: clampedY,
        vx: 0,
        vy: 0,
        radius: 17,
        hp: 58 * hpScale,
        maxHp: 58 * hpScale,
        speed: 86 * spdScale,
        damage: 17,
        xp: 3,
        color: '#00f5a0',
        angle: 0,
        hitFlash: 0,
        stun: 0,
        bladeCd: 0,
      });
    } else if (type === 'mini') {
      run.enemies.push({
        id,
        type,
        x: clampedX,
        y: clampedY,
        vx: 0,
        vy: 0,
        radius: 9,
        hp: 15 * hpScale,
        maxHp: 15 * hpScale,
        speed: 138 * spdScale,
        damage: 10,
        xp: 1,
        color: '#64ffda',
        angle: 0,
        hitFlash: 0,
        stun: 0,
        bladeCd: 0,
      });
    } else if (type === 'boss') {
      const bossNum = run.bossCount + 1;
      const bossHp = (1150 + bossNum * 650) * (1 + tMin * 0.25);
      run.enemies.push({
        id,
        type: 'boss',
        x: clampedX,
        y: clampedY,
        vx: 0,
        vy: 0,
        radius: 44,
        hp: bossHp,
        maxHp: bossHp,
        speed: 74,
        damage: 30,
        xp: 28,
        color: '#ff2e93',
        angle: 0,
        shieldAngle: 0,
        hitFlash: 0,
        stun: 0,
        bladeCd: 0,
        fireCd: 2.2,
      });
    }
  }

  function spawnWaveEnemy() {
    if (!run || run.enemies.length >= 135) return;
    const p = run.player;
    const dist = Math.max(vw, vh) * 0.52 + 70 + Math.random() * 90;
    const angle = Math.random() * Math.PI * 2;
    const ex = clamp(p.x + Math.cos(angle) * dist, -HALF_WORLD + 40, HALF_WORLD - 40);
    const ey = clamp(p.y + Math.sin(angle) * dist, -HALF_WORLD + 40, HALF_WORLD - 40);

    const r = Math.random();
    const sec = run.elapsed;
    let type = 'swarmer';
    if (sec > 32 && r < 0.17) type = 'splitter';
    else if (sec > 18 && r < 0.35) type = 'hex';
    else if (sec > 9 && r < 0.56) type = 'dasher';
    spawnEnemyAt(type, ex, ey);
  }

  function spawnBoss() {
    if (!run) return;
    const p = run.player;
    const a = Math.random() * Math.PI * 2;
    const dist = Math.min(vw, vh) * 0.52 + 120;
    spawnEnemyAt('boss', p.x + Math.cos(a) * dist, p.y + Math.sin(a) * dist);
    run.bossCount++;
    Audio.playBossAlarm();
    addShake(10);
    showAlert(t('alertBoss'), true, 3200);
  }

  // =========================================================================
  // 12. COMBAT DAMAGE, DEATH, PICKUPS & AUTO-WEAPONS
  // =========================================================================
  function rollDamage(baseDmg) {
    const stats = getPlayerStats();
    let dmg = baseDmg * stats.damageMult;
    const isCrit = Math.random() < stats.critChance;
    if (isCrit) dmg *= stats.critMult;
    return { dmg, isCrit };
  }

  function damageEnemy(enemy, rawDmg, forceCrit) {
    if (!run || enemy.hp <= 0) return false;
    const rolled = rollDamage(rawDmg);
    const dmg = rolled.dmg;
    const isCrit = forceCrit || rolled.isCrit;

    enemy.hp -= dmg;
    enemy.hitFlash = 0.11;

    if (enemy.type === 'boss' || isCrit || Math.random() < 0.35) {
      spawnFloatText(
        enemy.x,
        enemy.y - enemy.radius * 0.6,
        String(Math.round(dmg)) + (isCrit ? '!' : ''),
        isCrit ? '#ffd447' : '#ffffff',
        isCrit ? 1.2 : 0.92
      );
    }

    if (enemy.hp <= 0) {
      killEnemy(enemy);
      return true;
    }
    return false;
  }

  function killEnemy(enemy) {
    run.kills++;
    const pCount = enemy.type === 'boss' ? 42 : enemy.type === 'hex' ? 14 : 9;
    spawnParticles(run.particles, enemy.x, enemy.y, enemy.color, pCount, 70, enemy.type === 'boss' ? 340 : 210, 0.22, 0.58, enemy.type === 'boss' ? 4.5 : 2.8);

    if (enemy.type === 'splitter') {
      for (let i = 0; i < 3; i++) {
        const a = (Math.PI * 2 * i) / 3 + Math.random() * 0.4;
        spawnEnemyAt('mini', enemy.x + Math.cos(a) * 16, enemy.y + Math.sin(a) * 16);
      }
    }

    if (enemy.type === 'boss') {
      run.bossesSlain++;
      Audio.playExplosion(true);
      addShake(15);
      run.chests.push({ x: enemy.x, y: enemy.y, pulse: 0 });
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        run.pickups.push({
          kind: 'shard',
          x: enemy.x + Math.cos(a) * 26,
          y: enemy.y + Math.sin(a) * 26,
          val: 3,
          magnetized: false,
        });
      }
      showAlert(t('alertBossSlain'), false, 3400);
      if (SDK) SDK.happytime();
    } else {
      // Drop XP shard
      run.pickups.push({
        kind: 'xp',
        x: enemy.x,
        y: enemy.y,
        val: enemy.xp,
        tier: enemy.xp >= 4 ? 'gold' : enemy.xp >= 2 ? 'magenta' : 'cyan',
        magnetized: false,
      });

      // Chance to drop Neon Shard currency crystal
      const shardChance = enemy.type === 'hex' ? 0.36 : 0.14;
      if (Math.random() < shardChance) {
        run.pickups.push({
          kind: 'shard',
          x: enemy.x + (Math.random() - 0.5) * 16,
          y: enemy.y + (Math.random() - 0.5) * 16,
          val: enemy.type === 'hex' ? 3 : 1,
          magnetized: false,
        });
      }

      // Rare Nano-Repair Heart drop when wounded
      if (run.player.hp < run.player.maxHp * 0.72 && Math.random() < 0.035) {
        run.pickups.push({
          kind: 'heal',
          x: enemy.x,
          y: enemy.y,
          val: 22,
          magnetized: false,
        });
      }
    }
  }

  function findNearestEnemy(x, y, maxRange) {
    let best = null;
    let bestD2 = maxRange ? maxRange * maxRange : Infinity;
    for (let i = 0; i < run.enemies.length; i++) {
      const e = run.enemies[i];
      if (e.hp <= 0) continue;
      const d2 = distSq(x, y, e.x, e.y);
      if (d2 < bestD2) {
        bestD2 = d2;
        best = e;
      }
    }
    return best;
  }

  function findPriorityTarget(x, y, maxRange) {
    let best = null;
    let bestScore = -1;
    const maxD2 = maxRange * maxRange;
    for (let i = 0; i < run.enemies.length; i++) {
      const e = run.enemies[i];
      if (e.hp <= 0) continue;
      const d2 = distSq(x, y, e.x, e.y);
      if (d2 > maxD2) continue;
      const score = e.maxHp * 1.4 - Math.sqrt(d2) * 0.45 + (e.type === 'boss' ? 800 : 0);
      if (score > bestScore) {
        bestScore = score;
        best = e;
      }
    }
    return best;
  }

  function updateWeapons(dt) {
    const p = run.player;
    const stats = getPlayerStats();

    // 1. PULSE BLASTER / HYPER-NOVA GATLING
    const pulseLv = run.weapons.pulse;
    if (pulseLv > 0) {
      run.timers.pulse -= dt * stats.haste;
      if (run.timers.pulse <= 0) {
        const target = findNearestEnemy(p.x, p.y, 520);
        if (target) {
          const evo = pulseLv >= 6;
          const cd = evo ? 0.14 : Math.max(0.18, 0.36 - pulseLv * 0.032);
          run.timers.pulse = cd;
          const baseAngle = Math.atan2(target.y - p.y, target.x - p.x);
          const count = evo ? 3 : pulseLv >= 5 ? 3 : pulseLv >= 3 ? 2 : 1;
          const spread = evo ? 0.14 : 0.12;
          const dmg = evo ? 34 : 21 + pulseLv * 6;
          const pierce = evo ? 3 : pulseLv >= 4 ? 2 : 1;

          for (let i = 0; i < count; i++) {
            const offset = count === 1 ? 0 : (i - (count - 1) / 2) * spread;
            const a = baseAngle + offset;
            run.projectiles.push({
              x: p.x + Math.cos(a) * 18,
              y: p.y + Math.sin(a) * 18,
              vx: Math.cos(a) * (evo ? 760 : 620),
              vy: Math.sin(a) * (evo ? 760 : 620),
              dmg,
              pierce,
              hitIds: Object.create(null),
              life: 1.15,
              color: evo ? (i === 1 ? '#ff2e93' : '#00f0ff') : '#00f0ff',
              radius: evo ? 6 : 4.5,
              evo,
            });
          }
          Audio.playPew(evo);
        } else {
          run.timers.pulse = 0.08;
        }
      }
    }

    // 2. ORBITAL BLADES / PHANTOM SAWSTORM
    const bladeLv = run.weapons.blades;
    if (bladeLv > 0) {
      const evo = bladeLv >= 6;
      const spinSpeed = (2.6 + bladeLv * 0.45) * (0.8 + stats.haste * 0.25);
      run.timers.bladeAngle += dt * spinSpeed;
      run.timers.outerBladeAngle -= dt * spinSpeed * 0.78;

      const innerCount = evo ? 6 : Math.min(5, 1 + bladeLv);
      const innerR = evo ? 86 : 74 + bladeLv * 5;
      const bladeDmg = evo ? 34 : 18 + bladeLv * 5;

      const bladePositions = [];
      for (let i = 0; i < innerCount; i++) {
        const a = run.timers.bladeAngle + (Math.PI * 2 * i) / innerCount;
        bladePositions.push({ x: p.x + Math.cos(a) * innerR, y: p.y + Math.sin(a) * innerR, r: 16 });
      }
      if (evo) {
        const outerR = 148;
        for (let i = 0; i < 4; i++) {
          const a = run.timers.outerBladeAngle + (Math.PI * 2 * i) / 4;
          bladePositions.push({ x: p.x + Math.cos(a) * outerR, y: p.y + Math.sin(a) * outerR, r: 18 });
        }
      }

      for (let i = run.enemies.length - 1; i >= 0; i--) {
        const e = run.enemies[i];
        if (e.hp <= 0 || e.bladeCd > 0) continue;
        for (let b = 0; b < bladePositions.length; b++) {
          const bp = bladePositions[b];
          const rr = bp.r + e.radius;
          if (distSq(bp.x, bp.y, e.x, e.y) <= rr * rr) {
            e.bladeCd = 0.22;
            const ang = Math.atan2(e.y - p.y, e.x - p.x);
            const kb = e.type === 'boss' ? 4 : 18;
            e.x += Math.cos(ang) * kb;
            e.y += Math.sin(ang) * kb;
            spawnParticles(run.particles, bp.x, bp.y, '#00ff9d', 4, 60, 160, 0.12, 0.28, 2);
            Audio.playBladeSlice();
            damageEnemy(e, bladeDmg, false);
            break;
          }
        }
      }
    }

    // 3. CHAIN ARC TESLA / STORM CONDUIT
    const teslaLv = run.weapons.tesla;
    if (teslaLv > 0) {
      run.timers.tesla -= dt * stats.haste;
      if (run.timers.tesla <= 0) {
        const evo = teslaLv >= 6;
        const first = findNearestEnemy(p.x, p.y, 460);
        if (first) {
          run.timers.tesla = evo ? 0.72 : Math.max(0.85, 1.55 - teslaLv * 0.14);
          const chains = evo ? 2 : 1;
          const jumps = evo ? 8 : 2 + teslaLv;
          const dmg = evo ? 48 : 24 + teslaLv * 8;

          for (let c = 0; c < chains; c++) {
            const visited = new Set();
            let curX = p.x;
            let curY = p.y;
            let target = c === 0 ? first : null;

            for (let j = 0; j < jumps; j++) {
              if (!target) {
                let best = null;
                let bestD2 = 240 * 240;
                for (let k = 0; k < run.enemies.length; k++) {
                  const cand = run.enemies[k];
                  if (cand.hp <= 0 || visited.has(cand.id)) continue;
                  const d2 = distSq(curX, curY, cand.x, cand.y);
                  if (d2 < bestD2) {
                    bestD2 = d2;
                    best = cand;
                  }
                }
                target = best;
              }
              if (!target) break;
              visited.add(target.id);
              run.arcs.push({
                x1: curX,
                y1: curY,
                x2: target.x,
                y2: target.y,
                color: evo ? '#8cf8ff' : '#45d9ff',
                life: 0.24,
                maxLife: 0.24,
              });
              curX = target.x;
              curY = target.y;
              if (target.type !== 'boss') target.stun = Math.max(target.stun, 0.14);
              spawnParticles(run.particles, target.x, target.y, '#45d9ff', 4, 50, 140, 0.12, 0.25, 2);
              damageEnemy(target, dmg * Math.pow(0.92, j), false);
              target = null;
            }
          }
          Audio.playZap();
        } else {
          run.timers.tesla = 0.2;
        }
      }
    }

    // 4. NOVA SHOCKWAVE / SINGULARITY PULSE
    const novaLv = run.weapons.nova;
    if (novaLv > 0) {
      run.timers.nova -= dt * stats.haste;
      if (run.timers.nova <= 0) {
        const evo = novaLv >= 6;
        run.timers.nova = evo ? 1.85 : Math.max(2.0, 3.3 - novaLv * 0.24);
        const maxR = evo ? 290 : 155 + novaLv * 24;
        const dmg = evo ? 64 : 28 + novaLv * 11;

        const fireRing = (color, radiusScale) => {
          const r = maxR * radiusScale;
          run.novas.push({ x: p.x, y: p.y, radius: 18, maxRadius: r, color, life: 0.42, maxLife: 0.42 });
          for (let i = run.enemies.length - 1; i >= 0; i--) {
            const e = run.enemies[i];
            if (e.hp <= 0) continue;
            const d = Math.hypot(e.x - p.x, e.y - p.y);
            if (d <= r + e.radius) {
              const ang = Math.atan2(e.y - p.y, e.x - p.x);
              const kb = e.type === 'boss' ? 14 : (46 + novaLv * 9);
              e.x += Math.cos(ang) * kb;
              e.y += Math.sin(ang) * kb;
              damageEnemy(e, dmg, false);
            }
          }
        };

        fireRing(evo ? '#ffd447' : '#b86bff', 1.0);
        if (evo) fireRing('#00f0ff', 0.72);
        Audio.playNova();
        addShake(evo ? 6 : 3.5);
      }
    }

    // 5. HOMING MICRO-MISSILES / SWARM BARRAGE
    const missileLv = run.weapons.missiles;
    if (missileLv > 0) {
      run.timers.missiles -= dt * stats.haste;
      if (run.timers.missiles <= 0) {
        const target = findPriorityTarget(p.x, p.y, 760);
        if (target) {
          const evo = missileLv >= 6;
          run.timers.missiles = evo ? 1.05 : Math.max(1.25, 2.2 - missileLv * 0.18);
          const count = evo ? 6 : 1 + Math.ceil(missileLv * 0.65);
          const dmg = evo ? 56 : 32 + missileLv * 10;
          const splash = evo ? 88 : 54 + missileLv * 7;

          for (let i = 0; i < count; i++) {
            const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
            run.missiles.push({
              x: p.x,
              y: p.y,
              vx: Math.cos(a) * 260,
              vy: Math.sin(a) * 260,
              speed: evo ? 470 : 390,
              dmg,
              splash,
              targetId: target.id,
              life: 2.6,
              color: evo ? '#ffd447' : '#ff8c3a',
              trail: [],
            });
          }
          Audio.playMissileLaunch();
        } else {
          run.timers.missiles = 0.25;
        }
      }
    }

    // 6. LASER PRISM BEAM / SOLAR ANNIHILATOR
    const laserLv = run.weapons.laser;
    if (laserLv > 0) {
      run.timers.laser -= dt * stats.haste;
      if (run.timers.laser <= 0) {
        const target = findNearestEnemy(p.x, p.y, 650);
        const evo = laserLv >= 6;
        run.timers.laser = evo ? 2.15 : Math.max(2.3, 3.6 - laserLv * 0.22);
        const baseA = target ? Math.atan2(target.y - p.y, target.x - p.x) : p.angle;
        const beamCount = evo ? 2 : laserLv >= 5 ? 3 : laserLv >= 3 ? 2 : 1;
        const width = evo ? 20 : 9 + laserLv * 2.2;
        const dur = evo ? 1.45 : 0.95 + laserLv * 0.1;
        const dps = evo ? 175 : 75 + laserLv * 24;

        for (let i = 0; i < beamCount; i++) {
          run.lasers.push({
            angle: baseA + (Math.PI * 2 * i) / beamCount,
            sweepRate: evo ? 1.35 : 0.85,
            width,
            length: evo ? 620 : 460 + laserLv * 24,
            dps,
            life: dur,
            maxLife: dur,
            tickCd: 0,
            color: evo ? '#ffd447' : '#ff2e93',
            evo,
          });
        }
        Audio.playLaserBeam();
      }
    }
  }

  // =========================================================================
  // 13. MAIN SIMULATION UPDATE
  // =========================================================================
  function updatePlaying(dt) {
    run.elapsed += dt;
    run.wave = 1 + Math.floor(run.elapsed / 30);

    // Boss wave every 60s
    if (run.elapsed >= run.nextBossAt) {
      run.nextBossAt += 60;
      spawnBoss();
    }

    // Continuous escalating swarm spawner
    run.timers.spawn -= dt;
    if (run.timers.spawn <= 0) {
      const interval = Math.max(0.16, 0.62 - run.elapsed * 0.0042);
      run.timers.spawn = interval;
      const batch = run.elapsed > 55 ? 4 : run.elapsed > 20 ? 3 : 2;
      for (let i = 0; i < batch; i++) spawnWaveEnemy();
    }

    // ---- Player Movement ----
    const p = run.player;
    const stats = getPlayerStats();
    let ix = 0;
    let iy = 0;
    if (keys.KeyW || keys.ArrowUp) iy -= 1;
    if (keys.KeyS || keys.ArrowDown) iy += 1;
    if (keys.KeyA || keys.ArrowLeft) ix -= 1;
    if (keys.KeyD || keys.ArrowRight) ix += 1;

    if (joy.active && (Math.abs(joy.dx) > 0.04 || Math.abs(joy.dy) > 0.04)) {
      ix = joy.dx;
      iy = joy.dy;
    } else if (ix === 0 && iy === 0 && mouseFollow && pointer.inside) {
      const worldMouseX = camera.x - vw / 2 + pointer.x;
      const worldMouseY = camera.y - vh / 2 + pointer.y;
      const mdx = worldMouseX - p.x;
      const mdy = worldMouseY - p.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist > 14) {
        const factor = Math.min(1, mdist / 70);
        ix = (mdx / mdist) * factor;
        iy = (mdy / mdist) * factor;
      }
    } else if (ix !== 0 || iy !== 0) {
      const len = Math.hypot(ix, iy);
      ix /= len;
      iy /= len;
    }

    p.vx = ix * stats.moveSpeed;
    p.vy = iy * stats.moveSpeed;
    p.x = clamp(p.x + p.vx * dt, -HALF_WORLD + p.radius, HALF_WORLD - p.radius);
    p.y = clamp(p.y + p.vy * dt, -HALF_WORLD + p.radius, HALF_WORLD - p.radius);
    if (Math.abs(p.vx) > 4 || Math.abs(p.vy) > 4) {
      p.angle = Math.atan2(p.vy, p.vx);
    }

    if (p.invuln > 0) p.invuln = Math.max(0, p.invuln - dt);
    if (p.hitFlash > 0) p.hitFlash = Math.max(0, p.hitFlash - dt);

    // Shield recharge over 18s when below maxShield
    if (p.maxShield > 0 && p.shield < p.maxShield) {
      p.shieldRecharge += dt;
      if (p.shieldRecharge >= 18) {
        p.shieldRecharge = 0;
        p.shield++;
        spawnFloatText(p.x, p.y - 24, 'AEGIS +1', '#00f0ff', 1.0);
      }
    }

    // Smooth camera follow
    camera.x += (p.x - camera.x) * Math.min(1, dt * 8.5);
    camera.y += (p.y - camera.y) * Math.min(1, dt * 8.5);
    if (camera.shake > 0) camera.shake = Math.max(0, camera.shake - dt * 28);

    // ---- Auto-Weapons ----
    updateWeapons(dt);

    // ---- Projectiles ----
    for (let i = run.projectiles.length - 1; i >= 0; i--) {
      const b = run.projectiles[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
      if (b.life <= 0) {
        run.projectiles.splice(i, 1);
        continue;
      }
      for (let j = run.enemies.length - 1; j >= 0; j--) {
        const e = run.enemies[j];
        if (e.hp <= 0 || b.hitIds[e.id]) continue;
        const rr = b.radius + e.radius;
        if (distSq(b.x, b.y, e.x, e.y) <= rr * rr) {
          b.hitIds[e.id] = true;
          b.pierce--;
          spawnParticles(run.particles, b.x, b.y, b.color, b.evo ? 5 : 3, 50, 160, 0.1, 0.24, 2);
          damageEnemy(e, b.dmg, false);
          if (b.pierce <= 0) {
            run.projectiles.splice(i, 1);
            break;
          }
        }
      }
    }

    // ---- Homing Missiles ----
    for (let i = run.missiles.length - 1; i >= 0; i--) {
      const m = run.missiles[i];
      m.life -= dt;
      if (m.life <= 0) {
        run.missiles.splice(i, 1);
        continue;
      }

      let tgt = run.enemies.find((e) => e.id === m.targetId && e.hp > 0);
      if (!tgt) {
        tgt = findNearestEnemy(m.x, m.y, 680);
        if (tgt) m.targetId = tgt.id;
      }
      if (tgt) {
        const desired = Math.atan2(tgt.y - m.y, tgt.x - m.x);
        const curA = Math.atan2(m.vy, m.vx);
        let diff = desired - curA;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const nextA = curA + clamp(diff, -dt * 6.8, dt * 6.8);
        m.vx = Math.cos(nextA) * m.speed;
        m.vy = Math.sin(nextA) * m.speed;
      }

      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.trail.push({ x: m.x, y: m.y });
      if (m.trail.length > 9) m.trail.shift();

      let exploded = false;
      for (let j = run.enemies.length - 1; j >= 0; j--) {
        const e = run.enemies[j];
        if (e.hp <= 0) continue;
        const rr = 9 + e.radius;
        if (distSq(m.x, m.y, e.x, e.y) <= rr * rr) {
          exploded = true;
          break;
        }
      }
      if (exploded) {
        run.novas.push({ x: m.x, y: m.y, radius: 10, maxRadius: m.splash, color: m.color, life: 0.25, maxLife: 0.25 });
        spawnParticles(run.particles, m.x, m.y, m.color, 11, 70, 220, 0.16, 0.36, 3);
        Audio.playExplosion(false);
        for (let j = run.enemies.length - 1; j >= 0; j--) {
          const e = run.enemies[j];
          if (e.hp <= 0) continue;
          if (distSq(m.x, m.y, e.x, e.y) <= (m.splash + e.radius) * (m.splash + e.radius)) {
            damageEnemy(e, m.dmg, false);
          }
        }
        run.missiles.splice(i, 1);
      }
    }

    // ---- Laser Prism Beams ----
    for (let i = run.lasers.length - 1; i >= 0; i--) {
      const l = run.lasers[i];
      l.life -= dt;
      if (l.life <= 0) {
        run.lasers.splice(i, 1);
        continue;
      }
      l.angle += l.sweepRate * dt;
      l.tickCd -= dt;
      if (l.tickCd <= 0) {
        l.tickCd = 0.1;
        const dx = Math.cos(l.angle);
        const dy = Math.sin(l.angle);
        for (let j = run.enemies.length - 1; j >= 0; j--) {
          const e = run.enemies[j];
          if (e.hp <= 0) continue;
          const relX = e.x - p.x;
          const relY = e.y - p.y;
          const proj = relX * dx + relY * dy;
          if (proj < 0 || proj > l.length) continue;
          const perp = Math.abs(relX * dy - relY * dx);
          if (perp <= l.width * 0.65 + e.radius) {
            spawnParticles(run.particles, e.x, e.y, l.color, 2, 40, 120, 0.1, 0.22, 2);
            damageEnemy(e, l.dps * 0.1, false);
          }
        }
      }
    }

    // ---- Visual Effects Decay ----
    for (let i = run.novas.length - 1; i >= 0; i--) {
      const n = run.novas[i];
      n.life -= dt;
      if (n.life <= 0) {
        run.novas.splice(i, 1);
      } else {
        const prog = 1 - n.life / n.maxLife;
        n.radius = n.maxRadius * (0.15 + 0.85 * Math.pow(prog, 0.65));
      }
    }

    for (let i = run.arcs.length - 1; i >= 0; i--) {
      run.arcs[i].life -= dt;
      if (run.arcs[i].life <= 0) run.arcs.splice(i, 1);
    }

    // ---- Enemy AI, Separation & Contact Damage ----
    for (let i = run.enemies.length - 1; i >= 0; i--) {
      const e = run.enemies[i];
      if (e.hp <= 0) {
        run.enemies.splice(i, 1);
        continue;
      }

      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
      if (e.bladeCd > 0) e.bladeCd = Math.max(0, e.bladeCd - dt);
      if (e.stun > 0) {
        e.stun = Math.max(0, e.stun - dt);
        continue;
      }

      const dx = p.x - e.x;
      const dy = p.y - e.y;
      const d = Math.hypot(dx, dy) || 1;
      const nx = dx / d;
      const ny = dy / d;

      if (e.type === 'dasher') {
        e.dashTimer -= dt;
        if (e.dashState === 'chase') {
          e.vx = nx * e.speed;
          e.vy = ny * e.speed;
          e.angle = Math.atan2(ny, nx);
          if (e.dashTimer <= 0 && d < 360) {
            e.dashState = 'charge';
            e.dashTimer = 0.55;
            e.dashDirX = nx;
            e.dashDirY = ny;
          }
        } else if (e.dashState === 'charge') {
          e.vx *= 0.85;
          e.vy *= 0.85;
          e.angle = Math.atan2(e.dashDirY, e.dashDirX);
          if (e.dashTimer <= 0) {
            e.dashState = 'dash';
            e.dashTimer = 0.42;
            e.vx = e.dashDirX * 365;
            e.vy = e.dashDirY * 365;
          }
        } else {
          if (e.dashTimer <= 0) {
            e.dashState = 'chase';
            e.dashTimer = 2.0 + Math.random();
          }
        }
      } else if (e.type === 'boss') {
        e.vx = nx * e.speed;
        e.vy = ny * e.speed;
        e.angle += dt * 0.9;
        e.shieldAngle -= dt * 1.4;
        e.fireCd -= dt;
        if (e.fireCd <= 0) {
          e.fireCd = 2.4;
          const orbCount = 10;
          const baseA = Math.atan2(ny, nx);
          for (let k = 0; k < orbCount; k++) {
            const a = baseA + (Math.PI * 2 * k) / orbCount;
            run.enemyBullets.push({
              x: e.x + Math.cos(a) * e.radius,
              y: e.y + Math.sin(a) * e.radius,
              vx: Math.cos(a) * 210,
              vy: Math.sin(a) * 210,
              radius: 7,
              damage: 16,
              life: 3.4,
            });
          }
        }
      } else {
        e.vx = nx * e.speed;
        e.vy = ny * e.speed;
        e.angle = e.type === 'swarmer' ? Math.atan2(ny, nx) : e.angle + dt * 1.6;
      }

      e.x = clamp(e.x + e.vx * dt, -HALF_WORLD + e.radius, HALF_WORLD - e.radius);
      e.y = clamp(e.y + e.vy * dt, -HALF_WORLD + e.radius, HALF_WORLD - e.radius);

      // Soft neighbor push so swarmers form clean readable silhouettes
      if (i > 0) {
        const other = run.enemies[i - 1];
        const ox = e.x - other.x;
        const oy = e.y - other.y;
        const minD = e.radius + other.radius;
        const od2 = ox * ox + oy * oy;
        if (od2 > 0.1 && od2 < minD * minD) {
          const od = Math.sqrt(od2);
          const push = (minD - od) * 0.25;
          e.x += (ox / od) * push;
          e.y += (oy / od) * push;
        }
      }

      // Player contact damage
      const hitDist = e.radius + p.radius - 2;
      if (distSq(e.x, e.y, p.x, p.y) <= hitDist * hitDist) {
        damagePlayer(e.damage);
        if (phase !== 'playing') return;
      }
    }

    // ---- Boss Enemy Bullets ----
    for (let i = run.enemyBullets.length - 1; i >= 0; i--) {
      const eb = run.enemyBullets[i];
      eb.x += eb.vx * dt;
      eb.y += eb.vy * dt;
      eb.life -= dt;
      if (eb.life <= 0) {
        run.enemyBullets.splice(i, 1);
        continue;
      }
      const rr = eb.radius + p.radius - 2;
      if (distSq(eb.x, eb.y, p.x, p.y) <= rr * rr) {
        run.enemyBullets.splice(i, 1);
        damagePlayer(eb.damage);
        if (phase !== 'playing') return;
      }
    }

    // ---- XP Shards, Currency Shards & Heals (Magnet Pull) ----
    const magR2 = stats.magnetRadius * stats.magnetRadius;
    for (let i = run.pickups.length - 1; i >= 0; i--) {
      const pk = run.pickups[i];
      const d2 = distSq(pk.x, pk.y, p.x, p.y);
      if (d2 < magR2) pk.magnetized = true;
      if (pk.magnetized) {
        const d = Math.sqrt(d2) || 1;
        const pullSpd = 540;
        pk.x += ((p.x - pk.x) / d) * pullSpd * dt;
        pk.y += ((p.y - pk.y) / d) * pullSpd * dt;
      }

      if (d2 <= (p.radius + 13) * (p.radius + 13)) {
        if (pk.kind === 'xp') {
          run.xp += pk.val * stats.xpMult;
          Audio.playXpPickup(pk.tier === 'gold');
          while (run.xp >= run.xpNeeded) {
            run.xp -= run.xpNeeded;
            run.level++;
            run.xpNeeded = Math.round(5 + run.level * 4.5 + Math.pow(run.level, 1.32));
            run.pendingLevelUps++;
          }
        } else if (pk.kind === 'shard') {
          run.runShards += pk.val;
          Audio.playXpPickup(true);
          spawnFloatText(p.x, p.y - 22, '+' + pk.val + ' ◆', '#ffd447', 1.05);
        } else if (pk.kind === 'heal') {
          p.hp = Math.min(p.maxHp, p.hp + pk.val);
          Audio.playXpPickup(true);
          spawnFloatText(p.x, p.y - 22, '+' + pk.val + ' HP', '#00ff9d', 1.05);
        }
        run.pickups.splice(i, 1);
      }
    }

    // ---- Golden Jackpot Chests ----
    for (let i = run.chests.length - 1; i >= 0; i--) {
      const ch = run.chests[i];
      ch.pulse += dt * 4;
      const d2 = distSq(ch.x, ch.y, p.x, p.y);
      if (d2 < 140 * 140) {
        const d = Math.sqrt(d2) || 1;
        ch.x += ((p.x - ch.x) / d) * 260 * dt;
        ch.y += ((p.y - ch.y) / d) * 260 * dt;
      }
      if (d2 <= (p.radius + 24) * (p.radius + 24)) {
        run.chests.splice(i, 1);
        openGoldenJackpotModal();
        return;
      }
    }

    // ---- Particles & Float Texts ----
    updateParticles(run.particles, dt);
    for (let i = run.floatTexts.length - 1; i >= 0; i--) {
      const ft = run.floatTexts[i];
      ft.life -= dt;
      ft.y += ft.vy * dt;
      if (ft.life <= 0) run.floatTexts.splice(i, 1);
    }

    // Trigger Level-Up Modal if leveled up
    if (run.pendingLevelUps > 0) {
      run.pendingLevelUps--;
      updateHudDOM();
      openLevelUpModal();
      return;
    }

    hudAccum += dt;
    if (hudAccum >= 0.08) {
      hudAccum = 0;
      updateHudDOM();
    }
  }

  function damagePlayer(amount) {
    const p = run.player;
    if (p.invuln > 0) return;

    if (p.shield > 0) {
      p.shield--;
      p.shieldRecharge = 0;
      p.invuln = 0.65;
      p.hitFlash = 0.25;
      Audio.playPlayerHit(true);
      addShake(6);
      run.novas.push({ x: p.x, y: p.y, radius: 14, maxRadius: 120, color: '#00f0ff', life: 0.28, maxLife: 0.28 });
      spawnFloatText(p.x, p.y - 24, 'SHIELD!', '#00f0ff', 1.1);
      updateHudDOM();
      return;
    }

    p.hp = Math.max(0, p.hp - amount);
    p.invuln = 0.45;
    p.hitFlash = 0.24;
    Audio.playPlayerHit(false);
    addShake(8);
    spawnParticles(run.particles, p.x, p.y, '#ff4769', 10, 70, 210, 0.16, 0.38, 3);
    updateHudDOM();

    if (p.hp <= 0) {
      triggerGameOver();
    }
  }

  function updateParticles(list, dt) {
    for (let i = list.length - 1; i >= 0; i--) {
      const pt = list[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        list.splice(i, 1);
      } else {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.94;
        pt.vy *= 0.94;
      }
    }
  }

  // =========================================================================
  // 14. LIVE TITLE SCREEN ATTRACT SIMULATION
  // =========================================================================
  function updateAttract(dt) {
    attract.t += dt;
    attract.cx = Math.cos(attract.t * 0.45) * 180;
    attract.cy = Math.sin(attract.t * 0.62) * 110;
    attract.angle += dt * 3.1;

    if (attract.enemies.length < 18 && Math.random() < dt * 3.2) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.max(vw, vh) * 0.48;
      attract.enemies.push({
        x: attract.cx + Math.cos(a) * r,
        y: attract.cy + Math.sin(a) * r,
        color: Math.random() < 0.5 ? '#ff3864' : Math.random() < 0.5 ? '#a755ff' : '#ff9900',
        r: 13 + Math.random() * 5,
        sides: Math.random() < 0.5 ? 3 : 6,
      });
    }

    attract.fireCd -= dt;
    if (attract.fireCd <= 0 && attract.enemies.length > 0) {
      attract.fireCd = 0.22;
      let nearest = attract.enemies[0];
      let bestD = Infinity;
      for (let i = 0; i < attract.enemies.length; i++) {
        const d = distSq(attract.cx, attract.cy, attract.enemies[i].x, attract.enemies[i].y);
        if (d < bestD) {
          bestD = d;
          nearest = attract.enemies[i];
        }
      }
      const a = Math.atan2(nearest.y - attract.cy, nearest.x - attract.cx);
      attract.bolts.push({ x: attract.cx, y: attract.cy, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, life: 1.0 });
    }

    attract.teslaCd -= dt;
    if (attract.teslaCd <= 0 && attract.enemies.length >= 2) {
      attract.teslaCd = 1.1;
      const e0 = attract.enemies[0];
      const e1 = attract.enemies[1];
      attract.arcs.push({ x1: attract.cx, y1: attract.cy, x2: e0.x, y2: e0.y, life: 0.25, maxLife: 0.25, color: '#45d9ff' });
      attract.arcs.push({ x1: e0.x, y1: e0.y, x2: e1.x, y2: e1.y, life: 0.25, maxLife: 0.25, color: '#45d9ff' });
    }

    for (let i = attract.enemies.length - 1; i >= 0; i--) {
      const e = attract.enemies[i];
      const dx = attract.cx - e.x;
      const dy = attract.cy - e.y;
      const d = Math.hypot(dx, dy) || 1;
      e.x += (dx / d) * 85 * dt;
      e.y += (dy / d) * 85 * dt;
      if (d < 85) {
        spawnParticles(attract.sparks, e.x, e.y, e.color, 8, 60, 190, 0.2, 0.45, 2.5);
        attract.enemies.splice(i, 1);
      }
    }

    for (let i = attract.bolts.length - 1; i >= 0; i--) {
      const b = attract.bolts[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
      let hit = false;
      for (let j = attract.enemies.length - 1; j >= 0; j--) {
        const e = attract.enemies[j];
        if (distSq(b.x, b.y, e.x, e.y) < (e.r + 8) * (e.r + 8)) {
          spawnParticles(attract.sparks, e.x, e.y, e.color, 7, 50, 170, 0.16, 0.35, 2.4);
          attract.enemies.splice(j, 1);
          hit = true;
          break;
        }
      }
      if (hit || b.life <= 0) attract.bolts.splice(i, 1);
    }

    for (let i = attract.arcs.length - 1; i >= 0; i--) {
      attract.arcs[i].life -= dt;
      if (attract.arcs[i].life <= 0) attract.arcs.splice(i, 1);
    }
    updateParticles(attract.sparks, dt);
  }

  // =========================================================================
  // 15. CANVAS RENDERING (60 FPS NEON CYBER-ARENA)
  // =========================================================================
  function drawArenaGrid(camX, camY) {
    // Deep cyber gradient background
    const grad = ctx.createRadialGradient(vw * 0.5, vh * 0.5, 40, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.78);
    grad.addColorStop(0, '#0c1533');
    grad.addColorStop(0.55, '#070c20');
    grad.addColorStop(1, '#040712');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, vw, vh);

    // Subtle parallax cyber grid
    const grid = 64;
    const ox = -((camX % grid) + grid) % grid;
    const oy = -((camY % grid) + grid) % grid;

    ctx.strokeStyle = 'rgba(0, 240, 255, 0.065)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = ox; x < vw; x += grid) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, vh);
    }
    for (let y = oy; y < vh; y += grid) {
      ctx.moveTo(0, y);
      ctx.lineTo(vw, y);
    }
    ctx.stroke();

    // Major grid accents every 4 cells
    const major = grid * 4;
    const mox = -((camX % major) + major) % major;
    const moy = -((camY % major) + major) % major;
    ctx.strokeStyle = 'rgba(155, 92, 255, 0.09)';
    ctx.beginPath();
    for (let x = mox; x < vw; x += major) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, vh);
    }
    for (let y = moy; y < vh; y += major) {
      ctx.moveTo(0, y);
      ctx.lineTo(vw, y);
    }
    ctx.stroke();
  }

  function drawJaggedArc(x1, y1, x2, y2, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const segs = 5;
    for (let i = 1; i < segs; i++) {
      const f = i / segs;
      const mx = x1 + (x2 - x1) * f + (Math.random() - 0.5) * 18;
      const my = y1 + (y2 - y1) * f + (Math.random() - 0.5) * 18;
      ctx.lineTo(mx, my);
    }
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function drawSawBlade(x, y, radius, spin, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(spin);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    const teeth = 6;
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (Math.PI * i) / teeth;
      const r = i % 2 === 0 ? radius : radius * 0.52;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#050814';
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCore(x, y, angle, shieldCount, hitFlash, invuln, magRadius) {
    // Subtle Magnet Aura ring
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.12)';
    ctx.setLineDash([7, 9]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, magRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Aegis Hex Shield Bubble
    if (shieldCount > 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.65)';
      ctx.fillStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6 + performance.now() * 0.0012;
        const r = 27;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Core Ship / Geometric Cyber-Core
    ctx.save();
    ctx.translate(x, y);
    if (invuln > 0 && Math.floor(invuln * 16) % 2 === 0) ctx.globalAlpha = 0.55;

    // Outer glow halo
    const halo = ctx.createRadialGradient(0, 0, 4, 0, 0, 34);
    halo.addColorStop(0, hitFlash > 0 ? 'rgba(255,71,105,0.65)' : 'rgba(0,240,255,0.45)');
    halo.addColorStop(1, 'rgba(0,240,255,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();

    // Rotating outer geometric octagon ring
    ctx.rotate(angle);
    ctx.strokeStyle = hitFlash > 0 ? '#ff4769' : '#00f0ff';
    ctx.fillStyle = '#091838';
    ctx.lineWidth = 2.6;
    ctx.shadowColor = hitFlash > 0 ? '#ff4769' : '#00f0ff';
    ctx.shadowBlur = 16;

    ctx.beginPath();
    ctx.moveTo(21, 0);
    ctx.lineTo(7, 15);
    ctx.lineTo(-14, 12);
    ctx.lineTo(-19, 0);
    ctx.lineTo(-14, -12);
    ctx.lineTo(7, -15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner blazing plasma nucleus
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(2, 0, 6.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#00f0ff';
    ctx.beginPath();
    ctx.arc(2, 0, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawEnemy(e) {
    ctx.save();
    ctx.translate(e.x, e.y);
    const fillCol = e.hitFlash > 0 ? '#ffffff' : e.color;

    if (e.type === 'swarmer' || e.type === 'mini') {
      ctx.rotate(e.angle);
      ctx.fillStyle = fillCol;
      ctx.shadowColor = e.color;
      ctx.shadowBlur = 10;
      const r = e.radius;
      ctx.beginPath();
      ctx.moveTo(r * 1.2, 0);
      ctx.lineTo(-r * 0.85, r * 0.85);
      ctx.lineTo(-r * 0.45, 0);
      ctx.lineTo(-r * 0.85, -r * 0.85);
      ctx.closePath();
      ctx.fill();
    } else if (e.type === 'dasher') {
      if (e.dashState === 'charge') {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 153, 0, 0.72)';
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(e.dashDirX * 260, e.dashDirY * 260);
        ctx.stroke();
        ctx.restore();
      }
      ctx.rotate(e.angle);
      ctx.fillStyle = fillCol;
      ctx.shadowColor = e.color;
      ctx.shadowBlur = 13;
      const r = e.radius;
      ctx.beginPath();
      ctx.moveTo(r * 1.35, 0);
      ctx.lineTo(0, r * 0.75);
      ctx.lineTo(-r * 1.25, 0);
      ctx.lineTo(0, -r * 0.75);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else if (e.type === 'hex') {
      ctx.rotate(e.angle);
      ctx.strokeStyle = fillCol;
      ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : 'rgba(167, 85, 255, 0.28)';
      ctx.lineWidth = 3;
      ctx.shadowColor = e.color;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        if (i === 0) ctx.moveTo(Math.cos(a) * e.radius, Math.sin(a) * e.radius);
        else ctx.lineTo(Math.cos(a) * e.radius, Math.sin(a) * e.radius);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, e.radius * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = fillCol;
      ctx.fill();
    } else if (e.type === 'splitter') {
      ctx.rotate(e.angle);
      ctx.strokeStyle = fillCol;
      ctx.lineWidth = 4;
      ctx.shadowColor = e.color;
      ctx.shadowBlur = 13;
      ctx.beginPath();
      ctx.arc(0, 0, e.radius * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 3; i++) {
        const a = (Math.PI * 2 * i) / 3;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * e.radius * 0.85, Math.sin(a) * e.radius * 0.85, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (e.type === 'boss') {
      // Giant Shielded Reactor Boss
      ctx.save();
      ctx.rotate(e.shieldAngle);
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 5;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 16;
      for (let i = 0; i < 4; i++) {
        const startA = (Math.PI * 2 * i) / 4;
        ctx.beginPath();
        ctx.arc(0, 0, e.radius + 11, startA, startA + 0.95);
        ctx.stroke();
      }
      ctx.restore();

      ctx.rotate(e.angle);
      ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : 'rgba(255, 46, 147, 0.35)';
      ctx.strokeStyle = fillCol;
      ctx.lineWidth = 4;
      ctx.shadowColor = '#ff2e93';
      ctx.shadowBlur = 24;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        const r = i % 2 === 0 ? e.radius : e.radius * 0.78;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner blazing reactor core
      ctx.fillStyle = '#ffd447';
      ctx.beginPath();
      ctx.arc(0, 0, e.radius * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mini HP bar for damaged tanky enemies
    if (e.type === 'hex' && e.hp < e.maxHp) {
      ctx.rotate(-e.angle);
      const bw = 32;
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(-bw / 2, -e.radius - 10, bw, 4);
      ctx.fillStyle = '#c58cff';
      ctx.fillRect(-bw / 2, -e.radius - 10, bw * clamp(e.hp / e.maxHp, 0, 1), 4);
    }

    ctx.restore();
  }

  function renderAttract() {
    drawArenaGrid(attract.cx, attract.cy);
    ctx.save();
    ctx.translate(vw / 2 - attract.cx, vh / 2 - attract.cy);

    // Orbiting blades
    for (let i = 0; i < 4; i++) {
      const a = attract.angle + (Math.PI * 2 * i) / 4;
      drawSawBlade(attract.cx + Math.cos(a) * 82, attract.cy + Math.sin(a) * 82, 14, attract.angle * 3, '#00ff9d');
    }

    // Bolts
    for (let i = 0; i < attract.bolts.length; i++) {
      const b = attract.bolts[i];
      ctx.fillStyle = '#00f0ff';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(b.x, b.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Arcs
    for (let i = 0; i < attract.arcs.length; i++) {
      const arc = attract.arcs[i];
      drawJaggedArc(arc.x1, arc.y1, arc.x2, arc.y2, arc.color, arc.life / arc.maxLife);
    }

    // Enemies
    for (let i = 0; i < attract.enemies.length; i++) {
      const e = attract.enemies[i];
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.fillStyle = e.color;
      ctx.shadowColor = e.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let s = 0; s < e.sides; s++) {
        const a = (Math.PI * 2 * s) / e.sides + attract.t;
        if (s === 0) ctx.moveTo(Math.cos(a) * e.r, Math.sin(a) * e.r);
        else ctx.lineTo(Math.cos(a) * e.r, Math.sin(a) * e.r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Sparks
    for (let i = 0; i < attract.sparks.length; i++) {
      const pt = attract.sparks[i];
      ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    drawCore(attract.cx, attract.cy, attract.t * 0.9, 1, 0, 0, 115);
    ctx.restore();
  }

  function renderRun() {
    const sx = camera.shake > 0 ? (Math.random() - 0.5) * camera.shake : 0;
    const sy = camera.shake > 0 ? (Math.random() - 0.5) * camera.shake : 0;
    const camX = camera.x + sx;
    const camY = camera.y + sy;

    drawArenaGrid(camX, camY);

    ctx.save();
    ctx.translate(vw / 2 - camX, vh / 2 - camY);

    // Arena Boundary Neon Wall
    ctx.strokeStyle = 'rgba(255, 46, 147, 0.65)';
    ctx.lineWidth = 4;
    ctx.shadowColor = '#ff2e93';
    ctx.shadowBlur = 18;
    ctx.strokeRect(-HALF_WORLD, -HALF_WORLD, WORLD_SIZE, WORLD_SIZE);
    ctx.shadowBlur = 0;

    // Nova Shockwave Rings
    for (let i = 0; i < run.novas.length; i++) {
      const n = run.novas[i];
      const alpha = clamp(n.life / n.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = n.color;
      ctx.lineWidth = 5 * alpha + 1.5;
      ctx.shadowColor = n.color;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Pickups (XP Shards, Currency Shards, Heals)
    for (let i = 0; i < run.pickups.length; i++) {
      const pk = run.pickups[i];
      if (Math.abs(pk.x - camX) > vw * 0.65 || Math.abs(pk.y - camY) > vh * 0.65) continue;
      ctx.save();
      ctx.translate(pk.x, pk.y);
      if (pk.kind === 'xp') {
        const col = pk.tier === 'gold' ? '#ffd447' : pk.tier === 'magenta' ? '#ff47b8' : '#00f0ff';
        const r = pk.tier === 'gold' ? 7 : pk.tier === 'magenta' ? 6 : 5;
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.lineTo(r * 0.72, 0);
        ctx.lineTo(0, r);
        ctx.lineTo(-r * 0.72, 0);
        ctx.closePath();
        ctx.fill();
      } else if (pk.kind === 'shard') {
        ctx.fillStyle = '#ffd447';
        ctx.shadowColor = '#ffd447';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(6, 0);
        ctx.lineTo(0, 8);
        ctx.lineTo(-6, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#00ff9d';
        ctx.shadowColor = '#00ff9d';
        ctx.shadowBlur = 12;
        ctx.fillRect(-6, -2.2, 12, 4.4);
        ctx.fillRect(-2.2, -6, 4.4, 12);
      }
      ctx.restore();
    }

    // Golden Jackpot Chests
    for (let i = 0; i < run.chests.length; i++) {
      const ch = run.chests[i];
      const sc = 1 + Math.sin(ch.pulse) * 0.1;
      ctx.save();
      ctx.translate(ch.x, ch.y);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#ffd447';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#ffd447';
      ctx.shadowBlur = 22;
      ctx.fillRect(-15, -12, 30, 24);
      ctx.strokeRect(-15, -12, 30, 24);
      ctx.fillStyle = '#1b1100';
      ctx.fillRect(-15, -2, 30, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-3, -5, 6, 10);
      ctx.restore();
    }

    // Laser Prism Beams
    const p = run.player;
    for (let i = 0; i < run.lasers.length; i++) {
      const l = run.lasers[i];
      const alpha = clamp(l.life / Math.min(0.2, l.maxLife), 0, 1);
      const ex = p.x + Math.cos(l.angle) * l.length;
      const ey = p.y + Math.sin(l.angle) * l.length;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = l.color;
      ctx.lineWidth = l.width;
      ctx.lineCap = 'round';
      ctx.shadowColor = l.color;
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = l.width * 0.32;
      ctx.stroke();
      ctx.restore();
    }

    // Enemies
    for (let i = 0; i < run.enemies.length; i++) {
      const e = run.enemies[i];
      if (Math.abs(e.x - camX) > vw * 0.72 || Math.abs(e.y - camY) > vh * 0.72) continue;
      drawEnemy(e);
    }

    // Orbital Blades
    const bladeLv = run.weapons.blades;
    if (bladeLv > 0) {
      const evo = bladeLv >= 6;
      const innerCount = evo ? 6 : Math.min(5, 1 + bladeLv);
      const innerR = evo ? 86 : 74 + bladeLv * 5;
      for (let i = 0; i < innerCount; i++) {
        const a = run.timers.bladeAngle + (Math.PI * 2 * i) / innerCount;
        drawSawBlade(p.x + Math.cos(a) * innerR, p.y + Math.sin(a) * innerR, 15, run.timers.bladeAngle * 3.2, evo ? '#ffd447' : '#00ff9d');
      }
      if (evo) {
        for (let i = 0; i < 4; i++) {
          const a = run.timers.outerBladeAngle + (Math.PI * 2 * i) / 4;
          drawSawBlade(p.x + Math.cos(a) * 148, p.y + Math.sin(a) * 148, 17, -run.timers.bladeAngle * 4, '#00ff9d');
        }
      }
    }

    // Player Projectiles
    for (let i = 0; i < run.projectiles.length; i++) {
      const b = run.projectiles[i];
      ctx.save();
      ctx.strokeStyle = b.color;
      ctx.lineWidth = b.radius * 1.1;
      ctx.lineCap = 'round';
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - b.vx * 0.025, b.y - b.vy * 0.025);
      ctx.stroke();
      ctx.restore();
    }

    // Homing Missiles & Exhaust Trails
    for (let i = 0; i < run.missiles.length; i++) {
      const m = run.missiles[i];
      if (m.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 3;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.moveTo(m.trail[0].x, m.trail[0].y);
        for (let k = 1; k < m.trail.length; k++) ctx.lineTo(m.trail[k].x, m.trail[k].y);
        ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(Math.atan2(m.vy, m.vx));
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = m.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-6, 4.5);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-6, -4.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Boss Bullets
    for (let i = 0; i < run.enemyBullets.length; i++) {
      const eb = run.enemyBullets[i];
      ctx.save();
      ctx.fillStyle = '#ff4769';
      ctx.shadowColor = '#ff2e93';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(eb.x, eb.y, eb.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(eb.x, eb.y, eb.radius * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Chain Arc Tesla Lightning
    for (let i = 0; i < run.arcs.length; i++) {
      const arc = run.arcs[i];
      drawJaggedArc(arc.x1, arc.y1, arc.x2, arc.y2, arc.color, clamp(arc.life / arc.maxLife, 0, 1));
    }

    // Particles
    for (let i = 0; i < run.particles.length; i++) {
      const pt = run.particles[i];
      ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    // Player Cyber-Core
    const stats = getPlayerStats();
    drawCore(p.x, p.y, p.angle, p.shield, p.hitFlash, p.invuln, stats.magnetRadius);

    // Mouse-Follow Subtle Tether
    if (mouseFollow && pointer.inside && phase === 'playing') {
      const wx = camX - vw / 2 + pointer.x;
      const wy = camY - vh / 2 + pointer.y;
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.28)';
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(wx, wy);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(wx, wy, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Floating Damage Numbers
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < run.floatTexts.length; i++) {
      const ft = run.floatTexts[i];
      ctx.save();
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.font = '900 ' + Math.round(13 * ft.scale) + 'px "Segoe UI", system-ui, sans-serif';
      ctx.fillStyle = ft.color;
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 4;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    ctx.restore();

    // Off-screen Golden Chest Pointer Arrow
    for (let i = 0; i < run.chests.length; i++) {
      const ch = run.chests[i];
      const sxPos = ch.x - camX + vw / 2;
      const syPos = ch.y - camY + vh / 2;
      if (sxPos < 24 || sxPos > vw - 24 || syPos < 24 || syPos > vh - 24) {
        const ang = Math.atan2(ch.y - p.y, ch.x - p.x);
        const ix = clamp(vw / 2 + Math.cos(ang) * (vw * 0.42), 36, vw - 36);
        const iy = clamp(vh / 2 + Math.sin(ang) * (vh * 0.36), 86, vh - 86);
        ctx.save();
        ctx.translate(ix, iy);
        ctx.rotate(ang);
        ctx.fillStyle = '#ffd447';
        ctx.shadowColor = '#ffd447';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.lineTo(-8, 9);
        ctx.lineTo(-4, 0);
        ctx.lineTo(-8, -9);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    // Virtual Mobile Thumbstick Overlay
    if (phase === 'playing' && (joy.active || vw <= 680)) {
      const bx = joy.active ? joy.originX : 82;
      const by = joy.active ? joy.originY : vh - 118;
      const kx = joy.active ? joy.originX + joy.dx * joy.maxRadius : bx;
      const ky = joy.active ? joy.originY + joy.dy * joy.maxRadius : by;

      ctx.save();
      ctx.globalAlpha = joy.active ? 0.85 : 0.34;
      ctx.strokeStyle = '#00f0ff';
      ctx.fillStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, joy.maxRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(0, 240, 255, 0.55)';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(kx, ky, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // =========================================================================
  // 16. MAIN ANIMATION LOOP & RESIZE
  // =========================================================================
  function resizeCanvas() {
    vw = Math.max(320, global.innerWidth);
    vh = Math.max(320, global.innerHeight);
    dpr = Math.min(2, global.devicePixelRatio || 1);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    if (phase === 'playing' && run) {
      updatePlaying(dt);
      renderRun();
    } else if (run && (phase === 'levelup' || phase === 'jackpot' || phase === 'paused' || phase === 'gameover')) {
      renderRun();
    } else {
      updateAttract(dt);
      renderAttract();
    }

    global.requestAnimationFrame(tick);
  }

  // =========================================================================
  // 17. INPUT & EVENT BINDINGS
  // =========================================================================
  function bindEvents() {
    global.addEventListener('resize', resizeCanvas);

    global.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      keys[e.code] = true;

      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (phase === 'playing') pauseGame();
        else if (phase === 'paused') resumeGame();
        else if (phase === 'lab') closeCoreLab();
      } else if (e.code === 'KeyM') {
        Audio.unlock();
        Audio.toggleMute();
        refreshAudioButtons();
      } else if (e.code === 'KeyF') {
        mouseFollow = !mouseFollow;
        refreshFollowButtons();
      } else if (phase === 'levelup') {
        if (e.code === 'Digit1') selectUpgradeChoice(0);
        else if (e.code === 'Digit2') selectUpgradeChoice(1);
        else if (e.code === 'Digit3') selectUpgradeChoice(2);
      }
    });

    global.addEventListener('keyup', (e) => {
      keys[e.code] = false;
    });

    global.addEventListener('blur', () => {
      for (const k in keys) keys[k] = false;
      joy.active = false;
      joy.dx = 0;
      joy.dy = 0;
      if (phase === 'playing') pauseGame();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && phase === 'playing') {
        pauseGame();
      }
    });

    // Pointer & Virtual Thumbstick on Canvas
    canvas.addEventListener('pointerdown', (e) => {
      Audio.unlock();
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      if (phase !== 'playing') return;

      if (e.pointerType === 'touch' || vw <= 680) {
        joy.active = true;
        joy.pointerId = e.pointerId;
        joy.originX = e.clientX;
        joy.originY = e.clientY;
        joy.curX = e.clientX;
        joy.curY = e.clientY;
        joy.dx = 0;
        joy.dy = 0;
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch (_err) {}
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      if (joy.active && e.pointerId === joy.pointerId) {
        joy.curX = e.clientX;
        joy.curY = e.clientY;
        const ox = joy.curX - joy.originX;
        const oy = joy.curY - joy.originY;
        const dist = Math.hypot(ox, oy);
        if (dist > 2) {
          const mag = Math.min(1, dist / joy.maxRadius);
          joy.dx = (ox / dist) * mag;
          joy.dy = (oy / dist) * mag;
        } else {
          joy.dx = 0;
          joy.dy = 0;
        }
      }
    });

    const endJoy = (e) => {
      if (joy.active && e.pointerId === joy.pointerId) {
        joy.active = false;
        joy.pointerId = null;
        joy.dx = 0;
        joy.dy = 0;
      }
    };
    canvas.addEventListener('pointerup', endJoy);
    canvas.addEventListener('pointercancel', endJoy);
    canvas.addEventListener('pointerleave', () => {
      pointer.inside = false;
    });

    // Buttons
    els.btnPlay.addEventListener('click', startNewRun);
    els.btnOpenLabTitle.addEventListener('click', () => openCoreLab('title'));
    els.btnOpenLabOver.addEventListener('click', () => openCoreLab('gameover'));
    els.btnLabBack.addEventListener('click', closeCoreLab);
    els.btnLabDeploy.addEventListener('click', startNewRun);

    els.btnReroll.addEventListener('click', handleRerollClick);
    els.btnJackpotClaim.addEventListener('click', () => {
      Audio.playUiClick();
      els.jackpotOverlay.classList.add('hidden');
      phase = 'playing';
      lastFrameTime = performance.now();
      if (SDK) SDK.gameplayStart();
    });

    els.btnPause.addEventListener('click', pauseGame);
    els.btnResume.addEventListener('click', resumeGame);
    els.btnPauseRestart.addEventListener('click', startNewRun);
    els.btnPauseMenu.addEventListener('click', returnToTitle);

    els.btnReviveAd.addEventListener('click', handleReviveAd);
    els.btnDoubleShards.addEventListener('click', handleDoubleShardsAd);
    els.btnRestart.addEventListener('click', handlePlayAgain);

    const toggleFollow = () => {
      Audio.unlock();
      Audio.playUiClick();
      mouseFollow = !mouseFollow;
      refreshFollowButtons();
    };
    els.btnMouseFollow.addEventListener('click', toggleFollow);
    els.btnPauseFollow.addEventListener('click', toggleFollow);

    const toggleMusic = () => {
      Audio.unlock();
      Audio.toggleMusic();
      Audio.playUiClick();
      refreshAudioButtons();
    };
    els.btnMusic.addEventListener('click', toggleMusic);
    els.btnTitleMusic.addEventListener('click', toggleMusic);
    els.btnPauseMusic.addEventListener('click', toggleMusic);

    const toggleMute = () => {
      Audio.unlock();
      Audio.toggleMute();
      refreshAudioButtons();
    };
    els.btnMute.addEventListener('click', toggleMute);
    els.btnTitleMute.addEventListener('click', toggleMute);
    els.btnPauseMute.addEventListener('click', toggleMute);

    const toggleLang = () => {
      Audio.unlock();
      Audio.playUiClick();
      setLang(lang === 'en' ? 'ru' : 'en', true);
    };
    els.btnLangTitle.addEventListener('click', toggleLang);
    els.btnLangHud.addEventListener('click', toggleLang);
  }

  // =========================================================================
  // 18. READ-ONLY DIAGNOSTIC SNAPSHOT FOR QA VERIFICATION
  // =========================================================================
  global.NeonSwarmState = function () {
    let nearestPickup = null;
    let nearestEnemy = null;
    if (run) {
      let bestP = Infinity;
      for (let i = 0; i < run.pickups.length; i++) {
        const pk = run.pickups[i];
        const d2 = distSq(run.player.x, run.player.y, pk.x, pk.y);
        if (d2 < bestP) {
          bestP = d2;
          nearestPickup = { dx: pk.x - run.player.x, dy: pk.y - run.player.y };
        }
      }
      let bestE = Infinity;
      for (let i = 0; i < run.enemies.length; i++) {
        const e = run.enemies[i];
        if (e.hp <= 0) continue;
        const d2 = distSq(run.player.x, run.player.y, e.x, e.y);
        if (d2 < bestE) {
          bestE = d2;
          nearestEnemy = { dx: e.x - run.player.x, dy: e.y - run.player.y };
        }
      }
    }
    return {
      phase,
      lang,
      mouseFollow,
      bankShards: meta.shards,
      lab: Object.assign({}, meta.lab),
      bestTime: meta.bestTime,
      bestKills: meta.bestKills,
      elapsed: run ? run.elapsed : 0,
      wave: run ? run.wave : 0,
      kills: run ? run.kills : 0,
      level: run ? run.level : 0,
      xp: run ? run.xp : 0,
      xpNeeded: run ? run.xpNeeded : 0,
      hp: run ? run.player.hp : 0,
      maxHp: run ? run.player.maxHp : 0,
      shield: run ? run.player.shield : 0,
      runShards: run ? run.runShards : 0,
      enemies: run ? run.enemies.length : 0,
      projectiles: run ? run.projectiles.length : 0,
      pickups: run ? run.pickups.length : 0,
      nearestPickup,
      nearestEnemy,
      weapons: run ? Object.assign({}, run.weapons) : null,
      passives: run ? Object.assign({}, run.passives) : null,
      bossAlive: run ? run.enemies.some((e) => e.type === 'boss') : false,
      sdkPlatform: SDK ? SDK.platform : 'none',
    };
  };

  // =========================================================================
  // 19. BOOTSTRAP
  // =========================================================================
  async function boot() {
    resizeCanvas();
    seedAttractScene();
    bindEvents();
    setLang(detectInitialLang(), false);

    if (SDK) {
      SDK.onMuteChange((muted) => {
        Audio.setSdkMuted(muted);
        refreshAudioButtons();
      });
      if (typeof SDK.onLangDetected === 'function') {
        SDK.onLangDetected((detected) => {
          setLang(detected, false);
        });
      }
      SDK.onPlatformPause(() => {
        Audio.setAdMuted(true);
        if (phase === 'playing') pauseGame();
      });
      SDK.onPlatformResume(() => {
        Audio.setAdMuted(false);
      });

      await SDK.init();
      SDK.loadingStart();
      refreshTitleMetaUI();
      refreshAudioButtons();
      refreshFollowButtons();
      global.setTimeout(() => {
        if (SDK) SDK.loadingStop();
      }, 120);
    } else {
      refreshTitleMetaUI();
      refreshAudioButtons();
      refreshFollowButtons();
    }

    lastFrameTime = performance.now();
    global.requestAnimationFrame(tick);
  }

  boot();
})(window);
