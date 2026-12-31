#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

# Same Gradle/SDK toolchain as FLUX; reuse the installed SDK and cached Gradle.
if [[ -z "${ANDROID_HOME:-}" || ! -f "$ANDROID_HOME/platforms/android-35/android.jar" ]]; then
  for sdk in "${ANDROID_SDK_ROOT:-}" "$HOME/android-sdk" "$HOME/Android/Sdk" "${PREFIX:-/usr}/opt/android-sdk" "$HOME/android-sdk-linux"; do
    if [[ -n "$sdk" && -f "$sdk/platforms/android-35/android.jar" ]]; then
      ANDROID_HOME="$sdk"; break
    fi
  done
fi
: "${ANDROID_HOME:=${ANDROID_SDK_ROOT:-$HOME/android-sdk}}"
export ANDROID_HOME
if [[ ! -f "$ANDROID_HOME/platforms/android-35/android.jar" ]]; then
  echo "Android SDK 35 non trovato in $ANDROID_HOME. Imposta ANDROID_HOME al percorso che utilizzi per FLUX."
  exit 1
fi
command -v java >/dev/null || { echo "Installa OpenJDK 17 o 21."; exit 1; }
if [[ -n "${PREFIX:-}" && "$PREFIX" == *com.termux* && ! -x "$PREFIX/bin/aapt2" ]]; then
  pkg install -y aapt2
fi
GRADLE_VERSION=8.9
CACHE="${GRADLE_USER_HOME:-$HOME/.gradle}"
GRADLE_DIR="$CACHE/biopunk-distributions/gradle-$GRADLE_VERSION"
GRADLE="$GRADLE_DIR/bin/gradle"
if command -v gradle >/dev/null && gradle --version | grep -q '^Gradle 8\.9$'; then
  GRADLE="$(command -v gradle)"
elif [[ -x "$CACHE/flux-distributions/gradle-$GRADLE_VERSION/bin/gradle" ]]; then
  GRADLE="$CACHE/flux-distributions/gradle-$GRADLE_VERSION/bin/gradle"
elif [[ ! -x "$GRADLE" ]]; then
  command -v curl >/dev/null && command -v unzip >/dev/null || { echo "Servono curl e unzip."; exit 1; }
  dest="$(dirname "$GRADLE_DIR")"; mkdir -p "$dest"
  tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
  url="https://services.gradle.org/distributions/gradle-$GRADLE_VERSION-bin.zip"
  curl -fL --retry 2 -o "$tmp/gradle.zip" "$url"
  curl -fL --retry 2 -o "$tmp/sha256" "$url.sha256"
  expected="$(tr -d '[:space:]' < "$tmp/sha256")"
  printf '%s  %s\n' "$expected" "$tmp/gradle.zip" | sha256sum -c -
  unzip -q "$tmp/gradle.zip" -d "$dest"
fi
# Build first, then export the actual APK explicitly. A successful Gradle
# task alone is not evidence that the file exists in Download.
out="${APK_EXPORT_DIR:-$HOME/storage/downloads}"
if [[ ! -d "$out" ]]; then
  echo "Cartella di destinazione non accessibile: $out" >&2
  echo "Esegui termux-setup-storage e riprova, oppure imposta APK_EXPORT_DIR." >&2
  exit 1
fi
out="$(cd -- "$out" && pwd -P)"
version="$(sed -nE "s/^[[:space:]]*versionName[[:space:]]+['\"]([^'\"]+)['\"].*/\1/p" app/build.gradle | head -n 1)"
if [[ -z "$version" ]]; then
  echo "Impossibile leggere versionName da app/build.gradle." >&2; exit 1
fi
asset="app/src/main/assets/index.html"
if ! grep -Fq "Roguelike action · v$version" "$asset"; then
  echo "ERRORE: versione della sorgente HTML diversa da Gradle ($version)." >&2; exit 1
fi
command -v unzip >/dev/null || { echo "Installa unzip: pkg install unzip"; exit 1; }
args=(--daemon --build-cache)
tasks=(:app:assembleDebug)
if [[ "${1:-}" == "--fresh" ]]; then
  args=(--daemon --no-build-cache --rerun-tasks)
  tasks=(:app:clean :app:assembleDebug)
fi
if [[ -n "${PREFIX:-}" && -x "$PREFIX/bin/aapt2" ]]; then
  args+=("-Pandroid.aapt2FromMavenOverride=$PREFIX/bin/aapt2")
fi
printf '\nCompilazione BIOPUNK %s · commit %s\n' "$version" "$(git rev-parse --short HEAD 2>/dev/null || echo locale)"
"$GRADLE" "${args[@]}" "${tasks[@]}"
apk_dir="app/build/outputs/apk/debug"
shopt -s nullglob
apks=("$apk_dir"/*.apk)
if [[ "${#apks[@]}" -ne 1 || ! -s "${apks[0]:-}" ]]; then
  echo "ERRORE: atteso un solo APK debug non vuoto in $apk_dir." >&2
  ls -la "$apk_dir" >&2 || true
  exit 1
fi
source_apk="${apks[0]}"
# Verify the actual packaged game, not just the APK filename or file length.
if ! unzip -p "$source_apk" assets/index.html | cmp -s -- "$asset" -; then
  echo "ERRORE: l’APK contiene una versione del gioco diversa dalla sorgente. Riprova con --fresh." >&2; exit 1
fi
dest="$out/BIOPUNK-$version-debug.apk"
cp -f -- "$source_apk" "$dest"
if [[ ! -s "$dest" ]] || ! cmp -s -- "$source_apk" "$dest"; then
  echo "ERRORE: esportazione APK non riuscita: $dest" >&2; exit 1
fi
printf '\nAPK %s COMPILATO, COPIATO E VERIFICATO (gioco incluso):\n' "$version"
ls -lh -- "$dest"
printf '\nPercorso: %s\n' "$dest"
