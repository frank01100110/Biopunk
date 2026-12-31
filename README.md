# BIOPUNK — Oltre la membrana

Action roguelike originale per Android, versione 0.1.0. 
Dungeon procedurale, DNA, mutazioni, combattimento in tempo reale, progressione persistente e boss.

## Build su Termux

Stessa toolchain del progetto FLUX: Android SDK 35, Gradle 8.9, Android Gradle Plugin 8.7.3, OpenJDK 17/21 e aapt2 nativo Termux.

```bash
cd ~/storage/downloads
git clone https://github.com/frank01100110/Biopunk.git
cd Biopunk
bash build-termux.sh
```

L'APK viene esportato in Download come **BIOPUNK-0.1.0-debug.apk**.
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
