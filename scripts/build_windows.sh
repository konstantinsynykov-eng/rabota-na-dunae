#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"
STAGE="/tmp/rabota-na-dunae-win-stage"
PORTABLE_DIR="$STAGE/Rabota-na-Dunae-Portable"
ELECTRON_VER="${ELECTRON_VER:-v33.3.1}"
ELECTRON_ZIP="/tmp/electron-win-cache/electron-${ELECTRON_VER}-win32-x64.zip"

mkdir -p "$DIST"
rm -rf "$STAGE"
mkdir -p "$PORTABLE_DIR"

if [[ ! -s "$ELECTRON_ZIP" ]]; then
  mkdir -p /tmp/electron-win-cache
  curl -fL --retry 3 -o "$ELECTRON_ZIP" "https://github.com/electron/electron/releases/download/${ELECTRON_VER}/electron-${ELECTRON_VER}-win32-x64.zip"
fi

echo "[1/4] Unpacking Electron ${ELECTRON_VER} win32-x64 runtime..."
unzip -q "$ELECTRON_ZIP" -d "$PORTABLE_DIR"
mv "$PORTABLE_DIR/electron.exe" "$PORTABLE_DIR/RabotaNaDunae.exe"
rm -f "$PORTABLE_DIR/resources/default_app.asar"
if [[ -d "/tmp/pe-patch/node_modules/resedit" ]]; then
  node "$ROOT/scripts/patch_exe.mjs" "$PORTABLE_DIR/RabotaNaDunae.exe" "$ROOT/app/assets/icon.ico"
fi

echo "[2/4] Embedding application resources, 16 official PDFs, and Danube landscapes..."
APP_DEST="$PORTABLE_DIR/resources/app"
mkdir -p "$APP_DEST"
cp "$ROOT/package.json" "$ROOT/README.md" "$APP_DEST/"
cp -r "$ROOT/electron" "$ROOT/app" "$APP_DEST/"

# Portable mode flag + user folders
cat > "$PORTABLE_DIR/portable.flag" <<EOF
Rabota na Dunae Portable Mode Enabled
EOF

mkdir -p "$PORTABLE_DIR/photos/danube" "$PORTABLE_DIR/user-data/my-docs"
cat > "$PORTABLE_DIR/photos/danube/КАК_ДОБАВИТЬ_ФОТО.txt" <<EOF
Скопируйте в эту папку (photos/danube) любые ваши фотографии Дуная (.jpg, .png, .webp).
При открытии программы «Работа на Дунае» все снимки из этой папки автоматически появятся в галерее и на главной панораме.
EOF

cp "$ROOT/README.md" "$PORTABLE_DIR/ПРОЧИТАЙТЕ_МЕНЯ.md"

echo "[3/4] Creating Portable Windows ZIP archive..."
PORTABLE_ZIP="$DIST/Rabota-na-Dunae-v1.0.0-Windows-Portable.zip"
rm -f "$PORTABLE_ZIP"
(cd "$STAGE" && zip -r -q -6 "$PORTABLE_ZIP" "Rabota-na-Dunae-Portable")

echo "[4/4] Compiling NSIS Russian Windows Setup Installer (.exe)..."
SETUP_EXE="$DIST/Rabota-na-Dunae-Setup-v1.0.0.exe"
rm -f "$SETUP_EXE"
makensis \
  -DOUT_EXE="$SETUP_EXE" \
  -DICON_PATH="$ROOT/app/assets/icon.ico" \
  -DPAYLOAD_DIR="$PORTABLE_DIR" \
  "$ROOT/installer/setup.nsi"

echo "Packaging clean Source archive..."
SRC_ZIP="$DIST/Rabota-na-Dunae-v1.0.0-Source.zip"
rm -f "$SRC_ZIP"
python3 - <<PY
import os, zipfile
root = "$ROOT"
out_zip = "$SRC_ZIP"
prefix = "Rabota-na-Dunae-v1.0.0-source"
skip_dirs = {"dist", "node_modules", ".git"}
count = 0
with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
    for r, dirs, files in os.walk(root):
        dirs[:] = [d for d in sorted(dirs) if d not in skip_dirs]
        rel_r = os.path.relpath(r, root).replace("\\\\", "/")
        if rel_r == ".":
            rel_r = ""
        for fn in sorted(files):
            rel_f = f"{rel_r}/{fn}".lstrip("/")
            zf.write(os.path.join(r, fn), f"{prefix}/{rel_f}")
            count += 1
print(f"Packaged {count} source files into {out_zip}")
PY

ls -lh "$PORTABLE_ZIP" "$SETUP_EXE" "$SRC_ZIP"
sha256sum "$PORTABLE_ZIP" "$SETUP_EXE" "$SRC_ZIP"
