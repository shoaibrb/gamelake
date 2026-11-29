'use strict';
// Scribble Scuffle in the page's language. By Shoaib.
// The GameLake page opens this frame with ?l=<locale>; that language's words load from js/l/<locale>.js (English needs none).
// Two kinds of text:
//  - what this page builds itself (menus, hints, results): Lx(key, vars) from EN below
//  - what the shared fight code says (commentary, pop-up words, speech bubbles, quirks, doodle names): that code also runs on the
//    online table, so it stays English there and is turned into the reader's language where it is drawn (tr, nmT).

const LANGS = ['en', 'es', 'pt', 'tr', 'fr', 'de', 'pl', 'it', 'nl', 'sv', 'ja', 'ko'];
const LANG = (() => { const l = new URLSearchParams(location.search).get('l'); return LANGS.includes(l) ? l : 'en'; })();
let LX = null;   // the loaded language: { k: page keys, x: fight lines by id, n: names }

const EN = {
  you: 'you', theName: 'the {n}', giantName: 'the giant {n}',
  // header and buttons
  hops: 'Hops', hopsLabel: 'Hops: drawing tips', book: 'stampbook', bookLabel: 'Stampbook: your doodles', sound: 'sound',
  menu: 'menu', menuLabel: 'Back to the start', dndHide: 'Hide game toolbar', dndShow: 'Show game toolbar',
  chat: 'chat', chatLabel: 'Open the chat', emoteLabel: 'Quick reactions', tableLabel: 'Table: invite or leave', roundN: 'round {n}',
  soundLabel: 'Sound and music', full: 'full screen', fullLabel: 'Full screen', play: 'play', invite: 'invite a friend',
  copy: 'copy link', partyCopy: 'party with doodles', undo: 'undo', clear: 'clear', ready: 'ready!', back: 'back',
  fewer: 'fewer seats', more: 'more seats', go: 'draw!', again: 'draw again', nextRival: 'next rival', inkGroup: 'Ink colour',
  inkBlack: 'black ink', inkBlue: 'blue ink', paper: 'Scribble Scuffle paper',
  // start, lobby
  tagline: 'draw a fighter. it comes to life. bonk!', yourCode: 'your code', partyTitle: 'party brawl', nDoodles: '{n} doodles',
  openSeat: 'open seat', fillsIn: 'a doodle fills in', lobbyFramed: 'empty seats get a doodle. to fight friends, go back and tap invite a friend.',
  lobbyNote: 'online play is on gamelake.com. here, empty seats get a doodle.', winsLine: 'you {a} – {b} doodles',
  hopsStart: 'hops says: press play, or invite friends with your code',
  inviteCopied: 'invite link copied!', linkCopied: 'link copied!', codeIs: 'your code is {c}', playOnline: '{m} · play online on gamelake.com',
  // drawing
  tip0: 'closed shapes = solid body · lines = floppy limbs', tip1: 'pointy corners hit harder',
  tip2: 'big flat shapes on the sides become wings', tip3: 'parts must touch, or they fall off!', tip4: 'more ink = more HP, but slower',
  hopsSays: 'hops says: {t}', drawFirst: 'draw a fighter! the clock starts with your first line',
  onlineDraw: 'online: everyone draws at the same time', partyN: 'party brawl: {n} doodles', rival: 'rival {n}', rivalBoss: 'rival {n} is a BOSS!',
  today: '{s} · today: draw {d}', todayDone: '{s} · today: draw {d} (done)', drawAny: 'draw anywhere...',
  pickShort: 'or pick a fighter from your stampbook ↑', pickLong: 'or tap the stampbook up top to send a fighter you drew before',
  teach0: 'start with one big closed shape: that\'s the body', teach1: 'keep drawing!', teach2: 'close a shape so your fighter has a solid body',
  teach3: 'connect the loose bits, or they fall off', teach4: 'add legs so it can walk (or don\'t, and it hops)',
  teach5: 'add a pointy corner: pointy hits harder', teach6: 'looking dangerous. press ready!',
  emptyAgain: 'time\'s up, but the page is empty! try again', drawSomething: 'draw something first!',
  emptyNet: 'empty page! a doodle fights for you this time', waitOthers: 'your doodle is ready! waiting for the others to finish drawing',
  doneOf: '{a} of {b} done · {s} s',
  daily0: 'something with wings', daily1: 'something with 4 or more legs', daily2: 'something with 3 or more pointy bits',
  daily3: 'something with no legs at all', daily4: 'something with 2 arms', daily5: 'something with a giant head',
  daily6: 'a chonky doodle (lots of ink)', daily7: 'a tiny zippy doodle (very little ink)',
  // fight
  bossIs: 'BOSS: {n}!', itsX: 'it\'s {n}!', bananaPeel: 'banana peel', scribLeft: 'scribbles left: {n} · draw on the page to drop stuff!',
  partyIntro: 'party brawl! last doodle standing wins',
  // results
  wonBrawl: 'you won the brawl!', finished: 'you finished #{p} of {n}', mostHp: 'you had the most HP when time ran out',
  lastStanding: 'last doodle standing!', otherWon: '{n} won the brawl. {r}', nobodyWon: 'nobody won. {r}', timeRanOut: 'time ran out',
  tie: 'it\'s a tie!', tieWhy: 'both doodles ran out of time with the same HP', bossBeaten: 'boss beaten!', youWin: 'you win!',
  xWins: '{n} wins!', hadMoreHp: '{n} had more HP when time ran out', secret: 'secret weapon: {q}',
  streak: 'rivals beaten in a row: {n}', nextBoss: '{s} · next up: a BOSS!', dailyDone: '{s} · daily drawing done!',
  streakOver: 'streak over at {n}', bestEver: 'best ever: {n}', tookPage: 'your doodle took the page',
  fellApartYou: 'your doodle fell apart into scribbles', theyMoreHp: 'they had more HP when time ran out', nobodyTop: 'nobody came out on top this time',
  whySelfYou: 'you poked yourself with your own spike', whySelf: '{n} poked itself with its own spike',
  whyFlatYou: 'you got flattened by a scribbled {k}', whyFlat: '{n} got flattened by a scribbled {k}',
  whyHeadYou: 'you got bonked right on the head', whyHead: '{n} got bonked right on the head',
  whyPokeYou: 'you got poked one too many times', whyPoke: '{n} got poked one too many times',
  whySquashYou: 'you got squashed flat', whySquash: '{n} got squashed flat',
  whyApartYou: 'you fell apart into scribbles', whyApart: '{n} fell apart into scribbles',
  whyStarsYou: 'you are seeing stars now', whyStars: '{n} is seeing stars now',
  whyEraseYou: 'you got erased (almost)', whyErase: '{n} got erased (almost)',
  // stampbook
  bookEmpty: 'no stamps yet. every doodle you draw lands here, with its wins and losses.',
  bookStat1: '1 doodle · {w} wins · {l} losses · {p}', bookStat: '{n} doodles · {w} wins · {l} losses · {p}',
  pickThis: 'tap a stamp to send it into this fight', pickThisNet: 'tap a stamp to send it into this fight · {s} s left',
  pickAgain: 'tap a stamp to fight with it again', winL: '{n}W', lossL: '{n}L', pageOf: 'page {a} of {b}', prevPage: '‹ back', nextPage: 'more ›',
  bookWhen: 'open the stampbook while you draw, or after the game', bookAfter: 'open the stampbook after the fight',
  delAsk: 'delete this stamp?', delYes: 'delete', delNo: 'keep',
  // fight lines built from parts (kept here so a language can reorder them)
  comes: 'here comes a {k}!', propPop: '{k}!', outYou: 'you\'re out! {n} doodles left', outX: '{x} is out! {n} doodles left', snack: 'snack! +{n}',
};

// the fight code's own lines, by id: the English must match fight.js, physics.js, quirks.js and base.js exactly
const XEN = {
  s0: 'and they\'re off!', s1: 'doodles ready... scuffle!', s2: 'pencils out, gloves on!',
  h0: 'right on the noggin!', h1: 'headshot! that\'ll leave a smudge', h2: 'bonk! straight to the head',
  b0: 'what a wallop!', b1: 'the whole page felt that one', b2: 'somebody fetch the eraser!',
  p0: 'a scribble from the sky!', p1: 'nobody saw that coming!', p2: 'dropped like a ton of pencil!',
  e0: 'banana peel! a classic', e1: 'whoops, slippery!', e2: 'down goes the doodle!',
  l0: 'lucky socks save the day!', l1: 'missed by a pencil hair!', r0: 'uh oh, somebody\'s angry', r1: 'rage mode! run!',
  k0: 'K.O.! that doodle is done', k1: 'and it falls to pieces!', k2: 'erased from the page!',
  missed: 'missed me!', whoa: 'whoa!', ouch: 'ouch! own spike', nope: 'nope nope nope!', flyAway: 'it\'s flying away! coward!',
  rage: 'RAGE MODE!', tripped: 'tripped!', tripOwn: 'tripped over its own legs!', achoo: 'ACHOO!', bless: 'bless you!', hic: 'hic!',
  dance: 'dance break!', dancing: 'it\'s dancing... in the middle of a fight?', midSnack: 'a mid-fight snack. rude.',
  peelQ: 'is that a banana peel?', tenLeft: '10 seconds left! hurry up, doodles!',
  KO: 'K.O.!', FIGHT: 'FIGHT!', TIME: 'TIME!', HEADSHOT: 'HEADSHOT!', STAB: 'STAB!',
  BONK: 'BONK!', WHAM: 'WHAM!', BOOP: 'BOOP!', SPLAT: 'SPLAT!', POW: 'POW!', THWACK: 'THWACK!', BOING: 'BOING!', OOF: 'OOF!',
  q0: 'allergic to fighting', q1: 'has the hiccups', q2: 'loves to dance', q3: 'brought snacks', q4: 'short temper', q5: 'lucky socks',
  q6: 'too many legs', q7: 'no legs, just wiggles', q8: 'scaredy flapper', q9: 'dangerously pointy', q10: 'absolute unit',
  q11: 'tiny & zippy', q12: 'big head energy',
};
// names the fight code uses (rival doodles, falling things, an empty seat)
const NAMES = ['stick man', 'blob', 'bat', 'noodle worm', 'table dog', 'spiky star', 'potato', 'cat', 'ghost', 'robot', 'snowman',
  'cactus', 'octopus', 'shark', 'chicken', 'mushroom', 'dragon', 'spider', 'crab', 'bunny', 'pebble', 'brick', 'anvil', 'rock', 'a doodle'];

const XID = new Map(Object.entries(XEN).map(([k, v]) => [v, k]));
const fill = (s, v) => v ? s.replace(/\{(\w+)\}/g, (a, k) => v[k] != null ? v[k] : a) : s;
function Lx(k, v) { return fill((LX && LX.k[k]) || EN[k] || k, v); }
// a name as the fight code wrote it: "you", "the cat", "the giant cat", "cat", a player's own name (left alone)
function nmT(s) {
  s = String(s);
  if (s === 'you') return Lx('you');
  if (!LX) return s;
  const m = /^the (giant )?(.+)$/.exec(s), base = m ? m[2] : s, t = LX.n[base];
  if (!t) return s;
  return m ? Lx(m[1] ? 'giantName' : 'theName', { n: t }) : t;
}
// a line from the fight code, in the reader's language (cached: these are drawn every frame)
const trCache = new Map();
function tr(s) {
  if (!LX || typeof s !== 'string' || !s) return s;
  let o = trCache.get(s);
  if (o !== undefined) return o;
  o = trRaw(s);
  if (trCache.size > 600) trCache.clear();
  trCache.set(s, o);
  return o;
}
function trRaw(s) {
  const id = XID.get(s);
  if (id) return LX.x[id] || s;
  let m;
  if ((m = /^here comes a (.+)!$/.exec(s))) return Lx('comes', { k: nmT(m[1]) });
  if ((m = /^you're out! (\d+) doodles left$/.exec(s))) return Lx('outYou', { n: m[1] });
  if ((m = /^(.+) is out! (\d+) doodles left$/.exec(s))) return Lx('outX', { x: nmT(m[1]), n: m[2] });
  if ((m = /^snack! \+(\d+)$/.exec(s))) return Lx('snack', { n: m[1] });
  if ((m = /^(pebble|brick|anvil)!$/.exec(s))) return Lx('propPop', { k: nmT(m[1]) });
  // pop-up words: "HEADSHOT! BONK! -12", "STAB!  -5", " -3": word by word
  if (/^[A-Z.! ]*-\d+$/.test(s)) return s.split(' ').map(w => { const i = XID.get(w); return i ? LX.x[i] || w : w; }).join(' ');
  return s;
}

// the DOM's own words (buttons are sketched on the canvas from their text) and labels for screen readers
function relabel() {
  const set = (id, key, label) => { const el = document.getElementById(id); if (!el) return; if (key) el.textContent = Lx(key); if (label) el.setAttribute('aria-label', Lx(label)); };
  set('hops', 'hops', 'hopsLabel'); set('book', 'book', 'bookLabel'); set('mute', 'sound', 'soundLabel'); set('full', 'full', 'fullLabel');
  set('menu', 'menu', 'menuLabel'); set('dnd', null, 'dndHide'); set('eye', null, 'dndShow');
  set('play', 'play'); set('invite', 'invite'); set('copy', window.parent !== window ? 'partyCopy' : 'copy'); set('dUndo', 'undo'); set('dClear', 'clear');
  set('ready', 'ready'); set('lBack', 'back'); set('lCopy', 'copy'); set('lLess', null, 'fewer'); set('lMore', null, 'more'); set('lGo', 'go');
  set('bBack', 'back'); set('sw', null, 'inkGroup'); set('c', null, 'paper');
  document.documentElement.lang = LANG;
}
if (LANG !== 'en') {
  // hide the page until its words are in (a small file, usually cached), so nobody sees English flash first
  const root = document.documentElement; root.style.visibility = 'hidden';
  const show = () => { root.style.visibility = ''; };
  const sc = document.createElement('script');
  sc.src = 'js/l/' + LANG + '.js';
  sc.onload = () => { if (self.SS_LANG) { LX = self.SS_LANG; trCache.clear(); } if (typeof relabelAll === 'function') relabelAll(); else relabel(); show(); };
  sc.onerror = show;
  document.head.appendChild(sc);
  setTimeout(show, 2500);
}
