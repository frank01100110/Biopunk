#!/usr/bin/env bash
# Compatible convenience entry point. The real build uses the same Gradle
# Wrapper and :app:exportDebugApk task as Dungeon CI.
set -euo pipefail
cd "$(dirname "$0")"
out="${APK_EXPORT_DIR:-$HOME/storage/downloads}"
[[ -d "$out" ]] || { echo "Download non disponibile: $out" >&2; exit 1; }
args=(--daemon --build-cache "-PapkExportDir=$out")
tasks=(:app:exportDebugApk)
if [[ "${1:-}" == "--fresh" ]]; then
    args=(--daemon --no-build-cache --rerun-tasks "-PapkExportDir=$out")
    tasks=(:app:clean :app:exportDebugApk)
fi
if [[ -n "${PREFIX:-}" && -x "$PREFIX/bin/aapt2" ]]; then
    args+=("-Pandroid.aapt2FromMavenOverride=$PREFIX/bin/aapt2")
fi
bash ./gradlew "${args[@]}" "${tasks[@]}"
