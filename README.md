# BIOPUNK — Oltre la membrana

Action roguelike originale per Android, versione 0.2.1. 
Dungeon procedurale, DNA, mutazioni, combattimento in tempo reale, progressione persistente e boss.

## Build su Termux

Stessa toolchain del progetto FLUX: Android SDK 35, Gradle 8.9, Android Gradle Plugin 8.7.3, OpenJDK 17/21 e aapt2 nativo Termux.

```bash
cd ~/storage/downloads
git clone https://github.com/frank01100110/Biopunk.git
cd Biopunk
bash build-termux.sh
```

L'APK viene esportato in Download come **BIOPUNK-0.2.1-debug.apk**.
Se la cartella Download non è accessibile, esegui prima `termux-setup-storage` e concedi l'accesso.

Per aggiornare il progetto:

```bash
cd ~/storage/downloads/Biopunk
git pull --ff-only
bash build-termux.sh
```

La build è debug e usa la chiave debug standard di Gradle; conserva questa chiave per installare gli aggiornamenti sopra l'app precedente.
L'app include il motore Canvas/JavaScript all'interno di una WebView Android isolata, senza permesso Internet. Il codice di gioco è in `app/src/main/assets/index.html`.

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

L'APK esportato viene verificato confrontando il contenuto di `assets/index.html` con il sorgente. Per ricompilare da zero usa `bash build-termux.sh --fresh`. La WebView usa un URL versionato e disattiva la cache HTTP senza cancellare i progressi.
