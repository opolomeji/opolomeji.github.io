// Site content you'll want to edit: version, release date and download links.
// Replace the placeholder URLs with your real release files.

export const release = {
  version: '1.0.0',
  date: '18 December 2026',
  changelogUrl: '#changelog',
};

const base = 'https://github.com/opolomeji/opolomeji/releases/latest/download';

export const downloads = [
  {
    id: 'mac',
    os: 'macOS',
    note: 'macOS 12 or later · Apple silicon and Intel',
    links: [{ label: 'Universal (.dmg)', href: `${base}/OpoloMeji-mac-universal.dmg` }],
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
      { label: '.tar.gz', href: `${base}/opolomeji-linux-x64.tar.gz` },
    ],
  },
];

export const cliInstall = 'curl -fsSL https://opolomeji.github.io/install.sh | sh';
