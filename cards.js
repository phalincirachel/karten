// These public script names are also the @require URLs in Kartei direkt im Reddit-Feed.
(() => {
  "use strict";
  const isReddit = /^(www\.)?reddit\.com$/.test(location.hostname);
  const quizCategory = "Akkord-Mystery";
  const videoCategory = "Volksmusikstile der Welt";
  const quizSource = "https://phalincirachel.github.io/karten/akkord-mystery-demo.html";
  const arithmeticCard = {
    category: "Kopfrechnen", kind: "mental-arithmetic", title: "Kopfrechnen",
    detail: [], media: [], searchTerm: "Addition Subtraktion Plus Minus im Kopf üben", sources: []
  };
  const rotation = ["harmony-quiz", "unesco-video", arithmeticCard.kind];
  const videos = window.KARTEN_UNESCO_VIDEOS.map(([id, title, url]) => ({
    category: videoCategory, kind: "unesco-video", title, searchTerm: title,
    media: [{type: "youtube", id, caption: title}], detail: [],
    sources: [{label: "UNESCO", url}]
  }));

  function quizCard() {
    return {category: quizCategory, kind: "harmony-quiz", title: quizCategory,
      detail: [], media: [], searchTerm: "vierstimmige Akkordfolge Dur Moll Umkehrungen",
      sources: [{label: "Akkord-Mystery", url: quizSource}]};
  }

  function shuffle(values, random = Math.random) {
    const items = values.slice();
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  // A seed and a cursor suffice to resume a shuffled deck after a tab reload.
  function deck(size, name) {
    const key = "karten.music.deck." + name;
    let state, order;
    try { state = JSON.parse(sessionStorage.getItem(key)); } catch {}
    function reset(last) {
      state = {size, seed: Math.floor(Math.random() * 0x100000000), cursor: 0, last};
    }
    if (state?.size !== size || !Number.isInteger(state.seed) || !Number.isInteger(state.cursor) ||
        state.cursor < 0 || state.cursor > size) reset(-1);
    function build() {
      let seed = state.seed >>> 0;
      order = shuffle(Array.from({length: size}, (_, i) => i), () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 0x100000000;
      });
      if (size > 1 && order[0] === state.last) [order[0], order[1]] = [order[1], order[0]];
    }
    build();
    return () => {
      if (state.cursor === size) { reset(order[size - 1]); build(); }
      const drawn = order[state.cursor++];
      try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
      return drawn;
    };
  }

  const nextQuizId = deck(66 * 66, "quiz-v1");
  const nextVideoIndex = deck(videos.length, "video-" + videos.length + "-" + videos[0].media[0].id);
  function cardFor(kind, nextVideo) {
    if (kind === "harmony-quiz") return quizCard();
    if (kind === arithmeticCard.kind) return arithmeticCard;
    return nextVideo();
  }
  let redditSlot = 0;
  function nextRedditCard() {
    return cardFor(rotation[redditSlot++ % rotation.length], () => videos[nextVideoIndex()]);
  }

  const first = Math.floor(Math.random() * rotation.length);
  const websiteRotation = [...rotation.slice(first), ...rotation.slice(0, first)];
  const cards = shuffle(videos).flatMap(video => websiteRotation.map(kind => cardFor(kind, () => video)));

  const digitKey = "karten.arithmetic.digits";
  let savedDigits = [2, 1];
  try {
    const stored = isReddit ? GM_getValue(digitKey, null) : JSON.parse(localStorage.getItem(digitKey));
    if (Array.isArray(stored) && stored.length === 2 &&
        stored.every(digit => Number.isInteger(digit) && digit >= 1 && digit <= 5)) savedDigits = stored;
  } catch {}

  let lastTask;
  function randomTask(digits, previous = lastTask) {
    let task;
    do {
      const [left, right] = digits.map(digit => {
        const minimum = 10 ** (digit - 1);
        return minimum + Math.floor(Math.random() * 9 * minimum);
      });
      task = {digits, left, right, add: Math.random() < .5};
    } while (task.left === previous?.left && task.right === previous.right && task.add === previous.add);
    lastTask = task;
    return task;
  }

  function installArithmeticStyles(root) {
    if (root.querySelector("style[data-arithmetic]")) return;
    const style = document.createElement("style");
    style.dataset.arithmetic = "";
    style.textContent = `
      .ma-equation{display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:0 .4em;
        min-height:84px;margin:0 0 14px;padding:12px;border:1px solid var(--hq-line);background:#f7f3ec;
        font:600 clamp(21px,5vw,32px)/1.2 "Source Serif 4",Georgia,serif;font-variant-numeric:tabular-nums}
      .ma-answer{color:var(--hq-accent)}
      .ma-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;
        margin-top:14px;padding-top:12px;border-top:1px solid var(--hq-line)}
    `;
    (root.head || root).append(style);
  }

  function arithmeticExercise() {
    let task = randomTask(savedDigits);
    let revealed = false;
    const views = new Map();
    function updateViews() {
      for (const [view, redraw] of views) {
        if (view.isConnected) redraw();
        else views.delete(view);
      }
    }
    function nextTask() {
      task = randomTask(savedDigits, task);
      revealed = false;
      updateViews();
    }
    return (section, large) => {
      section.className = large ? "hq-player hq-large" : "hq-player";
      const equation = document.createElement("output");
      equation.className = "ma-equation";
      equation.setAttribute("aria-live", "polite");
      equation.setAttribute("aria-atomic", "true");
      const expression = document.createElement("span");
      const answer = document.createElement("span");
      answer.className = "ma-answer";
      equation.append(expression, answer);

      const controls = document.createElement("div");
      controls.className = "hq-actions";
      const reveal = document.createElement("button");
      reveal.type = "button";
      reveal.className = "hq-reveal";
      reveal.addEventListener("click", () => { revealed = !revealed; updateViews(); });
      const next = document.createElement("button");
      next.type = "button";
      next.textContent = "Neue Aufgabe";
      next.addEventListener("click", nextTask);
      controls.append(reveal, next);

      const options = document.createElement("div");
      options.className = "ma-options";
      const selects = ["Erste Zahl", "Zweite Zahl"].map((name, index) => {
        const label = document.createElement("label");
        label.className = "hq-field";
        const select = document.createElement("select");
        for (let digit = 1; digit <= 5; digit++) {
          const option = document.createElement("option");
          option.value = digit;
          option.textContent = digit === 1 ? "1 Ziffer" : digit + " Ziffern";
          select.append(option);
        }
        select.addEventListener("change", () => {
          savedDigits = task.digits.slice();
          savedDigits[index] = Number(select.value);
          try {
            if (isReddit) GM_setValue(digitKey, savedDigits);
            else localStorage.setItem(digitKey, JSON.stringify(savedDigits));
          } catch {}
          nextTask();
        });
        label.append(name, select);
        options.append(label);
        return select;
      });
      section.append(equation, controls, options);

      function redraw() {
        expression.textContent = `${task.left} ${task.add ? "+" : "−"} ${task.right}`;
        const result = task.add ? task.left + task.right : task.left - task.right;
        answer.textContent = "= " + (revealed ? String(result).replace("-", "−") : "?");
        reveal.textContent = revealed ? "Lösung verbergen" : "Auflösen";
        selects.forEach((select, index) => { select.value = task.digits[index]; });
      }
      updateViews();
      views.set(section, redraw);
      redraw();
    };
  }
  function link(label, url) {
    const a = document.createElement("a");
    a.textContent = label;
    a.href = url;
    a.rel = "noopener noreferrer";
    a.target = "_blank";
    return a;
  }
  function content(card, large = false, exercise) {
    const section = document.createElement("section");
    if (card.kind === "harmony-quiz") {
      window.HARMONY_QUIZ.mount(section, card, large);
      return section;
    }
    if (card === arithmeticCard) {
      (exercise || arithmeticExercise())(section, large);
      return section;
    }
    const id = card.media[0].id;
    section.className = "unesco-film";
    const player = document.createElement("iframe");
    player.src = "https://www.youtube-nocookie.com/embed/" + id + "?playsinline=1";
    player.title = card.title;
    player.loading = "lazy";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allow = "encrypted-media; fullscreen; picture-in-picture";
    player.allowFullscreen = true;
    player.style.cssText = "display:block;width:100%;height:auto;aspect-ratio:16/9;border:0";
    const links = document.createElement("div");
    links.className = "video-link";
    links.append(link("UNESCO", card.sources[0].url), " · ",
      link("Auf YouTube öffnen", "https://www.youtube.com/watch?v=" + id));
    section.append(player, links);
    return section;
  }
  window.MUSIC_FEED = {isReddit, nextQuizId, nextRedditCard, cards, content,
    arithmeticCard, arithmeticExercise, installArithmeticStyles};
  window.KARTEN = cards;
})();
