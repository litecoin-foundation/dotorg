export interface DownloadInfo {
  version: string;
  platform: string;
  size: string;
  filename: string;
  checksum: string;
  url: string;
}

export const litecoinCoreDownloads: DownloadInfo[] = [
  {
    version: "0.21.5.8",
    platform: "Windows 64-bit",
    size: "19.1 MB",
    filename: "litecoin-0.21.5.8-win64-setup.exe",
    checksum:
      "788671ceef824b8939cd4f7913def63098c6caacf93e5e8d03c215780c905f0f",
    url: "https://download.litecoin.org/litecoin-0.21.5.8/win/litecoin-0.21.5.8-win64-setup.exe",
  },
  {
    version: "0.21.5.8",
    platform: "macOS",
    size: "14.6 MB",
    filename: "litecoin-0.21.5.8-osx.dmg",
    checksum:
      "6ea3b94379be34239a521b410260dc92b1fed0e436c2ffb1b72a5065ed5db5c1",
    url: "https://download.litecoin.org/litecoin-0.21.5.8/osx/litecoin-0.21.5.8-osx.dmg",
  },
  {
    version: "0.21.5.8",
    platform: "Linux 64-bit",
    size: "37 MB",
    filename: "litecoin-0.21.5.8-x86_64-linux-gnu.tar.gz",
    checksum:
      "43200c9f9d65ebc126ea5833ca9429e144c4b3273da6bb9f4e89fd7450ab1be9",
    url: "https://download.litecoin.org/litecoin-0.21.5.8/linux/litecoin-0.21.5.8-x86_64-linux-gnu.tar.gz",
  },
  {
    version: "0.21.5.8",
    platform: "Linux ARM64",
    size: "35.7 MB",
    filename: "litecoin-0.21.5.8-aarch64-linux-gnu.tar.gz",
    checksum:
      "129f55defb9045d5635566382c7b9f6fd227d4106a6fc07847a38b25ff9b29a1",
    url: "https://download.litecoin.org/litecoin-0.21.5.8/linux/litecoin-0.21.5.8-aarch64-linux-gnu.tar.gz",
  },
];

export const electrumLTCDownloads: DownloadInfo[] = [
  {
    version: "4.8.3",
    platform: "Windows 64-bit",
    size: "52.2 MB",
    filename: "electrum-4.8.3-setup.exe",
    checksum:
      "36a8c81b0d1bc62db34f0fe5ce21c2cf0881bce869444fb90706a212d5efc7c1",
    url: "https://download.litecoin.org/electrum-4.8.3/electrum-4.8.3-setup.exe",
  },
  {
    version: "4.8.3",
    platform: "macOS",
    size: "106.2 MB",
    filename: "electrum-4.8.3.dmg",
    checksum:
      "d0a4ef9939c071eea58c11036ac0bb9ba75a522fbca1056419a2c097f047a435",
    url: "https://download.litecoin.org/electrum-4.8.3/electrum-4.8.3.dmg",
  },
  {
    version: "4.8.3",
    platform: "Linux 64-bit",
    size: "95.1 MB",
    filename: "electrum-4.8.3-x86_64.AppImage",
    checksum:
      "e68ef73b076a4a848b1497a8cdfb7e5b09b78a7b155de4e1de07e09c871c3978",
    url: "https://download.litecoin.org/electrum-4.8.3/electrum-4.8.3-x86_64.AppImage",
  },
];
