function installHarmonyQuiz(global, getVexFlow, standalone) {
  "use strict";
  const styles = `/* An die Papier-, Linien- und Schriftfarben der Kartei angeglichen. */
.card.harmony-card .card-media{display:none}
.card.harmony-card .card-open{padding-bottom:14px}
.hq-player{--hq-muted:var(--muted,#69645d);--hq-line:var(--line,#d7d0c5);--hq-ink:var(--ink,#191817);--hq-accent:var(--accent,#8b2f28);font-family:"IBM Plex Sans",Arial,sans-serif;color:var(--hq-ink)}
.card .hq-player{margin:1px 18px 19px;padding-top:15px;border-top:1px solid var(--hq-line)}
.hq-large{margin:3px 0 18px}
.hq-line{display:flex;justify-content:space-between;align-items:center;gap:7px;color:var(--hq-accent);font-size:10px;font-weight:600;letter-spacing:.085em}
.hq-counter{font-size:10px;font-weight:400;letter-spacing:0;color:var(--hq-muted);white-space:nowrap}
.hq-chords{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0 16px}
.hq-chord{position:relative;display:flex;flex-direction:column;justify-content:space-between;min-width:0;min-height:85px;padding:12px 13px;border:1px solid var(--hq-line);background:#f7f3ec;transition:border-color .18s,background .18s}
.hq-chord.hq-secret{background:#f2ece3}
.hq-chord.hq-active{border-color:var(--hq-accent);background:#f5e8e0;box-shadow:inset 0 0 0 1px var(--hq-accent)}
.hq-step{font-size:11px;font-variant-numeric:tabular-nums;color:var(--hq-muted)}
.hq-chord strong{display:block;overflow-wrap:anywhere;margin-top:8px;font:600 clamp(16px,2vw,22px)/1.13 "Source Serif 4",Georgia,serif}
.hq-secret strong{font-size:30px;font-weight:400;color:var(--hq-accent)}
.hq-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
.hq-primary,.hq-actions{display:flex;gap:7px;flex-wrap:wrap}
.hq-player button{min-height:42px;border:1px solid #7d756c;border-radius:2px;background:#fffdf9;color:#272522;padding:9px 12px;cursor:pointer;font:500 12px/1.25 "IBM Plex Sans",sans-serif;transition:background .13s}
.hq-player button:hover{background:#eee8de}
.hq-player button:focus-visible,.hq-player input:focus-visible,.hq-player select:focus-visible{outline:2px solid var(--hq-accent);outline-offset:2px}
.hq-player .hq-play{background:#282522;color:#fff;border-color:#282522;min-width:116px}
.hq-player .hq-play:hover{background:#4a433d}
.hq-player .hq-reveal{border-color:var(--hq-accent);color:var(--hq-accent)}
.hq-player .hq-new{color:#4c4640}
.hq-options{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:13px 12px;margin-top:17px;padding-top:14px;border-top:1px solid var(--hq-line)}
.hq-field{display:flex;flex-direction:column;gap:6px;min-width:0;color:var(--hq-muted);font:12px/1.2 "IBM Plex Sans",sans-serif}
.hq-field select{display:block;width:100%;height:36px;padding:0 6px;border:1px solid #bab2a8;border-radius:2px;background:#fffdf9;color:#302b26;font:12px "IBM Plex Sans",sans-serif}
.hq-speed{display:grid;grid-template-columns:1fr auto;align-items:center;column-gap:8px}
.hq-speed input{grid-column:1/-1;width:100%;height:18px;margin:1px 0;accent-color:#8b2f28}
.hq-bpm{font-size:11px;font-variant-numeric:tabular-nums}
.hq-repeat{display:flex;align-items:center;gap:8px;align-self:end;min-height:36px;color:#49443d;font:12px "IBM Plex Sans",sans-serif;cursor:pointer}
.hq-repeat input{width:16px;height:16px;margin:0;accent-color:#8b2f28}
.hq-status{min-height:0;margin-top:6px;color:#8b2f28;font:12px/1.4 "IBM Plex Sans",sans-serif}
.hq-status:empty{display:none}
.hq-voices{margin-top:18px;padding:15px;border:1px solid var(--hq-line);background:#f7f3ec}
.hq-voices[hidden]{display:none}
.hq-voices-head{margin:0 0 12px;color:var(--hq-muted);font:11px/1.4 "IBM Plex Sans",sans-serif}
.hq-voice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 16px}
.hq-voice-cell{min-width:0;border-left:2px solid #b6aaa0;padding-left:10px}
.hq-voice-cell b{display:block;margin-bottom:5px;font-size:13px}
.hq-voice-cell span{display:block;color:#524d46;font-size:11px;line-height:1.65}
@media(min-width:610px){.hq-large .hq-chords{grid-template-columns:repeat(4,minmax(0,1fr))}.hq-large .hq-chord{min-height:110px;padding:15px}.hq-large .hq-chord strong{font-size:23px}.hq-large .hq-options{grid-template-columns:1.2fr 1fr 1fr auto;align-items:end;gap:20px}.hq-large .hq-voice-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:450px){.hq-player .hq-controls{align-items:stretch}.hq-primary{width:100%}.hq-primary .hq-play{width:100%}.hq-actions{width:100%}.hq-actions button{flex:1}.hq-chord{min-height:79px;padding:10px}.hq-chord strong{font-size:19px}}
@media(prefers-reduced-motion:reduce){.hq-player button,.hq-chord{transition:none}}
/* Auflösung als zusammenhängendes zweizeiliges Notensystem. */
.hq-score-section{margin:0 0 18px}
.hq-score-heading{margin:0 0 8px;font:600 17px/1.3 "Source Serif 4",Georgia,serif;color:var(--hq-ink)}
.hq-score-paper{box-sizing:border-box;width:100%;max-width:520px;margin-inline:auto;border:1px solid var(--hq-line);background:#fffdfa}
.hq-score-paper svg{display:block;width:100%;height:auto}
@media(max-width:480px){.card .hq-player{margin-inline:8px}.hq-voices{padding-inline:8px}.hq-score-paper{border:0}}`;
  const controllers = new WeakMap();
  let active = null, ctx = null, ambient = null;
  function installStyles(root) {
    if (root.querySelector("style[data-harmony]")) return;
    const sheet = document.createElement("style");
    sheet.dataset.harmony = "";
    sheet.textContent = styles;
    (root.head || root).append(sheet);
  }
  const ROOTS = {
    major: {
      1: ["Des", "F", "As"], 2: ["D", "Fis", "A"], 3: ["Es", "G", "B"],
      4: ["E", "Gis", "H"], 5: ["F", "A", "C"], 6: ["Fis", "Ais", "Cis"],
      7: ["G", "H", "D"], 8: ["As", "C", "Es"], 9: ["A", "Cis", "E"],
      10: ["B", "D", "F"], 11: ["H", "Dis", "Fis"]
    },
    minor: {
      1: ["Cis", "E", "Gis"], 2: ["D", "F", "A"], 3: ["Es", "Ges", "B"],
      4: ["E", "G", "H"], 5: ["F", "As", "C"], 6: ["Fis", "A", "Cis"],
      7: ["G", "B", "D"], 8: ["Gis", "H", "Dis"], 9: ["A", "C", "E"],
      10: ["B", "Des", "F"], 11: ["H", "D", "Fis"]
    }
  };
  const C_CHORD = {root:0, quality:"major", inversion:0, pcs:[0,4,7], names:["C","E","G"], label:"C"};
  const voiceLabels = ["Bass", "Tenor", "Alt", "Sopran"];
  const LETTER_INDEX = {C:0, D:1, E:2, F:3, G:4, A:5, B:6, H:6};
  const pc = x => ((x%12)+12)%12;
  const notePitch = (root, interval) => pc(root+interval);
  const letterOf = name => LETTER_INDEX[name[0]];
  function chord(root, quality, inversion) {
    if (root===0) return {...C_CHORD};
    const names = ROOTS[quality][root], pcs=[root, notePitch(root, quality==="major"?4:3), notePitch(root,7)];
    return {root,quality,inversion,pcs,names,
      label:`${noteNameShown(names[0])}${quality==="minor"?"-":""}${inversion?"/"+noteNameShown(names[inversion]):""}`};
  }
  function middle(code) {
    return chord(1 + Math.floor(code / 6), code % 6 < 3 ? "major" : "minor", code % 3);
  }
  function bassPc(c) { return c.pcs[c.inversion]; }
  function candidatePitches(pitchClass,min,max) {
    const out=[]; for(let n=min;n<=max;n++) if(pc(n)===pitchClass) out.push(n); return out;
  }
  // Alle 12 vollständigen Oberstimmen-Verteilungen [T, A, S] zu gegebener Basslage:
  // 6 mit Bassverdopplung (Permutationen) + 6 mit Verdopplung eines der beiden anderen Akkordtöne.
  function upperPatterns(c) {
    const bIdx = c.inversion;
    const others = [0, 1, 2].filter(i => i !== bIdx);
    const out = [
      [0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]
    ].map(idxs => ({idxs, doubled: bIdx}));
    for (const dbl of others) {
      const rem = others[0] === dbl ? others[1] : others[0];
      out.push(
        {idxs: [dbl, dbl, rem], doubled: dbl},
        {idxs: [dbl, rem, dbl], doubled: dbl},
        {idxs: [rem, dbl, dbl], doubled: dbl}
      );
    }
    return out;
  }
  // Verdopplungshierarchie im spätromantischen vierstimmigen Satz
  // (Sechter/Bruckner, Louis & Thuille, Schönberg, Rimski-Korsakow):
  // Grundstellung: Grundton > Quinte > Mollterz >> Durterz.
  // Sextakkord: Grundton ≈ Quinte > Mollterz (Bass) >> Durterz (Bass).
  // Quartsextakkord: Quinte (Bass) > Grundton > Mollterz >> Durterz.
  function doublingPenalty(c, doubled, role) {
    if (role === "start") return doubled === 0 ? 0 : Infinity;
    if (role === "end") return doubled === 0 ? 0 : doubled === 2 ? 4.0 : 14.0;
    if (c.inversion === 0) {
      if (doubled === 0) return 0;
      if (doubled === 2) return 1.5;
      return c.quality === "minor" ? 2.6 : 9.5;
    }
    if (c.inversion === 1) {
      if (doubled === 0) return 0;
      if (doubled === 2) return 0.35;
      return c.quality === "minor" ? 1.8 : 11.5;
    }
    if (doubled === 2) return 0;
    if (doubled === 0) return 3.0;
    return c.quality === "minor" ? 5.5 : 11.5;
  }
  function staticCost(v, c, doubled, role) {
    const [b, t, a, s] = v;
    let cost = doublingPenalty(c, doubled, role);
    if (cost === Infinity) return Infinity;
    // Chorische Mittellagen mit sauberer Hilfslinien-Ökonomie im zweizeiligen SATB-Satz.
    const centers = [48, 56, 63, 70], weights = [0.09, 0.09, 0.07, 0.07];
    for (let i = 0; i < 4; i++) cost += Math.abs(v[i] - centers[i]) * weights[i];
    if (b < 42) cost += (42 - b) * 0.7;
    if (b > 55) cost += (b - 55) * 0.85;
    if (t < 50) cost += (50 - t) * 0.6;
    if (t > 61) cost += (t - 61) * 0.55;
    if (t > 64) cost += (t - 64) * 1.3;
    if (a < 57) cost += (57 - a) * 1.1;
    if (a > 72) cost += (a - 72) * 0.8;
    if (s < 63) cost += (63 - s) * 0.7;
    if (s > 76) cost += (s - 76) * 0.8;
    // Akustische Klarheit im tiefen Bass-Tenor-Abstand und ausgewogene Oberstimmenlage.
    const bt = t - b, at = a - t, sa = s - a;
    if (bt <= 4 && b < 48) cost += (48 - b) * 1.2;
    if (bt === 5 && b < 43) cost += (43 - b) * 0.5;
    if (bt > 19) cost += (bt - 19) * 0.5;
    if (sa > 9) cost += (sa - 9) * 0.4;
    if (at > 9) cost += (at - 9) * 0.4;
    if ((sa >= 9 && at <= 4) || (at >= 9 && sa <= 4)) cost += 0.6;
    if (role === "start" || role === "end") {
      if (s < 64) cost += (64 - s) * 0.5;
      if (s > 72) cost += (s - 72) * 0.4;
    }
    return cost;
  }
  const voicingCache = new Map();
  function voicingEntries(c, role = "mid") {
    const key = `${c.root}_${c.quality}_${c.inversion}_${role}`;
    if (voicingCache.has(key)) return voicingCache.get(key);
    const bass = (role === "start" || role === "end") ? [48] : candidatePitches(bassPc(c), 40, 59);
    const patterns = upperPatterns(c), result = [];
    for (const b of bass) {
      for (const {idxs, doubled} of patterns) {
        if (doublingPenalty(c, doubled, role) === Infinity) continue;
        const pT = c.pcs[idxs[0]], pA = c.pcs[idxs[1]], pS = c.pcs[idxs[2]];
        for (const t of candidatePitches(pT, 48, 67)) {
          const bt = t - b;
          if (bt <= 2 || bt > 24 || (bt <= 4 && b < 46)) continue;
          for (const a of candidatePitches(pA, 55, 74)) {
            if (a <= t + 2 || a - t > 12) continue;
            for (const s of candidatePitches(pS, 60, 79)) {
              if (s <= a + 2 || s - a > 12) continue;
              const v = [b, t, a, s];
              result.push({v, doubled, idxs: [c.inversion, idxs[0], idxs[1], idxs[2]], cost: staticCost(v, c, doubled, role)});
            }
          }
        }
      }
    }
    voicingCache.set(key, result);
    return result;
  }
  function voicings(c, final = false) {
    return voicingEntries(c, final ? "end" : "mid").map(entry => entry.v);
  }
  const UPPER_LEAP = [0, 0.7, 1.1, 2.3, 2.7, 4.3, 19.0, 8.2, 13.5, 18.0, 30.0, 38.0, 24.0];
  const SOP_LEAP   = [0, 0.65, 1.0, 2.2, 2.6, 4.0, 19.0, 7.2, 11.5, 16.5, 30.0, 38.0, 22.0];
  const BASS_LEAP  = [0, 0.6, 0.9, 1.6, 1.9, 2.1, 8.5, 2.3, 5.5, 7.5, 16.0, 20.0, 4.2];
  function diatonicStep(midi1, letter1, midi2, letter2) {
    return Math.abs((Math.floor(midi2 / 12) * 7 + letter2) - (Math.floor(midi1 / 12) * 7 + letter1));
  }
  function crossRelationPairs(cPrev, cNext) {
    const pairs = [];
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (letterOf(cPrev.names[i]) === letterOf(cNext.names[j]) && cPrev.pcs[i] !== cNext.pcs[j]) {
          const diff = pc(cNext.pcs[j] - cPrev.pcs[i]);
          if (diff === 1 || diff === 11) pairs.push([cPrev.pcs[i], cNext.pcs[j]]);
        }
      }
    }
    return pairs;
  }
  function transition(prevEntry, nextEntry, cPrev, cNext, crPairs) {
    const prev = Array.isArray(prevEntry) ? prevEntry : prevEntry.v;
    const next = Array.isArray(nextEntry) ? nextEntry : nextEntry.v;
    const d = [next[0] - prev[0], next[1] - prev[1], next[2] - prev[2], next[3] - prev[3]];

    // 1. Offene und gegenläufige Oktav-, Prim- und Quintparallelen strikt sperren.
    for (let lower = 0; lower < 4; lower++) {
      for (let upper = lower + 1; upper < 4; upper++) {
        if (d[lower] === 0 || d[upper] === 0) continue;
        const before = pc(prev[upper] - prev[lower]);
        const after = pc(next[upper] - next[lower]);
        if ((before === 0 || before === 7) && before === after) return Infinity;
      }
    }
    // 2. Keine Oberstimmensprünge über die Oktave hinaus, keine Stimmüberschreitung,
    //    keine Gleichbewegung aller vier Stimmen.
    if (Math.abs(d[1]) > 12 || Math.abs(d[2]) > 12 || Math.abs(d[3]) > 12) return Infinity;
    for (let i = 0; i < 3; i++) {
      if (next[i] > prev[i + 1] || next[i + 1] < prev[i]) return Infinity;
    }
    if ((d[0] > 0 && d[1] > 0 && d[2] > 0 && d[3] > 0) ||
        (d[0] < 0 && d[1] < 0 && d[2] < 0 && d[3] < 0)) return Infinity;

    let cost = 0;
    const isDomToTonic = !!(cPrev && cNext && cPrev.quality === "major" && pc(cPrev.root - cNext.root) === 7);

    // 3. Verdeckte Parallelen (streng in den Außenstimmen bei springendem Sopran,
    //    pragmatisch in den Mittelstimmen nach Louis & Thuille / Schönberg) sowie Quartparallelen zum Bass.
    for (let lower = 0; lower < 4; lower++) {
      for (let upper = lower + 1; upper < 4; upper++) {
        if (d[lower] * d[upper] <= 0) continue;
        const after = pc(next[upper] - next[lower]);
        if (lower === 0 && after === 5 && pc(prev[upper] - prev[lower]) === 5) cost += 2.5;
        if (after !== 0 && after !== 7) continue;
        const dl = Math.abs(d[lower]), du = Math.abs(d[upper]);
        if (lower === 0 && upper === 3) {
          if (du > 2) return Infinity;
          cost += after === 0
            ? (isDomToTonic && d[3] === 1 && pc(next[3]) === cNext.root ? 1.5 : 4.5)
            : 1.6;
        } else if (dl > 2 && du > 2) {
          cost += after === 0 ? 4.2 : 2.6;
        } else {
          cost += after === 0 ? 0.55 : 0.25;
        }
      }
    }

    // 4. Außenstimmensatz: Gegen- und Seitenbewegung bevorzugen.
    if (d[0] * d[3] < 0) cost -= 0.75;
    else if ((d[0] === 0) !== (d[3] === 0)) cost -= 0.35;
    else if (Math.abs(d[0]) > 2 && Math.abs(d[3]) > 2) cost += 1.2;

    // 5. Gesetz des nächsten Weges, harmonisches Band und sangliche Intervallführung.
    const sameChord = !!(cPrev && cNext && cPrev.root === cNext.root &&
      cPrev.quality === cNext.quality && cPrev.inversion === cNext.inversion);
    for (let i = 0; i < 4; i++) {
      const absD = Math.abs(d[i]);
      if (i === 0) cost += absD <= 12 ? BASS_LEAP[absD] : (22 + (absD - 12) * 4);
      else if (i === 3) cost += SOP_LEAP[absD];
      else {
        cost += UPPER_LEAP[absD];
        if (absD === 0 && !sameChord) cost -= 0.25;
      }
      if (cPrev && cNext && (absD === 3 || absD === 4)) {
        const l1 = letterOf(cPrev.names[prevEntry.idxs[i]]);
        const l2 = letterOf(cNext.names[nextEntry.idxs[i]]);
        const step = diatonicStep(prev[i], l1, next[i], l2);
        if (absD === 3 && step === 1) cost += i === 0 ? 1.0 : 1.5;
        else if (absD === 4 && step === 3) cost += i === 0 ? 0.4 : 0.6;
      }
    }

    // 6. Chromatische Querstände vermeiden: Veränderung nach Möglichkeit in derselben Stimme.
    if (crPairs?.length) {
      for (const [pc1, pc2] of crPairs) {
        let direct = false;
        for (let i = 0; i < 4; i++) {
          if (pc(prev[i]) === pc1 && pc(next[i]) === pc2 && Math.abs(d[i]) === 1) {
            direct = true; break;
          }
        }
        if (!direct) {
          cost += (pc(prev[3]) === pc1 || pc(next[3]) === pc2) ? 7.0 : 4.8;
        }
      }
    }

    // 7. Lokale Leittöne weder verdoppeln noch im Sopran unaufgelöst verlassen.
    if (cPrev && cNext && cPrev.quality === "major" && pc(cPrev.pcs[1] + 1) === cNext.root) {
      const ltPc = cPrev.pcs[1];
      if (prevEntry.doubled === 1) cost += 12.0;
      if (pc(prev[3]) === ltPc && d[3] !== 1) cost += isDomToTonic ? 5.5 : 3.2;
      for (let i = 1; i <= 2; i++) {
        if (pc(prev[i]) === ltPc && d[i] !== 1) {
          const frustrated = isDomToTonic && d[i] === -3 && pc(next[i]) === cNext.pcs[2];
          cost += frustrated ? 0.4 : 1.5;
        }
      }
    }

    // 8. Ruhigere Bassführung um Quartsextakkorde.
    if (cNext?.inversion === 2 && Math.abs(d[0]) > 2) cost += 0.7;
    if (cPrev?.inversion === 2 && Math.abs(d[0]) > 2) cost += 0.7;
    return cost;
  }
  // Zweischritt-Konturprüfung: Sprungausgleich und Vermeidung dissonanter Rahmensprünge.
  function contourCost(v0, v1, v2) {
    let cost = 0;
    for (let i = 1; i < 4; i++) {
      const d1 = v1[i] - v0[i], d2 = v2[i] - v1[i];
      const a1 = Math.abs(d1), a2 = Math.abs(d2);
      if (d1 * d2 > 0 && a1 >= 3 && a2 >= 3) {
        const span = Math.abs(d1 + d2);
        if (span === 6 || span === 10 || span === 11 || span > 12) cost += 7.0;
        else if (a1 >= 4 && a2 >= 4) cost += 2.5;
        else if (span !== 7 && span !== 12) cost += 1.2;
      }
      if (a1 >= 5) {
        if (d1 * d2 < 0 && a2 <= 2) cost -= i === 3 ? 1.2 : 0.7;
        else if (d1 * d2 > 0) cost += i === 3 ? 3.5 : 2.2;
      }
    }
    return cost;
  }
  function voiceLead(chords) {
    const beam = 3;
    const candidates = [
      voicingEntries(chords[0], "start"),
      voicingEntries(chords[1], "mid"),
      voicingEntries(chords[2], "mid"),
      voicingEntries(chords[3], "end")
    ];
    let states = candidates[0].map(entry => [{score: entry.cost, seq: [entry.v]}]);
    for (let step = 1; step < 4; step++) {
      const prev = candidates[step - 1], next = candidates[step];
      const crPairs = crossRelationPairs(chords[step - 1], chords[step]);
      const nextStates = new Array(next.length);
      for (let i = 0; i < next.length; i++) {
        const nextEntry = next[i], best = [];
        for (let j = 0; j < prev.length; j++) {
          const prevPaths = states[j];
          if (!prevPaths.length) continue;
          const stepCost = transition(prev[j], nextEntry, chords[step - 1], chords[step], crPairs);
          if (stepCost === Infinity) continue;
          const add = stepCost + nextEntry.cost;
          for (let p = 0; p < prevPaths.length; p++) {
            const path = prevPaths[p];
            let score = path.score + add;
            if (step >= 2) score += contourCost(path.seq[step - 2], path.seq[step - 1], nextEntry.v);
            if (step === 3) {
              const s0 = path.seq[0][3], s1 = path.seq[1][3], s2 = path.seq[2][3], s3 = nextEntry.v[3];
              if (s0 === s1 && s1 === s2 && s2 === s3) score += 2.2;
              if (pc(s2) === 11 && s3 - s2 === 1) score -= 0.7;
            }
            if (best.length < beam || score < best[best.length - 1].score) {
              best.push({score, seq: [...path.seq, nextEntry.v]});
              best.sort((a, b) => a.score - b.score);
              if (best.length > beam) best.length = beam;
            }
          }
        }
        nextStates[i] = best;
      }
      states = nextStates;
    }
    let best = null;
    for (const list of states) {
      if (list.length && (!best || list[0].score < best.score)) best = list[0];
    }
    if (!best) throw new Error("Keine gültige Stimmenführung gefunden.");
    return best.seq;
  }
  function createPuzzle(code) {
    const chords=[{...C_CHORD},middle(Math.floor(code / 66)),middle(code % 66),{...C_CHORD}];
    return {id:code,chords,voices:voiceLead(chords),revealed:false};
  }
  function noteLabel(midi,c) {
    const index=c.pcs.indexOf(pc(midi)), name=c.names[index] || "?";
    return `${noteNameShown(name)}${Math.floor(midi/12)-1}`;
  }
  const noteNameShown = name => name === "B" ? "B♭" : name;

  function notationKey(name, midi) {
    const letter = name === "H" ? "b" : name[0].toLowerCase();
    let accidental = "";
    if (name.endsWith("is")) accidental = "#";
    else if (name === "B" || name === "As" || name.toLowerCase().endsWith("es")) accidental = "b";
    return `${letter}${accidental}/${Math.floor(midi / 12) - 1}`;
  }

  function drawScore(paper, puzzle) {
    const V = getVexFlow();
    const width = 372;
    const renderer = new V.Renderer(paper, V.Renderer.Backends.SVG);
    const context = renderer.getContext();
    // SVGContext.resize sets absolute dimensions on the host. A viewBox alone
    // keeps the engraving proportional in narrow cards and detached detail views.
    // Vierstimmiger Choralsatz: Sopran↑/Alt↓ im Violin-, Tenor↑/Bass↓ im Bassschlüssel.
    const treble = new V.Stave(26, -7, width - 37).addClef("treble");
    const bass = new V.Stave(26, 122, width - 37).addClef("bass");
    V.Stave.formatBegModifiers([treble, bass]);
    for (const stave of [treble, bass]) stave.setContext(context).draw();
    for (const type of ["brace", "singleLeft", "singleRight"]) {
      new V.StaveConnector(treble, bass).setType(type).setContext(context).draw();
    }

    const voices = [[], [], [], []];
    const staves = [bass, bass, treble, treble];
    const clefs = ["bass", "bass", "treble", "treble"];
    const stems = [V.Stem.DOWN, V.Stem.UP, V.Stem.DOWN, V.Stem.UP];
    for (const [index, pitches] of puzzle.voices.entries()) {
      const chord = puzzle.chords[index];
      pitches.forEach((midi, voice) => {
        const name = chord.names[chord.pcs.indexOf(pc(midi))];
        voices[voice].push(new V.StaveNote({
          clef: clefs[voice],
          keys: [notationKey(name, midi)],
          duration: "q",
          stem_direction: stems[voice]
        }).setStave(staves[voice]));
      });
    }
    const [bassV, tenorV, altoV, sopranoV] = voices.map(notes => new V.Voice().addTickables(notes));
    V.Accidental.applyAccidentals([sopranoV, altoV], "C");
    V.Accidental.applyAccidentals([tenorV, bassV], "C");
    new V.Formatter()
      .joinVoices([sopranoV, altoV])
      .joinVoices([tenorV, bassV])
      .formatToStave([sopranoV, altoV, tenorV, bassV], treble);
    sopranoV.draw(context, treble);
    altoV.draw(context, treble);
    tenorV.draw(context, bass);
    bassV.draw(context, bass);

    // Measure in engraving coordinates, even when the detail card is not yet in the DOM.
    const bounds = voices.flat().map(note => note.getBoundingBox());
    const top = Math.floor(Math.min(10, ...bounds.map(box => box.getY()))) - 8;
    const bottom = Math.max(bass.getYForLine(4), ...bounds.map(box => box.getY() + box.getH()));
    const labelY = Math.ceil(bottom) + 24;
    context.setViewBox(0, top, width, labelY + 10 - top);
    const svg = paper.querySelector("svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Vier Akkorde im Violin- und Bassschlüssel: " +
      puzzle.chords.map(chord => chord.label).join(", "));
    for (const [index, note] of voices[3].entries()) {
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", note.getNoteHeadBeginX() + note.getGlyphWidth() / 2);
      label.setAttribute("y", labelY);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("stroke", "none");
      label.setAttribute("font-family", "Georgia, serif");
      label.setAttribute("font-size", "15");
      label.textContent = puzzle.chords[index].label;
      svg.append(label);
    }
  }

  function ensureAudio() {
    if(!ctx){
      const AudioContext=global.AudioContext||global.webkitAudioContext;
      if(!AudioContext)throw new Error("Dieser Browser unterstützt Web Audio nicht.");
      ctx=new AudioContext();
      const delay=ctx.createDelay(.6), feedback=ctx.createGain(),filter=ctx.createBiquadFilter(),wet=ctx.createGain();
      delay.delayTime.value=.19;feedback.gain.value=.22;filter.type="lowpass";filter.frequency.value=2400;wet.gain.value=.16;
      delay.connect(filter);filter.connect(feedback);feedback.connect(delay);delay.connect(wet);wet.connect(ctx.destination);
      ambient=delay;
    }
    return ctx.resume();
  }
  function createController() {
    let quiz = createPuzzle(window.MUSIC_FEED.nextQuizId());
    const settings = {bpm:86, timbre:"piano", mode:"block", repeat:false};
    const views = new Set();
    let playBus = null, timers = [], playing = false, activeStep = -1, epoch = 0;
    function clearTimers() {for(const id of timers)clearTimeout(id);timers=[];}
    function stopAudio() {
      if (active === controller) active = null;
      epoch++; clearTimers(); playing=false;activeStep=-1;
      if(playBus && ctx) {
        const now=ctx.currentTime;
        playBus.gain.cancelScheduledValues(now);
        playBus.gain.setTargetAtTime(.00001,now,.025);
        const bus=playBus;setTimeout(()=>{try{bus.disconnect();}catch{}},260);
        playBus=null;
      }
      redraw();
    }
    function scheduleNote(midi,when,hold,level,pan=0) {
      const f=440*Math.pow(2,(midi-69)/12),kind=settings.timbre;
      const attack=kind==="warm"?.085:.011;
      const note=ctx.createGain(),release=kind==="organ"?.25:kind==="warm"?.5:.32;
      const volume=kind==="organ"?level*.63:level;
      note.gain.setValueAtTime(.0001,when);
      note.gain.exponentialRampToValueAtTime(volume,when+attack);
      if(kind==="piano")note.gain.exponentialRampToValueAtTime(volume*.20,when+Math.min(hold*.7,.72));
      else if(kind==="warm")note.gain.setTargetAtTime(volume*.66,when+attack,.38);
      const off=when+hold;
      note.gain.setTargetAtTime(.0001,off,release/4);
      let out=note;
      if(ctx.createStereoPanner){const stereo=ctx.createStereoPanner();stereo.pan.value=pan;note.connect(stereo);out=stereo;}
      out.connect(playBus);
      const partials=kind==="organ"?[[1,1],[2,.26],[3,.12]]:kind==="warm"?[[1,1],[2,.14],[3,.05]]:[[1,1],[2,.27],[3,.13],[4,.045]];
      for(const [partial,amp] of partials){
        const oscillator=ctx.createOscillator(),gain=ctx.createGain();
        oscillator.type="sine";oscillator.frequency.setValueAtTime(f*partial,when);
        // leichte Einschwingdifferenz für ein weniger steriles Timbre
        gain.gain.value=amp*(partial===1?1:.78);
        oscillator.connect(gain);gain.connect(note);
        oscillator.start(when);oscillator.stop(off+Math.max(.45,release*2));
      }
    }
    function scheduleChord(voices,when,duration) {
      for(let i=0;i<4;i++){
        const offset=settings.mode==="broken"?i*.14: i*.009;
        const noteHold=Math.max(.35,duration-(settings.mode==="broken"?offset:.02)-.11);
        scheduleNote(voices[i],when+offset,noteHold,i===0?.105:.055,[-.18,-.12,.11,.26][i]);
      }
    }
    async function play() {
      if(playing){stopAudio();return;}
      active?.stop();
      active = controller;
      const requestedEpoch=epoch;
      try{await ensureAudio();}catch(e){if(epoch===requestedEpoch)announce(e.message);return;}
      // Bei einem zweiten schnellen Klick eine überholte Wiedergabe verwerfen.
      if(epoch!==requestedEpoch)return;
      const thisEpoch=epoch, bar=60/settings.bpm*2, start=ctx.currentTime+.06;
      playBus=ctx.createGain();playBus.gain.value=1;playBus.connect(ctx.destination);playBus.connect(ambient);
      playing=true;
      quiz.voices.forEach((v,i)=>{
        scheduleChord(v,start+i*bar,bar);
        timers.push(setTimeout(()=>{if(epoch===thisEpoch){activeStep=i;redraw();}},i*bar*1000+40));
      });
      redraw();
      timers.push(setTimeout(()=>{
        if(epoch!==thisEpoch)return;
        if(settings.repeat && [...views].some(view => view.isConnected)){stopAudio();void play();}
        else stopAudio();
      },bar*4*1000+300));
    }
    function announce(text) {
      views.forEach(view=>{const status=view.querySelector(".hq-status");if(status)status.textContent=text;});
    }
    function newPuzzle() {stopAudio();quiz=createPuzzle(window.MUSIC_FEED.nextQuizId());redraw();}
    function toggleReveal() {quiz.revealed=!quiz.revealed;redraw();}
    function makeButton(label,klass,listener) {
      const b=document.createElement("button");b.type="button";b.className=klass;b.textContent=label;b.addEventListener("click",listener);return b;
    }
    function makeControl(caption,kind,values) {
      const label=document.createElement("label");label.className="hq-field";
      const name=document.createElement("span");name.textContent=caption;
      const select=document.createElement("select");select.setAttribute("aria-label",caption);
      for(const [value,text] of values){const opt=document.createElement("option");opt.value=value;opt.textContent=text;select.append(opt);}
      select.value=settings[kind];select.addEventListener("change",()=>{
        const chosen=select.value; settings[kind]=chosen; stopAudio();
      });
      label.append(name,select);return label;
    }
    function makeView(large) {
      const root=document.createElement("section");root.className=`hq-player ${large?"hq-large":"hq-small"}`;
      root.setAttribute("aria-label","Akkord-Mystery-Spieler");
      root.innerHTML=`<div class="hq-line"><span>HÖRRÄTSEL · VIERSTIMMIG</span><span class="hq-counter">4 Akkorde</span></div>
        <div class="hq-chords" aria-label="Vier Akkorde; die mittleren sind zunächst verborgen"></div>
        <div class="hq-controls"><div class="hq-primary"></div><div class="hq-actions"></div></div>
        <div class="hq-options"></div><div class="hq-status" aria-live="polite"></div>
        <div class="hq-voices" hidden></div>`;
      const primary=root.querySelector(".hq-primary"),actions=root.querySelector(".hq-actions");
      const playButton=makeButton("▶  Abspielen","hq-play",()=>void play());
      const revealButton=makeButton("Ergebnis zeigen","hq-reveal",toggleReveal);
      const newButton=makeButton("↻  Neue Karte","hq-new",newPuzzle);
      primary.append(playButton);actions.append(revealButton,newButton);
      const options=root.querySelector(".hq-options");
      const speed=document.createElement("label");speed.className="hq-field hq-speed";
      const label=document.createElement("span");label.textContent="Tempo";
      const range=document.createElement("input");range.type="range";range.min="50";range.max="140";range.step="2";range.value=String(settings.bpm);range.setAttribute("aria-label","Tempo in Vierteln pro Minute");
      range.addEventListener("input",()=>{
        const newTempo=Number(range.value);settings.bpm=newTempo;stopAudio();
      });
      const speedValue=document.createElement("output");speedValue.className="hq-bpm";
      speed.append(label,range,speedValue);
      options.append(speed,
        makeControl("Klang","timbre",[["piano","Weicher Klavierton"],["warm","Warmer Synthesizer"],["organ","Orgel"]]),
        makeControl("Spielweise","mode",[["block","Zusammen"],["broken","Leicht gebrochen"]]));
      const repeat=document.createElement("label");repeat.className="hq-repeat";
      const check=document.createElement("input");check.type="checkbox";check.checked=settings.repeat;
      check.addEventListener("change",()=>{settings.repeat=check.checked;redraw();});
      repeat.append(check,document.createTextNode("Wiederholen"));options.append(repeat);
      for (const view of views) if (!view.isConnected) views.delete(view);
      views.add(root);root._hq={playButton,revealButton,range,speedValue,check};
      updateView(root);
      return root;
    }
    function updateView(root) {
      if(!root.isConnected && root._hq?.seen) {views.delete(root);return;}
      root._hq.seen=true;
      const chords=root.querySelector(".hq-chords");chords.replaceChildren();
      quiz.chords.forEach((c,i)=>{
        const box=document.createElement("div");box.className=`hq-chord${activeStep===i?" hq-active":""}`;
        const number=document.createElement("span");number.className="hq-step";number.textContent=String(i+1).padStart(2,"0");
        const value=document.createElement("strong");
        value.textContent=(i===0||i===3||quiz.revealed)?c.label:"?";
        if((i===1||i===2)&&!quiz.revealed)box.classList.add("hq-secret");
        box.append(number,value);chords.append(box);
      });
      root._hq.playButton.textContent=playing?"■  Stoppen":"▶  Abspielen";
      root._hq.revealButton.textContent=quiz.revealed?"Ergebnis verbergen":"Ergebnis zeigen";
      root._hq.range.value=String(settings.bpm);root._hq.speedValue.textContent=`${settings.bpm} BPM`;
      root._hq.check.checked=settings.repeat;
      root.querySelectorAll("select").forEach(s=>{
        if(s.getAttribute("aria-label")==="Klang")s.value=settings.timbre;
        if(s.getAttribute("aria-label")==="Spielweise")s.value=settings.mode;
      });
      const voices=root.querySelector(".hq-voices");voices.hidden=!quiz.revealed;
      if(quiz.revealed && voices.dataset.quizId!==String(quiz.id)) {
        voices.dataset.quizId=String(quiz.id);voices.replaceChildren();
        const scoreSection=document.createElement("div");scoreSection.className="hq-score-section";
        const heading=document.createElement("h3");heading.className="hq-score-heading";heading.textContent="Partitur · vier Akkorde";
        const paper=document.createElement("div");paper.className="hq-score-paper";
        scoreSection.append(heading,paper);voices.append(scoreSection);
        drawScore(paper,quiz);
        const head=document.createElement("p");head.className="hq-voices-head";head.textContent="Realisiert im vierstimmigen Satz · klingende Tonhöhe";voices.append(head);
        const grid=document.createElement("div");grid.className="hq-voice-grid";
        for(let i=0;i<4;i++){
          const cell=document.createElement("div");cell.className="hq-voice-cell";
          const title=document.createElement("b");title.textContent=`${i+1}. ${quiz.chords[i].label}`;
          const notes=document.createElement("span");notes.textContent=quiz.voices[i].map((n,v)=>`${voiceLabels[v]} ${noteLabel(n,quiz.chords[i])}`).join(" · ");
          cell.append(title,notes);grid.append(cell);
        }
        voices.append(grid);
      }
    }
    function redraw() {for(const view of [...views])updateView(view);}
    function mount(host,large=false) {const view=makeView(large);host.append(view);return view;}
    function getPuzzle() {
      return {chords: quiz.chords.map(c => ({...c, pcs: [...c.pcs], names: [...c.names]})),
        voices: quiz.voices.map(v => [...v]), revealed: quiz.revealed};
    }
    const controller = {mount, stop: stopAudio, newPuzzle, getPuzzle,
      connected: () => [...views].some(view => view.isConnected)};
    return controller;
  }
  global.HARMONY_QUIZ = {
    mount(host, card, large = false) {
      let controller = controllers.get(card);
      if (!controller) {
        controller = createController();
        controllers.set(card, controller);
      }
      return controller.mount(host, large);
    },
    installStyles,
    stop() { active?.stop(); },
    stopIfDetached() { if (active && !active.connected()) active.stop(); },
    createPuzzle
  };
  global.addEventListener("pagehide", global.HARMONY_QUIZ.stop);
  if (standalone) {
    // The downloadable demo also supports driving its single puzzle from JS.
    const demo = createController();
    Object.assign(global.HARMONY_QUIZ, {
      mount: demo.mount, newPuzzle: demo.newPuzzle, getPuzzle: demo.getPuzzle,
      _test: {chord, voicings, transition, voiceLead, createPuzzle: () => createPuzzle(global.MUSIC_FEED.nextQuizId())}
    });
  }
}
