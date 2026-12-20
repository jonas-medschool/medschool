(function(){
/* Lékařská mikrobiologie (ročník 3) – obecná 1–45 (vč. antibiotik), bakteriologie 1–31, virologie, parazitologie, mykologie 1–30. Ověřeno 12/2026: EUCAST, SÚKL, očkovací kalendář ČR 2025. */
var S="lib-med-3-mikrobiologie";window.LIBSUBJ=window.LIBSUBJ||[];window.LIBSUBJ.push({id:S,name:"Mikrobiologie",track:"med",year:3});var P="Mikrobiologie – ";
var L=function(o,t,l){window.libAdd(S,36000+o,P+t,l);};
/* ===== Obecná mikrobiologie ===== */
L(1,"O1 Prokaryonta, tvar, spóry",[
["Čím se liší **prokaryotní** buňka od eukaryotní?","**Bez jádra a membránových organel**, jeden kruhový chromozom, ribozomy **70S**, buněčná stěna s peptidoglykanem."],
["Jaké jsou základní **tvary bakterií**?","**Koky** (diplo-, strepto-, stafylo-), **tyčinky**, zakřivené (vibria), **spirály** (spirily, spirochéty)."],
["Co jsou **spóry** a které bakterie je tvoří?","Odolné klidové formy – **Bacillus a Clostridium**; přežívají var a dezinfekci → nutná **sterilizace autoklávem**."],
["Proč jsou spóry tak odolné?","**Dipikolinát vápenatý**, dehydratace, silné obaly, minimální metabolismus."]
]);
L(2,"O2 Vnitřní skladba bakteriální buňky",[
["Co tvoří **nukleoid**?","Kruhový **chromozom** volně v cytoplazmě (bez membrány)."],
["Jaké jsou ribozomy bakterií a proč je to důležité?","**70S (30S + 50S)** – cíl antibiotik (aminoglykosidy, tetracykliny 30S; makrolidy, linkosamidy, chloramfenikol 50S)."],
["Co jsou **inkluze**?","Zásobní látky – volutin (polyfosfáty, Corynebacterium diphtheriae – metachromatická zrna), glykogen, lipidy."]
]);
L(3,"O3 Buněčná stěna bakterií",[
["Jak se liší stěna **grampozitivních** a **gramnegativních** bakterií?","G+: **silný peptidoglykan**, teichoové kyseliny; G−: **tenký peptidoglykan + vnější membrána s LPS** a periplazmatický prostor."],
["Proč se G+ barví fialově?","Silný peptidoglykan **zadrží komplex krystalové violeti s jódem** po odbarvení alkoholem."],
["Které bakterie se Gramem nebarví?","**Mykobakterie** (mykolové kyseliny – Ziehl-Neelsen), **mykoplazmata** (bez stěny), spirochéty, chlamydie, rickettsie."],
["Co je **LPS (endotoxin)**?","Lipopolysacharid vnější membrány G−; **lipid A** je toxický → horečka, septický šok."]
]);
L(4,"O4 Povrchové struktury bakterií",[
["Co je **pouzdro** a jeho význam?","Polysacharidová vrstva **chránící před fagocytózou** – pneumokok, H. influenzae b, meningokok, Klebsiella; základ konjugovaných vakcín."],
["Co jsou **fimbrie (pili)**?","Adhezivní vlákna – **přichycení k buňkám** (uropatogenní E. coli); sex pili – konjugace."],
["Co jsou **bičíky**?","Pohybové organely (H antigen); peritrichní (Proteus – plazivý růst), polární (Pseudomonas, Vibrio)."]
]);
L(5,"O5 Morfologie a množení virů, bakteriofágy",[
["Z čeho se skládá **virion**?","**Nukleová kyselina (DNA nebo RNA)**, kapsid, u některých **obal (envelopa)** z membrány hostitele."],
["Jaké jsou fáze **replikace viru**?","**Adsorpce → penetrace → odstranění obalu → syntéza složek → skládání (maturace) → uvolnění**."],
["Proč jsou obalené viry citlivější na dezinfekci?","Lipidová **envelopa** se snadno poškodí detergenty a alkoholem; neobalené (noroviry, enteroviry) jsou odolné."],
["Co je **bakteriofág**?","Virus napadající bakterie; využití ve **fágové terapii**, typizaci a přenosu genů."]
]);
L(6,"O6 Metabolismus bakterií",[
["Jak se dělí bakterie podle vztahu ke kyslíku?","**Striktní aeroby** (Mycobacterium, Pseudomonas), **fakultativní anaeroby** (enterobakterie, stafylokoky), **striktní anaeroby** (Clostridium, Bacteroides), mikroaerofilní (Campylobacter, Helicobacter)."],
["Proč anaerobům škodí kyslík?","Chybí **kataláza a superoxiddismutáza**."],
["Co je **fermentace** a jak se využívá v diagnostice?","Anaerobní štěpení cukrů – **biochemické identifikační testy** (např. laktóza – E. coli +, Salmonella −)."]
]);
L(7,"O7 Bakteriální enzymy",[
["Které enzymy slouží k identifikaci?","**Kataláza** (stafylokoky +, streptokoky −), **koaguláza** (S. aureus), **oxidáza** (Pseudomonas, Neisseria +), **ureáza** (Proteus, H. pylori)."],
["Které enzymy jsou **faktory virulence**?","**Hyaluronidáza, kolagenáza, streptokináza, koaguláza, DNáza, IgA proteáza**, lecitináza."],
["Co jsou **β-laktamázy**?","Enzymy štěpící β-laktamový kruh – hlavní mechanismus rezistence (ESBL, karbapenemázy)."]
]);
L(8,"O8 Reprodukce bakterií",[
["Jak se bakterie rozmnožují?","**Binárním dělením**; generační doba E. coli ~20 min, M. tuberculosis ~18 h."],
["Jaké jsou fáze růstové křivky?","**Lag fáze → exponenciální (log) → stacionární → fáze odumírání**."],
["Proč β-laktamy působí hlavně v log fázi?","Působí na **syntézu stěny** – účinné na dělící se bakterie."]
]);
L(9,"O9 Genotyp, fenotyp, mutace",[
["Co je **genotyp a fenotyp**?","Genotyp = soubor genů; fenotyp = **projevené vlastnosti** závislé i na prostředí."],
["Jaké jsou typy mutací?","**Bodové (substituce), delece, inzerce, posun čtecího rámce**; spontánní × indukované."],
["Jak mutace přispívají k rezistenci?","Změna **cíle antibiotika** (rpoB – rifampicin, gyrA – chinolony)."]
]);
L(10,"O10 Rekombinace a přenos genetické informace",[
["Jaké jsou mechanismy **horizontálního přenosu genů**?","**Transformace** (volná DNA), **transdukce** (fágem), **konjugace** (plazmidem přes pilus)."],
["Který mechanismus nejvíce šíří rezistenci?","**Konjugace plazmidů** (i mezi druhy)."],
["Které bakterie jsou přirozeně kompetentní pro transformaci?","**Streptococcus pneumoniae, Neisseria, Haemophilus**."]
]);
L(11,"O11 Fágy, lysogenie, transdukce, fágová konverze",[
["Co je **lytický a lysogenní** cyklus?","Lytický – fág se množí a **rozpustí bakterii**; lysogenní – genom fágu se **integruje (profág)** a dělí se s bakterií."],
["Co je **fágová konverze**?","Profág nese geny **toxinů** – difterický toxin, botulotoxin, toxin cholery, Shiga toxin, erytrogenní toxin S. pyogenes."],
["Co je **transdukce**?","Přenos bakteriální DNA **fágem** (obecná nebo specializovaná)."]
]);
L(12,"O12 Plazmidy a transpozony",[
["Co je **plazmid**?","Extrachromozomální kruhová DNA – geny **rezistence (R plazmidy), virulence**, konjugace."],
["Co jsou **transpozony**?","„Skákající geny“ – přesouvají se v genomu a mezi plazmidy, často nesou **geny rezistence**."],
["Co jsou **integrony**?","Systémy zachycující genové kazety – hromadění **mnohočetné rezistence**."]
]);
L(13,"O13 Patogenita a virulence",[
["Jaký je rozdíl mezi **patogenitou a virulencí**?","Patogenita = **schopnost vyvolat nemoc** (vlastnost druhu); virulence = **míra** patogenity (vlastnost kmene)."],
["Jaké jsou **faktory virulence**?","**Adheziny, invaziny, pouzdro, toxiny, enzymy, únik imunitě (antigenní variace), biofilm, sideroforry**."],
["Co je **ID50 a LD50**?","Dávka, která infikuje nebo usmrtí 50 % jedinců – měřítko virulence."]
]);
L(14,"O14 Exotoxiny a endotoxiny",[
["Jak se liší **exotoxin a endotoxin**?","Exotoxin – **protein, secernovaný**, G+ i G−, vysoce toxický a specifický, termolabilní, **tvoří toxoid**; endotoxin – **LPS G−**, součást stěny, termostabilní, netvoří toxoid."],
["Co je **toxoid**?","Inaktivovaný toxin zachovávající **imunogenitu** – vakcíny proti tetanu a záškrtu."],
["Jak působí **superantigeny**?","Spojí MHC II a TCR **mimo vazebné místo** → masivní aktivace T-buněk a cytokinová bouře (TSST-1, enterotoxiny, SPE)."]
]);
L(15,"O15 Nejdůležitější bakteriální toxiny",[
["Jak působí **tetanospasmin**?","Blokuje uvolnění **inhibičních mediátorů (glycin, GABA)** v míše → spastická obrna."],
["Jak působí **botulotoxin**?","Blokuje uvolnění **acetylcholinu** na nervosvalové ploténce → chabá obrna."],
["Jak působí **difterický toxin**?","**ADP-ribosylace EF-2** → zastavení proteosyntézy (myokard, nervy)."],
["Jak působí **toxin cholery**?","Aktivace **adenylátcyklázy (Gs)** → ↑ cAMP → sekreční průjem."],
["Jak působí **Shiga toxin**?","Inaktivace **ribozomů (60S)** → poškození endotelu → **HUS**."]
]);
L(16,"O16 Bakteriální biofilm",[
["Co je **biofilm**?","Společenství bakterií **v extracelulární matrix** přichycené k povrchu."],
["Proč jsou infekce biofilmem obtížně léčitelné?","**Snížený průnik ATB, pomalý metabolismus, persistery, ochrana před imunitou** – často nutné **odstranit implantát**."],
["Které infekce jsou typicky biofilmové?","**Katétry, kloubní náhrady, chlopně, CF (Pseudomonas)**, zubní plak."],
["Kteří původci tvoří biofilm na implantátech?","**Koaguláza-negativní stafylokoky (S. epidermidis)**, S. aureus, Pseudomonas, Candida."]
]);
L(17,"O17 Ekologie mikroorganismů",[
["Co je **mikrobiom**?","Soubor mikroorganismů obývajících tělo – **ochrana, trávení, imunitní vývoj**."],
["Co je **dysbióza**?","Narušení mikrobiomu (ATB) → např. **C. difficile**, kvasinky."],
["Co jsou **zoonózy**?","Infekce přenosné ze zvířat (salmonelóza, kampylobakterióza, leptospiróza, brucelóza, toxoplazmóza, vzteklina)."]
]);
L(18,"O18 Komunitní a nozokomiální infekce",[
["Co je **nozokomiální infekce**?","Infekce vzniklá v souvislosti s pobytem ve zdravotnickém zařízení (obvykle **≥ 48 h po přijetí**)."],
["Které jsou nejčastější nozokomiální infekce?","**Infekce močových cest (katétr), pneumonie (VAP), infekce v místě výkonu, katétrové infekce krevního řečiště, C. difficile**."],
["Jak se nozokomiálním infekcím předchází?","**Hygiena rukou**, bariérová opatření, asepse, péče o katétry, racionální ATB politika, izolace."]
]);
L(19,"O19 Původci komunitních a nozokomiálních infekcí",[
["Kteří původci typicky působí **komunitní** infekce?","**S. pneumoniae, H. influenzae, S. pyogenes, E. coli (IMC), S. aureus (citlivý), atypické patogeny**."],
["Co znamená zkratka **ESKAPE**?","**Enterococcus faecium, S. aureus (MRSA), Klebsiella, Acinetobacter, Pseudomonas, Enterobacter** – nozokomiální multirezistentní patogeny."],
["Co jsou **ESBL a CPE**?","Enterobakterie s **β-laktamázami širokého spektra** a **karbapenemázami** (KPC, NDM, OXA-48)."]
]);
L(20,"O20 Mikroorganismy u zdravého člověka",[
["Co je typická **mikroflóra kůže**?","**Koaguláza-negativní stafylokoky, Cutibacterium acnes**, korynebakterie, Malassezia."],
["Co je typická mikroflóra **tlustého střeva**?","Převaha **anaerobů (Bacteroides, Bifidobacterium)**, enterobakterie, enterokoky."],
["Jakou roli má **vaginální mikroflóra**?","**Laktobacily** udržují kyselé pH – ochrana před infekcí; při jejich úbytku bakteriální vaginóza."]
]);
L(21,"O21 Endogenní a exogenní infekce",[
["Co je **endogenní** infekce?","Vyvolaná **vlastní mikroflórou** v jiném místě nebo při oslabení (E. coli → IMC, aspirace anaerobů)."],
["Co je **exogenní** infekce?","Původce z **vnějšího zdroje** – člověk, zvíře, prostředí."],
["Jaké jsou cesty přenosu?","**Kapénky, aerosol, kontakt, fekálně-orálně, vektory, krev, sexuálně, vertikálně**."]
]);
L(22,"O22 Sterilizace",[
["Co je **sterilizace**?","**Usmrcení všech mikroorganismů včetně spór**."],
["Jaké jsou metody sterilizace?","**Vlhké teplo (autokláv 121 °C/134 °C)**, suché teplo, plazma (H₂O₂), formaldehyd, etylenoxid, záření."],
["Jak se kontroluje sterilizace?","**Biologické indikátory (spóry Geobacillus stearothermophilus)**, chemické a fyzikální indikátory."],
["Které agens jsou nejodolnější?","**Priony** – vyžadují speciální postupy (134 °C prodloužené, NaOH)."]
]);
L(23,"O23 Dezinfekce",[
["Co je **dezinfekce**?","Usmrcení nebo inaktivace **vegetativních forem** mikroorganismů (ne nutně spór)."],
["Jak se dělí dezinfekce podle spektra?","Baktericidní, fungicidní, virucidní, tuberkulocidní, **sporocidní** (vysoká úroveň)."],
["Které látky se používají?","**Alkoholy** (ruce, rychlé, ne spóry), chlor, peroxid, aldehydy, kvartérní amonné soli, jód."],
["Proč nestačí alkohol na **C. difficile**?","Netvoří spóry inaktivované alkoholem – nutné **mýt ruce mýdlem** a sporocidní dezinfekce."]
]);
L(24,"O24 Antibiotika – rozdělení a mechanismy",[
["Jaké jsou mechanismy účinku antibiotik?","**Syntéza stěny** (β-laktamy, glykopeptidy), **proteosyntéza** (aminoglykosidy, tetracykliny, makrolidy, linkosamidy, oxazolidinony), **nukleové kyseliny** (chinolony, rifampicin, metronidazol), **folát** (sulfonamidy, trimetoprim), **membrána** (polymyxiny, daptomycin)."],
["Co je **baktericidní a bakteriostatický** účinek?","Baktericidní **zabíjí** (β-laktamy, aminoglykosidy, chinolony); bakteriostatický **zastavuje růst** (makrolidy, tetracykliny)."],
["Co je **časově a koncentračně závislé** působení?","β-laktamy – **čas nad MIC** (častější dávky, infuze); aminoglykosidy a chinolony – **vrcholová koncentrace** (1× denně)."],
["Co je **MIC**?","Minimální inhibiční koncentrace – nejnižší koncentrace bránící růstu; hodnotí se podle **EUCAST** breakpointů."]
]);
L(25,"O25 Nežádoucí účinky ATB, těhotenství, děti",[
["Která ATB jsou **bezpečná v těhotenství**?","**Peniciliny, cefalosporiny**, azitromycin, nitrofurantoin (ne před porodem), fosfomycin."],
["Která ATB jsou v těhotenství **kontraindikována**?","**Tetracykliny** (zuby, kosti), **aminoglykosidy** (ototoxicita), **chinolony** (chrupavka), **chloramfenikol** (gray baby), kotrimoxazol (1. a 3. trimestr)."],
["Proč ceftriaxon ne u novorozenců s ikterem?","Vytěsňuje **bilirubin z albuminu** (kernikterus), precipitace s kalciem."],
["Které ATB nejčastěji vyvolají **C. difficile** kolitidu?","**Klindamycin, cefalosporiny, fluorochinolony**, aminopeniciliny."]
]);
L(26,"O26 Peniciliny",[
["Jak působí **β-laktamy**?","Vážou **PBP (transpeptidázy)** → brání zesíťování peptidoglykanu → lýza."],
["Jaké jsou skupiny penicilinů?","**Benzylpenicilin** (G+, streptokoky, Treponema), **oxacilin** (stafylokoky – odolný penicilináze), **aminopeniciliny** (+ enterokok, některé G−), **piperacilin** (Pseudomonas)."],
["Proč se přidávají **inhibitory β-laktamáz**?","Chrání penicilin před **β-laktamázou** (klavulanát, sulbaktam, tazobaktam)."],
["Jaký je hlavní nežádoucí účinek penicilinů?","**Alergie** (exantém až anafylaxe); u ampicilinu exantém při **infekční mononukleóze**."]
]);
L(27,"O27 Cefalosporiny",[
["Jak se mění spektrum cefalosporinů po generacích?","1. generace – **G+ (stafylokoky)**; 2. – víc G−; 3. – **G− (ceftriaxon, cefotaxim), ceftazidim – Pseudomonas**; 4. – cefepim; 5. – **ceftarolin (MRSA)**."],
["Na co cefalosporiny **nepůsobí**?","**Enterokoky, Listeria, MRSA (kromě ceftarolinu), atypické bakterie**."],
["Co jsou nové kombinace?","**Ceftazidim/avibaktam, ceftolozan/tazobaktam, cefiderokol** – multirezistentní G−."]
]);
L(28,"O28 Karbapenemy a monobaktamy",[
["Co jsou **karbapenemy**?","**Meropenem, imipenem, ertapenem** – nejširší spektrum β-laktamů včetně **ESBL**; rezervní ATB."],
["Na co nepůsobí ertapenem?","**Pseudomonas, Acinetobacter**, enterokoky."],
["Co je **aztreonam**?","Monobaktam – jen **G− aeroby** (vč. Pseudomonas), lze u alergie na peniciliny."],
["Jaký je nežádoucí účinek imipenemu?","**Křeče** (snížení prahu), interakce s valproátem."]
]);
L(29,"O29 Chloramfenikol a tetracykliny",[
["Jak působí **tetracykliny**?","Vážou **30S** podjednotku → bakteriostaticky; doxycyklin – atypické, rickettsie, borelie, chlamydie, mykoplazma."],
["Jaké jsou nežádoucí účinky tetracyklinů?","**Zbarvení zubů a poruchy kostí u dětí**, fotosenzitivita, ezofagitida; chelace s kationty (Ca, Fe)."],
["Proč se **chloramfenikol** používá výjimečně?","**Aplastická anémie**, gray baby syndrom; dnes rezerva (meningitidy, lokálně oční)."],
["Co je **tigecyklin**?","Glycylcyklin – multirezistentní bakterie (MRSA, VRE, ESBL), ne Pseudomonas."]
]);
L(30,"O30 Makrolidy a linkosamidy",[
["Jak působí **makrolidy**?","Vážou **50S** → bakteriostaticky; azitromycin, klarithromycin – atypické patogeny, Bordetella, Campylobacter, H. pylori."],
["Jaké jsou nežádoucí účinky makrolidů?","**Prodloužení QT**, GIT (erytromycin – motilin), **interakce CYP3A4** (klarithromycin)."],
["Kdy se používá **klindamycin**?","**Anaeroby, stafylokoky a streptokoky**, kosti, toxinové infekce (blok syntézy toxinů); riziko **C. difficile**."]
]);
L(31,"O31 Aminoglykosidy",[
["Jak působí **aminoglykosidy**?","Vážou **30S** → chybná proteosyntéza → baktericidně; gentamicin, amikacin, tobramycin."],
["Na co aminoglykosidy nepůsobí?","**Anaeroby** (transport do buňky vyžaduje kyslík), streptokoky samotné."],
["Jaké jsou nežádoucí účinky aminoglykosidů?","**Nefrotoxicita, ototoxicita** (nevratná), neuromuskulární blokáda; monitorovat hladiny."],
["Proč se podávají **1× denně**?","**Koncentračně závislý účinek a postantibiotický efekt**, menší toxicita."]
]);
L(32,"O32 Polypeptidy, glykopeptidy, rifampicin",[
["Jak působí **vankomycin**?","Váže **D-Ala-D-Ala** → brání syntéze stěny; jen **G+ (MRSA, C. difficile p.o.)**."],
["Jaké jsou nežádoucí účinky vankomycinu?","**Nefrotoxicita**, ototoxicita, **syndrom červeného muže** (rychlá infuze – histamin)."],
["Co jsou **polymyxiny (kolistin)**?","Narušují **vnější membránu G−** – poslední možnost u multirezistentních G−; nefrotoxicita, neurotoxicita."],
["Proč se **rifampicin** nepodává v monoterapii?","**Rychlý vznik rezistence** (mutace rpoB); silný induktor CYP450, oranžové tělní tekutiny."]
]);
L(33,"O33 Antimykotika a lokální ATB",[
["Jak působí **azoly**?","Inhibují **syntézu ergosterolu** (14α-demetyláza); flukonazol (Candida, ne krusei/glabrata), vorikonazol (Aspergillus), posakonazol, isavukonazol."],
["Jak působí **amfotericin B**?","Váže **ergosterol** → póry v membráně; široké spektrum, **nefrotoxický** (liposomální forma méně)."],
["Jak působí **echinokandiny**?","Inhibují syntézu **β-1,3-glukanu** stěny; kandidémie (1. volba), ne kryptokok."],
["Která ATB se používají jen lokálně?","**Mupirocin, kyselina fusidová, bacitracin, neomycin**."]
]);
L(34,"O34 Sulfonamidy a antituberkulotika",[
["Jak působí **kotrimoxazol**?","Sulfametoxazol + trimetoprim **blokují syntézu folátu** ve dvou krocích; IMC, Pneumocystis, Nocardia, Stenotrophomonas, toxoplazma."],
["Jaké jsou nežádoucí účinky kotrimoxazolu?","**Alergie (SJS), hyperkalemie**, útlum dřeně, zvýšení kreatininu, interakce s warfarinem."],
["Jaká jsou **antituberkulotika 1. linie**?","**Izoniazid, rifampicin, pyrazinamid, etambutol**; u MDR bedachilin, pretomanid, linezolid, moxifloxacin."],
["Proč se TBC léčí kombinací?","Prevence **rezistence** a působení na různé populace bacilů."]
]);
L(35,"O35 Chinolony, nitroimidazoly, nitrofurany",[
["Jak působí **fluorochinolony**?","Inhibují **DNA gyrázu a topoizomerázu IV**; ciprofloxacin (G−, Pseudomonas), levofloxacin, moxifloxacin (respirační)."],
["Jaké jsou nežádoucí účinky fluorochinolonů?","**Tendinopatie a ruptury šlach, aneurysma aorty, prodloužení QT, neuropatie, CNS**, C. difficile – EMA omezila použití."],
["Na co působí **metronidazol**?","**Anaeroby, C. difficile, trichomonády, Giardia, Entamoeba**; disulfiramová reakce s alkoholem."],
["Na co se používá **nitrofurantoin**?","**Nekomplikovaná cystitida** (koncentruje se v moči); ne u pyelonefritidy a renální insuficience."]
]);
L(36,"O36 Mechanismy rezistence",[
["Jaké jsou mechanismy **rezistence**?","**Enzymatická inaktivace (β-laktamázy), změna cíle (PBP2a, mutace gyrázy), snížený průnik (poriny), efluxní pumpy, obchvat dráhy**."],
["Jak vzniká **MRSA**?","Gen **mecA** kóduje **PBP2a** s nízkou afinitou k β-laktamům."],
["Jak vzniká **VRE**?","Geny **vanA/vanB** mění cíl D-Ala-D-Ala na **D-Ala-D-Lac**."],
["Co je **přirozená rezistence**?","Vlastnost druhu (enterokoky – cefalosporiny, anaeroby – aminoglykosidy, Pseudomonas – mnoho ATB)."]
]);
L(37,"O37 Vznik a šíření rezistence",[
["Co podporuje šíření rezistence?","**Nadužívání ATB** (lidé, zvířata), nízké dávky, krátká nebo zbytečně dlouhá léčba, **přenos v nemocnici**, cestování."],
["Co je **antibiotic stewardship**?","Program **racionálního používání ATB** – správná indikace, výběr, dávka, délka, deeskalace."],
["Jak se rezistence přenáší mezi bakteriemi?","**Plazmidy (konjugace), transpozony, integrony**, transdukce."]
]);
L(38,"O38 Humorální obrana proti infekci",[
["Které **humorální** faktory nespecifické obrany znáš?","**Komplement, lysozym, proteiny akutní fáze (CRP), interferony, defensiny, laktoferin**."],
["Jakou roli má **komplement**?","**Opsonizace (C3b), chemotaxe (C5a), lýza (MAC)**, zánět."],
["Proč deficit C5–C9 vede k infekcím **Neisserií**?","Chybí **membránový atakující komplex** potřebný k lýze neisserií."]
]);
L(39,"O39 Buněčná obrana proti infekci",[
["Které buňky zajišťují **fagocytózu**?","**Neutrofily a makrofágy** (monocyty)."],
["Jak fagocyty zabíjejí bakterie?","**Oxidativní vzplanutí (NADPH oxidáza)**, myeloperoxidáza, lysozomální enzymy."],
["Co je **chronická granulomatózní nemoc**?","Defekt **NADPH oxidázy** → infekce **kataláza-pozitivními** bakteriemi a plísněmi (S. aureus, Aspergillus)."],
["Jakou roli mají **NK buňky**?","Zabíjejí **virem infikované a nádorové buňky** bez předchozí senzibilizace."]
]);
L(40,"O40 Specifická obrana",[
["Jak T-lymfocyty rozpoznávají antigen?","**CD4** rozpoznávají peptidy na **MHC II**, **CD8** na **MHC I**."],
["Jak se liší primární a sekundární imunitní odpověď?","Primární – pomalá, **IgM**; sekundární – rychlá, silná, **IgG**, paměťové buňky."],
["Které infekce kontroluje hlavně buněčná imunita?","**Intracelulární** – TBC, Listeria, viry, plísně, Pneumocystis."]
]);
L(41,"O41 Antigeny mikrobů",[
["Jaké antigeny mají enterobakterie?","**O (somatický – LPS), H (bičíkový), K (pouzdro)**."],
["Co je **antigenní variace**?","Změna povrchových antigenů k **úniku imunitě** – chřipka (drift, shift), Neisseria gonorrhoeae, trypanozomy, Borrelia."],
["Co je **antigenní shift a drift** u chřipky?","Drift – **bodové mutace** (sezónní epidemie); shift – **výměna segmentů** HA/NA (pandemie)."]
]);
L(42,"O42 Očkovací látky a aktivní imunizace",[
["Jaké typy vakcín existují?","**Živé oslabené** (MMR, plané neštovice, BCG, rotaviry), **inaktivované**, **subjednotkové** (HBV, HPV), **toxoidy** (tetanus, záškrt), **konjugované polysacharidové** (Hib, pneumokok, meningokok), **mRNA a vektorové**."],
["Proč se polysacharidy konjugují s proteinem?","Polysacharid je **T-nezávislý antigen** (slabá odpověď u dětí do 2 let, bez paměti); konjugace zapojí T-pomocné buňky."],
["Kdy jsou živé vakcíny kontraindikovány?","**Těhotenství a imunosuprese** (riziko vakcinační infekce)."],
["Které vakcíny jsou v ČR povinné u dětí?","**Hexavakcína** (záškrt, tetanus, pertuse, Hib, polio, HBV), **pneumokok** (hrazený), **MMR**; doporučené rotaviry, meningokoky, HPV, klíšťová encefalitida."]
]);
L(43,"O43 Protilátky",[
["Které jsou třídy **imunoglobulinů** a jejich role?","**IgM** (první, pentamer, komplement), **IgG** (nejvíce, prochází placentou), **IgA** (sliznice, mléko), **IgE** (alergie, paraziti), IgD."],
["Proč IgM znamená čerstvou infekci?","Tvoří se jako **první** a krátce přetrvává."],
["Co je **avidita** IgG?","Síla vazby protilátky – **nízká avidita = nedávná infekce** (toxoplazmóza, CMV v těhotenství)."]
]);
L(44,"O44 Pasivní imunizace",[
["Co je **pasivní imunizace**?","Podání **hotových protilátek** – okamžitá, krátkodobá ochrana bez paměti."],
["Kdy se pasivní imunizace používá?","**Tetanus, vzteklina, HBV (novorozenci HBsAg+ matek), VZV, botulismus (antitoxin), RSV (nirsevimab)**."],
["Co je přirozená pasivní imunita?","**IgG přes placentu** a **IgA v mateřském mléce**."]
]);
L(45,"O45 Odběr a transport materiálu",[
["Jaké jsou zásady odběru materiálu?","**Před ATB**, z místa infekce, dostatečné množství, sterilně, správné médium, rychlý transport, vyplněná žádanka."],
["Jak se odebírají **hemokultury**?","**2–3 sady** (aerobní + anaerobní lahvička) z periferní žíly, desinfekce kůže, 8–10 ml do lahvičky, před ATB."],
["Jak transportovat materiál na **anaeroby**?","V **anaerobním transportním médiu**, ne na suchém tamponu; aspiráty lepší než výtěry."],
["Proč moč pro kultivaci rychle nebo do lednice?","Bakterie se **množí při pokojové teplotě** → falešně vysoké počty."]
]);
/* ===== Bakteriologie ===== */
L(101,"B1 Bordetella",[
["Co způsobuje **Bordetella pertussis**?","**Černý kašel (pertusi)** – katarální, paroxysmální (záchvatovitý kašel s **inspiračním zajíknutím**, zvracení), rekonvalescentní stadium."],
["Jak se pertuse diagnostikuje?","**PCR z nazofaryngu** (časně), sérologie (později); leukocytóza s **lymfocytózou**."],
["Jak se pertuse léčí a předchází?","**Makrolidy** (azitromycin); **acelulární vakcína** v hexavakcíně, přeočkování, **očkování těhotných** (ochrana novorozence)."]
]);
L(102,"B2 Haemophilus",[
["Co způsobuje **H. influenzae typ b**?","U dětí **meningitidu, epiglotitidu**, sepsi, celulitidu – výrazně omezeno očkováním."],
["Co způsobují **neopouzdřené** kmeny H. influenzae?","**Otitidy, sinusitidy, exacerbace CHOPN**, pneumonie."],
["Jaké růstové faktory potřebuje Haemophilus?","**X (hemin) a V (NAD)** – roste na čokoládovém agaru, satelitní růst kolem S. aureus."],
["Co způsobuje **H. ducreyi**?","**Měkký vřed (ulcus molle)** – bolestivý genitální vřed."]
]);
L(103,"B3 Pseudomonas",[
["Jaké jsou vlastnosti **P. aeruginosa**?","G− tyčka, **oxidáza +, nefermentující**, **zelený pigment (pyocyanin)**, vůně po jasmínu, **přirozeně rezistentní**."],
["Jaké infekce Pseudomonas způsobuje?","**Nozokomiální pneumonie (VAP), IMC, popáleniny, CF, otitis externa (koupaliště), keratitida (kontaktní čočky), sepse u neutropenie**."],
["Která ATB působí na Pseudomonas?","**Piperacilin/tazobaktam, ceftazidim, cefepim, meropenem, imipenem, aztreonam, ciprofloxacin, aminoglykosidy**, kolistin."]
]);
L(104,"B4 Brucella a Francisella",[
["Jak se přenáší **brucelóza**?","**Nepasterizované mléko**, kontakt se zvířaty (skot, kozy); intracelulární, **undulující horečka**, spondylitida."],
["Co způsobuje **Francisella tularensis**?","**Tularémie** (zajíci, klíšťata) – ulceroglandulární forma, pneumonie; vysoce infekční (biologická zbraň)."],
["Jak se léčí brucelóza a tularémie?","Brucelóza **doxycyklin + rifampicin/aminoglykosid**; tularémie gentamicin, ciprofloxacin, doxycyklin."]
]);
L(105,"B5 Yersinia",[
["Co způsobuje **Y. pestis**?","**Mor** – bubonický (blechy, hlodavci), plicní (kapénky), septický."],
["Co způsobuje **Y. enterocolitica**?","**Enterokolitida, mezenteriální lymfadenitida (pseudoapendicitida)**, reaktivní artritida, erythema nodosum; množí se i v lednici, vepřové maso."],
["Proč Yersinia kontaminuje transfuze?","Roste při **nízkých teplotách** (4 °C)."]
]);
L(106,"B6 Campylobacter a Helicobacter",[
["Co způsobuje **Campylobacter jejuni**?","**Nejčastější bakteriální průjem** v ČR (drůbež) – krvavý průjem, bolesti břicha; komplikace **Guillain-Barré**, reaktivní artritida."],
["Jak se Campylobacter kultivuje?","**Mikroaerofilně při 42 °C** na selektivních půdách."],
["Jaké jsou vlastnosti **H. pylori**?","Spirální G−, **ureáza +**, mikroaerofilní; gastritida, vředy, karcinom žaludku, MALT lymfom."]
]);
L(107,"B7 Vibrionaceae",[
["Co způsobuje **Vibrio cholerae**?","**Cholera** – masivní vodnatý průjem („rýžový“) z **toxinu cholery (↑ cAMP)**, dehydratace."],
["Jak se cholera léčí?","**Rehydratace (ORS, i.v.)** je zásadní; ATB (doxycyklin, azitromycin) zkracují průběh."],
["Co způsobují halofilní vibria?","**V. parahaemolyticus** (mořské plody – průjem), **V. vulnificus** (rány, sepse u cirhotiků)."]
]);
L(108,"B8 Salmonella",[
["Jak se dělí salmonely klinicky?","**Tyfoidní** (S. Typhi, Paratyphi – břišní tyfus) a **netyfoidní** (S. Enteritidis, Typhimurium – gastroenteritida)."],
["Jak se projeví **břišní tyfus**?","Stupňovitá horečka, **relativní bradykardie, růžové skvrny (roseoly)**, splenomegalie, zácpa i průjem, komplikace perforace."],
["Proč se netyfoidní salmonelóza zpravidla neléčí ATB?","**Samolimitující**, ATB prodlužují nosičství; léčit u rizikových (kojenci, staří, imunosuprese, bakteriemie)."],
["Kde se tvoří nosičství S. Typhi?","Ve **žlučníku** (kameny)."]
]);
L(109,"B9 Shigella",[
["Co způsobuje **Shigella**?","**Bacilární úplavice (dyzenterie)** – krvavé hlenovité stolice, tenezmy, horečka; velmi nízká infekční dávka (10–100 bakterií)."],
["Jaký toxin tvoří S. dysenteriae?","**Shiga toxin** → riziko **HUS**."],
["Jak se šigelóza léčí?","Rehydratace, **ATB** (azitromycin, ciprofloxacin) – zkracují průběh a šíření."]
]);
L(110,"B10 Escherichia coli",[
["Jaké jsou patotypy **E. coli** způsobující průjem?","**ETEC** (cestovatelský průjem), **EPEC** (kojenci), **EIEC** (jako šigelóza), **EHEC/STEC O157:H7** (krvavý průjem, HUS), EAEC."],
["Proč se u **STEC** nedávají ATB?","Mohou zvýšit **uvolnění Shiga toxinu** → riziko HUS."],
["Jaké mimostřevní infekce E. coli způsobuje?","**Nejčastější původce IMC (UPEC)**, novorozenecká meningitida (K1), sepse, peritonitida."]
]);
L(111,"B11 Klebsiella, Enterobacter, Serratia, Citrobacter",[
["Co způsobuje **Klebsiella pneumoniae**?","**Pneumonie (alkoholici, aspirace – „rybízová želé“ sputum)**, IMC, nozokomiální infekce; **ESBL a karbapenemázy**; hypervirulentní – jaterní abscesy."],
["Proč je **Enterobacter** problematický?","Indukovatelná **AmpC β-laktamáza** → selhání cefalosporinů 3. generace během léčby."],
["Čím je zajímavá **Serratia marcescens**?","**Červený pigment**, nozokomiální infekce, rezistence."]
]);
L(112,"B12 Proteus, Morganella, Providencia",[
["Jaké vlastnosti má **Proteus mirabilis**?","**Plazivý růst (swarming)**, **ureáza +** → alkalická moč, **struvitové kameny**."],
["Jaké infekce Proteus způsobuje?","**IMC (komplikované, katétry)**, rány, nozokomiální infekce."],
["Na co je Proteus mirabilis přirozeně rezistentní?","**Kolistin, nitrofurantoin, tetracykliny/tigecyklin**."]
]);
L(113,"B13 Pasteurella a Legionella",[
["Co způsobuje **Pasteurella multocida**?","**Infekce po kousnutí psem nebo kočkou** – rychlá celulitida; léčba **amoxicilin/klavulanát**."],
["Jak se přenáší **Legionella**?","**Aerosol z vody** (klimatizace, sprchy, chladicí věže) – ne z člověka na člověka."],
["Jak se projeví **legionelóza**?","**Těžká pneumonie** s průjmem, **hyponatremií**, zmateností; Pontiacká horečka (lehká forma)."],
["Jak se legionelóza diagnostikuje a léčí?","**Antigen v moči** (sérotyp 1), PCR, kultivace na **BCYE agaru**; léčba **levofloxacin nebo azitromycin**."]
]);
L(114,"B14 Neisseria",[
["Co způsobuje **N. meningitidis**?","**Meningitida a fulminantní sepse s purpurou** (Waterhouse-Friderichsen) – adolescenti, kolektivy."],
["Jak se léčí meningokoková infekce a chrání okolí?","**Ceftriaxon/cefotaxim, penicilin**; **profylaxe kontaktů** (ciprofloxacin, rifampicin); očkování ACWY a B."],
["Co způsobuje **N. gonorrhoeae**?","**Kapavka** – uretritida, cervicitida, PID, novorozenecká konjunktivitida, diseminovaná infekce."],
["Jak se léčí kapavka?","**Ceftriaxon** (dle aktuálních doporučení vyšší dávka) ± azitromycin podle místní rezistence; léčba partnerů."]
]);
L(115,"B15 Moraxella, Burkholderia, Stenotrophomonas, Acinetobacter",[
["Co způsobuje **Moraxella catarrhalis**?","**Otitidy, sinusitidy, exacerbace CHOPN**; produkuje β-laktamázu."],
["Proč je **Acinetobacter baumannii** obávaný?","Nozokomiální **multirezistentní** patogen (JIP, ventilace), přežívá v prostředí."],
["Na co je **Stenotrophomonas** rezistentní a čím se léčí?","Přirozeně rezistentní na **karbapenemy**; léčba **kotrimoxazol**."],
["Co způsobuje **Burkholderia cepacia**?","Infekce u **cystické fibrózy** – horší prognóza."]
]);
L(116,"B16 Staphylococcus aureus",[
["Jak se S. aureus odliší od ostatních stafylokoků?","**Koaguláza +**, zlatý pigment, β-hemolýza, kataláza +."],
["Jaké infekce S. aureus způsobuje?","**Kožní (furunkl, karbunkl, impetigo), abscesy, osteomyelitida, endokarditida (i.v. narkomani), pneumonie, sepse, katétrové**."],
["Jaké **toxinové** nemoci S. aureus vyvolává?","**Syndrom toxického šoku (TSST-1), syndrom opařené kůže (exfoliatiny), otrava z jídla (enterotoxiny – rychlý nástup 1–6 h)**."],
["Jak se léčí **MRSA**?","**Vankomycin, linezolid, daptomycin** (ne pneumonie), ceftarolin, kotrimoxazol (lehké)."],
["Jak se léčí MSSA bakteriemie?","**Oxacilin (kloxacilin) nebo cefazolin** – lepší než vankomycin."]
]);
L(117,"B17 Koaguláza-negativní stafylokoky",[
["Co způsobuje **S. epidermidis**?","Infekce **cizích těles** (katétry, chlopně, kloubní náhrady, shunty) přes **biofilm**."],
["Co způsobuje **S. saprophyticus**?","**Cystitidy mladých žen**; rezistentní na novobiocin."],
["Proč je nález KNS v hemokultuře často kontaminace?","Je součástí **kožní flóry** – infekci potvrdí opakovaný záchyt a klinika."]
]);
L(118,"B18 Streptococcus pyogenes",[
["Jaké infekce způsobuje **S. pyogenes (GAS)**?","**Tonzilofaryngitida, spála, impetigo, erysipel, celulitida, nekrotizující fasciitida**, streptokokový toxický šok, puerperální sepse."],
["Jaké jsou **poststreptokokové** komplikace?","**Revmatická horečka** (po faryngitidě) a **akutní glomerulonefritida** (po faryngitidě i kožní infekci)."],
["Čím se léčí streptokoková angína?","**Penicilin V 10 dní**; při alergii makrolid nebo klindamycin (podle citlivosti)."],
["Proč u nekrotizující fasciitidy přidat klindamycin?","**Blokuje syntézu toxinů** (efekt nezávislý na inokulu)."]
]);
L(119,"B19 β-hemolytické streptokoky",[
["Co způsobuje **S. agalactiae (GBS)**?","**Novorozenecká sepse, pneumonie a meningitida**; screening těhotných 35.–37. týden → **intrapartální penicilin**."],
["Které další β-hemolytické streptokoky znáš?","Skupina **C a G** (S. dysgalactiae – faryngitida, kožní infekce)."],
["Jak se dělí streptokoky podle hemolýzy?","**α** (zelená – viridující, pneumokok), **β** (úplná – GAS, GBS), **γ** (žádná – enterokoky)."]
]);
L(120,"B20 Viridující streptokoky a pneumokok",[
["Co způsobují **viridující streptokoky**?","**Subakutní endokarditida**, zubní kaz (S. mutans), abscesy (S. anginosus)."],
["Jak se identifikuje **pneumokok**?","α-hemolýza, **citlivost na optochin, žlučová rozpustnost**, diplokoky, pouzdro."],
["Co způsobuje **S. pneumoniae**?","**Komunitní pneumonie, otitidy, sinusitidy, meningitida**, sepse (asplenie)."],
["Jak se pneumokokovým infekcím předchází?","**Konjugované vakcíny** (PCV13/15/20) a polysacharidová (PPSV23) – děti, senioři, rizikoví."]
]);
L(121,"B21 Corynebacterium",[
["Co způsobuje **C. diphtheriae**?","**Záškrt** – pablány na mandlích (krvácejí při stržení), **toxin** poškozuje myokard a nervy."],
["Jak se záškrt léčí?","**Antitoxin** + penicilin nebo erytromycin; prevence očkováním (toxoid)."],
["Které korynebakterie jsou oportunní?","**C. jeikeium, C. striatum** – katétry, imunosuprese, multirezistence."]
]);
L(122,"B22 Listeria a Erysipelothrix",[
["Kdo je ohrožen **listeriózou**?","**Těhotné (potrat, novorozenecká sepse), novorozenci, staří, imunosuprimovaní** – meningitida, sepse."],
["Odkud se Listeria přenáší?","**Nepasterizované mléčné výrobky, uzeniny, chlazená jídla** – roste i v lednici."],
["Jak se listerióza léčí?","**Ampicilin (± gentamicin)**; **cefalosporiny nepůsobí**."],
["Co způsobuje **Erysipelothrix**?","**Erysipeloid** – infekce rukou u řezníků a rybářů."]
]);
L(123,"B23 Bacillus",[
["Co způsobuje **B. anthracis**?","**Antrax** – kožní (černý nebolestivý vřed), plicní (mediastinitida), střevní; spóry."],
["Co způsobuje **B. cereus**?","**Otrava jídlem** – emetická (rýže, rychlý nástup) a průjmová forma."],
["Proč se antrax řadí k biologickým zbraním?","Odolné **spóry**, vysoká letalita plicní formy."]
]);
L(124,"B24 Nesporulující anaeroby",[
["Které nesporulující anaeroby jsou důležité?","**Bacteroides fragilis** (břicho), **Prevotella, Fusobacterium, Peptostreptococcus**, Cutibacterium."],
["Kdy myslet na anaerobní infekci?","**Abscesy, zápach, plyn, nekrózy**, aspirace, blízkost sliznic."],
["Co je **Lemierrův syndrom**?","**Fusobacterium necrophorum** – faryngitida → septická tromboflebitida v. jugularis → plicní embolie."],
["Která ATB působí na anaeroby?","**Metronidazol, klindamycin, amoxicilin/klavulanát, piperacilin/tazobaktam, karbapenemy**."]
]);
L(125,"B25 Clostridium tetani",[
["Jak vzniká **tetanus**?","Spóry v **kontaminované ráně** → anaerobní klíčení → **tetanospasmin** blokuje inhibici v míše."],
["Jaké jsou příznaky tetanu?","**Trismus, risus sardonicus, opistotonus**, bolestivé křeče při podnětech, autonomní instabilita."],
["Jak se tetanus léčí?","**Lidský antitetanický imunoglobulin**, ošetření rány, metronidazol, sedace a myorelaxace (JIP)."],
["Kdy podat profylaxi po poranění?","Podle **očkovacího stavu a typu rány** – přeočkování toxoidem ± imunoglobulin."]
]);
L(126,"B26 Clostridium botulinum",[
["Jak vzniká **botulismus**?","Požití **předem vytvořeného toxinu** (konzervy, domácí uzeniny), kojenecký (med – spóry), z rány."],
["Jaké jsou příznaky botulismu?","**Sestupná chabá obrna**: dvojité vidění, ptóza, dysfagie, dysartrie, mydriáza, sucho v ústech, respirační selhání; **bez horečky, vědomí jasné**."],
["Jak se botulismus léčí?","**Antitoxin** co nejdříve, podpora dýchání."]
]);
L(127,"B27 Klostridiové traumatózy, C. difficile",[
["Co je **plynatá sněť**?","**C. perfringens** – myonekróza s plynem, **α-toxin (lecitináza)**, rychlá progrese, šok."],
["Jak se plynatá sněť léčí?","**Chirurgická revize, penicilin + klindamycin**, hyperbarický kyslík."],
["Co způsobuje **C. difficile**?","Kolitida po ATB (toxiny A a B) – od průjmu po **pseudomembranózní kolitidu a toxické megakolon**."],
["Jak se C. difficile diagnostikuje a léčí?","**GDH + toxin / PCR** ze stolice; léčba **fidaxomicin nebo vankomycin p.o.**; recidivy FMT."]
]);
L(128,"B28 Actinomyces a Nocardia",[
["Co způsobuje **Actinomyces israelii**?","**Aktinomykóza** – chronické hnisavé infekce s píštělemi a **sírovými zrny** (krk, hrudník, pánev – IUD)."],
["Jak se aktinomykóza léčí?","**Penicilin dlouhodobě** (měsíce) + chirurgie."],
["Co způsobuje **Nocardia**?","**Plicní infekce a mozkové abscesy** u imunosuprimovaných; slabě acidorezistentní, aerobní; léčba **kotrimoxazol**."]
]);
L(129,"B29 Mycobacterium",[
["Jaké jsou vlastnosti **M. tuberculosis**?","**Acidorezistentní** (mykolové kyseliny), aerobní, pomalý růst (týdny), intracelulární."],
["Jak se TBC diagnostikuje mikrobiologicky?","**Mikroskopie (Ziehl-Neelsen), PCR (Xpert MTB/RIF), kultivace (Löwenstein-Jensen, tekuté médium)**, citlivost."],
["Co způsobuje **M. leprae**?","**Lepra** – tuberkuloidní (silná buněčná imunita) × lepromatózní (slabá); nekultivovatelná."],
["Které netuberkulózní mykobakterie znáš?","**M. avium complex, M. kansasii, M. xenopi, M. marinum** (akvária), M. abscessus."]
]);
L(130,"B30 Treponema",[
["Jaká jsou stadia **syfilis**?","**Primární** (tvrdý vřed – nebolestivý), **sekundární** (exantém dlaní a plosek, condylomata lata), latentní, **terciární** (gummata, kardiovaskulární, neurosyfilis)."],
["Jak se syfilis diagnostikuje?","**Nespecifické testy (RRR/VDRL)** pro aktivitu a **specifické (TPHA, ELISA)** pro potvrzení; mikroskopie v zástinu."],
["Jak se syfilis léčí?","**Benzathin-penicilin G**; neurosyfilis penicilin i.v.; Jarischova-Herxheimerova reakce."],
["Co je **vrozená syfilis**?","Přenos na plod – **Hutchinsonova trias** (zuby, keratitida, hluchota), sedlovitý nos; screening těhotných."]
]);
L(131,"B31 Leptospira a Borrelia",[
["Jak se přenáší **leptospiróza**?","**Moč hlodavců** ve vodě (koupání, práce) – vstup kůží a sliznicemi."],
["Co je **Weilova nemoc**?","Těžká leptospiróza: **ikterus, renální selhání, krvácení**."],
["Co způsobuje **Borrelia burgdorferi**?","**Lymeská borelióza** (klíšťata) – erythema migrans, neuroborelióza (paréza VII), karditida, artritida."],
["Jak se léčí erythema migrans?","**Doxycyklin nebo amoxicilin** (u dětí); diagnóza klinicky, sérologie u pozdních forem."]
]);
/* ===== Virologie, parazitologie, mykologie ===== */
L(201,"V1 Reoviridae (rotaviry)",[
["Co způsobují **rotaviry**?","**Nejčastější těžký průjem kojenců a malých dětí** – zvracení, vodnatý průjem, dehydratace."],
["Jak se rotavirové infekci předchází?","**Živá perorální vakcína** od 6. týdne."],
["Jak se rotaviry diagnostikují?","**Antigen ve stolici**, PCR."]
]);
L(202,"V2 Picornaviridae",[
["Které viry patří mezi pikornaviry?","**Enteroviry (polio, coxsackie, echoviry, EV71), rhinoviry, hepatitida A**."],
["Co způsobují **coxsackieviry**?","**Herpangína, nemoc ruka-noha-ústa, myokarditida, perikarditida, aseptická meningitida**, pleurodynie (Bornholm)."],
["Jak se předchází **poliomyelitidě**?","**Inaktivovaná vakcína (IPV)** v hexavakcíně."],
["Co způsobují **rhinoviry**?","**Běžné nachlazení** – nejčastější respirační virus."]
]);
L(203,"V3 Orthomyxoviridae (chřipka)",[
["Jaká je stavba viru **chřipky**?","Segmentovaný **(−) RNA** virus s **hemaglutininem (HA)** a **neuraminidázou (NA)**."],
["Proč chřipka způsobuje každoroční epidemie?","**Antigenní drift**; pandemie vznikají **shiftem**."],
["Jak se chřipka léčí?","**Inhibitory neuraminidázy (oseltamivir)** do 48 h, baloxavir."],
["Jaké komplikace chřipka má?","**Sekundární bakteriální pneumonie (S. aureus, pneumokok)**, myokarditida, Reyeův syndrom (aspirin u dětí)."]
]);
L(204,"V4 Paramyxoviridae a Pneumoviridae",[
["Co způsobují **spalničky**?","Horečka, **kašel, rýma, konjunktivitida, Koplikovy skvrny**, makulopapulózní exantém; komplikace pneumonie, encefalitida, **SSPE**; prevence MMR."],
["Co způsobují **příušnice**?","**Parotitida, orchitida** (neplodnost), pankreatitida, meningitida."],
["Co způsobuje **RSV**?","**Bronchiolitida kojenců**, pneumonie u seniorů; prevence **nirsevimab** u kojenců, vakcína pro seniory a těhotné."],
["Co způsobují **parainfluenza viry**?","**Laryngotracheitida (krup)** u dětí."]
]);
L(205,"V5 Rhabdoviridae (vzteklina)",[
["Jak se přenáší **vzteklina**?","**Kousnutí infikovaným zvířetem** (pes, liška, netopýr) – virus putuje nervy do CNS."],
["Jaké jsou příznaky vztekliny?","Prodrom, **hydrofobie, agitovanost**, paralýza → téměř **100% letalita** po propuknutí."],
["Jak se postupuje po poranění podezřelým zvířetem?","Ošetření rány, **postexpoziční očkování ± imunoglobulin**."]
]);
L(206,"V6 Retroviridae (HIV)",[
["Jak se množí **HIV**?","RNA → **reverzní transkriptáza** → DNA → **integráza** do genomu → proteáza."],
["Jaké jsou stadia HIV infekce?","**Akutní retrovirový syndrom** (horečka, exantém, lymfadenopatie) → latence → **AIDS** (CD4 < 200, oportunní infekce)."],
["Jak se HIV diagnostikuje?","**Kombinovaný test Ag p24 + protilátky** (4. generace), potvrzení; virová nálož PCR."],
["Jaké jsou principy léčby HIV?","**Kombinovaná ART** (např. 2 NRTI + inhibitor integrázy); **U = U** (nedetekovatelný = nepřenosný); PrEP a PEP."]
]);
L(207,"V7 Togaviridae (zarděnky)",[
["Proč jsou **zarděnky** nebezpečné v těhotenství?","**Kongenitální rubeolový syndrom** – katarakta, srdeční vady (PDA), hluchota."],
["Jak se zarděnky projevují?","Mírná horečka, **exantém, retroaurikulární lymfadenopatie**, artralgie u žen."],
["Jak se zarděnkám předchází?","**MMR vakcína** (živá – ne v těhotenství)."]
]);
L(208,"V8 Flaviviridae",[
["Které flaviviry jsou důležité v ČR?","**Klíšťová encefalitida** – dvoufázový průběh (chřipkový, pak meningoencefalitida); prevence **očkování**."],
["Které flaviviry způsobují tropické nákazy?","**Dengue, žlutá zimnice, zika, západonilská horečka, japonská encefalitida** (komáři)."],
["Proč je opakovaná dengue nebezpečnější?","**Protilátkami zprostředkované zesílení (ADE)** → těžká dengue (krvácení, šok)."],
["Do které čeledi patří virus hepatitidy C?","**Flaviviridae** (rod Hepacivirus)."]
]);
L(209,"V9 Coronaviridae",[
["Co způsobují koronaviry?","**Běžné nachlazení** (sezónní), **SARS, MERS, COVID-19**."],
["Jak SARS-CoV-2 vstupuje do buněk?","**Spike protein** váže **ACE2**, aktivace TMPRSS2."],
["Jak se COVID-19 diagnostikuje?","**RT-PCR**, antigenní testy."]
]);
L(210,"V10 Polyomaviridae a Parvoviridae",[
["Co způsobuje **parvovirus B19**?","**Erythema infectiosum** (fackovací nemoc), artropatie, **aplastická krize** (hemolytické anémie), **hydrops plodu**."],
["Co způsobuje **BK virus**?","**Nefropatie po transplantaci ledvin**, hemoragická cystitida (po transplantaci krvetvorných buněk)."],
["Co způsobuje **JC virus**?","**Progresivní multifokální leukoencefalopatie** u imunosuprese (natalizumab, AIDS)."]
]);
L(211,"V11 Adenoviridae",[
["Co způsobují **adenoviry**?","**Faryngokonjunktivální horečka, keratokonjunktivitida (epidemická), pneumonie, gastroenteritida (typy 40/41), hemoragická cystitida**."],
["Proč jsou adenoviry odolné?","**Neobalené** – přežívají v prostředí, šíří se i nemocnicemi a bazény."]
]);
L(212,"V12 Herpesviridae",[
["Které jsou lidské herpesviry?","**HSV-1, HSV-2, VZV, EBV, CMV, HHV-6, HHV-7, HHV-8**."],
["Co je společné herpesvirům?","**Celoživotní latence** a reaktivace."],
["Co způsobuje **VZV**?","**Plané neštovice** (primoinfekce) a **pásový opar** (reaktivace v dermatomu); prevence očkováním, léčba aciklovir/valaciklovir."],
["Co způsobuje **EBV**?","**Infekční mononukleóza** (angína, lymfadenopatie, splenomegalie, atypické lymfocyty, exantém po ampicilinu), **Burkittův lymfom, nazofaryngeální karcinom**, PTLD."],
["Co způsobuje **CMV**?","**Vrozená infekce** (hluchota, retardace), u imunosuprimovaných **pneumonie, retinitida, kolitida**; léčba ganciklovir."],
["Co způsobuje **HSV**?","Opary, genitální herpes, **encefalitida (temporální)**, novorozenecký herpes; léčba aciklovir."]
]);
L(213,"V13 Poxviridae",[
["Co způsobuje virus **pravých neštovic**?","**Eradikované** onemocnění (1980) – všechny eflorescence ve stejném stadiu, centrifugálně."],
["Co je **mpox (opičí neštovice)**?","Zoonóza s horečkou, **lymfadenopatií** a puchýřky; šíření i sexuálním kontaktem; vakcína MVA."],
["Co způsobuje **molluscum contagiosum**?","Perleťové pupíkovité papuly – děti, sexuální přenos, imunosuprese."]
]);
L(214,"V14 Původci virových hepatitid",[
["Jak se přenášejí hepatitidy?","**A a E fekálně-orálně**, **B, C, D krví a sexem**."],
["Jaké markery HBV znáš?","**HBsAg** (infekce), **anti-HBs** (imunita), **anti-HBc IgM** (akutní), anti-HBc IgG (prodělaná), **HBeAg** (replikace), HBV DNA."],
["Která hepatitida má vakcínu?","**A a B** (HBV i proti D)."],
["Které hepatitidy chronizují?","**B, C, D**; E u imunosuprimovaných."]
]);
L(215,"V15 Priony",[
["Co jsou **priony**?","**Infekční bílkoviny (PrPSc)** bez nukleové kyseliny, které mění normální prion (PrPC) na patologickou formu."],
["Které prionové nemoci znáš?","**Creutzfeldt-Jakobova choroba** (sporadická, familiární, iatrogenní, **varianta – BSE**), kuru, fatální familiární insomnie."],
["Jak se CJD projeví?","**Rychle progredující demence, myoklonus**, ataxie; EEG periodické komplexy, MR, 14-3-3 a RT-QuIC v likvoru."],
["Proč je problémem sterilizace?","Priony jsou **extrémně odolné** – běžná sterilizace nestačí."]
]);
L(216,"V16 Trichomonas, Giardia",[
["Co způsobuje **Trichomonas vaginalis**?","**Kolpitida** (zpěněný nazelenalý zapáchající výtok), uretritida u mužů; léčba **metronidazol** + partner."],
["Co způsobuje **Giardia intestinalis**?","**Průjem, steatorea, malabsorpce**, nadýmání; voda; léčba metronidazol/tinidazol."],
["Jak se giardióza diagnostikuje?","**Antigen nebo PCR** ve stolici, mikroskopie cyst."]
]);
L(217,"V17 Toxoplasma, Cryptosporidium, Babesia",[
["Jak se přenáší **toxoplazmóza**?","**Kočičí trus (oocysty), nedovařené maso (cysty)**, transplacentárně."],
["Proč je toxoplazmóza nebezpečná v těhotenství?","Primoinfekce → **vrozená toxoplazmóza** (chorioretinitida, hydrocefalus, kalcifikace)."],
["Jak se projeví toxoplazmóza u AIDS?","**Mozkové abscesy** (prstenčitě sytící se léze); léčba pyrimethamin + sulfadiazin."],
["Co způsobuje **Cryptosporidium**?","Vodnatý průjem – u imunosuprimovaných chronický; odolné vůči chloru."]
]);
L(218,"V18 Améby",[
["Co způsobuje **Entamoeba histolytica**?","**Amébová dyzenterie** (krvavý průjem, lahvicovité vředy) a **jaterní absces**; léčba metronidazol + luminální amébicid."],
["Co způsobují volně žijící améby?","**Naegleria fowleri** – primární amébová meningoencefalitida (koupání, nos); **Acanthamoeba** – keratitida (kontaktní čočky), encefalitida."]
]);
L(219,"V19 Původci malárie",[
["Kteří původci způsobují malárii?","**P. falciparum (nejnebezpečnější), P. vivax, P. ovale (hypnozoity – relapsy), P. malariae, P. knowlesi**."],
["Jak se malárie přenáší a projevuje?","**Komár Anopheles**; horečky, zimnice, anémie, splenomegalie; tropika – mozková malárie, renální selhání."],
["Jak se malárie diagnostikuje?","**Tlustá kapka a krevní nátěr**, rychlé antigenní testy – při horečce po návratu z tropů **vždy**."],
["Jak se léčí malárie z P. vivax a ovale?","Léčba krevní fáze + **primachin/tafenochin** proti hypnozoitům (vyloučit deficit G6PD)."]
]);
L(220,"V20 Trypanosomy a leishmanie",[
["Co způsobuje **Trypanosoma brucei**?","**Africká spavá nemoc** (moucha tse-tse) – horečka, lymfadenopatie, encefalitida."],
["Co způsobuje **T. cruzi**?","**Chagasova nemoc** (ploštice) – kardiomyopatie, megaezofagus, megakolon."],
["Co způsobují **leishmanie**?","**Kožní** (vřed) a **viscerální leishmanióza (kala-azar)** – horečka, hepatosplenomegalie, pancytopenie; přenos flebotomy."]
]);
L(221,"V21 Motolice",[
["Které motolice jsou klinicky významné?","**Fasciola hepatica** (játra – řeřicha), **Schistosoma** (krevní – měchýř, střevo, játra), **Clonorchis/Opisthorchis** (žlučovody – cholangiokarcinom)."],
["Co způsobuje **Schistosoma haematobium**?","**Hematurie, fibróza měchýře, spinocelulární karcinom** měchýře."],
["Čím se léčí motoliční infekce?","**Praziquantel** (Fasciola triklabendazol)."]
]);
L(222,"V22 Tasemnice",[
["Co je **cysticerkóza**?","Larvy **Taenia solium** (vajíčka z člověka) v tkáních – **neurocysticerkóza (epilepsie)**."],
["Co je **echinokokóza**?","Larvy tasemnice psí – **cysty v játrech a plicích**; riziko anafylaxe při ruptuře; alveolární echinokok (liška) – infiltrativní."],
["Jak se nakazíme tasemnicí dospělou (T. saginata, T. solium)?","Pozření **nedovařeného masa** s larvami (hovězí, vepřové)."],
["Čím se léčí tasemnice?","**Praziquantel, albendazol**; cysty i chirurgicky."]
]);
L(223,"V23 Hlístice",[
["Co způsobuje **roup (Enterobius)**?","**Perianální svědění** u dětí; diagnostika **lepicí páskou**; léčba albendazol/mebendazol celé rodiny."],
["Co způsobuje **Ascaris**?","Škrkavka – migrace plícemi (**Löfflerův syndrom**, eozinofilie), střevní obstrukce."],
["Co je **trichinelóza**?","Larvy ve **svalech** po nedovařeném mase (divočák) – myalgie, otok víček, eozinofilie, ↑ CK."],
["Co je **toxokaróza**?","Larvy psí/kočičí škrkavky – **viscerální a oční larva migrans**, eozinofilie."],
["Co je **Strongyloides**?","Autoinfekce, **hyperinfekční syndrom při kortikoidech**; léčba ivermektin."]
]);
L(224,"V24 Parazitičtí členovci",[
["Co způsobuje **svrab (Sarcoptes scabiei)**?","Svědění (hlavně v noci), **chodbičky** mezi prsty, zápěstí, genitál; léčba **permethrin**, ivermektin, celá rodina."],
["Jaké nemoci přenášejí **klíšťata**?","**Lymeská borelióza, klíšťová encefalitida**, anaplazmóza, tularémie."],
["Co způsobují **vši**?","Pedikulóza (hlava, šat, ohanbí); šatní veš přenáší **skvrnitý tyfus**."]
]);
L(225,"V25 Houby – morfologie a dělení",[
["Jak se dělí **mikromycety**?","**Kvasinky** (jednobuněčné, pučení – Candida, Cryptococcus), **vláknité** (hyfy – Aspergillus, dermatofyty), **dimorfní** (kvasinka v těle, vlákno v prostředí)."],
["Čím se stěna hub liší od bakteriální?","**Chitin, β-glukany, mannany**; membrána s **ergosterolem** (cíl antimykotik)."],
["Jak se mykózy diagnostikují?","**Mikroskopie (KOH), kultivace (Sabouraud), antigeny (galaktomannan, β-D-glukan, kryptokokový Ag)**, PCR, histologie."]
]);
L(226,"V26 Dermatofyty",[
["Které rody dermatofytů znáš?","**Trichophyton, Microsporum, Epidermophyton** – keratinofilní, kůže, vlasy, nehty."],
["Jaké jsou klinické formy?","**Tinea pedis, corporis, capitis, cruris, unguium (onychomykóza)**."],
["Jak se dermatofytózy léčí?","Lokálně azoly, terbinafin; **systémově terbinafin** (nehty, vlasy), itrakonazol."]
]);
L(227,"V27 Candida",[
["Jaké infekce Candida způsobuje?","**Slizniční (soor, vulvovaginitida, ezofagitida), kožní (intertrigo), invazivní (kandidémie, endoftalmitida)**."],
["Kdo je ohrožen invazivní kandidózou?","**JIP, CŽK, ATB, parenterální výživa, neutropenie, operace břicha**."],
["Jak se léčí kandidémie?","**Echinokandin**, odstranění katétru, oční vyšetření; **C. auris** – multirezistentní, nozokomiální šíření."],
["Které kandidy jsou rezistentní na flukonazol?","**C. krusei** (přirozeně), **C. glabrata** (často), **C. auris**."]
]);
L(228,"V28 Cryptococcus a jiné kvasinky",[
["Co způsobuje **Cryptococcus neoformans**?","**Meningoencefalitida u AIDS** (CD4 < 100), plicní infekce; ptačí trus."],
["Jak se kryptokokóza diagnostikuje?","**Kryptokokový antigen** v séru a likvoru, **tuš (pouzdro)**, kultivace."],
["Jak se léčí kryptokoková meningitida?","**Liposomální amfotericin B + flucytosin**, pak flukonazol; terapeutické punkce při ↑ tlaku."],
["Co způsobuje **Malassezia**?","**Pityriasis versicolor**, seboroická dermatitida."]
]);
L(229,"V29 Aspergillus a vláknité houby",[
["Jaké formy aspergilózy znáš?","**ABPA** (alergická), **aspergilom** (v kaverně), **chronická plicní**, **invazivní** (neutropenie)."],
["Jak se diagnostikuje invazivní aspergilóza?","**CT (halo), galaktomannan** v séru a BAL, kultivace, PCR."],
["Čím se invazivní aspergilóza léčí?","**Vorikonazol nebo isavukonazol**; liposomální amfotericin B."],
["Co jsou **mukormycety**?","Rhizopus, Mucor – **diabetická ketoacidóza, neutropenie**, rinocerebrální nekróza; léčba **amfotericin B + chirurgie** (vorikonazol nepůsobí)."]
]);
L(230,"V30 Pneumocystis a dimorfní houby",[
["Co je **Pneumocystis jirovecii**?","Houba (nekultivovatelná) – **pneumonie u imunosuprimovaných** (HIV CD4 < 200, kortikoidy, transplantace)."],
["Jak se PCP diagnostikuje a léčí?","**PCR/IF z BAL**, β-D-glukan; léčba **kotrimoxazol** ± kortikoidy; profylaxe kotrimoxazol."],
["Které jsou dimorfní houby?","**Histoplasma, Blastomyces, Coccidioides, Paracoccidioides, Talaromyces, Sporothrix** – endemické mykózy (Amerika, Asie)."]
]);
})();
