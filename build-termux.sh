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
out="${APK_EXPORT_DIR:-$HOME/storage/downloads}"
if [[ ! -d "$out" ]]; then out="$PWD/dist"; mkdir -p "$out"; fi
args=(--daemon --build-cache "-PapkExportDir=$out")
if [[ -n "${PREFIX:-}" && -x "$PREFIX/bin/aapt2" ]]; then
  args+=("-Pandroid.aapt2FromMavenOverride=$PREFIX/bin/aapt2")
fi
"$GRADLE" "${args[@]}" :app:exportDebugApk
echo "APK esportato in: $out"
