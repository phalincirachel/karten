// These public script names are also the @require URLs in Kartei direkt im Reddit-Feed.
(() => {
  "use strict";
  const isReddit = /^(www\.)?reddit\.com$/.test(location.hostname);
  const quizCategory = "Akkord-Mystery";
  const videoCategory = "Volksmusikstile der Welt";
  const quizSource = "https://phalincirachel.github.io/karten/akkord-mystery-demo.html";
  const intervalSource = "https://phalincirachel.github.io/intervalltrainer/";
  const arithmeticCard = {
    category: "Kopfrechnen", kind: "mental-arithmetic", title: "Kopfrechnen",
    detail: [], media: [], searchTerm: "Kopfrechnen Zehnersprung Addition Subtraktion üben", sources: []
  };
  const capitalsCard = {
    category: "Hauptstädte-Quiz", kind: "capitals-quiz", title: "Hauptstädte-Quiz",
    detail: [], media: [], searchTerm: "Hauptstädte der Welt Länder Quiz Geografie", sources: []
  };
  const intervalCard = {
    category: "Intervalltrainer", kind: "interval-trainer", title: "Intervalltrainer",
    detail: [], media: [], searchTerm: "Intervalltrainer Gehörbildung Intervalle üben",
    sources: [{label: "Intervalltrainer (Vollversion mit Mikrofon)", url: intervalSource}]
  };

  // Dauerhaft ausgeblendete Karten (erst nach Löschen der Browserdaten wieder sichtbar).
  const DISMISSED_KEY = "karten.dismissed.v1";
  const dismissedSet = new Set();
  function loadDismissed() {
    let raw = null;
    try {
      if (isReddit && typeof GM_getValue === "function") {
        const stored = GM_getValue(DISMISSED_KEY, null);
        if (Array.isArray(stored)) { stored.forEach(k => dismissedSet.add(String(k))); return; }
        if (typeof stored === "string") raw = stored;
      }
    } catch {}
    if (raw == null) {
      try {
        if (typeof localStorage !== "undefined") raw = localStorage.getItem(DISMISSED_KEY);
      } catch {}
    }
    if (typeof raw === "string" && raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) parsed.forEach(k => dismissedSet.add(String(k)));
      } catch {}
    }
  }
  function saveDismissed() {
    const list = [...dismissedSet];
    let saved = false;
    try {
      if (isReddit && typeof GM_setValue === "function") {
        GM_setValue(DISMISSED_KEY, list);
        saved = true;
      }
    } catch {}
    if (!saved) {
      try {
        if (typeof localStorage !== "undefined") localStorage.setItem(DISMISSED_KEY, JSON.stringify(list));
      } catch {}
    }
  }
  loadDismissed();
  function isDismissed(card) {
    return Boolean(card?.dismissKey && dismissedSet.has(card.dismissKey));
  }
  function dismissCard(card) {
    if (!card?.dismissKey) return false;
    dismissedSet.add(card.dismissKey);
    saveDismissed();
    return true;
  }

  const regionKind = "region";
  const regionCategory = "Regionen";
  const proverbKind = "cyrillic-proverb";
  const proverbCategory = "Deutsche Sprichwörter in kyrillischen Buchstaben";
  const wikipedia = "https://de.wikipedia.org";
  const imageBase = isReddit ? "https://phalincirachel.github.io/karten/assets/regionen/" : "assets/regionen/";
  const regionData = [
    // 3 Karten und 3 Landschaftsfotos pro Region, jeweils mit Wikimedia-Dateititel und Lizenz.
    // Viertes Element: Erscheinungsgewicht (0.25 für ältere Regionen, 1 für neuere Regionen).
    ["Pannonische Tiefebene", "Pannonische Tiefebene Karpatenbecken Alföld Hortobágy Deliblato", [
      ["pannonien-1.webp","Relief und heutige Staatsgrenzen im Pannonischen Becken","Pannonian Basin geographic map.svg","Ikonact, © OpenStreetMap-Mitwirkende","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,1045],
      ["pannonien-2.webp","Karpatenbecken und pannonisches Becken im Vergleich","Carpathian-Pannonian Basins - Term Comparison.jpg","OrionNimrod","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en",1280,956],
      ["pannonien-map3.webp","Lage des Karpatenbeckens und der Pannonischen Tiefebene in Europa","Carpathian Basin - Geographic Map - Location in Europe.jpg","OrionNimrod","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en",1280,865],
      ["pannonien-3.webp","Die Puszta im Hortobágy, Ungarn","Hortobágyi pusztaság.jpg","Lily15","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,960],
      ["pannonien-4.webp","Die Sandlandschaft von Deliblato, Serbien","Deliblato Sands View.jpg","Jelena Kostic","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,853],
      ["pannonien-5.webp","Pannonischer Trockenrasen bei Stammersdorf, Österreich","Alte Schanzen sl27.jpg","Stefan.lefnaer","CC BY-SA 3.0 at","https://creativecommons.org/licenses/by-sa/3.0/at/deed.en",1280,960]
    ], 0.25],
    ["Altiplano", "Altiplano Anden Hochland Titicaca Laguna Colorada Miñiques", [
      ["altiplano-1.webp","Das Altiplano und die südlich anschließende Puna","Nasa Anden Altiplano-(engweit).jpg","Fährtenleser","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",952,1206],
      ["altiplano-2.webp","Abflusslose Becken zwischen Titicacasee und Salar de Uyuni","Bassins endoréiques de l'Altiplano.jpg","Sayri, traduction GrandEscogriffe","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en",1280,1595],
      ["altiplano-map3.webp","Reliefkarte der zentralandinen Puna-Hochlandzone","Central Andean Puna Ecoregion - Relief Map Flat.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["altiplano-3.webp","Das Hochland im Süden Perus","Altiplano Peru.JPG","Maurice Chédel","Gemeinfrei","",1280,960],
      ["altiplano-4.webp","Die Umgebung der Laguna Colorada, Bolivien","Alrededores de la Laguna Colorada - Bolivia.jpg","profe_miguel","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",1200,800],
      ["altiplano-5.webp","Der Vulkan Miñiques im chilenischen Altiplano","Volcán Miñiques, Chile, 2016-02-08, DD 49.jpg","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,853]
    ], 0.25],
    ["Guayana-Schild", "Guayana-Schild Tepuis Gran Sabana Rupununi Chiribiquete", [
      ["guayana-1.webp","Ausdehnung des Guayana-Schilds im Norden Südamerikas","Map of the Guiana Shield Neutral Borders.png","SurinameCentral, nach Tom Hollowell","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",900,648],
      ["guayana-2.webp","Geologische Einheiten des Guayana-Schilds","Geologische Karte des Guayana-Schildes.png","S. B. Kroonenberg u. a.","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",923,823],
      ["guayana-map3.webp","Flusssysteme, Bergländer und Nachbarräume des Guayana-Schilds","Guiana shield map-fr.svg","Sémhur ( talk )","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,1035],
      ["guayana-3.webp","Der Tafelberg Kukenán bei Sonnenuntergang, Venezuela","Kukenan Tepuy at Sunset.jpg","Paolo Costa Baldi","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,850],
      ["guayana-4.webp","Die Rupununi-Savanne, Guyana","Rupununi Savannah.jpg","Treez44est","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",1024,683],
      ["guayana-5.webp","Tafelberge und Wald im Nationalpark Chiribiquete, Kolumbien","Chiribiquete view.jpg","Carlos Castaño Uribe","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",550,369]
    ], 0.25],
    ["Kalahari", "Kalahari Wüste Becken Kgalagadi Dünen Trockensavanne", [
      ["kalahari-1.webp","Kalahari-Wüste und größeres Kalahari-Becken","Kalahari Desert and Kalahari Basin map.svg","Jc86035","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,598],
      ["kalahari-2.webp","Die trockene Savannen-Ökoregion im Südwesten der Kalahari","Ecoregion AT1309.svg","Terpsichores","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1017],
      ["kalahari-map3.webp","Reliefkarte der Kalahari-Akaziensavanne im zentralen Kalahari-Becken","Kalahari Acacia Woodlands Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["kalahari-3.webp","Rote Düne in der namibischen Kalahari","Sand dune in the Kalahari Desert (Namibia).jpg","Olga Ernst & Hp.Baumeler","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,872],
      ["kalahari-4.webp","Kubu Island in den Makgadikgadi-Salzpfannen, Botswana","KubuIsland 02.jpg","Stefan Huchler","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1072,712],
      ["kalahari-5.webp","Dünen in der südafrikanischen Kalahari","Kalahari Desert, South Africa (3179598367).jpg","Joachim Huber","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",1280,960]
    ], 0.25],
    ["Tian Shan", "Tian Shan Zentralasien Gebirge Aksu Bayan Bulak", [
      ["tian-shan-1.webp","Lage des Tian Shan zwischen Zentralasien und Westchina","Tian Shan locator map.png","BenJenkins","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,718],
      ["tian-shan-2.webp","Die einzelnen Gebirgsketten des Tian Shan","Ridges of Tien Shan.svg","Tadeáš Gregor","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,399],
      ["tian-shan-map3.webp","Topografie des zentralen und westlichen Tian Shan in Kirgisistan","Kyrgyzstan Topography.png","Sadalmelik","Gemeinfrei","",1280,762],
      ["tian-shan-3.webp","Blick auf die Gipfel im zentralen Tian Shan","Central Tian Shan mountains.jpg","Chen Zhao","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1280,946],
      ["tian-shan-4.webp","Aksu-Schabagly im westlichen Tian Shan, Kasachstan","Aksu Zhabagly region.jpg","Jack Bartovsky","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,960],
      ["tian-shan-5.webp","Altarme des Kaidu im Bayan-Bulak-Grasland, Xinjiang","Bayan-Bulak-Kaidu.jpg","MichaelE","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,720]
    ], 0.25],
    ["Patagonien", "Patagonien Anden Steppe Gletscher Feuerland", [
      ["patagonien-1.webp","Lage Patagoniens im Süden Südamerikas","Pat map.PNG","Wikimedia Commons","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/",519,707],
      ["patagonien-2.webp","Politische Gliederung des nördlichen Patagoniens","Map-Northern Patagonia-Argentina-political.png","Wikimedia Commons","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/",1280,901],
      ["patagonien-map3.webp","Topografische Karte Nordpatagoniens mit Anden, Flüssen und Mesetas","Map-Northern Patagonia-Argentina-topologycal.png","Wikimedia Commons","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/",1280,905],
      ["patagonien-3.webp","Bahía Ainsworth und Marinelli-Gletscher in Feuerland","Ainsworth bay and Marinelli Glacier.jpg","aztlek","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",1280,857],
      ["patagonien-4.webp","Steppe und Flusslauf am Arroyo Chenqueniyén, Argentinien","Arroyo Chenqueniyén - panoramio.jpg","Diego Rodriguez","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,960],
      ["patagonien-5.webp","Atlantikküste vor der Halbinsel Valdés, Argentinien","Ballenas en Península Valdès.jpg","jbgeronimi","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1024,768]
    ], 1],
    ["Pantanal", "Pantanal Feuchtgebiet Brasilien Bolivien Paraguay", [
      ["pantanal-1.webp","Ausdehnung der Ökoregion Pantanal in Südamerika","Pantanal Ecoregion - Relief Map Flat.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["pantanal-2.webp","Reliefkarte des Pantanal-Beckens und der angrenzenden Hochebenen","Pantanal Ecoregion - Relief Map Angle.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,814],
      ["pantanal-map3.webp","Lage des Pantanal im zentralen Südamerika","Ecoregion NT0907.svg","Terpsichores","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1017],
      ["pantanal-3.webp","Satellitenaufnahme des Pantanal während der Trockenzeit (MODIS)","Fires in Brazil's Pantanal (MODIS).jpg","NASA GSFC","Gemeinfrei","",1280,999],
      ["pantanal-4.webp","Sumpfhirsch im Überschwemmungsgebiet des Pantanal, Brasilien","Blastoceros dichotomus by anagoria.jpg","Anagoria","CC BY 3.0","https://creativecommons.org/licenses/by/3.0",1280,876],
      ["pantanal-5.webp","Randstufe der Chapada dos Guimarães nördlich des Pantanal","Chapada Guimaraes Véu da Noiva.jpg","Robert L. Dona","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,435]
    ], 1],
    ["Colorado-Plateau", "Colorado-Plateau Canyons Mesas Utah Arizona", [
      ["colorado-plateau-1.webp","Reliefkarte des Colorado-Plateaus im Südwesten der USA","Colorado Plateau Shrublands Ecoregion - Relief Map Angle.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["colorado-plateau-2.webp","Ausdehnung der Strauchsteppen-Ökoregion auf dem Colorado-Plateau","Colorado Plateau Shrublands Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["colorado-plateau-map3.webp","Lage des Colorado-Plateaus zwischen Utah, Colorado, Arizona und New Mexico","Colorado Plateau Shrublands map.svg","Cephas","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1490],
      ["colorado-plateau-3.webp","Tafelberge im Monument Valley zwischen Utah und Arizona","00 5891 Monument Valley. - Navajo Indian Reservation.jpg","W. Bulach","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,853],
      ["colorado-plateau-4.webp","Canyon- und Tafellandschaft in Utah","AntelopeIslandEchoGhosttowns 221.jpg","LIC Habeeb","CC BY 3.0","https://creativecommons.org/licenses/by/3.0",1280,960],
      ["colorado-plateau-5.webp","Sandsteinformation Balanced Rock im Arches-Nationalpark, Utah","Arches4-2.jpg","Unbekannt","Gemeinfrei","",1280,1013]
    ], 1],
    ["Great Plains", "Great Plains Prärie Nordamerika Steppe", [
      ["great-plains-1.webp","Abgrenzungen der Great Plains nach physischer Geografie und Ökologie","Great Plains map (3-sciences).jpg","Fährtenleser","CC0","https://creativecommons.org/publicdomain/zero/1.0/",1280,1317],
      ["great-plains-2.webp","Lage der Great Plains in den Vereinigten Staaten und Kanada","Map-USA-Great Plains01.svg","Nick Roux","Gemeinfrei","",1280,1811],
      ["great-plains-map3.webp","Ausdehnung der Great Plains in den Vereinigten Staaten und Nachbarräumen","Map of Great Plains.svg","Swid","Gemeinfrei","",1280,792],
      ["great-plains-3.webp","Hochgrasprärie in den Flint Hills, Kansas","A PRAIRIE CEMETERY IN WABAUNSEE COUNTY KANSAS, NEAR MANHATTAN, IN THE HEART OF THE FLINT HILLS REGION. CEMETERIES ARE... - NARA - 557184.jpg","Patricia DuBose Duncan","Gemeinfrei","",1280,871],
      ["great-plains-4.webp","Erosionslandschaft im Badlands-Nationalpark, South Dakota","Badlands National Park - panoramio (1).jpg","hakkun","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,960],
      ["great-plains-5.webp","Schwarzschwanz-Präriehund in der Kurzgrasprärie","Black-tailed Prairie Dog 386040223.jpg","Anders Hastings","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,960]
    ], 1],
    ["Äthiopisches Hochland", "Äthiopisches Hochland Simien Abessinien", [
      ["aethiopisches-hochland-1.webp","Reliefkarte Äthiopiens mit dem zentralen Hochland und dem Grabenbruch","Ethiopia rel location map.svg","NordNordWest","CC BY-SA 3.0 de","https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",1280,1038],
      ["aethiopisches-hochland-2.webp","Höhenlage des Äthiopischen Hochlands am Horn von Afrika","Horn of Africa Xeric Bushlands Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["aethiopisches-hochland-map3.webp","Reliefkarte der montanen Hochlandzone Äthiopiens","Ethiopian Montane Grasslands and Woodlands Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["aethiopisches-hochland-3.webp","Blick vom Bwahit-Pass auf den Kidis Yared im Simien-Gebirge","Bwahit, view onto Kidis Yared 4453m.JPG","Florian Fell","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,960],
      ["aethiopisches-hochland-4.webp","Vulkanische Dendi-Caldera im Äthiopischen Hochland (ISS-Aufnahme)","Dendi Caldera.jpg","NASA","Gemeinfrei","",639,423],
      ["aethiopisches-hochland-5.webp","Hochfläche und Steilstufen im Äthiopischen Hochland","Ethiopian Highlands 01.jpg","Wikimedia Commons","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1280,960]
    ], 1],
    ["Atlas (Gebirge)", "Atlas Gebirge Maghreb Hoher Atlas Toubkal", [
      ["atlas-1.webp","Lage des Atlasgebirges in Nordwestafrika mit dem Toubkal","Atlas locator map.png","BenJenkins","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,718],
      ["atlas-2.webp","Topografische Gliederung der Teilketten des Atlasgebirges","Atlasgebirge topografisch politsch mittel mit Hochland.jpg","Wikimedia Commons","Gemeinfrei","",636,275],
      ["atlas-map3.webp","Verlauf der Atlas-Ketten durch Marokko, Algerien und Tunesien","Atlas Mountains.svg","Ruya36","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en",1280,1067],
      ["atlas-3.webp","Gipfel des Djurdjura im Tellatlas, Algerien","Akouker Djurdjura April 2017.jpg","Farid Ait Chaalal","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,853],
      ["atlas-4.webp","Kulturlandschaft im Anti-Atlas auf rund 800 Metern Höhe, Marokko","Antiantlas.jpg","Fam. Neumeister, Graz","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/",1058,595],
      ["atlas-5.webp","Dorf Anraz und Olivenhaine im westlichen Hohen Atlas, Marokko","Anraz Ouirgane Atlas Mountains Oct25 A7CR 08751-5 HDR1.jpg","Timothy A. Gonsalves","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,853]
    ], 1],
    ["Kaukasus", "Kaukasus Hochgebirge Elbrus Kasbek", [
      ["kaukasus-1.webp","Topografie und historische Räume des Kaukasus zwischen Schwarzem und Kaspischem Meer","Caucasus 1000 map de.png","Don-kun","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,995],
      ["kaukasus-2.webp","Klimazonen des Kaukasus und Vorderasiens nach Köppen-Geiger","West Asia Köppen Map.png","Peel, Finlayson & McMahon","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",990,1182],
      ["kaukasus-map3.webp","Topografische Karte des Großen und Kleinen Kaukasus mit Gipfeln und Flüssen","Caucasus topographic map-en.svg","Bourrichon - fr:Bourrichon with English translations, add …","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,996],
      ["kaukasus-3.webp","Blick auf das Kasbek-Massiv im Großen Kaukasus, Georgien","\"Kazbegi\", Panoramic view of Mount Kazbek (Mqinvartsveri) range, Caucasus, Georgia.jpg","Vyacheslav Argenberg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,851],
      ["kaukasus-4.webp","Satellitenbild der Kaukasus-Hauptkette zwischen beiden Meeren","Kaukasus.jpg","NASA / MODIS","Gemeinfrei","",1280,989],
      ["kaukasus-5.webp","Gebirgstäler im georgischen Kaukasus","View on Caucasus.jpg","Paata","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",800,600]
    ], 1],
    ["Hochland von Tibet", "Hochland von Tibet Qinghai-Tibet-Plateau Changtang", [
      ["tibet-1.webp","Topografische Karte des Hochlands von Tibet mit Himalaya und Kunlun","Tibet Karte Topograpisch.png","Lencer","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,864],
      ["tibet-2.webp","Ausdehnung der alpinen Steppe im zentralen Hochland von Tibet","Central Tibetan Plateau Alpine Steppe Ecoregion - Relief Map Angle.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,749],
      ["tibet-map3.webp","Übersichtskarte des Hochlands von Tibet mit angrenzenden Gebirgsketten","Tibetan plateau 2021.png","Toto11zi","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,659],
      ["tibet-3.webp","Hochlandlandschaft im Kreis Aba am Ostrand Tibets","Aba County Aba Prefecture Sichuan China.jpg","Jialiang Gao","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/",900,577],
      ["tibet-4.webp","Blick über das Hochtal von Gyangzê in Tibet","Gyantse.jpg","Antoine Taveneaux","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,857],
      ["tibet-5.webp","Satellitenmosaik des Himalaya-Bogens und des tibetischen Hochlands","Himalaya composite.jpg","NASA","Gemeinfrei","",1280,645]
    ], 1],
    ["Dekkan", "Dekkan Hochland Indien Basalt Westghats", [
      ["dekkan-1.webp","Reliefkarte des zentralen Dekkan-Hochlands auf dem Indischen Subkontinent","Central Deccan Plateau Dry Deciduous Forests Ecoregion - Relief Map Angle.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,743],
      ["dekkan-2.webp","Detailkarte des Dekkan zwischen Westghats und Ostghats","Central Deccan Plateau Dry Deciduous Forests Ecoregion - Relief Map Zoom.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["dekkan-map3.webp","Jahresniederschläge auf dem Indischen Subkontinent mit dem Regenschatten des Dekkan","India annual rainfall map en.svg","w:user:Planemad","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1448],
      ["dekkan-3.webp","Amba Ghat am Westrand des Dekkan in den nördlichen Westghats","Amba Ghat Northern Western Ghats IMG001.jpg","Phadke09","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,853],
      ["dekkan-4.webp","Basaltstufen des Dekkan-Trapps bei Matheran, Maharashtra","Deccan Traps Matheran.jpg","Baajhan","CC BY 3.0","https://creativecommons.org/licenses/by/3.0",631,468],
      ["dekkan-5.webp","Tempelarchitektur aus Basalt im Distrikt Aurangabad auf dem Dekkan","Grishneshwar temple in Aurangabad district.jpg","Rashmi.parab","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,960]
    ], 1],
    ["Mekongdelta", "Mekongdelta Vietnam Flussdelta Südostasien", [
      ["mekongdelta-1.webp","Verwaltungsgliederung und Flussarme des Mekongdeltas in Südvietnam","Delta Mekong mappa.png","Gobbler","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",648,569],
      ["mekongdelta-2.webp","Unterer Mekong und angrenzende Staaten Südostasiens","Lower Mekong Initiative map.svg","MarginalCost","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,657],
      ["mekongdelta-map3.webp","Lage des Mekongdeltas im Süden Vietnams","Mekong Delta in Vietnam.svg","TUBS","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,2506],
      ["mekongdelta-3.webp","Küste bei Phú Quốc im Südwesten der Mekongdelta-Region","Bai-sao-phu-quoc-tuonglamphotos.jpg","Trantuonglam","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,720],
      ["mekongdelta-4.webp","Schwimmender Markt auf einem Flussarm bei Cần Thơ, Vietnam","CanThoFloatingMarket.jpg","Doron","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/",1280,884],
      ["mekongdelta-5.webp","Flusslandschaft bei Cần Thơ im Zentrum des Mekongdeltas","Can Tho-2 (41782252225).jpg","rhjpage","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1280,600]
    ], 1],
    ["Kamtschatka", "Kamtschatka Halbinsel Vulkane Russland", [
      ["kamtschatka-1.webp","Reliefkarte der Halbinsel Kamtschatka im Fernen Osten Russlands","Kamchatka-Kurile Meadows and Sparse Forests Ecoregion - Relief Map Angle.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,894],
      ["kamtschatka-2.webp","Topografische Karte Südkamtschatkas mit dem Kurilensee","Kurile Lake shown on Southern Kamchatka peninsula map.jpg","USGS / Wikimedia Commons","Gemeinfrei","",1280,1170],
      ["kamtschatka-map3.webp","Höhenrelief der Halbinsel Kamtschatka mit den Vulkanreihen (SRTM)","Kamchatka peninsula topo.jpg","NASA/JPL/NIMA","Gemeinfrei","",1280,2228],
      ["kamtschatka-3.webp","Kamtschatkabär an einem Flusslauf der Halbinsel","A bulky grace (53172599742).jpg","Kandukuru Nagarjun","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1280,720],
      ["kamtschatka-4.webp","Kratersee des Vulkans Akademija Nauk in Kamtschatka","Akademia nauk.jpg","Wikimedia Commons","Gemeinfrei","",640,415],
      ["kamtschatka-5.webp","Blick vom Krater des Awatschinski auf den Vulkan Korjakski","Kamchatka Volcano Avachinsky and Koryaksky (15387030153).jpg","kuhnmi","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1280,720]
    ], 1],
    ["Zentralmassiv", "Zentralmassiv Frankreich Auvergne Puys Cevennen", [
      ["zentralmassiv-1.webp","Topografische Reliefkarte des französischen Zentralmassivs","Massif Central location map.svg","Sémhur","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,1883],
      ["zentralmassiv-2.webp","Gebirgsgruppen und Naturräume des Zentralmassivs","Massif Central mountain range map.svg","Sémhur","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,1883],
      ["zentralmassiv-map3.webp","Geologische Karte des französischen Zentralmassivs","Carte géologique du Massif central.jpg","Salsero35","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1123,794],
      ["zentralmassiv-3.webp","Panorama über die Cevennen vom Col des Faisses","273 Corniche des Cévennes Panorama Col des Faisses.JPG","Henri Moreau","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,960],
      ["zentralmassiv-4.webp","Kalkschlucht der Gorges du Tarn bei Castelbouc, Lozère","Castelbouc Gorges du Tarn.jpg","Myrabella","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,960],
      ["zentralmassiv-5.webp","Vulkankette der Chaîne des Puys in der Auvergne","Chaine des Puys France 2013.jpg","Alpha du centaure","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1280,731]
    ], 1],
    ["Dinarisches Gebirge", "Dinarisches Gebirge Dinariden Karst Balkan", [
      ["dinarisches-gebirge-1.webp","Gebirgsketten und Relief des Dinarischen Gebirges entlang der Adria","Dinaric Alps map-es.svg","Sémhur u. a.","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1036],
      ["dinarisches-gebirge-2.webp","Lage der Dinariden in Südosteuropa mit der Maja Jezercë","Dinaric Alps locator map.png","BenJenkins","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,909],
      ["dinarisches-gebirge-map3.webp","Topografische Karte des Dinarischen Gebirges mit Teilgebirgen und Staatsgrenzen","Dinarisches Gebirge Topo.png","FelixReimann","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/",1280,993],
      ["dinarisches-gebirge-3.webp","Satellitenaufnahme der kleinen Gletscher im Prokletije-Massiv","28 Oct 2013 654 HSV Prokletije glaciers.jpg","NASA / Landsat 8","Gemeinfrei","",1280,1058],
      ["dinarisches-gebirge-4.webp","Gletschersee Crno jezero im Durmitor-Massiv, Montenegro","Crno jezero 2020.jpg","Mathieu Mars","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,960],
      ["dinarisches-gebirge-5.webp","Karstgipfel des Biokovo-Gebirges oberhalb der dalmatinischen Küste","Biokovo, ispod vrha.jpg","Karlo Fabijanić","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,960]
    ], 1],
    ["Neuseeländische Alpen", "Neuseeländische Alpen Südinsel Aoraki Gletscher", [
      ["neuseelaendische-alpen-1.webp","Lage der Neuseeländischen Alpen auf der Südinsel mit dem Aoraki","Southern Alps locator map.png","BenJenkins","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,718],
      ["neuseelaendische-alpen-2.webp","Reliefkarte der Gebirgs- und Graslandzonen der Südinsel Neuseelands","New Zealand South Island Montane Grasslands Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["neuseelaendische-alpen-map3.webp","Topografische Karte der Südinsel Neuseelands mit den Neuseeländischen Alpen","Topographic Map New Zealand South Island-fr.png","Pline","FAL","http://artlibre.org/licence/lal/en",727,892],
      ["neuseelaendische-alpen-3.webp","Gletscherzunge des Franz-Josef-Gletschers an der Westflanke","Franz Josef glacier.JPG","dramatic","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/",558,525],
      ["neuseelaendische-alpen-4.webp","Hooker-Gletscher und zugefrorener Hooker Lake im Winter","Hooker Glacier behind frozen Hooker Lake in winter.jpg","Pseudopanax","Gemeinfrei","",1280,683],
      ["neuseelaendische-alpen-5.webp","Aoraki / Mount Cook vom Hooker Valley aus gesehen","Mount Cook 2.jpg","kewl","CC0","https://creativecommons.org/publicdomain/zero/1.0/",1280,848]
    ], 1],
    ["Gobi", "Gobi Wüste Mongolei China Dünen", [
      ["gobi-1.webp","Lage, Abgrenzung und Teilräume der Wüste Gobi","China edcp relief location map Gobi de.jpg","WeHaKa","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,1019],
      ["gobi-2.webp","Gobi und benachbarte Taklamakan in Zentral- und Ostasien","GobiTaklamakanMap.jpg","TheDrive","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,1019],
      ["gobi-map3.webp","Reliefkarte der östlichen Gobi-Wüstensteppe","Eastern Gobi Desert Steppe Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["gobi-3.webp","Rote Sandsteinfelsen von Bajandsag in der mongolischen Gobi","Bayanzag.jpg","Wikimedia Commons","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",1280,960],
      ["gobi-4.webp","Kies- und Steppenlandschaft der Gobi entlang der Transmongolischen Eisenbahn","Die Gobi aus dem Zug.jpg","Aineias","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/",1280,960],
      ["gobi-5.webp","Weite Ebene der Gobi mit Jurten am Horizont","Gobi-ebene.jpg","Aineias","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/",1280,960]
    ], 1],
    ["Wattenmeer (Nordsee)", "Wattenmeer Nordsee Gezeiten Priele Halligen Inseln", [
      ["wattenmeer-1.webp","Lage des Wattenmeers entlang der südöstlichen Nordseeküste","North Sea location map.svg","NordNordWest","CC BY-SA 3.0 de","https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",1280,1503],
      ["wattenmeer-2.webp","Lebensräume und Ausdehnung des Wattenmeers von den Niederlanden bis Dänemark","Habitate im Wattenmeer.png","EU / SEOS Uploader: Kopiersperre ( talk )","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",1015,882],
      ["wattenmeer-3.webp","Schleswig-Holsteinisches Wattenmeer mit Inseln und Halligen","Karte Nationalpark Schleswig-Holsteinisches Wattenmeer.png","Lencer","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",750,1000],
      ["wattenmeer-4.webp","Luftaufnahme des Nordfriesischen Wattenmeers mit Prielen bei Ebbe","13-09-29-nordfriesisches-wattenmeer-RalfR-19.jpg","Ralf Roletschek","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,823],
      ["wattenmeer-5.webp","Trockengefallene Boote an einem Priel im Wattenmeer","Booteampriel.jpg","Hinnerk Haardt from Hamburg, Germany","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",768,1024],
      ["wattenmeer-6.webp","Muschelbank im niederländischen Wattenmeer vor Schiermonnikoog","Bank met ondermeer kokkels mosselen en Japanse oesters in de Waddenzee bij Schiermonnikoog.jpg","Sonty567 at nl.wikipedia","Gemeinfrei","",1280,960]
    ], 1],
    ["Skandinavisches Gebirge", "Skandinavisches Gebirge Skanden Norwegen Schweden Fjell Gletscher", [
      ["skanden-1.webp","Reliefkarte des Skandinavischen Gebirges entlang der Grenze zwischen Norwegen und Schweden","Scandinavian Montane Birch Forest and Grasslands Ecoregion - Hypsometric Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,914],
      ["skanden-2.webp","Biogeografische Höhenzonen und Ausdehnung der Skanden","Biogeographical regions Scandinavian mountains.png","Silverkey (Mickaël Delcey)","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1230,1700],
      ["skanden-3.webp","Geologische Übersicht des Baltischen Schildes und der Kaledoniden der Skanden","Overview Baltic shield.png","Jonas Börje Lundin","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,1337],
      ["skanden-4.webp","Berglandschaft bei Abisko im nordschwedischen Teil der Skanden","Abisko alps.JPG","Dentren | T a l k","CC BY 3.0","https://creativecommons.org/licenses/by/3.0",1280,804],
      ["skanden-5.webp","Hochgebirge am Galdhøpiggen in Jotunheimen, Norwegen","Galdhopiggen en route.jpg","Wikimedia Commons","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/",1280,849],
      ["skanden-6.webp","Blick vom Kebnekaise über vergletscherte Gipfel in Lappland, Schweden","Kebnekaise view from Sydtoppen.jpg","Photographer: Mg-k .","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/",1280,840]
    ], 1],
    ["Karpaten", "Karpaten Gebirgsbogen Hohe Tatra Südkarpaten Rumänien Slowakei", [
      ["karpaten-1.webp","Topografische Karte des Karpatenbogens mit Staatsgrenzen und Gebirgsgruppen","Geographic map of Carpathian mountains.svg","Ikonact","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,1092],
      ["karpaten-2.webp","Lage der Karpaten in Mittel- und Osteuropa","Carpathians locator map.png","BenJenkins","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,718],
      ["karpaten-3.webp","Reliefkarte der montanen Waldzone der Karpaten","Carpathian Montane Forests Ecoregion - Relief Map Flat.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,914],
      ["karpaten-4.webp","Felsformationen im Bucegi-Gebirge in den Südkarpaten, Rumänien","Bucegi jepiimici.JPG","Bluecipo","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,960],
      ["karpaten-5.webp","Bergkämme der Baiului-Berge in den rumänischen Karpaten","Baiului Mountains.jpg","w:User:Peles2ro","Gemeinfrei","",1280,960],
      ["karpaten-6.webp","Blick auf den Gerlachovský štít in der Hohen Tatra, Slowakei","Gerlachovsky stit from Velicka dolina.jpg","Kristo","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/",960,720]
    ], 1],
    ["Okavangodelta", "Okavangodelta Botswana Binnendelta Kalahari Feuchtgebiet", [
      ["okavangodelta-1.webp","Einzugsgebiet des Okavango von Angola über Namibia bis nach Botswana","Okavango River Basin map.png","United Nations","Gemeinfrei","",1280,1325],
      ["okavangodelta-2.webp","Verzweigtes Binnendelta des Okavango mit Inseln und Flussarmen","Okavango Delta map.png","United Nations","Gemeinfrei","",1280,1319],
      ["okavangodelta-3.webp","Lage des Okavangodeltas im grenzüberschreitenden Schutzgebiet im südlichen Afrika","Kavango-Zambezi Transfrontier Conservation map de.png","Lencer ( talk )","CC BY 3.0","https://creativecommons.org/licenses/by/3.0",1280,863],
      ["okavangodelta-4.webp","Wasserkanäle und Schilfinseln im Okavangodelta, Botswana","A View of the Delta.jpg","Justin Hall from Culver City, USA","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1280,857],
      ["okavangodelta-5.webp","Luftbild von Wasserarmen und Letschwe-Antilopen im Okavangodelta","Antílopes lechwes (Kobus leche), vista aérea del delta del Okavango, Botsuana, 2018-08-01, DD 27.jpg","Diego Delso","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,809],
      ["okavangodelta-6.webp","Traditionelle Einbäume (Mokoros) am Ufer des Okavangodeltas","Mokoro - Okavango-Delta.jpg","Magalex","Gemeinfrei","",1024,768]
    ], 1],
    ["Drakensberge", "Drakensberge Südafrika Lesotho Große Randstufe Basalt", [
      ["drakensberge-1.webp","Reliefkarte Südafrikas und Lesothos mit der Randstufe der Drakensberge","South Africa relief location map.svg","File:South Africa location map.svg by NordNordWest deriva …","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1097],
      ["drakensberge-2.webp","Reliefkarte der Hochland-Grassteppen der Drakensberge","Drakensberg Grasslands Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["drakensberge-3.webp","Detailkarte der steilen östlichen Randstufe der Drakensberge","Drakensberg Escarpment Savanna and Thicket Ecoregion - Relief Map Zoom.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["drakensberge-4.webp","Basaltwände und grüne Täler in den zentralen Drakensbergen, Südafrika","Drakensbergen 20.jpg","Ad Meskens You are free to use this picture for any purpo …","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,960],
      ["drakensberge-5.webp","Schichtstufen und Hochflächen der Drakensberge","Drakensberg 00.jpg","Iri Soda","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,960],
      ["drakensberge-6.webp","Blick in das Cathedral-Peak-Gebiet der nördlichen Drakensberge","Cathedral Valley.jpg","Cwawebber","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",640,428]
    ], 1],
    ["Atacama-Wüste", "Atacama-Wüste Chile Peru Küstenwüste Salar Anden", [
      ["atacama-1.webp","Reliefkarte der Atacama-Wüste zwischen Pazifikküste und Anden","Atacama Desert Ecoregion - Relief Map Flat.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["atacama-2.webp","Lage der Atacama-Wüste im nördlichen Chile und südlichen Peru","Atacama map.svg","cobaltcigs","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1794],
      ["atacama-3.webp","Detailrelief der zentralen Atacama-Wüste in Nordchile","Atacama Desert Ecoregion - Relief Map Zoom.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["atacama-4.webp","Steinwüste und Andengipfel in der chilenischen Atacama","AtacamaDesertByFrode.jpg","Frodosleveland","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,831],
      ["atacama-5.webp","Erosionsformen im Valle de la Luna bei San Pedro de Atacama","AtacamValley.jpg","Smcmurtrey","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,801],
      ["atacama-6.webp","Trockene Küstenwüste zwischen Antofagasta und Taltal, Chile","Atacama Desert between Antofagasta and Taltal.jpg","Valerio Pillar","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",800,531]
    ], 1],
    ["Appalachen", "Appalachen Nordamerika Blue Ridge Faltengebirge", [
      ["appalachen-1.webp","Lage der Appalachen im Osten Nordamerikas","Appalachians locator map.png","BenJenkins","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,718],
      ["appalachen-2.webp","Physisch-geografische Teilräume der Appalachen","Physiographic Provinces of the Appalachian Highlands Division.png","Deanrah","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,905],
      ["appalachen-3.webp","Ausdehnung der Bergwälder entlang der Blue Ridge und zentralen Appalachen","Appalachian-Blue Ridge forests map.svg","Cephas","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1490],
      ["appalachen-4.webp","Bewaldete Bergketten der Blue Ridge Mountains in den südlichen Appalachen","Blue Ridge Mountain Parkway.jpg","Symbiosus 15:57, 28. Mär. 2007 (CEST)","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/",1280,853],
      ["appalachen-5.webp","Flusstal und Felsklippen am Gauley River, West Virginia","Cliffs above Gauley-27527.jpg","Ken Thomas","Gemeinfrei","",1280,768],
      ["appalachen-6.webp","Höhenzug der Craggy Gardens in North Carolina","Craggy Gardens-27527.jpg","Ken Thomas","Gemeinfrei","",1280,768]
    ], 1],
    ["Murray-Darling-Becken", "Murray-Darling-Becken Australien Flussgebiet Outback", [
      ["murray-darling-1.webp","Ausdehnung des Murray-Darling-Beckens im Südosten Australiens","Murray-Darling Basin Map.png","commons","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",800,678],
      ["murray-darling-2.webp","Hauptflüsse Murray, Darling, Murrumbidgee und Lachlan im Einzugsgebiet","Darling Lachlan Murrumbidgee Murray Rivers.png","Bidgee","CC BY 3.0","https://creativecommons.org/licenses/by/3.0",1280,1074],
      ["murray-darling-3.webp","Reliefkarte des westlichen Beckens und seiner Trockenwald-Ökoregion","Murray-Darling Woodlands and Mallee Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["murray-darling-4.webp","Mäander des Darling River in der Ebene von New South Wales","Aerial view of the Darling River.jpg","Tim J Keegan","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0",1280,1014],
      ["murray-darling-5.webp","Flussufer und Eukalyptusbäume am Darling River bei Menindee","MenindeeDarlingRiver.JPG","Mattinbgn","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,857],
      ["murray-darling-6.webp","Quellgebiet im Südosten des Beckens am Goodradigbee River","BrindabellaValleyAndGoodradigbeeRiver.jpg","Wikimedia Commons","CC BY-SA 2.5","https://creativecommons.org/licenses/by-sa/2.5",1280,960]
    ], 1],
    ["Altai", "Altai Gebirge Zentralasien Belucha Russland Mongolei Kasachstan", [
      ["altai-1.webp","Lage des Altai im Vierländereck von Russland, Kasachstan, China und Mongolei","Altai Mountains locator map.png","BenJenkins","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,718],
      ["altai-2.webp","Reliefkarte der Waldsteppen- und Gebirgszonen des Altai","Altai Montane Forest and Forest Steppe Ecoregion - Relief Map.png","Z3lvs","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,783],
      ["altai-3.webp","Topografische Karte des Altai mit Staatsgrenzen, Flüssen und Städten","Altai Mountains.jpg","Rudyologist","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,952],
      ["altai-4.webp","Der Telezker See im nordöstlichen Altai, Russland","Lake Teletskoe (10423932746).jpg","Pavel Kazachkov from Moscow, Russia","CC BY 2.0","https://creativecommons.org/licenses/by/2.0",1280,853],
      ["altai-5.webp","Die vergletscherte Belucha, mit 4506 Metern höchster Gipfel des Altai","Berg Belucha.jpg","Stefan Kühn","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/",869,567],
      ["altai-6.webp","Der Gletschersee Kutscherla im russischen Altai","Altai Kutscherla-See.jpg","Stefan Kühn","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/",867,570]
    ], 1],
    ["Sundarbans", "Sundarbans Mangroven Ganges-Brahmaputra-Delta Bangladesch Indien", [
      ["sundarbans-1.webp","Lage der Sundarbans im Ganges-Brahmaputra-Delta zwischen Indien und Bangladesch","Sundarbans-de.svg","┴α∩║═║!Đ1Ə derivative work: Furfur","Gemeinfrei","",1280,715],
      ["sundarbans-2.webp","Ausdehnung der Mangroven-Ökoregion Sundarbans am Golf von Bengalen","Ecoregion IM1406.svg","Terpsichores","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0",1280,1017],
      ["sundarbans-3.webp","Physische Karte des Ganges-Brahmaputra-Deltas mit den küstennahen Sundarbans","Bangladesh physical map.svg","Urutseg","CC0","http://creativecommons.org/publicdomain/zero/1.0/deed.en",1280,1581],
      ["sundarbans-4.webp","Segelboot zwischen Mangroveninseln in den indischen Sundarbans","A Sailboat in Sundarbans, West Bengal, India 07.jpg","Kingshuk Mondal","CC BY 4.0","https://creativecommons.org/licenses/by/4.0",1280,853],
      ["sundarbans-5.webp","Flussarm mit Mangrovenwald und Fischerboot in Bangladesch","Fischer in den Sundarbans.JPG","Fabian Lambeck","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,850],
      ["sundarbans-6.webp","Axishirsche am Ufer eines Gezeitenkanals in den Sundarbans","Axishirsche in den Sundarbans.JPG","Fabian Lambeck","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0",1280,807]
    ], 1]
  ];
  const regions = regionData.map(([title, searchTerm, images, weight = 1]) => {
    const url = wikipedia + "/wiki/" + encodeURIComponent(title.replaceAll(" ", "_"));
    const media = images.map(([file, caption, original, credit, license, licenseUrl, width, height]) => ({
      src: imageBase + file, caption, credit, license, licenseUrl, width, height,
      url: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(original.replaceAll(" ", "_"))
    }));
    return {
      kind: regionKind, category: regionCategory, title, searchTerm, weight,
      dismissKey: "region:" + title, detail: [], media,
      sources: [{label: "Wikipedia", url}, ...media.map(({caption, url}) => ({label: caption, url}))]
    };
  });

  const proverbData = [
  {
    "title": "Steter Tropfen höhlt den Stein.",
    "summary": "Штэтэр Тропфэн хёльт дэн Штайн.",
    "detail": [
      "Lautwert: /ˈʃteːtɐ ˈtʁɔpfn̩ høːlt deːn ʃtaɪ̯n/. Das anlautende st wird im Deutschen als scht gesprochen und steht daher als шт (ш ersetzt sch als einzelner Buchstabe). Э gibt das unpalatalisierte deutsche e wieder, da russisches е den vorangehenden Konsonanten erweichen würde. Ё nähert nach Konsonant das gerundete ö an, das Dehnungs-h in höhlt entfällt; ль steht für das helle deutsche l vor t, ай für den Diphthong ei."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Steter Tropfen höhlt den Stein Herkunft Aussprache"
  },
  {
    "title": "Ende gut, alles gut.",
    "summary": "Эндэ гут, алэс гут.",
    "detail": [
      "Lautwert: /ˈɛndə ɡuːt ˈaləs ɡuːt/. Weil Doppelkonsonanten im Deutschen nur die Kürze des vorangehenden Vokals anzeigen und als Einzellaut gesprochen werden, steht in алэс nur ein einfaches л. Э gibt das offene wie das unbetonte e ohne russische Palatalisierung wieder; д entspricht dem stimmhaften d."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Ende gut alles gut Sprichwort Herkunft"
  },
  {
    "title": "Aller Anfang ist schwer.",
    "summary": "Алэр Анфанг ист швэр.",
    "detail": [
      "Lautwert: /ˈalɐ ˈanfaŋ ɪst ʃveːɐ̯/. Das deutsche sch bildet einen einzigen Laut und wird direkt durch den russischen Einzelbuchstaben ш ersetzt; das als /v/ gesprochene w steht als в. In Алэр entfällt das doppelte l, weil nur ein l-Laut erklingt. Im Wortauslaut bleibt st als ст erhalten; für den Nasallaut /ŋ/ am Ende von Anfang besitzt das Russische keinen Einzelbuchstaben, weshalb нг ihn annähert."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Aller Anfang ist schwer Sprichwort Herkunft"
  },
  {
    "title": "Morgenstund hat Gold im Mund.",
    "summary": "Моргэнштунт хат Гольт им Мунт.",
    "detail": [
      "Lautwert: /ˈmɔʁɡn̩ˌʃtʊnt hat ɡɔlt ɪm mʊnt/. Im zusammengesetzten Morgenstund beginnt der Wortstamm Stund mit /ʃt/, daher шт. Durch die deutsche Auslautverhärtung wird das auslautende d in Stund, Gold und Mund stimmlos als /t/ gesprochen und steht folgerichtig als т. Ль nähert das helle deutsche l in Gold an; х ersetzt den deutschen h-Laut, für den das russische Alphabet keinen eigenen Buchstaben hat."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Morgenstund hat Gold im Mund Herkunft Bedeutung"
  },
  {
    "title": "Viele Köche verderben den Brei.",
    "summary": "Филэ Кёхе фэрдэрбэн дэн Брай.",
    "detail": [
      "Lautwert: /ˈfiːlə ˈkœçə fɛɐ̯ˈdɛʁbn̩ deːn bʁaɪ̯/. Das stimmlos als /f/ gesprochene v in Viele und verderben steht als ф; das lange ie ist ein einfacher i-Laut und wird nur mit и geschrieben. Nach Konsonant nähert russisches ё das deutsche ö an, und vor е wird russisches х automatisch weich gesprochen (/xʲ/, wie in Мюнхен für München), was dem deutschen ich-Laut /ç/ in Köche ohne eingeschobenes j am nächsten kommt."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Viele Köche verderben den Brei Herkunft Bedeutung"
  },
  {
    "title": "Wo gehobelt wird, fallen Späne.",
    "summary": "Во гэхобэльт вирт, фалэн Шпэнэ.",
    "detail": [
      "Lautwert: /voː ɡəˈhoːbl̩t vɪʁt ˈfalən ˈʃpɛːnə/. Deutsches w hat den Lautwert /v/ und steht als в. Das auslautende d in wird wird stimmlos als /t/ gesprochen und erscheint deshalb als т. In fallen wird nur ein einfaches л gesprochen; im Anlaut von Späne steht шп für gesprochenes /ʃp/, und э gibt das offene ä wieder."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Wo gehobelt wird fallen Späne Herkunft Bedeutung"
  },
  {
    "title": "Übung macht den Meister.",
    "summary": "Юбунг махт дэн Майстэр.",
    "detail": [
      "Lautwert: /ˈyːbʊŋ maxt deːn ˈmaɪ̯stɐ/. Das russische Alphabet kennt keinen eigenen Buchstaben für deutsches ü; Ю ist die gebräuchliche Annäherung, klingt im Russischen am Wortanfang allerdings wie ju. Х trifft den hinteren ach-Laut in macht genau. In Meister bleibt das inlautende st als ст erhalten, weil es nicht als scht gesprochen wird."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Übung macht den Meister Herkunft Bedeutung"
  },
  {
    "title": "Wer anderen eine Grube gräbt, fällt selbst hinein.",
    "summary": "Вэр андэрэн айнэ Грубэ грэпт, фэльт зэльпст хинайн.",
    "detail": [
      "Lautwert: /veːɐ̯ ˈandəʁən ˈaɪ̯nə ˈɡʁuːbə ɡʁɛːpt fɛlt zɛlpst hɪˈnaɪ̯n/. In gräbt und selbst wird das b vor stimmlosem Konsonanten als /p/ gesprochen und steht daher als п. Das stimmhafte s am Anfang von selbst entspricht russischem з, das stimmlose s vor t russischem с. In fällt entfällt das geschriebene Doppel-l."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Wer anderen eine Grube gräbt Herkunft Bedeutung"
  },
  {
    "title": "Der Apfel fällt nicht weit vom Stamm.",
    "summary": "Дэр Апфэль фэльт нихьт вайт фом Штам.",
    "detail": [
      "Lautwert: /deːɐ̯ ˈapfl̩ fɛlt nɪçt vaɪ̯t fɔm ʃtam/. In Stamm ersetzt ein einzelnes ш den deutschen sch-Laut im Anlaut st, und am Wortende steht nur ein einfaches м. Das als /f/ gesprochene v in vom wird als ф wiedergegeben, w in weit als в. Хь nähert den vorderen ich-Laut in nicht an."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Der Apfel fällt nicht weit vom Stamm Aussprache Sprichwort"
  },
  {
    "title": "Hunde, die bellen, beißen nicht.",
    "summary": "Хундэ, ди бэлэн, байсэн нихьт.",
    "detail": [
      "Lautwert: /ˈhʊndə diː ˈbɛlən ˈbaɪ̯sn̩ nɪçt/. In bellen wird das doppelte l als Einzellaut gesprochen und daher einfach geschrieben; das ß in beißen ist ein stimmloses /s/ und steht als с. Das lange ie in die entspricht einfachem и, х ersetzt den deutschen Hauchlaut h, und хь nähert den ich-Laut in nicht an."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Hunde die bellen beißen nicht Sprichwort"
  },
  {
    "title": "Gut Ding will Weile haben.",
    "summary": "Гут Динг виль Вайлэ хабэн.",
    "detail": [
      "Lautwert: /ɡuːt dɪŋ vɪl ˈvaɪ̯lə ˈhaːbn̩/. In will stehen zwei geschriebene l für einen einzigen hellen l-Laut, der im Russischen am Wortende durch ль wiedergegeben wird. Deutsches w entspricht russischem в, ei steht als ай, und нг nähert den Nasallaut /ŋ/ in Ding mit russischen Buchstaben an."
    ],
    "sources": [
      {
        "label": "Wiktionary: Gut Ding will Weile haben",
        "url": "https://de.wiktionary.org/wiki/Gut_Ding_will_Weile_haben"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Gut Ding will Weile haben Aussprache Sprichwort"
  },
  {
    "title": "Ohne Fleiß kein Preis.",
    "summary": "Онэ Флайс кайн Прайс.",
    "detail": [
      "Lautwert: /ˈoːnə flaɪ̯s kaɪ̯n pʁaɪ̯s/. Das stumme Dehnungs-h in Ohne wird nicht gesprochen und entfällt in der Lautumschrift vollständig. Das ß in Fleiß und das auslautende s in Preis haben denselben stimmlosen Lautwert /s/ und erscheinen einheitlich als с."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Ohne Fleiß kein Preis Herkunft Bedeutung"
  },
  {
    "title": "Lügen haben kurze Beine.",
    "summary": "Люгэн хабэн курцэ Байнэ.",
    "detail": [
      "Lautwert: /ˈlyːɡn̩ ˈhaːbn̩ ˈkʊʁtsə ˈbaɪ̯nə/. Das russische ц entspricht exakt dem deutschen z (/ts/) als Einzelbuchstabe. Nach dem Konsonanten л nähert russisches ю den gerundeten Vokal ü in Lügen an; э hält das unbetonte e frei von einer russischen j-Färbung."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Lügen haben kurze Beine Herkunft Bedeutung"
  },
  {
    "title": "Reden ist Silber, Schweigen ist Gold.",
    "summary": "Рэдэн ист Зильбэр, Швайгэн ист Гольт.",
    "detail": [
      "Lautwert: /ˈʁeːdn̩ ɪst ˈzɪlbɐ ˈʃvaɪ̯ɡn̩ ɪst ɡɔlt/. Der Satz zeigt den Unterschied zwischen stimmhaftem s vor Vokal (Silber → З) und stimmlosem s vor Konsonant (ist → с). In Schweigen ersetzt das einzelne russische ш den gesamten Trigraph sch, gefolgt von в für w. Am Ende von Gold wird d stimmlos als т gesprochen."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Reden ist Silber Schweigen ist Gold Herkunft"
  },
  {
    "title": "Wenn die Katze aus dem Haus ist, tanzen die Mäuse auf dem Tisch.",
    "summary": "Вэн ди Кацэ аус дэм Хаус ист, танцэн ди Мойзэ ауф дэм Тиш.",
    "detail": [
      "Lautwert: /vɛn diː ˈkatsə aʊ̯s deːm haʊ̯s ɪst ˈtantsn̩ diː ˈmɔʏ̯zə aʊ̯f deːm tɪʃ/. Sowohl tz in Katze als auch z in tanzen stehen für denselben Laut /ts/ und werden mit dem Einzelbuchstaben ц geschrieben. Der Diphthong äu in Mäuse lautet /ɔʏ̯/ und entspricht ой, gefolgt von stimmhaftem з für s; am Ende ersetzt ein einziges ш das deutsche sch in Tisch."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Wenn die Katze aus dem Haus ist tanzen die Mäuse Herkunft"
  },
  {
    "title": "Alte Liebe rostet nicht.",
    "summary": "Альтэ Либэ ростэт нихьт.",
    "detail": [
      "Lautwert: /ˈaltə ˈliːbə ˈʁɔstət nɪçt/. In Liebe steht ie für langes /iː/, daher genügt einfaches и. In rostet steht st im Wortinneren und wird als /st/ (ст) gesprochen, nicht als scht. Ль hält das l vor t hell; хь nähert den weichen ich-Laut in nicht an."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Alte Liebe rostet nicht Herkunft Bedeutung"
  },
  {
    "title": "Jeder ist seines Glückes Schmied.",
    "summary": "Едэр ист зайнэс Глюкэс Шмит.",
    "detail": [
      "Lautwert: /ˈjeːdɐ ɪst ˈzaɪ̯nəs ˈɡlʏkəs ʃmiːt/. Am Wortanfang hat russisches Е genau den Lautwert /je/ und ersetzt in Jeder beide Buchstaben Je durch ein einziges Zeichen. In seines ist das erste s stimmhaft (з), das letzte stimmlos (с). In Glückes fällt ck zu einem einfachen к zusammen; in Schmied stehen ш für sch, и für ie und т für das stimmlos auslautende d."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Jeder ist seines Glückes Schmied Herkunft"
  },
  {
    "title": "Stille Wasser sind tief.",
    "summary": "Штилэ Васэр зинт тиф.",
    "detail": [
      "Lautwert: /ˈʃtɪlə ˈvasɐ zɪnt tiːf/. Das anlautende St in Stille wird /ʃt/ (Шт) gesprochen; die Doppelkonsonanten ll und ss bezeichnen im Deutschen nur kurze Vokale und stehen daher einfach als л und с. In sind ist das anlautende s stimmhaft (з) und das auslautende d stimmlos (т)."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Stille Wasser sind tief Herkunft Bedeutung"
  },
  {
    "title": "Ein Unglück kommt selten allein.",
    "summary": "Айн Унглюк комт зэльтэн алайн.",
    "detail": [
      "Lautwert: /aɪ̯n ˈʊnɡlʏk kɔmt ˈzɛltn̩ aˈlaɪ̯n/. Gleich drei deutsche Doppelschreibungen — ck in Unglück, mm in kommt und ll in allein — sind im Lautbild Einzellaute und erscheinen als einfaches к, м und л. Nach л nähert ю das deutsche ü an; das anlautende stimmhafte s in selten steht als з."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Ein Unglück kommt selten allein Herkunft"
  },
  {
    "title": "Hochmut kommt vor dem Fall.",
    "summary": "Хохмут комт фор дэм Фаль.",
    "detail": [
      "Lautwert: /ˈhoːxmuːt kɔmt foːɐ̯ deːm fal/. Im Wort Hochmut tritt х zweimal auf: einmal als russische Annäherung an den Hauchlaut /h/ am Wortanfang und einmal exakt für den hinteren ach-Laut /x/. Das v in vor wird als /f/ (ф) gesprochen; mm und ll verkürzen sich lautgetreu auf einfaches м und ль."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Hochmut kommt vor dem Fall Herkunft Bibel"
  },
  {
    "title": "Was Hänschen nicht lernt, lernt Hans nimmermehr.",
    "summary": "Вас Хэнсхен нихьт лэрнт, лэрнт Ханс нимэрмэр.",
    "detail": [
      "Lautwert: /vas ˈhɛnsçən nɪçt lɛʁnt lɛʁnt hans ˈnɪmɐmeːɐ̯/. In Hänschen treffen der Auslaut s von Hans und die Verkleinerungssilbe -chen aufeinander: Man spricht also /s/ + /ç/ und ausdrücklich kein sch (ш). Vor е wird russisches х automatisch weich (/xʲ/) und trifft den ich-Laut in -chen ohne eingeschobenes j. In nimmermehr entfallen das doppelte m und das stumme Dehnungs-h."
    ],
    "sources": [
      {
        "label": "Wikiquote: Deutsche Sprichwörter",
        "url": "https://de.wikiquote.org/wiki/Deutsche_Sprichw%C3%B6rter"
      },
      {
        "label": "Wikipedia: Russisches Alphabet",
        "url": "https://de.wikipedia.org/wiki/Russisches_Alphabet"
      }
    ],
    "searchTerm": "Was Hänschen nicht lernt lernt Hans nimmermehr Herkunft"
  }
];
  const proverbs = proverbData.map(item => ({
    kind: proverbKind, category: proverbCategory, title: item.title, summary: item.summary,
    dismissKey: "proverb-cyrillic:" + item.title, detail: item.detail, media: [],
    sources: item.sources, searchTerm: item.searchTerm
  }));

  const rotation = ["harmony-quiz", "unesco-video", arithmeticCard.kind, regionKind, capitalsCard.kind, intervalCard.kind, proverbKind];
  const videos = window.KARTEN_UNESCO_VIDEOS.map(([id, title, url]) => ({
    category: videoCategory, kind: "unesco-video", title, searchTerm: title,
    dismissKey: "unesco:" + id,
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

  // Weighted region deck: full-weight regions appear in every round (4/4),
  // dimmed regions (0.25) appear once per 4-round cycle (1/4 = 25% relative probability).
  function weightedRegionDeck(items, name) {
    const full = [], dimmed = [];
    items.forEach((item, index) => {
      if ((item.weight ?? 1) < 1) dimmed.push(index);
      else full.push(index);
    });
    if (!full.length || !dimmed.length) return deck(items.length, name);
    const rounds = 4;
    const cycleSize = full.length * rounds + dimmed.length;
    const key = "karten.music.deck." + name + "-w4";
    let state, order;
    try { state = JSON.parse(sessionStorage.getItem(key)); } catch {}
    function reset(last) {
      state = {size: cycleSize, seed: Math.floor(Math.random() * 0x100000000), cursor: 0, last};
    }
    if (state?.size !== cycleSize || !Number.isInteger(state.seed) || !Number.isInteger(state.cursor) ||
        state.cursor < 0 || state.cursor > cycleSize) reset(-1);
    function build() {
      let seed = state.seed >>> 0;
      const nextRand = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 0x100000000;
      };
      const buckets = Array.from({length: rounds}, () => full.slice());
      shuffle(dimmed, nextRand).forEach((idx, i) => buckets[i % rounds].push(idx));
      order = [];
      let prev = state.last;
      for (const bucket of buckets) {
        const part = shuffle(bucket, nextRand);
        if (part.length > 1 && part[0] === prev) [part[0], part[1]] = [part[1], part[0]];
        order.push(...part);
        prev = part[part.length - 1];
      }
    }
    build();
    return () => {
      if (state.cursor === cycleSize) { reset(order[cycleSize - 1]); build(); }
      const drawn = order[state.cursor++];
      try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
      return drawn;
    };
  }

  const nextQuizId = deck(66 * 66, "quiz-v1");
  const nextVideoIndex = deck(videos.length, "video-" + videos.length + "-" + videos[0].media[0].id);
  const nextRegionIndex = weightedRegionDeck(regions, "region-" + regions.length);
  const nextProverbIndex = deck(proverbs.length, "proverb-" + proverbs.length);

  function drawActive(items, drawIndex, maxTries) {
    for (let i = 0; i < maxTries; i++) {
      const candidate = items[drawIndex()];
      if (candidate && !isDismissed(candidate)) return candidate;
    }
    return null;
  }

  function cardFor(kind, nextVideo, nextRegion, nextProverb) {
    if (kind === "harmony-quiz") return quizCard();
    if (kind === arithmeticCard.kind) return arithmeticCard;
    if (kind === capitalsCard.kind) return capitalsCard;
    if (kind === intervalCard.kind) return intervalCard;
    if (kind === regionKind) return nextRegion();
    if (kind === proverbKind) return nextProverb();
    return nextVideo();
  }
  const regionCycleSize = regions.filter(r => r.weight >= 1).length * 4 + regions.filter(r => r.weight < 1).length;
  let redditSlot = 0;
  function nextRedditCard() {
    for (let tries = 0; tries < rotation.length; tries++) {
      const kind = rotation[redditSlot++ % rotation.length];
      const card = cardFor(
        kind,
        () => drawActive(videos, nextVideoIndex, videos.length),
        () => drawActive(regions, nextRegionIndex, regionCycleSize),
        () => drawActive(proverbs, nextProverbIndex, proverbs.length)
      );
      if (card) return card;
    }
    return quizCard();
  }

  const first = Math.floor(Math.random() * rotation.length);
  const websiteRotation = [...rotation.slice(first), ...rotation.slice(0, first)];
  const websiteRegions = shuffle(regions.filter(r => !isDismissed(r) && (r.weight >= 1 || Math.random() < r.weight)));
  const websiteProverbs = shuffle(proverbs.filter(p => !isDismissed(p)));
  const activeVideos = shuffle(videos.filter(v => !isDismissed(v)));
  const websiteRounds = Math.max(activeVideos.length, websiteRegions.length, websiteProverbs.length, 1);
  const cards = Array.from({length: websiteRounds}, (_, i) => activeVideos[i] || null)
    .flatMap(video => websiteRotation.map(kind =>
      cardFor(kind, () => video, () => websiteRegions.shift(), () => websiteProverbs.shift())
    ).filter(Boolean));

  // =========================================================================
  // Kopfrechnen · Zehnersprung (adaptives Training mit Fortschrittsspeicherung)
  // =========================================================================
  const ZS = (() => {
    const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const zsShuffle = a => {
      for (let i = a.length - 1; i > 0; i--) {
        const j = rand(0, i);
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    const pct = x => Math.round(x * 100) + " %";
    const mean = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
    const median = a => {
      if (!a.length) return null;
      const b = [...a].sort((x, y) => x - y);
      const i = Math.floor(b.length / 2);
      return b.length % 2 ? b[i] : (b[i - 1] + b[i]) / 2;
    };
    const fmt = x => x == null ? "–" : (x / 1000).toFixed(1).replace(".", ",") + " s";
    const nowMs = () => (typeof performance !== "undefined" && typeof performance.now === "function")
      ? performance.now() : Date.now();

    const KEY = "zehnersprung.v1";
    const MAX = 5;
    const MAX_RESPONSE_MS = 20000;
    const names = ["Zweistellig", "Dreistellig", "Vierstellig", "Fünfstellig", "Sechsstellig"];
    const defaults = {
      mode: "both", manual: 0, target: 4, speedWeight: 25, mastery: 82, coverage: 65,
      accuracy: 90, minTrials: 60, transfer: 65, repetition: 75, chain: 25, clock: false
    };

    function fresh() {
      return {
        version: 1, settings: {...defaults}, unlocked: 1, log: [], queue: [],
        round: {level: 1, results: [], current: null, finished: false, number: 1},
        best: 0, streak: 0, celebrated: 1
      };
    }

    function readRaw() {
      try {
        if (isReddit && typeof GM_getValue === "function") {
          const v = GM_getValue(KEY, null);
          if (v != null) return typeof v === "string" ? v : JSON.stringify(v);
        }
      } catch {}
      try {
        if (typeof localStorage !== "undefined") return localStorage.getItem(KEY);
      } catch {}
      return null;
    }

    function writeRaw(json) {
      let ok = false;
      if (isReddit && typeof GM_setValue === "function") {
        GM_setValue(KEY, json);
        ok = true;
      }
      if (!ok) {
        localStorage.setItem(KEY, json);
      }
    }

    function answer(p) { return p.op === "+" ? p.a + p.b : p.a - p.b; }
    function key(p) { return p.op + ":" + p.a + ":" + p.b; }
    function family(p) { return p.op + ":" + (p.a % 10) + ":" + p.b; }
    function inverse(p) {
      const u = p.a % 10, b = p.b;
      if (p.op === "+") {
        const r = (u + b) % 10;
        return ["-:" + r + ":" + b, "-:" + r + ":" + u];
      }
      const r = (u + 10 - b) % 10;
      return ["+:" + r + ":" + b, "+:" + b + ":" + r];
    }
    function carries(p) {
      let a = p.a, b = p.b, n = 0;
      if (p.op === "+") {
        while (b > 0) {
          const s = a % 10 + b % 10;
          if (s >= 10) n++;
          b = Math.floor(b / 10) + (s >= 10 ? 1 : 0);
          a = Math.floor(a / 10);
        }
      } else if (a % 10 < b) {
        n = 1;
        a = Math.floor(a / 10);
        while (a > 0 && a % 10 === 0) { n++; a = Math.floor(a / 10); }
      }
      return n;
    }
    function validProblem(p, l) {
      return p && Number.isSafeInteger(p.a) && p.a >= 10 ** l && p.a < 10 ** (l + 1) &&
        Number.isInteger(p.b) && p.b >= 1 && p.b <= 9 && ["+", "-"].includes(p.op) &&
        (p.op === "+" ? p.a % 10 + p.b >= 10 : p.a % 10 < p.b);
    }

    function valid(s) {
      return s && s.version === 1 && Array.isArray(s.log) && s.log.every(r =>
        Array.isArray(r) && Number.isSafeInteger(r[0]) && r[0] >= 10 && r[0] < 1000000 &&
        Number.isInteger(r[1]) && r[1] >= 1 && r[1] <= 9 && ["+", "-"].includes(r[2]) &&
        Number.isSafeInteger(r[3]) && (r[4] === null || Number.isFinite(r[4])) &&
        Number.isFinite(r[5]) && Number.isInteger(r[6]) && r[6] >= 1 && r[6] <= MAX
      ) && s.settings && typeof s.settings === "object";
    }

    function normalize(s) {
      const x = {...fresh(), ...s, settings: {...defaults, ...s.settings}};
      x.log = x.log.map(r => r[4] != null && r[4] > MAX_RESPONSE_MS ? r.map((v, i) => i === 4 ? null : v) : r);
      x.unlocked = clamp(Math.round(Number(x.unlocked) || 1), 1, MAX);
      x.celebrated = clamp(Math.round(Number(x.celebrated) || 1), 1, MAX);
      x.settings.manual = clamp(Math.round(Number(x.settings.manual) || 0), 0, MAX);
      for (const [k, min, max] of [
        ["target", 1, 15], ["speedWeight", 0, 50], ["mastery", 65, 95], ["coverage", 20, 100],
        ["accuracy", 75, 100], ["minTrials", 20, 500], ["transfer", 0, 100], ["repetition", 0, 100], ["chain", 10, 60]
      ]) {
        x.settings[k] = clamp(Number(x.settings[k]) || (["speedWeight", "transfer", "repetition"].includes(k) ? 0 : defaults[k]), min, max);
      }
      if (!["both", "+", "-"].includes(x.settings.mode)) x.settings.mode = "both";
      x.queue = Array.isArray(x.queue) ? x.queue.filter(q =>
        q && Number.isFinite(q.due) && ["variant", "exact"].includes(q.kind) &&
        q.p && Number.isInteger(q.p.a) && Number.isInteger(q.p.b) &&
        ["+", "-"].includes(q.p.op) && q.level >= 1 && q.level <= MAX
      ) : [];
      const r = x.round;
      if (!r || !Array.isArray(r.results) || r.results.length > 5 ||
          !r.results.every(i => Number.isInteger(i) && i >= 0 && i < x.log.length) ||
          !Number.isInteger(r.level) || r.level < 1 || r.level > MAX) {
        x.round = fresh().round;
      } else {
        r.finished = r.results.length === 5 && !!r.finished;
        if (r.current && (!validProblem(r.current, r.level) || !Array.isArray(r.current.options) ||
            r.current.options.length !== 4 || new Set(r.current.options).size !== 4 ||
            !r.current.options.every(Number.isSafeInteger) || !r.current.options.includes(answer(r.current)))) {
          r.current = null;
        }
        if (r.current && r.current.answered) r.current = null;
        if (r.current) r.current.reason = String(r.current.reason || "Aufgabe").replace(/[<>]/g, "");
      }
      return x;
    }

    let storageError = "";
    let S = fresh();
    try {
      const raw = readRaw();
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!valid(parsed)) throw Error("Ungültiges Speicherformat");
        S = normalize(parsed);
      }
    } catch (e) {
      storageError = "Der lokale Speicher konnte nicht gelesen werden. Bitte sichere vorhandene Daten, bevor du sie überschreibst. (" + e.message + ")";
    }

    const families = [];
    for (let u = 0; u <= 9; u++) {
      for (let b = 1; b <= 9; b++) {
        if (u + b >= 10) families.push({op: "+", u, b, k: `+:${u}:${b}`});
        if (u < b) families.push({op: "-", u, b, k: `-:${u}:${b}`});
      }
    }

    function problemFor(f, l, chainWanted = false, avoid = []) {
      const lo = 10 ** (l - 1), hi = 10 ** l - 1;
      let tries = 0, p;
      do {
        let prefix = rand(lo, hi);
        if (chainWanted && l >= 2) {
          const units = f.op === "+" ? 9 : 0;
          const len = rand(1, l - 1);
          const base = 10 ** len;
          const start = Math.ceil(lo / base), end = Math.floor(hi / base);
          const head = rand(start, Math.max(start, end));
          prefix = head * base + (units === 9 ? base - 1 : 0);
          if (prefix > hi || prefix < lo) prefix = f.op === "+" ? hi : Math.ceil(lo / 10) * 10;
        }
        p = {a: prefix * 10 + f.u, b: f.b, op: f.op};
        tries++;
      } while (tries < 35 && (avoid.includes(p.a) || ((!chainWanted || l === 1) && carries(p) > 1)));
      return p;
    }

    function prior(p) {
      const u = p.a % 10, b = p.b, r = p.op === "+" ? u + b : u + 10 - b;
      let x;
      if (p.op === "+") {
        x = .17 + .042 * Math.min(u, b) + .025 * Math.max(0, r - 10);
        if (u === b) x -= .17;
        if (r === 10) x -= .17;
        if (u === 9 || b === 9) x -= .07;
        if (u === 5 || b === 5) x -= .03;
      } else {
        const complement = b - u;
        x = .27 + .026 * b + .023 * Math.min(b, 10 + u - b) + .02 * complement;
        if (u === 0) x -= .19;
        if (b === 9) x -= .06;
        if (10 + u - b === b) x -= .12;
      }
      return clamp(x + .045 * (String(p.a).length - 2) + .18 * Math.max(0, carries(p) - 1), .08, .98);
    }

    function target(p) {
      return S.settings.target * 1000 * (1 + .11 * (String(p.a).length - 2) + .23 * Math.max(0, carries(p) - 1));
    }

    const index = {exact: new Map(), fam: new Map(), lf: new Map(), level: new Map(), chains: new Map()};
    let lastKeys = [], lastFamilies = [];
    function makeAgg() {
      return {n: 0, ok: 0, fast: 0, quality: 0, weight: 0, accWeight: 0, last: -1, ms: [], variants: new Set(), lastDate: 0, lastOk: false, lastMs: null};
    }
    function update(map, k, r, i, p) {
      const a = map.get(k) || makeAgg();
      const ok = r[3] === answer(p), ms = r[4], w = S.settings.speedWeight / 100;
      const q = ok ? (ms == null ? 1 : 1 - w + w * clamp(target(p) / Math.max(ms, 200), 0, 1)) : 0;
      const decay = .94 ** Math.min(15, Math.max(1, (i - a.last) / 8));
      a.quality = a.quality * decay + q;
      a.accWeight = a.accWeight * decay + (ok ? 1 : 0);
      a.weight = a.weight * decay + 1;
      a.n++;
      a.ok += ok ? 1 : 0;
      if (ok && ms != null && ms <= target(p)) a.fast++;
      if (ok && ms != null) { a.ms.push(ms); if (a.ms.length > 30) a.ms.shift(); }
      a.last = i; a.lastDate = r[5]; a.lastOk = ok; a.lastMs = ms;
      a.variants.add(key(p));
      map.set(k, a);
    }
    function addIndex(r, i) {
      const p = {a: r[0], b: r[1], op: r[2]}, l = r[6], f = family(p);
      update(index.exact, key(p), r, i, p);
      update(index.fam, f, r, i, p);
      update(index.lf, l + "/" + f, r, i, p);
      update(index.level, l + "/" + p.op, r, i, p);
      if (carries(p) > 1) update(index.chains, l + "/" + p.op, r, i, p);
      lastKeys.push(key(p));
      lastFamilies.push(f);
      if (lastKeys.length > 12) lastKeys.shift();
      if (lastFamilies.length > 12) lastFamilies.shift();
    }
    function rebuild() {
      for (const m of Object.values(index)) m.clear();
      lastKeys = []; lastFamilies = [];
      S.log.forEach(addIndex);
    }
    rebuild();

    const quality = a => a && a.weight ? a.quality / a.weight : 0;
    const accuracy = a => a && a.weight ? a.accWeight / a.weight : 0;

    function estimate(p, l) {
      const d = prior(p), f = family(p), t = S.settings.transfer / 100;
      const priorAcc = .91 - .24 * d, priorQ = .86 - .32 * d;
      let aw = 2.2, qw = 2.2, as = priorAcc * aw, qs = priorQ * qw;
      function incorporate(a, weight, penalty = 0) {
        if (!a) return;
        const w = Math.min(a.weight, 8) * weight;
        as += w * clamp(accuracy(a) - penalty, 0, 1);
        qs += w * clamp(quality(a) - penalty, 0, 1);
        aw += w; qw += w;
      }
      const own = index.exact.get(key(p)), local = index.lf.get(l + "/" + f), global = index.fam.get(f);
      if (global && global !== local && global.n > (local?.n || 0)) incorporate(global, .28 * t, .035);
      incorporate(local, .85 * t);
      if (p.op === "+" && p.b !== p.a % 10) incorporate(index.fam.get("+:" + p.b + ":" + (p.a % 10)), .22 * t, .04);
      for (const k of new Set(inverse(p))) incorporate(index.fam.get(k), .18 * t, .07);
      incorporate(own, 2.5);
      if (carries(p) > 1) incorporate(index.chains.get(l + "/" + p.op), .35 * t, .05);
      return {p: as / aw, q: qs / qw, d, own, local};
    }

    function enabled() { return S.settings.mode === "both" ? ["+", "-"] : [S.settings.mode]; }

    function progress(l) {
      const ops = enabled(), scores = [], counts = [];
      let total = 0;
      for (const op of ops) {
        const fs = families.filter(f => f.op === op);
        let secure = 0, seen = 0;
        for (const f of fs) {
          const a = index.lf.get(l + "/" + f.k);
          if (a) {
            seen++;
            if (a.variants.size >= 2 && quality(a) >= S.settings.mastery / 100) secure++;
          }
        }
        scores.push(secure / fs.length);
        counts.push({op, secure, seen, total: fs.length});
        total += index.level.get(l + "/" + op)?.n || 0;
      }
      const recent = S.log.filter(r => r[6] === l && ops.includes(r[2])).slice(-20);
      const acc = mean(recent.map(r => +(r[3] === (r[2] === "+" ? r[0] + r[1] : r[0] - r[1]))));
      const cov = Math.min(...scores);
      let chain = 1;
      if (l >= 2) {
        chain = Math.min(...ops.map(op => {
          const a = index.chains.get(l + "/" + op);
          return Math.min(1, (a?.variants.size || 0) / 6) * Math.min(1, quality(a) / (S.settings.mastery / 100));
        }));
      }
      const parts = [
        Math.min(1, total / S.settings.minTrials),
        Math.min(1, cov / (S.settings.coverage / 100)),
        Math.min(1, acc / (S.settings.accuracy / 100), recent.length / 20),
        chain
      ];
      const ready = parts.every(x => x >= .999999);
      return {total, acc, cov, chain, counts, recent: recent.length, ready, value: ready ? 100 : Math.min(99, Math.floor(mean(parts) * 100)), parts};
    }

    function currentLevel() { return S.settings.manual || S.unlocked; }
    function isSlow(p, ms) { return ms != null && ms > target(p); }

    function schedule(p, l, ok, ms) {
      const slow = isSlow(p, ms);
      if (ok && !slow) return;
      const strength = ok ? .65 : 1, now = S.log.length, pos = S.round.results.length;
      for (const kind of ["variant", "exact"]) {
        const urgent = kind === "variant" || (kind === "exact" && pos === 1);
        const due = now + (kind === "variant" ? (pos === 4 ? 0 : 1) : urgent ? 3 : rand(6, 9));
        const k = kind === "variant" ? family(p) : key(p);
        const old = S.queue.find(q => q.level === l && q.kind === kind && (kind === "variant" ? family(q.p) : key(q.p)) === k);
        const source = {a: p.a, b: p.b, op: p.op};
        if (old) {
          old.due = Math.min(old.due, due);
          old.strength = Math.max(old.strength, strength);
          if (urgent) { old.urgent = true; old.p = source; old.origin = now; }
        } else {
          S.queue.push({p: source, kind, due, level: l, strength, urgent, origin: now});
        }
      }
    }

    function relatedVariant(p, l) {
      const f = {u: p.a % 10, b: p.b, op: p.op}, recent = lastKeys.slice(-4);
      let best = null, bestScore = -Infinity;
      const step = 10 ** Math.max(1, carries(p));
      const candidates = [
        ...[-2, -1, 1, 2, -3, 3].map(d => ({...p, a: p.a + d * step})),
        ...[-2, -1, 1, 2].map(d => ({...p, a: p.a + d * 10}))
      ];
      for (let j = 0; j < 20; j++) candidates.push(problemFor(f, l, carries(p) > 1, [p.a]));
      for (const v of candidates) {
        if (!validProblem(v, l) || key(v) === key(p)) continue;
        const score = (recent.includes(key(v)) ? -5 : 0) - Math.abs(carries(v) - carries(p)) * 3 - Math.log10(1 + Math.abs(v.a - p.a)) * .2 + Math.random() * .15;
        if (score > bestScore) { best = v; bestScore = score; }
      }
      return best;
    }

    function candidatePool(l) {
      const ops = enabled(), out = [], want = S.settings.chain / 100;
      for (const f of families) {
        if (!ops.includes(f.op)) continue;
        for (let j = 0; j < 3; j++) {
          const p = problemFor(f, l, l >= 2 && Math.random() < want);
          if (validProblem(p, l)) out.push(p);
        }
      }
      return out;
    }

    function options(p) {
      const a = answer(p), c = [a], dir = p.op === "+" ? 1 : -1;
      const mistakes = [a - dir * 10, ...zsShuffle([a + dir * 10, a - 1, a + 1, a - 2, a + 2, a - dir * 9, a - dir * 11, a + dir * 2, a - dir * 2])];
      for (const x of mistakes) {
        if (c.length >= 4) break;
        if (x >= 0 && !c.includes(x)) c.push(x);
      }
      while (c.length < 4) {
        const x = a + rand(-12, 12);
        if (x >= 0 && !c.includes(x)) c.push(x);
      }
      return zsShuffle(c);
    }

    function selectProblem(l) {
      const now = S.log.length, r = S.round;
      const miss = r.results.filter(i => { const x = S.log[i]; return x[3] !== answer({a: x[0], b: x[1], op: x[2]}); }).length;
      const ops = enabled(), recent = S.log.slice(-12).filter(x => x[6] === l);
      const opCount = op => recent.filter(x => x[2] === op).length;
      const avoid = lastKeys.slice(-4), avoidF = lastFamilies.slice(-2);
      const due = S.queue.filter(q => q.level === l && q.due <= now && ops.includes(q.p.op) && !avoidF.includes(family(q.p)))
        .sort((a, b) => (b.strength + (now - b.due) * .04) - (a.strength + (now - a.due) * .04));
      let chosen = null, reason = "Erkundung";
      const rep = S.settings.repetition / 100;

      const urgent = S.queue.filter(q => q.urgent && q.level === l && q.due <= now && ops.includes(q.p.op))
        .sort((a, b) => (a.kind === "variant" ? 0 : 1) - (b.kind === "variant" ? 0 : 1) || a.due - b.due || b.strength - a.strength);
      for (const q of urgent) {
        const p = q.kind === "variant" ? relatedVariant(q.p, l) : q.p;
        if (!p || !validProblem(p, l)) continue;
        if (q.kind === "exact" && lastKeys.slice(-2).includes(key(p))) continue;
        chosen = p;
        reason = q.kind === "variant" ? "Verwandte Aufgabe" : "Wiederholung";
        S.queue.splice(S.queue.indexOf(q), 1);
        break;
      }
      if (!chosen && due.length && Math.random() < rep * (miss ? .48 : .82)) {
        for (const q of due) {
          let p = q.p;
          if (q.kind === "variant") {
            const f = {u: p.a % 10, b: p.b, op: p.op};
            p = problemFor(f, l, carries(p) > 1, [p.a, ...S.log.slice(-5).map(x => x[0])]);
            if (key(p) === key(q.p)) continue;
          }
          if (!validProblem(p, l) || avoid.includes(key(p))) continue;
          const e = estimate(p, l);
          if (miss && (e.p < .61 || e.d > .76)) continue;
          chosen = p;
          reason = q.kind === "variant" ? "Verwandte Aufgabe" : "Wiederholung";
          S.queue.splice(S.queue.indexOf(q), 1);
          break;
        }
      }
      if (!chosen) {
        let pool = candidatePool(l);
        const filtered = pool.filter(p => !avoid.includes(key(p)) && !avoidF.includes(family(p)));
        if (filtered.length) pool = filtered;
        const scored = pool.map(p => {
          const e = estimate(p, l), a = e.local, seen = a?.n || 0;
          const master = a && a.variants.size >= 2 && quality(a) >= S.settings.mastery / 100;
          const desired = miss ? Math.min(.94, .83 + .05 * miss) : .84;
          const fit = -Math.abs(e.p - desired) * 2.6;
          const uncertainty = 1 / Math.sqrt(1 + seen), weak = a ? 1 - quality(a) : .2;
          const age = a ? Math.min(1, (now - a.last) / 65) : .6;
          const elapsed = a ? Math.min(1, (Date.now() - a.lastDate) / (864e5 * 7)) : 0;
          const variety = a?.variants.has(key(p)) ? 0 : .18;
          const balance = ops.length > 1 ? (opCount(p.op === "+" ? "-" : "+") - opCount(p.op)) * .065 : 0;
          const easy = miss ? (.65 * e.p - .45 * e.d) : 0;
          let chainBonus = 0;
          if (l >= 2 && carries(p) > 1) {
            const ch = index.chains.get(l + "/" + p.op);
            const ratio = recent.length ? recent.filter(x => carries({a: x[0], b: x[1], op: x[2]}) > 1).length / recent.length : 0;
            chainBonus = (S.settings.chain / 100 - ratio) * 1.6 + ((ch?.variants.size || 0) < 6 ? .18 : 0) - (miss ? .5 : 0);
          }
          let score = fit + .48 * uncertainty + (master ? -.27 : .26) + rep * .7 * weak + .22 * age + .15 * elapsed + variety + balance + easy + chainBonus + Math.random() * .37;
          if (lastKeys.includes(key(p))) score -= .3;
          return {p, score, reason: miss ? "Aufbauaufgabe" : seen === 0 ? "Neue Familie" : weak > .24 ? "Festigen" : master ? "Auffrischen" : "Neue Variante"};
        }).sort((a, b) => b.score - a.score);
        const c = scored[0];
        chosen = c.p;
        reason = c.reason;
      }
      return {...chosen, reason, options: options(chosen), answered: false};
    }

    const fields = [
      ["mode", "Rechenart", "Beide Rechenarten, nur Addition oder nur Subtraktion.", "select", [["both", "Plus & Minus"], ["+", "Nur Plus"], ["-", "Nur Minus"]]],
      ["manual", "Trainingslevel", "Automatisch aufsteigen oder ein Level frei wählen.", "select", [[0, "Automatisch"], ...names.map((n, i) => [i + 1, `${i + 1} · ${i + 2} Stellen`])]],
      ["target", "Zielzeit (Sekunden)", "Orientierungswert für zweistellige Aufgaben; höhere Levels bekommen mehr Zeit.", "number", 1, 15, .5],
      ["speedWeight", "Gewicht der Geschwindigkeit", "0 % wertet ausschließlich richtige Antworten.", "range", 0, 50, 5],
      ["mastery", "Sicherheit einer Familie", "Erforderlicher gewichteter Leistungswert nach mindestens zwei Varianten.", "range", 65, 95, 1],
      ["coverage", "Familienabdeckung", "Anteil sicherer Familien je aktiver Rechenart für den Aufstieg.", "range", 20, 100, 5],
      ["accuracy", "Aktuelle Trefferquote", "Mindestquote der letzten 20 Antworten.", "range", 75, 100, 5],
      ["minTrials", "Mindestzahl Antworten", "Untergrenze pro Level. Die übrigen Kriterien gelten zusätzlich.", "number", 20, 500, 5],
      ["transfer", "Verwandtschaftsgewicht", "Wie stark verwandte Familien die Vorhersage für neue Aufgaben beeinflussen.", "range", 0, 100, 5],
      ["repetition", "Wiederholungsdruck", "Wie häufig langfristige Wiederholungen und Schwächen bevorzugt werden. Die unmittelbare Wiederholung bei Fehlern oder langsamen Antworten hat immer Vorrang.", "range", 0, 100, 5],
      ["chain", "Kettenübergänge", "Zielanteil mehrstelliger Überträge ab Level 2.", "range", 10, 60, 5],
      ["clock", "Zeit sichtbar", "Die Antwortzeit wird auch bei unsichtbarer Uhr erfasst. Über 20 Sekunden wird sie als mögliche Unterbrechung verworfen; die Antwort selbst zählt.", "checkbox"]
    ];

    const views = new Set();
    let saveStatusText = "Lokal gespeichert · " + S.log.length + " Antworten";
    let activeStart = null, activeMs = 0, timeValid = false, navTimer = null;

    function pruneViews() {
      for (const v of views) {
        if (v.root.isConnected) v.seen = true;
        else if (v.seen) views.delete(v);
      }
    }
    function anyPlayingView() {
      pruneViews();
      for (const v of views) if (v.tab === "play") return true;
      return false;
    }
    function pauseClock(invalidate = false) {
      if (activeStart != null) { activeMs += nowMs() - activeStart; activeStart = null; }
      if (invalidate) timeValid = false;
    }
    function resumeClock() {
      if (anyPlayingView() && !(typeof document !== "undefined" && document.hidden) &&
          S.round.current && !S.round.current.answered && !S.round.finished && activeStart == null) {
        activeStart = nowMs();
      }
    }
    function startClock(validFlag = true) {
      activeMs = 0; activeStart = null; timeValid = validFlag;
      resumeClock();
    }
    function elapsed() {
      return activeMs + (activeStart == null ? 0 : nowMs() - activeStart);
    }

    function save() {
      try {
        writeRaw(JSON.stringify(S));
        if (storageError.startsWith("Speicher voll")) storageError = "";
        saveStatusText = "Lokal gespeichert · " + S.log.length + " Antworten";
      } catch {
        storageError = "Speicher voll oder gesperrt. Die laufende Sitzung funktioniert; bitte jetzt eine JSON-Sicherung herunterladen. Daten seit der letzten erfolgreichen Speicherung können verloren gehen.";
        saveStatusText = "Speicherung fehlgeschlagen";
      }
      syncChrome();
    }

    function syncChrome() {
      pruneViews();
      for (const v of views) {
        v.els.warning.textContent = storageError;
        v.els.warning.classList.toggle("zs-hidden", !storageError);
        v.els.saveStatus.textContent = saveStatusText;
      }
    }

    function ensureQuestion(validClock = true) {
      const r = S.round;
      if (r.finished) return;
      if (r.results.length === 5 && (!r.current || !r.current.answered)) { finishRound(); return; }
      if (!r.current) {
        r.current = selectProblem(r.level);
        startClock(validClock);
        save();
      } else if (!r.current.answered && activeStart == null) {
        resumeClock();
      }
    }

    function syncAll() {
      pruneViews();
      for (const v of views) v.render();
    }

    function showCelebration(l) {
      pruneViews();
      for (const v of views) {
        const el = v.els.toast;
        el.textContent = "✦ Level " + l + " erreicht!";
        el.classList.remove("zs-hidden");
        clearTimeout(v.toastTimer);
        v.toastTimer = setTimeout(() => el.classList.add("zs-hidden"), 1800);
      }
    }

    function finishRound() {
      const r = S.round;
      if (r.finished) return;
      pauseClock();
      r.finished = true;
      r.current = null;
      const l = r.level, p = progress(l);
      if (l === S.unlocked && l < MAX && p.ready &&
          !S.queue.some(q => q.urgent && q.kind === "variant" && q.level === l && enabled().includes(q.p.op))) {
        S.unlocked = l + 1;
        S.celebrated = l + 1;
        r.promotion = l + 1;
      }
      save();
      if (r.promotion) showCelebration(r.promotion);
    }

    function newRound() {
      clearTimeout(navTimer);
      navTimer = null;
      S.round = {level: currentLevel(), number: (S.round.number || 1) + 1, results: [], current: null, finished: false};
      ensureQuestion(true);
      save();
      syncAll();
    }

    function nextQuestion() {
      clearTimeout(navTimer);
      navTimer = null;
      const r = S.round;
      if (!r.current?.answered) return;
      if (r.results.length >= 5) { finishRound(); newRound(); return; }
      r.current = null;
      ensureQuestion(true);
      syncAll();
    }

    function respond(x) {
      const r = S.round, p = r.current;
      if (!p || p.answered || r.finished || !p.options.includes(x)) return;
      pauseClock();
      const ms = timeValid && activeMs <= MAX_RESPONSE_MS ? Math.round(activeMs) : null;
      const ok = x === answer(p);
      const item = [p.a, p.b, p.op, x, ms, Date.now(), r.level, p.reason, [...p.options]];
      const i = S.log.push(item) - 1;
      r.results.push(i);
      p.answered = true;
      addIndex(item, i);
      if (ok) {
        S.streak++;
        S.best = Math.max(S.best, S.streak);
        if (ms != null && ms <= target(p)) {
          S.queue = S.queue.filter(q => !(q.kind === "exact" && key(q.p) === key(p) && q.level === r.level));
        }
      } else {
        S.streak = 0;
      }
      schedule(p, r.level, ok, ms);
      save();
      clearTimeout(navTimer);
      navTimer = setTimeout(() => {
        navTimer = null;
        if (anyPlayingView()) nextQuestion();
      }, ok ? 220 : 850);
      syncAll();
    }

    function download(name, data, type) {
      const b = new Blob([data], {type}), a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }

    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) pauseClock(true);
        else resumeClock();
      });
      document.addEventListener("keydown", e => {
        if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target?.tagName) || e.repeat) return;
        if (!/^[1-4]$/.test(e.key)) return;
        pruneViews();
        let activeView = null;
        for (const v of views) {
          if (v.tab !== "play") continue;
          const dialog = v.root.closest?.("dialog");
          if (dialog?.open) { activeView = v; break; }
          const rootNode = v.root.getRootNode?.();
          const activeEl = rootNode?.activeElement || document.activeElement;
          if (activeEl && v.root.contains(activeEl)) { activeView = v; break; }
        }
        if (!activeView && views.size === 1) {
          const [only] = views;
          if (only.tab === "play") activeView = only;
        }
        if (!activeView) return;
        const r = S.round;
        if (!r.finished && r.current && !r.current.answered) {
          e.preventDefault();
          respond(r.current.options[Number(e.key) - 1]);
        }
      });
    }
    if (typeof setInterval === "function") {
      setInterval(() => {
        if (!S.settings.clock) return;
        pruneViews();
        const text = S.round.current?.answered ? "" :
          (!timeValid || elapsed() > MAX_RESPONSE_MS ? "Zeit ungewertet" : (elapsed() / 1000).toFixed(1) + " s");
        for (const v of views) {
          if (v.tab === "play") v.els.clock.textContent = text;
        }
      }, 150);
    }

    const styles = `
      .zs-app{--zs-paper:#fffdf9;--zs-panel:#f4f0e8;--zs-ink:#191817;--zs-muted:#69645d;--zs-line:#d7d0c5;--zs-red:#8b2f28;--zs-green:#2f6448;--zs-gold:#a3732b;
        position:relative;color:var(--zs-ink);font:14px/1.45 "IBM Plex Sans",system-ui,-apple-system,sans-serif;border-top:1px solid var(--zs-line);white-space:normal}
      .zs-app p{white-space:normal}
      .zs-app *{box-sizing:border-box}
      .zs-app.zs-large{border:1px solid var(--zs-line);border-radius:4px;background:var(--zs-paper);margin:4px 0 18px;overflow:hidden}
      .zs-app button,.zs-app input,.zs-app select{font:inherit}
      .zs-app button{cursor:pointer;color:inherit}
      .zs-app button:focus-visible,.zs-app select:focus-visible,.zs-app input:focus-visible,.zs-app summary:focus-visible{outline:2px solid var(--zs-red);outline-offset:2px}
      .zs-app button:disabled{cursor:default}
      .zs-top{padding:8px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid var(--zs-line);background:var(--zs-panel)}
      .zs-brand{font-size:10px;font-weight:700;letter-spacing:.12em;color:var(--zs-red);text-transform:uppercase}
      .zs-tabs{display:flex;gap:3px;flex-wrap:wrap}
      .zs-tabs button{border:0;background:transparent;padding:5px 9px;border-radius:4px;font-size:12px;font-weight:600;color:var(--zs-muted)}
      .zs-tabs button:hover{color:var(--zs-ink);background:#eae3d6}
      .zs-tabs button.zs-active{background:#e6ddd0;color:var(--zs-red)}
      .zs-body{padding:14px 16px 16px}
      .zs-large .zs-body{padding:20px 22px 22px}
      .zs-body h3,.zs-body p{margin:0}
      .zs-body h3{font-size:15px;font-weight:600;margin-bottom:6px}
      .zs-sub{color:var(--zs-muted);font-size:12px;line-height:1.45;margin-top:3px}
      .zs-headrow{display:flex;justify-content:space-between;align-items:center;gap:10px}
      .zs-level{border:1px solid var(--zs-line);border-radius:6px;padding:5px 10px;text-align:right;white-space:nowrap;background:var(--zs-paper)}
      .zs-level b{display:block;color:var(--zs-red);font-size:15px;line-height:1.15}
      .zs-small{font-size:11px;color:var(--zs-muted)}
      .zs-progress{margin-top:12px}
      .zs-between{display:flex;justify-content:space-between;gap:10px;align-items:center}
      .zs-track{height:7px;background:#e6dfd2;border-radius:20px;overflow:hidden;margin-top:4px}
      .zs-fill{height:100%;background:var(--zs-red);border-radius:20px;transition:width .35s}
      .zs-round{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 9px}
      .zs-dots{display:flex;gap:6px}
      .zs-dot{display:grid;place-items:center;width:27px;height:27px;border-radius:50%;border:1px solid var(--zs-line);background:var(--zs-paper);font-size:12px;font-weight:700;color:var(--zs-muted)}
      .zs-dot.zs-now{border:2px solid var(--zs-red);color:var(--zs-red)}
      .zs-dot.zs-yes{background:var(--zs-green);border-color:var(--zs-green);color:#fff}
      .zs-dot.zs-no{background:#f4dfd8;border-color:#c99589;color:var(--zs-red)}
      .zs-problem{position:relative;display:grid;place-items:center;min-height:106px;background:var(--zs-panel);border:1px solid var(--zs-line);border-radius:6px;padding:22px 10px 16px;margin-bottom:10px}
      .zs-large .zs-problem{min-height:138px}
      .zs-eq{font:700 clamp(28px,6vw,44px)/1.12 "Source Serif 4",Georgia,serif;letter-spacing:-1px;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums}
      .zs-large .zs-eq{font-size:clamp(34px,7vw,56px)}
      .zs-eq span{color:var(--zs-red)}
      .zs-tag{position:absolute;top:7px;left:10px;font-size:10px;color:var(--zs-muted);letter-spacing:.03em}
      .zs-clock{position:absolute;top:7px;right:10px;font-size:11px;color:var(--zs-muted);font-variant-numeric:tabular-nums}
      .zs-answers{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .zs-answer{position:relative;min-height:56px;border:1px solid #bfb6a7;background:var(--zs-paper);border-radius:6px;font:700 clamp(21px,4.5vw,30px) "Source Serif 4",Georgia,serif;transition:background .12s,transform .12s;touch-action:manipulation}
      .zs-large .zs-answer{min-height:68px;font-size:clamp(24px,5vw,34px)}
      .zs-answer:not(:disabled):hover{background:#eee7db}
      .zs-answer:not(:disabled):active{transform:scale(.97)}
      .zs-answer kbd{position:absolute;top:5px;left:8px;font:11px "IBM Plex Sans",system-ui,sans-serif;color:var(--zs-muted)}
      .zs-answer.zs-correct{background:#e0ede2;border:2px solid var(--zs-green);color:var(--zs-green)}
      .zs-answer.zs-wrong{background:#f5ded7;border:2px solid var(--zs-red);color:var(--zs-red)}
      .zs-answer:disabled:not(.zs-correct):not(.zs-wrong){opacity:.5}
      .zs-foot{padding:8px 16px;background:var(--zs-panel);border-top:1px solid var(--zs-line);display:flex;gap:10px;justify-content:space-between;align-items:center;font-size:11px;color:var(--zs-muted)}
      .zs-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:12px 0}
      .zs-stat{background:var(--zs-panel);border:1px solid var(--zs-line);border-radius:6px;padding:9px 8px}
      .zs-stat b{display:block;font:700 20px "Source Serif 4",Georgia,serif;color:var(--zs-ink);font-variant-numeric:tabular-nums}
      .zs-large .zs-stat b{font-size:26px}
      .zs-stat span{font-size:11px;color:var(--zs-muted)}
      .zs-section{border-top:1px solid var(--zs-line);padding-top:13px;margin-top:14px}
      .zs-levelpath{display:flex;gap:5px;flex-wrap:wrap;margin-top:10px}
      .zs-step{border:1px solid var(--zs-line);padding:4px 8px;border-radius:5px;color:var(--zs-muted);font-size:11px}
      .zs-step.zs-current{color:var(--zs-red);border-color:var(--zs-red);font-weight:700}
      .zs-step.zs-done{color:var(--zs-green);border-color:var(--zs-green)}
      .zs-matrix{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:2px;margin:7px 0 10px}
      .zs-matrix button,.zs-matrix div{aspect-ratio:1;min-width:0;display:grid;place-items:center;border:0;border-radius:3px;padding:0;font-size:clamp(8px,1.9vw,11px);font-variant-numeric:tabular-nums}
      .zs-matrix .zs-axis{color:var(--zs-muted)}
      .zs-matrix .zs-off{background:transparent}
      .zs-matrix .zs-unknown{background:#e7e1d6;color:#766e61}
      .zs-matrix .zs-indirect{background:#e7e5d6;color:#6b6b48;border:1px dashed #aaa68a}
      .zs-matrix .zs-weak{background:#edc8ba;color:#722b21}
      .zs-matrix .zs-learning{background:#eddeb6;color:#62491a}
      .zs-matrix .zs-strong{background:#c9e0ca;color:#245b3c}
      .zs-legend{display:flex;gap:8px;flex-wrap:wrap;font-size:10px;color:var(--zs-muted)}
      .zs-legend i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:3px;vertical-align:middle}
      .zs-tablewrap{overflow-x:auto;margin-top:6px}
      .zs-app table{width:100%;border-collapse:collapse;font-size:12px;text-align:left;white-space:nowrap}
      .zs-app th,.zs-app td{padding:6px 5px;border-bottom:1px solid var(--zs-line)}
      .zs-app th{color:var(--zs-muted);font-weight:600}
      .zs-setting{display:grid;grid-template-columns:1fr minmax(95px,140px);gap:10px;align-items:center;border-bottom:1px solid var(--zs-line);padding:10px 0}
      .zs-setting label{font-weight:600;font-size:13px}
      .zs-setting p{font-size:11px;color:var(--zs-muted);margin-top:2px}
      .zs-setting select,.zs-setting input[type=number],.zs-filter{width:100%;border:1px solid #c8beae;border-radius:5px;background:var(--zs-paper);padding:6px 7px;color:var(--zs-ink);font-size:12px}
      .zs-app input[type=range]{width:100%;accent-color:var(--zs-red)}
      .zs-app input[type=checkbox]{width:18px;height:18px;accent-color:var(--zs-red);justify-self:end}
      .zs-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
      .zs-secondary{border:1px solid #bdb4a5;border-radius:5px;background:var(--zs-paper);padding:7px 11px;font-size:12px;font-weight:600}
      .zs-secondary:hover:not(:disabled){background:#eee7db}
      .zs-secondary:disabled{opacity:.45}
      .zs-notice{padding:9px 11px;border:1px solid #d5ad76;background:#fff0d6;color:#714817;border-radius:6px;margin-bottom:10px;font-size:12px}
      .zs-hidden{display:none!important}
      .zs-resultline{display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid var(--zs-line);padding:6px 2px;font-size:12px}
      .zs-app details summary{cursor:pointer;font-weight:600;color:var(--zs-red);padding:5px 0;font-size:13px}
      .zs-app details p{font-size:12px;color:var(--zs-muted);margin-top:7px;line-height:1.5}
      .zs-app a{color:var(--zs-red)}
      .zs-accent{color:var(--zs-red)}
      .zs-goodtext{color:var(--zs-green)}
      .zs-toast{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:5;pointer-events:none;background:var(--zs-green);color:#fff;padding:7px 14px;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.18);font-size:13px;font-weight:700;white-space:nowrap}
      @media(prefers-reduced-motion:reduce){.zs-app *{animation:none!important;transition:none!important}}
    `;

    function installStyles(root) {
      if (root.querySelector("style[data-arithmetic]")) return;
      const style = document.createElement("style");
      style.dataset.arithmetic = "";
      style.textContent = styles;
      (root.head || root).append(style);
    }

    function mount(section, large = false) {
      section.className = large ? "zs-app zs-large" : "zs-app";
      section.innerHTML = `
        <div class="zs-toast zs-hidden" role="status" aria-live="polite"></div>
        <header class="zs-top">
          <div class="zs-brand">Zehnersprung · Training</div>
          <nav class="zs-tabs" aria-label="Ansicht">
            <button type="button" class="zs-active" data-tab="play">Spielen</button>
            <button type="button" data-tab="stats">Analyse</button>
            <button type="button" data-tab="settings">Einstellungen</button>
          </nav>
        </header>
        <div class="zs-body">
          <div class="zs-notice zs-hidden" role="alert"></div>
          <div data-panel="play">
            <div class="zs-headrow">
              <div><p class="zs-sub zs-level-name"></p></div>
              <div class="zs-level"><span class="zs-small">LEVEL</span><b class="zs-level-badge">1</b></div>
            </div>
            <div class="zs-progress">
              <div class="zs-between"><span class="zs-small zs-progress-text">Aufstieg</span><b class="zs-small zs-progress-pct">0 %</b></div>
              <div class="zs-track" role="progressbar" aria-label="Aufstiegsfortschritt" aria-valuemin="0" aria-valuemax="100"><div class="zs-fill" style="width:0%"></div></div>
            </div>
            <div class="zs-round"><div class="zs-dots" aria-label="Fünferrunde"></div><span class="zs-small zs-round-label"></span></div>
            <div class="zs-problem"><span class="zs-tag"></span><span class="zs-clock"></span><div class="zs-eq"></div></div>
            <div class="zs-answers"></div>
          </div>
          <div data-panel="stats" class="zs-hidden">
            <div class="zs-headrow">
              <div><h3>Lernprofil</h3><p class="zs-sub">Direkte Leistungen, Transfer und Wiederholungsbedarf.</p></div>
              <select class="zs-filter zs-stat-level" style="max-width:110px" aria-label="Analyselevel"></select>
            </div>
            <div class="zs-stats-body"></div>
          </div>
          <div data-panel="settings" class="zs-hidden">
            <h3>Training einstellen</h3>
            <p class="zs-sub">Änderungen wirken auf kommende Aufgaben bzw. Runden. Deine bisherigen Ergebnisse bleiben erhalten.</p>
            <div class="zs-setting-fields"></div>
            <div class="zs-section">
              <h3>Lerndaten</h3>
              <p class="zs-sub zs-storage-info"></p>
              <div class="zs-actions">
                <button type="button" class="zs-secondary zs-export">JSON sichern</button>
                <button type="button" class="zs-secondary zs-csv">CSV-Verlauf</button>
                <button type="button" class="zs-secondary zs-import">JSON laden</button>
                <input type="file" accept=".json,application/json" class="zs-hidden zs-file">
                <button type="button" class="zs-secondary zs-accent zs-reset">Neu beginnen</button>
              </div>
            </div>
            <div class="zs-section">
              <details>
                <summary>Wie der Lernalgorithmus arbeitet</summary>
                <p>Jede Rechnung wird mit Antwort, vier Auswahlmöglichkeiten, aktiver Antwortzeit, Datum und Trainingslevel gespeichert. Das Lernmodell unterscheidet die konkrete Rechnung, ihre Einerfamilie (18 + 5, 28 + 5 …), Umkehraufgaben (23 − 5) sowie Übertragsketten. Direkte Beobachtungen zählen stärker als übertragene Evidenz. Der Transfer ist eine Modellannahme und wird durch neue Varianten geprüft.</p>
                <p>Der Startwert berücksichtigt die Größe der Ziffern, Zehnerübergänge, Subtraktion, Verdopplungen und runde Ergebnisse. Zeit und Trefferquote korrigieren diese Heuristik. Nach Fehlern werden die restlichen Aufgaben der Runde vorsichtiger gewählt. Bei Fehlern und Überschreiten der Zielzeit hat eine verwandte Aufgabe Vorrang, möglichst nach einer Zwischenaufgabe in derselben Fünferrunde. Nach Aufgabe vier kann sie direkt folgen, nach Aufgabe fünf wird sie in die nächste Runde übernommen. Die konkrete Rechnung wird zusätzlich erneut eingeplant. Bei mehreren offenen Wiederholungen werden Varianten zuerst bearbeitet. Ab Level 2 kommen gezielt mehrere Stellenübergänge hinzu.</p>
                <p>Für den Aufstieg gelten Mindestumfang, Trefferquote der letzten 20 Aufgaben, direkte Familienabdeckung sowie – ab Level 2 – sichere Kettenübergänge. Eine Familie gilt als sicher, wenn mindestens zwei verschiedene konkrete Aufgaben direkt beantwortet wurden und ihre gewichtete Leistung den eingestellten Schwellenwert erreicht. Bei automatischem Aufstieg zählt auch die schwächere der beiden Rechenarten. Die Zeit beeinflusst die Sicherheit moderat; nach verstecktem Fenster oder sehr langer Unterbrechung wird sie nicht gewertet.</p>
                <p>Quellen: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5199052/" target="_blank" rel="noopener">Arithmetic on Your Phone (2016)</a> · <a href="https://doi.org/10.1177/15291006241287726" target="_blank" rel="noopener">What the Science of Learning Teaches Us About Arithmetic Fluency (2025)</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7002335/" target="_blank" rel="noopener">Carry/borrow effects (2020)</a> · <a href="https://doi.org/10.1371/journal.pone.0353139" target="_blank" rel="noopener">Mental arithmetic across the lifespan (2026)</a>. Die konkreten Modellgewichte und Aufstiegsschwellen sind einstellbare bzw. experimentelle Designparameter.</p>
              </details>
            </div>
          </div>
        </div>
        <footer class="zs-foot"><span class="zs-save-status"></span><span>1–4 Antwort</span></footer>
      `;

      const q = sel => section.querySelector(sel);
      const els = {
        toast: q(".zs-toast"),
        warning: q(".zs-notice"),
        playPanel: q('[data-panel="play"]'),
        statsPanel: q('[data-panel="stats"]'),
        settingsPanel: q('[data-panel="settings"]'),
        levelName: q(".zs-level-name"),
        levelBadge: q(".zs-level-badge"),
        progressText: q(".zs-progress-text"),
        progressPct: q(".zs-progress-pct"),
        progressTrack: q(".zs-track"),
        progressFill: q(".zs-fill"),
        dots: q(".zs-dots"),
        roundLabel: q(".zs-round-label"),
        taskTag: q(".zs-tag"),
        clock: q(".zs-clock"),
        equation: q(".zs-eq"),
        answers: q(".zs-answers"),
        statLevel: q(".zs-stat-level"),
        statsBody: q(".zs-stats-body"),
        settingFields: q(".zs-setting-fields"),
        storageInfo: q(".zs-storage-info"),
        saveStatus: q(".zs-save-status"),
        fileInput: q(".zs-file")
      };

      const view = {
        root: section, seen: section.isConnected, els, tab: "play", statL: S.round.level,
        selectedFamily: null, historyPage: 0, historyFilter: "all", toastTimer: null,
        render() {
          els.warning.textContent = storageError;
          els.warning.classList.toggle("zs-hidden", !storageError);
          els.saveStatus.textContent = saveStatusText;
          if (view.tab === "play") renderPlay();
          else if (view.tab === "stats") renderStats();
          else renderSettings();
        }
      };

      function renderPlay() {
        const r = S.round;
        if (r.finished) { newRound(); return; }
        if (r.current?.answered && !navTimer) { nextQuestion(); return; }
        ensureQuestion(false);
        if (r.finished) { newRound(); return; }
        const l = r.level, prog = progress(l);
        els.levelName.textContent = names[l - 1] + " ± einstellig · Zehnerübergänge";
        els.levelBadge.textContent = l + (S.settings.manual ? " · frei" : " / " + MAX);
        els.progressText.textContent = l === MAX ? "Meisterschaft" : "Fortschritt in Level " + l;
        els.progressPct.textContent = prog.value + " %";
        els.progressFill.style.width = prog.value + "%";
        els.progressTrack.setAttribute("aria-valuenow", prog.value);

        const p = r.current;
        if (!p) return;
        els.roundLabel.textContent = "Runde " + r.number + " · " + Math.min(5, r.results.length + (p.answered ? 0 : 1)) + "/5";
        els.dots.innerHTML = Array.from({length: 5}, (_, i) => {
          const ix = r.results[i], x = ix === undefined ? null : S.log[ix];
          const ok = x && x[3] === answer({a: x[0], b: x[1], op: x[2]});
          return `<div class="zs-dot ${x ? (ok ? "zs-yes" : "zs-no") : i === r.results.length ? "zs-now" : ""}" aria-label="Aufgabe ${i + 1}${x ? (ok ? ", richtig" : ", falsch") : ""}">${x ? (ok ? "✓" : "×") : i + 1}</div>`;
        }).join("");
        els.equation.innerHTML = `${p.a} ${p.op === "-" ? "−" : "+"} ${p.b} <span>= ${p.answered ? answer(p) : "?"}</span>`;
        els.taskTag.textContent = p.reason + (carries(p) > 1 ? " · " + carries(p) + " Stellen" : "");
        els.clock.classList.toggle("zs-hidden", !S.settings.clock);
        const last = p.answered ? S.log[r.results[r.results.length - 1]] : null;
        els.answers.innerHTML = p.options.map((x, i) =>
          `<button type="button" class="zs-answer ${last ? (x === answer(p) ? "zs-correct" : x === last[3] ? "zs-wrong" : "") : ""}" data-answer="${x}" ${last ? "disabled" : ""}><kbd>${i + 1}</kbd>${x}</button>`
        ).join("");
        for (const b of els.answers.children) {
          b.onclick = () => respond(Number(b.dataset.answer));
        }
        if (!last) resumeClock();
      }

      function renderFamily() {
        const el = els.statsBody.querySelector(".zs-family-details");
        if (!el) return;
        const f = families.find(x => x.k === view.selectedFamily);
        if (!f) { el.innerHTML = ""; return; }
        const a = index.lf.get(view.statL + "/" + f.k);
        const ex = problemFor(f, view.statL, false);
        const est = estimate(ex, view.statL);
        const matches = [...index.exact.entries()].filter(([k]) => {
          const [op, n, b] = k.split(":");
          return op === f.op && Number(n) % 10 === f.u && Number(b) === f.b && String(n).length === view.statL + 1;
        }).sort((x, y) => quality(x[1]) - quality(y[1]));
        el.innerHTML = `<div class="zs-section"><h3>Familie …${f.u} ${f.op} ${f.b}</h3><p class="zs-sub">${a ? `${a.n} direkte Versuche · ${a.variants.size} verschiedene Rechnungen · ${pct(a.ok / a.n)} korrekt · ${pct(quality(a))} gewichtete Leistung` : "Bisher keine direkte Beobachtung in diesem Level."} Modellschätzung für ${ex.a} ${ex.op} ${ex.b}: ${pct(est.p)} Trefferwahrscheinlichkeit (heuristisch).</p>${matches.length ? `<div class="zs-tablewrap"><table><thead><tr><th>Rechnung</th><th>Richtig/Versuche</th><th>Median</th></tr></thead><tbody>${matches.map(([k, v]) => { const [op, n, b] = k.split(":"); return `<tr><td>${n} ${op} ${b}</td><td>${v.ok}/${v.n}</td><td>${fmt(median(v.ms))}</td></tr>`; }).join("")}</tbody></table></div>` : ""}</div>`;
      }

      function renderHistory() {
        const host = els.statsBody.querySelector(".zs-history-body");
        if (!host) return;
        const rows = S.log.filter(r => r[6] === view.statL).filter(r =>
          view.historyFilter === "all" || (view.historyFilter === "wrong"
            ? r[3] !== answer({a: r[0], b: r[1], op: r[2]})
            : isSlow({a: r[0], b: r[1], op: r[2]}, r[4]))
        ).reverse();
        const pages = Math.max(1, Math.ceil(rows.length / 20));
        view.historyPage = clamp(view.historyPage, 0, pages - 1);
        const batch = rows.slice(view.historyPage * 20, view.historyPage * 20 + 20);
        host.innerHTML = batch.length
          ? `<div class="zs-tablewrap"><table><thead><tr><th>Rechnung</th><th>Antwort</th><th>Zeit</th><th>Datum</th></tr></thead><tbody>${batch.map(r => { const y = r[3] === answer({a: r[0], b: r[1], op: r[2]}); return `<tr><td>${r[0]} ${r[2]} ${r[1]}</td><td class="${y ? "zs-goodtext" : "zs-accent"}">${y ? "✓" : "×"} ${r[3]}</td><td>${fmt(r[4])}</td><td>${new Date(r[5]).toLocaleDateString("de-DE")}</td></tr>`; }).join("")}</tbody></table></div><div class="zs-between" style="margin-top:8px"><button type="button" class="zs-secondary zs-prev-hist" ${view.historyPage === 0 ? "disabled" : ""}>Zurück</button><span class="zs-small">${view.historyPage + 1}/${pages} · ${rows.length}</span><button type="button" class="zs-secondary zs-next-hist" ${view.historyPage === pages - 1 ? "disabled" : ""}>Weiter</button></div>`
          : '<p class="zs-sub">Keine passenden Antworten gespeichert.</p>';
        const prev = host.querySelector(".zs-prev-hist"), next = host.querySelector(".zs-next-hist");
        if (prev) prev.onclick = () => { view.historyPage--; renderHistory(); };
        if (next) next.onclick = () => { view.historyPage++; renderHistory(); };
      }

      function renderStats() {
        const l = view.statL, p = progress(l);
        const rows = S.log.filter(r => r[6] === l);
        const ok = rows.filter(r => r[3] === answer({a: r[0], b: r[1], op: r[2]}));
        const med = median(ok.map(r => r[4]).filter(x => x != null));
        els.statLevel.innerHTML = names.map((n, i) => `<option value="${i + 1}" ${l === i + 1 ? "selected" : ""}>Level ${i + 1}</option>`).join("");
        let html = `<div class="zs-stats"><div class="zs-stat"><b>${rows.length}</b><span>Antworten</span></div><div class="zs-stat"><b>${rows.length ? pct(ok.length / rows.length) : "–"}</b><span>Trefferquote</span></div><div class="zs-stat"><b>${fmt(med)}</b><span>Median korrekt</span></div></div><h3>Aufstiegskriterien · ${p.value} %</h3><div class="zs-levelpath">${names.map((n, i) => `<span class="zs-step ${i + 1 === l ? "zs-current" : i + 1 < S.unlocked ? "zs-done" : ""}">${i + 1 < S.unlocked ? "✓ " : ""}${i + 1} · ${i + 2} Stellen ${i + 1 > S.unlocked ? "🔒" : ""}</span>`).join("")}</div><div class="zs-section"><div class="zs-resultline"><span>Übungsumfang</span><b>${p.total} / ${S.settings.minTrials}</b></div><div class="zs-resultline"><span>Letzte ${p.recent} von 20 · Trefferquote</span><b>${p.recent ? pct(p.acc) : "–"} / ${S.settings.accuracy} %</b></div>${p.counts.map(c => `<div class="zs-resultline"><span>${c.op === "+" ? "Addition" : "Subtraktion"} · sichere Familien</span><b>${c.secure}/${c.total} · Ziel ${S.settings.coverage} %</b></div>`).join("")}${l >= 2 ? `<div class="zs-resultline"><span>Kettenübergänge · Zielerfüllung</span><b>${pct(p.chain)}</b></div>` : ""}</div><div class="zs-section"><h3>Einerfamilien</h3><p class="zs-sub">Zeile: letzte Ziffer der ersten Zahl. Spalte: zweite Zahl. Tippe auf eine Zelle für Details. Jede Rechenart umfasst 45 Familien.</p>`;
        for (const op of ["+", "-"]) {
          html += `<h3 style="margin-top:12px">${op === "+" ? "Addition +" : "Subtraktion −"}</h3><div class="zs-matrix"><div class="zs-axis">${op === "+" ? "+" : "−"}</div>${Array.from({length: 9}, (_, i) => `<div class="zs-axis">${i + 1}</div>`).join("")}`;
          for (let u = 0; u <= 9; u++) {
            html += `<div class="zs-axis">${u}</div>`;
            for (let b = 1; b <= 9; b++) {
              const f = families.find(x => x.op === op && x.u === u && x.b === b);
              if (!f) { html += '<div class="zs-off"></div>'; continue; }
              const a = index.lf.get(l + "/" + f.k);
              const sample = problemFor(f, l, false), est = estimate(sample, l);
              const known = !!index.fam.get(f.k) || inverse(sample).some(k => index.fam.has(k)) || (op === "+" && index.fam.has("+:" + b + ":" + u));
              const c = a ? (a.variants.size >= 2 && quality(a) >= S.settings.mastery / 100 ? "zs-strong" : quality(a) < .62 ? "zs-weak" : "zs-learning") : known && S.settings.transfer > 0 ? "zs-indirect" : "zs-unknown";
              const text = a ? Math.round(quality(a) * 100) : known && S.settings.transfer > 0 ? "~" + Math.round(est.q * 100) : "·";
              html += `<button type="button" class="${c}" data-family="${f.k}" aria-label="${u} ${op} ${b}, ${a ? a.n + " Antworten" : known ? "indirekte Evidenz" : "ungetestet"}">${text}</button>`;
            }
          }
          html += "</div>";
        }
        html += `<div class="zs-legend"><span><i style="background:#e7e1d6"></i>Ungetestet</span><span><i style="background:#e7e5d6;border:1px dashed #aaa68a"></i>Transfer ~</span><span><i style="background:#edc8ba"></i>Unsicher</span><span><i style="background:#eddeb6"></i>Im Aufbau</span><span><i style="background:#c9e0ca"></i>Sicher</span></div><div class="zs-family-details"></div></div><div class="zs-section"><h3>Schwerpunkte</h3>`;
        const weak = families.map(f => ({f, a: index.lf.get(l + "/" + f.k)})).filter(x => x.a && quality(x.a) < S.settings.mastery / 100).sort((a, b) => quality(a.a) - quality(b.a)).slice(0, 8);
        html += weak.length
          ? `<div class="zs-tablewrap"><table><thead><tr><th>Aufgabenfamilie</th><th>Leistung</th><th>Versuche</th><th>Median</th></tr></thead><tbody>${weak.map(({f, a}) => `<tr><td>${10 + f.u} ${f.op} ${f.b} · …</td><td>${pct(quality(a))}</td><td>${a.n}</td><td>${fmt(median(a.ms))}</td></tr>`).join("")}</tbody></table></div>`
          : '<p class="zs-sub">Hier erscheinen die Familien mit dem größten Übungsbedarf.</p>';
        html += `</div><div class="zs-section"><div class="zs-between"><h3>Alle Rechnungen</h3><select class="zs-filter zs-hist-filter" style="max-width:130px"><option value="all">Alle</option><option value="wrong">Fehler</option><option value="slow">Langsam</option></select></div><p class="zs-sub">Vollständiger Antwortverlauf für dieses Level. Export für sämtliche Level in den Einstellungen.</p><div class="zs-history-body"></div></div>`;
        els.statsBody.innerHTML = html;
        for (const b of els.statsBody.querySelectorAll("[data-family]")) {
          b.onclick = () => { view.selectedFamily = b.dataset.family; renderFamily(); };
        }
        const hf = els.statsBody.querySelector(".zs-hist-filter");
        hf.value = view.historyFilter;
        hf.onchange = e => { view.historyFilter = e.target.value; view.historyPage = 0; renderHistory(); };
        renderFamily();
        renderHistory();
      }

      function renderSettings() {
        els.settingFields.innerHTML = fields.map(([k, title, desc, type, arg, max, step]) => {
          const v = S.settings[k];
          const control = type === "select"
            ? `<select data-set="${k}">${arg.map(([val, txt]) => `<option value="${val}" ${String(val) === String(v) ? "selected" : ""}>${txt}</option>`).join("")}</select>`
            : type === "checkbox"
              ? `<input data-set="${k}" type="checkbox" ${v ? "checked" : ""}>`
              : type === "range"
                ? `<div><div class="zs-small" style="text-align:right" data-val="${k}">${v} %</div><input data-set="${k}" type="range" min="${arg}" max="${max}" step="${step}" value="${v}"></div>`
                : `<input data-set="${k}" type="number" min="${arg}" max="${max}" step="${step}" value="${v}">`;
          return `<div class="zs-setting"><div><label>${title}</label><p>${desc}</p></div>${control}</div>`;
        }).join("");
        for (const [k, , , type, arg, max] of fields) {
          const el = els.settingFields.querySelector(`[data-set="${k}"]`);
          if (type === "range") {
            const valEl = els.settingFields.querySelector(`[data-val="${k}"]`);
            el.oninput = () => { valEl.textContent = el.value + " %"; };
          }
          el.onchange = () => {
            let v = type === "checkbox" ? el.checked : k === "mode" ? el.value : Number(el.value);
            if (type === "number") {
              if (!Number.isFinite(v)) v = defaults[k];
              v = clamp(v, arg, max);
              el.value = v;
            }
            S.settings[k] = v;
            if (["target", "speedWeight"].includes(k)) rebuild();
            save();
            if ((k === "manual" || k === "mode") && S.round.results.length === 0 && !S.round.finished) {
              S.round.level = currentLevel();
              S.round.current = null;
              startClock(true);
              save();
            }
            syncAll();
            if (k === "manual" || k === "mode") {
              els.storageInfo.textContent = "Neue Trainingsauswahl ab der nächsten Runde. " + S.log.length + " Antworten gespeichert.";
            }
          };
        }
        els.storageInfo.textContent = S.log.length + " Antworten · " + index.exact.size + " verschiedene Rechnungen · " + S.queue.length + " geplante Wiederholungen. Daten bleiben im Browserprofil; eine JSON-Sicherung ermöglicht den Gerätewechsel.";
      }

      els.statLevel.onchange = e => {
        view.statL = Number(e.target.value);
        view.selectedFamily = null;
        view.historyPage = 0;
        renderStats();
      };

      q(".zs-export").onclick = () => download("zehnersprung-lerndaten.json", JSON.stringify(S, null, 2), "application/json");
      q(".zs-csv").onclick = () => download(
        "zehnersprung-verlauf.csv",
        "\ufeffDatum;Level;Erste Zahl;Operation;Zweite Zahl;Antwort;Richtig;Zeit_ms;Grund;Optionen\r\n" +
        S.log.map(r => [
          new Date(r[5]).toISOString(), r[6], r[0], r[2], r[1], r[3],
          +(r[3] === answer({a: r[0], b: r[1], op: r[2]})),
          r[4] ?? "", String(r[7] || "").replace(/[;\r\n]/g, " "),
          Array.isArray(r[8]) ? r[8].join("|") : ""
        ].join(";")).join("\r\n"),
        "text/csv;charset=utf-8"
      );
      q(".zs-import").onclick = () => els.fileInput.click();
      els.fileInput.onchange = async e => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          const x = JSON.parse(await file.text());
          if (!valid(x)) throw Error("Das Dateiformat passt nicht.");
          if (!confirm("Diese Sicherung mit " + x.log.length + " Antworten laden? Die aktuellen Lerndaten werden ersetzt.")) return;
          clearTimeout(navTimer);
          navTimer = null;
          pauseClock();
          S = normalize(x);
          rebuild();
          activeMs = 0; timeValid = false;
          save();
          syncAll();
        } catch (err) {
          alert("Import fehlgeschlagen: " + err.message);
        } finally {
          e.target.value = "";
        }
      };
      q(".zs-reset").onclick = () => {
        if (!confirm("Alle Lerndaten und Einstellungen löschen? Sichere sie vorher als JSON, falls du sie behalten möchtest.")) return;
        clearTimeout(navTimer);
        navTimer = null;
        pauseClock();
        S = fresh();
        rebuild();
        activeMs = 0; timeValid = true;
        save();
        syncAll();
      };

      for (const b of section.querySelectorAll(".zs-tabs [data-tab]")) {
        b.onclick = () => {
          const next = b.dataset.tab;
          if (view.tab === next) return;
          if (view.tab === "play") pauseClock(true);
          view.tab = next;
          for (const btn of section.querySelectorAll(".zs-tabs [data-tab]")) {
            btn.classList.toggle("zs-active", btn.dataset.tab === next);
          }
          els.playPanel.classList.toggle("zs-hidden", next !== "play");
          els.statsPanel.classList.toggle("zs-hidden", next !== "stats");
          els.settingsPanel.classList.toggle("zs-hidden", next !== "settings");
          if (next === "stats") { view.statL = S.round.level; view.selectedFamily = null; view.historyPage = 0; }
          view.render();
          if (next === "play") resumeClock();
        };
      }

      views.add(view);
      view.render();
    }

    return {installStyles, mount};
  })();

  function installArithmeticStyles(root) { ZS.installStyles(root); }
  function arithmeticExercise() { return (section, large) => ZS.mount(section, large); }

  // =========================================================================
  // Hauptstädte-Quiz (Land anzeigen, per Klick auflösen, weiter zum nächsten)
  // =========================================================================
  const CAPITALS = [
    ["Afghanistan", "Kabul"], ["Ägypten", "Kairo"], ["Albanien", "Tirana"], ["Algerien", "Algier"],
    ["Andorra", "Andorra la Vella"], ["Angola", "Luanda"], ["Antigua und Barbuda", "Saint John’s"],
    ["Äquatorialguinea", "Malabo"], ["Argentinien", "Buenos Aires"], ["Armenien", "Jerewan"],
    ["Aserbaidschan", "Baku"], ["Äthiopien", "Addis Abeba"], ["Australien", "Canberra"],
    ["Bahamas", "Nassau"], ["Bahrain", "Manama"], ["Bangladesch", "Dhaka"], ["Barbados", "Bridgetown"],
    ["Belarus", "Minsk"], ["Belgien", "Brüssel"], ["Belize", "Belmopan"], ["Benin", "Porto-Novo"],
    ["Bhutan", "Thimphu"], ["Bolivien", "Sucre (Verfassung) / La Paz (Regierungssitz)"],
    ["Bosnien und Herzegowina", "Sarajevo"], ["Botswana", "Gaborone"], ["Brasilien", "Brasília"],
    ["Brunei", "Bandar Seri Begawan"], ["Bulgarien", "Sofia"], ["Burkina Faso", "Ouagadougou"],
    ["Burundi", "Gitega"], ["Chile", "Santiago de Chile"], ["Volksrepublik China", "Peking"],
    ["Costa Rica", "San José"], ["Dänemark", "Kopenhagen"], ["Deutschland", "Berlin"],
    ["Dominica", "Roseau"], ["Dominikanische Republik", "Santo Domingo"], ["Dschibuti", "Dschibuti"],
    ["Ecuador", "Quito"], ["El Salvador", "San Salvador"], ["Elfenbeinküste", "Yamoussoukro"],
    ["Eritrea", "Asmara"], ["Estland", "Tallinn"], ["Eswatini", "Mbabane"], ["Fidschi", "Suva"],
    ["Finnland", "Helsinki"], ["Frankreich", "Paris"], ["Gabun", "Libreville"], ["Gambia", "Banjul"],
    ["Georgien", "Tiflis"], ["Ghana", "Accra"], ["Grenada", "St. George’s"], ["Griechenland", "Athen"],
    ["Guatemala", "Guatemala-Stadt"], ["Guinea", "Conakry"], ["Guinea-Bissau", "Bissau"],
    ["Guyana", "Georgetown"], ["Haiti", "Port-au-Prince"], ["Honduras", "Tegucigalpa"],
    ["Indien", "Neu-Delhi"], ["Indonesien", "Jakarta"], ["Irak", "Bagdad"], ["Iran", "Teheran"],
    ["Irland", "Dublin"], ["Island", "Reykjavík"], ["Israel", "Jerusalem"], ["Italien", "Rom"],
    ["Jamaika", "Kingston"], ["Japan", "Tokio"], ["Jemen", "Sanaa"], ["Jordanien", "Amman"],
    ["Kambodscha", "Phnom Penh"], ["Kamerun", "Yaoundé"], ["Kanada", "Ottawa"], ["Kap Verde", "Praia"],
    ["Kasachstan", "Astana"], ["Katar", "Doha"], ["Kenia", "Nairobi"], ["Kirgisistan", "Bischkek"],
    ["Kiribati", "South Tarawa"], ["Kolumbien", "Bogotá"], ["Komoren", "Moroni"],
    ["Demokratische Republik Kongo", "Kinshasa"], ["Republik Kongo", "Brazzaville"],
    ["Kosovo", "Pristina"], ["Kroatien", "Zagreb"], ["Kuba", "Havanna"], ["Kuwait", "Kuwait-Stadt"],
    ["Laos", "Vientiane"], ["Lesotho", "Maseru"], ["Lettland", "Riga"], ["Libanon", "Beirut"],
    ["Liberia", "Monrovia"], ["Libyen", "Tripolis"], ["Liechtenstein", "Vaduz"], ["Litauen", "Vilnius"],
    ["Luxemburg", "Luxemburg"], ["Madagaskar", "Antananarivo"], ["Malawi", "Lilongwe"],
    ["Malaysia", "Kuala Lumpur"], ["Malediven", "Malé"], ["Mali", "Bamako"], ["Malta", "Valletta"],
    ["Marokko", "Rabat"], ["Marshallinseln", "Majuro"], ["Mauretanien", "Nouakchott"],
    ["Mauritius", "Port Louis"], ["Mexiko", "Mexiko-Stadt"], ["Mikronesien", "Palikir"],
    ["Moldau", "Chișinău"], ["Monaco", "Monaco"], ["Mongolei", "Ulaanbaatar"],
    ["Montenegro", "Podgorica"], ["Mosambik", "Maputo"], ["Myanmar", "Naypyidaw"],
    ["Namibia", "Windhoek"], ["Nauru", "Yaren (De-facto-Hauptstadt)"], ["Nepal", "Kathmandu"],
    ["Neuseeland", "Wellington"], ["Nicaragua", "Managua"], ["Niederlande", "Amsterdam"],
    ["Niger", "Niamey"], ["Nigeria", "Abuja"], ["Nordkorea", "Pjöngjang"], ["Nordmazedonien", "Skopje"],
    ["Norwegen", "Oslo"], ["Oman", "Maskat"], ["Österreich", "Wien"], ["Osttimor", "Dili"],
    ["Pakistan", "Islamabad"], ["Palau", "Ngerulmud"], ["Panama", "Panama-Stadt"],
    ["Papua-Neuguinea", "Port Moresby"], ["Paraguay", "Asunción"], ["Peru", "Lima"],
    ["Philippinen", "Manila"], ["Polen", "Warschau"], ["Portugal", "Lissabon"], ["Ruanda", "Kigali"],
    ["Rumänien", "Bukarest"], ["Russland", "Moskau"], ["Salomonen", "Honiara"], ["Sambia", "Lusaka"],
    ["Samoa", "Apia"], ["San Marino", "San Marino"], ["São Tomé und Príncipe", "São Tomé"],
    ["Saudi-Arabien", "Riad"], ["Schweden", "Stockholm"], ["Schweiz", "Bern"], ["Senegal", "Dakar"],
    ["Serbien", "Belgrad"], ["Seychellen", "Victoria"], ["Sierra Leone", "Freetown"],
    ["Simbabwe", "Harare"], ["Singapur", "Singapur"], ["Slowakei", "Bratislava"],
    ["Slowenien", "Ljubljana"], ["Somalia", "Mogadischu"], ["Spanien", "Madrid"],
    ["Sri Lanka", "Sri Jayewardenepura Kotte"], ["St. Kitts und Nevis", "Basseterre"],
    ["St. Lucia", "Castries"], ["St. Vincent und die Grenadinen", "Kingstown"],
    ["Südafrika", "Pretoria, Kapstadt und Bloemfontein"], ["Sudan", "Khartum"], ["Südkorea", "Seoul"],
    ["Südsudan", "Juba"], ["Suriname", "Paramaribo"], ["Syrien", "Damaskus"],
    ["Tadschikistan", "Duschanbe"], ["Tansania", "Dodoma"], ["Thailand", "Bangkok"], ["Togo", "Lomé"],
    ["Tonga", "Nukuʻalofa"], ["Trinidad und Tobago", "Port of Spain"], ["Tschad", "N’Djamena"],
    ["Tschechien", "Prag"], ["Tunesien", "Tunis"], ["Türkei", "Ankara"], ["Turkmenistan", "Aşgabat"],
    ["Tuvalu", "Funafuti"], ["Uganda", "Kampala"], ["Ukraine", "Kiew"], ["Ungarn", "Budapest"],
    ["Uruguay", "Montevideo"], ["Usbekistan", "Taschkent"], ["Vanuatu", "Port Vila"],
    ["Vatikanstadt", "Vatikanstadt"], ["Venezuela", "Caracas"], ["Vereinigte Arabische Emirate", "Abu Dhabi"],
    ["Vereinigte Staaten", "Washington, D.C."], ["Vereinigtes Königreich", "London"],
    ["Vietnam", "Hanoi"], ["Zentralafrikanische Republik", "Bangui"], ["Zypern", "Nikosia"]
  ];
  const nextCapitalIndex = deck(CAPITALS.length, "capitals-v1");

  function installCapitalsStyles(root) {
    if (root.querySelector("style[data-capitals]")) return;
    const style = document.createElement("style");
    style.dataset.capitals = "";
    style.textContent = `
      .cq-box{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;
        min-height:98px;margin:0 0 14px;padding:16px 14px;border:1px solid var(--hq-line);background:#f7f3ec;text-align:center}
      .cq-country{font:600 clamp(21px,4.5vw,30px)/1.2 "Source Serif 4",Georgia,serif;color:var(--hq-ink)}
      .cq-answer{font:600 clamp(16px,3.4vw,22px)/1.25 "IBM Plex Sans",Arial,sans-serif;color:var(--hq-accent)}
      .cq-hidden{color:var(--hq-muted);font-weight:500}
    `;
    (root.head || root).append(style);
  }

  function capitalsExercise() {
    let entry = CAPITALS[nextCapitalIndex()];
    let revealed = false;
    const views = new Map();
    function updateViews() {
      for (const [view, redraw] of views) {
        if (view.isConnected) redraw();
        else views.delete(view);
      }
    }
    function nextCountry() {
      entry = CAPITALS[nextCapitalIndex()];
      revealed = false;
      updateViews();
    }
    return (section, large) => {
      section.className = large ? "hq-player hq-large" : "hq-player";
      const box = document.createElement("output");
      box.className = "cq-box";
      box.setAttribute("aria-live", "polite");
      box.setAttribute("aria-atomic", "true");
      const country = document.createElement("span");
      country.className = "cq-country";
      const answerEl = document.createElement("span");
      answerEl.className = "cq-answer";
      box.append(country, answerEl);

      const controls = document.createElement("div");
      controls.className = "hq-actions";
      const reveal = document.createElement("button");
      reveal.type = "button";
      reveal.className = "hq-reveal";
      reveal.addEventListener("click", () => { revealed = !revealed; updateViews(); });
      const next = document.createElement("button");
      next.type = "button";
      next.textContent = "Nächstes Land";
      next.addEventListener("click", nextCountry);
      controls.append(reveal, next);
      section.append(box, controls);

      function redraw() {
        country.textContent = entry[0];
        answerEl.textContent = revealed ? entry[1] : "Hauptstadt: ?";
        answerEl.classList.toggle("cq-hidden", !revealed);
        reveal.textContent = revealed ? "Antwort verbergen" : "Auflösen";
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


  // =========================================================================
  // Intervalltrainer (Gehörbildung · Original-Lernmodell + Klaviertastatur)
  // =========================================================================
  const IT = (() => {
'use strict';

    const ROUND_SIZE = 5;
    const PAIR_EXTRA_SEC = .085; // Extra time on the first note only.
    const TUNING_TOLERANCE = 42;
    const TONALITY = { id: 'C-major', tonic: 60, degrees: [0, 2, 4, 5, 7, 9, 11] };
    const TARGET_RANGE = { low: 53, high: 84 };
    const LIMITS = { low: 45, high: 84 };
    function germanNote(midi, spoken = false) {
      const n = Math.round(midi);
      const octave = Math.floor(n / 12) - 4;
      const name = ['c','cis','d','es','e','f','fis','g','as','a','b','h'][mod(n,12)];
      if (spoken && octave >= -1 && octave <= 3)
        return ['großes','kleines','eingestrichenes','zweigestrichenes','dreigestrichenes'][octave + 1] + ' ' + name;
      return octave < 0 ? name.toUpperCase() + '͵'.repeat(-1 - octave) :
        name + (['','′','″','‴'][octave] ?? '′'.repeat(octave));
    }
    function englishNote(midi) {
      const n = Math.round(midi);
      const octave = Math.floor(n / 12) - 1;
      const name = ['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'][mod(n, 12)];
      return name + octave;
    }
    const INPUT_RANGE = { low: 48, high: 1850 };
    const INTERVAL_FAMILIES = ['Sekunde', 'Terz', 'Quarte', 'Quinte', 'Sexte', 'Septime', 'Oktave', 'None', 'Dezime'];
    const MAJOR_OR_PERFECT_SPANS = [2, 4, 5, 7, 9, 11, 12, 14, 16];
    const MEMORY_TYPES = ['intervals', 'directions', 'degrees', 'contexts'];
    const CHROMATIC_MEMORY_TYPES = ['intervals', 'directions', 'regimes', 'relDegrees', 'surface'];
    const CHROMATIC_REGIMES = ['anchored', 'inflected', 'alien', 'floating'];
    const CHROMATIC_ERROR_TYPES = ['tonal_pull', 'interval_confusion', 'register_error'];
    const CHROMATIC_SURFACES = ['ww', 'wb', 'bw', 'bb'];
    const CHROMATIC_INTERVAL_NAMES_DE = [
      'Kleine Sekunde', 'Große Sekunde', 'Kleine Terz', 'Große Terz',
      'Reine Quarte', 'Tritonus', 'Reine Quinte', 'Kleine Sexte',
      'Große Sexte', 'Kleine Septime', 'Große Septime', 'Oktave',
      'Kleine None', 'Große None', 'Kleine Dezime', 'Große Dezime',
    ];
    const NATURAL_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);
    const AUTO_TIMBRE = 'auto';
    const TIMBRES = ['pure', 'felt', 'bell', 'wood'];
    const PROFILE_STORAGE = 'intervalltrainer.profile.v5';
    const LEGACY_PROFILE_STORAGES = ['intervalltrainer.profile.v4', 'intervalltrainer.profile.v3', 'intervalltrainer.profile.v2', 'intervalltrainer.profile.v1'];

    // The teacher judges every interval quality separately for each direction.
    const SKILL_HISTORY = 10;
    const SKILL_READY = { attempts: 3, recent: 5, accuracy: .8 };
    // Coverage and direction checks guard against passing on a short streak.
    const STAGE_WINDOW = 30;
    const NEW_WINDOW = 10;
    const ADVANCE_ACCURACY = .85;
    const MIN_STAGE_ATTEMPTS = 10;
    // Persistent trouble leads back to the previous stage.
    const RETREAT = { attempts: 12, accuracy: .6, newAttempts: 8, newAccuracy: .5 };
    const ACCURACY_MILESTONE = .9;
    const MILESTONE_ATTEMPTS = 8;
    const FULL_ACCURACY = .95;
    const FULL_ATTEMPTS = 5;
    const ASSISTED = .5;
    const BOOST_ROUNDS = 10;
    const BOOST_MEMORY_WEIGHT = .35;
    const BOOST_SKILL_BATCH = 4;
    const RECENT_REPEAT_MEMORY_WEIGHT = .2;
    const POST_ERROR_MISS_MEMORY_WEIGHT = .25;

    const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
    const mod = (value, divisor) => ((value % divisor) + divisor) % divisor;
    const midiToHz = (midi) => 440 * 2 ** ((midi - 69) / 12);
    const hzToMidi = (hz) => 69 + 12 * Math.log2(hz / 440);
    const mean = (values) => values.length ? values.reduce((total, value) => total + value, 0) / values.length : 0;

    function makeScale(tonality, range) {
      const notes = [];
      for (let midi = range.low; midi <= range.high; midi++) {
        const degree = tonality.degrees.indexOf(mod(midi - tonality.tonic, 12));
        if (degree >= 0) notes.push({ midi, degree, index: notes.length });
      }
      return notes;
    }

    const SCALE = makeScale(TONALITY, LIMITS);
    const FIRST_NOTE = SCALE.find((note) => note.midi === TONALITY.tonic);

    function makeInterval(from, to, previous, tonality = TONALITY) {
      const delta = to.midi - from.midi;
      const span = Math.abs(delta);
      const steps = Math.abs(to.index - from.index);
      const direction = delta > 0 ? 'up' : 'down';
      const interval = `${steps}:${span}`;
      const degrees = `${tonality.id}:${from.degree}>${to.degree}:${direction}:${interval}`;
      return {
        from, to, previous, span, steps, direction,
        position: 'diatonic:' + tonality.id + ':' + from.midi + '>' + to.midi,
        pair: steps + ':' + [from.degree, to.degree].sort().join('-'),
        keys: {
          intervals: interval,
          directions: `${interval}:${direction}`,
          degrees,
          contexts: previous ? `${previous.degree}>${degrees}` : null,
        },
      };
    }

    const INTERVALS_FROM_NOTE = new Map(SCALE.map((from) => [from,
      SCALE.filter((to) => to !== from && Math.abs(to.index - from.index) <= INTERVAL_FAMILIES.length && Math.abs(to.midi - from.midi) <= 16)
        .map((to) => makeInterval(from, to)),
    ]));
    const ALL_INTERVALS = [...INTERVALS_FROM_NOTE.values()].flat();
    const INTERVAL_KEYS = [...new Set(ALL_INTERVALS.map((interval) => interval.keys.intervals))];
    const SKILL_KEYS = [...new Set(ALL_INTERVALS.map((interval) => interval.keys.directions))];

    // ── Chromatic 12-TET Scale, Intervals & Dynamic Tonal Context Model ──
    const CHROMATIC_SCALE = [];
    for (let midi = LIMITS.low; midi <= LIMITS.high; midi++) {
      const pc = mod(midi, 12);
      CHROMATIC_SCALE.push({ midi, pc, degree: pc, index: CHROMATIC_SCALE.length, natural: NATURAL_PCS.has(pc) });
    }
    const CHROMATIC_BY_MIDI = new Map(CHROMATIC_SCALE.map((n) => [n.midi, n]));
    const DIATONIC_BY_MIDI = new Map(SCALE.map((n) => [n.midi, n]));

    // Krumhansl & Kessler (1982) perceptual key profiles (standardized zero-mean unit-norm)
    const KK_RAW = {
      maj: [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88],
      min: [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17],
    };
    const KEY_DIATONIC_SETS = {
      maj: [true, false, true, false, true, true, false, true, false, true, false, true],
      min: [true, false, true, true, false, true, false, true, true, false, true, false],
    };
    const FIFTH_POS = [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5]; // C=0, G=1, ..., F=11
    const TONAL_KEYS = [];
    for (const mode of ['maj', 'min']) {
      const raw = KK_RAW[mode];
      const avg = mean(raw);
      const norm = Math.hypot(...raw.map((x) => x - avg)) || 1;
      const std = raw.map((x) => (x - avg) / norm);
      for (let tonic = 0; tonic < 12; tonic++) {
        const profileVec = new Float64Array(12);
        for (let pc = 0; pc < 12; pc++) profileVec[pc] = std[mod(pc - tonic, 12)];
        const sigPos = FIFTH_POS[mode === 'maj' ? tonic : mod(tonic + 3, 12)];
        TONAL_KEYS.push({ id: TONAL_KEYS.length, tonic, mode, profileVec, sigPos, raw });
      }
    }
    const KEY_DISTANCE = TONAL_KEYS.map((a) => TONAL_KEYS.map((b) => {
      if (a.id === b.id) return 0;
      if (a.tonic === b.tonic && a.mode !== b.mode) return 0.8; // parallel major/minor
      const sd = Math.abs(a.sigPos - b.sigPos);
      const sigDist = Math.min(sd, 12 - sd);
      if (sigDist === 0 && a.mode !== b.mode) return 0.6; // relative major/minor
      return sigDist + (a.mode !== b.mode ? 0.5 : 0);
    }));
    const TONAL_CLARITY_THRESHOLD = 0.35;
    const LN_24 = Math.log(24);

    function isDiatonicInKey(pc, tonic, mode) {
      return KEY_DIATONIC_SETS[mode][mod(pc - tonic, 12)];
    }
    function keyToneStability(pc, tonic, mode) {
      return KK_RAW[mode][mod(pc - tonic, 12)];
    }

    // Two-timescale decaying pitch-class memory + Bayesian circle-of-fifths key hysteresis
    class TonalContext {
      constructor() {
        this.short = new Float64Array(12);
        this.long = new Float64Array(12);
        this.lastMidi = null;
        this.currentKeyId = -1;
        this.mass = 0;
        this.state = { tonic: 0, mode: 'maj', keyId: 0, clarity: 0, confidence: 0 };
      }

      clone() {
        const copy = new TonalContext();
        copy.short.set(this.short);
        copy.long.set(this.long);
        copy.lastMidi = this.lastMidi;
        copy.currentKeyId = this.currentKeyId;
        copy.mass = this.mass;
        copy.state = { ...this.state };
        return copy;
      }

      reset(seedMidi = null) {
        this.short.fill(0);
        this.long.fill(0);
        this.lastMidi = null;
        this.currentKeyId = -1;
        this.mass = 0;
        this.state = { tonic: 0, mode: 'maj', keyId: 0, clarity: 0, confidence: 0 };
        if (seedMidi !== null) this.observe(seedMidi, 1.0);
        return this.state;
      }

      observe(midi, weight = 1.0) {
        if (!Number.isFinite(midi) || weight <= 0) return this.state;
        const n = Math.round(midi);
        const pc = mod(n, 12);
        const decayS = Math.pow(0.72, weight);
        const decayL = Math.pow(0.90, weight);
        for (let i = 0; i < 12; i++) {
          this.short[i] *= decayS;
          this.long[i] *= decayL;
        }
        this.short[pc] += weight;
        this.long[pc] += weight;
        if (this.lastMidi !== null) {
          const delta = n - this.lastMidi;
          const stepMod = mod(delta, 12);
          // Cadential V->I (up P4 / down P5) and leading-tone (+1) subtly reinforce destination as tonic
          if (stepMod === 5) this.short[pc] += 0.22 * weight;
          else if (delta === 1) this.short[pc] += 0.14 * weight;
        }
        if (weight >= 0.6) this.lastMidi = n;
        this.mass = this.mass * decayS + weight;
        return this.evaluate();
      }

      evaluate() {
        let sum = 0;
        const vec = new Float64Array(12);
        for (let i = 0; i < 12; i++) {
          vec[i] = 0.75 * this.short[i] + 0.25 * this.long[i];
          sum += vec[i];
        }
        if (sum <= 1e-6) {
          this.state = { tonic: 0, mode: 'maj', keyId: 0, clarity: 0, confidence: 0 };
          return this.state;
        }
        const avg = sum / 12;
        let normSq = 0;
        for (let i = 0; i < 12; i++) {
          vec[i] -= avg;
          normSq += vec[i] * vec[i];
        }
        const invNorm = normSq > 1e-12 ? 1 / Math.sqrt(normSq) : 0;
        // Require at least ~2-3 distinct notes before claiming strong key clarity
        const evidenceScale = clamp((this.mass - 0.75) / 2.25, 0.22, 1.0);
        const beta = 5.2 * evidenceScale;
        const gamma = this.currentKeyId >= 0 ? 0.28 * evidenceScale : 0;
        const logits = new Float64Array(24);
        let maxLogit = -Infinity;
        for (let k = 0; k < 24; k++) {
          const prof = TONAL_KEYS[k].profileVec;
          let dot = 0;
          for (let i = 0; i < 12; i++) dot += vec[i] * prof[i];
          const corr = dot * invNorm;
          const pen = this.currentKeyId >= 0 ? gamma * KEY_DISTANCE[this.currentKeyId][k] : 0;
          const l = beta * corr - pen;
          logits[k] = l;
          if (l > maxLogit) maxLogit = l;
        }
        let expSum = 0;
        const probs = new Float64Array(24);
        for (let k = 0; k < 24; k++) {
          const e = Math.exp(logits[k] - maxLogit);
          probs[k] = e;
          expSum += e;
        }
        let entropy = 0;
        let bestK = 0;
        let bestP = -1;
        for (let k = 0; k < 24; k++) {
          const p = probs[k] / expSum;
          if (p > 1e-12) entropy -= p * Math.log(p);
          if (p > bestP) { bestP = p; bestK = k; }
        }
        const rawClarity = clamp(1 - entropy / LN_24, 0, 1);
        // Scale clarity mildly so 1-note starts stay clearly floating and multi-note diatonic phrases exceed 0.5
        const clarity = clamp(rawClarity * (0.45 + 0.55 * evidenceScale) * 1.45, 0, 1);
        if (clarity >= 0.26) this.currentKeyId = bestK;
        else if (clarity < 0.16) this.currentKeyId = -1;
        const key = TONAL_KEYS[bestK];
        this.state = { tonic: key.tonic, mode: key.mode, keyId: bestK, clarity, confidence: bestP };
        return this.state;
      }

      classifyRegime(fromMidi, toMidi) {
        const st = this.state;
        if (st.clarity < TONAL_CLARITY_THRESHOLD) return 'floating';
        const fromIn = isDiatonicInKey(mod(fromMidi, 12), st.tonic, st.mode);
        const toIn = isDiatonicInKey(mod(toMidi, 12), st.tonic, st.mode);
        if (fromIn && toIn) return 'anchored';
        if (fromIn || toIn) return 'inflected';
        return 'alien';
      }

      peekNextClarity(midi) {
        const sim = this.clone();
        return sim.observe(midi, 1.0).clarity;
      }
    }

    function diagnoseChromaticError(targetMidi, playedMidi, tonalState) {
      if (!Number.isFinite(playedMidi)) return 'interval_confusion';
      const played = Math.round(playedMidi);
      const diff = played - targetMidi;
      if (diff !== 0 && mod(diff, 12) === 0) return 'register_error';
      if (tonalState && tonalState.clarity >= TONAL_CLARITY_THRESHOLD && Math.abs(diff) <= 2) {
        const tPc = mod(targetMidi, 12);
        const pPc = mod(played, 12);
        const tIn = isDiatonicInKey(tPc, tonalState.tonic, tonalState.mode);
        const pIn = isDiatonicInKey(pPc, tonalState.tonic, tonalState.mode);
        const tStab = keyToneStability(tPc, tonalState.tonic, tonalState.mode);
        const pStab = keyToneStability(pPc, tonalState.tonic, tonalState.mode);
        if ((!tIn && pIn) || (pStab > tStab + 0.65)) return 'tonal_pull';
      }
      return 'interval_confusion';
    }

    function makeChromaticInterval(from, to, previous = null, tonalState = null) {
      const delta = to.midi - from.midi;
      const span = Math.abs(delta);
      const direction = delta > 0 ? 'up' : delta < 0 ? 'down' : 'same';
      const surface = (from.natural ? 'w' : 'b') + (to.natural ? 'w' : 'b');
      let regime = 'floating';
      let relDegrees = null;
      if (tonalState && tonalState.clarity >= TONAL_CLARITY_THRESHOLD) {
        const fromIn = isDiatonicInKey(from.pc, tonalState.tonic, tonalState.mode);
        const toIn = isDiatonicInKey(to.pc, tonalState.tonic, tonalState.mode);
        regime = fromIn && toIn ? 'anchored' : (fromIn || toIn) ? 'inflected' : 'alien';
        relDegrees = `${tonalState.mode}:${mod(from.pc - tonalState.tonic, 12)}>${mod(to.pc - tonalState.tonic, 12)}:${direction}:${span}`;
      }
      return {
        chromatic: true,
        from, to, previous, span, steps: span, direction, surface, regime,
        position: 'chromatic:' + from.midi + '>' + to.midi,
        pair: span + ':' + from.pc,
        keys: {
          intervals: String(span),
          directions: `${span}:${direction}`,
          regimes: `${span}:${direction}:${regime}`,
          relDegrees,
          surface: `${span}:${direction}:${surface}`,
        },
      };
    }

    const CHROMATIC_INTERVALS_FROM_NOTE = new Map(CHROMATIC_SCALE.map((from) => [from,
      CHROMATIC_SCALE.filter((to) => to !== from && Math.abs(to.midi - from.midi) <= 16)
        .map((to) => makeChromaticInterval(from, to)),
    ]));
    const ALL_CHROMATIC_INTERVALS = [...CHROMATIC_INTERVALS_FROM_NOTE.values()].flat();
    const CHROMATIC_INTERVAL_KEYS = Array.from({ length: 16 }, (_, i) => String(i + 1));
    const CHROMATIC_SKILL_KEYS = CHROMATIC_INTERVAL_KEYS.flatMap((k) => [`${k}:up`, `${k}:down`]);
    const chromaticPositions = new Map(ALL_CHROMATIC_INTERVALS.map((e) => [e.position, e]));

    // Curriculum: each stage adds one small idea and keeps everything learned before.
    const TRIAD_DEGREES = [0, 2, 4];
    const triadThird = (edge) => edge.steps === 2 && TRIAD_DEGREES.includes(edge.from.degree) && TRIAD_DEGREES.includes(edge.to.degree);
    const positions = new Map(ALL_INTERVALS.map(e => [e.position, e]));
    const unique = values => [...new Set(values)];
    const stageNames = ['Sekunden','Sekunden, ganze Oktave','Dreiklangsterzen','Alle Terzen',
      'Weiter Tonraum','Gesamter Tonraum','Quarten','Quinten','Quarten und Quinten',
      'Quarten und Quinten im Wechsel','Sexten','Septimen','Oktave','None','Dezime','Alle Intervalle'];
    const validRange = r => r && r.low < r.high && [r.low,r.high].every(m => SCALE.some(n => n.midi === m));
    const validChromaticRange = r => r && Number.isInteger(r.low) && Number.isInteger(r.high) &&
      r.low < r.high && r.low >= LIMITS.low && r.high <= LIMITS.high;
    function diatonicBounds(range) {
      const notes = SCALE.filter(n => n.midi >= range.low && n.midi <= range.high);
      if (notes.length >= 2) return { low: notes[0].midi, high: notes.at(-1).midi };
      return { ...TARGET_RANGE };
    }

    const chromaticStageNames = [
      'Chromatische Schritte',
      'Chromatische Terzen',
      'Freie Tonarten',
      'Quarte, Tritonus & Quinte',
      'Fremde Quarten & Quinten',
      'Chromatische Sexten',
      'Chromatische Septimen',
      'Oktave im Tonartwechsel',
      'Chromatische Nonen',
      'Chromatische Dezimen',
      'Schwebende Tonalität',
      'Vollkommene Chromatik',
    ];

    function chromaticCurriculum(range, paired = false) {
      if (!validChromaticRange(range)) throw Error('Ungültiger Tonraum');
      const notes = CHROMATIC_SCALE.filter(n => n.midi >= range.low && n.midi <= range.high);
      const win = (low, high, previous) => {
        if (!low) return notes;
        const choices = [0, 12, -12, 24, -24].map(offset =>
          notes.filter(n => n.midi >= low + offset && n.midi <= high + offset));
        const best = choices.sort((a, b) => b.length - a.length)
          .find(set => !paired || !previous || previous.every(n => set.includes(n)));
        return best?.length >= 2 ? best : notes;
      };
      // In pairs, the previous ending must remain available as a silent unison
      // even across stage boundaries and shifted practice ranges.
      const oct = win(60, 72);
      const mid15 = win(57, 75, oct);
      const mid45 = win(55, 76, mid15);
      const windows = [oct, mid15, paired ? mid45 : notes, mid45];
      const outside = set => e => !set.includes(e.from) || !set.includes(e.to);
      const maxSpans = [2, 4, 4, 7, 7, 9, 11, 12, 14, 16, 16, 16];
      const contextPrefs = ['gentle', 'gentle', 'modulating', 'gentle', 'alien', 'modulating', 'modulating', 'modulating', 'modulating', 'modulating', 'floating', 'balanced'];
      const tests = [
        () => true,
        e => e.span >= 3 && e.span <= 4,
        e => outside(mid15)(e) || !e.from.natural || !e.to.natural,
        e => e.span >= 5 && e.span <= 7,
        e => e.span >= 5 && e.span <= 7 && (outside(mid45)(e) || !e.from.natural || !e.to.natural),
        e => e.span >= 8 && e.span <= 9,
        e => e.span >= 10 && e.span <= 11,
        e => e.span === 12,
        e => e.span >= 13 && e.span <= 14,
        e => e.span >= 15 && e.span <= 16,
        e => [6, 8, 10, 11].includes(e.span),
        () => false,
      ];
      return chromaticStageNames.map((title, i) => {
        const subset = windows[i] ?? notes;
        const maxSpan = maxSpans[i];
        const allowed = e => e.span <= maxSpan;
        const contains = n => subset.includes(n);
        const first = subset.find(n => n.midi === 60) ?? subset[Math.floor(subset.length / 2)];
        const moves = new Map(subset.map(n => [n, CHROMATIC_INTERVALS_FROM_NOTE.get(n).filter(e => contains(e.to) && allowed(e))]));
        const edges = [...moves.values()].flat();
        const final = i === 11;
        const isNew = tests[i];
        const goals = edges.filter(e => final || isNew(e));
        const keys = list => unique(list.map(e => e.keys.directions));
        const skills = keys(goals);
        const bySkill = new Map(skills.map(k => [k, goals.filter(e => e.keys.directions === k)]));
        const low = subset[0].midi, high = subset.at(-1).midi;
        return {
          chromatic: true, title, number: i + 1,
          minNew: [18, 12, 12, 14, 14, 14, 14, 10, 14, 14, 14, 0][i],
          contextPref: contextPrefs[i],
          first, low, high, range: [low, high], contains, allowed, isNew, final,
          moves, edges, goals, skills, bySkill,
          pool: keys(edges),
          goalPositions: new Set(goals.map(e => e.position)),
          pairs: unique(goals.map(e => e.pair)),
        };
      });
    }
    const CHROMATIC_STAGES = chromaticCurriculum(TARGET_RANGE);

    function curriculum(range, tonality = TONALITY, mode = 'diatonic') {
      if (mode === 'chromatic') return chromaticCurriculum(range);
      if (isPairMode(mode)) return pairCurriculum(usesChromaticScale(mode)
        ? chromaticCurriculum(range, true) : curriculum(range, tonality), isTripleMode(mode));
      if (!validRange(range) || mode !== 'diatonic' || tonality.id !== TONALITY.id) throw Error('Ungültiger Tonraum');
      const notes = SCALE.filter(n => n.midi >= range.low && n.midi <= range.high);
      const window = (low, high) => {
        if (!low) return notes;
        const choices = [0,12,-12,24,-24].map(offset =>
          notes.filter(n => n.midi >= low + offset && n.midi <= high + offset));
        const best=choices.sort((a,b)=>b.length-a.length)[0];
        return best.length>=2 ? best : notes;
      };
      const small = window(60,67), octave = window(60,72), wider = window(55,76), fourths = window(55,72);
      const windows = [small,octave,octave,octave,wider,notes,fourths,fourths];
      const outside = set => e => !set.includes(e.from) || !set.includes(e.to);
      const tests = [() => true, outside(small), triadThird, e => e.steps === 2 && !triadThird(e),
        outside(octave),outside(wider),e => e.steps === 3,e => e.steps === 4,
        e => e.steps >= 3 && outside(fourths),
        e => [3,4].includes(e.steps) && e.previous && Math.abs(e.previous.index-e.from.index) === 7-e.steps];
      return stageNames.map((title,i) => {
        const subset = windows[i] ?? notes;
        const max = [1,1,2,2,2,2,3,4,4,4,5,6,7,8,9,9][i];
        const allowed = e => e.steps <= max && (i !== 2 || e.steps === 1 || triadThird(e));
        const contains = n => subset.includes(n);
        const first = subset.filter(n => n.degree === 0).sort((a,b) => Math.abs(a.midi-60)-Math.abs(b.midi-60))[0]
          ?? subset[Math.floor(subset.length/2)];
        const moves = new Map(subset.map(n => [n,INTERVALS_FROM_NOTE.get(n).filter(e => contains(e.to) && allowed(e))]));
        const edges = [...moves.values()].flat();
        const final = i === 15;
        const isNew = tests[i] ?? (e => !final && e.steps === max);
        const goals = edges.filter(e => final || (i === 9 ? moves.get(e.from).some(a => isNew({...e,previous:a.to})) : isNew(e)));
        const keys = list => unique(list.map(e => e.keys.directions));
        const skills = keys(goals);
        const bySkill = new Map(skills.map(k => [k,goals.filter(e => e.keys.directions === k)]));
        const low = subset[0].midi, high = subset.at(-1).midi;
        return { title, number:i+1, minNew:[12,8,8,12,10,8,12,12,10,8,12,12,8,12,12,0][i],
          first, low, high, range:[low,high], contains, allowed, isNew, final, moves, edges, goals, skills, bySkill,
          pool:keys(edges), goalPositions:new Set(goals.map(e=>e.position)), pairs:unique(goals.map(e=>e.pair)) };
      });
    }
    // Diatonic lesson, maximum silent step, new pairs required, titles, and
    // optional share of silent seconds before their dedicated lesson.
    const PAIR_LESSONS = [
      [1, 1, 20, 'Sekunden in der Quinte', 'Steps within a fifth', .50],
      [2, 1, 16, 'Sekunden in der Oktave', 'Steps within an octave', .50],
      [3, 1, 16, 'Dreiklangsterzen', 'Triad thirds', .50],
      [4, 1, 18, 'Freie Terzen', 'All thirds', .50],
      [7, 1, 20, 'Quarten', 'Fourths', .50],
      [7, 1, 24, 'Stille Sekunden', 'Silent seconds'],
      [8, 1, 20, 'Quinten', 'Fifths'],
      [9, 1, 20, 'Wechsel der Lage', 'Register changes'],
      [9, 2, 24, 'Stille Terzen', 'Silent thirds'],
      [11, 2, 20, 'Sexten', 'Sixths'],
      [11, 3, 24, 'Stille Quarten', 'Silent fourths'],
      [12, 3, 20, 'Septimen', 'Sevenths'],
      [13, 3, 20, 'Oktaven', 'Octaves'],
      [13, 4, 24, 'Stille Quinten', 'Silent fifths'],
      [14, 4, 20, 'Nonen', 'Ninths'],
      [15, 4, 20, 'Dezimen', 'Tenths'],
      [15, 5, 24, 'Stille Sexten', 'Silent sixths'],
      [15, 6, 24, 'Stille Septimen', 'Silent sevenths'],
      [15, 7, 24, 'Stille Oktaven', 'Silent octaves'],
      [16, 7, 30, 'Freie Tonpaare', 'Mixed note pairs'],
    ];
    // Silent limits here are semitones. Introduce both sizes of a second
    // early, then give tritones and octaves their own entry lessons.
    const CHROMATIC_PAIR_LESSONS = [
      [1, 2, 24, 'Halb- und Ganztonschritte', 'Half and whole steps', .50],
      [2, 2, 20, 'Chromatische Terzen', 'Chromatic thirds', .50],
      [3, 2, 20, 'Neue Tonarten', 'Changing keys', .50],
      [4, 2, 24, 'Quarte, Tritonus und Quinte', 'Fourth, tritone and fifth', .50],
      [5, 2, 24, 'Sprünge in freier Lage', 'Leaps across registers', .50],
      [5, 2, 24, 'Stille Sekunden', 'Silent seconds'],
      [6, 2, 20, 'Chromatische Sexten', 'Chromatic sixths'],
      [7, 2, 20, 'Chromatische Septimen', 'Chromatic sevenths'],
      [7, 4, 24, 'Stille Terzen', 'Silent thirds'],
      [8, 4, 20, 'Oktaven im Tonartwechsel', 'Octaves across keys'],
      [8, 5, 20, 'Stille Quarten', 'Silent fourths'],
      [8, 6, 20, 'Stiller Tritonus', 'Silent tritones'],
      [9, 6, 20, 'Chromatische Nonen', 'Chromatic ninths'],
      [9, 7, 20, 'Stille Quinten', 'Silent fifths'],
      [10, 7, 20, 'Chromatische Dezimen', 'Chromatic tenths'],
      [10, 9, 24, 'Stille Sexten', 'Silent sixths'],
      [10, 11, 24, 'Stille Septimen', 'Silent sevenths'],
      [10, 12, 20, 'Stille Oktaven', 'Silent octaves'],
      [11, 12, 24, 'Schwebende Tonalität', 'Floating tonality'],
      [12, 12, 35, 'Freie chromatische Tonpaare', 'Mixed chromatic pairs'],
    ];
    // Triples add a note at the front. Build up its silent approach one semitone
    // at a time, independently of the two audible intervals that follow it.
    const TRIPLE_LESSONS = [
      // diatonic lesson, chromatic lesson, silent span, titles
      [4, 1, 0, 'Stille Prime', 'Silent unison'],
      [4, 2, 1, 'Stille kleine Sekunde', 'Silent minor second'],
      [4, 2, 2, 'Stille große Sekunde', 'Silent major second'],
      [7, 3, 3, 'Stille kleine Terz', 'Silent minor third'],
      [8, 4, 4, 'Stille große Terz', 'Silent major third'],
      [9, 5, 5, 'Stille Quarte', 'Silent fourth'],
      [9, 5, 6, 'Stiller Tritonus', 'Silent tritone'],
      [11, 6, 7, 'Stille Quinte', 'Silent fifth'],
      [11, 6, 8, 'Stille kleine Sexte', 'Silent minor sixth'],
      [12, 7, 9, 'Stille große Sexte', 'Silent major sixth'],
      [12, 7, 10, 'Stille kleine Septime', 'Silent minor seventh'],
      [13, 8, 11, 'Stille große Septime', 'Silent major seventh'],
      [13, 8, 12, 'Stille Oktave', 'Silent octave'],
      [14, 9, 13, 'Stille kleine None', 'Silent minor ninth'],
      [14, 9, 14, 'Stille große None', 'Silent major ninth'],
      [15, 10, 15, 'Stille kleine Dezime', 'Silent minor tenth'],
      [15, 11, 16, 'Stille große Dezime', 'Silent major tenth'],
      [16, 12, 16, 'Freie Dreitonfolgen', 'Mixed three-note phrases'],
    ];
    const TRAINING_MODES = ['diatonic', 'chromatic', 'pairs', 'chromaticPairs', 'triples', 'chromaticTriples'];
    const usesChromaticScale = mode => mode === 'chromatic' || mode === 'chromaticPairs' || mode === 'chromaticTriples';
    const isTripleMode = mode => mode === 'triples' || mode === 'chromaticTriples';
    const isPairMode = mode => mode === 'pairs' || mode === 'chromaticPairs' || isTripleMode(mode);
    function completionTarget(event) {
      if (event.type !== 'complete') return null;
      if (event.mode === 'diatonic') return 'pairs';
      if (event.mode === 'pairs') return 'triples';
      if (event.mode === 'triples') return 'chromatic';
      if (event.mode === 'chromatic') return 'chromaticPairs';
      if (event.mode === 'chromaticPairs') return 'chromaticTriples';
      return null;
    }

    function silentInterval(from, to, previous = null, tonalState = null) {
      const e = from.natural !== undefined ? makeChromaticInterval(from, to, previous, tonalState)
        : makeInterval(from, to, previous);
      e.silent = true;
      e.position = 's:' + e.position;
      e.pair = 's:' + e.pair;
      for (const k of Object.keys(e.keys)) if (e.keys[k]) e.keys[k] = 's:' + e.keys[k];
      if (!e.steps) {
        e.direction = 'same';
        e.keys.directions = e.keys.intervals + ':same';
      }
      return e;
    }
    const SILENT_EDGES = SCALE.flatMap(n => [silentInterval(n, n),
      ...INTERVALS_FROM_NOTE.get(n).map(e => silentInterval(n, e.to))]);
    const pairPositions = new Map([...positions, ...SILENT_EDGES.map(e => [e.position, e])]);
    const PAIR_SKILLS = unique([...SKILL_KEYS, ...SILENT_EDGES.map(e => e.keys.directions)]);
    const CHROMATIC_SILENT_EDGES = CHROMATIC_SCALE.flatMap(n => [silentInterval(n, n),
      ...CHROMATIC_INTERVALS_FROM_NOTE.get(n).map(e => silentInterval(n, e.to))]);
    const chromaticPairPositions = new Map([...chromaticPositions, ...CHROMATIC_SILENT_EDGES.map(e => [e.position, e])]);
    const CHROMATIC_PAIR_SKILLS = unique([...CHROMATIC_SKILL_KEYS, ...CHROMATIC_SILENT_EDGES.map(e => e.keys.directions)]);
    function pairCurriculum(stages, triple = false) {
      const chromatic = stages[0].chromatic;
      const lessons = triple ? TRIPLE_LESSONS.map(([dia, chr, span, de, en], i) =>
        [chromatic ? chr : dia, span, i === TRIPLE_LESSONS.length - 1 ? 36 : 20, de, en])
        : chromatic ? CHROMATIC_PAIR_LESSONS : PAIR_LESSONS;
      const silentEdges = chromatic ? CHROMATIC_SILENT_EDGES : SILENT_EDGES;
      return lessons.map(([base, maxLink, minNew, title, titleEn, stepShare], i) => {
        const source = stages[base - 1];
        // With only two keys A-B-A has exactly one different successor,
        // B-A-B. Include that silent step in this restricted practice range.
        const allowsLink = e => triple && source.moves.size === 2 || (triple ? e.span : e.steps) <= maxLink;
        const links = silentEdges.filter(e => allowsLink(e) && source.contains(e.from) && source.contains(e.to));
        const entries = new Map([...source.moves.keys()].map(n => [n, links.filter(e => e.from === n)]));
        const edges = [...source.edges, ...links];
        // Repeating the same audible vocabulary shifts the goal to the silent interval.
        const linkLesson = triple || i > 0 && base === lessons[i - 1][0];
        const previousLimit = i > 0 && lessons[i - 1][1] < maxLink ? lessons[i - 1][1] : 0;
        const goals = source.final ? edges : triple ? links.filter(e => e.span === maxLink)
          : linkLesson ? links.filter(e => e.steps > previousLimit) : source.goals;
        const goalPositions = new Set(goals.map(e => e.position));
        const keys = list => unique(list.map(e => e.keys.directions));
        const skills = keys(goals);
        const bySkill = new Map(skills.map(k => [k, goals.filter(e => e.keys.directions === k)]));
        return { ...source, paired: true, triple, allowsLink, number: i + 1, title, titleEn, maxLink, stepShare, linkLesson, minNew,
          entries, edges, goals, skills, goalPositions, bySkill, pool: keys(edges),
          isNew: e => goalPositions.has(e.position), pairs: unique(goals.map(e => e.pair)) };
      });
    }
    const STAGES = curriculum(TARGET_RANGE);
    const PAIR_STAGES = pairCurriculum(STAGES);
    const CHROMATIC_PAIR_STAGES = curriculum(TARGET_RANGE, TONALITY, 'chromaticPairs');
    const TRIPLE_STAGES = pairCurriculum(STAGES, true);
    const CHROMATIC_TRIPLE_STAGES = curriculum(TARGET_RANGE, TONALITY, 'chromaticTriples');
    const pairCourses = new WeakMap();
    const tripleCourses = new WeakMap();
    const courses = new WeakMap();
    const chromaticCourses = new WeakMap();
    const isChromaticMode = (profile) => usesChromaticScale(profile?.mode);
    function modeState(profile, mode = profile?.mode || 'diatonic') {
      return mode === 'diatonic' ? profile : profile[mode];
    }
    function course(profile, mode = profile?.mode || 'diatonic') {
      if (isPairMode(mode)) {
        const chromatic = usesChromaticScale(mode);
        const base = course(profile, chromatic ? 'chromatic' : 'diatonic');
        const triple = isTripleMode(mode), cache = triple ? tripleCourses : pairCourses;
        if (!cache.has(base)) {
          const stages = chromatic ? curriculum(base, TONALITY, mode) : pairCurriculum(base.stages, triple);
          const full = triple ? (chromatic ? CHROMATIC_TRIPLE_STAGES : TRIPLE_STAGES)
            : (chromatic ? CHROMATIC_PAIR_STAGES : PAIR_STAGES);
          // Two keys allow alternating A-B-A and B-A-B, but no varied
          // silent entries with which to demonstrate mastery.
          const blocked = stages.find((s, i) => triple && s.moves.size < 3 ||
            !s.goals.length || full[i].skills.some(k => !s.skills.includes(k)));
          cache.set(base, { low: base.low, high: base.high, stages, blocked, paired: true, chromatic });
        }
        return cache.get(base);
      }
      if (mode === 'chromatic') {
        const { low, high } = profile.range;
        let cached = chromaticCourses.get(profile);
        if (cached?.low === low && cached.high === high) return cached;
        const stages = chromaticCurriculum(profile.range);
        const blocked = stages.find((stage, i) => !stage.goals.length || CHROMATIC_STAGES[i].skills.some(k => !stage.skills.includes(k)));
        cached = { low, high, stages, blocked, chromatic: true };
        chromaticCourses.set(profile, cached);
        return cached;
      }
      const bounds = validRange(profile.range) ? profile.range : diatonicBounds(profile.range);
      const { low, high } = bounds;
      let cached = courses.get(profile);
      if (cached?.low === low && cached.high === high) return cached;
      const stages = curriculum(bounds);
      const blocked = stages.find((stage,i) => !stage.goals.length || STAGES[i].skills.some(k => !stage.skills.includes(k)));
      cached = {low,high,stages,blocked,chromatic:false};
      courses.set(profile,cached);
      return cached;
    }
    function activeStage(profile, mode = profile?.mode || 'diatonic') {
      const { stages, blocked } = course(profile, mode);
      const st = modeState(profile, mode);
      return stages[Math.min(st.stage, blocked?.number ?? stages.length) - 1];
    }

    const DEFAULT_PREFERENCES = {
      audioModel: 5,
      timbre: AUTO_TIMBRE,
      pianoSound: true,
      volume: 70,
      cueDurationMs: 200,
      listenGapMs: 220,
      cueReleaseMs: 45,
      nextDelayMs: 500,
      speakerGuard: true,
      pilotSignal: true,
      strictEcho: false,
      echoCanceller: false,
      browserProcessing: false,
      micThresholdDb: -80,
      minStableCorrectMs: 50,
      minStableWrongMs: 85,
      commitCooldownMs: 200,
      tuningToleranceCents: 42,
      ringingProtection: true,
      octaveIndependent: false,
      difficulty: 0,
    };
    const PREFERENCE_RANGES = {
      volume: [0, 100],
      cueDurationMs: [80, 1500],
      listenGapMs: [0, 1200],
      cueReleaseMs: [10, 250],
      nextDelayMs: [0, 1000],
      micThresholdDb: [-85, -30],
      minStableCorrectMs: [18, 250],
      minStableWrongMs: [35, 350],
      commitCooldownMs: [50, 600],
      tuningToleranceCents: [15, 50],
      difficulty: [-2, 2],
    };

    function createChromaticState() {
      return {
        stage: 1, completed: false, rounds: 0,
        stageNew: 0, stageLog: [], newLog: [],
        attempts: [], evidence: {}, regimeEvidence: {}, focus: [], studies: [], boosts: Object.create(null), timing: {}, pausedTimes: {},
        skills: Object.create(null), skillPositions: Object.create(null),
        memory: Object.fromEntries(CHROMATIC_MEMORY_TYPES.map((type) => [type, Object.create(null)])),
        accuracyMilestones: [],
        regimeStats: Object.fromEntries(CHROMATIC_REGIMES.map((r) => [r, [0, 0]])),
        errorStats: Object.fromEntries(CHROMATIC_ERROR_TYPES.map((e) => [e, 0])),
      };
    }

    function createDiatonicState() {
      return {
        completed: false,
        attempts: [], evidence: {}, focus: [], studies: [], boosts: Object.create(null), timing: {}, pausedTimes: {},
        stage: 1, rounds: 0,
        stageNew: 0, stageLog: [], newLog: [],
        skills: Object.create(null), skillPositions: Object.create(null),
        memory: Object.fromEntries(MEMORY_TYPES.map((type) => [type, Object.create(null)])),
        accuracyMilestones: [],
      };
    }

    function createProfile() {
      return {
        format: 'intervalltrainer', version: 5,
        mode: 'diatonic', chromaticUnlocked: false,
        range: {...TARGET_RANGE}, points: 0, preferences: { ...DEFAULT_PREFERENCES },
        ...createDiatonicState(),
        pairs: createDiatonicState(),
        chromatic: createChromaticState(),
        chromaticPairs: createChromaticState(),
        triples: createDiatonicState(),
        chromaticTriples: createChromaticState(),
      };
    }

    function validResults(values, length) {
      return Array.isArray(values) && values.length <= length && values.every((value) => value === 0 || value === ASSISTED || value === 1);
    }

    function parseProfile(text) {
      const data = JSON.parse(text);
      if (data?.format !== 'intervalltrainer' || ![1, 2, 3, 4, 5].includes(data.version) || !data.memory || !data.preferences) {
        throw new Error('Unbekanntes Profilformat');
      }
      const profile = createProfile();
      for (const name of ['points', 'rounds']) {
        const value = data[name];
        if (!Number.isInteger(value) || value < 0) throw new Error('Ungültiger Profilwert');
        profile[name] = Math.min(Number.MAX_SAFE_INTEGER, value);
      }
      if ([AUTO_TIMBRE, ...TIMBRES].includes(data.preferences.timbre)) {
        profile.preferences.timbre = data.preferences.timbre;
      }
      const currentAudioModel = [3, 4, 5].includes(data.preferences.audioModel);
      const legacySkipRange = currentAudioModel
        ? []
        : ['cueDurationMs', 'listenGapMs', 'cueReleaseMs', 'minStableCorrectMs', 'minStableWrongMs', 'tuningToleranceCents'];
      for (const [key, [low, high]] of Object.entries(PREFERENCE_RANGES)) {
        if (legacySkipRange.includes(key)) continue;
        if (key === 'cueDurationMs' && data.preferences.audioModel === 3 && data.preferences[key] === 320) continue;
        if (key === 'nextDelayMs' && [3, 4].includes(data.preferences.audioModel) && data.preferences[key] === 300) continue;
        if (Number.isFinite(data.preferences[key])) profile.preferences[key] = clamp(data.preferences[key], low, high);
      }
      profile.preferences.difficulty = Math.round(profile.preferences.difficulty);
      const boolKeys = currentAudioModel
        ? ['speakerGuard', 'pilotSignal', 'strictEcho', 'echoCanceller', 'browserProcessing', 'ringingProtection', 'octaveIndependent', 'pianoSound']
        : ['browserProcessing', 'ringingProtection', 'octaveIndependent', 'pianoSound'];
      for (const key of boolKeys) {
        if (typeof data.preferences[key] === 'boolean') profile.preferences[key] = data.preferences[key];
      }
      readDiatonicMemory(data, profile);
      // Older versions unlocked material too quickly; their curriculum starts again with seconds.
      if (data.version < 3) return profile;
      readDiatonicSkills(data, profile, false);
      if (data.version === 3) {
        profile.range = {low:45,high:76};
        if ([7,8,9,10,11].includes(profile.stage)) resetStageLogs(profile);
        return profile;
      }
      validateHistory(data, profile);
      if (profile.completed) profile.chromaticUnlocked = true;
      if (data.version >= 5) {
        if (!TRAINING_MODES.includes(data.mode)) throw new Error('Ungültiger Modus');
        if (typeof data.chromaticUnlocked !== 'boolean') throw new Error('Ungültiger Freischaltstatus');
        profile.mode = data.mode;
        profile.chromaticUnlocked = data.chromaticUnlocked || profile.completed;
        if (data.chromatic !== undefined) validateChromaticState(data.chromatic, profile.chromatic);
        if (data.chromaticPairs !== undefined) validateChromaticState(data.chromaticPairs, profile.chromaticPairs, true);
        if (data.chromaticTriples !== undefined) validateChromaticState(data.chromaticTriples, profile.chromaticTriples, true, true);
        for (const mode of ['pairs', 'triples']) {
          const d = data[mode], st = profile[mode];
          if (d === undefined) continue;
          if (!Number.isSafeInteger(d?.rounds) || d.rounds < 0 || !d.memory)
            throw new Error('Ungültiger Lernstand für Tonfolgen');
          st.rounds = d.rounds;
          readDiatonicMemory(d, st);
          readDiatonicSkills(d, st, true, isTripleMode(mode));
          validateHistory(d, st, true, isTripleMode(mode));
        }
          for (const mode of TRAINING_MODES) {
            const src = modeState(data, mode), dst = modeState(profile, mode);
            if (src?.studies !== undefined) dst.studies = readStudies(src.studies, mode);
            readStageJumpState(src, dst, mode);
          }
      }
      return profile;
    }

    function readDiatonicMemory(data, profile) {
      for (const type of MEMORY_TYPES) {
        const entries = Object.entries(data.memory[type] || {});
        if (entries.length > 2000) throw new Error('Zu viele Profileinträge');
        for (const [key, stat] of entries) {
          if (!/^[\w:>-]{1,70}$/.test(key) || !Number.isFinite(stat?.weight) || !Number.isFinite(stat.score) ||
              stat.weight <= 0 || stat.weight > 45 || stat.score < 0 || stat.score > stat.weight) {
            throw new Error('Ungültiger Profileintrag');
          }
          profile.memory[type][key] = { score: stat.score, weight: stat.weight };
        }
      }
      if (data.accuracyMilestones !== undefined) {
        const milestones = data.accuracyMilestones;
        if (!Array.isArray(milestones) || milestones.length > INTERVAL_KEYS.length ||
            milestones.some((key) => !INTERVAL_KEYS.includes(key))) {
          throw new Error('Ungültige Meilensteine');
        }
        profile.accuracyMilestones = [...new Set(milestones)];
      }
    }

    function readDiatonicSkills(data, profile, paired, triple = false) {
      const skills = paired ? PAIR_SKILLS : SKILL_KEYS;
      if (!Number.isInteger(data.stage) || data.stage < 1 || data.stage > (triple ? TRIPLE_STAGES : paired ? PAIR_STAGES : STAGES).length ||
          !Number.isInteger(data.stageNew) || data.stageNew < 0 || data.stageNew > 999 ||
          !validResults(data.stageLog, STAGE_WINDOW) || !validResults(data.newLog, NEW_WINDOW)) {
        throw new Error('Ungültiger Lernstand');
      }
      Object.assign(profile, { stage: data.stage, stageNew: data.stageNew, stageLog: [...data.stageLog], newLog: [...data.newLog] });
      if (!data.skills || typeof data.skills !== 'object' || Array.isArray(data.skills)) throw new Error('Ungültige Trefferhistorie');
      for (const [key, results] of Object.entries(data.skills)) {
        if (!skills.includes(key) || !validResults(results, SKILL_HISTORY)) throw new Error('Ungültiger Treffereintrag');
        profile.skills[key] = [...results];
      }
    }

    function modeStageCount(mode) {
      if (mode === 'chromaticTriples') return CHROMATIC_TRIPLE_STAGES.length;
      if (mode === 'triples') return TRIPLE_STAGES.length;
      if (mode === 'chromaticPairs') return CHROMATIC_PAIR_STAGES.length;
      if (mode === 'pairs') return PAIR_STAGES.length;
      if (mode === 'chromatic') return CHROMATIC_STAGES.length;
      return STAGES.length;
    }

    function readStageJumpState(src, dst, mode) {
      if (!src) return;
      const stageCount = modeStageCount(mode);
      if (src.masteredStages !== undefined) {
        if (!Array.isArray(src.masteredStages) || src.masteredStages.length > stageCount ||
            src.masteredStages.some(n => !Number.isInteger(n) || n < 1 || n > stageCount)) {
          throw new Error('Ungültige Stufenhistorie');
        }
        dst.masteredStages = unique(src.masteredStages).sort((a, b) => a - b);
      }
      if (src.stageBackups !== undefined) {
        if (!src.stageBackups || typeof src.stageBackups !== 'object' || Array.isArray(src.stageBackups)) {
          throw new Error('Ungültige Stufensicherung');
        }
        const entries = Object.entries(src.stageBackups);
        if (entries.length > stageCount) throw new Error('Ungültige Stufensicherung');
        const backups = {};
        for (const [key, snap] of entries) {
          if (!/^[1-9]\d?$/.test(key) || +key > stageCount || !snap || typeof snap !== 'object' || Array.isArray(snap) ||
              !Number.isInteger(snap.stageNew) || snap.stageNew < 0 || snap.stageNew > 999 ||
              !validResults(snap.stageLog, STAGE_WINDOW) || !validResults(snap.newLog, NEW_WINDOW)) {
            throw new Error('Ungültige Stufensicherung');
          }
          backups[key] = { stageNew: snap.stageNew, stageLog: [...snap.stageLog], newLog: [...snap.newLog] };
        }
        if (Object.keys(backups).length) dst.stageBackups = backups;
      }
    }

    function stageProgressSummary(profile, mode = profile?.mode || 'diatonic') {
      const c = course(profile, mode);
      const st = modeState(profile, mode);
      const activeNum = activeStage(profile, mode).number;
      const mastered = new Set(
        Array.isArray(st.masteredStages)
          ? st.masteredStages.filter(n => n >= 1 && n <= c.stages.length)
          : st.completed
            ? c.stages.map(s => s.number)
            : Array.from({ length: Math.max(0, activeNum - 1) }, (_, i) => i + 1)
      );
      const backups = st.stageBackups || {};
      const maxAllowed = c.blocked ? c.blocked.number - 1 : c.stages.length;
      return { stages: c.stages, blocked: c.blocked, activeNum, maxAllowed, mastered, backups };
    }

    function jumpToStage(profile, targetStage, mode = profile?.mode || 'diatonic') {
      const c = course(profile, mode);
      const st = modeState(profile, mode);
      const total = c.stages.length;
      if (!Number.isInteger(targetStage) || targetStage < 1 || targetStage > total) return false;
      if (c.blocked && targetStage >= c.blocked.number) return false;
      const currentNum = activeStage(profile, mode).number;
      if (st.stage === targetStage && currentNum === targetStage) return false;
      if (!Array.isArray(st.masteredStages)) {
        st.masteredStages = st.completed
          ? c.stages.map(s => s.number)
          : Array.from({ length: Math.max(0, currentNum - 1) }, (_, i) => i + 1);
      }
      const hasProgress = st.stageNew > 0 || st.stageLog.length > 0 || st.newLog.length > 0;
      if (hasProgress) {
        st.stageBackups ||= {};
        st.stageBackups[String(currentNum)] = {
          stageNew: st.stageNew,
          stageLog: [...st.stageLog],
          newLog: [...st.newLog],
        };
      } else if (st.stageBackups?.[String(currentNum)]) {
        delete st.stageBackups[String(currentNum)];
      }
      st.stage = targetStage;
      const restored = st.stageBackups?.[String(targetStage)];
      if (restored) {
        st.stageNew = restored.stageNew;
        st.stageLog = [...restored.stageLog];
        st.newLog = [...restored.newLog];
        delete st.stageBackups[String(targetStage)];
      } else {
        st.stageNew = 0;
        st.stageLog = [];
        st.newLog = [];
      }
      if (st.stageBackups && Object.keys(st.stageBackups).length === 0) {
        delete st.stageBackups;
      }
      const nextStage = c.stages[targetStage - 1];
      if (st.boosts && nextStage) {
        for (const k of Object.keys(st.boosts)) {
          if (!boostInStage(nextStage, k)) delete st.boosts[k];
        }
      }
      return true;
    }

    function resetStageLogs(profile, mode = profile?.mode || 'diatonic') {
      const st = modeState(profile, mode);
      st.stageLog = [];
      st.newLog = [];
      st.stageNew = 0;
      delete st.stageBackups;
    }

    function validateChromaticState(d, c, paired = false, triple = false) {
      const posMap = paired ? chromaticPairPositions : chromaticPositions;
      const stageCount = (triple ? CHROMATIC_TRIPLE_STAGES : paired ? CHROMATIC_PAIR_STAGES : CHROMATIC_STAGES).length;
      const skills = paired ? CHROMATIC_PAIR_SKILLS : CHROMATIC_SKILL_KEYS;
      const check = valid => { if (!valid) throw Error('Ungültige Chromatik-Historie'); };
      const count = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
      const list = (a, max) => Array.isArray(a) && a.length <= max;
      const object = o => o && typeof o === 'object' && !Array.isArray(o);
      const lead = n => n === null || CHROMATIC_BY_MIDI.has(n);
      check(object(d) && Number.isInteger(d.stage) && d.stage >= 1 && d.stage <= stageCount &&
        typeof d.completed === 'boolean' && Number.isInteger(d.rounds) && d.rounds >= 0 &&
        count(d.stageNew, 999) && validResults(d.stageLog, STAGE_WINDOW) && validResults(d.newLog, NEW_WINDOW) &&
        list(d.attempts, 600) && list(d.focus, 4) && object(d.skills) && object(d.memory) &&
        object(d.evidence) && object(d.timing) && object(d.pausedTimes));
      c.stage = d.stage;
      c.completed = d.completed;
      c.rounds = Math.min(Number.MAX_SAFE_INTEGER, d.rounds);
      c.stageNew = d.stageNew;
      c.stageLog = [...d.stageLog];
      c.newLog = [...d.newLog];
      for (const [key, results] of Object.entries(d.skills)) {
        check(skills.includes(key) && validResults(results, SKILL_HISTORY));
        c.skills[key] = [...results];
      }
      if (d.skillPositions !== undefined) {
        check(object(d.skillPositions));
        for (const [k, locs] of Object.entries(d.skillPositions)) {
          check(skills.includes(k) && list(locs, SKILL_HISTORY) && locs.length === (c.skills[k]?.length ?? 0) &&
            locs.every(pos => pos === null || posMap.get(pos)?.keys.directions === k));
          c.skillPositions[k] = [...locs];
        }
      }
      for (const type of CHROMATIC_MEMORY_TYPES) {
        const entries = Object.entries(d.memory[type] || {});
        check(entries.length <= 2500);
        for (const [key, stat] of entries) {
          check(/^[\w:>-]{1,70}$/.test(key) && Number.isFinite(stat?.weight) && Number.isFinite(stat.score) &&
            stat.weight > 0 && stat.weight <= 45 && stat.score >= 0 && stat.score <= stat.weight);
          c.memory[type][key] = { score: stat.score, weight: stat.weight };
        }
      }
      if (d.accuracyMilestones !== undefined) {
        check(Array.isArray(d.accuracyMilestones) && d.accuracyMilestones.length <= CHROMATIC_INTERVAL_KEYS.length &&
          d.accuracyMilestones.every(k => CHROMATIC_INTERVAL_KEYS.includes(k)));
        c.accuracyMilestones = [...new Set(d.accuracyMilestones)];
      }
      const roles = ['new', 'review', 'control', 'transfer', 'relief', 'route', 'correction', 'return', 'boost'];
      for (const a of d.attempts) {
        check(posMap.has(a?.pos) && roles.includes(a.role) && lead(a.lead) && validResults([a.value], 1) &&
          count(a.stage, stageCount) && a.stage >= 1 && typeof a.help === 'boolean' &&
          (a.regime === undefined || CHROMATIC_REGIMES.includes(a.regime)) &&
          (a.errorType === undefined || a.errorType === null || CHROMATIC_ERROR_TYPES.includes(a.errorType)));
        c.attempts.push({
          pos: a.pos, lead: a.lead, role: a.role, value: a.value, stage: a.stage, help: a.help,
          regime: a.regime ?? 'floating', errorType: a.errorType ?? null, played: null,
          ...readAttemptDetails(a, posMap.get(a.pos), paired, triple),
        });
      }
      for (const [k, v] of Object.entries(d.evidence)) {
        check((k === 'all' || /^[1-9]\d?$/.test(k) && +k <= stageCount) && object(v));
        const entries = c.evidence[k] = {};
        for (const [pos, leads] of Object.entries(v)) {
          check(posMap.has(pos) && list(leads, CHROMATIC_SCALE.length + 1) && leads.length && leads.every(lead));
          entries[pos] = unique(leads);
        }
      }
      if (d.regimeEvidence !== undefined) {
        check(object(d.regimeEvidence));
        for (const [spanKey, regimes] of Object.entries(d.regimeEvidence)) {
          check(CHROMATIC_INTERVAL_KEYS.includes(spanKey) && list(regimes, 4) && regimes.every(r => CHROMATIC_REGIMES.includes(r)));
          c.regimeEvidence[spanKey] = unique(regimes);
        }
      }
      for (const f of d.focus) {
        check(posMap.has(f?.pos) && count(f.wait, 12) && count(f.misses, 99) && count(f.tries, 2) &&
          list(f.hits, 3) && f.hits.every(n => n === false || lead(n)) && typeof f.control === 'boolean' &&
          (f.errorType === undefined || f.errorType === null || CHROMATIC_ERROR_TYPES.includes(f.errorType)));
        c.focus.push({
          pos: f.pos, wait: f.wait, misses: f.misses, tries: f.tries, hits: [...f.hits],
          control: f.control, errorType: f.errorType ?? null,
        });
      }
      for (const [pos, n] of Object.entries(d.pausedTimes)) {
        check(posMap.has(pos) && count(n, 3));
        c.pausedTimes[pos] = n;
      }
      check(Object.keys(d.timing).length <= 6);
      for (const [mode, series] of Object.entries(d.timing)) {
        check(/^[01]{4}-(?:speaker|headphones|unknown)$/.test(mode) && object(series));
        const group = c.timing[mode] = {};
        for (const [key, samples] of Object.entries(series)) {
          check(skills.includes(key) && list(samples, 20));
          group[key] = samples.map(t => {
            check(Number.isFinite(t?.sec) && t.sec > 0 && t.sec <= 15 && posMap.get(t.pos)?.keys.directions === key);
            return { pos: t.pos, sec: t.sec };
          });
        }
      }
      if (d.boosts !== undefined) {
        check(object(d.boosts) && Object.keys(d.boosts).length <= 36);
        for (const [k, rem] of Object.entries(d.boosts)) {
          check((CHROMATIC_INTERVAL_KEYS.includes(k) || CHROMATIC_SKILL_KEYS.includes(k)) &&
            Number.isInteger(rem) && rem >= 1 && rem <= BOOST_ROUNDS);
          c.boosts[k] = rem;
        }
      }
      if (d.regimeStats !== undefined) {
        check(object(d.regimeStats));
        for (const r of CHROMATIC_REGIMES) {
          const pair = d.regimeStats[r];
          if (pair !== undefined) {
            check(Array.isArray(pair) && pair.length === 2 && Number.isInteger(pair[0]) && Number.isInteger(pair[1]) &&
              pair[0] >= 0 && pair[1] >= pair[0]);
            c.regimeStats[r] = [pair[0], pair[1]];
          }
        }
      }
      if (d.errorStats !== undefined) {
        check(object(d.errorStats));
        for (const e of CHROMATIC_ERROR_TYPES) {
          const n = d.errorStats[e];
          if (n !== undefined) {
            check(Number.isInteger(n) && n >= 0);
            c.errorStats[e] = n;
          }
        }
      }
    }

    function validateHistory(d,p,paired = false, triple = false) {
      const posMap = paired ? pairPositions : positions;
      const skills = paired ? PAIR_SKILLS : SKILL_KEYS;
      const stageCount = (triple ? TRIPLE_STAGES : paired ? PAIR_STAGES : STAGES).length;
      const check = valid => { if (!valid) throw Error('Ungültige Übungshistorie'); };
      const count = (n,max) => Number.isInteger(n) && n >= 0 && n <= max;
      const list = (a,max) => Array.isArray(a) && a.length <= max;
      const object = o => o && typeof o === 'object' && !Array.isArray(o);
      const lead = n => n === null || SCALE.some(note => note.midi === n);
      if (!paired) {
        // The shared range may retain black endpoints after leaving chromatic mode.
        const chromaticRange = d.version >= 5 && (isChromaticMode(d) || d.range?.chromatic === true);
        check(chromaticRange ? validChromaticRange(d.range) : validRange(d.range));
        p.range = { low:d.range.low, high:d.range.high };
        if (d.range.chromatic === true) p.range.chromatic = true;
      }
      check(typeof d.completed === 'boolean' && list(d.attempts,600) && list(d.focus,4));
      p.completed = d.completed;
      const roles = ['new','review','control','transfer','relief','route','correction','return','boost'];
      for (const a of d.attempts) {
        check(posMap.has(a?.pos) && roles.includes(a.role) && lead(a.lead) && validResults([a.value],1) &&
          count(a.stage,stageCount) && a.stage && typeof a.help === 'boolean');
        p.attempts.push({pos:a.pos,lead:a.lead,role:a.role,value:a.value,stage:a.stage,help:a.help,
          ...readAttemptDetails(a, posMap.get(a.pos), paired, triple)});
      }
      check(object(d.evidence) && object(d.timing) && object(d.pausedTimes));
      if (d.skillPositions!==undefined) {
        check(object(d.skillPositions));
        for (const [k,locs] of Object.entries(d.skillPositions)) {
          check(skills.includes(k) && list(locs,SKILL_HISTORY) && locs.length===p.skills[k]?.length &&
            locs.every(pos=>pos===null || posMap.get(pos)?.keys.directions===k));
          p.skillPositions[k]=[...locs];
        }
      }
      for (const [k,v] of Object.entries(d.evidence)) {
        check((k === 'all' || /^[1-9]\d?$/.test(k) && +k <= stageCount) && object(v));
        const entries = p.evidence[k] = {};
        for (const [pos,leads] of Object.entries(v)) {
          check(posMap.has(pos) && list(leads,24) && leads.length && leads.every(lead));
          entries[pos] = unique(leads);
        }
      }
      for (const f of d.focus) {
        check(posMap.has(f?.pos) && count(f.wait,12) && count(f.misses,99) && count(f.tries,2) &&
          list(f.hits,3) && f.hits.every(n => n === false || lead(n)) && typeof f.control === 'boolean');
        p.focus.push({pos:f.pos,wait:f.wait,misses:f.misses,tries:f.tries,hits:[...f.hits],control:f.control});
      }
      if (d.boosts !== undefined) {
        check(object(d.boosts) && Object.keys(d.boosts).length <= 36);
        for (const [k, rem] of Object.entries(d.boosts)) {
          check((INTERVAL_KEYS.includes(k) || SKILL_KEYS.includes(k)) &&
            Number.isInteger(rem) && rem >= 1 && rem <= BOOST_ROUNDS);
          p.boosts[k] = rem;
        }
      }
      for (const [pos,n] of Object.entries(d.pausedTimes)) {
        check(posMap.has(pos) && count(n,3));
        p.pausedTimes[pos] = n;
      }
      check(Object.keys(d.timing).length <= 6);
      for (const [mode,series] of Object.entries(d.timing)) {
        check(/^[01]{4}-(?:speaker|headphones|unknown)$/.test(mode) && object(series));
        const group = p.timing[mode] = {};
        for (const [key,samples] of Object.entries(series)) {
          check(skills.includes(key) && list(samples,20));
          group[key] = samples.map(t => {
            check(Number.isFinite(t?.sec) && t.sec > 0 && t.sec <= 15 && posMap.get(t.pos)?.keys.directions === key);
            return {pos:t.pos,sec:t.sec};
          });
        }
      }
    }

    function pushLimited(list, value, length) {
      list.push(value);
      if (list.length > length) list.shift();
    }

    function edgeByPosition(pos, mode = 'diatonic') {
      if (isPairMode(mode)) return (usesChromaticScale(mode) ? chromaticPairPositions : pairPositions).get(pos);
      return mode === 'chromatic' ? chromaticPositions.get(pos) : positions.get(pos);
    }

    function intervalMode(profile, interval) {
      return interval?.chromatic && !isChromaticMode(profile) ? 'chromatic' : profile?.mode || 'diatonic';
    }

    function recordAttempt(profile, interval, value, regular = true, mode = intervalMode(profile, interval), memoryScale = 1) {
      const st = modeState(profile, mode);
      const memTypes = usesChromaticScale(mode) ? CHROMATIC_MEMORY_TYPES : MEMORY_TYPES;
      if (regular) {
        const k = interval.keys.directions;
        const values = st.skills[k] ||= [];
        const locs = st.skillPositions[k] ||= Array(values.length).fill(null);
        pushLimited(locs, interval.position, SKILL_HISTORY);
        pushLimited(values, value, SKILL_HISTORY);
      }
      if (!memoryScale) return;
      const score = value === 0 ? .22 : value === 1 ? 1 : .84;
      const weight = (value === 0 ? .72 : 1) * memoryScale;
      for (const type of memTypes) {
        const key = interval.keys[type];
        if (!key) continue;
        const stat = st.memory[type][key] ||= { score: 0, weight: 0 };
        const retention = stat.weight >= 12 ? .92 : 1;
        stat.score = stat.score * retention + score * weight;
        stat.weight = stat.weight * retention + weight;
      }
    }

    function inRange(p, pos, mode = p?.mode || 'diatonic') {
      // Older profiles only know quality and direction. Keep their results
      // without crediting any specific position towards coverage.
      if (pos == null) return true;
      const e = edgeByPosition(pos, mode);
      const range = isPairMode(mode) ? course(p, mode) : p.range;
      return e && Math.min(e.from.midi, e.to.midi) >= range.low && Math.max(e.from.midi, e.to.midi) <= range.high;
    }
    function skillResults(profile, key, mode = profile?.mode || 'diatonic') {
      const st = modeState(profile, mode);
      const locs = st.skillPositions[key];
      const values = st.skills[key] || [];
      return locs ? values.filter((_, i) => inRange(profile, locs[i], mode)) : values;
    }

    function skillReadiness(profile, key, mode = profile?.mode || 'diatonic') {
      const results = skillResults(profile, key, mode);
      const recent = mean(results.slice(-SKILL_READY.recent));
      return Math.min(1, results.length / SKILL_READY.attempts) * Math.min(1, recent / SKILL_READY.accuracy);
    }

    const skillReady = (profile, key, mode = profile?.mode || 'diatonic') => skillReadiness(profile, key, mode) >= 1 - 1e-9;

    // Unseen skills start in the middle; each result pulls the estimate towards the learner.
    function skillStrength(profile, key, mode = profile?.mode || 'diatonic') {
      const results = skillResults(profile, key, mode).slice(-SKILL_READY.recent);
      return (results.reduce((total, value) => total + value, 0) + 1) / (results.length + 2);
    }

    function intervalName(interval) {
      if (interval?.steps === 0) return 'Prime';
      if (interval?.chromatic) return CHROMATIC_INTERVAL_NAMES_DE[interval.span - 1] ?? `Intervall (${interval.span})`;
      const { steps, span } = interval;
      const family = INTERVAL_FAMILIES[steps - 1];
      const difference = span - MAJOR_OR_PERFECT_SPANS[steps - 1];
      if (difference > 0) return `Übermäßige ${family}`;
      if ([3, 4, 7].includes(steps)) return difference === 0 ? `Reine ${family}` : `Verminderte ${family}`;
      if (difference < -1) return `Verminderte ${family}`;
      return `${difference === 0 ? 'Große' : 'Kleine'} ${family}`;
    }

    function recordAccuracyMilestone(profile, interval, mode = intervalMode(profile, interval)) {
      if (!interval) return null;
      const st = modeState(profile, mode);
      const key = interval.keys.intervals;
      if (st.accuracyMilestones.includes(key)) return null;
      const up = skillResults(profile, `${key}:up`, mode);
      const down = skillResults(profile, `${key}:down`, mode);
      const results = [...up, ...down];
      if (results.length < MILESTONE_ATTEMPTS || !up.length || !down.length) return null;
      const rate = results.filter(v => v === 1).length / results.length;
      if (rate < ACCURACY_MILESTONE) return null;
      st.accuracyMilestones.push(key);
      return { title: intervalName(interval), percent: Math.round(rate * 100), chromatic: usesChromaticScale(mode) };
    }

    const practiceRole = role => ['relief','route','correction','return','boost','transfer'].includes(role);
    const boostInStage = (stage, key) => stage.pool.includes(key) ||
      stage.pool.includes(`${key}:up`) || stage.pool.includes(`${key}:down`);
    // Whole intervals can also be practised ahead of the course, within the selected range.
    function previewStage(profile, key, mode = profile.mode) {
      return course(profile, mode).stages.find(s => s.pool.includes(`${key}:up`) || s.pool.includes(`${key}:down`));
    }
    function activeBoostKeys(profile, mode = profile?.mode || 'diatonic') {
      const st = modeState(profile, mode);
      const stage = activeStage(profile, mode);
      const boosts = st.boosts || {};
      const valid = [];
      for (const [key, rounds] of Object.entries(boosts)) {
        if (!Number.isInteger(rounds) || rounds <= 0) continue;
        if (boostInStage(stage, key) || previewStage(profile, key, mode)) valid.push([key, rounds]);
      }
      return valid;
    }
    function edgeMatchesBoost(edge, boosts) {
      if (!edge || !boosts) return false;
      return (boosts[edge.keys.intervals] || 0) > 0 || (boosts[edge.keys.directions] || 0) > 0;
    }
    function toggleIntervalBoost(profile, key, mode = profile?.mode || 'diatonic') {
      const st = modeState(profile, mode);
      const stage = activeStage(profile, mode);
      const boosts = st.boosts ||= Object.create(null);
      const isDir = key.endsWith(':up') || key.endsWith(':down');
      if (isDir) {
        const sep = key.lastIndexOf(':');
        const ivKey = key.slice(0, sep);
        const otherKey = `${ivKey}:${key.endsWith(':up') ? 'down' : 'up'}`;
        if (boosts[ivKey] > 0) {
          const rem = boosts[ivKey];
          delete boosts[ivKey];
          if (stage.pool.includes(otherKey)) boosts[otherKey] = rem;
          return false;
        }
        if (boosts[key] > 0) {
          delete boosts[key];
          return false;
        }
        if (!stage.pool.includes(key)) return false;
        boosts[key] = BOOST_ROUNDS;
        if (boosts[otherKey] === BOOST_ROUNDS) {
          delete boosts[key];
          delete boosts[otherKey];
          boosts[ivKey] = BOOST_ROUNDS;
        }
        return true;
      }
      const upKey = `${key}:up`, downKey = `${key}:down`;
      if (boosts[key] > 0 || boosts[upKey] > 0 || boosts[downKey] > 0) {
        delete boosts[key];
        delete boosts[upKey];
        delete boosts[downKey];
        return false;
      }
      if (!boostInStage(stage, key) && !previewStage(profile, key, mode)) return false;
      boosts[key] = BOOST_ROUNDS;
      return true;
    }
    function clearIntervalBoosts(profile, mode = profile?.mode || 'diatonic') {
      modeState(profile, mode).boosts = Object.create(null);
    }
    function coverage(profile, stage) {
      if (stage.chromatic) return chromaticCoverage(profile, stage);
      const state = stage.triple ? profile.triples : stage.paired ? profile.pairs : profile;
      const known = state.evidence[stage.final ? 'all' : stage.number] || {};
      const pairs = new Set(), missingPositions = new Set(), missingKeys = [];
      const satisfied = e => known[e.position]?.some(m => m === null || stage.moves.has(DIATONIC_BY_MIDI.get(m)) &&
        (stage.paired || stage.number !== 10 || stage.isNew({...e, previous: DIATONIC_BY_MIDI.get(m)})));
      for (const [key, edges] of stage.bySkill) {
        const solved = edges.filter(satisfied);
        solved.forEach(e => pairs.add(e.pair));
        if (solved.length < Math.min(3, edges.length)) {
          missingKeys.push(key);
          for (const e of edges) if (!satisfied(e)) missingPositions.add(e.position);
        } else if (!stage.paired && edges.length < 3) {
          const possible = edges.flatMap(e => stage.moves.get(e.from).filter(a => stage.number !== 10 ||
            stage.isNew({...e, previous: a.to})).map(a => a.to.midi));
          const used = unique(solved.flatMap(e => known[e.position])).filter(n => possible.includes(n));
          if (used.length < Math.min(2, unique(possible).length)) {
            missingKeys.push(key);
            for (const e of edges) missingPositions.add(e.position);
          }
        }
      }
      const missingPairs = stage.pairs.filter(pair => !pairs.has(pair));
      for (const e of stage.goals) if (!pairs.has(e.pair)) missingPositions.add(e.position);
      const pending = state.focus.filter(f => f.misses >= 2 && stage.goalPositions.has(f.pos));
      const total = stage.skills.length + stage.pairs.length;
      const fraction = total ? Math.max(0, 1 - (missingKeys.length + missingPairs.length + pending.length) / total) : 0;
      return { missingPairs, missingPositions, missingKeys, pending, fraction, missingRegimeSpans: [] };
    }

    function chromaticCoverage(profile, stage) {
      const c = stage.triple ? profile.chromaticTriples : stage.paired ? profile.chromaticPairs : profile.chromatic;
      const known = c.evidence[stage.final ? 'all' : stage.number] || {};
      const missingPositions = new Set(), missingKeys = [], missingPairs = [];
      const satisfied = e => known[e.position]?.length > 0;
      for (const [key, edges] of stage.bySkill) {
        const solved = edges.filter(satisfied);
        const allPcs = unique(edges.map(e => e.from.pc));
        const solvedPcs = unique(solved.map(e => e.from.pc));
        const hasAcc = edges.some(e => !e.from.natural);
        const solvedAcc = solved.some(e => !e.from.natural);
        const hasNat = edges.some(e => e.from.natural);
        const solvedNat = solved.some(e => e.from.natural);
        const neededPcs = Math.min(3, allPcs.length);
        const needsAcc = hasAcc && !solvedAcc;
        const needsNat = stage.final && hasNat && !solvedNat;
        if (solvedPcs.length < neededPcs || needsAcc || needsNat) {
          missingKeys.push(key);
          for (const e of edges) {
            if (needsAcc && !e.from.natural && !satisfied(e)) missingPositions.add(e.position);
            else if (needsNat && e.from.natural && !satisfied(e)) missingPositions.add(e.position);
            else if (!solvedPcs.includes(e.from.pc)) missingPositions.add(e.position);
          }
        }
      }
      // Require varied tonal contexts for each sounding interval in the final lesson.
      const missingRegimeSpans = [];
      if (stage.final) {
        for (const spanKey of CHROMATIC_INTERVAL_KEYS) {
          if (!stage.pool.includes(`${spanKey}:up`) && !stage.pool.includes(`${spanKey}:down`)) continue;
          const regs = c.regimeEvidence[spanKey] || [];
          const hasFriction = regs.some(r => r !== 'anchored');
          if (!hasFriction || regs.length < 2) missingRegimeSpans.push(spanKey);
        }
      }
      const pending = c.focus.filter(f => f.misses >= 2 && stage.goalPositions.has(f.pos));
      const total = stage.skills.length + (stage.final ? CHROMATIC_INTERVAL_KEYS.length : 0);
      const fraction = total ? Math.max(0, 1 - (missingKeys.length + missingRegimeSpans.length + pending.length) / total) : 0;
      return { missingPairs, missingPositions, missingKeys, missingRegimeSpans, pending, fraction };
    }

    // Reassess on every task across all six modes. Recent form follows the learner across stages,
    // while clean form, response fluency, and cross-mode mastery smoothly trim redundant reps.
    function crossModeStageTransfer(profile, stage, mode) {
      if (!stage.skills.length) return 0;
      let matched = 0;
      for (const dk of stage.skills) {
        const sample = stage.bySkill.get(dk)?.[0];
        if (!sample) continue;
        let strongElsewhere = false;
        for (const other of TRAINING_MODES) {
          if (other === mode || sample.silent && !isPairMode(other)) continue;
          const otherKey = usesChromaticScale(other)
            ? String(sample.span)
            : INTERVAL_KEYS.find(k => Number(k.split(':')[1]) === sample.span);
          if (!otherKey && sample.span) continue;
          const fullKey = (sample.silent ? 's:' : '') + (otherKey || '0:0') + ':' + sample.direction;
          const res = (modeState(profile, other).skills[fullKey] || []).filter(v => v !== ASSISTED);
          if (res.length >= 4 && mean(res.slice(-6)) >= .85) { strongElsewhere = true; break; }
        }
        if (strongElsewhere) matched++;
      }
      return matched / stage.skills.length;
    }

    function challengeStatus(profile, stage) {
      const mode = stage.triple
        ? (stage.chromatic ? 'chromaticTriples' : 'triples')
        : stage.paired
          ? (stage.chromatic ? 'chromaticPairs' : 'pairs')
          : (stage.chromatic ? 'chromatic' : 'diatonic');
      if (stage.final || stage === course(profile, mode).blocked ||
          activeBoostKeys(profile, mode).some(([key]) => boostInStage(stage, key))) return null;
      const st = modeState(profile, mode);
      const recent = [], regular = [], testedCounts = new Map(), pairs = new Set();
      let freshHits = 0, stageRegular = 0, stageFrictionHits = 0, stageHits = 0;
      for (let i = st.attempts.length - 1; i >= 0 && regular.length < 12; i--) {
        const a = st.attempts[i];
        if (!inRange(profile, a.pos, mode) || a.role === 'boost' || a.repeat) continue;
        if (recent.length < 12) recent.push(a.value);
        if (practiceRole(a.role)) continue;
        regular.push(a.value);
      }
      const stageVals = [];
      for (let i = st.attempts.length - 1; i >= 0 && st.stageLog.length; i--) {
        const a = st.attempts[i];
        if (a.stage !== stage.number) {
          if (Array.isArray(st.masteredStages)) continue;
          break;
        }
        if (practiceRole(a.role) || a.repeat) continue;
        if (stageRegular < st.stageLog.length) {
          stageRegular++;
          stageVals.push(a.value);
          if (a.value === 1) stageHits++;
        }
        const edge = edgeByPosition(a.pos, mode);
        if (!edge || a.value !== 1 || !stage.goalPositions.has(a.pos)) continue;
        if (!stage.chromatic && !stage.paired && !stage.isNew({ ...edge, previous: DIATONIC_BY_MIDI.get(a.lead) })) continue;
        freshHits++;
        const dk = edge.keys.directions;
        testedCounts.set(dk, (testedCounts.get(dk) || 0) + 1);
        pairs.add(stage.chromatic ? edge.from.pc : edge.pair);
        if (stage.chromatic && a.regime && a.regime !== 'anchored') stageFrictionHits++;
      }
      // Strong clean performance inside the current stage is not locked out by earlier-stage slips,
      // and a steady 90% learner (1 slip per 10 tasks) does not flicker off due to a 12-task boundary overlap.
      const strongInStage = stageRegular >= 8 && mean(stageVals) >= .89;
      const regOk = !regular.length || mean(regular) >= .9 || (regular.length >= 10 && mean(regular.slice(0, 10)) >= .9);
      const recOk = !recent.length || mean(recent) >= .9 || (recent.length >= 10 && mean(recent.slice(0, 10)) >= .9);
      if (!strongInStage && (!regOk || !recOk)) return null;
      if (stage.paired && st.stageLog.length >= 6 && mean(st.stageLog) < .9) return null;

      // Measure fluency & cross-mode transfer to trim redundant reps when mastery is unmistakable.
      const stageClean = stageRegular >= 8 && stageHits === stageRegular && (!stage.paired || st.stageLog.every(v => v === 1));
      const transfer = crossModeStageTransfer(profile, stage, mode);
      const tModeKey = Object.keys(st.timing).at(-1) || timeMode(profile);
      const stageSkillTimes = stage.skills.flatMap(k => validTimes(profile, tModeKey, k, mode).slice(-4));
      const fluent = stageSkillTimes.length >= 4 && median(stageSkillTimes) <= .95;
      const turbo = stageClean && (fluent || transfer >= .6);
      const cleanTrim = turbo ? .78 : stageClean ? .86 : 1;

      if (stage.paired) {
        const phrases = st.stageLog.length;
        const perSkillTarget = stage.skills.length <= 4 ? 2 : 1;
        const minPhrases = Math.max(15, turbo ? 15 : 16);
        const minFresh = Math.max(stage.skills.length * perSkillTarget, Math.min(stage.minNew, turbo ? 14 : 16));
        const minPairs = stage.chromatic
          ? Math.min(4, unique(stage.goals.map(e => e.from.pc)).length)
          : Math.min(3, stage.pairs.length);
        const missing = stage.skills.filter(key => {
          const last = skillResults(profile, key, mode).slice(-5);
          return (testedCounts.get(key) || 0) < perSkillTarget || last.at(-1) !== 1 ||
            (last.filter(v => v !== 1).length >= 2 && last.at(-2) !== 1);
        });
        const ready = phrases >= minPhrases && freshHits >= minFresh &&
          pairs.size >= minPairs && !missing.length &&
          !st.focus.some(f => f.misses >= 2 && stage.goalPositions.has(f.pos));
        const skillProg = stage.skills.length
          ? mean(stage.skills.map(k => Math.min(1, (testedCounts.get(k) || 0) / perSkillTarget)))
          : 1;
        const progress = Math.min(1,
          phrases / minPhrases,
          freshHits / minFresh,
          minPairs ? pairs.size / minPairs : 1,
          skillProg,
          1 - missing.length / Math.max(1, stage.skills.length));
        return { missing, ready, progress, turbo };
      }

      const chromIntro = stage.chromatic && stage.number === 1;
      const perSkillTarget = chromIntro ? (turbo ? 3 : 4)
        : stage.chromatic ? (stage.skills.length <= 6 ? 2 : 1)
        : (stage.skills.length <= 4 ? 2 : 1);
      const baseFresh = chromIntro ? 18
        : stage.chromatic ? Math.min(Math.max(stage.minNew, 12), Math.max(12, stage.skills.length * 2))
        : Math.min(Math.max(stage.minNew, 10), Math.max(10, stage.skills.length * 2));
      const baseReg = chromIntro ? 18 : stage.chromatic ? 14 : 11;
      const minFresh = cleanTrim < 1 ? Math.max(stage.skills.length * perSkillTarget, Math.round(baseFresh * cleanTrim)) : baseFresh;
      const minStageRegular = cleanTrim < 1 ? Math.max(9, Math.round(baseReg * cleanTrim)) : baseReg;
      const minPairs = chromIntro
        ? Math.min(turbo ? 5 : 6, unique(stage.goals.map(e => e.from.pc)).length)
        : stage.chromatic ? Math.min(5, unique(stage.goals.map(e => e.from.pc)).length)
        : Math.min(3, stage.pairs.length);
      const needFriction = stage.chromatic && stage.number === 11 ? 5 : 0;
      const missing = stage.skills.filter(key => {
        const last = skillResults(profile, key, mode).slice(-5);
        return (testedCounts.get(key) || 0) < perSkillTarget || last.at(-1) !== 1 ||
          (last.filter(v => v !== 1).length >= 2 && last.at(-2) !== 1);
      });
      const ready = (regular.length >= 10 || strongInStage) && stageRegular >= minStageRegular && freshHits >= minFresh &&
        pairs.size >= minPairs && stageFrictionHits >= needFriction &&
        !missing.length && !st.focus.some(f => f.misses >= 2 && stage.goalPositions.has(f.pos));
      const skillProg = stage.skills.length
        ? mean(stage.skills.map(k => Math.min(1, (testedCounts.get(k) || 0) / perSkillTarget)))
        : 1;
      const progress = Math.min(1,
        stageRegular / minStageRegular,
        freshHits / minFresh,
        minPairs ? pairs.size / minPairs : 1,
        needFriction ? stageFrictionHits / needFriction : 1,
        skillProg,
        1 - missing.length / Math.max(1, stage.skills.length));
      return { missing, ready, progress, turbo };
    }

    function stageStatus(profile, mode = profile?.mode || 'diatonic') {
      const stage = activeStage(profile, mode);
      const st = modeState(profile, mode);
      const accuracy = mean(st.stageLog);
      const exposure = stage.minNew ? Math.min(1, st.stageNew / stage.minNew) : 1;
      // Stop at the first scored task since a stage or range reset.
      const recent = [];
      let remaining = st.stageLog.length;
      for (let i = st.attempts.length - 1; i >= 0 && remaining && recent.length < STAGE_WINDOW; i--) {
        const a = st.attempts[i];
        if (a.stage !== stage.number) {
          if (Array.isArray(st.masteredStages)) continue;
          break;
        }
        if (a.role === 'boost' || a.repeat) continue;
        recent.push(a.value);
        if (!practiceRole(a.role)) remaining--;
      }
      // One mark per whole phrase, one attempt per observed interval.
      const allAccuracy = stage.paired ? Math.min(accuracy, mean(st.newLog)) : recent.length ? mean(recent) : accuracy;
      const steadiness = Math.min(1, st.stageLog.length / MIN_STAGE_ATTEMPTS,
        Math.min(accuracy, allAccuracy) / ADVANCE_ACCURACY);
      const missing = stage.skills.filter(k => !skillReady(profile, k, mode));
      const skills = mean(stage.skills.map(k => skillReadiness(profile, k, mode)));
      const variety = coverage(profile, stage);
      const restricted = stage === course(profile, mode).blocked;
      const challenge = challengeStatus(profile, stage);
      // Prevent grinding plateaus when every skill is proven and accuracy is strong, leaving only an obscure edge.
      const plateauCleared = !variety.pending.length && variety.fraction >= .85 &&
        st.stageNew >= stage.minNew + 4 && accuracy >= ADVANCE_ACCURACY;
      const ready = challenge?.ready || (!restricted && !stage.final && exposure >= 1 && steadiness >= 1 - 1e-9 &&
        !missing.length && (variety.fraction === 1 || plateauCleared));
      return { stage, accuracy, allAccuracy, exposure, steadiness, skills, ready, missing, restricted, challenge, ...variety };
    }

    function finalMastery(profile, mode = profile?.mode || 'diatonic') {
      const c = course(profile, mode);
      const stage = c.stages.at(-1);
      const samples = stage.pool.map(k => skillResults(profile, k, mode));
      const enough = mean(samples.map(s => Math.min(1, s.length / FULL_ATTEMPTS)));
      const accuracy = mean(samples.map(mean));
      const st = modeState(profile, mode);
      const phraseMastery = stage.paired ? Math.min(1, st.stageNew / stage.minNew,
        mean(st.stageLog) / FULL_ACCURACY) : 1;
      return Math.min(enough, accuracy >= FULL_ACCURACY - 1e-10 ? 1 : accuracy / FULL_ACCURACY,
        coverage(profile, stage).fraction, c.blocked ? .98 : 1, phraseMastery);
    }

    function stageLocalProgress(profile, mode = profile?.mode || 'diatonic') {
      const status = stageStatus(profile, mode);
      if (status.stage.final) return finalMastery(profile, mode);
      return Math.min(.98, Math.max(status.challenge?.progress ?? 0,
        .3 * status.exposure + .25 * status.steadiness + .25 * status.skills + .2 * status.fraction));
    }

    function overallProgress(profile, mode = profile?.mode || 'diatonic') {
      const status = stageStatus(profile, mode);
      const c = course(profile, mode);
      const totalStages = c.stages.length;
      const st = modeState(profile, mode);
      const local = stageLocalProgress(profile, mode);
      if (!Array.isArray(st.masteredStages)) {
        return (status.stage.number - 1 + local) / totalStages;
      }
      if (st.completed && !c.blocked) return 1;
      const mastered = new Set(st.masteredStages.filter(n => n >= 1 && n <= totalStages));
      const activeLocal = mastered.has(status.stage.number) ? 0 : local;
      return Math.min(c.blocked ? .99 : 1, (mastered.size + activeLocal) / totalStages);
    }
    const diatonicProgress = (profile) => overallProgress(profile, 'diatonic');
    const chromaticProgress = (profile) => overallProgress(profile, 'chromatic');

    function recentBreakthroughs(profile, mode = profile?.mode || 'diatonic', limit = 3) {
      const st = modeState(profile, mode);
      const seen = new Set();
      const out = [];
      for (let i = st.attempts.length - 1; i >= 0 && out.length < limit; i--) {
        const a = st.attempts[i];
        const isWin = a.value === 1 && (a.role === 'control' || a.study === 'check' || a.study === 'retain');
        if (!isWin) continue;
        const e = edgeByPosition(a.pos, mode);
        if (!e || e.silent) continue;
        const key = e.keys.directions;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ key, edge: e, kind: a.study ? 'study' : 'control', stage: a.stage });
      }
      return out;
    }

    function skillStaleness(profile, key, mode = profile?.mode || 'diatonic') {
      const attempts = modeState(profile, mode).attempts;
      let age = 0;
      for (let i = attempts.length - 1; i >= 0 && age < 120; i--) {
        const a = attempts[i];
        if (practiceRole(a.role) || a.repeat) continue;
        const e = edgeByPosition(a.pos, mode);
        if (e?.keys.directions === key) return age;
        age++;
      }
      return age;
    }

    function timeMode(profile, device = 'unknown') {
      const p = profile.preferences;
      return [p.strictEcho, p.speakerGuard, p.echoCanceller, p.browserProcessing].map(Number).join('') + '-' +
        (['speaker', 'headphones'].includes(device) ? device : 'unknown');
    }
    function median(values) {
      const a = [...values].sort((a, b) => a - b);
      return (a[Math.floor((a.length - 1) / 2)] + a[Math.floor(a.length / 2)]) / 2;
    }
    function validTimes(p, tMode, key, mode = p?.mode || 'diatonic') {
      const st = modeState(p, mode);
      return (st.timing[tMode]?.[key] || []).filter(t => !st.pausedTimes[t.pos] && inRange(p, t.pos, mode)).map(t => t.sec);
    }
    function recordTime(p, task, sec, tMode, mode = p?.mode || 'diatonic') {
      const st = modeState(p, mode);
      const e = task.interval, key = e.keys.directions;
      if (task.timeInvalid || st.pausedTimes[e.position] || !Number.isFinite(sec) || sec <= 0 || sec > 15) return;
      const values = validTimes(p, tMode, key, mode);
      const mid = median(values);
      if (values.length >= 8 && sec > mid + Math.max(3, 6 * median(values.map(v => Math.abs(mid - v))))) return;
      const series = st.timing[tMode] ||= {};
      if (Object.keys(st.timing).length > 6) delete st.timing[Object.keys(st.timing)[0]];
      pushLimited(series[key] ||= [], { pos: e.position, sec }, 20);
      task.elapsed = sec;
    }
    function skillFluency(p, tMode, key, mode = p?.mode || 'diatonic') {
      const st = modeState(p, mode);
      const values = validTimes(p, tMode, key, mode);
      if (values.length < 3) return { score: 0, fast: false, hesitant: false };
      const span = +key.replace(/^s:/, '').split(':')[0];
      let comparison = Object.keys(st.timing[tMode] || {}).filter(k => k !== key &&
        k.startsWith('s:') === key.startsWith('s:') && Math.abs(+k.replace(/^s:/, '').split(':')[0] - span) <= 1)
        .flatMap(k => validTimes(p, tMode, k, mode));
      if (comparison.length < 6) {
        comparison = Object.keys(st.timing[tMode] || {}).filter(k => k !== key && k.startsWith('s:') === key.startsWith('s:'))
          .flatMap(k => validTimes(p, tMode, k, mode));
      }
      const recentMed = median(values.slice(-5));
      if (comparison.length < 6) {
        const fast = recentMed <= .85 && skillReady(p, key, mode);
        return { score: fast ? .6 : 0, fast, hesitant: false };
      }
      const base = median(comparison);
      const ratio = recentMed / Math.max(.12, base);
      const fast = ratio <= .86 && skillReady(p, key, mode);
      const hesitant = values.length >= 6 && ratio >= 1.25;
      const score = clamp((1 - ratio) * 2.2, -1, 1);
      return { score, fast, hesitant };
    }

    function tempoWeight(p, tMode, key, mode = p?.mode || 'diatonic') {
      const st = modeState(p, mode);
      const values = validTimes(p, tMode, key, mode);
      if (!skillReady(p, key, mode) || values.length < 6) return 1;
      const span = +key.replace(/^s:/, '').split(':')[0];
      const comparison = Object.keys(st.timing[tMode] || {}).filter(k => k !== key &&
        k.startsWith('s:') === key.startsWith('s:') && Math.abs(+k.replace(/^s:/, '').split(':')[0] - span) <= 1)
        .flatMap(k => validTimes(p, tMode, k, mode));
      if (comparison.length < 8) return 1;
      const base = median(comparison);
      const limit = 1.25 * base;
      if (values.length >= 8 && values.slice(-6).filter(t => t > limit).length >= 4) {
        return st.completed ? 1.2 : 1.05;
      }
      // Already-ready and super-automatic skills get a light weight reduction so we don't bore the learner.
      if (!st.completed && median(values.slice(-5)) <= .84 * base) return .88;
      return 1;
    }

    function crossModePrior(profile, interval, mode) {
      if (interval.silent && interval.span === 0) return 0;
      const st = modeState(profile, mode);
      const ownWeight = st.memory.directions[interval.keys.directions]?.weight || 0;
      if (ownWeight >= 5) return 0;
      let sum = 0, count = 0;
      for (const other of TRAINING_MODES) {
        if (other === mode || interval.silent && !isPairMode(other)) continue;
        const otherKey = usesChromaticScale(other)
          ? String(interval.span)
          : INTERVAL_KEYS.find(k => Number(k.split(':')[1]) === interval.span);
        if (!otherKey && interval.span) continue;
        const res = (modeState(profile, other).skills[(interval.silent ? 's:' : '') + (otherKey || '0:0') + ':' + interval.direction] || [])
          .filter(v => v !== ASSISTED);
        if (res.length < 4) continue;
        sum += mean(res.slice(-6));
        count++;
      }
      if (!count) return 0;
      const avg = sum / count;
      if (avg < .82) return 0;
      const fade = 1 - ownWeight / 5;
      return clamp((avg - .75) * .36 * fade, 0, .09);
    }

    function estimateSuccess(profile, interval, mode = intervalMode(profile, interval)) {
      const st = modeState(profile, mode);
      const isSilentPrime = Boolean(interval.silent && interval.span === 0);
      const silentPenalty = interval.silent && interval.span > 0 ? .08 + .012 * interval.span : 0;
      const tritonePenalty = interval.span === 6 ? .03 : 0;
      const transferBoost = crossModePrior(profile, interval, mode);
      if (usesChromaticScale(mode)) {
        const regimePenalty = isSilentPrime ? 0 : ({ anchored: 0, inflected: .06, floating: .09, alien: .13 }[interval.regime || 'floating'] ?? .08);
        const surfPenalty = isSilentPrime || interval.surface === 'ww' ? 0 : interval.surface === 'bb' ? .04 : .02;
        let probability = isSilentPrime
          ? .94
          : clamp(.91 - .018 * Math.max(1, interval.span - 1) - regimePenalty - surfPenalty - silentPenalty - tritonePenalty + transferBoost, .22, .96);
        const priors = { intervals: 3, directions: 6, regimes: 8, surface: 10, relDegrees: 14 };
        for (const type of CHROMATIC_MEMORY_TYPES) {
          const key = interval.keys[type];
          const stat = key && st.memory[type][key];
          if (stat) probability = (probability * priors[type] + stat.score) / (priors[type] + stat.weight);
        }
        return probability;
      }
      let probability = isSilentPrime
        ? .95
        : clamp(.92 - .022 * Math.max(1, interval.span - 1) - silentPenalty - tritonePenalty + transferBoost, .22, .96);
      const priors = { intervals: 3, directions: 6, degrees: 10, contexts: 18 };
      for (const type of MEMORY_TYPES) {
        const stat = st.memory[type][interval.keys[type]];
        if (stat) probability = (probability * priors[type] + stat.score) / (priors[type] + stat.weight);
      }
      return probability;
    }

    function checkAnswer(targetMidi, midi, tuningTolerance = TUNING_TOLERANCE, options = null) {
      const note = Math.round(midi);
      const cents = (midi - note) * 100;
      if (!Number.isFinite(midi) || Math.abs(cents) > tuningTolerance + 1e-8) return 'uncertain';
      if (options?.octaveIndependent) {
        if (mod(note - targetMidi, 12) !== 0) return 'wrong';
        const avoid = options.octaveAvoidMidi;
        if (Number.isInteger(avoid) && note === avoid) return 'wrong';
        return 'correct';
      }
      return note === targetMidi ? 'correct' : 'wrong';
    }

    function responseDecision(targetMidi, midi, stableFor, strongAttack = false, options = null) {
      const tolerance = options?.tuningToleranceCents ?? TUNING_TOLERANCE;
      const answer = checkAnswer(targetMidi, midi, tolerance, options);
      if (answer === 'uncertain') return answer;
      const correctMin = options?.minStableCorrectMs !== undefined ? options.minStableCorrectMs / 1000 : .062;
      const wrongMin = options?.minStableWrongMs !== undefined ? options.minStableWrongMs / 1000 : .108;
      const minimum = answer === 'correct' ? (strongAttack ? Math.min(correctMin, .033) : correctMin) : wrongMin;
      return stableFor < minimum ? 'unstable' : answer;
    }

    // Number of moves inside a stage before an interval with the wanted property can be played.
    function movesUntil(stage, wanted) {
      const distance = new Map();
      let frontier = [...stage.moves].filter(([, edges]) => edges.some(wanted)).map(([note]) => note);
      for (const note of frontier) distance.set(note, 0);
      while (frontier.length) {
        const next = [];
        for (const note of frontier) {
          for (const edge of stage.moves.get(note)) {
            if (distance.has(edge.to)) continue;
            distance.set(edge.to, distance.get(note) + 1);
            next.push(edge.to);
          }
        }
        frontier = next;
      }
      return distance;
    }

    // The existing 600 observed intervals are the only sample store. Keep at most
    // two short follow-ups per mode, so a delayed check never blocks a new topic.
    const STUDY_PHASES = ['contrast', 'isolate', 'check', 'retain'];
    const STUDY_KINDS = ['position', 'sequence', 'transition', 'direction', 'register'];
    const studyPart = (e, paired, triple, part) => !paired || e.silent ? 0 : triple ? part : 1;
    function readAttemptDetails(a, e, paired, triple) {
      const details = {};
      if (a.played != null) {
        if (!Number.isInteger(a.played) || a.played < 0 || a.played > 127) throw Error('Ungültiger Antwortton');
        details.played = a.played;
      }
      if (a.part !== undefined) {
        if (!triple || e.silent || ![1, 2].includes(a.part)) throw Error('Ungültige Tonfolge');
        details.part = a.part;
      }
      if (a.study !== undefined) {
        if (!STUDY_PHASES.includes(a.study)) throw Error('Ungültige Übungsphase');
        details.study = a.study;
      }
      if (a.repeat !== undefined) {
        if (a.repeat !== 'post-error' && a.repeat !== 'recent') throw Error('Ungültige Wiederholungsmarkierung');
        details.repeat = a.repeat;
      }
      return details;
    }

    function readStudies(list, mode) {
      const notes = usesChromaticScale(mode) ? CHROMATIC_BY_MIDI : DIATONIC_BY_MIDI;
      const valid = ok => { if (!ok) throw Error('Ungültige Wiederholung'); };
      valid(Array.isArray(list) && list.length <= 2);
      return list.map(item => {
        const e = edgeByPosition(item?.pos, mode);
        valid(e);
        const { pos, part, lead, other, kind, phase, wait, misses, total } = item;
        valid([0,1,2].includes(part) && part === studyPart(e, isPairMode(mode), isTripleMode(mode), part) &&
          (!isTripleMode(mode) || e.silent || part > 0) && STUDY_KINDS.includes(kind) && STUDY_PHASES.includes(phase) &&
          (['sequence','transition'].includes(kind) ? notes.has(lead) : lead === null) &&
          (other === null ? phase !== 'contrast' : notes.has(other) && other !== e.to.midi) &&
          Number.isInteger(wait) && wait >= 0 && wait <= 24 &&
          Number.isInteger(misses) && Number.isInteger(total) && misses >= 2 && misses <= total && total <= 6);
        return { pos, part, lead, other, kind, phase, wait, misses, total };
      });
    }

    function studyMoves(stage, e) {
      return (e.silent ? stage.entries : stage.moves).get(e.from) || [];
    }

    // Only the active mode can trigger a lesson. Similar directed spans in
    // other modes can break a tie, never supply failures or progress.
    function relatedDifficulty(profile, edge, mode) {
      let misses = 0, count = 0;
      for (const other of TRAINING_MODES) {
        if (other === mode || edge.silent && !isPairMode(other)) continue;
        const key = usesChromaticScale(other) ? String(edge.span) :
          INTERVAL_KEYS.find(k => Number(k.split(':')[1]) === edge.span);
        if (!key && edge.span) continue;
        const results = modeState(profile, other).skills[(edge.silent ? 's:' : '') + (key || '0:0') + ':' + edge.direction];
        if (!results) continue;
        for (const r of results) if (r !== ASSISTED) { count++; if (!r) misses++; }
      }
      return misses / (count + 4);
    }

    function studyKey(kind, e, lead) {
      if (kind === 'position') return e.position;
      if (kind === 'direction') return e.keys.directions;
      if (kind === 'register') return Math.floor(e.to.midi / 6);
      if (lead === null) return null;
      return kind === 'sequence' ? lead + '>' + e.position : (e.from.midi - lead) + '>' + e.keys.directions;
    }

    const independentAttempt = a => !a.help && a.value !== ASSISTED && (a.role === 'new' || a.role === 'review') &&
      !a.repeat && a.study !== 'contrast' && a.study !== 'isolate';

    function findStudy(profile, mode, stage) {
      const st = modeState(profile, mode), attempts = st.attempts;
      const groups = new Map(), allowed = new Set(stage.edges.map(e => e.position));
      const add = (kind, key, sample) => {
        const id = kind + ':' + sample.part + ':' + key;
        if (!groups.has(id)) groups.set(id, { kind, samples: [] });
        const samples = groups.get(id).samples;
        if (samples.length < 6) samples.push(sample);
      };
      for (let i = attempts.length - 1; i >= 0; i--) {
        const a = attempts[i];
        if (!independentAttempt(a) || !allowed.has(a.pos)) continue;
        const e = edgeByPosition(a.pos, mode), part = studyPart(e, stage.paired, stage.triple, a.part);
        if (part === undefined) continue; // Older triples do not identify the sounding leg.
        const sample = { a, e, part, age: attempts.length - 1 - i };
        for (const kind of STUDY_KINDS) {
          const key = studyKey(kind, e, a.lead);
          if (key !== null) add(kind, key, sample);
        }
      }
      let best = null, score = -Infinity;
      for (const { kind, samples } of groups.values()) {
        const errors = samples.filter(x => !x.a.value);
        const total = samples.length, misses = errors.length;
        if (misses < 2 || misses / total < .4 || !samples.slice(0, 2).some(x => !x.a.value)) continue;
        const { a, e, part, age } = errors[0];
        if (age > 120 || st.studies.some(q => q.pos === a.pos && q.part === part)) continue;
        if (kind === 'register' && (misses < 3 || new Set(errors.map(x => x.a.pos)).size < 3)) continue;
        const contextual = kind === 'sequence' || kind === 'transition';
        const lead = contextual ? a.lead : null;
        if (contextual && !studyLead(stage, e, part, lead)) continue;
        // Prefer a specific, recurring situation over a general low average.
        const priority = { sequence: 1.4, transition: 1, position: 1.2, direction: .5, register: .25 }[kind];
        const weight = priority + (misses + 1) / (total + 2) * 2 + .12 * misses - age / 100 +
          .2 * relatedDifficulty(profile, e, mode);
        if (weight <= score) continue;
        const alternatives = studyMoves(stage, e).filter(m => m.to !== e.to);
        const confused = alternatives.find(m => errors.filter(x => x.a.pos === a.pos && x.a.played === m.to.midi).length >= 2);
        const nearer = alternatives.filter(m => m.span < e.span && (!m.span || m.direction === e.direction));
        // A successful delayed control already demonstrated the isolated move.
        // Reserve another passage for a different lead or a recurring confusion.
        const proved = attempts.slice(attempts.length - age).some(x => x.pos === a.pos && x.role === 'control' && x.value === 1 &&
          studyPart(e, stage.paired, stage.triple, x.part) === part);
        if (proved && !contextual && !confused) continue;
        const other = confused || (proved ? null : nearer.sort((x, y) => y.span - x.span)[0]);
        best = { pos: a.pos, lead, part, kind, misses, total, other: other?.to.midi ?? null,
          phase: other ? 'contrast' : proved ? 'check' : 'isolate', wait: 0 };
        score = weight;
      }
      return best;
    }

    // Test a general weakness on a second real example. A specific note pair
    // or sequence keeps its original pitches for both delayed checks.
    function varyStudy(q, st, mode, stage) {
      if (q.kind === 'position' || q.kind === 'sequence') return;
      const key = studyKey(q.kind, edgeByPosition(q.pos, mode), q.lead);
      for (let i = st.attempts.length - 1; i >= 0; i--) {
        const a = st.attempts[i];
        if (a.value || !independentAttempt(a) || st.studies.some(item => item.pos === a.pos)) continue;
        const e = edgeByPosition(a.pos, mode);
        if (studyPart(e, stage.paired, stage.triple, a.part) !== q.part ||
            studyKey(q.kind, e, a.lead) !== key || !studyMoves(stage, e).includes(e)) continue;
        if (q.kind === 'transition' && !studyLead(stage, e, q.part, a.lead)) continue;
        q.pos = a.pos;
        q.lead = q.kind === 'transition' ? a.lead : null;
        q.other = null;
        return;
      }
    }

    // The predecessor of the first sounding leg is silent. The predecessor
    // of the second sounding leg, or of a silent entry, is always audible.
    function studyLead(stage, edge, part, midi) {
      const moves = stage.paired && part === 1 ? stage.entries : stage.moves;
      return moves.get(edge.from)?.find(m => m.to.midi === midi)?.to;
    }

    // Walk the symmetric lesson graph backwards. Stop only at a phrase
    // boundary, never by silently jumping to the desired starting note.
    function studyPath(stage, history, target, part, lead, avoid, limit) {
      const width = stage.triple ? 3 : stage.paired ? 2 : 1;
      const last = history.at(-1), previous = history.at(-2);
      let paths = new Map([[target.from, { cost: 0, notes: [target.to] }]]);
      let best = null;
      const max = (limit - 1) * width + part;
      for (let depth = 0; depth <= max; depth++) {
        const path = paths.get(last);
        if (path && mod(part - depth, width) === 0 && (depth || !lead || previous === lead)) {
          const cost = path.cost + (!depth && avoid && previous === avoid ? 12 : 0);
          if (!best || cost < best.cost) best = { cost, notes: path.notes };
          if (cost <= depth + 1) break;
        }
        if (depth === max) break;
        const silent = stage.paired && mod(part - depth - 1, width) === 0;
        const moves = silent ? stage.entries : stage.moves;
        const next = new Map();
        for (const [note, path] of paths) for (const m of moves.get(note)) {
          if (!depth && lead && m.to !== lead) continue;
          const cost = path.cost + 1 + .1 * m.span ** 2 + (!depth && m.to === avoid ? 12 : 0);
          if (cost >= (best?.cost ?? Infinity) || cost >= (next.get(m.to)?.cost ?? Infinity)) continue;
          next.set(m.to, { cost, notes: [note, ...path.notes] });
        }
        paths = next;
        if (!paths.size) break;
      }
      if (!best) return null;
      const notes = best.notes;
      while (notes.length % width) {
        const moves = stage.moves.get(notes.at(-1));
        const score = e => e.span + (e.to === notes.at(-2) ? 1 : 0);
        notes.push(moves.reduce((a, b) => score(a) <= score(b) ? a : b).to);
      }
      const tasks = [];
      for (let i = 0; i < notes.length; i += width) tasks.push(notes.slice(i, i + width));
      return tasks;
    }

    let taskSequence = 0;
    const STAGE_REPEAT_COUNTS = new WeakMap();
    function stageRepeatCounts(stage) {
      let counts = STAGE_REPEAT_COUNTS.get(stage);
      if (!counts) {
        let audibleSkills = 0, silentSkills = 0, audiblePos = 0, silentPos = 0;
        const byDir = new Map();
        for (const k of stage.pool) {
          if (k.startsWith('s:')) silentSkills++;
          else audibleSkills++;
        }
        for (const edge of stage.edges) {
          if (edge.silent) silentPos++;
          else audiblePos++;
          const dk = edge.keys.directions;
          byDir.set(dk, (byDir.get(dk) || 0) + 1);
        }
        counts = { audibleSkills, silentSkills, audiblePos, silentPos, byDir };
        STAGE_REPEAT_COUNTS.set(stage, counts);
      }
      return counts;
    }

    class Training {
      constructor(profile, random = Math.random) {
        this.profile = profile;
        this.trainingMode = profile.mode || 'diatonic';
        this.chromatic = usesChromaticScale(this.trainingMode);
        this.paired = isPairMode(this.trainingMode);
        this.triple = isTripleMode(this.trainingMode);
        this.stepBalance = 0;
        this.studyPlan = null;
        this.studyRound = -1;
        this.studyPause = 0;
        this.random = random;
        this.history = [];
        this.recentPitches = [];
        this.taskStep = 0;
        this.recentIntervals = [];
        this.recentDifficulties = [];
        this.review = null;
        this.round = [];
        this.lastTask = null;
        this.lastPlayedMidi = null;
        const st = modeState(profile, this.trainingMode);
        this.mode = Object.keys(st.timing).at(-1) || timeMode(profile);
        this.cleanStreak = 0;
        for (let i = st.attempts.length - 1; i >= 0; i--) {
          const a = st.attempts[i];
          if (a.repeat || a.role === 'boost') continue;
          if (a.value === 1) this.cleanStreak++;
          else break;
        }
        this.streakBeforeMiss = 0;
        this.cleanRounds = 0;
        this.flowLevel = clamp(this.cleanStreak / 15, 0, 1);
        this.sessionWarmup = 0;
        this.contrastedFocus = new Set();
        this.goal = null;
        this.introduced = new Set();
        this.events = [];
        this.boostBatch = new Map();
        this.tonal = new TonalContext();
        let startNote = this.stage.first;
        if (this.chromatic && this.stage.number >= 3) {
          // Vary starting pitch center in higher chromatic stages so C does not remain a permanent anchor.
          const midNotes = [...this.stage.moves.keys()].filter(n => n.midi >= 57 && n.midi <= 72);
          if (midNotes.length) startNote = midNotes[Math.floor(this.random() * midNotes.length)];
        }
        if (this.chromatic && !this.paired) this.tonal.reset(startNote.midi);
        this.preview = null;
        if (this.paired) this.addPair(startNote);
        else this.addTask(startNote);
        this.syncBoosts();
        this.beginSession();
      }

      beginSession() {
        this.resetPair();
        // After Play there is no reliable preceding pitch, even if a
        // partially completed round survived a pause.
        if (this.current) this.current.anchor = true;
        if (!this.preview && this.stage.number >= 2 && this.state.attempts.length >= 5) {
          this.sessionWarmup = 1;
        }
      }

      updateFlow(hit, breakthrough = false) {
        if (hit) {
          this.cleanStreak++;
          this.flowLevel = clamp(this.flowLevel + (breakthrough ? .22 : .075), 0, 1);
        } else {
          this.streakBeforeMiss = this.cleanStreak;
          this.cleanStreak = 0;
          this.cleanRounds = 0;
          this.flowLevel = Math.max(0, this.flowLevel * .45 - .08);
        }
      }

      // Target success probability curve across the 5-note round (Wilson ~85% sweet spot + Peak-End arc).
      waveTargetProb(slotIdx, roundMisses) {
        if (this.sessionWarmup > 0) return .89;
        const diff = this.difficulty;
        const arc = slotIdx <= 0 ? .85
          : slotIdx === 1 ? .81
          : slotIdx === 2 ? .80
          : slotIdx === 3 ? (roundMisses > 0 ? .86 : .79)
          : (roundMisses > 0 ? .88 : .83);
        const recentHard = this.recentDifficulties.length >= 2 &&
          this.recentDifficulties.slice(-2).every(p => p < .76);
        return clamp(arc + (recentHard ? .07 : 0) - diff * .055, .64, .93);
      }

      waveBonus(pSuccess, pTarget) {
        const d = pSuccess - pTarget;
        return .72 * Math.exp(-(d * d) / (2 * .14 * .14));
      }

      get state() { return modeState(this.profile, this.trainingMode); }

      get stage() { return activeStage(this.profile, this.trainingMode); }

      get playableStage() { return this.preview?.stage ?? this.stage; }

      get difficulty() { return Math.round(clamp(this.profile.preferences.difficulty ?? 0, -2, 2)); }

      lookaheadStage() {
        const diff = this.difficulty;
        if (diff <= 0 || this.preview) return null;
        const { stages, blocked } = course(this.profile, this.trainingMode);
        const maxNumber = blocked ? blocked.number - 1 : stages.length;
        const targetNumber = Math.min(maxNumber, this.stage.number + diff);
        return targetNumber > this.stage.number ? stages[targetNumber - 1] : null;
      }

      get keyboardRange() {
        const active = this.playableStage;
        const ahead = this.lookaheadStage();
        return {
          low: ahead ? Math.min(active.low, ahead.low) : active.low,
          high: ahead ? Math.max(active.high, ahead.high) : active.high,
        };
      }

      get current() { return this.review ? null : this.round.at(-1); }

      get tonalState() { return this.tonal.state; }

      takeEvents() { return this.events.splice(0); }

      // Suspend the actual lesson, including an unfinished round, while trying later intervals.
      // Rotate multiple selections and charge a round only to the interval actually practised.
      syncBoosts(nextRound = false) {
        const boosts = activeBoostKeys(this.profile, this.trainingMode);
        if (this.preview) {
          if (!nextRound && boosts.some(([k]) => k === this.preview.key)) return;
          this.round = this.preview.savedRound;
          this.lastPlayedMidi = this.preview.savedMidi;
          this.preview = null;
        }
        const later = boosts.filter(([key]) => !boostInStage(this.stage, key));
        if (!later.length) return;
        const [key] = later.sort((a, b) => b[1] - a[1])[0];
        const stage = previewStage(this.profile, key, this.trainingMode);
        const pick = list => list[Math.floor(this.random() * list.length)];
        if (this.paired) {
          this.preview = { key, stage, savedRound: this.round, savedMidi: this.lastPlayedMidi };
          this.round = [];
          this.addPair();
          return;
        }
        const intervals = stage.edges.filter(e => e.keys.intervals === key);
        const step = note => stage.moves.get(note).filter(e => this.chromatic ? e.span <= 2 : e.steps === 1);
        const first = pick(intervals);
        const neighbors = step(first.to);
        const next = intervals.filter(e => e.direction !== first.direction && neighbors.some(n => n.to === e.from));
        const second = next.length ? pick(next) : null;
        // For rare qualities with only one available pair, approach the return via a neighbour.
        const notes = second
          ? [first.from, first.to, second.from, second.to, this.random() < .5 ? second.from : pick(step(second.to)).to]
          : [first.from, first.to, pick(neighbors).to, first.to, first.from];
        this.preview = { key, stage, notes, interval: first, savedRound: this.round, savedMidi: this.lastPlayedMidi };
        this.round = [];
        this.addTask(first.from);
      }

      buildEdge(from, to, previous) {
        return this.chromatic
          ? makeChromaticInterval(from, to, previous, this.tonal.state)
          : makeInterval(from, to, previous);
      }

      rememberPitches(midis) {
        if (!midis?.length) return;
        const limit = this.triple ? 24 : this.paired ? 18 : 12;
        for (const m of midis) this.recentPitches.push(m);
        if (this.recentPitches.length > limit) this.recentPitches.splice(0, this.recentPitches.length - limit);
      }

      // Stage-adaptive cooldowns (in task steps) so short-term auditory memory
      // echoes and post-error repeats do not inflate statistics, without ever
      // starving small stages, silent-unison lessons, or narrow ranges.
      repeatGaps(e) {
        const counts = stageRepeatCounts(this.stage);
        const silent = Boolean(e.silent);
        const skillCount = silent ? counts.silentSkills : counts.audibleSkills;
        const posCount = silent ? counts.silentPos : counts.audiblePos;
        const legsPerTask = !silent && this.triple ? 2 : 1;
        const effSkills = Math.floor(skillCount / legsPerTask);
        const effPos = Math.floor(posCount / legsPerTask);
        const skillEdges = counts.byDir.get(e.keys.directions) || 0;
        const isSilentUnison = silent && e.span === 0;
        return {
          postMissPos: Math.min(4, Math.max(1, Math.min(effPos - 1, skillEdges + 1))),
          postMissDir: isSilentUnison && skillCount <= 1 ? 0 : Math.min(2, Math.max(0, effSkills - 2)),
          postDrillPos: Math.min(3, Math.max(1, effPos - 1)),
          postDrillDir: isSilentUnison && skillCount <= 1 ? 0 : Math.min(1, Math.max(0, effSkills - 2)),
          recentPos: isSilentUnison && skillCount <= 1 ? 0 : (skillEdges <= 2 ? 1 : Math.min(2, Math.max(1, Math.floor(effPos / 4)))),
          recentDir: isSilentUnison ? 0 : (effSkills >= 10 ? 1 : 0),
        };
      }

      // Classify whether an interval is independent or repeating a recent miss/echo.
      // Returns 'post-error-pos' (same missed/focused position or correction/transfer),
      // 'post-error-dir' (same directed interval recently missed/drilled at another position),
      // 'recent-repeat' (still in short-term auditory memory without a prior miss),
      // 'practice' (non-scored helper role), or 'independent'.
      repeatStatus(e, task = null, step = this.taskStep + 1) {
        if (!e) return 'independent';
        const role = task?.role;
        if (role === 'correction' || role === 'transfer') return 'post-error-pos';
        if (practiceRole(role)) return 'practice';
        const gaps = this.repeatGaps(e);
        const dirKey = e.keys.directions;
        const skillEdges = this.stage.edges.filter(x => x.keys.directions === dirKey).length;
        let postErrorDir = false;
        let recentRepeat = false;
        for (let i = this.recentIntervals.length - 1; i >= 0; i--) {
          const r = this.recentIntervals[i];
          const age = step - r.step;
          if (age <= 0) continue;
          if (age > 4) break;
          if (r.missed) {
            if (r.pos === e.position && !practiceRole(r.role) && age <= 2) return 'post-error-pos';
            if (r.pos === e.position && age <= gaps.postMissPos) postErrorDir = true;
          }
          if (r.role === 'correction' || r.role === 'transfer') {
            if (r.pos === e.position && age <= 1) postErrorDir = true;
          }
          if (!recentRepeat && !task?.study && skillEdges >= 3) {
            if (r.pos === e.position && age <= 1) recentRepeat = true;
            else if (age === 1 && !e.silent && !r.silent && e.span >= 5 &&
              r.from === e.to.midi && r.to === e.from.midi) recentRepeat = true;
          }
        }
        if (postErrorDir) return 'post-error-dir';
        if (recentRepeat && !this.paired && !this.chromatic) {
          const s = this.stage;
          const bySkill = s.bySkill.get(dirKey);
          if (bySkill && bySkill.length < 3) {
            const known = (this.state.evidence[s.final ? 'all' : s.number] || {})[e.position];
            const prevMidi = e.previous?.midi ?? (!task && this.history.at(-1) === e.from ? this.history.at(-2)?.midi ?? null : null);
            if (prevMidi != null && (!known || !known.includes(prevMidi))) return 'independent';
          }
        }
        return recentRepeat ? 'recent-repeat' : 'independent';
      }

      rememberInterval(e, missed, role, step) {
        if (!e) return;
        this.recentIntervals.push({
          step, pos: e.position, dirKey: e.keys.directions, ivKey: e.keys.intervals,
          from: e.from.midi, to: e.to.midi, silent: Boolean(e.silent), span: e.span,
          missed, role,
        });
        if (this.recentIntervals.length > 32) this.recentIntervals.splice(0, this.recentIntervals.length - 32);
      }

      // Auditory working-memory familiarity in [0, 1] for pitches sounded recently
      // in this round or the previous round.
      pitchFamiliarity(midi, extraRecent = null) {
        let bestAge = Infinity;
        let hits = 0;
        const extraLen = extraRecent?.length || 0;
        for (let i = extraLen - 1; i >= 0; i--) {
          if (extraRecent[i] === midi) {
            bestAge = Math.min(bestAge, extraLen - 1 - i);
            hits++;
          }
        }
        const len = this.recentPitches.length;
        for (let i = len - 1; i >= 0; i--) {
          if (this.recentPitches[i] === midi) {
            bestAge = Math.min(bestAge, extraLen + (len - 1 - i));
            hits++;
          }
        }
        if (!Number.isFinite(bestAge)) return 0;
        let score;
        if (bestAge === 0) score = 1.0;
        else if (bestAge === 1) score = .85;
        else if (bestAge === 2) score = .70;
        else if (bestAge === 3) score = .55;
        else if (bestAge === 4) score = .44;
        else if (bestAge === 5) score = .35;
        else score = Math.max(.12, .32 - (bestAge - 6) * .02);
        if (bestAge > 0 && hits >= 2) score = Math.min(.95, score + .07);
        return score;
      }

      addTask(note, interval = null, role = 'start', lookahead = false) {
        const stage = this.stage;
        const fresh = !this.preview && !lookahead && Boolean(interval) && !stage.final && stage.isNew(interval);
        this.round.push({ id: ++taskSequence, stage: stage.number, note, interval, role, fresh, lookahead, status: 'open', replays: 0 });
        if (this.preview) return;
        this.history.push(note);
        if (this.history.length > 6) this.history.shift();
        this.rememberPitches([note.midi]);
        if (!interval || lookahead) return;
        if (this.chromatic) {
          const span = interval.span;
          const spanKey = String(span);
          if (span > 2 && !this.introduced.has(span) && !Object.keys(this.state.skills).some(k => k.startsWith(spanKey + ':'))) {
            this.introduced.add(span);
            this.events.push({ type: 'intro', chromatic: true, title: CHROMATIC_INTERVAL_NAMES_DE[span - 1] });
          }
          return;
        }
        const family = interval.steps;
        if (family > 1 && !this.introduced.has(family) && !Object.keys(this.profile.skills).some(k => k.startsWith(family + ':'))) {
          this.introduced.add(family);
          this.events.push({ type: 'intro', steps: family, title: stageNames[[0, 0, 3, 6, 7, 10, 11, 12, 13, 14][family]] });
        }
      }

      // Share of new material: generous while it goes well, small while the learner struggles.
      newShare() {
        const recent = this.state.newLog.slice(-6);
        let base = .55;
        if (recent.length >= 3) {
          const accuracy = mean(recent);
          base = accuracy >= .85 ? .72 : accuracy >= .70 ? .62 : accuracy >= .55 ? .42 : .22;
        }
        const diff = this.difficulty;
        return diff ? clamp(base + diff * .14, .12, .94) : base;
      }

      // Pick a direct lookahead interval from +1/+2 stages ahead without affecting stage progression.
      pickLookaheadEdge(from) {
        const ahead = this.lookaheadStage();
        if (!ahead) return null;
        const s = this.stage;
        const allFrom = this.chromatic ? CHROMATIC_INTERVALS_FROM_NOTE : INTERVALS_FROM_NOTE;
        const maxRet = this.chromatic ? 4 : 2;
        const gap = n => Math.max(s.low - n.midi, n.midi - s.high, 0);
        const canReturn = n => s.contains(n) || (allFrom.get(n) || []).some(r =>
          s.allowed(r) && (this.chromatic ? r.span <= maxRet : r.steps <= maxRet) && gap(r.to) < gap(n));
        const currentPos = new Set(s.edges.map(e => e.position));
        const moves = (ahead.moves.get(from) || []).filter(e => !currentPos.has(e.position) && canReturn(e.to));
        if (!moves.length) return null;
        const goals = moves.filter(e => ahead.goalPositions.has(e.position));
        const pool = goals.length ? goals : moves;
        const recent = this.history.slice(-3);
        const scored = pool.map(e => {
          const ctx = this.chromatic ? makeChromaticInterval(e.from, e.to, this.history.at(-2), this.tonal.state) : e;
          const challenge = 1 - estimateSuccess(this.profile, ctx, this.trainingMode);
          const rep = recent.includes(e.to) ? .5 : 0;
          const inStageBonus = s.contains(e.to) ? .35 : 0;
          return { e, n: challenge * 1.8 + inStageBonus - rep + this.random() * .6 };
        }).sort((a, b) => b.n - a.n);
        return scored[0].e;
      }

      // Pick a lookahead pair/triple phrase from +1/+2 stages ahead without affecting stage progression.
      pickLookaheadPair(last) {
        const ahead = this.lookaheadStage();
        if (!ahead) return null;
        const s = this.stage;
        const currentPos = new Set(s.edges.map(e => e.position));
        const entries = last && ahead.contains(last)
          ? (ahead.entries.get(last) || []).filter(ahead.allowsLink)
          : [...ahead.moves.keys()].map(to => ({ to, position: null, silent: false }));
        if (!entries.length) return null;
        const candidates = [];
        for (const link of entries) {
          const first = link.to;
          const linkNew = Boolean(link.position && !currentPos.has(link.position));
          for (const e of ahead.moves.get(first) || []) {
            const edgeNew = !currentPos.has(e.position);
            if (!linkNew && !edgeNew) continue;
            const notes = [first, e.to];
            if (this.triple) {
              const thirds = (ahead.moves.get(e.to) || []).filter(m => !this.repeatsPhrase([first, e.to, m.to]));
              if (!thirds.length) continue;
              const pref = thirds.filter(m => s.contains(m.to));
              const pool = pref.length ? pref : thirds;
              notes.push(pool[Math.floor(this.random() * pool.length)].to);
            } else if (this.repeatsPhrase(notes)) continue;
            const endInStage = s.contains(notes.at(-1)) ? .4 : 0;
            const goalBonus = (ahead.goalPositions.has(e.position) ? 1.2 : 0) + (linkNew && ahead.goalPositions.has(link.position) ? 1.0 : 0);
            const challenge = 1 - estimateSuccess(this.profile, e, this.trainingMode);
            candidates.push({ notes, score: goalBonus + challenge * 1.5 + endInStage + this.random() * .7 });
          }
        }
        if (!candidates.length) return null;
        candidates.sort((a, b) => b.score - a.score);
        return candidates[0].notes;
      }

      // Whether the rest of the current 5-note round should be cushioned with reliable,
      // level-appropriate intervals so the learner recovers smoothly and stays <= 1 error.
      // Adaptive Wave Cushion: a single slip during a strong clean run gets 1 relief step
      // before lifting so the learner can immediately redeem the missed interval in-round.
      shouldCushionRound(roundMisses, justMissed = this.lastTask?.status === 'miss') {
        if (roundMisses <= 0) return false;
        const diff = this.difficulty;
        if (diff < 0) return true;
        if (diff === 0) {
          if (justMissed || roundMisses >= 2 || this.struggling()) return true;
          const missedTask = this.round.find(t => t.status === 'miss');
          const missedPos = missedTask?.interval?.position ?? missedTask?.intervals?.[missedTask?.index ?? 0]?.position;
          const f = missedPos ? this.state.focus.find(item => item.pos === missedPos) : null;
          const singleSlip = this.streakBeforeMiss >= 12 && (!f || f.misses <= 1);
          return !singleSlip;
        }
        if (diff === 1) return justMissed || roundMisses >= 2 || this.random() < .75;
        return (roundMisses >= 2 && this.random() < .80) || (justMissed && this.random() < .45);
      }

      // Natural interval difficulty ladder: larger intervals are harder, tritones harder than
      // pure fourths/fifths, octaves easier than sevenths/ninths.
      intervalBaseDifficulty(e) {
        if (!e || e.span === 0) return 0;
        if (this.chromatic) {
          const table = [0, .90, 1.15, 2.05, 2.25, 3.15, 4.35, 3.45, 4.55, 4.70, 5.45, 5.75, 4.65];
          return e.span < table.length ? table[e.span] : 5.70 + (e.span - 13) * .35;
        }
        if (e.steps === 1) return e.span === 1 ? .95 : 1.08;
        if (e.steps === 2) return triadThird(e) ? 1.85 : 2.15;
        if (e.steps === 3) return e.span === 6 ? 4.40 : 3.10;
        if (e.steps === 4) return e.span === 6 ? 4.50 : 3.50;
        if (e.steps === 5) return 4.60;
        if (e.steps === 6) return 5.60;
        if (e.steps === 7) return 4.80;
        return 5.80 + (e.steps - 8) * .60;
      }

      // Composite pedagogical difficulty of a single sounding or silent edge:
      // interval size + strong silent-interval boost + chromatic tonal friction
      // - pitch-recency familiarity relief + learner-specific mastery adjustment.
      edgeDifficulty(e, { ctxEdge = null, extraRecent = null } = {}) {
        const ctx = ctxEdge || e;
        let d = this.intervalBaseDifficulty(e);
        if (e.silent && e.span > 0) d = d * 1.45 + .85;
        if (this.chromatic && !(e.silent && e.span === 0)) {
          const regPen = { anchored: 0, inflected: .30, floating: .45, alien: .75 }[ctx.regime || 'floating'] ?? .40;
          const surfPen = ctx.surface === 'ww' ? 0 : ctx.surface === 'bb' ? .15 : .08;
          d += regPen + surfPen;
        }
        const fam = this.pitchFamiliarity(e.to.midi, extraRecent);
        if (fam > 0 && e.span > 0) {
          d -= e.silent ? fam * Math.min(1.55, d * .52) : fam * Math.min(.80, d * .34);
        }
        const pSuccess = estimateSuccess(this.profile, ctx, this.trainingMode);
        if (pSuccess < .85) d += (.85 - pSuccess) * 4.2;
        else if (pSuccess > .88) d -= (pSuccess - .88) * 1.6;
        return { diff: Math.max(0, d), pSuccess, fam, ctx };
      }

      intervalBucket(e) {
        if (e.span === 0) return 'p';
        const size = this.chromatic ? e.span : e.steps;
        if (this.chromatic) {
          if (size <= 2) return 'sec';
          if (size <= 4) return 'third';
          if (size === 5) return 'fourth';
          if (size === 7) return 'fifth';
          return 'large';
        }
        if (size === 1) return 'sec';
        if (size === 2) return 'third';
        if (size === 3) return 'fourth';
        if (size === 4) return 'fifth';
        return 'large';
      }

      // Stage-aware recovery profile: calibrates comfort budget to both the learner's
      // current unlocked level and how cleanly they are recovering inside this round.
      cushionProfile(roundMisses = null, justMissed = null) {
        const s = this.playableStage;
        const misses = roundMisses ?? this.round.filter(t => t.status === 'miss').length;
        const freshMiss = justMissed ?? (this.lastTask?.status === 'miss');
        const lastMissIdx = this.round.findLastIndex(t => t.status === 'miss');
        const hitsSinceMiss = lastMissIdx < 0 ? 0
          : this.round.slice(lastMissIdx + 1).filter(t => t.status === 'hit').length;

        let maxOldSize = 0;
        for (const e of s.edges) {
          if (e.silent) continue;
          if (!s.final && s.isNew(e)) continue;
          const sz = this.chromatic ? e.span : e.steps;
          if (sz > maxOldSize) maxOldSize = sz;
        }
        const depth = this.chromatic
          ? (maxOldSize >= 9 ? 3 : maxOldSize >= 5 ? 2 : maxOldSize >= 3 ? 1 : 0)
          : (maxOldSize >= 5 ? 3 : maxOldSize >= 3 ? 2 : maxOldSize >= 2 ? 1 : 0);

        const diff = this.difficulty;
        const fragile = misses >= 2 || this.struggling() || diff <= -2;
        let step;
        if (fragile || freshMiss) step = 0;
        else if (hitsSinceMiss <= 1) step = diff < 0 ? .5 : 1;
        else step = diff < 0 ? 1 : 2;

        const focusPositions = new Set(this.state.focus.map(f => f.pos));
        return { s, misses, freshMiss, hitsSinceMiss, depth, step, fragile, focusPositions };
      }

      soundingCushionOk(e, { s, depth, step, focusPositions }, { pSuccess, fam }, { allowThird = true, strictSecond = false } = {}) {
        const maxSecond = this.chromatic ? 2 : 1;
        const maxThird = this.chromatic ? 4 : 2;
        const size = this.chromatic ? e.span : e.steps;
        if (size <= maxSecond) return true;
        if (strictSecond || !allowThird || depth < 1) return false;
        if (!s.final && s.isNew(e)) return false;
        if (e.span === 6) return false; // Never use tritones during recovery cushioning.
        if (focusPositions.has(e.position)) return false;
        if (size <= maxThird) return pSuccess >= (fam >= .5 ? .62 : .70);
        const isPureFourth = this.chromatic ? e.span === 5 : (e.steps === 3 && e.span === 5);
        if (isPureFourth) return depth >= 2 && step >= 2 && pSuccess >= (fam >= .5 ? .74 : .80);
        return false;
      }

      silentCushionOk(link, { s, depth, step, fragile, freshMiss, focusPositions }, { pSuccess, fam, ctx }) {
        if (link.span === 0) return true;
        if (fragile) return false;
        if (!s.final && s.isNew(link)) return false;
        if (focusPositions.has(link.position)) return false;
        if (this.chromatic && ctx.regime === 'alien') return false;
        const linkSize = (this.chromatic || s.triple) ? link.span : link.steps;
        const maxSilentSec = (this.chromatic || s.triple) ? 2 : 1;
        const maxSilentThird = (this.chromatic || s.triple) ? 4 : 2;
        if (linkSize <= maxSilentSec) {
          // Immediately after a miss, anchor on the just-heard pitch unless recalling a very fresh familiar pitch.
          if (freshMiss) return !s.stepShare && fam >= .82 && pSuccess >= .84;
          // Formally unlocked past the dedicated silent-seconds lesson (or triples stage >= 3),
          // or gently admitted once recovered on later pre-lesson stages (4-5) onto a familiar pitch.
          const unlocked = !s.stepShare || (s.number >= 4 && step >= 1 && fam >= .65 && pSuccess >= .74);
          return unlocked && (fam >= .65 || pSuccess >= .68);
        }
        if (linkSize <= maxSilentThird) {
          const unlocked = !s.stepShare && (s.final || s.maxLink > maxSilentThird);
          if (!unlocked) return false;
          // Silent thirds during recovery only when recalling a just-heard pitch after 2+ hits.
          return depth >= 2 && step >= 2 && fam >= .70 && pSuccess >= .74;
        }
        return false;
      }

      // Weighted bucket sampling around a target difficulty prevents combinatorics bias
      // (e.g. many chromatic silent seconds drowning out silent unisons) while producing
      // balanced, musical variety instead of collapsing to the absolute minimum.
      sampleByTargetDiff(buckets, targetDiff, maxDiff, sigma, weightBoost = null) {
        if (!buckets.size) return null;
        let entries = [...buckets.entries()].filter(([, item]) => item.diff <= maxDiff);
        if (!entries.length) {
          entries = [[...buckets.entries()].sort((a, b) => a[1].diff - b[1].diff)[0]];
        }
        if (entries.length === 1) return entries[0][1];
        const denom = 2 * sigma * sigma;
        const weighted = entries.map(([key, item]) => {
          const delta = item.diff - targetDiff;
          let w = Math.exp(-(delta * delta) / denom);
          if (weightBoost) w *= weightBoost(key, item);
          return { item, w: Math.max(.02, w) };
        });
        const total = weighted.reduce((sum, x) => sum + x.w, 0);
        let r = this.random() * total;
        for (const x of weighted) {
          r -= x.w;
          if (r <= 0) return x.item;
        }
        return weighted.at(-1).item;
      }

      // Graduated, stage-aware easy-interval picker: balances seconds, unlocked thirds
      // (and mastered fourths/fifths on higher stages once recovering), weighted by
      // natural difficulty, learner mastery, and pitch recency.
      pickEasyEdge(from, { excludePos = null, allowThird = true, preferSemitone = false, target = null, slotsLeft = 0, moves = null, missingPositions = null, roundMisses = null, justMissed = null } = {}) {
        const direct = moves || this.stage.moves.get(from) || [];
        if (!direct.length) return null;
        const filterExclude = list => {
          if (!excludePos) return list;
          const filtered = list.filter(e => e.position !== excludePos);
          return filtered.length ? filtered : list;
        };
        const prof = this.cushionProfile(roundMisses, justMissed);
        const { s, depth, step, fragile } = prof;
        const strictSecond = !allowThird;
        const previous = this.history.at(-2);
        const beforePrevious = this.history.at(-3);
        const curDist = target ? Math.abs(from.index - target.index) : 0;
        const stepSize = this.chromatic ? 2 : 1;

        const evaluate = e => {
          const ctxEdge = this.chromatic ? makeChromaticInterval(e.from, e.to, previous, this.tonal.state) : e;
          const info = this.edgeDifficulty(e, { ctxEdge });
          return { e, info };
        };

        // On the final slot of a cushioned round, land directly on a deferred correction's
        // starting note if reachable via an eligible comfort interval.
        if (target && slotsLeft === 1) {
          const directToTarget = filterExclude(direct)
            .filter(e => e.to === target)
            .map(evaluate)
            .filter(({ e, info }) => this.soundingCushionOk(e, prof, info, { allowThird, strictSecond }));
          if (directToTarget.length) {
            directToTarget.sort((a, b) => a.info.diff - b.info.diff);
            return directToTarget[0].e;
          }
        }

        const candidates = filterExclude(direct)
          .map(evaluate)
          .filter(({ e, info }) => this.soundingCushionOk(e, prof, info, { allowThird, strictSecond }));

        if (!candidates.length) {
          const minSpan = Math.min(...direct.map(e => e.span));
          const fallback = filterExclude(direct.filter(e => e.span === minSpan));
          return fallback[Math.floor(this.random() * fallback.length)];
        }

        const targetDiff = strictSecond ? 1.0
          : depth === 0 ? 1.0
          : depth === 1 ? (fragile ? .90 : step === 0 ? 1.08 : step === .5 ? 1.38 : step === 1 ? 1.58 : 1.78)
          : (fragile ? .95 : step === 0 ? 1.15 : step === .5 ? 1.50 : step === 1 ? 1.74 : (depth >= 3 ? 1.98 : 1.92));
        const maxDiff = strictSecond ? 1.75
          : depth === 0 ? 1.75
          : depth === 1 ? (fragile ? 1.85 : step === 0 ? 2.30 : step === .5 ? 2.60 : step === 1 ? 2.80 : 3.00)
          : (fragile ? 1.95 : step === 0 ? 2.40 : step === .5 ? 2.85 : step === 1 ? 3.10 : (depth >= 3 ? 3.35 : 3.30));
        const sigma = depth === 0 ? .65 : step === 0 ? .72 : step <= 1 ? .90 : 1.00;

        // Group by interval category so seconds/thirds/fourths compete fairly regardless of candidate count.
        const buckets = new Map();
        const mustApproach = Boolean(target && slotsLeft >= 1 && curDist >= slotsLeft * stepSize);
        for (const { e, info } of candidates) {
          const bucket = (preferSemitone && this.chromatic && e.span === 1) ? 'semi' : this.intervalBucket(e);
          // Value familiar pitches from earlier in this/last round, but don't reward immediate A->B->A ping-pong.
          const famBonus = e.to !== previous ? info.fam * .12 : 0;
          let quality = info.pSuccess + famBonus - info.diff * .04;
          if (this.chromatic) {
            if (preferSemitone && e.span === 1) quality += .12;
            if (info.ctx.regime === 'anchored') quality += .08;
            else if (info.ctx.regime === 'alien') quality -= .14;
          }
          if (e.to === previous && beforePrevious === from) quality -= .28;
          else if (e.to === previous) quality -= .16;
          const hitsMissing = Boolean(missingPositions?.has(e.position));
          if (hitsMissing) quality += .16;
          let canLandNext = false;
          let movesCloser = false;
          if (target) {
            const nextDist = Math.abs(e.to.index - target.index);
            movesCloser = nextDist < curDist;
            if (slotsLeft === 2) {
              canLandNext = (s.moves.get(e.to) || []).some(m =>
                m.to === target && this.soundingCushionOk(m, prof, this.edgeDifficulty(m), { allowThird, strictSecond }));
              if (nextDist >= 1 && nextDist <= stepSize && canLandNext) quality += .75;
              else if (canLandNext) quality += .55;
              else if (nextDist === 0) quality -= .50;
              else if (movesCloser) quality += .25;
            } else if (slotsLeft === 0) {
              if (movesCloser) quality += .40;
            } else if (mustApproach) {
              if (movesCloser) quality += .65;
              else quality -= .45;
            } else if (nextDist > (slotsLeft - 1) * stepSize) {
              quality -= .40;
            }
          }
          const score = quality + this.random() * .14;
          const prev = buckets.get(bucket);
          if (!prev || score > prev.score) {
            buckets.set(bucket, { e, diff: info.diff, score, canLandNext, movesCloser, hitsMissing });
          }
        }

        let activeBuckets = buckets;
        if (target && slotsLeft === 2) {
          const landable = new Map([...buckets].filter(([, item]) => item.canLandNext));
          if (landable.size) activeBuckets = landable;
        } else if (mustApproach) {
          const closer = new Map([...buckets].filter(([, item]) => item.movesCloser));
          if (closer.size) activeBuckets = closer;
        }

        const picked = this.sampleByTargetDiff(activeBuckets, targetDiff, maxDiff, sigma, (key, item) => {
          let mult = 1;
          if (preferSemitone && key === 'semi') mult *= 1.55;
          if (item.hitsMissing) mult *= 1.45;
          if (target && curDist > 0) {
            if (item.movesCloser) mult *= 1.85;
            else if (curDist > stepSize) mult *= .50;
          }
          return mult;
        });
        return picked.e;
      }

      // Graduated, stage-aware easy phrase picker for pairs & triples:
      // evaluates full phrase load (silent link + sounding legs + pitch recency + learner mastery)
      // so higher levels naturally mix in unlocked thirds and silent seconds without feeling patronizing.
      pickEasyPhrase(last, steerTarget = null) {
        const prof = this.cushionProfile();
        const { s, depth, step, fragile } = prof;
        const entries = s.entries.get(last) || [];
        if (!entries.length) return null;

        const baseTarget = depth === 0 ? 1.0
          : depth === 1 ? (fragile ? .95 : step === 0 ? 1.05 : step === .5 ? 1.35 : step === 1 ? 1.60 : 1.85)
          : (fragile ? 1.00 : step === 0 ? 1.15 : step === .5 ? 1.50 : step === 1 ? 1.80 : (depth >= 3 ? 2.15 : 2.00));
        const baseMax = depth === 0 ? 1.85
          : depth === 1 ? (fragile ? 2.10 : step === 0 ? 2.55 : step === .5 ? 3.00 : step === 1 ? 3.35 : 3.65)
          : (fragile ? 2.20 : step === 0 ? 2.80 : step === .5 ? 3.30 : step === 1 ? 3.70 : (depth >= 3 ? 4.15 : 3.90));
        const targetDiff = this.triple ? baseTarget + .85 : baseTarget;
        const maxDiff = this.triple ? baseMax + .95 : baseMax;
        const sigma = this.triple ? (step === 0 ? .88 : 1.05) : (step === 0 ? .80 : 1.00);
        const pruneLimit = maxDiff + .90;

        const buckets = new Map();
        const prevNote = this.history.at(-2);
        const recentLinkSizes = this.round.slice(-2).map(t => t.link?.span ?? 0);
        const slotsLeft = ROUND_SIZE - this.round.length;
        const steerBonus = (endNote) => {
          if (!steerTarget || slotsLeft > 2) return 0;
          if (endNote === steerTarget) return slotsLeft === 1 ? .65 : .25;
          const dist = Math.abs(endNote.index - steerTarget.index);
          return dist < Math.abs(last.index - steerTarget.index) ? .22 : 0;
        };

        for (const rawLink of entries) {
          const link = silentInterval(last, rawLink.to, prevNote, this.tonal.state);
          const linkInfo = this.edgeDifficulty(link, { ctxEdge: link });
          if (!this.silentCushionOk(link, prof, linkInfo)) continue;
          if (linkInfo.diff > pruneLimit) continue;

          const first = link.to;
          const firstMoves = s.moves.get(first) || [];
          if (!firstMoves.length) continue;
          const linkBucket = this.intervalBucket(link);

          let tonalAfterFirst = null;
          if (this.chromatic) {
            tonalAfterFirst = this.tonal.clone();
            tonalAfterFirst.observe(first.midi);
          }

          for (const leg1 of firstMoves) {
            const ctx1 = this.chromatic ? makeChromaticInterval(first, leg1.to, last, tonalAfterFirst.state) : leg1;
            const info1 = this.edgeDifficulty(leg1, { ctxEdge: ctx1, extraRecent: [first.midi] });
            if (!this.soundingCushionOk(leg1, prof, info1)) continue;
            const leg1Bucket = this.intervalBucket(leg1);
            // Don't stack a silent leap with a sounding fourth during recovery.
            if (link.span > 0 && leg1Bucket === 'fourth') continue;
            const second = leg1.to;

            if (!this.triple) {
              const notes = [first, second];
              if (this.repeatsPhrase(notes)) continue;
              const compound = (link.span > 0 && leg1Bucket !== 'sec') ? .32 : 0;
              const phraseDiff = linkInfo.diff + info1.diff + compound;
              if (phraseDiff > pruneLimit) continue;
              const minP = Math.min(linkInfo.pSuccess, info1.pSuccess);
              let quality = minP * 1.15 + (linkInfo.fam * .18 + info1.fam * .12) - phraseDiff * .03 + steerBonus(second);
              if (this.chromatic && info1.ctx.regime === 'anchored') quality += .07;
              if (this.chromatic && info1.ctx.regime === 'alien') quality -= .14;
              if (link.span > 0 && recentLinkSizes.length >= 2 && recentLinkSizes.every(x => x === 0)) quality += .08;
              const score = quality + this.random() * .20;
              const bKey = `${linkBucket}:${leg1Bucket}`;
              const prev = buckets.get(bKey);
              if (!prev || score > prev.score) {
                buckets.set(bKey, { notes, diff: phraseDiff, score });
              }
            } else {
              if (linkInfo.diff + info1.diff > pruneLimit) continue;
              const secondMoves = s.moves.get(second) || [];
              if (!secondMoves.length) continue;
              let tonalAfterSecond = null;
              if (this.chromatic) {
                tonalAfterSecond = tonalAfterFirst.clone();
                tonalAfterSecond.observe(second.midi);
              }
              for (const leg2 of secondMoves) {
                const third = leg2.to;
                const notes = [first, second, third];
                if (this.repeatsPhrase(notes)) continue;
                const ctx2 = this.chromatic ? makeChromaticInterval(second, third, first, tonalAfterSecond.state) : leg2;
                const info2 = this.edgeDifficulty(leg2, { ctxEdge: ctx2, extraRecent: [first.midi, second.midi] });
                if (!this.soundingCushionOk(leg2, prof, info2)) continue;
                const leg2Bucket = this.intervalBucket(leg2);
                if (link.span > 0 && leg2Bucket === 'fourth') continue;
                if ((leg1Bucket === 'fourth' && leg2Bucket !== 'sec') || (leg2Bucket === 'fourth' && leg1Bucket !== 'sec')) continue;
                const nonSecLegs = (leg1Bucket !== 'sec' ? 1 : 0) + (leg2Bucket !== 'sec' ? 1 : 0);
                const compound = (link.span > 0 && nonSecLegs >= 1 ? .35 : 0) + (nonSecLegs >= 2 ? .38 : 0);
                const phraseDiff = linkInfo.diff + info1.diff + info2.diff + compound;
                if (phraseDiff > pruneLimit) continue;
                const minP = Math.min(linkInfo.pSuccess, info1.pSuccess, info2.pSuccess);
                let quality = minP * 1.15 + (linkInfo.fam * .16 + info1.fam * .09 + info2.fam * .09) - phraseDiff * .025 + steerBonus(third);
                if (third === first) quality -= .10;
                if (this.chromatic && info1.ctx.regime === 'alien') quality -= .12;
                if (this.chromatic && info2.ctx.regime === 'alien') quality -= .12;
                const score = quality + this.random() * .20;
                const legsKey = leg1Bucket <= leg2Bucket ? `${leg1Bucket}+${leg2Bucket}` : `${leg2Bucket}+${leg1Bucket}`;
                const bKey = `${linkBucket}:${legsKey}`;
                const prev = buckets.get(bKey);
                if (!prev || score > prev.score) {
                  buckets.set(bKey, { notes, diff: phraseDiff, score });
                }
              }
            }
          }
        }

        const picked = this.sampleByTargetDiff(buckets, targetDiff, maxDiff, sigma, (key) => {
          if (key.startsWith('p:')) return step === 0 ? 1.45 : 1.15;
          if (key.startsWith('third:')) return .65;
          return 1;
        });
        return picked ? picked.notes : null;
      }

      // Direct minor-second recovery picker for Chromatic Mode after an error.
      pickChromaticSemitone(from, excludePos = null) {
        return this.pickEasyEdge(from, { excludePos, allowThird: false, preferSemitone: true });
      }

      chromaticPriority(e, s, missingRegimeSet, tonal = this.tonal) {
        const st = this.state;
        let contextBonus = 0, regimeUrgent = false;
        const reg = tonal.classifyRegime(e.from.midi, e.to.midi);
        const pref = s.contextPref;
        if (pref === 'gentle') {
          contextBonus += reg === 'anchored' ? .9 : reg === 'inflected' ? .55 : reg === 'floating' ? .1 : -.45;
        } else if (pref === 'modulating') {
          contextBonus += reg === 'inflected' ? .85 : reg === 'alien' ? .65 : reg === 'floating' ? .45 : .15;
          if (!e.from.natural || !e.to.natural) contextBonus += .35;
        } else if (pref === 'alien') {
          const stT = tonal.state;
          const toOut = stT.clarity >= TONAL_CLARITY_THRESHOLD && !isDiatonicInKey(e.to.pc, stT.tonic, stT.mode);
          contextBonus += reg === 'alien' ? 2.4 : (reg === 'inflected' && toOut ? 1.35 : reg === 'inflected' ? .7 : reg === 'floating' ? .3 : -.3);
        } else if (pref === 'floating') {
          const nextClar = tonal.peekNextClarity(e.to.midi);
          contextBonus += (reg === 'floating' ? 1.9 : reg === 'alien' ? 1.4 : reg === 'inflected' ? .6 : -.35) +
            clamp(.52 - nextClar, -.4, .52) * 1.6;
        } else if (pref === 'balanced') {
          if (missingRegimeSet.has(e.keys.intervals)) {
            const regs = st.regimeEvidence[e.keys.intervals] || [];
            const needsFriction = !regs.some(r => r !== 'anchored');
            const needsNovel = !regs.includes(reg);
            if ((needsFriction && reg !== 'anchored') || (!needsFriction && needsNovel)) {
              contextBonus += 3.2;
              regimeUrgent = true;
            }
          }
          if (!e.from.natural) contextBonus += .2;
        }
        // Prefer drilling weak tonal-context regimes for this skill
        const regStat = st.memory.regimes[`${e.keys.directions}:${reg}`];
        if (regStat && regStat.weight >= 1 && regStat.score / regStat.weight < .78) contextBonus += .9;
        const diff = this.difficulty;
        if (diff > 0) {
          contextBonus += reg === 'alien' ? diff * .65 : reg === 'floating' ? diff * .45 : reg === 'inflected' ? diff * .3 : -diff * .25;
        } else if (diff < 0) {
          contextBonus += reg === 'anchored' ? -diff * .45 : reg === 'alien' ? diff * .35 : 0;
        }
        return { contextBonus, regimeUrgent };
      }

      // Goals persist across round boundaries. A lead-in is an actual edge, never a jump.
      plan(from) {
        const p = this.profile, st = this.state, s = this.stage;
        const mode = this.trainingMode;
        const status = stageStatus(p, mode);
        const guided = st.attempts.slice(-10);
        const sinceRegular = guided.findLastIndex(a => !practiceRole(a.role));
        const recentDrills = guided.slice(sinceRegular + 1).filter(a => a.role === 'correction').length;
        const focus = recentDrills >= 2 || guided.length - sinceRegular > 9 ? null : st.focus.find(f => s.edges.some(e => e.position === f.pos));
        const original = focus ? edgeByPosition(focus.pos, mode) : null;
        const last = this.lastTask;
        const roundMissTasks = this.round.filter(t => t.status === 'miss');
        const roundMisses = roundMissTasks.length;
        const justMissed = last?.status === 'miss';
        const choose = list => list[Math.floor(this.random() * list.length)];
        const diff = this.difficulty;
        const pendingFocus = focus && !focus.wait && focus.tries < 2 ? original : null;
        const hasHarder = s.edges.some(e => this.chromatic ? e.span > 1 : e.steps > 1);
        const isSecondFocus = Boolean(pendingFocus && (this.chromatic ? pendingFocus.span <= 2 : pendingFocus.steps <= 1));
        // Once a 5-note round has a miss, cushion the rest of the round with graduated,
        // stage-appropriate easy intervals (not just seconds) so the learner recovers
        // cleanly without feeling patronized, while steering toward any pending correction.
        // A missed second can still be corrected after one relief step since it is already a second.
        if (hasHarder && this.shouldCushionRound(roundMisses, justMissed) && (justMissed || !isSecondFocus)) {
          const slotsLeft = ROUND_SIZE - this.round.length;
          const missingGoals = !pendingFocus && status.missingPositions.size
            ? s.goals.filter(g => status.missingPositions.has(g.position))
            : null;
          const fallbackPool = missingGoals?.length ? missingGoals : s.goals;
          const fallbackTarget = !pendingFocus && fallbackPool.length
            ? fallbackPool.reduce((best, g) => !best || Math.abs(g.from.index - from.index) < Math.abs(best.index - from.index) ? g.from : best, null)
            : null;
          const easy = this.pickEasyEdge(from, {
            excludePos: focus?.pos ?? null,
            allowThird: true,
            preferSemitone: this.chromatic && (justMissed || roundMisses >= 2),
            target: pendingFocus?.from ?? fallbackTarget,
            slotsLeft: pendingFocus ? slotsLeft : 0,
            missingPositions: status.missingPositions,
            roundMisses,
            justMissed,
          });
          if (easy) {
            const boostOnlyMiss = roundMissTasks.every(t => t.role === 'boost');
            return { edge: easy, role: (justMissed || boostOnlyMiss) ? 'relief' : 'review', lead: null };
          }
        }
        if (focus && !focus.wait && focus.tries < 2) {
          // One-shot 1-step confusion contrast from the same starting note when a
          // recurring error on a larger interval repeatedly lands on an adjacent neighbor
          // in the same direction (e.g. major third vs perfect fourth).
          if (focus.tries === 0 && focus.misses >= 2 && !focus.control && !this.contrastedFocus.has(focus.pos) &&
              !this.struggling() && from === original.from &&
              (this.chromatic ? original.span > 2 : original.steps > 1)) {
            const playedCounts = new Map();
            for (let i = st.attempts.length - 1; i >= 0; i--) {
              const a = st.attempts[i];
              if (a.pos === focus.pos && a.value === 0 && Number.isInteger(a.played)) {
                playedCounts.set(a.played, (playedCounts.get(a.played) || 0) + 1);
              }
            }
            const confusedMidi = [...playedCounts.entries()].sort((a, b) => b[1] - a[1])[0];
            if (confusedMidi && confusedMidi[1] >= 2) {
              const contrastEdge = (s.moves.get(from) || []).find(m =>
                m.to.midi === confusedMidi[0] && m.position !== focus.pos &&
                m.direction === original.direction && Math.abs(m.span - original.span) <= 2);
              if (contrastEdge) {
                this.contrastedFocus.add(focus.pos);
                return { edge: contrastEdge, role: 'relief', lead: null, contrastFor: focus.pos };
              }
            }
          }
          const leads = s.moves.get(original.from).map(a => a.to);
          const maxLeadStep = this.chromatic ? 3 : 2;
          const alternate = leads.filter(n => !focus.hits.includes(n.midi) && Math.abs(n.index - original.from.index) <= maxLeadStep);
          const nearAlt = alternate.slice().sort((a, b) => Math.abs(a.index - from.index) - Math.abs(b.index - from.index));
          const lead = !focus.control && focus.hits.some(Boolean) && nearAlt.length ? nearAlt[0] : null;
          return { edge: original, role: focus.control ? 'control' : 'correction', lead };
        }
        const direct = s.moves.get(from);
        if (focus && (focus.tries >= 2 || justMissed)) {
          const easy = this.pickEasyEdge(from, { excludePos: focus.pos, allowThird: true, preferSemitone: this.chromatic && justMissed, roundMisses, justMissed });
          if (easy) return { edge: easy, role: 'review' };
        }
        if (this.chromatic && justMissed) {
          const semi = this.pickEasyEdge(from, { excludePos: focus?.pos ?? null, allowThird: true, preferSemitone: true, roundMisses, justMissed });
          if (semi) return { edge: semi, role: last?.role === 'boost' ? 'relief' : 'review', lead: null };
        }
        if (focus?.control && [5, 3].includes(focus.wait) && last?.role !== 'transfer') {
          const others = s.edges.filter(e => e.keys.directions === original.keys.directions && e.position !== focus.pos);
          let edge = null;
          if (this.chromatic && others.length) {
            if (focus.errorType === 'tonal_pull') {
              // Wait 5: reinforce cleanly anchored in current key; Wait 3: re-test against tonal friction (inflected/alien).
              const wantAnchored = focus.wait === 5;
              const matches = others.filter(e => {
                const reg = this.tonal.classifyRegime(e.from.midi, e.to.midi);
                return wantAnchored ? reg === 'anchored' : (reg === 'inflected' || reg === 'alien');
              });
              edge = (matches.length ? matches : others).sort((a, b) => Math.abs(a.from.midi - from.midi) - Math.abs(b.from.midi - from.midi))[0];
            } else if (focus.errorType === 'interval_confusion') {
              // Transpose 3-6 semitones away to enforce pure relative interval size over memorized keys.
              const transposed = others.filter(e => {
                const dPc = mod(e.from.pc - original.from.pc, 12);
                return dPc >= 3 && dPc <= 9;
              });
              edge = (transposed.length ? transposed : others).sort((a, b) => Math.abs(a.from.midi - from.midi) - Math.abs(b.from.midi - from.midi))[0];
            }
          }
          if (!edge) {
            const dist = e => Math.abs(e.from.midi - original.from.midi);
            const routeDist = e => Math.abs(e.from.index - from.index);
            const near = focus.wait === 5;
            const maxReach = !this.chromatic && s.number <= 2 ? 3 : Infinity;
            const reachable = others.filter(e => routeDist(e) <= maxReach);
            const pool = reachable.length ? reachable : others;
            edge = pool.sort((a, b) => (near ? 1 : -1) * (dist(a) - dist(b)))[0] ??
              s.edges.find(e => e.keys.intervals === original.keys.intervals && e.direction !== original.direction);
          }
          if (edge) return { edge, role: 'transfer' };
        }

        const missingQuality = s.goals.find(e => !st.attempts.some(a => a.stage === s.number &&
          edgeByPosition(a.pos, mode)?.keys.intervals === e.keys.intervals && !practiceRole(a.role)));
        const introStages = this.chromatic ? [1, 2, 4, 6, 7, 8, 9, 10] : [1, 3, 7, 8, 11, 12, 13, 14, 15];
        const introduce = !s.final && introStages.includes(s.number) && missingQuality;
        const activeBoosts = activeBoostKeys(p, mode);
        // Session Warm-up: open a fresh session on higher stages with one reliable, inviting move
        // unless already mid-fast-track.
        if (this.sessionWarmup > 0 && !introduce && !focus && !activeBoosts.length && !roundMisses &&
            s.number >= 2 && !status.challenge) {
          this.sessionWarmup = 0;
          const warmPool = direct.filter(e => this.repeatStatus(e) === 'independent' &&
            estimateSuccess(p, this.chromatic ? makeChromaticInterval(e.from, e.to, this.history.at(-2), this.tonal.state) : e, mode) >= .82);
          if (warmPool.length) {
            const bestWarm = warmPool.map(e => ({
              e,
              n: estimateSuccess(p, e, mode) + (s.isNew(e) ? .15 : .35) + this.random() * .2,
            })).sort((a, b) => b.n - a.n)[0].e;
            return { edge: bestWarm, role: s.isNew(bestWarm) && !s.final ? 'new' : 'review', lead: null };
          }
        } else if (this.sessionWarmup > 0) {
          this.sessionWarmup = 0;
        }
        if (diff > 0 && !introduce && !activeBoosts.length && !focus && !justMissed && last?.role !== 'boost') {
          const roundLookahead = this.round.filter(t => t.lookahead).length;
          if (roundLookahead < diff && this.random() < (diff === 1 ? .24 : .40)) {
            const la = this.pickLookaheadEdge(from);
            if (la) return { edge: la, role: 'boost', lead: null, lookahead: true };
          }
        }
        let boostStarts = null;
        if (!introduce && activeBoosts.length) {
          let boostChoices = s.edges.filter(e => edgeMatchesBoost(e, st.boosts));
          if (focus?.control && focus.wait > 0) {
            const nonFocus = boostChoices.filter(e => e.position !== focus.pos);
            if (nonFocus.length) boostChoices = nonFocus;
          }
          if (boostChoices.length) boostStarts = new Set(boostChoices.map(e => e.from));
          const tail = st.attempts.slice(-2);
          const consecutiveBoosts = tail.length === 2 && tail.every(a => a.role === 'boost');
          if (!consecutiveBoosts && boostChoices.length) {
            const boostedIvs = unique(activeBoosts.map(([k]) => (k.endsWith(':up') || k.endsWith(':down')) ? k.slice(0, k.lastIndexOf(':')) : k));
            const roundBoosts = this.round.filter(t => t.role === 'boost').length;
            const slotsLeft = Math.max(1, ROUND_SIZE - this.round.length);
            const minTarget = boostedIvs.length === 1 ? 2 : 3;
            const maxTarget = boostedIvs.length === 1 ? 3 : 4;
            let boostProb = boostedIvs.length >= 3 ? .88 : boostedIvs.length === 2 ? .80 : .68;
            if (roundBoosts < minTarget && slotsLeft <= (minTarget - roundBoosts) + 1) boostProb = Math.max(boostProb, .92);
            else if (roundBoosts >= maxTarget) boostProb = .12;
            const directBoosts = boostChoices.filter(e => e.from === from);
            if (directBoosts.length && this.random() < boostProb) {
              const recentBoosts = st.attempts.slice(-8).filter(a => a.role === 'boost');
              const lastBoost = recentBoosts.at(-1);
              const lastBoostEdge = lastBoost ? edgeByPosition(lastBoost.pos, mode) : null;
              const boostScore = e => {
                const weak = 1 - skillStrength(p, e.keys.directions, mode);
                const samePosCount = recentBoosts.slice(-6).filter(a => a.pos === e.position).length;
                const sameLastPos = lastBoost?.pos === e.position ? 1.1 : 0;
                const sameLastIv = boostedIvs.length > 1 && lastBoostEdge?.keys.intervals === e.keys.intervals ? .9 : 0;
                const recentTarget = this.history.slice(-3).filter(n => n === e.to).length;
                let chromBonus = 0;
                if (this.chromatic) {
                  const reg = this.tonal.classifyRegime(e.from.midi, e.to.midi);
                  const regStat = st.memory.regimes[`${e.keys.directions}:${reg}`];
                  if (regStat && regStat.weight >= 1 && regStat.score / regStat.weight < .78) chromBonus += .5;
                  if (!e.from.natural) chromBonus += .25;
                }
                return weak * 2.2 + chromBonus - sameLastPos - .65 * samePosCount - sameLastIv - .35 * recentTarget + this.random() * .75;
              };
              const edge = directBoosts.map(edge => ({ edge, n: boostScore(edge) })).sort((a, b) => b.n - a.n)[0].edge;
              return { edge, role: 'boost', lead: null };
            }
          }
        }
        const oldSkills = s.pool.filter(k => !s.skills.includes(k));
        const oldReady = oldSkills.length > 0 && oldSkills.every(k => skillReady(p, k, mode));
        const baseShare = this.newShare();
        const focusBoost = !s.final && oldReady &&
          (baseShare >= .6 || (roundMisses === 0 && baseShare >= .4 && status.accuracy >= ADVANCE_ACCURACY)) &&
          (status.missing.length > 0 || status.missingKeys.length > 0 || st.stageNew < s.minNew) ? .24 : 0;
        const probe = status.challenge?.missing.length > 0;
        const preferNew = introduce || probe || this.random() < Math.min(.88, baseShare + focusBoost) || s.number === 1 || s.final;
        let choices = preferNew ? s.goals : direct.filter(e => !s.isNew(e));
        if (introduce) choices = choices.filter(e => e.keys.intervals === missingQuality.keys.intervals);
        if (probe) {
          const untested = choices.filter(e => status.challenge.missing.includes(e.keys.directions));
          if (untested.length) choices = untested;
          const immediate = choices.filter(e => e.from === from && (this.chromatic || s.isNew({ ...e, previous: this.history.at(-2) })));
          if (immediate.length) choices = immediate;
        }
        if (!choices.length) choices = direct;
        // During Focus-Boost, prefer direct interleaving moves so routing steps never steal boost slots from the 5-note round.
        if (boostStarts) {
          const directChoices = choices.filter(e => e.from === from);
          choices = directChoices.length ? directChoices : direct;
        }
        if (focus?.control && focus.wait > 0) {
          const others = choices.filter(e => e.position !== focus.pos);
          if (others.length) choices = others;
        }
        // Hard-defer intervals still in post-error or short-term repeat cooldown
        // whenever independent alternatives exist, preventing self-locking ping-pong
        // loops without causing unnecessary wandering away from stage goals.
        if (!introduce && choices.length) {
          const freshChoices = choices.filter(e => this.repeatStatus(e) === 'independent');
          if (freshChoices.length) choices = freshChoices;
          else if (preferNew) {
            const freshGoals = s.goals.filter(e => this.repeatStatus(e) === 'independent');
            if (freshGoals.length) choices = freshGoals;
            else {
              const freshDirect = direct.filter(e => this.repeatStatus(e) === 'independent');
              if (freshDirect.length) choices = freshDirect;
            }
          } else {
            const freshDirect = direct.filter(e => this.repeatStatus(e) === 'independent');
            if (freshDirect.length) choices = freshDirect;
          }
        }
        const recent = st.attempts.slice(-80).filter(a => !practiceRole(a.role));
        const used = st.evidence[s.final ? 'all' : s.number] || {};
        const finalAccMean = s.final ? mean(s.pool.map(k => mean(skillResults(p, k, mode)))) : 1;
        const missingRegimeSet = new Set(status.missingRegimeSpans || []);
        const rank = new Map();
        const allowRefresh = !s.final && roundMisses === 0 && !this.round.some(t => t.refresher);
        for (const key of s.pool) {
          const results = skillResults(p, key, mode);
          const ready = !s.final && skillReady(p, key, mode);
          const acc = results.length ? mean(results) : 0;
          const weakness = s.final ? 1 - acc : 1 - skillReadiness(p, key, mode);
          const deficit = Math.max(0, (s.final ? FULL_ATTEMPTS : SKILL_READY.attempts) - results.length);
          let need = (ready || s.final ? 0 : 2.2) + weakness * 4.5 + deficit * .4;
          let urgent = false;
          // Lightweight Spaced-Repetition Refresh: gently touch mastered skills unseen for 45+ tasks.
          const stale = allowRefresh && ready && results.length >= 3 && skillStaleness(p, key, mode) >= 45;
          if (stale) need += .85;
          // Final-stage stall prevention: decisively prioritize under-sampled or sub-95% skills over convenient moves.
          if (s.final) {
            if (deficit > 0) {
              need += 3.4 + deficit * .65;
              urgent = true;
            } else if (finalAccMean < FULL_ACCURACY - 1e-10 && acc < FULL_ACCURACY) {
              need += 3.2 + (1 - acc) * 5.0;
              urgent = true;
            }
          }
          rank.set(key, { weight: tempoWeight(p, this.mode, key, mode), need, urgent, stale });
        }
        const previous = this.history.at(-2);
        const boostStartList = boostStarts ? [...boostStarts] : null;
        const pTarget = this.waveTargetProb(this.round.length, roundMisses);
        const score = e => {
          const { weight, need, urgent } = rank.get(e.keys.directions);
          const open = status.missingPositions.has(e.position);
          const repetitions = this.history.slice(-4).filter(n => n === e.to).length;
          let contextBonus = 0;
          let regimeUrgent = false;
          if (this.chromatic) {
            ({ contextBonus, regimeUrgent } = this.chromaticPriority(e, s, missingRegimeSet));
          } else {
            const c = makeInterval(e.from, e.to, e.from === from ? previous : null).keys.contexts;
            const matching = c ? recent.filter(a => a.lead !== null && positions.get(a.pos).keys.degrees === e.keys.degrees &&
              DIATONIC_BY_MIDI.get(a.lead)?.degree === previous.degree).slice(-6) : [];
            if (matching.length >= 4 && matching.filter(a => a.value === 0).length >= 2) contextBonus += .6;
          }
          const isTargetGap = open || urgent || regimeUrgent || status.missingPairs.includes(e.pair);
          const stepDist = Math.abs(e.from.index - from.index);
          const distScale = diff > 0 ? Math.max(.35, 1 - diff * .28) : 1 - diff * .20;
          const distPenalty = (isTargetGap && s.final
            ? Math.min(.65, .06 * stepDist)
            : Math.min(2, (this.chromatic ? .16 : .25) * stepDist)) * distScale;
          const boostLeadBonus = boostStarts
            ? (boostStarts.has(e.to) ? 1.6 : -.25 * Math.min(...boostStartList.map(n => Math.abs(n.index - e.to.index))))
            : 0;
          const needScale = diff > 0 ? 1 + diff * .28 : Math.max(.55, 1 + diff * .20);
          const sameStartBonus = diff > 0 ? Math.max(.4, 1.4 - diff * .45) : 1.4 - diff * .25;
          const ctxEdge = this.chromatic ? makeChromaticInterval(e.from, e.to, e.from === from ? previous : null, this.tonal.state) : e;
          const pSuccess = estimateSuccess(p, ctxEdge, mode);
          const comfortBonus = diff < 0 ? (-diff) * .65 * pSuccess : 0;
          const flowReach = stepDist === 0 ? 1 : stepDist === 1 ? .3 : 0;
          const flowWave = (introduce || probe || !flowReach) ? 0 : (s.final ? .35 : 1.0) * flowReach * this.waveBonus(pSuccess, pTarget);
          const rep = this.repeatStatus(e);
          const repeatPenalty = rep === 'post-error-pos' ? 5.0
            : rep === 'post-error-dir' ? 3.2
            : rep === 'recent-repeat' ? (e.from === from ? 1.1 : 1.8)
            : 0;
          return (1 + need * needScale + (open ? 3 : 0) + (status.missingPairs.includes(e.pair) ? 1 : 0) +
            (e.from === from ? sameStartBonus : 0) + contextBonus + boostLeadBonus + comfortBonus + flowWave - .18 * repetitions + this.random() * .65) * weight - distPenalty - repeatPenalty;
        };
        let edge = choices.map(edge => ({ edge, n: score(edge) })).sort((a, b) => b.n - a.n)[0].edge;
        const role = preferNew && !s.final && s.isNew(edge) ? 'new' : 'review';
        const refresher = Boolean(rank.get(edge.keys.directions)?.stale);
        let lead = null;
        if (!this.chromatic && preferNew && s.goalPositions.has(edge.position)) {
          const leads = s.moves.get(edge.from).map(a => a.to).filter(n => s.number !== 10 || s.isNew({ ...edge, previous: n }));
          const unused = leads.filter(n => !used[edge.position]?.includes(n.midi));
          const needsLead = !probe && status.missingKeys.includes(edge.keys.directions) &&
            s.bySkill.get(edge.keys.directions).length < 3 && used[edge.position] && unused.length;
          if (s.number === 10 || needsLead) {
            const pool = unused.length ? unused : leads;
            lead = edge.from === from && pool.includes(previous) ? previous : pool.includes(from) ? from : choose(pool);
          }
        }
        return { edge, role, lead, refresher };
      }

      // Pick the skill first, then reach its starting note through playable pairs.
      // This also lets a rare silent leap be practised in both directions.
      planPair(last, starts) {
        const s = this.playableStage, st = this.state, mode = this.trainingMode;
        if (s.triple && s.moves.size === 2 && !this.preview)
          return { edge: s.moves.get(starts[0])[0], role: 'review' };
        const pick = list => list[Math.floor(this.random() * list.length)];
        const audible = s.edges.filter(e => !e.silent);
        const reachable = e => e.silent ? e.from === last : starts.includes(e.from);
        if (this.preview) {
          const targets = audible.filter(e => e.keys.intervals === this.preview.key);
          const direct = targets.filter(reachable);
          return { edge: pick(direct.length ? direct : targets), role: 'boost' };
        }
        const focus = st.focus.find(f => !f.wait && s.edges.some(e => e.position === f.pos));
        if (focus && this.lastTask?.role !== 'correction') {
          return { edge: edgeByPosition(focus.pos, mode), role: focus.control ? 'control' : 'correction' };
        }
        const diff = this.difficulty;
        const transfer = st.focus.find(f => f.control && [5, 3].includes(f.wait) && s.edges.some(e => e.position === f.pos));
        if (transfer && this.lastTask?.role !== 'transfer') {
          const original = edgeByPosition(transfer.pos, mode);
          const options = s.edges.filter(e => e.position !== transfer.pos && e.keys.directions === original.keys.directions);
          if (options.length) {
            let chosen = null;
            if (this.chromatic && !original.silent) {
              if (transfer.errorType === 'tonal_pull') {
                const wantAnchored = transfer.wait === 5;
                const matches = options.filter(e => {
                  const reg = this.tonal.classifyRegime(e.from.midi, e.to.midi);
                  return wantAnchored ? reg === 'anchored' : (reg === 'inflected' || reg === 'alien');
                });
                if (matches.length) chosen = pick(matches);
              } else if (transfer.errorType === 'interval_confusion') {
                const transposed = options.filter(e => {
                  const dPc = mod(e.from.pc - original.from.pc, 12);
                  return dPc >= 3 && dPc <= 9;
                });
                if (transposed.length) chosen = pick(transposed);
              }
            }
            if (!chosen) {
              const dist = e => Math.abs(e.from.midi - original.from.midi);
              const near = transfer.wait === 5;
              chosen = options.slice().sort((a, b) => (near ? 1 : -1) * (dist(a) - dist(b)))[0];
            }
            return { edge: chosen, role: 'transfer' };
          }
        }
        if (Object.keys(st.boosts).length && this.lastTask?.role !== 'boost' && this.random() < .7) {
          const targets = audible.filter(e => edgeMatchesBoost(e, st.boosts));
          if (targets.length) return { edge: pick(targets), role: 'boost' };
        }
        const status = stageStatus(this.profile, mode);
        const probe = !s.stepShare && status.challenge?.missing.length > 0;
        const fresh = s.final || this.random() < this.newShare();
        const revisitLinks = last && s.maxLink && this.random() < .28;
        let candidates = fresh && s.goals.length ? s.goals :
          revisitLinks ? s.entries.get(last).filter(e => starts.includes(e.to)) : audible;
        if (candidates.length) {
          const freshCandidates = candidates.filter(e => this.repeatStatus(e) === 'independent');
          if (freshCandidates.length) candidates = freshCandidates;
          else {
            const freshAlt = audible.filter(e => this.repeatStatus(e) === 'independent');
            if (freshAlt.length) candidates = freshAlt;
          }
        }
        const weights = new Map();
        const missingRegimes = new Set(status.missingRegimeSpans);
        const afterFirst = new Map();
        const recent = this.history.slice(-4);
        const roundMisses = this.round.filter(t => t.status === 'miss').length;
        const pTarget = this.waveTargetProb(this.round.length, roundMisses);
        const allowRefresh = !s.final && roundMisses === 0 && !this.round.some(t => t.refresher);
        const introRamp = s.number === 1 && st.stageLog.length < 5;
        const needMul = diff > 0 ? 4 + diff * 1.6 : Math.max(2.2, 4 + diff * .8);
        const hardMul = diff > 0 ? 1.6 + diff * .9 : (introRamp ? 2 : .6);
        const directBonus = diff > 0 ? Math.max(.7, 1.8 - diff * .45) : 1.8 - diff * .3;
        let best = -Infinity, edge = null;
        for (const e of candidates) {
          const k = e.keys.directions;
          if (!weights.has(k)) {
            const results = skillResults(this.profile, k, mode);
            const ready = !s.final && skillReady(this.profile, k, mode);
            const need = s.final ? Math.max(0, FULL_ATTEMPTS - results.length) + 1 - mean(results)
              : 1 - skillReadiness(this.profile, k, mode);
            const staleBonus = allowRefresh && ready && results.length >= 3 && skillStaleness(this.profile, k, mode) >= 45 ? .8 : 0;
            weights.set(k, needMul * need + staleBonus + tempoWeight(this.profile, this.mode, k, mode));
          }
          const direct = reachable(e);
          let context = e, bonus = 0;
          if (direct) {
            // A sounding interval is heard in the key suggested by its opening
            // note. Simulate that note once per candidate start, without committing it.
            let tonal = this.tonal;
            if (this.chromatic && !e.silent) {
              if (!afterFirst.has(e.from)) {
                const next = this.tonal.clone();
                next.observe(e.from.midi);
                afterFirst.set(e.from, next);
              }
              tonal = afterFirst.get(e.from);
            }
            context = e.silent ? silentInterval(e.from, e.to, this.history.at(-2), tonal.state)
              : this.chromatic ? makeChromaticInterval(e.from, e.to, last, tonal.state) : makeInterval(e.from, e.to, last);
            if (this.chromatic) bonus = this.chromaticPriority(context, s, missingRegimes, tonal).contextBonus;
          }
          const pSuccess = estimateSuccess(this.profile, context, mode);
          const flowWave = (probe || !direct || introRamp) ? 0 : (s.final ? .35 : 1.0) * this.waveBonus(pSuccess, pTarget);
          const rep = this.repeatStatus(e);
          const repeatPenalty = rep === 'post-error-pos' ? 5.0
            : rep === 'post-error-dir' ? 3.2
            : rep === 'recent-repeat' ? (direct ? 1.1 : 1.8)
            : 0;
          const probeBonus = probe && status.challenge.missing.includes(k) ? 2.2 : 0;
          const score = weights.get(k) + bonus + probeBonus + (status.missingPositions.has(e.position) ? 4 : 0) +
            (status.missingPairs.includes(e.pair) ? 2 : 0) + (direct ? directBonus : 0) +
            flowWave + (1 - pSuccess) * hardMul - (recent.includes(e.to) ? .65 : 0) - repeatPenalty +
            this.random() * 1.5;
          if (score > best) { best = score; edge = e; }
        }
        if (this.sessionWarmup > 0) this.sessionWarmup = 0;
        return { edge, role: fresh ? 'new' : 'review' };
      }

      nextStepBalance() {
        const seen = this.state.stageLog.length;
        let share = this.stage.number === 1 && seen < 10 ? (seen < 5 ? .334 : .40) : this.stage.stepShare;
        const diff = this.difficulty;
        if (diff) share = clamp(share + (diff > 0 ? diff * .12 : diff * .08), .12, 1);
        return Math.min(1, this.stepBalance + share);
      }

      repeatsPhrase(notes) {
        return this.lastPhrase && notes.every((n, i) => n === this.lastPhrase[i]);
      }

      // Keep the planned opening if possible. At a range boundary the
      // opening itself can have just one legal continuation.
      varyPhrase(notes, starts, last) {
        const s = this.playableStage;
        const openings = unique([notes[0], ...starts, last].filter(Boolean));
        for (const first of openings) {
          for (const { to: second } of s.moves.get(first)) {
            if (!this.triple) {
              if (!this.repeatsPhrase([first, second])) return [first, second];
            } else {
              for (const { to: third } of s.moves.get(second)) {
                if (!this.repeatsPhrase([first, second, third])) return [first, second, third];
              }
            }
          }
        }
      }

      addPair(startNote = null) {
        const s = this.playableStage;
        const prior = this.preview ? this.round.at(-1)?.notes.at(-1) : this.history.at(-1);
        const last = s.contains(prior) ? prior : null;
        const roundMissTasks = this.round.filter(t => t.status === 'miss');
        const roundMisses = roundMissTasks.length;
        // Post-error round cushion for pairs & triples: silent unison (Prime) + sounding
        // seconds (at most thirds) on every leg to protect <= 1 error per 5-note round.
        if (!this.preview && last && !(s.triple && s.moves.size === 2) && this.shouldCushionRound(roundMisses)) {
          const pendingFocus = this.state.focus.find(f => !f.wait && s.edges.some(e => e.position === f.pos));
          const steerTarget = pendingFocus ? edgeByPosition(pendingFocus.pos, this.trainingMode)?.from : null;
          const easyNotes = this.pickEasyPhrase(last, steerTarget);
          if (easyNotes) {
            this.goal = null;
            const boostOnlyMiss = roundMissTasks.every(t => t.role === 'boost');
            const role = (this.lastTask?.status === 'miss' || boostOnlyMiss) ? 'relief' : 'review';
            return this.pushPhrase(easyNotes, last, role);
          }
        }
        let starts = last ? s.entries.get(last).filter(this.stage.allowsLink).map(e => e.to)
          : this.preview ? [...s.moves.keys()] : [startNote ?? s.first];
        if (last && s.stepShare && !this.preview) {
          // Carry fractional steps across rounds. Count actual transitions only,
          // including a deliberately repeated step in a correction exercise.
          const balance = this.nextStepBalance();
          const introJustStepped = s.number === 1 && this.state.stageLog.length < 5 && this.lastTask?.link?.steps > 0;
          const step = this.lastTask?.link && this.lastTask.status !== 'miss' && !introJustStepped &&
            (balance >= 1 || this.goal?.edge.from !== last && this.random() < balance);
          starts = step ? starts.filter(n => n !== last) : [last];
        }
        // After silent seconds, recall the opening of the last phrase
        // before requiring an unaided third from its end. Only a different
        // continuation is useful here. Leave corrections and boosts alone.
        const opening = this.lastPhrase?.[0];
        if (!this.preview && !this.goal && last && this.lastTask?.status === 'hit' &&
            (!s.stepShare || this.lastTask.link && starts.includes(last)) &&
            this.lastTask.notes === this.lastPhrase && s.contains(opening) &&
            (!this.triple || s.maxLink >= 2) && Math.abs(last.midi - opening.midi) > 2 &&
            !this.state.focus.some(f => !f.wait) && !Object.keys(this.state.boosts).length &&
            this.random() < .28) {
          const options = s.moves.get(opening).filter(e => e.to !== this.lastPhrase[1]);
          if (options.length) {
            const second = options[Math.floor(this.random() * options.length)].to;
            const notes = [opening, second];
            if (this.triple) {
              const moves = s.moves.get(second);
              notes.push(moves[Math.floor(this.random() * moves.length)].to);
            }
            return this.pushPhrase(notes, last, 'review', true);
          }
        }
        const diff = this.difficulty;
        if (diff > 0 && !this.preview && !this.goal && this.lastTask && !Object.keys(this.state.boosts).length &&
            !this.state.focus.some(f => !f.wait) && this.lastTask.status !== 'miss' && this.lastTask.role !== 'boost') {
          const roundLookahead = this.round.filter(t => t.lookahead).length;
          if (roundLookahead < diff && this.random() < (diff === 1 ? .24 : .40)) {
            const laNotes = this.pickLookaheadPair(last);
            if (laNotes) return this.pushPhrase(laNotes, last, 'boost', false, true);
          }
        }
        const goal = (!this.preview && this.goal) || this.planPair(last, starts);
        const { edge } = goal;
        let first, second, role = goal.role;
        if (edge.silent && last === edge.from) {
          first = edge.to;
          // Give the new silent jump a familiar, usually small, sounding answer.
          const pool = s.moves.get(first);
          const smallLimitProb = diff ? clamp(.75 - diff * .20, .25, .95) : .75;
          const limit = this.random() < smallLimitProb ? 2 : Infinity;
          let choices = pool.filter(e => e.steps <= limit);
          const freshChoices = choices.filter(e => this.repeatStatus(e) === 'independent');
          if (freshChoices.length) choices = freshChoices;
          second = choices[Math.floor(this.random() * choices.length)].to;
        } else if (!edge.silent && starts.includes(edge.from)) {
          first = edge.from;
          second = edge.to;
        } else {
          // Move toward a remote target without exceeding either interval limit.
          const distance = n => Math.abs(n.index - edge.from.index);
          // A triple has two sounding steps. Landing on a silent target one
          // note too early forces us off it again and can cause an endless loop.
          const endCosts = this.triple ? new Map() : null;
          if (this.triple) for (const [n, moves] of s.moves) {
            endCosts.set(n, !edge.silent && n === edge.from ? -1 : Math.min(...moves.map(m => distance(m.to))));
          }
          let best = Infinity;
          for (const entry of starts) for (const e of s.moves.get(entry)) {
            const cost = (endCosts?.get(e.to) ?? distance(e.to)) +
              .02 * Math.abs(entry.index - (last ?? s.first).index) + this.random() * .1;
            if (cost < best) { first = entry; second = e.to; best = cost; }
          }
          role = this.preview || goal.role === 'boost' ? 'boost' : 'review';
        }
        const notes = [first, second];
        let reached = edge.silent ? last === edge.from && first === edge.to : first === edge.from && second === edge.to;
        if (this.triple) {
          // Use the last leg to reach a distant starting pitch, or practise a
          // weaker sounding interval. Neither leg may leave the current range.
          const options = s.moves.get(second);
          let third, best = -Infinity;
          for (const move of options) {
            const rep = this.repeatStatus(move);
            const repPen = rep === 'post-error-pos' ? 1.8 : rep === 'post-error-dir' ? 1.2 : rep === 'recent-repeat' ? .6 : 0;
            const score = !reached ? -Math.abs(move.to.index - edge.from.index) - repPen * .25 + this.random() * .1
              : this.random() + (1 - skillReadiness(this.profile, move.keys.directions)) * .7 - repPen
                - (move.to === first ? .35 : 0) - (Math.abs(first.midi - second.midi) > 5 && move.span > 5 ? .4 : 0);
            if (score > best) { third = move.to; best = score; }
          }
          if (!reached && !edge.silent && second === edge.from) {
            third = edge.to;
            reached = true;
            role = goal.role;
          }
          notes.push(third);
        }
        if (this.repeatsPhrase(notes)) {
          const alternative = this.varyPhrase(notes, starts, last);
          if (!this.preview && s.moves.size > 2) this.goal = goal;
          return this.pushPhrase(alternative, last, this.preview ? 'boost' : 'review');
        }
        if (!this.preview) this.goal = reached ? null : goal;
        this.pushPhrase(notes, last, role);
      }

      pushPhrase(notes, last, role, recall = false, lookahead = false) {
        const s = this.playableStage, first = notes[0];
        // A recalled opening practises a unison with that earlier note,
        // not an unintroduced leap from the last note.
        const link = recall ? silentInterval(first, first, last, this.tonal.state)
          : last ? silentInterval(last, first, this.preview ? null : this.history.at(-2), this.tonal.state) : null;
        if (link && s.stepShare && !this.preview && !lookahead && role !== 'relief') this.stepBalance = this.nextStepBalance() - (link.steps ? 1 : 0);
        const tonal = this.chromatic ? this.tonal.clone() : null;
        const intervals = [link];
        for (let i = 1; i < notes.length; i++) {
          const from = notes[i - 1], previous = notes[i - 2] ?? last;
          intervals.push(this.chromatic ? makeChromaticInterval(from, notes[i], previous, tonal.observe(from.midi))
            : makeInterval(from, notes[i], previous));
        }
        const heard = intervals[1];
        const fresh = !lookahead && intervals.some(e => e && s.isNew(e));
        this.round.push({ id: ++taskSequence, stage: s.number, notes, intervals, link, heard, fresh, recall, lookahead,
          index: 0, times: [], note: first, interval: link, role, status: 'open', replays: 0 });
      }

      resetPair() {
        const task = this.current;
        if (!task?.notes || !task.index) return;
        task.index = 0;
        task.note = task.notes[0];
        task.interval = task.link;
        this.lastPlayedMidi = task.beforePair;
      }

      recordPair(task, value, elapsed, playedMidi = null) {
        if (this.preview) return;
        const st = this.state, p = this.profile;
        const regular = !practiceRole(task.role);
        const step = ++this.taskStep;
        const observed = [];
        // Only observed answers enter the skill history. A wrong opening says
        // nothing about the second interval, and retries cannot turn a miss into a hit.
        // Post-error repeats and short-term auditory-memory repeats are excluded
        // symmetrically from skill/stage stats so echoes never inflate mastery
        // and repeated misses never cause a downward spiral.
        const recordPart = (index, result, sec) => {
          if (index === 0 && task.anchor) return;
          const e = task.intervals[index];
          if (!e) return;
          const repeat = this.repeatStatus(e, task, step);
          const isPostError = repeat === 'post-error-pos' || repeat === 'post-error-dir';
          // Post-error repeats and short-term auditory repeats are excluded
          // symmetrically from skill/stage stats so echoes never inflate mastery
          // and repeated misses never cause an asymmetric downward spiral.
          const suppressed = isPostError || repeat === 'recent-repeat';
          const scored = regular && !suppressed;
          const memScale = task.role === 'boost' ? BOOST_MEMORY_WEIGHT
            : isPostError ? (result === 0 ? POST_ERROR_MISS_MEMORY_WEIGHT : 0)
            : repeat === 'recent-repeat' ? RECENT_REPEAT_MEMORY_WEIGHT
            : 1;
          observed.push({ e, repeat, suppressed, result });
          recordAttempt(p, e, result, scored, this.trainingMode, memScale);
          const lead = e.previous?.midi ?? null;
          const attempt = { pos: e.position, lead, role: task.role, value: result,
            stage: task.stage, help: task.replays > 0 };
          if (this.triple && index) attempt.part = index;
          this.markStudy(task, attempt, index);
          if (result === 0) attempt.played = playedMidi;
          if (this.chromatic) {
            attempt.regime = e.regime;
            attempt.errorType = null;
            attempt.played = result === 0 ? playedMidi : null;
            if (result === 0) {
              const context = this.tonal.clone();
              for (let i = 0; i < task.index; i++) context.observe(task.notes[i].midi);
              attempt.errorType = diagnoseChromaticError(e.to.midi, playedMidi, context.state);
              if (task.role !== 'boost') st.errorStats[attempt.errorType]++;
            }
            if (scored) {
              st.regimeStats[e.regime][1]++;
              if (result === 1) st.regimeStats[e.regime][0]++;
              if (!e.silent && value === 1) {
                const regs = st.regimeEvidence[e.keys.intervals] ||= [];
                if (!regs.includes(e.regime)) regs.push(e.regime);
              }
            }
          }
          if (suppressed) {
            attempt.repeat = isPostError ? 'post-error' : 'recent';
          }
          pushLimited(st.attempts, attempt, 600);
          if (task.role !== 'boost' && (!result || st.focus.some(f => f.pos === e.position))) {
            this.updateFocus({ interval: e, role: task.role }, result, attempt.errorType);
          }
          if (!scored) return;
          if (result === 1) {
            if (st.pausedTimes[e.position]) st.pausedTimes[e.position]--;
            else recordTime(p, { interval: e, timeInvalid: task.timeInvalid }, sec, this.mode);
          }
          if (value === 1) {
            for (const key of this.stage.isNew(e) ? ['all', task.stage] : ['all']) {
              const leads = (st.evidence[key] ||= {})[e.position] ||= [];
              if (!leads.includes(lead)) leads.push(lead);
            }
          }
          if (!e.silent) {
            const milestone = recordAccuracyMilestone(p, e, this.trainingMode);
            if (milestone) this.events.push({ type: 'accuracy', ...milestone });
          }
        };
        for (const f of st.focus) {
          if (f.wait) f.wait--;
          if (regular) f.tries = 0;
        }
        for (let i = 0; i < task.index; i++) recordPart(i, task.replays ? ASSISTED : 1, task.times[i]);
        recordPart(task.index, value, elapsed);
        if (task.role !== 'boost') {
          this.updateFlow(value === 1);
          const lastObs = observed.at(-1)?.e;
          if (lastObs) pushLimited(this.recentDifficulties, estimateSuccess(p, lastObs, this.trainingMode), 3);
        }
        for (const o of observed) this.rememberInterval(o.e, o.result === 0, task.role, step);
        if (!regular) return;
        if (!task.anchor || task.study?.part !== 0) this.updateStudy(task, value);
        const anyPostErrorSuppressed = observed.some(o => o.suppressed && (o.repeat === 'post-error-pos' || o.repeat === 'post-error-dir'));
        const hasScored = observed.some(o => !o.suppressed);
        const hasScoredTarget = observed.some(o => !o.suppressed && (!o.e.silent || o.e.span > 0 || this.stage.isNew(o.e)));
        const hasScoredFresh = observed.some(o => !o.suppressed && this.stage.isNew(o.e));
        if (!anyPostErrorSuppressed && (hasScoredTarget || (observed.length === 1 && hasScored))) {
          pushLimited(st.stageLog, value, STAGE_WINDOW);
        }
        if (task.fresh && !anyPostErrorSuppressed && hasScoredFresh) {
          pushLimited(st.newLog, value, NEW_WINDOW);
          st.stageNew = Math.min(999, st.stageNew + 1);
        }
        if (!st.completed && this.stage.final && finalMastery(p, this.trainingMode) === 1) {
          st.completed = true;
          if (Array.isArray(st.masteredStages)) {
            st.masteredStages = course(p, this.trainingMode).stages.map(s => s.number);
          }
          this.events.push({ type: 'complete', mode: this.trainingMode });
        }
      }

      answerPair(task, midi, elapsed, answer) {
        const missed = task.status === 'miss';
        if (answer === 'wrong') {
          if (!missed) this.recordPair(task, 0, null, midi);
          task.status = 'miss';
          task.timeInvalid = true;
          this.resetPair();
          return 'wrong';
        }
        if (task.index < task.notes.length - 1) {
          if (!task.index) task.beforePair = this.lastPlayedMidi;
          this.lastPlayedMidi = midi;
          task.times[task.index++] = elapsed;
          task.note = task.notes[task.index];
          task.interval = task.intervals[task.index];
          return 'partial';
        }
        if (!missed) {
          task.status = 'hit';
          this.recordPair(task, task.replays ? ASSISTED : 1, elapsed);
        }
        this.lastPhrase = task.notes;
        if (!this.preview) {
          if (this.chromatic) for (const note of task.notes) this.tonal.observe(note.midi);
          this.history.push(...task.notes);
          if (this.history.length > 6) this.history.splice(0, this.history.length - 6);
          this.rememberPitches(task.notes.map(n => n.midi));
          this.lastTask = task;
        }
        this.lastPlayedMidi = midi;
        this.addPoints(missed ? 8 : 20);
        if (this.round.length < ROUND_SIZE) this.addNextTask();
        else this.finishRound();
        return 'correct';
      }

      // One short passage per round at most. A queued check is never a
      // prerequisite for promotion. Corrections and explicit boosts take priority.
      addStudyTask() {
        const st = this.state, s = this.stage, mode = this.trainingMode, last = this.history.at(-1);
        if (this.goal || !s.contains(last) || !this.lastTask || this.lastTask.status === 'miss' ||
            Object.keys(st.boosts).length || st.focus.some(f => s.edges.some(e => e.position === f.pos))) {
          this.studyPlan = null;
          return false;
        }
        if (!this.studyPlan) {
          if (this.studyRound === st.rounds || this.studyPause || this.round.length > 2 ||
              this.struggling() || this.round.some(t => t.status === 'miss') ||
              st.stageLog.length >= 5 && mean(st.stageLog.slice(-5)) < .8) return false;
          this.studyRound = st.rounds;
          const playable = q => {
            const e = edgeByPosition(q.pos, mode);
            return studyMoves(s, e).includes(e) && (q.lead === null || studyLead(s, e, q.part, q.lead));
          };
          st.studies = st.studies.filter(playable);
          let q = st.studies.find(item => !item.wait);
          if (!q && st.studies.length < 2 && st.attempts.slice(-121).some(a => !a.value)) {
            q = findStudy(this.profile, mode, s);
            if (q) st.studies.push(q);
          }
          if (!q) return false;
          const e = edgeByPosition(q.pos, mode);
          const contrast = studyMoves(s, e).find(m => m.to.midi === q.other);
          if (q.phase === 'contrast' && !contrast) q.phase = 'isolate';
          const target = q.phase === 'contrast' ? contrast : e;
          const context = studyLead(s, e, q.part, q.lead);
          const testing = q.phase === 'check' || q.phase === 'retain';
          const tasks = studyPath(s, this.history, target, q.part, testing ? context : null,
            testing ? null : context, 3);
          if (!tasks) {
            // Let the regular lesson bring us closer instead of adding a long detour.
            q.wait = 3;
            st.studies.push(st.studies.shift());
            return false;
          }
          this.studyPlan = { q, tasks };
          // Budget one fifth of regular play, including every approach note or phrase.
          this.studyPause = tasks.length * ROUND_SIZE;
        }
        const { q, tasks } = this.studyPlan;
        const notes = tasks.shift();
        if (this.paired && this.repeatsPhrase(notes)) {
          this.studyPlan = null;
          q.wait = 1;
          return false;
        }
        if (this.paired) this.pushPhrase(notes, last, 'review');
        else this.addTask(notes[0], this.buildEdge(last, notes[0], this.history.at(-2)), 'review');
        if (!tasks.length) {
          this.current.study = q;
          this.studyPlan = null;
        }
        return true;
      }

      // An ordinary question can already be the due test. Only use the correct
      // slot and, for contextual problems, the same incoming interval.
      markStudy(task, attempt, part) {
        if (!task.study && (task.role === 'new' || task.role === 'review') && !Object.keys(this.state.boosts).length) {
          const due = this.state.studies.find(q => !q.wait && (q.phase === 'check' || q.phase === 'retain') &&
            q.pos === attempt.pos && part === q.part && (q.lead === null || q.lead === attempt.lead));
          if (due) task.study = due;
        }
        if (task.study?.part === part) attempt.study = task.study.phase;
      }

      // Count ordinary tasks, not individual notes, failed retries or preview rounds.
      // Score a probe only when the relevant leg was actually observed.
      updateStudy(task, value) {
        if (this.studyPause) this.studyPause--;
        const q = task.study;
        for (const item of this.state.studies) if (item !== q && item.wait) item.wait--;
        if (value !== 1) this.studyPlan = null;
        if (!q) return;
        if (this.paired && task.index < q.part) { q.wait = 4; return; }
        const result = this.paired && task.index > q.part ? (task.replays ? ASSISTED : 1) : value;
        if (result !== 1) {
          q.wait = result === ASSISTED ? 5 : 9;
          if (!result) q.phase = 'isolate';
        } else if (q.phase === 'contrast') {
          q.phase = 'isolate'; q.wait = 1;
        } else if (q.phase === 'isolate') {
          q.phase = 'check'; q.wait = 6;
        } else if (q.phase === 'check') {
          const e = edgeByPosition(q.pos, this.trainingMode);
          if (e) {
            this.flowLevel = clamp(this.flowLevel + .16, 0, 1);
            this.events.push({ type: 'breakthrough', key: e.keys.directions, title: intervalName(e), chromatic: this.chromatic, source: 'study' });
          }
          q.phase = 'retain'; q.wait = 20;
          varyStudy(q, this.state, this.trainingMode, this.stage);
        } else {
          const e = edgeByPosition(q.pos, this.trainingMode);
          if (e) {
            this.flowLevel = clamp(this.flowLevel + .18, 0, 1);
            this.events.push({ type: 'breakthrough', key: e.keys.directions, title: intervalName(e), chromatic: this.chromatic, source: 'study' });
          }
          this.state.studies = this.state.studies.filter(item => item !== q);
        }
      }

      addNextTask() {
        if (!this.preview && this.addStudyTask()) return;
        if (this.paired) return this.addPair();
        if (this.preview) {
          const from = this.round.at(-1).note, to = this.preview.notes[this.round.length];
          this.addTask(to, this.buildEdge(from, to, this.round.at(-2)?.note), 'boost');
          return;
        }
        const s = this.stage, from = this.history.at(-1), previous = this.history.at(-2);
        const allFrom = this.chromatic ? CHROMATIC_INTERVALS_FROM_NOTE : INTERVALS_FROM_NOTE;
        if (!s.contains(from)) {
          const gap = n => Math.max(s.low - n.midi, n.midi - s.high, 0);
          const maxRet = this.chromatic ? 4 : 2;
          const route = allFrom.get(from).filter(e => s.allowed(e) && (this.chromatic ? e.span <= maxRet : e.steps <= maxRet) && gap(e.to) < gap(from))
            .sort((a, b) => gap(a.to) - gap(b.to))[0];
          this.addTask(route.to, this.buildEdge(from, route.to, previous), 'return');
          return;
        }
        this.goal ||= this.plan(from);
        const { edge, role, lead, lookahead, contrastFor, refresher } = this.goal;
        if (from === edge.from && (!lead || lead === previous)) {
          this.goal = null;
          this.addTask(edge.to, this.buildEdge(from, edge.to, previous), role, Boolean(lookahead));
          if (contrastFor) this.current.contrastFor = contrastFor;
          if (refresher) this.current.refresher = true;
          return;
        }
        const target = lead || edge.from;
        let next;
        if (from === lead) next = edge.from;
        else {
          const roundMisses = this.round.filter(t => t.status === 'miss').length;
          const justMissed = this.lastTask?.status === 'miss';
          if (this.chromatic && role === 'correction' && (justMissed || roundMisses > 0)) {
            const toward = s.moves.get(from).filter(e => e.span === 1 &&
              Math.abs(e.to.midi - target.midi) < Math.abs(from.midi - target.midi));
            const semiProb = justMissed ? .82 : roundMisses >= 2 ? .88 : .65;
            if (toward.length && this.random() < semiProb) next = toward[0].to;
          }
          if (!next) {
            const newStruggling = this.state.newLog.length >= 4 && mean(this.state.newLog.slice(-6)) < .5;
            const avoidReverse = !lead && from === edge.to && edge.span >= 5;
            const tighten = justMissed || roundMisses >= 2 || avoidReverse || newStruggling;
            const easyLimit = this.chromatic
              ? (tighten ? 2 : 4)
              : (tighten ? 1 : 2);
            const focusSet = new Set(this.state.focus.map(f => f.pos));
            const easy = { moves: new Map([...s.moves].map(([n, edges]) => [n, edges.filter(e =>
              (this.chromatic ? e.span : e.steps) <= easyLimit && !(s.isNew(e) && (newStruggling || focusSet.has(e.position))))])) };
            const wanted = e => e.from === target;
            let distance = movesUntil(easy, wanted);
            let useEasy = roundMisses > 0 || avoidReverse || newStruggling
              ? Number.isFinite(distance.get(from))
              : (role === 'correction' ? distance.get(from) <= 3 : distance.get(from) <= 1);
            let routes = useEasy ? (easy.moves.get(from) || []).filter(e => distance.get(e.to) < distance.get(from)) : [];
            if (!routes.length) {
              useEasy = false;
              distance = movesUntil(s, wanted);
              routes = (s.moves.get(from) || []).filter(e => distance.get(e.to) < distance.get(from));
            }
            if (!routes.length) routes = s.moves.get(from) || [];
            const rank = e => {
              const ctxE = this.chromatic ? makeChromaticInterval(e.from, e.to, previous, this.tonal.state) : e;
              const sameGoalDir = e.keys.directions === edge.keys.directions ? .8 : 0;
              const revGoal = e.span >= 5 && e.from === edge.to && e.to === edge.from ? 2.0 : 0;
              const inFocus = focusSet.has(e.position) ? 1.5 : 0;
              const newPen = newStruggling && s.isNew(e) ? 2.0 : 0;
              return estimateSuccess(this.profile, ctxE, this.trainingMode) + (useEasy && !s.isNew(e) ? .3 : 0) - sameGoalDir - revGoal - inFocus - newPen + this.random() * .12;
            };
            next = routes.map(e => ({ e, n: rank(e) })).sort((a, b) => b.n - a.n)[0].e.to;
          }
        }
        this.addTask(next, this.buildEdge(from, next, previous), role === 'correction' ? 'relief' : 'route');
      }

      updateFocus(task, value, errorType = null) {
        const st = this.state, pos = task.interval.position;
        if (!this.paired) for (const f of st.focus) {
          if (f.wait && f.pos !== pos) f.wait--;
          if (!practiceRole(task.role) && this.round.every(t => t.status !== 'miss')) f.tries = 0;
        }
        let f = st.focus.find(f => f.pos === pos);
        const recent = st.attempts.filter(a => a.pos === pos).slice(-4);
        if (f?.control && f.wait && task.role !== 'control' && value !== 1) f.wait = 5;
        const repeated = recent.filter(a => a.value === 0).length >= 2;
        if (value === 0) {
          this.goal = null;
          if (!f) {
            f = this.chromatic
              ? { pos, wait: 0, misses: 0, tries: 0, hits: [], control: false, errorType }
              : { pos, wait: 0, misses: 0, tries: 0, hits: [], control: false };
            st.focus.push(f);
          } else if (this.chromatic && errorType) {
            f.errorType = errorType;
          }
          f.misses = repeated || f.misses >= 2 ? Math.max(2, Math.min(99, f.misses + 1)) : 1;
          f.control = false;
          if (repeated) st.pausedTimes[pos] = 3;
          if (task.role === 'control') f.hits = [];
          if (st.focus.length > 4) st.focus.sort((a, b) => b.misses - a.misses || a.wait - b.wait);
          st.focus.length = Math.min(4, st.focus.length);
        }
        if (!f) return;
        if (task.role === 'correction') {
          // A single slip gets one retry. Reserve the transfer sequence for recurring errors.
          if (value === 1 && f.misses === 1) {
            st.focus.splice(st.focus.indexOf(f), 1);
            return;
          }
          f.tries++;
          pushLimited(f.hits, value === 1 ? task.interval.previous?.midi ?? null : false, 3);
          const hits = f.hits.filter(v => v !== false);
          if (value === 1 && hits.length >= 2 &&
              unique(hits).length >= (this.paired ? 1 : Math.min(2, this.stage.moves.get(task.interval.from).length))) {
            f.wait = 5; f.control = true; f.tries = 0;
          } else if (f.tries >= 2) { f.wait = Math.min(10, 6 + (f.misses >= 4 ? 4 : f.misses >= 2 ? 2 : 0)); f.tries = 0; }
        } else if (task.role === 'control' && value === 1) {
          st.focus.splice(st.focus.indexOf(f), 1);
          this.contrastedFocus.delete(pos);
          this.flowLevel = clamp(this.flowLevel + .18, 0, 1);
          this.events.push({ type: 'breakthrough', key: task.interval.keys.directions, title: intervalName(task.interval), chromatic: this.chromatic, source: 'control' });
        } else if (f.control && value === ASSISTED) f.wait = 5;
      }

      record(task, value, elapsed, playedMidi = null) {
        const e = task.interval;
        if (!e || this.preview) return;
        const p = this.profile, st = this.state, mode = this.trainingMode;
        const isBoost = task.role === 'boost';
        const regular = !practiceRole(task.role);
        const step = ++this.taskStep;
        const repeat = this.repeatStatus(e, task, step);
        const isPostError = repeat === 'post-error-pos' || repeat === 'post-error-dir';
        const suppressed = isPostError || repeat === 'recent-repeat';
        const scored = regular && !suppressed;
        const memScale = isBoost ? BOOST_MEMORY_WEIGHT
          : isPostError ? (value === 0 ? POST_ERROR_MISS_MEMORY_WEIGHT : 0)
          : repeat === 'recent-repeat' ? RECENT_REPEAT_MEMORY_WEIGHT
          : 1;
        let errorType = null;
        if (this.chromatic && value === 0) {
          errorType = diagnoseChromaticError(task.note.midi, playedMidi, this.tonal.state);
          if (!isBoost) st.errorStats[errorType] = (st.errorStats[errorType] || 0) + 1;
        }
        recordAttempt(p, e, value, scored, mode, memScale);
        const lead = e.previous?.midi ?? null;
        const attempt = this.chromatic
          ? { pos: e.position, lead, role: task.role, value, stage: task.stage, help: task.replays > 0, regime: e.regime || 'floating', errorType, played: playedMidi }
          : { pos: e.position, lead, role: task.role, value, stage: task.stage, help: task.replays > 0 };
        if (value === 0) attempt.played = playedMidi;
        this.markStudy(task, attempt, 0);
        if (suppressed) {
          attempt.repeat = isPostError ? 'post-error' : 'recent';
        }
        pushLimited(st.attempts, attempt, 600);
        this.rememberInterval(e, value === 0, task.role, step);
        if (isBoost) {
          if (task.lookahead) return;
          const dk = e.keys.directions;
          let batch = this.boostBatch.get(dk);
          if (!batch) { batch = []; this.boostBatch.set(dk, batch); }
          batch.push(value);
          if (batch.length >= BOOST_SKILL_BATCH) {
            const batchMean = mean(batch);
            batch.length = 0;
            const existing = skillResults(p, dk, mode);
            if (existing.length >= 1) {
              if (batchMean >= .75) {
                const projectedRecent = mean([...existing, 1].slice(-SKILL_READY.recent));
                if (projectedRecent < SKILL_READY.accuracy - 1e-9) {
                  const values = st.skills[dk] ||= [];
                  const locs = st.skillPositions[dk] ||= Array(values.length).fill(null);
                  pushLimited(locs, e.position, SKILL_HISTORY);
                  pushLimited(values, 1, SKILL_HISTORY);
                }
              } else if (batchMean < .5) {
                const values = st.skills[dk] ||= [];
                const locs = st.skillPositions[dk] ||= Array(values.length).fill(null);
                pushLimited(locs, e.position, SKILL_HISTORY);
                pushLimited(values, 0, SKILL_HISTORY);
              }
            }
          }
          return;
        }
        this.updateFocus(task, value, errorType);
        this.updateFlow(value === 1);
        pushLimited(this.recentDifficulties, estimateSuccess(p, e, mode), 3);
        if (!regular) return;
        this.updateStudy(task, value);
        if (!scored) return;
        if (this.chromatic && e.regime && st.regimeStats[e.regime]) {
          if (value === 1) st.regimeStats[e.regime][0]++;
          st.regimeStats[e.regime][1]++;
        }
        pushLimited(st.stageLog, value, STAGE_WINDOW);
        if (task.fresh) {
          pushLimited(st.newLog, value, NEW_WINDOW);
          st.stageNew = Math.min(999, st.stageNew + 1);
        }
        if (value === 1) {
          for (const k of task.fresh ? ['all', task.stage] : ['all']) {
            const leads = (st.evidence[k] ||= {})[e.position] ||= [];
            if (!leads.includes(lead)) leads.push(lead);
          }
          if (this.chromatic && e.regime) {
            const regs = st.regimeEvidence[e.keys.intervals] ||= [];
            if (!regs.includes(e.regime)) regs.push(e.regime);
          }
          if (st.pausedTimes[e.position]) st.pausedTimes[e.position]--;
          else recordTime(p, task, elapsed, this.mode, mode);
        }
        const milestone = recordAccuracyMilestone(p, e, mode);
        if (milestone) this.events.push({ type: 'accuracy', ...milestone });
        if (!st.completed && this.stage.final && finalMastery(p, mode) === 1) {
          st.completed = true;
          if (Array.isArray(st.masteredStages)) {
            st.masteredStages = course(p, mode).stages.map(s => s.number);
          }
          if (!this.chromatic) {
            const newlyUnlocked = !p.chromaticUnlocked;
            p.chromaticUnlocked = true;
            this.events.push({ type: 'complete', mode: 'diatonic', unlockedChromatic: newlyUnlocked });
          } else {
            this.events.push({ type: 'complete', mode: 'chromatic' });
          }
        }
      }

      answerOptions(task = this.current) {
        const prefs = this.profile.preferences;
        if (!prefs.octaveIndependent || task?.anchor && !task.index) return prefs;
        const isOctave = Boolean(task?.interval?.span && mod(task.note.midi - task.interval.from.midi, 12) === 0);
        if (!isOctave) return prefs;
        return {
          ...prefs,
          octaveAvoidMidi: Number.isInteger(this.lastPlayedMidi) ? this.lastPlayedMidi : task.interval.from.midi,
        };
      }

      submit(midi, stableFor, elapsed, strongAttack = false) {
        const task = this.current;
        if (!task) return null;
        const answer = responseDecision(task.note.midi, midi, stableFor, strongAttack, this.answerOptions(task));
        // A microphone may have missed the opening attack. Repeat once without
        // grading or awarding help credit. Explicit key presses are unambiguous.
        if (answer === 'wrong' && task.index === 0 && !task.recovered && task.status === 'open' &&
            checkAnswer(task.notes[1].midi, midi, this.profile.preferences.tuningToleranceCents, this.profile.preferences) === 'correct') {
          task.recovered = true;
          task.timeInvalid = true;
          return 'repeat';
        }
        return this.applyAnswer(task, midi, elapsed, answer);
      }

      submitKey(midi, elapsed, pitchClassOnly = false) {
        const task = this.current;
        if (!task || !Number.isInteger(midi)) return null;
        // A letter carries no register. Use the nearest occurrence for the error history.
        const target = task.note.midi;
        if (pitchClassOnly) midi = target + mod(midi - target + 6, 12) - 6;
        return this.applyAnswer(task, midi, elapsed, midi === target ? 'correct' : 'wrong');
      }

      applyAnswer(task, midi, elapsed, answer) {
        if (answer !== 'correct' && answer !== 'wrong') return null;
        if (answer === 'wrong' && task.anchor && !task.index) return 'repeat';
        if (task.index > 0 && Math.round(midi) === this.lastPlayedMidi) return null;
        if (this.paired) return this.answerPair(task, Math.round(midi), elapsed, answer);
        if (answer === 'wrong') {
          const playedMidi = Math.round(midi);
          if (task.status !== 'miss') this.record(task, 0, null, playedMidi);
          else if (task.interval && !this.preview) this.state.pausedTimes[task.interval.position] = 3;
          if (this.chromatic && !this.preview) this.tonal.observe(playedMidi, 0.30);
          task.status = 'miss';
          task.timeInvalid = true;
          return 'wrong';
        }
        const missed = task.status === 'miss';
        if (task.anchor && !missed) task.status = 'anchor';
        else if (!missed) {
          task.status = 'hit';
          this.record(task, task.replays ? ASSISTED : 1, elapsed);
        }
        if (!this.preview) {
          if (this.chromatic) this.tonal.observe(task.note.midi, 1.0);
          this.lastTask = task;
        }
        this.lastPlayedMidi = Math.round(midi);
        if (!task.anchor) this.addPoints(missed ? 8 : 20);
        if (this.round.length < ROUND_SIZE) this.addNextTask();
        else this.finishRound();
        return 'correct';
      }

      addPoints(points) {
        this.profile.points = Math.min(Number.MAX_SAFE_INTEGER, this.profile.points + points);
      }

      struggling() {
        const diff = this.difficulty;
        if (diff >= 2) return false;
        const st = this.state;
        const accLimit = diff === 1 ? .45 : RETREAT.accuracy;
        const newAccLimit = diff === 1 ? .35 : RETREAT.newAccuracy;
        const recent = st.stageLog.slice(-RETREAT.attempts);
        if (recent.length >= RETREAT.attempts && mean(recent) < accLimit) return true;
        const fresh = st.newLog.slice(-RETREAT.newAttempts);
        const strongOverall = recent.length >= RETREAT.attempts && mean(recent) >= .75;
        const effNewLimit = strongOverall ? Math.min(newAccLimit, .25) : newAccLimit;
        return fresh.length >= RETREAT.newAttempts && mean(fresh) < effNewLimit;
      }

      changeStage(stage, type) {
        const st = this.state;
        const prevStage = this.stage.number;
        const stageList = course(this.profile, this.trainingMode).stages;
        if (type === 'advance' && Array.isArray(st.masteredStages)) {
          if (!st.masteredStages.includes(prevStage)) {
            st.masteredStages = [...st.masteredStages, prevStage].sort((a, b) => a - b);
          }
          if (st.stageBackups) {
            delete st.stageBackups[String(prevStage)];
            if (Object.keys(st.stageBackups).length === 0) delete st.stageBackups;
          }
        }
        st.stage = stage;
        this.stepBalance = 0;
        this.studyPlan = null;
        const restored = type === 'advance' ? st.stageBackups?.[String(stage)] : null;
        if (restored) {
          st.stageNew = restored.stageNew;
          st.stageLog = [...restored.stageLog];
          st.newLog = [...restored.newLog];
          delete st.stageBackups[String(stage)];
          if (Object.keys(st.stageBackups).length === 0) delete st.stageBackups;
        } else {
          st.stageLog = [];
          st.newLog = [];
          // On the way back, earlier evidence lets the learner return sooner after a steady phase.
          st.stageNew = type === 'retreat' ? Math.floor(stageList[stage - 1].minNew / 2) : 0;
        }
        const nextStage = stageList[stage - 1];
        if (nextStage) {
          st.focus = type === 'advance' ? [] : st.focus.filter(f => nextStage.edges.some(e => e.position === f.pos));
          if (st.boosts) {
            for (const k of Object.keys(st.boosts)) {
              if (!boostInStage(nextStage, k)) delete st.boosts[k];
            }
          }
        }
        this.boostBatch.clear();
        this.goal = null;
        this.events.push({ type, stage, chromatic: this.chromatic, title: stageList[stage - 1].title });
      }

      finishRound() {
        const st = this.state, mode = this.trainingMode;
        const hits = this.round.filter((task) => task.status === 'hit').length;
        if (!this.preview) {
          const status = stageStatus(this.profile, mode);
          if (status.ready) this.changeStage(st.stage + 1, 'advance');
          else if (st.stage > 1 && !status.restricted && this.struggling()) this.changeStage(st.stage - 1, 'retreat');
        }
        if (st.boosts) {
          for (const [k, rem] of Object.entries(st.boosts)) {
            if (this.preview && k !== this.preview.key) continue;
            if (rem <= 1) delete st.boosts[k];
            else st.boosts[k] = rem - 1;
          }
        }
        st.rounds = Math.min(Number.MAX_SAFE_INTEGER, st.rounds + 1);
        const graded = this.round.filter(task => task.status !== 'anchor').length;
        const cleanRound = !this.preview && graded >= 4 && hits === graded && this.round.every(t => t.status !== 'miss');
        if (cleanRound) {
          this.cleanRounds++;
          this.flowLevel = clamp(this.flowLevel + .12, 0, 1);
          this.events.push({ type: 'cleanRound', streak: this.cleanRounds, flow: this.flowLevel });
        } else if (!this.preview && this.round.some(t => t.status === 'miss')) {
          this.cleanRounds = 0;
        }
        const flowBonus = cleanRound ? Math.min(15, (this.cleanRounds - 1) * 5) : 0;
        const bonus = graded ? 20 + hits * 4 + (hits === graded ? 15 : 0) + flowBonus : 0;
        this.addPoints(bonus);
        this.review = { bonus, cleanRound, streak: this.cleanRounds };
      }

      nextRound() {
        if (!this.review) return;
        this.review = null;
        if (this.preview) {
          this.syncBoosts(true);
          return;
        }
        this.round = [];
        this.addNextTask();
      }
    }


    // =========================================================================
    // Intervalltrainer · Audio, Tastatur, Profil & Oberfläche (Shadow-DOM-fähig)
    // =========================================================================
    const SOUND = {
      pure: { attack: .026, lowH2: .22, partials: [[1, .88, 1.10]] },
      felt: { attack: .028, lowH2: .18, partials: [[1, .80, 1.12], [2, .11, .98]] },
      bell: { attack: .022, lowH2: .14, partials: [[1, .76, 1.22], [2, .14, 1.05]] },
      wood: { attack: .024, lowH2: .16, partials: [[1, .78, 1.04], [2, .12, .94]] }
    };

    const MODE_LABELS = {
      diatonic: "Diatonisch",
      chromatic: "Chromatik",
      pairs: "Diatonische Paare",
      chromaticPairs: "Chromatische Paare",
      triples: "Diatonische Dreitonfolgen",
      chromaticTriples: "Chromatische Dreitonfolgen"
    };

    const TIMBRE_LABELS = {
      auto: "Automatisch (Sinus)",
      pure: "Rein (Sinus)",
      felt: "Filz (weich)",
      bell: "Glocke (weich)",
      wood: "Holz (weich)"
    };

    const DIFFICULTY_LABELS = {
      "-2": "Entspannt",
      "-1": "Ruhiger",
      "0": "Standard",
      "1": "Anspruchsvoll",
      "2": "Fordernd"
    };

    function volumeGain(percent) {
      const p = clamp(Number(percent) || 0, 0, 100) / 100;
      return p <= 0 ? 0 : p ** 1.45;
    }

    function renderReference(base, sound, sampleRate, durationSec = 0.2, releaseSec = 0.045,
      secondBase = null, pairExtraSec = PAIR_EXTRA_SEC, thirdBase = null) {
      const activeSound = sound || SOUND.pure;
      const noteDuration = Number.isFinite(durationSec) && durationSec > 0 ? clamp(durationSec, 0.08, 2.0) : 0.2;
      const firstDuration = noteDuration + pairExtraSec;
      const duration = noteDuration + (thirdBase ? 2 : secondBase ? 1 : 0) * firstDuration;
      const glide = Math.min(.028, noteDuration * .24);
      let cycles = 0;
      const attackTime = Math.min(activeSound.attack, duration * .28);
      const releaseTime = Math.min(releaseSec ?? Math.min(.18, duration * .35), Math.max(.005, duration - attackTime));
      const samples = new Float32Array(secondBase ? Math.round(sampleRate * duration) : Math.ceil(sampleRate * duration));
      const lowness = clamp((340 - base) / 190, 0, 1);
      const pitchBoost = 1 + .10 * clamp((440 - base) / 260, 0, 1);
      const hasH2 = activeSound.partials.some(([m]) => m === 2);
      const extraH2 = !hasH2 && activeSound.lowH2 ? activeSound.lowH2 * lowness : 0;
      let peak = 0;
      for (let i = 0; i < samples.length; i++) {
        const age = i / sampleRate;
        const attack = .5 - .5 * Math.cos(Math.PI * (attackTime > 0 ? clamp(age / attackTime, 0, 1) : 1));
        const release = .5 - .5 * Math.cos(Math.PI * (releaseTime > 0 ? clamp((duration - age) / releaseTime, 0, 1) : 1));
        let articulation = 1, toneAge = age;
        if (secondBase) {
          const lastLeg = thirdBase && age >= firstDuration * 1.5;
          const from = lastLeg ? secondBase : base, to = lastLeg ? thirdBase : secondBase;
          const localAge = lastLeg ? age - firstDuration : age;
          const x = clamp((localAge - firstDuration) / glide + .5, 0, 1);
          const bend = x * x * (3 - 2 * x);
          cycles += from * (to / from) ** bend / sampleRate;
          articulation -= .13 * Math.max(0, 1 - Math.abs(localAge - firstDuration) / .028) ** 2;
          toneAge = localAge - firstDuration * bend;
        }
        const phase = secondBase ? cycles : base * age;
        let value = 0;
        for (const [multiple, amplitude, decay] of activeSound.partials) {
          const boost = multiple === 2 && activeSound.lowH2 ? Math.max(amplitude, activeSound.lowH2 * lowness) : amplitude;
          value += boost * Math.sin(2 * Math.PI * phase * multiple) * (.60 + .40 * Math.exp(-toneAge * 1.2 / decay));
        }
        if (extraH2 > 0) value += extraH2 * Math.sin(2 * Math.PI * phase * 2) * (.60 + .40 * Math.exp(-toneAge * 1.4));
        const sample = value * pitchBoost * attack * release * articulation;
        samples[i] = sample;
        const abs = Math.abs(sample);
        if (abs > peak) peak = abs;
      }
      if (peak > .96) {
        const norm = .96 / peak;
        for (let i = 0; i < samples.length; i++) samples[i] *= norm;
      }
      return samples;
    }

    function readRawProfile() {
      const keys = [PROFILE_STORAGE, ...LEGACY_PROFILE_STORAGES];
      for (const k of keys) {
        try {
          if (isReddit && typeof GM_getValue === "function") {
            const v = GM_getValue(k, null);
            if (v != null) return typeof v === "string" ? v : JSON.stringify(v);
          }
        } catch {}
        try {
          if (typeof localStorage !== "undefined") {
            const v = localStorage.getItem(k);
            if (v) return v;
          }
        } catch {}
      }
      return null;
    }

    function writeRawProfile(json) {
      let ok = false;
      try {
        if (isReddit && typeof GM_setValue === "function") {
          GM_setValue(PROFILE_STORAGE, json);
          ok = true;
        }
      } catch {}
      if (!ok) {
        localStorage.setItem(PROFILE_STORAGE, json);
      }
    }

    let profile = createProfile();
    let storageError = "";
    try {
      const raw = readRawProfile();
      if (raw) profile = parseProfile(raw);
    } catch (err) {
      storageError = "Gespeichertes Profil konnte nicht geladen werden (" + err.message + ").";
    }
    let training = new Training(profile);
    let saveStatusText = "Lokal gespeichert · " + profile.points + " Pkt.";

    let audioCtx = null;
    let activeCueSource = null;
    let activePianoNodes = [];
    let running = false;
    let phase = "idle"; // idle | cue | listen | wrong | paused
    let statusMessage = "Start tippen, um den ersten Ton zu hören.";
    let cue = null;
    let cueTimer = null;
    let nextTimer = null;
    let heldMidis = new Set();
    let compactRange = true;
    const views = new Set();

    function pruneViews() {
      for (const v of views) {
        if (v.root.isConnected) v.seen = true;
        else if (v.seen) views.delete(v);
      }
    }

    function ensureAudioContext() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx || audioCtx.state === "closed") {
        audioCtx = new Ctx({ latencyHint: "interactive" });
      }
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function silenceCue() {
      if (activeCueSource) {
        try { activeCueSource.stop(); } catch {}
        activeCueSource = null;
      }
    }

    function dampPiano() {
      const ctx = audioCtx;
      for (const item of activePianoNodes) {
        try {
          if (ctx) {
            item.gain.gain.cancelScheduledValues(ctx.currentTime);
            item.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.015);
            item.osc.forEach(o => { try { o.stop(ctx.currentTime + 0.07); } catch {} });
          } else {
            item.osc.forEach(o => { try { o.stop(); } catch {} });
          }
        } catch {}
      }
      activePianoNodes = [];
    }

    function strikePianoSound(midi, duration = 0.85) {
      const prefs = profile.preferences;
      if (!prefs.pianoSound || !prefs.volume) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;
      dampPiano();
      const now = ctx.currentTime;
      const freq = midiToHz(midi);
      const vol = volumeGain(prefs.volume) * 0.34;
      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.min(4800, freq * 6.5), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 2.1), now + duration * 0.7);
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(vol, now + 0.009);
      master.gain.exponentialRampToValueAtTime(vol * 0.42, now + 0.16);
      master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      filter.connect(master).connect(ctx.destination);
      const specs = [[1, 1.0, "triangle"], [2, 0.28, "sine"], [3, 0.09, "sine"]];
      const osc = specs.map(([mult, amp, type]) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq * mult, now);
        g.gain.value = amp;
        o.connect(g).connect(filter);
        o.start(now);
        o.stop(now + duration + 0.03);
        return o;
      });
      const entry = { osc, gain: master };
      activePianoNodes.push(entry);
      osc[0].onended = () => {
        const idx = activePianoNodes.indexOf(entry);
        if (idx >= 0) activePianoNodes.splice(idx, 1);
      };
    }

    function saveProfile() {
      try {
        writeRawProfile(JSON.stringify(profile));
        storageError = "";
        saveStatusText = "Lokal gespeichert · " + profile.points + " Pkt.";
      } catch {
        storageError = "Speicher voll oder gesperrt. Bitte Profil als JSON sichern.";
        saveStatusText = "Speicherung fehlgeschlagen";
      }
    }

    function syncAll() {
      pruneViews();
      for (const v of views) v.render();
    }

    function showToast(text) {
      pruneViews();
      for (const v of views) {
        const el = v.els.toast;
        if (!el) continue;
        el.textContent = text;
        el.classList.remove("it-hidden");
        clearTimeout(v.toastTimer);
        v.toastTimer = setTimeout(() => el.classList.add("it-hidden"), 2200);
      }
    }

    function formatIntervalLabel(edge) {
      if (!edge) return "";
      return intervalName(edge);
    }

    function showTeacherEvents(events) {
      for (const ev of events) {
        if (ev.type === "advance") showToast("✦ Stufe " + ev.stage + " erreicht!");
        else if (ev.type === "accuracy") showToast("✦ " + ev.title + " · " + ev.percent + " %");
        else if (ev.type === "intro") showToast("Neu: " + (ev.chromatic ? ev.title : (INTERVAL_FAMILIES[(ev.steps || 1) - 1] || ev.title)));
        else if (ev.type === "complete") {
          const next = completionTarget(ev);
          if (next && TRAINING_MODES.includes(next)) {
            profile.mode = next;
            training = new Training(profile);
            showToast("✦ Modus abgeschlossen → " + MODE_LABELS[next]);
          } else {
            showToast("✦ Lehrgang vollendet!");
          }
        }
      }
    }

    function currentTimbre() {
      const t = profile.preferences.timbre;
      return t && t !== AUTO_TIMBRE && SOUND[t] ? SOUND[t] : SOUND.pure;
    }

    function listenLabel() {
      const task = training.current;
      if (!task) return "Bereit.";
      if (task.anchor && !task.index) return "Orientierungston " + germanNote(task.note.midi) + " spielen";
      if (training.paired && task.index > 0) return (task.index === 2 ? "Dritten" : "Zweiten") + " Ton nachspielen";
      return training.triple ? "Dreitonfolge nachspielen" : training.paired ? "Tonpaar nachspielen" : "Gehörten Ton nachspielen";
    }

    function stopSession(nextPhase = "paused", message = "Pausiert · Start zum Fortsetzen") {
      clearTimeout(cueTimer); cueTimer = null;
      clearTimeout(nextTimer); nextTimer = null;
      silenceCue();
      dampPiano();
      running = false;
      cue = null;
      heldMidis.clear();
      if (training.current?.played) training.current.timeInvalid = true;
      phase = nextPhase;
      statusMessage = message;
      syncAll();
    }

    function stopIfDetached() {
      pruneViews();
      if (!views.size && running) stopSession("paused", "Pausiert");
    }

    function promptNote(reason = "follow-up") {
      if (!running || !training.current) return;
      clearTimeout(cueTimer); cueTimer = null;
      clearTimeout(nextTimer); nextTimer = null;
      silenceCue();
      const ctx = ensureAudioContext();
      if (!ctx) return;
      const task = training.current;
      if (training.paired && task.index > 0) {
        training.resetPair();
        heldMidis.clear();
      }
      const p = profile.preferences;
      const retry = reason === "retry";
      const delayMs = reason === "start" ? Math.max(p.nextDelayMs || 350, 220)
        : (reason === "follow-up" || retry ? clamp(p.nextDelayMs ?? 450, 120, 1000) : 0);
      const durSec = clamp((p.cueDurationMs || 200) / 1000, 0.08, 1.5);
      const relSec = clamp((p.cueReleaseMs || 45) / 1000, 0.01, 0.25);
      const n1 = midiToHz(task.note.midi);
      const n2 = task.notes?.[1] ? midiToHz(task.notes[1].midi) : null;
      const n3 = task.notes?.[2] ? midiToHz(task.notes[2].midi) : null;
      const pcm = renderReference(n1, currentTimbre(), ctx.sampleRate, durSec, relSec, n2, PAIR_EXTRA_SEC, n3);
      const buffer = ctx.createBuffer(1, pcm.length, ctx.sampleRate);
      buffer.copyToChannel(pcm, 0);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.value = volumeGain(p.volume) * 0.72;
      src.connect(gain).connect(ctx.destination);
      const startAt = ctx.currentTime + delayMs / 1000;
      src.start(startAt);
      activeCueSource = src;
      src.onended = () => { if (activeCueSource === src) activeCueSource = null; };

      if (task.played && reason === "repeat") task.replays++;
      task.played = true;
      task.firstStart ??= startAt;
      const firstLeg = durSec + PAIR_EXTRA_SEC;
      const lastJoin = n3 ? startAt + firstLeg * 2 : n2 ? startAt + firstLeg : startAt;
      cue = { taskId: task.id, start: startAt, end: startAt + pcm.length / ctx.sampleRate, lastJoin, partAt: null, reason };
      phase = retry ? "wrong" : "cue";
      statusMessage = retry ? "Nochmal versuchen …" : "Zuhören …";
      syncAll();

      const waitMs = Math.max(0, Math.round((lastJoin - ctx.currentTime) * 1000));
      cueTimer = setTimeout(() => {
        cueTimer = null;
        if (!running || !cue || cue.taskId !== training.current?.id) return;
        phase = "listen";
        statusMessage = listenLabel();
        syncAll();
      }, waitMs);
    }

    function startOrPause() {
      if (running) {
        stopSession("paused", "Pausiert · Start zum Fortsetzen");
        return;
      }
      ensureAudioContext();
      running = true;
      training.nextRound();
      training.beginSession();
      promptNote("start");
    }

    function replayCurrent() {
      if (!running || !training.current) return;
      ensureAudioContext();
      promptNote("repeat");
    }

    function handleKeyInput(midi, pitchClassOnly = false) {
      const ctx = ensureAudioContext();
      const task = training.current;
      const canGrade = running && cue && task && cue.taskId === task.id &&
        (task.index > 0 || !ctx || ctx.currentTime >= cue.lastJoin - 0.04 || cue.reason === "retry" || cue.reason === "repeat");
      let soundMidi = midi;
      if (pitchClassOnly) {
        const range = training.keyboardRange;
        const center = task ? task.note.midi : clamp(66, range.low, range.high);
        const nearest = center + mod(midi - center + 6, 12) - 6;
        const first = range.low + mod(midi - range.low, 12);
        const last = range.high - mod(range.high - midi, 12);
        soundMidi = first <= last ? clamp(nearest, first, last) : nearest;
      }
      strikePianoSound(soundMidi, canGrade ? 0.55 : 0.9);
      pruneViews();
      for (const v of views) v.flashKey(soundMidi);

      if (!canGrade) return;
      const now = ctx ? ctx.currentTime : performance.now() / 1000;
      const elapsed = Math.max(0, now - (cue.partAt ?? task.firstStart ?? now));
      const answer = training.submitKey(midi, elapsed, pitchClassOnly);
      if (!answer) return;
      if (answer === "repeat") {
        promptNote("repeat");
        return;
      }
      if (answer === "partial") {
        silenceCue();
        clearTimeout(cueTimer); cueTimer = null;
        cue.partAt = now;
        heldMidis.add(task.notes[task.index - 1].midi);
        phase = "listen";
        statusMessage = listenLabel();
        syncAll();
        return;
      }
      heldMidis.clear();
      if (answer === "wrong") {
        phase = "wrong";
        statusMessage = "Nicht getroffen — Ton wird wiederholt";
        syncAll();
        promptNote("retry");
      } else {
        const review = training.review;
        const events = training.takeEvents();
        if (review) {
          training.nextRound();
          statusMessage = "Runde geschafft! +" + review.bonus + " Pkt.";
        } else {
          statusMessage = "Richtig!";
        }
        showTeacherEvents(events);
        saveProfile();
        syncAll();
        promptNote("follow-up");
      }
      saveProfile();
    }

    function downloadJson(name, text) {
      const blob = new Blob([text], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1200);
    }

    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && running) stopSession("paused", "Pausiert");
      });
      const letterPitches = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11, h: 11 };
      const heldAcc = new Map();
      document.addEventListener("keydown", e => {
        if (e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target?.tagName)) return;
        if (!running) return;
        const k = e.key.toLowerCase();
        if (training.chromatic && (k === "#" || k === "*" || k === "+")) {
          heldAcc.set(e.code || k, k === "#" ? 1 : -1);
          return;
        }
        if (!Object.hasOwn(letterPitches, k)) return;
        let pc = letterPitches[k];
        if (training.chromatic) {
          const off = [...heldAcc.values()].at(-1) ?? 0;
          pc = k === "b" ? 10 + Math.max(0, off) : pc + off;
        }
        e.preventDefault();
        handleKeyInput(mod(pc, 12), true);
      });
      document.addEventListener("keyup", e => heldAcc.delete(e.code || e.key));
    }

    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("storage", event => {
        if (event.key !== PROFILE_STORAGE || !event.newValue) return;
        try {
          profile = parseProfile(event.newValue);
          if (running) stopSession("paused", "Profil aktualisiert");
          training = new Training(profile);
          saveStatusText = "Lokal gespeichert · " + profile.points + " Pkt.";
          syncAll();
        } catch {}
      });
    }

    const styles = `
      .it-app{--it-paper:#fffdf9;--it-panel:#f4f0e8;--it-ink:#191817;--it-muted:#69645d;--it-line:#d7d0c5;--it-red:#8b2f28;--it-green:#2f6448;--it-gold:#9e6b21;--it-focus:#225a94;
        position:relative;color:var(--it-ink);font:14px/1.45 "IBM Plex Sans",system-ui,-apple-system,sans-serif;border-top:1px solid var(--it-line);white-space:normal}
      .it-app p{white-space:normal}
      .it-app *{box-sizing:border-box}
      .it-app.it-large{border:1px solid var(--it-line);border-radius:4px;background:var(--it-paper);margin:4px 0 18px;overflow:hidden}
      .it-app button,.it-app input,.it-app select{font:inherit}
      :where(.it-app button){cursor:pointer;color:inherit}
      .it-app button:focus-visible,.it-app select:focus-visible,.it-app input:focus-visible{outline:2px solid var(--it-red);outline-offset:2px}
      .it-app button:disabled{cursor:default;opacity:.5}
      .it-top{padding:8px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid var(--it-line);background:var(--it-panel)}
      .it-brand{font-size:10px;font-weight:700;letter-spacing:.12em;color:var(--it-red);text-transform:uppercase}
      .it-tabs{display:flex;gap:3px;flex-wrap:wrap}
      .it-tabs button{border:0;background:transparent;padding:5px 9px;border-radius:4px;font-size:12px;font-weight:600;color:var(--it-muted)}
      .it-tabs button:hover{color:var(--it-ink);background:#eae3d6}
      .it-tabs button.it-active{background:#e6ddd0;color:var(--it-red)}
      .it-body{padding:14px 16px 16px}
      .it-large .it-body{padding:18px 20px 20px}
      .it-body h3,.it-body p{margin:0}
      .it-body h3{font-size:15px;font-weight:600;margin-bottom:6px}
      .it-sub{color:var(--it-muted);font-size:12px;line-height:1.45;margin-top:3px}
      .it-headrow{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
      .it-badge-box{border:1px solid var(--it-line);border-radius:6px;padding:5px 10px;text-align:right;white-space:nowrap;background:var(--it-paper)}
      .it-badge-box b{display:block;color:var(--it-red);font-size:14px;line-height:1.15;font-variant-numeric:tabular-nums}
      .it-small{font-size:11px;color:var(--it-muted)}
      .it-between{display:flex;justify-content:space-between;gap:10px;align-items:center}
      .it-progress{margin-top:10px}
      .it-track{height:6px;background:#e6dfd2;border-radius:20px;overflow:hidden;margin-top:4px}
      .it-fill{height:100%;background:var(--it-green);border-radius:20px;transition:width .3s}
      .it-round{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:13px 0 11px;flex-wrap:wrap}
      .it-dots{display:flex;gap:6px}
      .it-dot{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1px solid var(--it-line);background:var(--it-paper);font-size:12px;font-weight:700;color:var(--it-muted)}
      .it-dot.it-now{border:2px solid var(--it-red);color:var(--it-red)}
      .it-dot.it-hit{background:var(--it-green);border-color:var(--it-green);color:#fff}
      .it-dot.it-miss{background:#f4dfd8;border-color:#c99589;color:var(--it-red)}
      .it-dot.it-anchor{background:#eae4d9;border-color:#c4baa9;color:var(--it-muted)}
      .it-stage-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--it-line);border-radius:6px;background:var(--it-panel);margin-bottom:11px}
      .it-controls{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
      .it-app .it-primary{border:1px solid #252321;border-radius:4px;background:#252321;color:#fff;padding:7px 14px;font-size:13px;font-weight:600;min-height:36px}
      .it-app .it-primary:hover{background:#433e39}
      .it-app .it-primary.it-running{background:var(--it-green);border-color:var(--it-green);color:#fff}
      .it-app .it-secondary{border:1px solid #bdb4a5;border-radius:4px;background:var(--it-paper);color:var(--it-ink);padding:6px 11px;font-size:12px;font-weight:600;min-height:36px}
      .it-app .it-secondary:hover:not(:disabled){background:#eee7db}
      .it-status{font-size:13px;font-weight:600;color:var(--it-ink);flex:1 1 160px}
      .it-status.it-wrong{color:var(--it-red)}
      .it-status.it-listen{color:var(--it-green)}
      .it-piano-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 6px;font-size:11px;color:var(--it-muted)}
      .it-app .it-link-btn{border:0;background:transparent;padding:2px 4px;color:var(--it-red);font-size:11px;font-weight:600;text-decoration:underline}
      .it-piano-case{padding:8px 5px 5px;border-radius:5px;background:linear-gradient(180deg,#4a4844,#242321 7px,#181716);border:1px solid #181716;box-shadow:0 4px 12px rgba(25,24,23,.18)}
      .it-piano-keys{position:relative;display:grid;grid-template-rows:1fr;height:128px;isolation:isolate;background:#767572;touch-action:manipulation;user-select:none;-webkit-user-select:none}
      .it-large .it-piano-keys{height:146px}
      .it-key{--shift:0px;appearance:none;position:relative;grid-row:1;min-width:0;border:0;padding:0;margin:0;opacity:1;touch-action:manipulation;transform:translate(var(--shift),0);transition:transform .08s ease-out,background .08s}
      .it-key:disabled{opacity:1;cursor:default}
      .it-key.it-white{display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;font:600 clamp(8px,2vw,11px)/1 "IBM Plex Sans",system-ui,sans-serif;color:var(--it-red);background:linear-gradient(#dad6ce,#f8f5ef 12%,#fffef9 80%,#f2eee5);border-right:1px solid #59554f;border-radius:0 0 3px 3px;box-shadow:inset 0 -3px 0 #cfc9be}
      .it-key.it-white:disabled{color:#8c877f;background:linear-gradient(#999690,#c4c0b8 14%,#d2cec7);box-shadow:inset 0 -3px 0 #a39f97}
      .it-key.it-black{z-index:2;place-self:start end;width:66%;height:61%;border-radius:0 0 3px 3px;border:1px solid #0e0d0c;border-top:0;background:linear-gradient(180deg,#333230,#181716 70%,#2a2927);box-shadow:1px 3px 4px rgba(0,0,0,.4)}
      .it-key.it-black:disabled{background:#5c5a57;border-color:#444240}
      .it-key.it-black.it-edge{width:100%}
      .it-key:enabled.it-pressed,.it-key:enabled.it-held{transform:translate(var(--shift),3px);background:linear-gradient(#dcebe2,#b9dac5)!important;box-shadow:inset 0 0 0 1.5px var(--it-green)}
      .it-key.it-black:enabled.it-pressed,.it-key.it-black:enabled.it-held{background:linear-gradient(#347052,#224d38)!important;box-shadow:inset 0 -3px 8px #73ba9d}
      .it-boost-bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0;padding:7px 10px;border:1px solid #b8cde3;background:#eaf2fb;border-radius:5px;font-size:11px;color:var(--it-focus)}
      .it-boost-chip{border:1px solid #8eb1d6;background:#fff;color:var(--it-focus);border-radius:999px;padding:2px 8px;font-size:11px;font-weight:600}
      .it-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0}
      .it-stat{background:var(--it-panel);border:1px solid var(--it-line);border-radius:6px;padding:8px}
      .it-stat b{display:block;font:700 19px "Source Serif 4",Georgia,serif;color:var(--it-ink);font-variant-numeric:tabular-nums}
      .it-stat span{font-size:11px;color:var(--it-muted)}
      .it-matrix{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px}
      .it-matrix th,.it-matrix td{padding:6px 5px;border-bottom:1px solid var(--it-line);text-align:left}
      .it-matrix th{color:var(--it-muted);font-weight:600;font-size:11px}
      .it-pill{display:inline-block;min-width:44px;text-align:center;padding:2px 6px;border-radius:4px;font-size:11px;font-weight:600;font-variant-numeric:tabular-nums}
      .it-pill.it-good{background:#dceddf;color:#215b38}
      .it-pill.it-mid{background:#f6ead0;color:#7a5314}
      .it-pill.it-bad{background:#f6ded7;color:#8b2f28}
      .it-pill.it-idle{background:#ece7de;color:var(--it-muted)}
      .it-app .it-boost-btn{border:1px solid var(--it-line);border-radius:4px;background:var(--it-paper);padding:3px 7px;font-size:11px;font-weight:600;color:var(--it-muted)}
      .it-app .it-boost-btn[aria-pressed="true"]{border-color:var(--it-focus);background:#e1eefb;color:var(--it-focus)}
      .it-mode-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:8px 0 12px}
      .it-app .it-mode-btn{border:1px solid var(--it-line);border-radius:5px;background:var(--it-paper);color:var(--it-ink);padding:8px 9px;text-align:left;font-size:12px}
      .it-mode-btn strong{display:block;font-weight:600}
      .it-mode-btn span{font-size:11px;color:var(--it-muted)}
      .it-mode-btn[aria-pressed="true"]{border-color:var(--it-red);background:#f7ebe8}
      .it-mode-btn[aria-pressed="true"] strong{color:var(--it-red)}
      .it-setting{display:grid;grid-template-columns:1fr minmax(105px,150px);gap:10px;align-items:center;border-bottom:1px solid var(--it-line);padding:9px 0}
      .it-setting label{font-weight:600;font-size:12px}
      .it-setting p{font-size:11px;color:var(--it-muted);margin-top:2px}
      .it-setting select,.it-setting input[type=number]{width:100%;border:1px solid #c8beae;border-radius:4px;background:var(--it-paper);padding:5px 7px;color:var(--it-ink);font-size:12px}
      .it-app input[type=range]{width:100%;accent-color:var(--it-red)}
      .it-app input[type=checkbox]{width:17px;height:17px;accent-color:var(--it-red);justify-self:end}
      .it-section{border-top:1px solid var(--it-line);padding-top:12px;margin-top:12px}
      .it-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}
      .it-foot{padding:8px 16px;background:var(--it-panel);border-top:1px solid var(--it-line);display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap;font-size:11px;color:var(--it-muted)}
      .it-foot a{color:var(--it-red);font-weight:600;text-decoration:none}
      .it-foot a:hover{text-decoration:underline}
      .it-notice{padding:8px 10px;border:1px solid #d5ad76;background:#fff0d6;color:#714817;border-radius:5px;margin-bottom:10px;font-size:12px}
      .it-toast{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:6;pointer-events:none;background:var(--it-green);color:#fff;padding:6px 13px;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.2);font-size:12px;font-weight:700;white-space:nowrap}
      .it-hidden{display:none!important}
      .it-accent{color:var(--it-red)}
    `;

    function installStyles(root) {
      if (root.querySelector("style[data-interval-trainer]")) return;
      const style = document.createElement("style");
      style.dataset.intervalTrainer = "";
      style.textContent = styles;
      (root.head || root).append(style);
    }

    function computeDisplayRange() {
      const bounds = course(profile);
      const fullLow = Math.min(bounds.low, profile.range.low);
      const fullHigh = Math.max(bounds.high, profile.range.high);
      if (!compactRange) return { low: fullLow, high: fullHigh };
      const kr = training.keyboardRange;
      let low = kr.low, high = kr.high;
      while (high - low < 12) {
        if (high < fullHigh) high++;
        else if (low > fullLow) low--;
        else break;
      }
      while (low > fullLow && !NATURAL_PCS.has(mod(low, 12))) low--;
      while (high < fullHigh && !NATURAL_PCS.has(mod(high, 12))) high++;
      return { low, high };
    }

    function mount(section, large = false) {
      section.className = large ? "it-app it-large" : "it-app";
      section.innerHTML = `
        <div class="it-toast it-hidden" role="status" aria-live="polite"></div>
        <header class="it-top">
          <div class="it-brand">Intervalltrainer · Gehörbildung</div>
          <nav class="it-tabs" aria-label="Ansicht">
            <button type="button" class="it-active" data-tab="play">Spielen</button>
            <button type="button" data-tab="stats">Statistik</button>
            <button type="button" data-tab="settings">Einstellungen</button>
          </nav>
        </header>
        <div class="it-body">
          <div class="it-notice it-hidden" role="alert"></div>
          <div data-panel="play">
            <div class="it-headrow">
              <div>
                <h3 class="it-stage-title"></h3>
                <p class="it-sub it-mode-sub"></p>
              </div>
              <div class="it-badge-box">
                <span class="it-small">FORTSCHRITT</span>
                <b class="it-pct-badge">0 %</b>
              </div>
            </div>
            <div class="it-progress">
              <div class="it-track" role="progressbar" aria-label="Gesamtfortschritt" aria-valuemin="0" aria-valuemax="100"><div class="it-fill" style="width:0%"></div></div>
            </div>
            <div class="it-boost-host"></div>
            <div class="it-round">
              <div class="it-dots" aria-label="Fünferrunde"></div>
              <span class="it-small it-points">✦ 0 Pkt.</span>
            </div>
            <div class="it-stage-bar">
              <div class="it-controls">
                <button type="button" class="it-primary it-start-btn">Start</button>
                <button type="button" class="it-secondary it-replay-btn" disabled>↻ Nochmal</button>
              </div>
              <span class="it-status" role="status" aria-live="polite"></span>
            </div>
            <div class="it-piano-head">
              <span class="it-range-label"></span>
              <button type="button" class="it-link-btn it-range-toggle"></button>
            </div>
            <div class="it-piano-case">
              <div class="it-piano-keys" role="group" aria-label="Klaviertastatur"></div>
            </div>
          </div>
          <div data-panel="stats" class="it-hidden">
            <div class="it-stats-body"></div>
          </div>
          <div data-panel="settings" class="it-hidden">
            <div class="it-settings-body"></div>
            <input type="file" accept=".json,application/json" class="it-hidden it-file">
          </div>
        </div>
        <footer class="it-foot">
          <span class="it-save-status"></span>
          <a href="https://phalincirachel.github.io/intervalltrainer/" target="_blank" rel="noopener noreferrer">Vollversion mit Mikrofon ↗</a>
        </footer>
      `;

      const q = sel => section.querySelector(sel);
      const els = {
        toast: q(".it-toast"),
        warning: q(".it-notice"),
        playPanel: q('[data-panel="play"]'),
        statsPanel: q('[data-panel="stats"]'),
        settingsPanel: q('[data-panel="settings"]'),
        stageTitle: q(".it-stage-title"),
        modeSub: q(".it-mode-sub"),
        pctBadge: q(".it-pct-badge"),
        progressTrack: q(".it-track"),
        progressFill: q(".it-fill"),
        boostHost: q(".it-boost-host"),
        dots: q(".it-dots"),
        points: q(".it-points"),
        startBtn: q(".it-start-btn"),
        replayBtn: q(".it-replay-btn"),
        status: q(".it-status"),
        rangeLabel: q(".it-range-label"),
        rangeToggle: q(".it-range-toggle"),
        pianoKeys: q(".it-piano-keys"),
        statsBody: q(".it-stats-body"),
        settingsBody: q(".it-settings-body"),
        fileInput: q(".it-file"),
        saveStatus: q(".it-save-status")
      };

      let builtRangeKey = "";
      const view = {
        root: section, seen: section.isConnected, els, tab: "play", toastTimer: null,
        flashKey(midi) {
          const k = els.pianoKeys.querySelector(`[data-midi="${midi}"]`);
          if (!k) return;
          k.classList.add("it-pressed");
          setTimeout(() => k.classList.remove("it-pressed"), 150);
        },
        render() {
          els.warning.textContent = storageError;
          els.warning.classList.toggle("it-hidden", !storageError);
          els.saveStatus.textContent = saveStatusText;
          if (view.tab === "play") renderPlay();
          else if (view.tab === "stats") renderStats();
          else renderSettings();
        }
      };

      function buildKeys(low, high) {
        const cols = [];
        const frag = document.createDocumentFragment();
        for (let midi = low; midi <= high; midi++) {
          const pc = mod(midi, 12);
          const natural = NATURAL_PCS.has(pc);
          const edge = !natural && (midi === low || midi === high);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.dataset.midi = String(midi);
          btn.className = natural ? "it-key it-white" : "it-key it-black";
          btn.setAttribute("aria-label", germanNote(midi, true));
          if (pc === 0) btn.textContent = germanNote(midi);
          if (natural) {
            cols.push("1fr");
          } else if (edge) {
            cols.push(".7fr");
            btn.classList.add("it-edge");
          } else {
            btn.style.setProperty("--shift", pc === 1 || pc === 6 ? "42%" : pc === 3 || pc === 10 ? "58%" : "50%");
          }
          btn.style.gridColumn = String(cols.length);
          frag.append(btn);
        }
        els.pianoKeys.style.gridTemplateColumns = cols.join(" ");
        els.pianoKeys.replaceChildren(frag);
      }

      function renderPiano() {
        const disp = computeDisplayRange();
        const kr = training.keyboardRange;
        const keySig = `${disp.low}:${disp.high}`;
        if (keySig !== builtRangeKey) {
          buildKeys(disp.low, disp.high);
          builtRangeKey = keySig;
        }
        for (const key of els.pianoKeys.children) {
          const midi = Number(key.dataset.midi);
          key.disabled = midi < kr.low || midi > kr.high || (!training.chromatic && !NATURAL_PCS.has(mod(midi, 12)));
          key.classList.toggle("it-held", heldMidis.has(midi));
        }
        els.rangeLabel.textContent = "Tastatur: " + germanNote(kr.low) + " – " + germanNote(kr.high) +
          (training.chromatic ? " · alle Tasten" : " · weiße Tasten");
        els.rangeToggle.textContent = compactRange ? "Ganzer Tonraum" : "Aktiver Ausschnitt";
      }

      function renderPlay() {
        const stage = training.stage;
        const totalStages = course(profile).stages.length;
        const prog = overallProgress(profile);
        const pct = prog >= 1 ? 100 : Math.min(99, Math.floor(prog * 100));
        els.stageTitle.textContent = "Stufe " + stage.number + "/" + totalStages + " · " + stage.title;
        els.modeSub.textContent = (MODE_LABELS[profile.mode] || profile.mode) + " · Bereich " + germanNote(stage.low) + "–" + germanNote(stage.high);
        els.pctBadge.textContent = pct + " %";
        els.progressFill.style.width = pct + "%";
        els.progressTrack.setAttribute("aria-valuenow", String(pct));
        els.points.textContent = "✦ " + profile.points + " Pkt.";

        const boosts = activeBoostKeys(profile);
        if (boosts.length) {
          const poolAll = isChromaticMode(profile) ? ALL_CHROMATIC_INTERVALS : ALL_INTERVALS;
          const labelBoost = k => {
            const ivKey = (k.endsWith(":up") || k.endsWith(":down")) ? k.slice(0, k.lastIndexOf(":")) : k;
            const arrow = k.endsWith(":up") ? " ↑" : k.endsWith(":down") ? " ↓" : "";
            const sample = poolAll.find(iv => iv.keys.intervals === ivKey);
            return (sample ? formatIntervalLabel(sample) : k) + arrow;
          };
          els.boostHost.innerHTML = `<div class="it-boost-bar"><span>◎ Fokus aktiv:</span>${boosts.map(([k, rem]) => `<button type="button" class="it-boost-chip" data-unboost="${k}">${labelBoost(k)} · ${rem}R ×</button>`).join("")}</div>`;
          for (const b of els.boostHost.querySelectorAll("[data-unboost]")) {
            b.onclick = () => {
              toggleIntervalBoost(profile, b.dataset.unboost);
              training.syncBoosts();
              saveProfile();
              syncAll();
            };
          }
        } else {
          els.boostHost.replaceChildren();
        }

        els.dots.innerHTML = Array.from({ length: ROUND_SIZE }, (_, i) => {
          const t = training.round[i];
          const res = t?.status || "open";
          const active = t && t === training.current;
          const cls = res === "hit" ? "it-hit" : res === "miss" ? "it-miss" : res === "anchor" ? "it-anchor" : active ? "it-now" : "";
          const txt = res === "hit" ? "✓" : res === "miss" ? "↻" : res === "anchor" ? "–" : String(i + 1);
          return `<div class="it-dot ${cls}">${txt}</div>`;
        }).join("");

        els.startBtn.textContent = running ? "Pause" : (phase === "paused" ? "Weiter" : "Start");
        els.startBtn.classList.toggle("it-running", running);
        els.replayBtn.disabled = !running || !training.current;
        els.status.textContent = statusMessage;
        els.status.className = "it-status" + (phase === "wrong" ? " it-wrong" : phase === "listen" ? " it-listen" : "");
        renderPiano();
      }

      function renderStats() {
        const isChrom = isChromaticMode(profile);
        const st = stageStatus(profile);
        const stage = st.stage;
        const mState = modeState(profile, profile.mode);
        const prog = overallProgress(profile);
        const pct = prog >= 1 ? 100 : Math.min(99, Math.floor(prog * 100));
        const localPct = Math.round(stageLocalProgress(profile) * 100);
        const poolAll = isChrom ? ALL_CHROMATIC_INTERVALS : ALL_INTERVALS;
        const orderedKeys = isChrom ? CHROMATIC_INTERVAL_KEYS : [...INTERVAL_KEYS].sort((a, b) => {
          const [as, ap] = a.split(":").map(Number);
          const [bs, bp] = b.split(":").map(Number);
          return as - bs || ap - bp;
        });
        const boosts = Object.fromEntries(activeBoostKeys(profile));
        const pill = (key) => {
          const res = skillResults(profile, key);
          if (!res.length) return '<span class="it-pill it-idle">–</span>';
          const hits = res.filter(v => v === 1).length;
          const rate = Math.round(hits / res.length * 100);
          const cls = rate >= 85 ? "it-good" : rate >= 60 ? "it-mid" : "it-bad";
          return `<span class="it-pill ${cls}">${res.length < 5 ? hits + "/" + res.length : rate + " %"}</span>`;
        };
        const rows = orderedKeys.map(ivKey => {
          const upKey = ivKey + ":up", downKey = ivKey + ":down";
          const inPool = stage.pool.includes(upKey) || stage.pool.includes(downKey);
          const practiced = skillResults(profile, upKey).length > 0 || skillResults(profile, downKey).length > 0;
          if (!inPool && !practiced) return "";
          const sample = poolAll.find(iv => iv.keys.directions === upKey || iv.keys.directions === downKey);
          const label = sample ? formatIntervalLabel(sample) : ivKey;
          const rem = boosts[ivKey] || 0;
          return `<tr><td>${label}</td><td>${pill(upKey)}</td><td>${pill(downKey)}</td><td><button type="button" class="it-boost-btn" data-boost="${ivKey}" aria-pressed="${rem > 0}">${rem > 0 ? "◎ " + rem + "R" : "◎"}</button></td></tr>`;
        }).filter(Boolean).join("");

        els.statsBody.innerHTML = `
          <h3>${MODE_LABELS[profile.mode] || profile.mode} · Stufe ${stage.number}</h3>
          <p class="it-sub">${stage.title} · Tonraum ${germanNote(stage.low)} – ${germanNote(stage.high)}</p>
          <div class="it-stats">
            <div class="it-stat"><b>${pct} %</b><span>Gesamt</span></div>
            <div class="it-stat"><b>${localPct} %</b><span>Stufe ${stage.number}</span></div>
            <div class="it-stat"><b>${mState.rounds || 0}</b><span>Runden</span></div>
          </div>
          ${activeBoostKeys(profile).length ? `<div class="it-actions"><button type="button" class="it-secondary it-clear-boosts">Alle Fokus-Intervalle löschen</button></div>` : ""}
          <table class="it-matrix">
            <thead><tr><th>Intervall</th><th>Aufwärts ↑</th><th>Abwärts ↓</th><th>Fokus</th></tr></thead>
            <tbody>${rows || '<tr><td colspan="4" class="it-small">Noch keine Wertungen in diesem Modus.</td></tr>'}</tbody>
          </table>
        `;
        for (const b of els.statsBody.querySelectorAll("[data-boost]")) {
          b.onclick = () => {
            toggleIntervalBoost(profile, b.dataset.boost);
            training.syncBoosts();
            saveProfile();
            syncAll();
          };
        }
        const clr = els.statsBody.querySelector(".it-clear-boosts");
        if (clr) clr.onclick = () => {
          clearIntervalBoosts(profile);
          training.syncBoosts();
          saveProfile();
          syncAll();
        };
      }

      function renderSettings() {
        const stages = course(profile).stages;
        const curStage = training.stage.number;
        const prefs = profile.preferences;
        const scale = isChromaticMode(profile) ? CHROMATIC_SCALE : SCALE;
        const modeButtons = TRAINING_MODES.map(m => {
          const p = overallProgress(profile, m);
          const pct = p >= 1 ? 100 : Math.min(99, Math.floor(p * 100));
          return `<button type="button" class="it-mode-btn" data-mode="${m}" aria-pressed="${profile.mode === m}"><strong>${MODE_LABELS[m]}</strong><span>${pct} %</span></button>`;
        }).join("");

        els.settingsBody.innerHTML = `
          <h3>Trainingsmodus</h3>
          <div class="it-mode-grid">${modeButtons}</div>
          <div class="it-setting">
            <div><label>Direkter Stufensprung</label><p>Springt direkt zu einer Stufe, bestehende Statistiken bleiben erhalten.</p></div>
            <select class="it-stage-select">${stages.map(s => `<option value="${s.number}" ${s.number === curStage ? "selected" : ""}>Stufe ${s.number} · ${s.title}</option>`).join("")}</select>
          </div>
          <div class="it-setting">
            <div><label>Schwierigkeit</label><p>${DIFFICULTY_LABELS[String(prefs.difficulty || 0)] || "Standard"}</p></div>
            <input type="range" class="it-diff-range" min="-2" max="2" step="1" value="${prefs.difficulty || 0}">
          </div>
          <div class="it-setting">
            <div><label>Klangfarbe</label><p>Klang der Vorgabetöne.</p></div>
            <select class="it-timbre-select">${Object.entries(TIMBRE_LABELS).map(([k, v]) => `<option value="${k}" ${prefs.timbre === k ? "selected" : ""}>${v}</option>`).join("")}</select>
          </div>
          <div class="it-setting">
            <div><label>Lautstärke</label><p class="it-vol-out">${prefs.volume} %</p></div>
            <input type="range" class="it-vol-range" min="0" max="100" step="5" value="${prefs.volume}">
          </div>
          <div class="it-setting">
            <div><label>Klavierton</label><p>Spielt beim Tippen auf Tasten einen Klavierton ab.</p></div>
            <input type="checkbox" class="it-piano-sound" ${prefs.pianoSound ? "checked" : ""}>
          </div>
          <div class="it-setting">
            <div><label>Oktavunabhängig</label><p>Akzeptiert den Zielton in jeder Oktave.</p></div>
            <input type="checkbox" class="it-octave-indep" ${prefs.octaveIndependent ? "checked" : ""}>
          </div>
          <div class="it-setting">
            <div><label>Tonraum (tiefster / höchster Ton)</label><p>Standard: f bis c‴.</p></div>
            <div style="display:flex;gap:4px">
              <select class="it-low-select" aria-label="Tiefster Ton">${scale.map(n => `<option value="${n.midi}" ${n.midi === profile.range.low ? "selected" : ""}>${germanNote(n.midi)}</option>`).join("")}</select>
              <select class="it-high-select" aria-label="Höchster Ton">${scale.map(n => `<option value="${n.midi}" ${n.midi === profile.range.high ? "selected" : ""}>${germanNote(n.midi)}</option>`).join("")}</select>
            </div>
          </div>
          <div class="it-section">
            <h3>Lernprofil</h3>
            <p class="it-sub">Kompatibel mit dem eigenständigen Intervalltrainer (Version 5).</p>
            <div class="it-actions">
              <button type="button" class="it-secondary it-export">JSON sichern</button>
              <button type="button" class="it-secondary it-import">JSON laden</button>
              <button type="button" class="it-secondary it-accent it-reset">Zurücksetzen</button>
            </div>
          </div>
        `;

        for (const b of els.settingsBody.querySelectorAll("[data-mode]")) {
          b.onclick = () => {
            if (profile.mode === b.dataset.mode) return;
            if (running) stopSession("idle", "Modus gewechselt · Start tippen");
            profile.mode = b.dataset.mode;
            training = new Training(profile);
            saveProfile();
            syncAll();
          };
        }
        els.settingsBody.querySelector(".it-stage-select").onchange = e => {
          const target = Number(e.target.value);
          if (running) stopSession("idle", "Stufe gewählt · Start tippen");
          jumpToStage(profile, target);
          training = new Training(profile);
          saveProfile();
          syncAll();
        };
        els.settingsBody.querySelector(".it-diff-range").onchange = e => {
          profile.preferences.difficulty = clamp(Number(e.target.value), -2, 2);
          training.goal = null;
          saveProfile();
          syncAll();
        };
        els.settingsBody.querySelector(".it-timbre-select").onchange = e => {
          profile.preferences.timbre = e.target.value;
          saveProfile();
        };
        const volEl = els.settingsBody.querySelector(".it-vol-range");
        const volOut = els.settingsBody.querySelector(".it-vol-out");
        volEl.oninput = () => { volOut.textContent = volEl.value + " %"; };
        volEl.onchange = () => { profile.preferences.volume = clamp(Number(volEl.value), 0, 100); saveProfile(); };
        els.settingsBody.querySelector(".it-piano-sound").onchange = e => {
          profile.preferences.pianoSound = e.target.checked;
          if (!e.target.checked) dampPiano();
          saveProfile();
        };
        els.settingsBody.querySelector(".it-octave-indep").onchange = e => {
          profile.preferences.octaveIndependent = e.target.checked;
          saveProfile();
        };
        const lowSel = els.settingsBody.querySelector(".it-low-select");
        const highSel = els.settingsBody.querySelector(".it-high-select");
        const applyRange = () => {
          const next = { low: Number(lowSel.value), high: Number(highSel.value) };
          const ok = isChromaticMode(profile) ? validChromaticRange(next) : validRange(next);
          if (!ok) { renderSettings(); return; }
          if (running) stopSession("idle", "Tonraum geändert · Start tippen");
          profile.range = next;
          for (const m of TRAINING_MODES) resetStageLogs(profile, m);
          training = new Training(profile);
          saveProfile();
          syncAll();
        };
        lowSel.onchange = applyRange;
        highSel.onchange = applyRange;
        els.settingsBody.querySelector(".it-export").onclick = () =>
          downloadJson("intervalltrainer-profil.json", JSON.stringify(profile, null, 2));
        els.settingsBody.querySelector(".it-import").onclick = () => els.fileInput.click();
        els.settingsBody.querySelector(".it-reset").onclick = () => {
          if (!confirm("Gesamtes Intervalltrainer-Profil zurücksetzen?")) return;
          if (running) stopSession("idle", "Zurückgesetzt · Start tippen");
          profile = createProfile();
          training = new Training(profile);
          saveProfile();
          syncAll();
        };
      }

      els.startBtn.onclick = startOrPause;
      els.replayBtn.onclick = replayCurrent;
      els.rangeToggle.onclick = () => { compactRange = !compactRange; syncAll(); };
      els.pianoKeys.addEventListener("pointerdown", event => {
        if (event.button !== 0 && event.pointerType === "mouse") return;
        const key = event.target.closest("button[data-midi]");
        if (!key || key.disabled) return;
        event.preventDefault();
        handleKeyInput(Number(key.dataset.midi), false);
      });
      els.pianoKeys.addEventListener("click", event => {
        if (event.detail !== 0) return;
        const key = event.target.closest("button[data-midi]");
        if (key && !key.disabled) handleKeyInput(Number(key.dataset.midi), false);
      });

      els.fileInput.onchange = async e => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          const parsed = parseProfile(await file.text());
          if (!confirm("Dieses Profil laden? Der aktuelle Lernstand wird ersetzt.")) return;
          if (running) stopSession("idle", "Profil geladen · Start tippen");
          profile = parsed;
          training = new Training(profile);
          saveProfile();
          syncAll();
        } catch (err) {
          alert("Profil konnte nicht geladen werden: " + err.message);
        } finally {
          e.target.value = "";
        }
      };

      for (const b of section.querySelectorAll(".it-tabs [data-tab]")) {
        b.onclick = () => {
          const next = b.dataset.tab;
          if (view.tab === next) return;
          if (view.tab === "play" && running) stopSession("paused", "Pausiert");
          view.tab = next;
          for (const btn of section.querySelectorAll(".it-tabs [data-tab]")) {
            btn.classList.toggle("it-active", btn.dataset.tab === next);
          }
          els.playPanel.classList.toggle("it-hidden", next !== "play");
          els.statsPanel.classList.toggle("it-hidden", next !== "stats");
          els.settingsPanel.classList.toggle("it-hidden", next !== "settings");
          view.render();
        };
      }

      views.add(view);
      view.render();
    }

    return { installStyles, mount, stop: () => stopSession("paused", "Pausiert"), stopIfDetached };

  })();

  function installIntervalStyles(root) { IT.installStyles(root); }
  function intervalExercise() { return (section, large) => IT.mount(section, large); }
  function stopInterval() { IT.stop(); }
  function stopIntervalIfDetached() { IT.stopIfDetached(); }

  function installProverbStyles(root) {
    if (root.querySelector("style[data-proverbs]")) return;
    const style = document.createElement("style");
    style.dataset.proverbs = "";
    style.textContent = `
      .proverb-detail{margin:6px 0 18px}
      .proverb-cyrillic{margin:0 0 18px;padding:16px 18px;border:1px solid #d7d0c5;border-left:3px solid #8b2f28;background:#f7f3ec;font:600 clamp(20px,4vw,27px)/1.35 "IBM Plex Sans",system-ui,sans-serif;color:#191817;letter-spacing:.01em}
      .proverb-notes p{margin:0 0 12px;font-size:16px;line-height:1.65;color:#282522}
      .proverb-sources{margin:16px 0 0;padding-top:12px;border-top:1px solid #d7d0c5;font:13px/1.45 "IBM Plex Sans",system-ui,sans-serif;color:#57524c}
      .proverb-sources a{color:#8b2f28}
    `;
    (root.head || root).append(style);
  }

  function proverbContent(section, card, large) {
    if (!large) return;
    section.className = "proverb-detail";
    if (card.summary) {
      const cyr = document.createElement("p");
      cyr.className = "proverb-cyrillic";
      cyr.textContent = card.summary;
      section.append(cyr);
    }
    const notes = document.createElement("div");
    notes.className = "proverb-notes";
    for (const line of card.detail || []) {
      const p = document.createElement("p");
      p.textContent = line;
      notes.append(p);
    }
    section.append(notes);
    if (card.sources?.length) {
      const src = document.createElement("p");
      src.className = "proverb-sources";
      src.append("Quellen: ");
      card.sources.forEach((s, i) => {
        if (i) src.append(" · ");
        src.append(link(s.label, s.url));
      });
      section.append(src);
    }
  }

  function regionContent(section, card, large) {
    if (!large) {
      section.className = "region-preview";
      section.append(regionGallery([[card.media[0], true], [card.media[3], false]], false));
      return;
    }
    section.append(regionGallery(card.media.slice(0, 3).map(item => [item, true]), true),
      regionGallery(card.media.slice(3).map(item => [item, false]), true), regionArticle(card));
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
    if (card === capitalsCard) {
      (exercise || capitalsExercise())(section, large);
      return section;
    }
    if (card === intervalCard) {
      (exercise || intervalExercise())(section, large);
      return section;
    }
    if (card.kind === proverbKind) {
      proverbContent(section, card, large);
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
  window.MUSIC_FEED = {
    isReddit, nextQuizId, nextRedditCard, cards, regions, proverbs, content,
    arithmeticCard, arithmeticExercise, installArithmeticStyles,
    capitalsCard, capitalsExercise, installCapitalsStyles,
    intervalCard, intervalExercise, installIntervalStyles, stopInterval, stopIntervalIfDetached,
    installProverbStyles, installRegionStyles, capitals: CAPITALS,
    isDismissed, dismissCard
  };
  window.KARTEN = cards;
})();
