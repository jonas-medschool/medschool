(function(){
/* Lékařská biofyzika (ročník 1) – ověřeno 12/2026. */
var S="lib-med-1-lekarska-biofyzika";window.LIBSUBJ=window.LIBSUBJ||[];window.LIBSUBJ.push({id:S,name:"Lékařská biofyzika",track:"med",year:1});var P="Biofyzika – ";
window.libAdd(S,29001,P+"Popisná statistika",[
["**Typy** dat.","**Kvalitativní (nominální, ordinální) a kvantitativní (diskrétní, spojitá; intervalová, poměrová).**"],
["**Aritmetický průměr**.","**Součet hodnot dělený jejich počtem; citlivý na odlehlé hodnoty.**"],
["**Medián**.","**Prostřední hodnota seřazeného souboru (50. percentil); odolný vůči odlehlým hodnotám.**"],
["**Modus**.","**Nejčetnější hodnota souboru.**"],
["**Směrodatná odchylka** (s).","**Odmocnina z rozptylu: √[Σ(xᵢ − x̄)² / (n − 1)]; míra rozptýlení kolem průměru.**"],
["**Rozptyl** (variance).","**Druhá mocnina směrodatné odchylky.**"],
["**Variační koeficient**.","**Směrodatná odchylka / průměr (×100 %), relativní míra variability bez jednotek.**"],
["**Kvartily** a **percentily**.","**Kvartily dělí soubor na čtvrtiny (Q2 = medián); percentily na setiny.**"],
["**Rozpětí** a **mezikvartilové** rozpětí.","**Rozpětí = max − min; IQR = Q3 − Q1.**"],
["**Histogram** a **box plot**.","**Histogram: četnosti ve třídách; box plot: medián, kvartily a odlehlé hodnoty.**"],
["**Šikmost** rozdělení.","**Pravostranná: průměr > medián > modus; levostranná opačně.**"]
]);
window.libAdd(S,29002,P+"Normální rozdělení a odhady",[
["**Normální** (Gaussovo) rozdělení.","**Symetrické zvonovité rozdělení; průměr = medián = modus; popsáno μ a σ.**"],
["**Pravidlo** 68–95–99,7.","**V rozmezí μ ± 1σ leží 68 % hodnot, μ ± 2σ 95 %, μ ± 3σ 99,7 %.**"],
["**Standardizované** normální rozdělení.","**Z = (x − μ)/σ; průměr 0, směrodatná odchylka 1.**"],
["**Směrodatná chyba** průměru.","**SE = s/√n; klesá s rostoucím n; udává přesnost odhadu průměru.**"],
["**Interval spolehlivosti** 95 %.","**Průměr ± 1,96 × SE; s 95% pravděpodobností obsahuje skutečnou hodnotu.**"],
["**Populace** vs. **výběr**.","**Výběrový soubor je reprezentativní vzorek populace; z výběru odhadujeme parametry populace.**"],
["**Reprezentativnost** výběru.","**Náhodný výběr minimalizuje zkreslení a umožňuje zobecnění.**"],
["**Centrální limitní** věta.","**Průměry dostatečně velkých výběrů mají přibližně normální rozdělení bez ohledu na rozdělení populace.**"]
]);
window.libAdd(S,29003,P+"Testování hypotéz",[
["**Nulová hypotéza** H₀.","**Předpoklad, že mezi skupinami není rozdíl (efekt); testem se pokoušíme ji vyvrátit.**"],
["**P-hodnota**.","**Pravděpodobnost získání pozorovaného (nebo extrémnějšího) výsledku při platnosti H₀; p < 0,05 → zamítáme H₀.**"],
["**Chyba I. druhu** (α).","**Zamítneme pravdivou H₀ (falešně pozitivní); obvykle 0,05.**"],
["**Chyba II. druhu** (β).","**Nezamítneme nepravdivou H₀ (falešně negativní); síla testu = 1 − β.**"],
["**Síla testu**.","**Pravděpodobnost, že test odhalí skutečný rozdíl; roste s velikostí vzorku.**"],
["**Studentův t-test** – využití.","**Porovnání průměrů dvou skupin u normálně rozdělených dat; párový nebo nepárový.**"],
["**ANOVA**.","**Porovnání průměrů tří a více skupin najednou.**"],
["**Neparametrické** testy.","**Mann-Whitneyův, Wilcoxonův test a Kruskal-Wallis; při nenormálním rozdělení nebo ordinálních datech.**"],
["**Chí-kvadrát** test.","**Test nezávislosti dvou kvalitativních znaků v kontingenční tabulce: χ² = Σ (O − E)²/E.**"],
["**Stupně volnosti** χ² testu.","**(počet řádků − 1) × (počet sloupců − 1); u tabulky 2×2 df = 1.**"],
["**Očekávaná četnost** v tabulce.","**(součet řádku × součet sloupce) / celkový počet.**"],
["**Závěr** χ² testu.","**Pokud vypočtená hodnota přesáhne kritickou hodnotu pro dané df (3,84 pro df = 1, α = 0,05), zamítneme H₀.**"],
["**Korelace** vs. **regrese**.","**Korelace: síla vztahu (r od −1 do 1); regrese: predikce hodnoty jedné proměnné z druhé.**"],
["**Korelace** ≠ kauzalita.","**Souvislost neznamená příčinu; může jít o třetí faktor nebo náhodu.**"],
["**Pearsonův** vs. **Spearmanův** koeficient.","**Pearson pro lineární vztah normálních dat; Spearman pořadový (neparametrický).**"]
]);
window.libAdd(S,29004,P+"Diagnostické testy",[
["**Senzitivita**.","**TP/(TP + FN): podíl nemocných správně pozitivních.**"],
["**Specificita**.","**TN/(TN + FP): podíl zdravých správně negativních.**"],
["**Pozitivní prediktivní hodnota**.","**TP/(TP + FP): pravděpodobnost nemoci při pozitivním testu; závisí na prevalenci.**"],
["**Negativní prediktivní hodnota**.","**TN/(TN + FN): pravděpodobnost zdraví při negativním testu.**"],
["**Prevalence** a prediktivní hodnoty.","**S rostoucí prevalencí roste PPV a klesá NPV.**"],
["**ROC** křivka.","**Senzitivita vs. 1 − specificita při různých mezních hodnotách; plocha pod křivkou udává kvalitu testu.**"]
]);
window.libAdd(S,29005,P+"Biofyzika – základy",[
["**Biofyzika** – definice.","**Studuje fyzikální principy a děje v živých systémech a vliv fyzikálních faktorů na organismus.**"],
["**Difúze** a **osmóza**.","**Difúze: pohyb látek po koncentračním spádu; osmóza: pohyb rozpouštědla přes polopropustnou membránu k vyšší osmolaritě.**"],
["**Fickův** zákon.","**Tok látky je úměrný gradientu koncentrace, ploše a difúznímu koeficientu.**"],
["**Osmotický tlak**.","**Tlak potřebný k zastavení osmózy; závisí na počtu částic (osmolaritě).**"],
["**Izotonický** roztok.","**Stejná osmolarita jako plazma (0,9 % NaCl, 5 % glukóza); erytrocyty nemění objem.**"],
["**Klidový** membránový potenciál.","**Přibližně −70 až −90 mV; K⁺ gradient a Na⁺/K⁺-ATPáza; Nernstova rovnice pro rovnovážný potenciál.**"],
["**Akční** potenciál.","**Depolarizace (vstup Na⁺), repolarizace (výstup K⁺), hyperpolarizace; vše nebo nic.**"],
["**Nernstova** rovnice.","**Rovnovážný potenciál iontu: E = (RT/zF) ln([ion]ven/[ion]uvnitř).**"],
["**Aktivní** transport.","**Proti gradientu s využitím ATP; Na⁺/K⁺-ATPáza vyvěrá 3 Na⁺ ven, 2 K⁺ dovnitř.**"],
["**pH** a pufry.","**pH = −log [H⁺]; krev 7,35–7,45; pufry: hydrogenuhličitanový, fosfátový, proteiny.**"],
["**Hendersonova-Hasselbalchova** rovnice.","**pH = pKa + log([HCO₃⁻]/(0,03 × pCO₂)).**"],
["**Viskozita** krve a proudění.","**Poiseuillův zákon: průtok ~ r⁴; malá změna poloměru cévy mění průtok výrazně.**"],
["**Laminární** vs. **turbulentní** proudění.","**Laminární: vrstvené; turbulentní nad kritickým Reynoldsovým číslem, slyšitelné (šelesty).**"],
["**Laplaceův** zákon.","**Napětí stěny T = P × r (u koule P = 2T/r); větší poloměr = větší napětí (aneuryzma).**"],
["**Hydrostatický** tlak.","**p = ρ·g·h; měření TK ve výši srdce.**"],
["**Hemodynamika** – rovnice kontinuity.","**Průtok je konstantní; rychlost se zvyšuje při zúžení cévy.**"]
]);
window.libAdd(S,29006,P+"Biofyzika – záření, zvuk, optika",[
["**Ionizující** záření – typy.","**α (jádra He, malý dosah), β (elektrony), γ a rentgenové (elektromagnetické, velký dosah), neutrony.**"],
["**Jednotky** dávky záření.","**Absorbovaná dávka gray (Gy); ekvivalentní a efektivní dávka sievert (Sv); aktivita becquerel (Bq).**"],
["**Poločas** rozpadu.","**Doba, za níž klesne aktivita radionuklidu na polovinu; N = N₀ × (1/2)^(t/T).**"],
["**Rentgenové** záření – vznik.","**Brzdné a charakteristické záření při dopadu urychlených elektronů na anodu.**"],
["**Útlum** záření.","**Exponenciální zeslabení v látce; závisí na Z a hustotě (kosti zeslabují více).**"],
["**Stochastické** a **deterministické** účinky záření.","**Stochastické bez prahu (nádory, mutace); deterministické s prahem (erytém, katarakta, nemoc z ozáření).**"],
["**Ultrazvuk** – princip.","**Frekvence nad 20 kHz; odraz na rozhraní tkání; diagnostika 2–15 MHz, Dopplerův jev pro rychlost proudění.**"],
["**Dopplerův** jev.","**Změna frekvence vlny při pohybu zdroje nebo pozorovatele; využití pro rychlost krve.**"],
["**Slyšitelný** zvuk.","**16 Hz – 20 kHz; intenzita v decibelech, práh bolesti kolem 120–130 dB.**"],
["**Optika** oka – lom.","**Rohovka (≈ 43 D) a čočka (≈ 19 D) dohromady asi 60 D; akomodace zvyšuje lomivost čočky.**"],
["**Vady** oka a korekce.","**Myopie – rozptylka; hypermetropie – spojka; astigmatismus – válcová čočka; presbyopie – spojka na čtení.**"],
["**Elektrická** vodivost tkání a EKG.","**Elektrické potenciály srdce se šíří vodivými tkáněmi na povrch těla.**"],
["**MR** – princip.","**Jádra vodíku v silném magnetickém poli absorbují a vyzařují radiofrekvenční vlny; bez ionizujícího záření.**"],
["**PET** a **scintigrafie**.","**Radionuklidové zobrazení funkce; PET využívá pozitronový zářič (FDG, 18F), scintigrafie gama záření (99mTc).**"],
["**Účinky** elektrického proudu.","**Při 50 Hz: 1 mA práh vnímání, 10–20 mA svalový křeč, 50–100 mA fibrilace komor; stejnosměrný vs. střídavý.**","d"],
["**Laser** v medicíně.","**Koherentní monochromatické záření; chirurgie, oftalmologie, dermatologie.**"],
["**Termoregulace** a přenos tepla.","**Vedení, proudění, záření, vypařování; hlavní ztráty při pokojové teplotě sáláním.**"]
]);
})();
