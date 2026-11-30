(function () {
  "use strict";

  var STORAGE_KEY = 'casecasino_v2';
  var THEME_KEY = 'casecasino_theme';
  var START_BALANCE = 200;

  /* ================= КЕЙСЫ ================= */
  var CASES = [
    { id:'basic', name:'Стартовый кейс', desc:'Дёшево и сердито. Хорош для разгона.', icon:'📦', tier:'basic', price:50,
      items:[
        {emoji:'🪙', name:'Монетка',     rarity:'common', value:10,  weight:35},
        {emoji:'🔩', name:'Гайка',       rarity:'common', value:25,  weight:28},
        {emoji:'🎫', name:'Талон',       rarity:'common', value:40,  weight:18},
        {emoji:'💎', name:'Малый алмаз', rarity:'rare',   value:120, weight:11},
        {emoji:'🎁', name:'Подарок',     rarity:'rare',   value:200, weight:6},
        {emoji:'👑', name:'Корона',      rarity:'legend', value:500, weight:2}
      ]},
    { id:'rare', name:'Редкий кейс', desc:'Больше риска — больше приз.', icon:'💠', tier:'rare', price:100,
      items:[
        {emoji:'🪙', name:'Монетка',  rarity:'common', value:10,  weight:30},
        {emoji:'🔩', name:'Гайка',    rarity:'common', value:30,  weight:22},
        {emoji:'🎫', name:'Талон',    rarity:'common', value:60,  weight:16},
        {emoji:'💎', name:'Алмаз',    rarity:'rare',   value:200, weight:15},
        {emoji:'🎁', name:'Подарок',  rarity:'rare',   value:350, weight:10},
        {emoji:'🔮', name:'Сфера',    rarity:'epic',   value:700, weight:5},
        {emoji:'👑', name:'Корона',   rarity:'legend', value:1500,weight:2}
      ]},
    { id:'epic', name:'Эпический кейс', desc:'Серьёзные призы для опытных.', icon:'🔮', tier:'epic', price:250,
      items:[
        {emoji:'🎫', name:'Талон',     rarity:'common', value:60,   weight:28},
        {emoji:'💎', name:'Алмаз',     rarity:'rare',   value:250,  weight:24},
        {emoji:'🎁', name:'Подарок',   rarity:'rare',   value:500,  weight:18},
        {emoji:'🔮', name:'Сфера',     rarity:'epic',   value:1000, weight:15},
        {emoji:'⚡', name:'Молния',    rarity:'epic',   value:1800, weight:9},
