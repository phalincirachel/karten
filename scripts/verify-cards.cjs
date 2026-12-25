// Offline data, script-order, dismissal and feed regression checks.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
process.chdir(path.resolve(__dirname, '..'));

const html = fs.readFileSync('index.html', 'utf8');
for (const [, body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(body);
const refs = [...html.matchAll(/<script src="([^"?]+)\?v=([^"]+)"/g)];
assert.equal(new Set(refs.map(match => match[2])).size, 1);

const sessionMap = new Map();
function load(hostname = 'localhost', persistentStore = new Map()) {
  const gmStore = new Map(persistentStore);
  const context = vm.createContext({
    location: {hostname},
    window: {addEventListener() {}},
    document: {body: {}, querySelectorAll: () => [], addEventListener() {}, hidden: false},
    MutationObserver: class { observe() {} },
    sessionStorage: {getItem: key => sessionMap.get(key), setItem: (key, value) => sessionMap.set(key, value)},
    localStorage: {
      getItem: key => persistentStore.has(key) ? persistentStore.get(key) : null,
      setItem: (key, value) => persistentStore.set(key, String(value)),
      removeItem: key => persistentStore.delete(key)
    },
    GM_getValue: (key, def) => gmStore.has(key) ? gmStore.get(key) : def,
    GM_setValue: (key, val) => { gmStore.set(key, val); persistentStore.set(key, JSON.stringify(val)); }
  });
  for (const [, file] of refs) vm.runInContext(fs.readFileSync(file, 'utf8'), context, {filename: file});
  return {window: context.window, persistentStore, gmStore};
}

const {window: {KARTEN: allCards, HARMONY_QUIZ: quiz, MUSIC_FEED: feed, FINNEGANS_EXEGESE: reading}} = load();
const cards = allCards.filter(card => !Number.isInteger(card.finnegansGroup));
const rotation = ['harmony-quiz', 'unesco-video', 'mental-arithmetic', 'region', 'capitals-quiz', 'interval-trainer', 'cyrillic-proverb'];
const first = rotation.indexOf(cards[0].kind);
assert.ok(first >= 0);
assert.equal(new Set(allCards.map(card => card.category)).size, rotation.length + 1);

// Finnegans Wake checks
assert.equal(reading.series.length * 4, reading.units.length);
assert.equal(reading.series.length, 13);
assert.equal(allCards.length, cards.length + reading.series.length);
reading.series.forEach((card, index) => {
  assert.equal(card.category, 'Finnegan Exegese');
  assert.equal(card.finnegansGroup, index);
  assert.equal(card.dismissKey, `finnegans:${index}`);
  assert.equal(allCards[(index + 1) * 9 - 1], card);
});
reading.units.forEach((unit, index) => {
  if (index < 12) {
    assert.ok(unit.text && !unit.remoteRange);
    let pos = 0;
    for (const [needle, note] of unit.glosses) {
      assert.ok(needle && note);
      const found = unit.text.indexOf(needle, pos);
      assert.ok(found >= 0, `Gloss "${needle}" missing in unit ${index + 1}`);
      pos = found + needle.length;
    }
  } else {
    assert.equal(unit.remoteRange?.length, 2);
  }
  assert.ok(Array.isArray(unit.glosses) && unit.glosses.length >= 1, `Missing glosses in unit ${index + 1}`);
  assert.ok(typeof unit.en === 'string' && unit.en.trim().length > 5, `Missing en in unit ${index + 1}`);
  assert.ok(typeof unit.de === 'string' && unit.de.trim().length > 5, `Missing de in unit ${index + 1}`);
  assert.ok(Array.isArray(unit.commentary) && unit.commentary.length >= 1, `Missing commentary in unit ${index + 1}`);
});

// Regions checks: 30 regions (5 dimmed, 25 full), 6 images each (3 maps + 3 photos)
const allRegions = feed.regions;
assert.equal(allRegions.length, 30);
assert.equal(allRegions.filter(card => card.weight === 0.25).length, 5);
assert.equal(allRegions.filter(card => card.weight === 1).length, 25);
assert.equal(new Set(allRegions.map(card => card.title)).size, allRegions.length);
const regions = cards.filter(card => card.kind === 'region');
assert.ok(regions.length >= 25 && regions.length <= 30);
assert.equal(new Set(regions.map(card => card.title)).size, regions.length);
assert.ok(allRegions.filter(r => r.weight === 1).every(r => regions.includes(r)));
for (const card of allRegions) {
  assert.equal(card.category, 'Regionen');
  assert.ok(card.dismissKey && card.dismissKey.startsWith('region:'));
  assert.match(card.sources[0].url, /^https:\/\/de\.wikipedia\.org\/wiki\//);
  assert.equal(card.detail.length, 0);
  assert.equal(card.media.length, 6, `Expected 6 images for ${card.title}, got ${card.media.length}`);
  assert.equal(new Set(card.media.map(item => item.src)).size, card.media.length);
  for (const item of card.media) {
    assert.match(item.url, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.ok(item.caption && item.credit && item.license);
    assert.ok(item.width >= 500 && item.height > 0);
    const bytes = fs.readFileSync(item.src);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  }
}

// Cyrillic proverbs checks: 21 proverbs, 0 images, pure Russian alphabet
const allProverbs = feed.proverbs;
assert.equal(allProverbs.length, 21);
assert.equal(new Set(allProverbs.map(card => card.title)).size, allProverbs.length);
const russianOnly = /^[А-ЯЁа-яё\s,.\-!?]+$/;
for (const card of allProverbs) {
  assert.equal(card.category, 'Deutsche Sprichwörter in kyrillischen Buchstaben');
  assert.equal(card.kind, 'cyrillic-proverb');
  assert.ok(card.dismissKey && card.dismissKey.startsWith('proverb-cyrillic:'));
  assert.equal(card.media.length, 0, `Expected no images on proverb: ${card.title}`);
  assert.ok(russianOnly.test(card.summary), `Non-Russian character in proverb summary: ${card.summary}`);
  assert.ok(card.detail.length >= 1 && card.detail[0].includes('Lautwert:'));
  assert.ok(card.sources.length >= 2);
}

// Interactive trainers checks
assert.equal(feed.arithmeticCard.category, 'Kopfrechnen');
assert.equal(feed.capitalsCard.category, 'Hauptstädte-Quiz');
assert.equal(feed.intervalCard.category, 'Intervalltrainer');
assert.equal(typeof feed.intervalExercise, 'function');
assert.equal(typeof feed.installIntervalStyles, 'function');
assert.equal(typeof feed.stopInterval, 'function');
assert.equal(typeof feed.stopIntervalIfDetached, 'function');
assert.ok(feed.capitals.length >= 190);

// UNESCO videos checks
const videos = cards.filter(card => card.kind === 'unesco-video');
assert.ok(videos.length > 200);
assert.equal(new Set(videos.map(card => card.media[0].id)).size, videos.length);
for (const [ref, wrongId] of [['00005', 'B3-IkdWzNBs'], ['00111', 'IgZV9nR-m2o']]) {
  const films = videos.filter(card => card.sources[0].url.endsWith('/' + ref));
  assert.ok(films.length && films.every(card => card.media[0].id !== wrongId));
}
for (const card of videos) {
  assert.equal(card.media.length, 1);
  assert.ok(card.dismissKey && card.dismissKey.startsWith('unesco:'));
  assert.match(card.media[0].id, /^[\w-]{11}$/);
  assert.match(card.sources[0].url, /^https:\/\/ich\.unesco\.org\/en\//);
  assert.equal(card.detail.length, 0);
  assert.equal(card.summary, undefined);
}

// Reddit rotation & cycle checks
const seen = new Set();
const seenProverbs = new Set();
const redditLoaded = load('www.reddit.com');
const reddit = redditLoaded.window.MUSIC_FEED;
assert.equal(reddit.isReddit, true);
const redditReading = redditLoaded.window.FINNEGANS_EXEGESE;
for (const card of redditReading.series) {
  for (let i = 0; i < 8; i++) assert.equal(redditReading.nextRedditCard(), undefined);
  assert.equal(redditReading.nextRedditCard(), card);
}
assert.ok(Array.from({length: 9}, () => redditReading.nextRedditCard()).every(card => card === undefined));

const regionCounts = new Map();
const regionCycle = 25 * 4 + 5;
let last, lastRegion;
for (let i = 0; i < videos.length; i++) {
  assert.equal(reddit.nextRedditCard().kind, 'harmony-quiz');
  last = reddit.nextRedditCard().media[0].id;
  seen.add(last);
  assert.equal(reddit.nextRedditCard(), reddit.arithmeticCard);
  const region = reddit.nextRedditCard();
  assert.equal(region.kind, 'region');
  assert.ok(region.media.every(item => item.src.startsWith('https://phalincirachel.github.io/karten/assets/regionen/')));
  assert.notEqual(region.title, lastRegion);
  if (i < regionCycle) regionCounts.set(region.title, (regionCounts.get(region.title) || 0) + 1);
  lastRegion = region.title;
  assert.equal(reddit.nextRedditCard(), reddit.capitalsCard);
  assert.equal(reddit.nextRedditCard(), reddit.intervalCard);
  const prov = reddit.nextRedditCard();
  assert.equal(prov.kind, 'cyrillic-proverb');
  seenProverbs.add(prov.title);
}
for (const region of allRegions) {
  assert.equal(regionCounts.get(region.title), region.weight === 0.25 ? 1 : 4,
    `Unexpected Reddit cycle count for ${region.title}`);
}
assert.equal(seen.size, videos.length);
assert.equal(seenProverbs.size, allProverbs.length);
assert.equal(reddit.nextRedditCard().kind, 'harmony-quiz');
assert.notEqual(reddit.nextRedditCard().media[0].id, last);

// Persistent card dismissal tests (Website + Reddit + all-regions-dismissed safety)
const persist = new Map();
const d1 = load('localhost', persist);
const targetRegion = d1.window.MUSIC_FEED.regions[0];
const targetProverb = d1.window.MUSIC_FEED.proverbs[0];
const targetEpisode = d1.window.FINNEGANS_EXEGESE.series[0];
d1.window.MUSIC_FEED.dismissCard(targetRegion);
d1.window.MUSIC_FEED.dismissCard(targetProverb);
d1.window.MUSIC_FEED.dismissCard(targetEpisode);
assert.equal(d1.window.MUSIC_FEED.isDismissed(targetRegion), true);

const d2 = load('localhost', persist);
assert.equal(d2.window.MUSIC_FEED.cards.some(c => c.dismissKey === targetRegion.dismissKey), false);
assert.equal(d2.window.MUSIC_FEED.cards.some(c => c.dismissKey === targetProverb.dismissKey), false);

const dReddit = load('www.reddit.com', persist);
for (let i = 0; i < 8; i++) assert.equal(dReddit.window.FINNEGANS_EXEGESE.nextRedditCard(), undefined);
assert.equal(dReddit.window.FINNEGANS_EXEGESE.nextRedditCard().finnegansGroup, 1); // Skipped dismissed episode 0!
for (let i = 0; i < 400; i++) {
  const c = dReddit.window.MUSIC_FEED.nextRedditCard();
  assert.ok(c && c.title);
  assert.notEqual(c.dismissKey, targetRegion.dismissKey);
  assert.notEqual(c.dismissKey, targetProverb.dismissKey);
}

// Exhausting all regions must skip smoothly without hanging
const allDismissed = new Map();
const dAll = load('www.reddit.com', allDismissed);
for (const r of dAll.window.MUSIC_FEED.regions) dAll.window.MUSIC_FEED.dismissCard(r);
for (let i = 0; i < 50; i++) {
  const c = dAll.window.MUSIC_FEED.nextRedditCard();
  assert.ok(c && c.kind !== 'region');
}

// Harmony quiz checks
const ids = new Set();
let nextId = feed.nextQuizId;
for (let i = 0; i < 4356; i++) {
  if (i === 49) nextId = load().window.MUSIC_FEED.nextQuizId;
  last = nextId();
  ids.add(last);
}
assert.equal(ids.size, 4356);
assert.notEqual(nextId(), last);
const labels = new Set();
for (let id = 0; id < 4356; id++) {
  const puzzle = quiz.createPuzzle(id);
  labels.add(puzzle.chords[1].label);
  puzzle.chords.forEach((chord, index) => {
    const voices = puzzle.voices[index];
    assert.equal(voices.length, 4);
    assert.equal(voices[0] % 12, chord.pcs[chord.inversion]);
    assert.equal(new Set(voices.map(note => note % 12)).size, 3);
    assert.ok(voices.every(note => chord.pcs.includes(note % 12)));
    assert.ok(voices[0] < voices[1] && voices[1] < voices[2] && voices[2] < voices[3]);
    assert.ok(voices[0] >= 40 && voices[0] <= 59 && voices[1] >= 48 && voices[1] <= 67 &&
      voices[2] >= 55 && voices[2] <= 74 && voices[3] >= 60 && voices[3] <= 79);
    assert.ok(voices[1] - voices[0] <= 24 && voices[2] - voices[1] <= 12 && voices[3] - voices[2] <= 12);
    assert.ok(!(voices[1] - voices[0] <= 4 && voices[0] < 46));
    if (index === 0 || index === 3) assert.equal(voices[0], 48);
    if (index === 0) return;
    const previous = puzzle.voices[index - 1];
    const prevChord = puzzle.chords[index - 1];
    const dirs = voices.map((note, voice) => Math.sign(note - previous[voice]));
    assert.ok(!dirs.every(d => d > 0) && !dirs.every(d => d < 0));
    for (let i = 0; i < 3; i++) assert.ok(voices[i] <= previous[i + 1] && voices[i + 1] >= previous[i]);
    for (let i = 1; i < 4; i++) {
      const leap = Math.abs(voices[i] - previous[i]);
      assert.ok(leap <= 7 && leap !== 6);
    }
    if (prevChord.quality === 'major' && (prevChord.pcs[1] + 1) % 12 === chord.root) {
      assert.ok(previous.filter(note => note % 12 === prevChord.pcs[1]).length < 2);
    }
    for (let lower = 0; lower < 4; lower++) {
      for (let upper = lower + 1; upper < 4; upper++) {
        if (voices[lower] === previous[lower] || voices[upper] === previous[upper]) continue;
        const interval = (voices[upper] - voices[lower]) % 12;
        if (interval !== 0 && interval !== 7) continue;
        assert.notEqual((previous[upper] - previous[lower]) % 12, interval);
        if (lower === 0 && upper === 3 && dirs[0] === dirs[3]) {
          assert.ok(Math.abs(voices[3] - previous[3]) <= 2);
        }
      }
    }
  });
}
assert.equal(labels.size, 66);

// Userscript syntax and metadata checks
new vm.Script(fs.readFileSync('finnegans-exegese.js', 'utf8'));
const userscript = fs.readFileSync('kartei-reddit.user.js', 'utf8');
new vm.Script(userscript);
const header = userscript.split('// ==/UserScript==', 1)[0];
const baseUrl = 'https://phalincirachel.github.io/karten/';
const installUrl = baseUrl + 'kartei-reddit.user.js';
assert.match(header, /^\/\/ @name\s+Kartei direkt im Reddit-Feed$/m);
assert.equal(header.match(/^\/\/ @namespace\s+(\S+)$/m)?.[1], baseUrl);
assert.equal(header.match(/^\/\/ @version\s+(\S+)$/m)?.[1], '8.1.0');
for (const field of ['downloadURL', 'updateURL']) {
  assert.equal(header.match(new RegExp(`^// @${field}\\s+(\\S+)$`, 'm'))?.[1], installUrl);
}
assert.deepEqual([...header.matchAll(/^\/\/ @require\s+(\S+)$/gm)].map(match => match[1]),
  ['media-map.js', 'cards.js', 'cards-editorial.js', 'finnegans-exegese.js'].map(file => baseUrl + file));

console.log(`${videos.length} UNESCO videos, ${allRegions.length} regions (5 dimmed, 25 full, 6 images each), ${allProverbs.length} Cyrillic proverbs (0 images, pure Russian), ${feed.capitals.length} capitals, Intervalltrainer, ${reading.series.length} Finnegans episodes, 4356 distinct quizzes, persistent dismissal, and userscript v8.1.0 verified.`);
