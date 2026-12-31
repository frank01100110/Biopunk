# BIOPUNK — Oltre la membrana

Action roguelike originale per Android, versione 0.2.3. 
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

Output: **BIOPUNK-0.2.3-debug.apk** direttamente in Download.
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
