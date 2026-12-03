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
  const regionKind = "region";
  const regionCategory = "Regionen";
  const wikipedia = "https://de.wikipedia.org";
  const imageBase = isReddit ? "https://phalincirachel.github.io/karten/assets/regionen/" : "assets/regionen/";
  const regionData = [
    // Karten und Landschaftsfotos, jeweils mit Wikimedia-Dateititel und Lizenz.
    ["Pannonische Tiefebene", "Pannonische Tiefebene Karpatenbecken Alföld Hortobágy Deliblato", [
      ["pannonien-1.webp", "Relief und heutige Staatsgrenzen im Pannonischen Becken", "Pannonian Basin geographic map.svg", "Ikonact, © OpenStreetMap-Mitwirkende", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 1045],
      ["pannonien-2.webp", "Karpatenbecken und pannonisches Becken im Vergleich", "Carpathian-Pannonian Basins - Term Comparison.jpg", "OrionNimrod", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", 1280, 956],
      ["pannonien-3.webp", "Die Puszta im Hortobágy, Ungarn", "Hortobágyi pusztaság.jpg", "Lily15", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 960],
      ["pannonien-4.webp", "Die Sandlandschaft von Deliblato, Serbien", "Deliblato Sands View.jpg", "Jelena Kostic", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 853],
      ["pannonien-5.webp", "Pannonischer Trockenrasen bei Stammersdorf, Österreich", "Alte Schanzen sl27.jpg", "Stefan.lefnaer", "CC BY-SA 3.0 at", "https://creativecommons.org/licenses/by-sa/3.0/at/deed.en", 1280, 960]
    ]],
    ["Altiplano", "Altiplano Anden Hochland Titicaca Laguna Colorada Miñiques", [
      ["altiplano-1.webp", "Das Altiplano und die südlich anschließende Puna", "Nasa Anden Altiplano-(engweit).jpg", "Fährtenleser", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 952, 1206],
      ["altiplano-2.webp", "Abflusslose Becken zwischen Titicacasee und Salar de Uyuni", "Bassins endoréiques de l'Altiplano.jpg", "Sayri, traduction GrandEscogriffe", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", 1280, 1595],
      ["altiplano-3.webp", "Das Hochland im Süden Perus", "Altiplano Peru.JPG", "Maurice Chédel", "Gemeinfrei", "", 1280, 960],
      ["altiplano-4.webp", "Die Umgebung der Laguna Colorada, Bolivien", "Alrededores de la Laguna Colorada - Bolivia.jpg", "profe_miguel", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", 1200, 800],
      ["altiplano-5.webp", "Der Vulkan Miñiques im chilenischen Altiplano", "Volcán Miñiques, Chile, 2016-02-08, DD 49.jpg", "Diego Delso", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 853]
    ]],
    ["Guayana-Schild", "Guayana-Schild Tepuis Gran Sabana Rupununi Chiribiquete", [
      ["guayana-1.webp", "Ausdehnung des Guayana-Schilds im Norden Südamerikas", "Map of the Guiana Shield Neutral Borders.png", "SurinameCentral, nach Tom Hollowell", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 900, 648],
      ["guayana-2.webp", "Geologische Einheiten des Guayana-Schilds", "Geologische Karte des Guayana-Schildes.png", "S. B. Kroonenberg u. a.", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 923, 823],
      ["guayana-3.webp", "Der Tafelberg Kukenán bei Sonnenuntergang, Venezuela", "Kukenan Tepuy at Sunset.jpg", "Paolo Costa Baldi", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 850],
      ["guayana-4.webp", "Die Rupununi-Savanne, Guyana", "Rupununi Savannah.jpg", "Treez44est", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", 1024, 683],
      ["guayana-5.webp", "Tafelberge und Wald im Nationalpark Chiribiquete, Kolumbien", "Chiribiquete view.jpg", "Carlos Castaño Uribe", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 550, 369]
    ]],
    ["Kalahari", "Kalahari Wüste Becken Kgalagadi Dünen Trockensavanne", [
      ["kalahari-1.webp", "Kalahari-Wüste und größeres Kalahari-Becken", "Kalahari Desert and Kalahari Basin map.svg", "Jc86035", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 598],
      ["kalahari-2.webp", "Die trockene Savannen-Ökoregion im Südwesten der Kalahari", "Ecoregion AT1309.svg", "Terpsichores", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 1017],
      ["kalahari-3.webp", "Rote Düne in der namibischen Kalahari", "Sand dune in the Kalahari Desert (Namibia).jpg", "Olga Ernst & Hp.Baumeler", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 872],
      ["kalahari-4.webp", "Kubu Island in den Makgadikgadi-Salzpfannen, Botswana", "KubuIsland 02.jpg", "Stefan Huchler", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1072, 712],
      ["kalahari-5.webp", "Dünen in der südafrikanischen Kalahari", "Kalahari Desert, South Africa (3179598367).jpg", "Joachim Huber", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", 1280, 960]
    ]],
    ["Tian Shan", "Tian Shan Zentralasien Gebirge Aksu Bayan Bulak", [
      ["tian-shan-1.webp", "Lage des Tian Shan zwischen Zentralasien und Westchina", "Tian Shan locator map.png", "BenJenkins", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 718],
      ["tian-shan-2.webp", "Die einzelnen Gebirgsketten des Tian Shan", "Ridges of Tien Shan.svg", "Tadeáš Gregor", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 399],
      ["tian-shan-3.webp", "Blick auf die Gipfel im zentralen Tian Shan", "Central Tian Shan mountains.jpg", "Chen Zhao", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 1280, 946],
      ["tian-shan-4.webp", "Aksu-Schabagly im westlichen Tian Shan, Kasachstan", "Aksu Zhabagly region.jpg", "Jack Bartovsky", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 960],
      ["tian-shan-5.webp", "Altarme des Kaidu im Bayan-Bulak-Grasland, Xinjiang", "Bayan-Bulak-Kaidu.jpg", "MichaelE", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 720]
    ]]
  ];
  const regions = regionData.map(([title, searchTerm, images]) => {
    const url = wikipedia + "/wiki/" + encodeURIComponent(title.replaceAll(" ", "_"));
    const media = images.map(([file, caption, original, credit, license, licenseUrl, width, height]) => ({
      src: imageBase + file, caption, credit, license, licenseUrl, width, height,
      url: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(original.replaceAll(" ", "_"))
    }));
    return {
      kind: regionKind, category: regionCategory, title, searchTerm, detail: [], media,
      sources: [{label: "Wikipedia", url}, ...media.map(({caption, url}) => ({label: caption, url}))]
    };
  });
  const rotation = ["harmony-quiz", "unesco-video", arithmeticCard.kind, regionKind];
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
  const nextRegionIndex = deck(regions.length, "region-" + regions.length);
  function cardFor(kind, nextVideo, nextRegion) {
    if (kind === "harmony-quiz") return quizCard();
    if (kind === arithmeticCard.kind) return arithmeticCard;
    if (kind === regionKind) return nextRegion();
    return nextVideo();
  }
  let redditSlot = 0;
  function nextRedditCard() {
    return cardFor(rotation[redditSlot++ % rotation.length], () => videos[nextVideoIndex()],
      () => regions[nextRegionIndex()]);
  }

  const first = Math.floor(Math.random() * rotation.length);
  const websiteRotation = [...rotation.slice(first), ...rotation.slice(0, first)];
  const shuffledRegions = shuffle(regions);
  const cards = shuffle(videos).flatMap(video => websiteRotation
    .map(kind => cardFor(kind, () => video, () => shuffledRegions.shift())).filter(Boolean));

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

  function installRegionStyles(root) {
    if (root.querySelector("style[data-regions]")) return;
    const style = document.createElement("style");
    style.dataset.regions = "";
    style.textContent = `
      .region-preview{margin:0 18px 18px}
      .region-preview:empty{display:none}
      .region-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,208px),1fr));gap:10px;margin-bottom:12px}
      .region-preview .region-grid{grid-template-columns:repeat(2,minmax(0,1fr));margin:0}
      .region-grid figure{margin:0;min-width:0;background:#f7f3ec;border:1px solid #d7d0c5}
      .region-grid a{color:var(--accent,#8b2f28)}
      .region-grid .region-image{display:block}
      .region-grid img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}
      .region-grid .region-map img{object-fit:contain;background:#fffdf9}
      .region-grid figcaption{padding:7px 9px;color:#494641;font:13px/1.35 "IBM Plex Sans",Arial,sans-serif}
      .region-credit{display:block;margin-top:3px;color:#69645d;font-size:11px}
      .region-article{margin-top:20px;border-top:1px solid #d7d0c5}
      .region-article summary{padding:12px 0;color:var(--accent,#8b2f28);cursor:pointer;font:600 15px "IBM Plex Sans",Arial,sans-serif}
      .region-article a{color:var(--accent,#8b2f28)}
      .region-article-text{overflow-wrap:anywhere;line-height:1.55}
      .region-article-text h2,.region-article-text h3,.region-article-text h4{margin:1em 0 .4em;font-size:1.2em;line-height:1.3}
      .region-article-text table{display:block;max-width:100%;overflow:auto;border-collapse:collapse;font-size:.9em}
      .region-article-text th,.region-article-text td{padding:.3em .5em;border:1px solid #d7d0c5}
      .region-article-source,.region-load-status{font:13px/1.4 "IBM Plex Sans",Arial,sans-serif}
    `;
    (root.head || root).append(style);
  }

  function regionGallery(entries, showCredits) {
    const gallery = document.createElement("div");
    gallery.className = "region-grid";
    for (const [item, map] of entries) {
      const figure = document.createElement("figure");
      if (map) figure.className = "region-map";
      const openImage = link("", item.url);
      openImage.className = "region-image";
      const image = document.createElement("img");
      image.alt = item.caption;
      image.loading = "lazy";
      image.decoding = "async";
      image.width = item.width;
      image.height = item.height;
      image.addEventListener("error", () => {
        figure.remove();
        if (!gallery.children.length) gallery.remove();
      }, {once: true});
      image.src = item.src;
      openImage.append(image);
      const caption = document.createElement("figcaption");
      caption.textContent = item.caption;
      if (showCredits) {
        const credit = document.createElement("span");
        credit.className = "region-credit";
        credit.append(link(item.credit, item.url), " · ", link(item.license, item.licenseUrl || item.url));
        caption.append(credit);
      }
      figure.append(openImage, caption);
      gallery.append(figure);
    }
    return gallery;
  }

  const articleCache = new Map();
  const articleTags = new Set("H2 H3 H4 H5 H6 P A B STRONG I EM SMALL SUP SUB MARK S ABBR CITE CODE BLOCKQUOTE UL OL LI DL DT DD TABLE CAPTION THEAD TBODY TFOOT TR TH TD BR HR".split(" "));
  function copyArticleText(source, target, base) {
    for (const child of source.childNodes) {
      if (child.nodeType === 3) {
        target.append(child.textContent);
        continue;
      }
      if (child.nodeType !== 1 || child.hidden || child.style?.display === "none" ||
          child.style?.visibility === "hidden") continue;
      if (!articleTags.has(child.tagName)) {
        copyArticleText(child, target, base);
        continue;
      }
      const copy = document.createElement(child.tagName);
      if (child.tagName === "A" && child.hasAttribute("href") &&
          URL.canParse(child.getAttribute("href"), base)) {
        const url = new URL(child.getAttribute("href"), base);
        if (url.protocol === "https:" || url.protocol === "http:") {
          copy.href = url.href;
          copy.target = "_blank";
          copy.rel = "noopener noreferrer";
        }
      }
      for (const attribute of ["colspan", "rowspan", "scope", "lang"]) {
        if (child.hasAttribute(attribute)) copy.setAttribute(attribute, child.getAttribute(attribute));
      }
      copyArticleText(child, copy, base);
      target.append(copy);
    }
  }

  function requestWikipedia(card) {
    const params = new URLSearchParams({action: "parse", page: card.title, prop: "text|revid",
      format: "json", formatversion: "2", redirects: "1", origin: "*", disableeditsection: "1", disabletoc: "1"});
    const url = wikipedia + "/w/api.php?" + params;
    if (isReddit && typeof GM_xmlhttpRequest === "function") {
      return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({method: "GET", url, timeout: 15000, responseType: "json",
          onload(response) {
            if (response.status === 200) resolve(response.response);
            else reject(Error("Wikipedia HTTP " + response.status));
          },
          onerror: reject, onabort: reject, ontimeout: reject});
      });
    }
    return fetch(url, {signal: AbortSignal.timeout(15000)}).then(response => {
      if (!response.ok) throw Error("Wikipedia HTTP " + response.status);
      return response.json();
    });
  }

  function loadWikipedia(card) {
    if (articleCache.has(card)) return articleCache.get(card);
    const pending = requestWikipedia(card)
      .then(({parse}) => {
        if (!parse?.text) throw Error("Wikipedia-Artikel fehlt");
        const template = document.createElement("template");
        template.innerHTML = parse.text;
        const root = template.content.querySelector(".mw-parser-output") || template.content;
        root.querySelectorAll("script,style,svg,iframe,figure,[role=navigation],.gallery,.thumb,.infobox,.navbox,.metadata,.hatnote,.coordinates,.mw-editsection,.sistersitebox,.shortdescription")
          .forEach(node => node.remove());
        const body = document.createElement("div");
        body.className = "region-article-text";
        copyArticleText(root, body, card.sources[0].url);
        if (!body.querySelector("p")) throw Error("Wikipedia-Artikel ist leer");
        const revision = wikipedia + "/w/index.php?oldid=" + parse.revid;
        const attribution = document.createElement("p");
        attribution.className = "region-article-source";
        attribution.append("Text: ", link("Wikipedia und Mitwirkende", parse.revid ? revision : card.sources[0].url),
          " · ", link("CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"));
        body.append(attribution);
        return body;
      });
    articleCache.set(card, pending);
    pending.catch(() => articleCache.delete(card));
    return pending;
  }

  function regionArticle(card) {
    const panel = document.createElement("details");
    panel.className = "region-article";
    const summary = document.createElement("summary");
    summary.textContent = "Wikipedia-Artikel";
    const status = document.createElement("p");
    status.className = "region-load-status";
    status.setAttribute("role", "status");
    const source = link("Auf Wikipedia lesen", card.sources[0].url);
    panel.append(summary, status, source);
    let loading = false;
    async function load() {
      if (loading || !status.isConnected) return;
      loading = true;
      status.textContent = "Wird geladen …";
      try {
        const article = await loadWikipedia(card);
        if (status.isConnected) status.replaceWith(article.cloneNode(true));
      } catch {
        const retry = document.createElement("button");
        retry.type = "button";
        retry.textContent = "Erneut laden";
        retry.addEventListener("click", load);
        status.replaceChildren("Wikipedia ist derzeit nicht erreichbar. ", retry);
      } finally {
        loading = false;
      }
    }
    panel.addEventListener("toggle", () => { if (panel.open) void load(); });
    panel.open = !isReddit;
    return panel;
  }

  function regionContent(section, card, large) {
    if (!large) {
      section.className = "region-preview";
      section.append(regionGallery([[card.media[0], true], [card.media[2], false]], false));
      return;
    }
    section.append(regionGallery(card.media.slice(0, 2).map(item => [item, true]), true),
      regionGallery(card.media.slice(2).map(item => [item, false]), true), regionArticle(card));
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
    if (card.kind === regionKind) {
      regionContent(section, card, large);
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
    arithmeticCard, arithmeticExercise, installArithmeticStyles, installRegionStyles};
  window.KARTEN = cards;
})();
