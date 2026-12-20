#!/bin/sh
# Ọpọlọ Méjì installer for macOS and Linux.
#
#   curl -fsSL https://opolomeji.github.io/install.sh | sh
#
# Downloads the release archive for this machine from
# https://github.com/opolomeji/opolomeji/releases and installs it.
#
# Release archives must be named opolomeji-<os>-<arch>.tar.gz, where <os> is
# macos or linux and <arch> is x64 or arm64. Each archive holds, at its top
# level, the app's executables or, on macOS, a .app bundle. For each .app,
# a command that opens it is put in the bin directory. If a
# file named <archive>.sha256 is attached to the release, it is checked.
#
# Settings (environment variables):
#   OPOLOMEJI_VERSION      release tag to install, e.g. v1.0.0 (default: latest)
#   OPOLOMEJI_BIN_DIR      where executables go (default: ~/.local/bin)
#   OPOLOMEJI_APP_DIR      macOS only: where a .app goes (default: /Applications
#                          if writable, else ~/Applications)
#   OPOLOMEJI_BASE_URL     download from this URL instead of GitHub releases
#
# If the repository is private, the public download fails; the script then
# uses the GitHub CLI (gh) if it is installed and signed in with access.

set -eu

REPO="opolomeji/opolomeji"
APP_NAME="Ọpọlọ Méjì"

say() { printf '%s\n' "$*"; }
err() { printf 'install.sh: %s\n' "$*" >&2; exit 1; }
has() { command -v "$1" >/dev/null 2>&1; }

# ---- platform -------------------------------------------------------------

case "$(uname -s)" in
  Darwin) os=macos ;;
  Linux)  os=linux ;;
  MINGW*|MSYS*|CYGWIN*)
    err "on Windows, download the installer from https://opolomeji.github.io/#download" ;;
  *) err "unsupported operating system: $(uname -s)" ;;
esac

case "$(uname -m)" in
  x86_64|amd64)  arch=x64 ;;
  arm64|aarch64) arch=arm64 ;;
  *) err "unsupported CPU architecture: $(uname -m)" ;;
esac

# An x64 shell running under Rosetta on Apple silicon: prefer the native build.
if [ "$os" = macos ] && [ "$arch" = x64 ] \
   && [ "$(sysctl -n sysctl.proc_translated 2>/dev/null || echo 0)" = 1 ]; then
  arch=arm64
fi

asset="opolomeji-${os}-${arch}.tar.gz"
version="${OPOLOMEJI_VERSION:-latest}"

if [ -n "${OPOLOMEJI_BASE_URL:-}" ]; then
  base="${OPOLOMEJI_BASE_URL%/}"
elif [ "$version" = latest ]; then
  base="https://github.com/${REPO}/releases/latest/download"
else
  base="https://github.com/${REPO}/releases/download/${version}"
fi

# ---- download -------------------------------------------------------------

has tar || err "tar is required"
if has curl; then
  fetch() { curl -fsSL --retry 3 -o "$2" "$1"; }
elif has wget; then
  fetch() { wget -q -O "$2" "$1"; }
else
  err "curl or wget is required"
fi

tmp="$(mktemp -d 2>/dev/null || mktemp -d -t opolomeji)"
trap 'rm -rf "$tmp"' EXIT INT TERM

say "Downloading ${APP_NAME} (${version}, ${os}-${arch})..."

got_sum=0
if fetch "${base}/${asset}" "$tmp/$asset" 2>/dev/null; then
  fetch "${base}/${asset}.sha256" "$tmp/$asset.sha256" 2>/dev/null && got_sum=1 || :
elif [ -z "${OPOLOMEJI_BASE_URL:-}" ] && has gh && gh auth status >/dev/null 2>&1; then
  say "Public download failed; trying with your GitHub CLI login..."
  tag_arg=""
  [ "$version" = latest ] || tag_arg="$version"
  # shellcheck disable=SC2086
  gh release download $tag_arg -R "$REPO" -p "$asset" -D "$tmp" >/dev/null 2>&1 \
    || err "could not download ${asset} from ${REPO}. Check that a release with that file exists and that your GitHub account can see it."
  # shellcheck disable=SC2086
  gh release download $tag_arg -R "$REPO" -p "$asset.sha256" -D "$tmp" >/dev/null 2>&1 && got_sum=1 || :
else
  err "could not download ${base}/${asset}
  Either no release has this file yet, or the repository is private.
  If you have access to ${REPO}, install the GitHub CLI, run 'gh auth login', and try again."
fi

if [ "$got_sum" = 1 ]; then
  expected="$(awk '{print $1; exit}' "$tmp/$asset.sha256")"
  if has sha256sum; then
    actual="$(sha256sum "$tmp/$asset" | awk '{print $1}')"
  elif has shasum; then
    actual="$(shasum -a 256 "$tmp/$asset" | awk '{print $1}')"
  else
    actual="$expected"; say "No sha256 tool found; skipping checksum."
  fi
  [ "$actual" = "$expected" ] || err "checksum mismatch for ${asset}; not installing"
fi

mkdir "$tmp/x"
tar -xzf "$tmp/$asset" -C "$tmp/x" || err "could not unpack ${asset}"

# Archives that wrap everything in one folder: step into it.
set -- "$tmp/x"/*
if [ "$#" = 1 ] && [ -d "$1" ] && case "$1" in *.app) false ;; *) true ;; esac; then
  src="$1"
else
  src="$tmp/x"
fi

# ---- install --------------------------------------------------------------

installed=""

if [ "$os" = macos ]; then
  for app in "$src"/*.app; do
    [ -d "$app" ] || continue
    if [ -n "${OPOLOMEJI_APP_DIR:-}" ]; then
      app_dir="$OPOLOMEJI_APP_DIR"
    elif [ -w /Applications ]; then
      app_dir=/Applications
    else
      app_dir="$HOME/Applications"
    fi
    mkdir -p "$app_dir"
    name="$(basename "$app")"
    rm -rf "${app_dir:?}/$name"
    cp -R "$app" "$app_dir/"
    xattr -dr com.apple.quarantine "$app_dir/$name" 2>/dev/null || :
    installed="${installed}  ${app_dir}/${name}
"
    # A small command per executable in the bundle. Not a symlink: the app
    # must start from inside its bundle so the Dock shows its name.
    for exe in "$app_dir/$name"/Contents/MacOS/*; do
      [ -f "$exe" ] && [ -x "$exe" ] || continue
      bin_dir="${OPOLOMEJI_BIN_DIR:-$HOME/.local/bin}"
      mkdir -p "$bin_dir"
      cmd="$bin_dir/$(basename "$exe")"
      printf '#!/bin/sh\nexec "%s" "$@"\n' "$exe" > "$cmd"
      chmod +x "$cmd"
      installed="${installed}  ${cmd}
"
    done
  done
fi

bin_dir="${OPOLOMEJI_BIN_DIR:-$HOME/.local/bin}"
for f in "$src"/*; do
  [ -f "$f" ] && [ -x "$f" ] || continue
  mkdir -p "$bin_dir"
  name="$(basename "$f")"
  cp "$f" "$bin_dir/$name.tmp" && mv -f "$bin_dir/$name.tmp" "$bin_dir/$name"
  installed="${installed}  ${bin_dir}/${name}
"
done

[ -n "$installed" ] || err "${asset} did not contain any executables or .app bundles"

say ""
say "Installed ${APP_NAME}:"
printf '%s' "$installed"

case ":${PATH}:" in
  *":${bin_dir}:"*) ;;
  *)
    if printf '%s' "$installed" | grep -q "^  ${bin_dir}/"; then
      say ""
      say "${bin_dir} is not on your PATH. Add this line to your shell profile:"
      say "  export PATH=\"${bin_dir}:\$PATH\""
    fi
    ;;
esac
