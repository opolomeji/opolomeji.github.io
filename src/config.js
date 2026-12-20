// Site content you'll want to edit: version, release date and download links.
// Replace the placeholder URLs with your real release files.

export const release = {
  version: '1.0.0',
  date: '18 December 2026',
  changelogUrl: 'https://github.com/Artesian-Lab/alcatrace-ide/releases/latest',
};

// Release files come from github.com/Artesian-Lab/alcatrace-ide. Each release
// must attach files with exactly these names. public/install.sh downloads the
// opolomeji-<os>-<arch>.tar.gz ones.
const repo = 'https://github.com/Artesian-Lab/alcatrace-ide';
const base = `${repo}/releases/latest/download`;

export const downloads = [
  {
    id: 'mac',
    os: 'macOS',
    note: 'macOS 12 or later · Apple silicon and Intel',
    links: [
      { label: 'Universal (.dmg)', href: `${base}/OpoloMeji-mac-universal.dmg` },
      { label: 'Apple silicon (.tar.gz)', href: `${base}/opolomeji-macos-arm64.tar.gz` },
      { label: 'Intel (.tar.gz)', href: `${base}/opolomeji-macos-x64.tar.gz` },
    ],
  },
  {
    id: 'windows',
    os: 'Windows',
    note: 'Windows 10 or later · 64-bit',
    links: [
      { label: 'Installer (.exe)', href: `${base}/OpoloMeji-setup-x64.exe` },
      { label: 'Portable (.zip)', href: `${base}/OpoloMeji-win-x64.zip` },
    ],
  },
  {
    id: 'linux',
    os: 'Linux',
    note: 'x64 and arm64',
    links: [
      { label: '.deb', href: `${base}/opolomeji_amd64.deb` },
      { label: '.rpm', href: `${base}/opolomeji.x86_64.rpm` },
      { label: 'x64 .tar.gz', href: `${base}/opolomeji-linux-x64.tar.gz` },
      { label: 'arm64 .tar.gz', href: `${base}/opolomeji-linux-arm64.tar.gz` },
    ],
  },
];

export const cliInstall = 'curl -fsSL https://opolomeji.github.io/install.sh | sh';
