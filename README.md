# BIOPUNK — Oltre la membrana

Action roguelike originale per Android, versione 1.6.1. 
Ecosistema procedurale continuo, sviluppo anatomico a prerequisiti, combattimento in tempo reale e salvataggi locali.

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

Output: **BIOPUNK-1.6.1-debug.apk** direttamente in Download.
Il task verifica il contenuto dell'APK e la copia. Firma debug standard, package invariato.

## Test del motore

```bash
node tests/game-smoke.js
```
Il test usa DOM/Canvas simulati e non sostituisce un test su un dispositivo Android reale.

## Novità 1.6.1 — Diagramma essenziale

- Rimossi i pulsanti di zoom, panoramica, prossimo passo, obiettivo e i collegamenti testuali. Trascina la mappa, usa due dita per lo zoom e tocca direttamente i nodi.
- Verde con spunta per gli apparati acquisiti (anche se migliorabili), ambra con + per gli sviluppi disponibili, grigio per quelli bloccati. La selezione ha un anello chiaro separato.
- Sono disegnate solo le connessioni pertinenti alla selezione con estremi nella zona visibile, senza linee sotto le icone o i nomi. I prerequisiti alternativi rimangono tratteggiati.
- Scheda compatta con effetto, costo, eventuali requisiti mancanti e pulsante Sviluppa. I vecchi salvataggi rimangono compatibili; gli obiettivi manuali precedenti non condizionano più la guida.

## Novità 1.6.0 — Mappa evolutiva

- Evoluzione apre un unico diagramma. Trascina per esplorare, usa due dita per lo zoom oppure tocca Panoramica e poi una regione.
- Tocca un nodo per vedere nella stessa schermata effetto, costo, requisiti e sviluppi successivi. Le linee tratteggiate indicano prerequisiti alternativi.
- Imposta obiettivo conserva il traguardo nella partita. Prossimo centra la tappa consigliata. Il tempo di maturazione avanza solo in gioco.
- Sviluppa nella camera per innestare l’apparato e tornare alla partita. Indietro chiude la mappa in un passaggio. Dall’Atlante la stessa mappa è consultabile senza spendere risorse.

## Novità 1.5.0 — Guida alla crescita

- Gioca apre la creazione della cellula. Rimossi il negozio e i bonus permanenti per le nuove partite. I salvataggi conservano le statistiche già registrate.
- Raggiungi i punti luminosi. Per la cooperazione cellulare servono 34 biomassa, 10 DNA, 12% di energia e almeno 22 secondi di gioco. Entra nella camera indicata, apri Evoluzione e conferma lo sviluppo.
- Il cibo fornisce biomassa, DNA ed energia. La prima fonte di ogni tipo di flora, uovo o preda nella partita aggiunge 3 DNA. Il costo energetico è arrotondato per eccesso al punto intero mostrato.
- Apri una scheda e imposta un obiettivo per cambiare percorso. Puoi disattivare i suggerimenti da Impostazioni. I menu sospendono la maturazione.
- Gli apparati nuovi si innestano automaticamente alla conferma. La morfogenesi rimane facoltativa per modificare l’anatomia o recuperare parti in riserva.

## Novità 1.4.0 — Editor morfogenetico

- Schermata a tutto schermo, organismo sempre visibile, inventario paginato a tre innesti e due modalità separate (Organi/Corpo). Il corpo si regola con cursori o maniglie.
- Seleziona un organo, tocca Posiziona/Sposta e quindi un punto del corpo; alternativa drag-and-drop o installazione automatica. Controlli contestuali, rotazione/dimensione e sgancio. Le secrezioni hanno un pannello dedicato anziché un menu nativo.
- Posizionamento al rilascio, nessuna mutazione durante il trascinamento, distinzione fra tocco e drag, annullamento dei gesti, zoom dell'anteprima stabile e rendering corretto degli innesti anche nella cellula C1.
- Conservati i salvataggi, costi e meccaniche di innesto. Il layout effettivo richiede verifica sul telefono.

## Novità 1.3.0 — Laboratorio evolutivo

- Interfaccia a tutto schermo con sezioni Sviluppo, Specializzazione (per apparato acquisito) e Morfogenesi (camera e complessità richieste). Categorie biologiche visive, stati espliciti e schede anatomiche.
- Elenco verticale del percorso suggerito per ogni tratto, prerequisiti alternativi, prossimo passo e sviluppi successivi; il grafo originale rimane secondario e il suo selettore è una lista integrata con ricerca.
- Pulsante di acquisizione sempre visibile nel dettaglio; i costi e i requisiti reali rimangono invariati. Eliminata l'ombra sotto l'organismo. Nessun nuovo apparato o modifica ai salvataggi.
- Le specializzazioni sono quelle già implementate (forza, portata, rapidità, ranghi e mutazioni pertinenti); il sistema di riproduzione non è stato ampliato in questa versione.

## Novità 1.2.0 — Selettore evolutivo

- Galleria anatomica a due colonne, con anteprime isolate, filtri disponibili, in sviluppo, acquisiti e tutti, categorie e ricerca. Gli sviluppi acquisiti restano consultabili anche se potenziabili.
- Dettaglio individuale con costi effettivi, maturazione, prerequisiti navigabili, differenze statistiche e anteprima indicativa prima/dopo su una copia dell'organismo.
- Obiettivo evolutivo facoltativo conservato nei salvataggi: percorso suggerito e prossimo passo disponibile; nessuna acquisizione automatica.
- Il grafo completo è separato e navigabile; Indietro risale la cronologia delle schermate. I requisiti e le camere di morfogenesi restano obbligatori nella run normale.

## Correzione 1.1.3 — Fluidità

- Percezione parziale: un unico canvas riutilizzabile a risoluzione ridotta, composizione bilineare e transizione graduale verso il disegno completo; nessun filtro di sfocatura per singola entità.
- Fondale statico e griglia della minimappa precalcolati per ogni mondo, con cache non serializzate; disegno limitato agli elementi nel rettangolo della telecamera.
- Aggiornamenti HUD a 10 Hz; elaborazione ecologica degli organismi lontani distribuita per individuo, con tempo accumulato conservato e recupero graduale quando entrano nel livello di simulazione vicino.
- Nessun cambiamento ai salvataggi, al sistema evolutivo o al numero delle specie. Da verificare la fluidità effettiva sul dispositivo.

## Correzione 1.1.2 — Percezione e orientamento evolutivo

- Le entità percepite usano sempre la propria forma animata, con opacità e sfocatura progressive; eliminate le sagome circolari di segnalazione generica.
- L’Archivio genetico non è più presente nell’interfaccia e non riceve nuove registrazioni. I dati precedenti rimangono inerti nel profilo e i salvataggi restano compatibili.
- Evoluzione sempre visibile durante la run, con contatore degli sviluppi disponibili, filtro dedicato, stato dei prerequisiti e notifiche non ripetitive.
- La consultazione è possibile ovunque; l'acquisizione rimane riservata alle camere, indicate da un rombo nella minimappa e una freccia con distanza (unità di gioco).

## Correzione 1.1.1 — Navigazione Android

- Tasto/gesto Indietro Android nativo e Escape collegati al navigatore unico: grafo, Atlante (dettaglio → griglia), editor, archivio, impostazioni, salvataggi, sandbox e pausa. Uscita dall’app soltanto dal menu principale.
- Il canvas del grafo rimane nel proprio pannello; intestazione Indietro fissa durante lo scorrimento. Salvataggi 1.1.0 compatibili.

## Novità 1.1.0 — Morfogenesi
- Atlante a sei sezioni: Anatomia, Fisiologia, Genetica, Tassonomia, Ecologia, Etologia; schede uniche con griglia e sottocategorie.
- Il menu separa Gioca, Carica, Atlante e Impostazioni. Sandbox nell’Atlante; archivio genetico nei salvataggi.
- Tre slot manuali e uno automatico (ogni 30 secondi e al passaggio in pausa/background). Salvataggio locale dell’intero ecosistema, incluse relazioni fra organismi, uova, risorse, regioni, anatomia e stato della run. La sandbox non sovrascrive i salvataggi.
- Niente XP e selezione casuale di tre bonus: biomassa, DNA, energia, tempi di maturazione e prerequisiti anatomici. Sviluppo soltanto nelle camere di morfogenesi, con una camera iniziale. Il grafo navigabile per ciascun tratto è consultabile anche dall’Atlante.
- Percorsi alternativi di sostegno: cuticola rigida o mineralizzazione. Mandibole richiedono apparato orale, tessuti contrattili e sostegno. Le specializzazioni di forza, portata e rapidità hanno costi e conseguenze anatomiche.
- Innesti modulari sugli apparati esistenti: trascina alla punta o usa la selezione del genitore. Protezione da cicli, posizione condivisa fra rendering e combattimento, costi di leva, massa ed energia. Sgancia per ritornare alla membrana.
- Rimangono le 40 specie reali, i sette habitat, la simulazione delle popolazioni e i comandi opzionali gestuali. La progressione accelerata del giocatore è una finzione ludica ispirata alla biologia, non una simulazione filogenetica; la discendenza resta simulata negli NPC.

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

## 0.8.0 — Apparati anatomici e rete alimentare

- Rimossi il proiettile generico, l'impulso offensivo generico e gli attacchi corpo a corpo automatici. I 18 apparati offensivi sono attivabili individualmente e solo quando effettivamente montati. Le famiglie con più appendici utilizzano i rispettivi punti di attacco anatomici, direzioni, portata, consumo di energia e ricarica indipendente.
- Interfaccia organica a membrane colorate, icone disegnate su Canvas, riempimento durante la ricarica, selezione, riordino per famiglia e schede passive per le mutazioni. Compatibile con joystick, comandi gestuali e tastiera: numeri 1–9 attivano l'apparato corrispondente; movimento e orientamento restano invariati. In modalità gestuale, il tocco prolungato e il doppio tocco attivano l'apparato selezionato, lo swipe in alto la propulsione se installata. L'organo neurale rivela organismi e risorse senza ferirli. Fagocitosi per contatto dei piccoli organismi conserva il ruolo alimentare della cellula.
- Sette sostanze biologiche combinabili con gli apparati compatibili nell'editor: neurotossica, citotossica, corrosiva, adesiva, irritante, digestiva, repellente. Le sostanze native degli apparati acquisiti diventano disponibili per altri apparati compatibili; ulteriori secrezioni sono ottenibili con mutazioni o nella Sandbox.
- Sei fonti alimentari persistenti con biomassa consumabile e ricrescita: filamenti algali, diatomee, cianobatteri, colonie fotosintetiche, biofilm e micelio. Dieta legata ad anatomia e locomozione; simbiosi fotosintetica acquisibile per ricavare energia dalla luce. Gli NPC sfruttano le risorse secondo il loro ruolo trofico.
- Covate effettivamente prodotte dagli adulti durante la simulazione, con portatore o nido fisso secondo la specie. Copepodi trasportano le uova; detritivori possono difendere depositi fissi (adattamento creativo ispirato alla custodia della prole negli artropodi). Altre specie depositano uova non sorvegliate. Le uova sono consumabili dal giocatore e da alcuni NPC; il numero di nati diminuisce se la covata viene predatta. I giovani hanno il genotipo ereditario e possono essere assimilati quando sufficientemente piccoli.
- Nuova galleria Nutrimento nell'Atlante, 62 voci nel catalogo mutazioni/apparati/secrezioni, prove Sandbox per alimenti, covate e sostanze. La simulazione mantiene limiti di popolazione per le prestazioni su mobile; tempi e scale restano intenzionalmente stilizzati, non un modello biologico quantitativo.

Riferimenti di progetto: [EPA, phytoplankton](https://www.epa.gov/national-aquatic-resource-surveys/indicators-phytoplankton), [Indiana University, periphyton](https://clp.indiana.edu/lake-insights/periphyton.html), [University of Minnesota, cura della prole nei belostomatidi](https://entomology.umn.edu/giant-water-bug), [Natural History Museum, secrezioni e veleni](https://www.nhm.ac.uk/discover/bite-or-be-bitten.html).

## 0.9.0 — Percezione biologica e atlante documentario
- Sei famiglie sensoriali con tre ranghi: fotorecezione, chemorecezione, tatto, meccanorecezione, visione ed elettrorecezione. Posizione, rotazione, scala e rimozione dall’editor influenzano la portata e il campo percettivo.
- Le forme vive non sono automaticamente visibili; segnali chimici diffusi, vibrazioni e campi elettrici non equivalgono a identificazione visiva. Neurale amplifica i sensi montati, non crea un attacco. Elettrolocalizzazione attiva ha consumo e cooldown indipendenti.
- Minimappa esplorabile, oscuramento periferico, limiti sensoriali per gli organismi non giocanti. In sandbox è possibile alternare percezione biologica e vista libera.
- Atlante: gallerie Apparati e Sensi, foto documentarie offline da Wikimedia Commons (autore, licenza, fonte e indicazione del ridimensionamento). Le foto rappresentano organismi reali, non necessariamente dettagli anatomici; le schede senza fotografia sono indicate. Le meccaniche sono astrazioni ludiche, non una simulazione biologica quantitativa.

## 1.0.0 — Atlante universale, anatomia speculare e biodiversità
- Tutte e sei le sezioni dell’Atlante usano gallerie a due colonne con anteprima vettoriale dedicata; la scheda dettaglio è a larghezza intera. Le foto e le illustrazioni scientifiche sono separate dalla grafica di gioco.
- Apparati isolati o installati su una membrana neutra; secrezioni animate, anteprime di arti, forme corporee, risorse e habitat. Anche le forme iniziali, il vassoio anatomico e il catalogo sandbox usano schede visive.
- Vera riflessione geometrica delle appendici bilaterali; posizione, orientamento, scala e animazioni coerenti. La simmetria dell’editor è disattivabile e non duplica organi singoli.
- 40 specie reali nel bestiario, con nomenclatura binomiale, forme procedurali dedicate e ruoli trofici. Il boss resta un parossismo fantascientifico ispirato all’idra, non una specie reale catalogata.
- Nuovi organismi distribuiti nella popolazione iniziale senza aumentare massicciamente il numero di agenti. Fototassi, filtrazione, forme sessili, nuoto a scatti, predazione di batteri e ciliati e riproduzione ereditabile. Dimensioni, tempi, biomi e interazioni sono compressi/astratti per il gioco, non una simulazione biologica quantitativa.
- Fotorecezione: la fotografia microscopica di Euglena gracilis e lo schema anatomico sono mostrati separatamente, con attribuzioni distinte.
