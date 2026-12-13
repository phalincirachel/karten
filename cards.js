// These public script names are also the @require URLs in Kartei direkt im Reddit-Feed.
(() => {
  "use strict";
  const isReddit = /^(www\.)?reddit\.com$/.test(location.hostname);
  const quizCategory = "Akkord-Mystery";
  const videoCategory = "Volksmusikstile der Welt";
  const quizSource = "https://phalincirachel.github.io/karten/akkord-mystery-demo.html";
  const arithmeticCard = {
    category: "Kopfrechnen", kind: "mental-arithmetic", title: "Kopfrechnen",
    detail: [], media: [], searchTerm: "Kopfrechnen Zehnersprung Addition Subtraktion üben", sources: []
  };
  const capitalsCard = {
    category: "Hauptstädte-Quiz", kind: "capitals-quiz", title: "Hauptstädte-Quiz",
    detail: [], media: [], searchTerm: "Hauptstädte der Welt Länder Quiz Geografie", sources: []
  };
  const regionKind = "region";
  const regionCategory = "Regionen";
  const wikipedia = "https://de.wikipedia.org";
  const imageBase = isReddit ? "https://phalincirachel.github.io/karten/assets/regionen/" : "assets/regionen/";
  const regionData = [
    // Karten und Landschaftsfotos, jeweils mit Wikimedia-Dateititel und Lizenz.
    // Viertes Element: Erscheinungsgewicht (0.25 für bisherige Regionen, 1 für neue Regionen).
    ["Pannonische Tiefebene", "Pannonische Tiefebene Karpatenbecken Alföld Hortobágy Deliblato", [
      ["pannonien-1.webp", "Relief und heutige Staatsgrenzen im Pannonischen Becken", "Pannonian Basin geographic map.svg", "Ikonact, © OpenStreetMap-Mitwirkende", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 1045],
      ["pannonien-2.webp", "Karpatenbecken und pannonisches Becken im Vergleich", "Carpathian-Pannonian Basins - Term Comparison.jpg", "OrionNimrod", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", 1280, 956],
      ["pannonien-3.webp", "Die Puszta im Hortobágy, Ungarn", "Hortobágyi pusztaság.jpg", "Lily15", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 960],
      ["pannonien-4.webp", "Die Sandlandschaft von Deliblato, Serbien", "Deliblato Sands View.jpg", "Jelena Kostic", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 853],
      ["pannonien-5.webp", "Pannonischer Trockenrasen bei Stammersdorf, Österreich", "Alte Schanzen sl27.jpg", "Stefan.lefnaer", "CC BY-SA 3.0 at", "https://creativecommons.org/licenses/by-sa/3.0/at/deed.en", 1280, 960]
    ], 0.25],
    ["Altiplano", "Altiplano Anden Hochland Titicaca Laguna Colorada Miñiques", [
      ["altiplano-1.webp", "Das Altiplano und die südlich anschließende Puna", "Nasa Anden Altiplano-(engweit).jpg", "Fährtenleser", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 952, 1206],
      ["altiplano-2.webp", "Abflusslose Becken zwischen Titicacasee und Salar de Uyuni", "Bassins endoréiques de l'Altiplano.jpg", "Sayri, traduction GrandEscogriffe", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", 1280, 1595],
      ["altiplano-3.webp", "Das Hochland im Süden Perus", "Altiplano Peru.JPG", "Maurice Chédel", "Gemeinfrei", "", 1280, 960],
      ["altiplano-4.webp", "Die Umgebung der Laguna Colorada, Bolivien", "Alrededores de la Laguna Colorada - Bolivia.jpg", "profe_miguel", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", 1200, 800],
      ["altiplano-5.webp", "Der Vulkan Miñiques im chilenischen Altiplano", "Volcán Miñiques, Chile, 2016-02-08, DD 49.jpg", "Diego Delso", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 853]
    ], 0.25],
    ["Guayana-Schild", "Guayana-Schild Tepuis Gran Sabana Rupununi Chiribiquete", [
      ["guayana-1.webp", "Ausdehnung des Guayana-Schilds im Norden Südamerikas", "Map of the Guiana Shield Neutral Borders.png", "SurinameCentral, nach Tom Hollowell", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 900, 648],
      ["guayana-2.webp", "Geologische Einheiten des Guayana-Schilds", "Geologische Karte des Guayana-Schildes.png", "S. B. Kroonenberg u. a.", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 923, 823],
      ["guayana-3.webp", "Der Tafelberg Kukenán bei Sonnenuntergang, Venezuela", "Kukenan Tepuy at Sunset.jpg", "Paolo Costa Baldi", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 850],
      ["guayana-4.webp", "Die Rupununi-Savanne, Guyana", "Rupununi Savannah.jpg", "Treez44est", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", 1024, 683],
      ["guayana-5.webp", "Tafelberge und Wald im Nationalpark Chiribiquete, Kolumbien", "Chiribiquete view.jpg", "Carlos Castaño Uribe", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 550, 369]
    ], 0.25],
    ["Kalahari", "Kalahari Wüste Becken Kgalagadi Dünen Trockensavanne", [
      ["kalahari-1.webp", "Kalahari-Wüste und größeres Kalahari-Becken", "Kalahari Desert and Kalahari Basin map.svg", "Jc86035", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 598],
      ["kalahari-2.webp", "Die trockene Savannen-Ökoregion im Südwesten der Kalahari", "Ecoregion AT1309.svg", "Terpsichores", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 1017],
      ["kalahari-3.webp", "Rote Düne in der namibischen Kalahari", "Sand dune in the Kalahari Desert (Namibia).jpg", "Olga Ernst & Hp.Baumeler", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 872],
      ["kalahari-4.webp", "Kubu Island in den Makgadikgadi-Salzpfannen, Botswana", "KubuIsland 02.jpg", "Stefan Huchler", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1072, 712],
      ["kalahari-5.webp", "Dünen in der südafrikanischen Kalahari", "Kalahari Desert, South Africa (3179598367).jpg", "Joachim Huber", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", 1280, 960]
    ], 0.25],
    ["Tian Shan", "Tian Shan Zentralasien Gebirge Aksu Bayan Bulak", [
      ["tian-shan-1.webp", "Lage des Tian Shan zwischen Zentralasien und Westchina", "Tian Shan locator map.png", "BenJenkins", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 718],
      ["tian-shan-2.webp", "Die einzelnen Gebirgsketten des Tian Shan", "Ridges of Tien Shan.svg", "Tadeáš Gregor", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 399],
      ["tian-shan-3.webp", "Blick auf die Gipfel im zentralen Tian Shan", "Central Tian Shan mountains.jpg", "Chen Zhao", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 1280, 946],
      ["tian-shan-4.webp", "Aksu-Schabagly im westlichen Tian Shan, Kasachstan", "Aksu Zhabagly region.jpg", "Jack Bartovsky", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 960],
      ["tian-shan-5.webp", "Altarme des Kaidu im Bayan-Bulak-Grasland, Xinjiang", "Bayan-Bulak-Kaidu.jpg", "MichaelE", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 720]
    ], 0.25],
    ["Patagonien", "Patagonien Anden Steppe Gletscher Feuerland", [
      ["patagonien-1.webp", "Lage Patagoniens im Süden Südamerikas", "Pat map.PNG", "Wikimedia Commons", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", 519, 707],
      ["patagonien-2.webp", "Politische Gliederung des nördlichen Patagoniens", "Map-Northern Patagonia-Argentina-political.png", "Wikimedia Commons", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", 1280, 901],
      ["patagonien-3.webp", "Bahía Ainsworth und Marinelli-Gletscher in Feuerland", "Ainsworth bay and Marinelli Glacier.jpg", "aztlek", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", 1280, 857],
      ["patagonien-4.webp", "Steppe und Flusslauf am Arroyo Chenqueniyén, Argentinien", "Arroyo Chenqueniyén - panoramio.jpg", "Diego Rodriguez", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 960],
      ["patagonien-5.webp", "Atlantikküste vor der Halbinsel Valdés, Argentinien", "Ballenas en Península Valdès.jpg", "jbgeronimi", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 1024, 768]
    ], 1],
    ["Pantanal", "Pantanal Feuchtgebiet Brasilien Bolivien Paraguay", [
      ["pantanal-1.webp", "Ausdehnung der Ökoregion Pantanal in Südamerika", "Pantanal Ecoregion - Relief Map Flat.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 783],
      ["pantanal-2.webp", "Reliefkarte des Pantanal-Beckens und der angrenzenden Hochebenen", "Pantanal Ecoregion - Relief Map Angle.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 814],
      ["pantanal-3.webp", "Satellitenaufnahme des Pantanal während der Trockenzeit (MODIS)", "Fires in Brazil's Pantanal (MODIS).jpg", "NASA GSFC", "Gemeinfrei", "", 1280, 999],
      ["pantanal-4.webp", "Sumpfhirsch im Überschwemmungsgebiet des Pantanal, Brasilien", "Blastoceros dichotomus by anagoria.jpg", "Anagoria", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", 1280, 876],
      ["pantanal-5.webp", "Randstufe der Chapada dos Guimarães nördlich des Pantanal", "Chapada Guimaraes Véu da Noiva.jpg", "Robert L. Dona", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 435]
    ], 1],
    ["Colorado-Plateau", "Colorado-Plateau Canyons Mesas Utah Arizona", [
      ["colorado-plateau-1.webp", "Reliefkarte des Colorado-Plateaus im Südwesten der USA", "Colorado Plateau Shrublands Ecoregion - Relief Map Angle.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 783],
      ["colorado-plateau-2.webp", "Ausdehnung der Strauchsteppen-Ökoregion auf dem Colorado-Plateau", "Colorado Plateau Shrublands Ecoregion - Relief Map.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 783],
      ["colorado-plateau-3.webp", "Tafelberge im Monument Valley zwischen Utah und Arizona", "00 5891 Monument Valley. - Navajo Indian Reservation.jpg", "W. Bulach", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 853],
      ["colorado-plateau-4.webp", "Canyon- und Tafellandschaft in Utah", "AntelopeIslandEchoGhosttowns 221.jpg", "LIC Habeeb", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", 1280, 960],
      ["colorado-plateau-5.webp", "Sandsteinformation Balanced Rock im Arches-Nationalpark, Utah", "Arches4-2.jpg", "Unbekannt", "Gemeinfrei", "", 1280, 1013]
    ], 1],
    ["Great Plains", "Great Plains Prärie Nordamerika Steppe", [
      ["great-plains-1.webp", "Abgrenzungen der Great Plains nach physischer Geografie und Ökologie", "Great Plains map (3-sciences).jpg", "Fährtenleser", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", 1280, 1317],
      ["great-plains-2.webp", "Lage der Great Plains in den Vereinigten Staaten und Kanada", "Map-USA-Great Plains01.svg", "Nick Roux", "Gemeinfrei", "", 1280, 1811],
      ["great-plains-3.webp", "Hochgrasprärie in den Flint Hills, Kansas", "A PRAIRIE CEMETERY IN WABAUNSEE COUNTY KANSAS, NEAR MANHATTAN, IN THE HEART OF THE FLINT HILLS REGION. CEMETERIES ARE... - NARA - 557184.jpg", "Patricia DuBose Duncan", "Gemeinfrei", "", 1280, 871],
      ["great-plains-4.webp", "Erosionslandschaft im Badlands-Nationalpark, South Dakota", "Badlands National Park - panoramio (1).jpg", "hakkun", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 960],
      ["great-plains-5.webp", "Schwarzschwanz-Präriehund in der Kurzgrasprärie", "Black-tailed Prairie Dog 386040223.jpg", "Anders Hastings", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 960]
    ], 1],
    ["Äthiopisches Hochland", "Äthiopisches Hochland Simien Abessinien", [
      ["aethiopisches-hochland-1.webp", "Reliefkarte Äthiopiens mit dem zentralen Hochland und dem Grabenbruch", "Ethiopia rel location map.svg", "NordNordWest", "CC BY-SA 3.0 de", "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", 1280, 1038],
      ["aethiopisches-hochland-2.webp", "Höhenlage des Äthiopischen Hochlands am Horn von Afrika", "Horn of Africa Xeric Bushlands Ecoregion - Relief Map.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 783],
      ["aethiopisches-hochland-3.webp", "Blick vom Bwahit-Pass auf den Kidis Yared im Simien-Gebirge", "Bwahit, view onto Kidis Yared 4453m.JPG", "Florian Fell", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 960],
      ["aethiopisches-hochland-4.webp", "Vulkanische Dendi-Caldera im Äthiopischen Hochland (ISS-Aufnahme)", "Dendi Caldera.jpg", "NASA", "Gemeinfrei", "", 639, 423],
      ["aethiopisches-hochland-5.webp", "Hochfläche und Steilstufen im Äthiopischen Hochland", "Ethiopian Highlands 01.jpg", "Wikimedia Commons", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 1280, 960]
    ], 1],
    ["Atlas (Gebirge)", "Atlas Gebirge Maghreb Hoher Atlas Toubkal", [
      ["atlas-1.webp", "Lage des Atlasgebirges in Nordwestafrika mit dem Toubkal", "Atlas locator map.png", "BenJenkins", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 718],
      ["atlas-2.webp", "Topografische Gliederung der Teilketten des Atlasgebirges", "Atlasgebirge topografisch politsch mittel mit Hochland.jpg", "Wikimedia Commons", "Gemeinfrei", "", 636, 275],
      ["atlas-3.webp", "Gipfel des Djurdjura im Tellatlas, Algerien", "Akouker Djurdjura April 2017.jpg", "Farid Ait Chaalal", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 853],
      ["atlas-4.webp", "Kulturlandschaft im Anti-Atlas auf rund 800 Metern Höhe, Marokko", "Antiantlas.jpg", "Fam. Neumeister, Graz", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", 1058, 595],
      ["atlas-5.webp", "Dorf Anraz und Olivenhaine im westlichen Hohen Atlas, Marokko", "Anraz Ouirgane Atlas Mountains Oct25 A7CR 08751-5 HDR1.jpg", "Timothy A. Gonsalves", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 853]
    ], 1],
    ["Kaukasus", "Kaukasus Hochgebirge Elbrus Kasbek", [
      ["kaukasus-1.webp", "Topografie und historische Räume des Kaukasus zwischen Schwarzem und Kaspischem Meer", "Caucasus 1000 map de.png", "Don-kun", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 995],
      ["kaukasus-2.webp", "Klimazonen des Kaukasus und Vorderasiens nach Köppen-Geiger", "West Asia Köppen Map.png", "Peel, Finlayson & McMahon", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 990, 1182],
      ["kaukasus-3.webp", "Blick auf das Kasbek-Massiv im Großen Kaukasus, Georgien", "\"Kazbegi\", Panoramic view of Mount Kazbek (Mqinvartsveri) range, Caucasus, Georgia.jpg", "Vyacheslav Argenberg", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 851],
      ["kaukasus-4.webp", "Satellitenbild der Kaukasus-Hauptkette zwischen beiden Meeren", "Kaukasus.jpg", "NASA / MODIS", "Gemeinfrei", "", 1280, 989],
      ["kaukasus-5.webp", "Gebirgstäler im georgischen Kaukasus", "View on Caucasus.jpg", "Paata", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 800, 600]
    ], 1],
    ["Hochland von Tibet", "Hochland von Tibet Qinghai-Tibet-Plateau Changtang", [
      ["tibet-1.webp", "Topografische Karte des Hochlands von Tibet mit Himalaya und Kunlun", "Tibet Karte Topograpisch.png", "Lencer", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 864],
      ["tibet-2.webp", "Ausdehnung der alpinen Steppe im zentralen Hochland von Tibet", "Central Tibetan Plateau Alpine Steppe Ecoregion - Relief Map Angle.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 749],
      ["tibet-3.webp", "Hochlandlandschaft im Kreis Aba am Ostrand Tibets", "Aba County Aba Prefecture Sichuan China.jpg", "Jialiang Gao", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", 900, 577],
      ["tibet-4.webp", "Blick über das Hochtal von Gyangzê in Tibet", "Gyantse.jpg", "Antoine Taveneaux", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 857],
      ["tibet-5.webp", "Satellitenmosaik des Himalaya-Bogens und des tibetischen Hochlands", "Himalaya composite.jpg", "NASA", "Gemeinfrei", "", 1280, 645]
    ], 1],
    ["Dekkan", "Dekkan Hochland Indien Basalt Westghats", [
      ["dekkan-1.webp", "Reliefkarte des zentralen Dekkan-Hochlands auf dem Indischen Subkontinent", "Central Deccan Plateau Dry Deciduous Forests Ecoregion - Relief Map Angle.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 743],
      ["dekkan-2.webp", "Detailkarte des Dekkan zwischen Westghats und Ostghats", "Central Deccan Plateau Dry Deciduous Forests Ecoregion - Relief Map Zoom.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 783],
      ["dekkan-3.webp", "Amba Ghat am Westrand des Dekkan in den nördlichen Westghats", "Amba Ghat Northern Western Ghats IMG001.jpg", "Phadke09", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 853],
      ["dekkan-4.webp", "Basaltstufen des Dekkan-Trapps bei Matheran, Maharashtra", "Deccan Traps Matheran.jpg", "Baajhan", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", 631, 468],
      ["dekkan-5.webp", "Tempelarchitektur aus Basalt im Distrikt Aurangabad auf dem Dekkan", "Grishneshwar temple in Aurangabad district.jpg", "Rashmi.parab", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 960]
    ], 1],
    ["Mekongdelta", "Mekongdelta Vietnam Flussdelta Südostasien", [
      ["mekongdelta-1.webp", "Verwaltungsgliederung und Flussarme des Mekongdeltas in Südvietnam", "Delta Mekong mappa.png", "Gobbler", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 648, 569],
      ["mekongdelta-2.webp", "Unterer Mekong und angrenzende Staaten Südostasiens", "Lower Mekong Initiative map.svg", "MarginalCost", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 657],
      ["mekongdelta-3.webp", "Küste bei Phú Quốc im Südwesten der Mekongdelta-Region", "Bai-sao-phu-quoc-tuonglamphotos.jpg", "Trantuonglam", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 720],
      ["mekongdelta-4.webp", "Schwimmender Markt auf einem Flussarm bei Cần Thơ, Vietnam", "CanThoFloatingMarket.jpg", "Doron", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", 1280, 884],
      ["mekongdelta-5.webp", "Flusslandschaft bei Cần Thơ im Zentrum des Mekongdeltas", "Can Tho-2 (41782252225).jpg", "rhjpage", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 1280, 600]
    ], 1],
    ["Kamtschatka", "Kamtschatka Halbinsel Vulkane Russland", [
      ["kamtschatka-1.webp", "Reliefkarte der Halbinsel Kamtschatka im Fernen Osten Russlands", "Kamchatka-Kurile Meadows and Sparse Forests Ecoregion - Relief Map Angle.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 894],
      ["kamtschatka-2.webp", "Topografische Karte Südkamtschatkas mit dem Kurilensee", "Kurile Lake shown on Southern Kamchatka peninsula map.jpg", "USGS / Wikimedia Commons", "Gemeinfrei", "", 1280, 1170],
      ["kamtschatka-3.webp", "Kamtschatkabär an einem Flusslauf der Halbinsel", "A bulky grace (53172599742).jpg", "Kandukuru Nagarjun", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 1280, 720],
      ["kamtschatka-4.webp", "Kratersee des Vulkans Akademija Nauk in Kamtschatka", "Akademia nauk.jpg", "Wikimedia Commons", "Gemeinfrei", "", 640, 415],
      ["kamtschatka-5.webp", "Blick vom Krater des Awatschinski auf den Vulkan Korjakski", "Kamchatka Volcano Avachinsky and Koryaksky (15387030153).jpg", "kuhnmi", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 1280, 720]
    ], 1],
    ["Zentralmassiv", "Zentralmassiv Frankreich Auvergne Puys Cevennen", [
      ["zentralmassiv-1.webp", "Topografische Reliefkarte des französischen Zentralmassivs", "Massif Central location map.svg", "Sémhur", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 1883],
      ["zentralmassiv-2.webp", "Gebirgsgruppen und Naturräume des Zentralmassivs", "Massif Central mountain range map.svg", "Sémhur", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 1883],
      ["zentralmassiv-3.webp", "Panorama über die Cevennen vom Col des Faisses", "273 Corniche des Cévennes Panorama Col des Faisses.JPG", "Henri Moreau", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 960],
      ["zentralmassiv-4.webp", "Kalkschlucht der Gorges du Tarn bei Castelbouc, Lozère", "Castelbouc Gorges du Tarn.jpg", "Myrabella", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 960],
      ["zentralmassiv-5.webp", "Vulkankette der Chaîne des Puys in der Auvergne", "Chaine des Puys France 2013.jpg", "Alpha du centaure", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", 1280, 731]
    ], 1],
    ["Dinarisches Gebirge", "Dinarisches Gebirge Dinariden Karst Balkan", [
      ["dinarisches-gebirge-1.webp", "Gebirgsketten und Relief des Dinarischen Gebirges entlang der Adria", "Dinaric Alps map-es.svg", "Sémhur u. a.", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", 1280, 1036],
      ["dinarisches-gebirge-2.webp", "Lage der Dinariden in Südosteuropa mit der Maja Jezercë", "Dinaric Alps locator map.png", "BenJenkins", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 909],
      ["dinarisches-gebirge-3.webp", "Satellitenaufnahme der kleinen Gletscher im Prokletije-Massiv", "28 Oct 2013 654 HSV Prokletije glaciers.jpg", "NASA / Landsat 8", "Gemeinfrei", "", 1280, 1058],
      ["dinarisches-gebirge-4.webp", "Gletschersee Crno jezero im Durmitor-Massiv, Montenegro", "Crno jezero 2020.jpg", "Mathieu Mars", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 960],
      ["dinarisches-gebirge-5.webp", "Karstgipfel des Biokovo-Gebirges oberhalb der dalmatinischen Küste", "Biokovo, ispod vrha.jpg", "Karlo Fabijanić", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 960]
    ], 1],
    ["Neuseeländische Alpen", "Neuseeländische Alpen Südinsel Aoraki Gletscher", [
      ["neuseelaendische-alpen-1.webp", "Lage der Neuseeländischen Alpen auf der Südinsel mit dem Aoraki", "Southern Alps locator map.png", "BenJenkins", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 718],
      ["neuseelaendische-alpen-2.webp", "Reliefkarte der Gebirgs- und Graslandzonen der Südinsel Neuseelands", "New Zealand South Island Montane Grasslands Ecoregion - Relief Map.png", "Z3lvs", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", 1280, 783],
      ["neuseelaendische-alpen-3.webp", "Gletscherzunge des Franz-Josef-Gletschers an der Westflanke", "Franz Josef glacier.JPG", "dramatic", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", 558, 525],
      ["neuseelaendische-alpen-4.webp", "Hooker-Gletscher und zugefrorener Hooker Lake im Winter", "Hooker Glacier behind frozen Hooker Lake in winter.jpg", "Pseudopanax", "Gemeinfrei", "", 1280, 683],
      ["neuseelaendische-alpen-5.webp", "Aoraki / Mount Cook vom Hooker Valley aus gesehen", "Mount Cook 2.jpg", "kewl", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/", 1280, 848]
    ], 1],
    ["Gobi", "Gobi Wüste Mongolei China Dünen", [
      ["gobi-1.webp", "Lage, Abgrenzung und Teilräume der Wüste Gobi", "China edcp relief location map Gobi de.jpg", "WeHaKa", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 1019],
      ["gobi-2.webp", "Gobi und benachbarte Taklamakan in Zentral- und Ostasien", "GobiTaklamakanMap.jpg", "TheDrive", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", 1280, 1019],
      ["gobi-3.webp", "Rote Sandsteinfelsen von Bajandsag in der mongolischen Gobi", "Bayanzag.jpg", "Wikimedia Commons", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", 1280, 960],
      ["gobi-4.webp", "Kies- und Steppenlandschaft der Gobi entlang der Transmongolischen Eisenbahn", "Die Gobi aus dem Zug.jpg", "Aineias", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", 1280, 960],
      ["gobi-5.webp", "Weite Ebene der Gobi mit Jurten am Horizont", "Gobi-ebene.jpg", "Aineias", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", 1280, 960]
    ], 1]
  ];
  const regions = regionData.map(([title, searchTerm, images, weight = 1]) => {
    const url = wikipedia + "/wiki/" + encodeURIComponent(title.replaceAll(" ", "_"));
    const media = images.map(([file, caption, original, credit, license, licenseUrl, width, height]) => ({
      src: imageBase + file, caption, credit, license, licenseUrl, width, height,
      url: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(original.replaceAll(" ", "_"))
    }));
    return {
      kind: regionKind, category: regionCategory, title, searchTerm, weight, detail: [], media,
      sources: [{label: "Wikipedia", url}, ...media.map(({caption, url}) => ({label: caption, url}))]
    };
  });
  const rotation = ["harmony-quiz", "unesco-video", arithmeticCard.kind, regionKind, capitalsCard.kind];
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
  function cardFor(kind, nextVideo, nextRegion) {
    if (kind === "harmony-quiz") return quizCard();
    if (kind === arithmeticCard.kind) return arithmeticCard;
    if (kind === capitalsCard.kind) return capitalsCard;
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
  const websiteRegions = shuffle(regions.filter(r => r.weight >= 1 || Math.random() < r.weight));
  const cards = shuffle(videos).flatMap(video => websiteRotation
    .map(kind => cardFor(kind, () => video, () => websiteRegions.shift())).filter(Boolean));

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
    if (card === capitalsCard) {
      (exercise || capitalsExercise())(section, large);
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
  window.MUSIC_FEED = {isReddit, nextQuizId, nextRedditCard, cards, regions, content,
    arithmeticCard, arithmeticExercise, installArithmeticStyles,
    capitalsCard, capitalsExercise, installCapitalsStyles,
    installRegionStyles, capitals: CAPITALS};
  window.KARTEN = cards;
})();
