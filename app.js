const SAVE_KEY = 'doubloon_save_v5';

// СТАДИИ РАЗВИТИЯ
const STAGES = [
  { key:'baby',   name:'Малыш',   xp:0   },
  { key:'teen',   name:'Юный',    xp:50  },
  { key:'adult',  name:'Взрослый',xp:150 },
  { key:'elder',  name:'Легенда', xp:300 },
];

// ВСЕ ВИДЫ ПИТОМЦЕВ (из твоей картинки)
const PET_TYPES = {
  parrot: { name: 'Попугай', emojis: ['🐣', '🐦', '🦜', '🦜'], story: 'Говорит «Пиастры!» и ворует галеты. Обаятелен до безумия.' },
  dog:    { name: 'Пёс', emojis: ['🐶', '🐕', '🐕‍🦺', '🐺'], story: 'Верный страж трюма. Любит грызть кости и нюхать ром.' },
  rat:    { name: 'Крыса', emojis: ['🐭', '🐀', '🐀', '👑'], story: 'Знает все тайные ходы на корабле. Умна и хитра.' },
  monkey: { name: 'Обезьянка', emojis: ['🐒', '🐒', '🐵', '🦍'], story: 'Нашла шляпу капитана. Теперь считает себя главной.' },
  crab:   { name: 'Краб', emojis: ['🦐', '🦀', '🦀', '🦞'], story: 'Щиплется, но преданный. Любит спать в мокром песке.' },
  cat:    { name: 'Кот', emojis: ['🐱', '🐈', '🐈‍⬛', '🐯'], story: 'Спит на бочках с порохом. Мурлычет как двигатель.' }
};

// ОСТРОВА
const ISLANDS = [
  { key:'turtle', name:'Бухта Черепа', emoji:'🏝️', x: 20, y: 80, desc:'Спокойные воды. Базовые питомцы.', duration: 60 * 1000, pets: ['parrot', 'dog', 'rat'], unlockCoins: 0 },
  { key:'jungle', name:'Остров джунглей', emoji:'🌴', x: 50, y: 50, desc:'Дикие звери и экзотические птицы.', duration: 3 * 60 * 1000, pets: ['monkey', 'cat', 'parrot'], unlockCoins: 20 },
  { key:'volcano', name:'Остров вулканов', emoji:'🌋', x: 80, y: 20, desc:'Огненные питомцы. Высокий риск.', duration: 5 * 60 * 1000, pets: ['crab', 'dog'], unlockCoins: 50 },
  { key:'ice', name:'Ледяной остров', emoji:'🧊', x: 90, y: 80, desc:'Легендарные питомцы.', duration: 8 * 60 * 1000, pets: ['cat', 'monkey'], unlockCoins: 100 },
];

const MAX_PETS = 4;
const QUESTS = [
  { id:'feed', text:'Покорми своего питомца' },
  { id:'expedition', text:'Отправь питомца на остров' },
  { id:'collect', text:'Забери лут из экспедиции' },
];

function makePet(name, typeKey) {
  return {
    id: 'p' + Math.random().toString(36).slice(2, 9),
    name: name || 'Пират',
    type: typeKey || 'parrot',
    xp: 0, hunger: 100, clean: 100, fun: 100,
    stageIndex: 0,
  };
}

const defaultState = () => {
  // Создаем сразу живого питомца!
  const types = Object.keys(PET_TYPES);
  const randomType = types[Math.floor(Math.random() * types.length)];
  const starter = makePet(PET_TYPES[randomType].name + 'чик', randomType);
  
  return {
    coins: 50, pets: [starter], activePetIndex: 0,
    collection: [randomType],
    unlockedIslands: ['turtle'], expeditions: {},
    lastDaily: 0, questStep: 0, questDone: false, onboarded: false, lastTick: Date.now(),
  };
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    s.lastTick = s.lastTick || Date.now();
    const dt = (Date.now() - s.lastTick) / 1000;
    (s.pets || []).forEach(p => {
      p.hunger = clamp(p.hunger - dt * 0.4, 0, 100);
      p.clean  = clamp(p.clean  - dt * 0.3, 0, 100);
      p.fun    = clamp(p.fun    - dt * 0.35, 0, 100);
    });
    s.lastTick = Date.now();
    return Object.assign(defaultState(), s);
  } catch (e) { return defaultState(); }
}
function save() { state.lastTick = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
function
