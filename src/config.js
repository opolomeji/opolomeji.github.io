// Site content you'll want to edit: version, release date and download links.

export const release = {
  version: '0.1.1',
  date: '23 December 2026',
  // Whether the release above includes Language Transcribe. While false, the
  // Language Transcribe page says it arrives in the next release.
  hasLanguageTranscribe: true,
  changelogUrl: 'https://github.com/opolomeji/opolomeji/releases/latest',
};

// Release files are published to github.com/opolomeji/opolomeji by the Release
// workflow in Artesian-Lab/alcatrace-ide, with exactly these names.
// The macOS links are the .pkg installers, which put the app in /Applications.
// public/install.sh downloads the opolomeji-<os>-<arch>.tar.gz ones.
const repo = 'https://github.com/opolomeji/opolomeji';
const base = `${repo}/releases/latest/download`;

export const downloads = [
  {
    id: 'mac',
    os: 'macOS',
    note: 'macOS 12 or later · Apple silicon and Intel',
    links: [
      { label: 'Apple silicon (.pkg)', href: `${base}/opolomeji-macos-arm64.pkg` },
      { label: 'Intel (.pkg)', href: `${base}/opolomeji-macos-x64.pkg` },
    ],
  },
  {
    id: 'windows',
    os: 'Windows',
    note: 'Windows 10 or later · 64-bit',
    links: [
      { label: 'x64 (.zip)', href: `${base}/OpoloMeji-win-x64.zip` },
    ],
  },
  {
    id: 'linux',
    os: 'Linux',
    note: 'x64 and arm64 · glibc 2.35 or later',
    links: [
      { label: 'x64 .tar.gz', href: `${base}/opolomeji-linux-x64.tar.gz` },
      { label: 'arm64 .tar.gz', href: `${base}/opolomeji-linux-arm64.tar.gz` },
    ],
  },
];

export const cliInstall = 'curl -fsSL https://opolomeji.github.io/install.sh | sh';
