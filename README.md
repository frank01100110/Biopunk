# BIOPUNK — Oltre la membrana

Action roguelike originale per Android, versione 0.7.0. 
Dungeon procedurale, DNA, mutazioni, combattimento in tempo reale, progressione persistente e boss.

## Build locale (Termux)

Stesso percorso usato da Dungeon CI: repository nella HOME di Termux, checkout di origin/main, Gradle Wrapper 8.9, Android SDK 35 e aapt2 nativo Termux. L'APK va in Download.

Prima volta:

```bash
git clone https://github.com/frank01100110/Biopunk.git "$HOME/biopunk-build"
```

Per compilare ogni versione:

```bash
cd "$HOME/biopunk-build" &&
git fetch origin &&
git switch --detach origin/main &&
bash ./gradlew --daemon --build-cache -Pandroid.aapt2FromMavenOverride="$PREFIX/bin/aapt2" -PapkExportDir="$HOME/storage/downloads" :app:exportDebugApk
```

Output: **BIOPUNK-0.7.0-debug.apk** direttamente in Download.
Il task verifica il contenuto dell'APK e la copia. Firma debug standard, package invariato.

## Test del motore

```bash
node tests/game-smoke.js
```
Il test usa DOM/Canvas simulati e non sostituisce un test su un dispositivo Android reale.

## Novità 0.2.0 — Laboratorio genetico

- Editor iniziale con 8 punti DNA, 3 morfologie corporee, 6 pigmentazioni e 8 categorie di organi.
- Seleziona un organo e aggiungilo/rimuovilo; tocca l'anteprima o usa le frecce per ruotarlo. Simmetria e dimensione sono estetiche, le quantità e la forma influenzano le statistiche.
- Le 13 mutazioni durante la run modificano visibilmente l'anatomia e hanno un'anteprima nella schermata di scelta.
- 5 simbiosi anatomiche: combinazioni di mutazioni generano organi speciali e bonus aggiuntivi.
- Archivio locale delle ultime 24 creature evolute (anche sconfitte o ritirate); riutilizza il genoma iniziale, senza ereditare i potenziamenti della run.
- Varianti anatomiche di nemici (corazza, velocità e spine), con statistiche differenziate.
- Compatibile con i salvataggi della versione precedente; stesso applicationId e firma debug standard.

I test simulati verificano il budget genetico, le statistiche, 100 genomi casuali, la presenza e la stratificazione di tutte le mutazioni e il riutilizzo dall'archivio.

## Correzione 0.2.1

L'APK esportato viene verificato confrontando il contenuto di `assets/index.html` con il sorgente. Per ricompilare da zero usa `bash ./gradlew --no-build-cache --rerun-tasks -Pandroid.aapt2FromMavenOverride=$PREFIX/bin/aapt2 -PapkExportDir=$HOME/storage/downloads :app:clean :app:exportDebugApk`. La WebView usa un URL versionato e disattiva la cache HTTP senza cancellare i progressi.

## Novità 0.2.3

Zoom della telecamera dal 60% al 250% del valore predefinito: pinch su canvas, pulsanti +/−, rotellina, tasti +/− e 0 per il reset. La preferenza resta salvata tra le run; HUD e minimappa non cambiano dimensione.

## Novità 0.3.0 — Evoluzione adattiva

- 6 forme corporee e 8 locomozioni con anatomia animata e statistiche differenti.
- 16 famiglie di armi biologiche con tre ranghi; fino a quattro famiglie contemporanee. Le armi ravvicinate si attivano automaticamente, quelle a distanza richiedono il comando di fuoco.
- Nuove armi e ranghi cambiano l'aspetto e il combattimento; le modifiche sono visibili nelle anteprime e nell'archivio.
- 6 biomi con palette, nemici, pericoli e mutazioni preferenziali nella stessa mappa procedurale connessa.
- Comandi gestuali predefiniti su touch: trascina nel lato sinistro per muoverti; tieni premuto a destra per sparare con mira automatica. Swipe verso l'alto a destra = scatto (livello 2), doppio tap a destra = impulso (livello 3). L'impulso può assumere effetti delle armi biologiche attive.
- Pizzica con due dita sulla stessa metà dello schermo per zoomare senza interferire con movimento e fuoco simultanei.
- Modalità classica selezionabile dal menu. Progressi precedenti conservati.

Test automatici: 200 mappe, 48 combinazioni corpo/locomozione, 16 famiglie e ranghi, mutazioni, simbiosi, archivio, progressione e gesti simulati. Il comportamento su Android reale va verificato sul dispositivo.

## 0.4.0 — Ecosistemi viventi

- Ogni run riparte da una cellula senza armi: forma iniziale e pigmento sono personalizzabili. Il vecchio archivio resta disponibile, ma non trasferisce organi alla nuova run.
- Nutrienti, prede assorbibili, sei fasi evolutive e scelte di locomozione, morfologia, organi, adattamenti e simbiosi. La capacità di sparare, lo scatto e l'impulso derivano dalla presenza degli organi, non dal solo livello.
- Pulsanti touch predefiniti e modalità gestuale opzionale; compaiono solo i comandi utilizzabili. Zoom conservato.
- Sette biomi in una mappa interconnessa: brodo primordiale, colonia batterica, foresta miceliale, sistema vascolare, necropoli ossea, rete neurale, organismo madre. Membrane poligonali organiche con collisione reale, passaggi curvi, particelle, tessuti specifici, riserve nutritive protette da membrane e piccoli organismi cacciabili da altri predatori.
- Dopo aver liberato una sacca nutritiva, la camera evolutiva permette di riposizionare e ridimensionare gli organi acquisiti (estetica). Le modifiche rimangono nel fenotipo archiviato.

Test automatici DOM/Canvas simulati: 200 mappe, percorribilità dei canali, 7 biomi, progressione di tutte le fasi, gesti, pulsanti, combattimento, nucleo finale, camera evolutiva e archivio. Bilanciamento e rendering/compilazione su Android reale da verificare.

## 0.5.0 — Ecosistema continuo

- Una sola mappa organica continua (4800 × 3400 unità nominali), con sette habitat che sfumano l'uno nell'altro. Le zone sono soltanto campi climatici/ecologici: nessuna stanza da ripulire, nessuna ondata, nessun cancello tra biomi.
- Circa 210 organismi già presenti alla nascita della run. Dodici tipi ispirati a gruppi reali (ameboidi, bacilli, alghe coloniali, ciliati predatori, rotiferi, nematodi, polipi, copepodi, detritivori, parassiti, simbionti e tardigradi) più il boss speculativo.
- Energia metabolica, ricerca del cibo, predazione interspecifica, fuga, territorialità, migrazione, simbiosi, riproduzione, uova e carcasse che si trasformano in nutrienti. Le uccisioni fra NPC non accreditano DNA diretto al giocatore.
- Popolazione persistente con simulazione individuale completa vicino alla camera, aggiornamento a intervalli medi e lunghi altrove; griglia spaziale per ricerca delle risorse e soggetti vicini. Non è una simulazione aggregata statistica: ogni individuo rimane presente.
- Il boss esiste dall'inizio. Nessun ganglio obbligatorio per accedervi. Camere di evoluzione nelle aree nutritive.
- Due organi primordiali aggiuntivi (18 famiglie totali); chele e appendici specializzate richiedono locomozione articolata, gli organi elettrici richiedono la fase pluricellulare avanzata e un organo neurale. Il protagonista ha energia metabolica e rallenta se scende sotto il 15%.
- Modelli biologici stilizzati: dimensioni, tempi di riproduzione, dieta e capacità di combattimento sono adattati al gameplay, non una simulazione scientifica quantitativa.

Test automatici DOM/Canvas: 60 mappe con popolazioni e coordinate valide, transizioni prive di spawn, predazione NPC, riproduzione e uova, simulazione autonoma di 60 secondi, LOD, progressione, boss, archivio, comandi e zoom. Prestazioni reali, resa visiva e compilazione APK da verificare su Android.

## 0.5.1 — Hotfix movimento

Risolta la collisione che poteva impedire qualsiasi movimento dopo una crescita anatomica vicino a un ostacolo. Le collisioni circolari ora considerano il raggio dell'organismo, espellono automaticamente dalle sovrapposizioni e consentono scorrimento tangenziale. Il joystick e la cattura dei puntatori vengono azzerati correttamente dopo una mutazione, pausa o camera evolutiva. Test di regressione per crescita, sovrapposizione, bordo della mappa e ripresa del joystick superati; verifica su Android reale ancora necessaria.

## 0.6.0 — Morfogenesi, Atlante e Sandbox

- Editor drag and drop accessibile dopo ogni mutazione e nelle camere evolutive. Organi appena acquisiti nella riserva; trascinali sulla superficie della creatura, ruotali e ridimensionali con due dita o trascinali fuori per riporli. Simmetria facoltativa, maniglie per lunghezza/larghezza, fino a cinque segmenti dalle fasi pluricellulari; appendici locomotorie articolate posizionabili individualmente. Anche la cellula iniziale può essere deformata.
- Posizione, orientamento, dimensione e distanza degli organi offensivi influenzano le origini dei proiettili, portata e settore di attacco. Armi/abilità nella riserva non utilizzabili. Forma, arti installati, dimensioni e segmenti influenzano mobilità, resistenza, metabolismo e collisioni; i bonus cellulari passivi già acquisiti rimangono. Gli innesti sono vincolati alla superficie del corpo, non è uno sculpting libero.
- Atlante biologico completo consultabile dal menu: 54 voci (18 armi, 13 mutazioni, 6 corpi, 10 locomozioni, 5 simbiosi, 2 abilità), 13 organismi e 7 habitat. Ricerca e anteprime animate, dati e prerequisiti; anteprime degli habitat stilizzate.
- Sandbox separata dai progressi: installa le mutazioni senza requisiti, genera specie, carica biomi, popola/svuota l'habitat, libera nutrienti e ripristina integrità/energia. Nessun DNA permanente o archivio viene accreditato.
- Test con DOM/Canvas simulati: trascinamento dalla riserva, rimozione, maniglie, rotazione e pinch, simmetria, direzione d'attacco, tutti gli elementi dell'atlante, isolamento della sandbox e regressioni del gioco. Compilazione APK, ergonomia touch e rendering su dispositivo reale da verificare.

## 0.7.0 — Selezione naturale e bestiario visivo

- Bestiario a galleria (due colonne su smartphone e quattro su schermi larghi): tutte le 13 forme di vita hanno un ritratto Canvas animato, ricerca anche per nome scientifico e scheda a tutta larghezza. Il modello naturale, l'habitat di riferimento, l'anatomia e la riproduzione sono distinti dalle statistiche di gioco.
- Per ciascuna specie non-boss, anteprima Naturale / Adattata / Estrema con gli stessi organi e parametri usati dal motore. Il pulsante Sandbox genera direttamente la forma selezionata. L'Organismo Madre resta dichiaratamente immaginario.
- Cinque caratteri ereditari con livelli 0–4: protezione, locomozione, apparato alimentare, efficienza, sensori. Le varianti iniziali sono limitate; durante la riproduzione l'algoritmo può mutare casualmente un carattere di un punto (in entrambe le direzioni). Uova e figli conservano il genotipo e il numero di generazione; gli adulti non cambiano genotipo in risposta alle pressioni ambientali.
- I caratteri modificano l'aspetto e le statistiche: corazze più resistenti ma pesanti, propulsione più costosa, maggiore assimilazione del cibo, rilevamento a distanza e metabolismo. La selezione emerge dalla sopravvivenza e dalle nascite, non da un aumento automatico legato al livello del giocatore.
- Luce variabile per fotosintesi, idre ancorate, locomozione a scatti dei copepodi, trasferimento di risorse fra simbionti e altri organismi. Il costo energetico del giocatore cresce anche con il rango degli organi montati.
- Biologia speculativa: i ritratti sono stilizzazioni, non illustrazioni scientifiche; scale, metabolismo, probabilità di mutazione e tempi riproduttivi sono accelerati o adattati per il gameplay. Non viene simulata la genetica molecolare né la speciazione completa.

Riferimenti di progetto: [OpenStax, Adaptive Evolution](https://openstax.org/books/biology-2e/pages/19-3-adaptive-evolution); [PLOS Biology, Paramecium–Chlorella symbiosis](https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.3002563).
