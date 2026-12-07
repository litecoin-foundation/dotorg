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
    version: "24.0.1rc1",
    platform: "Windows 64-bit",
    size: "35.5 MB",
    filename: "litecoin-24.0.1-rc1-win64-setup.exe",
    checksum:
      "0ee19d561144b6e13ad6c2146bdd51854e799984dc37cbc998ff503c333bc452",
    url: "https://download.litecoin.org/litecoin-24.0.1-rc1/win/litecoin-24.0.1-rc1-win64-setup.exe",
  },
  {
    version: "24.0.1rc1",
    platform: "macOS (Apple Silicon)",
    size: "31.2 MB",
    filename: "litecoin-24.0.1-rc1-arm64-apple-darwin.dmg",
    checksum:
      "00ccf4003124861e99db36c5a8eba21e7f5cb32faba626420a2addc904d2de75",
    url: "https://download.litecoin.org/litecoin-24.0.1-rc1/osx/litecoin-24.0.1-rc1-arm64-apple-darwin.dmg",
  },
  {
    version: "24.0.1rc1",
    platform: "macOS (Intel)",
    size: "34.3 MB",
    filename: "litecoin-24.0.1-rc1-x86_64-apple-darwin.dmg",
    checksum:
      "9b705c4069e977f3b8d04e55cb213c581a70d2dae1b18c679aec0fc060f8a286",
    url: "https://download.litecoin.org/litecoin-24.0.1-rc1/osx/litecoin-24.0.1-rc1-x86_64-apple-darwin.dmg",
  },
  {
    version: "24.0.1rc1",
    platform: "Linux 64-bit",
    size: "53.8 MB",
    filename: "litecoin-24.0.1-rc1-x86_64-linux-gnu.tar.gz",
    checksum:
      "fc05d2712aa1a7ac937be8b27531fad8739a9c4f0a7430b64f18cba7348d7c49",
    url: "https://download.litecoin.org/litecoin-24.0.1-rc1/linux/litecoin-24.0.1-rc1-x86_64-linux-gnu.tar.gz",
  },
  {
    version: "24.0.1rc1",
    platform: "Linux ARM64",
    size: "50.9 MB",
    filename: "litecoin-24.0.1-rc1-aarch64-linux-gnu.tar.gz",
    checksum:
      "0bb7ce3cacfe2e0d5797e00b32136c9972aec3aa4efc5da1221caf3840137552",
    url: "https://download.litecoin.org/litecoin-24.0.1-rc1/linux/litecoin-24.0.1-rc1-aarch64-linux-gnu.tar.gz",
  },
  {
    version: "24.0.1rc1",
    platform: "Linux ARM 32-bit",
    size: "46.6 MB",
    filename: "litecoin-24.0.1-rc1-arm-linux-gnueabihf.tar.gz",
    checksum:
      "4fe56da5d42a85f7058d9e9ec6670713a8f5c04e08d12e4a5cb5baf83d342b2a",
    url: "https://download.litecoin.org/litecoin-24.0.1-rc1/linux/litecoin-24.0.1-rc1-arm-linux-gnueabihf.tar.gz",
  },
  {
    version: "24.0.1rc1",
    platform: "Linux RISC-V 64-bit",
    size: "51.4 MB",
    filename: "litecoin-24.0.1-rc1-riscv64-linux-gnu.tar.gz",
    checksum:
      "4e895bb755e367f877e03440e2bcfeeed928c2664ae7537a93dd6511693fc184",
    url: "https://download.litecoin.org/litecoin-24.0.1-rc1/linux/litecoin-24.0.1-rc1-riscv64-linux-gnu.tar.gz",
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
