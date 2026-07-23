// src/utils/brandLogos.js

const brandSlugMap = {
  // Smartphones
  Google: 'google',
  Motorola: 'motorola',
  Apple: 'apple',
  Xiaomi: 'xiaomi',
  Realme: 'realme',
  Vivo: 'vivo',
  Samsung: 'samsung',
  Sony: 'sony',

  // Laptops
  Lenovo: 'lenovo',
  Asus: 'asus',
  LG: 'lg',
  MSI: 'msi',
  HP: 'hp',
  Microsoft: 'microsoft',
  Acer: 'acer',
  Dell: 'dell',

  // Tablets
  Amazon: 'amazon',
  Huawei: 'huawei',

  // Smartwatches
  Garmin: 'garmin',
  Fitbit: 'fitbit',

  // Headphones
  Sennheiser: 'sennheiser',
  Bose: 'bose',
  JBL: 'jbl',
  Beats: 'beats',
  Anker: 'anker',

  // Speakers
  'Harman Kardon': 'harmankardon',
  'Ultimate Ears': 'ultimateears',
  Marshall: 'marshall',
  Sonos: 'sonos',

  // Cameras
  Fujifilm: 'fujifilm',
  Leica: 'leica',
  Canon: 'canon',
  Nikon: 'nikon',
  Olympus: 'olympus',
  Panasonic: 'panasonic',

  // TVs
  Sharp: 'sharp',
  TCL: 'tcl',
  Philips: 'philips',

  // Gaming Consoles
  Nintendo: 'nintendo',
  Atari: 'atari',

  // Gaming Accessories
  HyperX: 'hyperx',
  Razer: 'razer',
  SteelSeries: 'steelseries',
  Corsair: 'corsair',
  'ASUS ROG': 'asusrog',
  Logitech: 'logitech',

  // PC Components
  Intel: 'intel',
  AMD: 'amd',
  Kingston: 'kingston',
  'Western Digital': 'westerndigital',
  Seagate: 'seagate',

  // Monitors
  BenQ: 'benq',
  ViewSonic: 'viewsonic',

  // Keyboards
  'Anne Pro': 'annepro',
  Keychron: 'keychron',
  Ducky: 'ducky',

  // Phone Accessories
  Belkin: 'belkin',
  RavPower: 'ravpower',
  Spigen: 'spigen',

  // Drones
  Ryze: 'ryze',
  Skydio: 'skydio',
  DJI: 'dji',
  Autel: 'autel',
  'Holy Stone': 'holystone',
  Parrot: 'parrot',

  // Action Cameras
  GoPro: 'gopro',
  Insta360: 'insta360',
  Akaso: 'akaso',

  // E‑Readers
  'Barnes & Noble': 'barnesandnoble',

  // Projectors
  Epson: 'epson',
  Optoma: 'optoma',

  // Security Cameras
  Arlo: 'arlo',
  Nest: 'nest',
  Wyze: 'wyze',

  // Robot Vacuums
  Neato: 'neato',
  Shark: 'shark',
  Ecovacs: 'ecovacs',
  iRobot: 'irobot',
  Roborock: 'roborock',

  // Car Electronics
  JVC: 'jvc',
  Kenwood: 'kenwood',
  Thinkware: 'thinkware',

  // Office Electronics
  Poly: 'poly',
  Brother: 'brother',
  Xerox: 'xerox',

  // Networking
  'TP-Link': 'tplink',
  'D-Link': 'dlink',        // ✅ added
  Netgear: 'netgear',
  Linksys: 'linksys',
  Ubiquiti: 'ubiquiti',
  Cisco: 'cisco',

  // Storage
  SanDisk: 'sandisk',
  Crucial: 'crucial',

  // Add any other brands you have
};

export const getBrandLogoUrl = (brand) => {
  const slug = brandSlugMap[brand];
  if (!slug) return null;
  return `https://cdn.simpleicons.org/${slug}`;
};