// Offline data, script-order and feed regression checks.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
process.chdir(path.resolve(__dirname, '..'));

const html = fs.readFileSync('index.html', 'utf8');
for (const [, body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(body);
const refs = [...html.matchAll(/<script src="([^"?]+)\?v=([^"]+)"/g)];
assert.equal(new Set(refs.map(match => match[2])).size, 1);
const storage = new Map();
function load(hostname = 'localhost') {
  const context = vm.createContext({location: {hostname}, window: {addEventListener() {}},
    document: {body: {}, querySelectorAll: () => []},
    MutationObserver: class { observe() {} },
    sessionStorage: {getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value)}});
  for (const [, file] of refs) vm.runInContext(fs.readFileSync(file, 'utf8'), context, {filename: file});
  return context.window;
}
const {KARTEN: allCards, HARMONY_QUIZ: quiz, MUSIC_FEED: feed, FINNEGANS_EXEGESE: reading} = load();
const cards = allCards.filter(card => !Number.isInteger(card.finnegansGroup));
const rotation = ['harmony-quiz', 'unesco-video', 'mental-arithmetic', 'region', 'capitals-quiz'];
const first = rotation.indexOf(cards[0].kind);
assert.ok(first >= 0);
assert.equal(new Set(allCards.map(card => card.category)).size, rotation.length + 1);
assert.equal(reading.series.length * 4, reading.units.length);
assert.ok(reading.series.length);
assert.equal(allCards.length, cards.length + reading.series.length);
reading.series.forEach((card, index) => {
  assert.equal(card.category, 'Finnegan Exegese');
  assert.equal(card.finnegansGroup, index);
  assert.equal(allCards[(index + 1) * 9 - 1], card);
});
assert.ok(reading.units.every((unit, index) => index < 12 ? unit.text && !unit.remoteRange : unit.remoteRange?.length === 2));
const allRegions = feed.regions;
assert.equal(allRegions.length, 20);
assert.equal(allRegions.filter(card => card.weight === 0.25).length, 5);
assert.equal(allRegions.filter(card => card.weight === 1).length, 15);
assert.equal(new Set(allRegions.map(card => card.title)).size, allRegions.length);
const regions = cards.filter(card => card.kind === 'region');
assert.ok(regions.length >= 15 && regions.length <= 20);
assert.equal(new Set(regions.map(card => card.title)).size, regions.length);
assert.ok(allRegions.filter(r => r.weight === 1).every(r => regions.includes(r)));
const fullRounds = regions.length * rotation.length;
const websiteRotation = [...rotation.slice(first), ...rotation.slice(0, first)];
const remainingRotation = websiteRotation.filter(kind => kind !== 'region');
for (let i = 0; i < cards.length; i++) {
  const expected = i < fullRounds ? websiteRotation[i % rotation.length] :
    remainingRotation[(i - fullRounds) % remainingRotation.length];
  assert.equal(cards[i].kind, expected);
  if (cards[i].kind === 'mental-arithmetic') assert.equal(cards[i], feed.arithmeticCard);
  if (cards[i].kind === 'capitals-quiz') assert.equal(cards[i], feed.capitalsCard);
}
assert.equal(feed.arithmeticCard.category, 'Kopfrechnen');
assert.equal(feed.capitalsCard.category, 'Hauptstädte-Quiz');
assert.ok(feed.capitals.length >= 190);
for (const card of allRegions) {
  assert.equal(card.category, 'Regionen');
  assert.match(card.sources[0].url, /^https:\/\/de\.wikipedia\.org\/wiki\//);
  assert.equal(card.detail.length, 0);
  assert.ok(card.media.length >= 5);
  assert.equal(new Set(card.media.map(item => item.src)).size, card.media.length);
  for (const item of card.media) {
    assert.match(item.url, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.ok(item.caption && item.credit && item.license);
    assert.ok(item.width >= 500 && item.height > 0);
    const bytes = fs.readFileSync(item.src);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  }
}
const videos = cards.filter(card => card.kind === 'unesco-video');
assert.ok(videos.length > 200);
assert.equal(new Set(videos.map(card => card.media[0].id)).size, videos.length);
for (const [ref, wrongId] of [['00005','B3-IkdWzNBs'], ['00111','IgZV9nR-m2o']]) {
  const films = videos.filter(card => card.sources[0].url.endsWith('/' + ref));
  assert.ok(films.length && films.every(card => card.media[0].id !== wrongId));
}
for (const card of videos) {
  assert.equal(card.media.length, 1);
  assert.match(card.media[0].id, /^[\w-]{11}$/);
  assert.match(card.sources[0].url, /^https:\/\/ich\.unesco\.org\/en\//);
  assert.equal(card.detail.length, 0);
  assert.equal(card.summary, undefined);
}
const seen = new Set();
const redditContext = load('www.reddit.com');
const reddit = redditContext.MUSIC_FEED;
assert.equal(reddit.isReddit, true);
const redditReading = redditContext.FINNEGANS_EXEGESE;
for (const card of redditReading.series) {
  for (let i = 0; i < 8; i++) assert.equal(redditReading.nextRedditCard(), undefined);
  assert.equal(redditReading.nextRedditCard(), card);
}
assert.ok(Array.from({length: 9}, () => redditReading.nextRedditCard()).every(card => card === undefined));
const regionCounts = new Map();
const regionCycle = 15 * 4 + 5;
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
}
for (const region of allRegions) {
  assert.equal(regionCounts.get(region.title), region.weight === 0.25 ? 1 : 4,
    `Unexpected Reddit cycle count for ${region.title}`);
}
assert.equal(seen.size, videos.length);
assert.equal(reddit.nextRedditCard().kind, 'harmony-quiz');
assert.notEqual(reddit.nextRedditCard().media[0].id, last);

const ids = new Set();
let nextId = feed.nextQuizId;
for (let i = 0; i < 4356; i++) {
  if (i === 49) nextId = load().MUSIC_FEED.nextQuizId;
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
    assert.ok(voices[0] < voices[1] && voices[1] < voices[2] && voices[2] < voices[3],
      `Voice crossing or unison in quiz ${id}, chord ${index + 1}`);
    assert.ok(voices[0] >= 40 && voices[0] <= 59 && voices[1] >= 48 && voices[1] <= 67 &&
      voices[2] >= 55 && voices[2] <= 74 && voices[3] >= 60 && voices[3] <= 79,
      `Out-of-range voice in quiz ${id}, chord ${index + 1}: ${voices}`);
    assert.ok(voices[1] - voices[0] <= 24 && voices[2] - voices[1] <= 12 && voices[3] - voices[2] <= 12,
      `Excessive spacing in quiz ${id}, chord ${index + 1}: ${voices}`);
    assert.ok(!(voices[1] - voices[0] <= 4 && voices[0] < 46),
      `Low-interval muddiness in quiz ${id}, chord ${index + 1}: ${voices}`);
    if (index === 0 || index === 3) assert.equal(voices[0], 48);

    if (index === 0) return;
    const previous = puzzle.voices[index - 1];
    const prevChord = puzzle.chords[index - 1];
    const dirs = voices.map((note, voice) => Math.sign(note - previous[voice]));
    assert.ok(!dirs.every(d => d > 0) && !dirs.every(d => d < 0),
      `All four voices move in same direction in quiz ${id}, chord ${index} to ${index + 1}`);
    for (let i = 0; i < 3; i++) {
      assert.ok(voices[i] <= previous[i + 1] && voices[i + 1] >= previous[i],
        `Voice overlap in quiz ${id}, chord ${index} to ${index + 1}, voices ${i + 1} and ${i + 2}`);
    }
    for (let i = 1; i < 4; i++) {
      const leap = Math.abs(voices[i] - previous[i]);
      assert.ok(leap <= 7 && leap !== 6,
        `Excessive or tritone upper leap (${leap}) in quiz ${id}, chord ${index} to ${index + 1}, voice ${i + 1}`);
    }
    if (prevChord.quality === 'major' && (prevChord.pcs[1] + 1) % 12 === chord.root) {
      assert.ok(previous.filter(note => note % 12 === prevChord.pcs[1]).length < 2,
        `Doubled active leading tone in quiz ${id}, chord ${index}`);
    }
    for (let lower = 0; lower < 4; lower++) {
      for (let upper = lower + 1; upper < 4; upper++) {
        if (voices[lower] === previous[lower] || voices[upper] === previous[upper]) continue;
        const interval = (voices[upper] - voices[lower]) % 12;
        if (interval !== 0 && interval !== 7) continue;
        assert.notEqual((previous[upper] - previous[lower]) % 12, interval,
          `Moving ${interval === 0 ? 'octaves' : 'fifths'} in quiz ${id}, chord ${index} to ${index + 1}, voices ${lower + 1} and ${upper + 1}`);
        if (lower === 0 && upper === 3 && dirs[0] === dirs[3]) {
          assert.ok(Math.abs(voices[3] - previous[3]) <= 2,
            `Hidden outer ${interval === 0 ? 'octave' : 'fifth'} with leaping soprano in quiz ${id}, chord ${index} to ${index + 1}`);
        }
      }
    }
  });
}
assert.equal(labels.size, 66);
new vm.Script(fs.readFileSync('finnegans-exegese.js', 'utf8'));

const userscript = fs.readFileSync('kartei-reddit.user.js', 'utf8');
new vm.Script(userscript);
const header = userscript.split('// ==/UserScript==', 1)[0];
const baseUrl = 'https://phalincirachel.github.io/karten/';
const installUrl = baseUrl + 'kartei-reddit.user.js';
assert.match(header, /^\/\/ @name\s+Kartei direkt im Reddit-Feed$/m);
assert.equal(header.match(/^\/\/ @namespace\s+(\S+)$/m)?.[1], baseUrl);
for (const field of ['downloadURL', 'updateURL']) {
  assert.equal(header.match(new RegExp(`^// @${field}\\s+(\\S+)$`, 'm'))?.[1], installUrl);
}
assert.deepEqual([...header.matchAll(/^\/\/ @require\s+(\S+)$/gm)].map(match => match[1]),
  ['media-map.js', 'cards.js', 'cards-editorial.js', 'finnegans-exegese.js'].map(file => baseUrl + file));
console.log(`${videos.length} UNESCO videos, ${allRegions.length} regions (5 dimmed, 15 full), ${feed.capitals.length} capitals, ${reading.series.length} Finnegans episodes, 4356 distinct quizzes, feed rotation, tab reload and userscript metadata verified.`);
