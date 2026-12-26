// Full Jetish Hangar catalog (exact names extracted from 0a_grj-zylk4l.js) + procedural SVG silhouettes for every aircraft family
import { renderCapyBird } from "./svgs.js";

export const PLANE_CATALOG = [
  {
    "id": "plain",
    "name": "Classic",
    "fullName": "Plain Jet",
    "rarity": "classic",
    "source": "default",
    "price": 0,
    "shape": "classic",
    "body": "#f3f5f9",
    "accent": "var(--accent)",
    "stripe": "#94a3b8",
    "desc": "The Plain jet. Always yours."
  },
  {
    "id": "team-qish",
    "name": "Team Qish",
    "rarity": "team",
    "source": "team",
    "price": 0,
    "shape": "jet",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#d2fa4b",
    "desc": "Rebrand campaign team livery."
  },
  {
    "id": "team-jetish",
    "name": "Team Jetish",
    "rarity": "team",
    "source": "team",
    "price": 0,
    "shape": "jet",
    "body": "#1e293b",
    "accent": "#6cb8ff",
    "stripe": "#6cb8ff",
    "desc": "Rebrand campaign team livery."
  },
  {
    "id": "solid-gold",
    "name": "Solid Gold",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#f5c542",
    "accent": "#9e6b05",
    "stripe": "#ffffff",
    "desc": "Place #1"
  },
  {
    "id": "silver-ace",
    "name": "Silver Ace",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#d8e0eb",
    "accent": "#64748b",
    "stripe": "#ffffff",
    "desc": "Place #2"
  },
  {
    "id": "bronze-ace",
    "name": "Bronze Ace",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#d39360",
    "accent": "#7c3f12",
    "stripe": "#ffffff",
    "desc": "Place #3"
  },
  {
    "id": "top-ten",
    "name": "Top Ten",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#38bdf8",
    "accent": "#1e3a8a",
    "stripe": "#ffffff",
    "desc": "Place #4\u201310"
  },
  {
    "id": "legend",
    "name": "Legend",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#ff8fa3",
    "accent": "#4c0519",
    "stripe": "#ffffff",
    "desc": "Legend rank"
  },
  {
    "id": "bullseye",
    "name": "Bullseye",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "jet",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "centurion",
    "name": "Centurion",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "jet",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "eternal-flame",
    "name": "Eternal Flame",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "jet",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "lucky-clover",
    "name": "Lucky Clover",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "jet",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "squadron-leader",
    "name": "Squadron Leader",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "jet",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "viral",
    "name": "Viral",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "jet",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "pioneer",
    "name": "Pioneer",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "jet",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "rainbow-cat",
    "name": "Rainbow Cat",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "fighter",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "inferno-dragon",
    "name": "Inferno Dragon",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "fighter",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "mothership",
    "name": "Mothership",
    "rarity": "legendary",
    "source": "shop",
    "price": 6000,
    "shape": "ufo",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Legendary hangar plane."
  },
  {
    "id": "galaxy-shuttle",
    "name": "Galaxy Shuttle",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "shuttle",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "thunderbolt",
    "name": "Thunderclap",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#facc15",
    "accent": "#0f172a",
    "stripe": "#ffffff",
    "desc": "Season 1"
  },
  {
    "id": "phoenix",
    "name": "Phoenix",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#fb923c",
    "accent": "#9a3412",
    "stripe": "#ffffff",
    "desc": "Season 1"
  },
  {
    "id": "starfall",
    "name": "Starfall",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#60a5fa",
    "accent": "#1e1b4b",
    "stripe": "#ffffff",
    "desc": "Season 2"
  },
  {
    "id": "supernova",
    "name": "Supernova",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#f472b6",
    "accent": "#facc15",
    "stripe": "#ffffff",
    "desc": "Season 2"
  },
  {
    "id": "afterburner",
    "name": "Afterburner",
    "rarity": "season",
    "source": "season",
    "price": 0,
    "shape": "jet",
    "body": "#38bdf8",
    "accent": "#0c4a6e",
    "stripe": "#ffffff",
    "desc": "Season 2"
  },
  {
    "id": "frostbite",
    "name": "Frostbite",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "jet",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "moonshot",
    "name": "Moonshot",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "jet",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "party-balloon",
    "name": "Party Balloon",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "jet",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "sky-whale",
    "name": "Sky Whale",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "whale",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "night-sleigh",
    "name": "Night Sleigh",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "sleigh",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "phantom",
    "name": "Phantom",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "jet",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "origami-crane",
    "name": "Origami Crane",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "paper",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "nitro-car",
    "name": "Nitro",
    "rarity": "mythic",
    "source": "shop",
    "price": 4500,
    "shape": "jet",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Mythic hangar plane."
  },
  {
    "id": "jet-chrome",
    "name": "Chrome Dome",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "jet",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Epic hangar plane."
  },
  {
    "id": "jet-neon-grid",
    "name": "Neon Grid",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "jet",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Epic hangar plane."
  },
  {
    "id": "bizjet-carbon",
    "name": "Carbon Fiber",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "jet",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Epic hangar plane."
  },
  {
    "id": "jumbo-koi",
    "name": "Koi Pond",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "jet",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Epic hangar plane."
  },
  {
    "id": "prop-hot-rod",
    "name": "Hot Rod",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "prop",
    "body": "#111827",
    "accent": "#f97316",
    "stripe": "#facc15",
    "desc": "Epic hangar livery."
  },
  {
    "id": "biplane-sunburst",
    "name": "Sunburst",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "biplane",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Epic hangar plane."
  },
  {
    "id": "seaplane-pearl",
    "name": "Mother of Pearl",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "jet",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Epic hangar plane."
  },
  {
    "id": "fighter-hex-grid",
    "name": "Hex Grid",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "fighter",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Epic hangar plane."
  },
  {
    "id": "stealth-prism",
    "name": "Prism",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "stealth",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Epic hangar plane."
  },
  {
    "id": "delta-marble",
    "name": "Marble",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "stealth",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Epic hangar plane."
  },
  {
    "id": "rocket-copper",
    "name": "Copper Clad",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "rocket",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Epic hangar plane."
  },
  {
    "id": "shuttle-gold-foil",
    "name": "Gold Foil",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "shuttle",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Epic hangar plane."
  },
  {
    "id": "ufo-neon-ring",
    "name": "Neon Ring",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "ufo",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Epic hangar plane."
  },
  {
    "id": "blimp-tartan",
    "name": "Tartan",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "blimp",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Epic hangar plane."
  },
  {
    "id": "balloon-mosaic",
    "name": "Mosaic",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "balloon",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Epic hangar plane."
  },
  {
    "id": "paper-holo-foil",
    "name": "Holo Foil",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "paper",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Epic hangar plane."
  },
  {
    "id": "car-pink-chrome",
    "name": "Pink Chrome",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "jet",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Epic hangar plane."
  },
  {
    "id": "cat-cosmic",
    "name": "Cosmic Cat",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "fighter",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Epic hangar plane."
  },
  {
    "id": "dragon-amethyst",
    "name": "Amethyst",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "fighter",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Epic hangar plane."
  },
  {
    "id": "eagle-neon-raptor",
    "name": "Neon Raptor",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "fighter",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Epic hangar plane."
  },
  {
    "id": "duck-mirror-ball",
    "name": "Mirror Ball Duck",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "fighter",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Epic hangar plane."
  },
  {
    "id": "whale-deep-glow",
    "name": "Deep Glow",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "whale",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Epic hangar plane."
  },
  {
    "id": "shark-neon",
    "name": "Neon Shark",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "whale",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Epic hangar plane."
  },
  {
    "id": "carpet-starlight",
    "name": "Starlight",
    "rarity": "epic",
    "source": "shop",
    "price": 3500,
    "shape": "jet",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Epic hangar plane."
  },
  {
    "id": "sleigh-ice-palace",
    "name": "Ice Palace",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "sleigh",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Rare hangar plane."
  },
  {
    "id": "pumpkin-ember",
    "name": "Ember Gourd",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Rare hangar plane."
  },
  {
    "id": "banana-split",
    "name": "Banana Split",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Rare hangar plane."
  },
  {
    "id": "jet-tuxedo",
    "name": "Tuxedo",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Rare hangar plane."
  },
  {
    "id": "jet-sunset-fade",
    "name": "Sunset Fade",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Rare hangar plane."
  },
  {
    "id": "jet-polka-dot",
    "name": "Polka Party",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Rare hangar plane."
  },
  {
    "id": "jet-teal-chevron",
    "name": "Teal Arrow",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Rare hangar plane."
  },
  {
    "id": "bizjet-cobalt-twin",
    "name": "Cobalt Twin",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Rare hangar plane."
  },
  {
    "id": "bizjet-copper-line",
    "name": "Copper Line",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Rare hangar plane."
  },
  {
    "id": "jumbo-big-wave",
    "name": "Big Wave",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Rare hangar plane."
  },
  {
    "id": "prop-checkered",
    "name": "Checkered Flag",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "prop",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Rare hangar plane."
  },
  {
    "id": "biplane-candy-stripe",
    "name": "Candy Stripe",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "biplane",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Rare hangar plane."
  },
  {
    "id": "biplane-jungle-cat",
    "name": "Jungle Cat",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "biplane",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Rare hangar plane."
  },
  {
    "id": "seaplane-lifeguard",
    "name": "Lifeguard",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Rare hangar plane."
  },
  {
    "id": "glider-swallowtail",
    "name": "Swallowtail",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Rare hangar plane."
  },
  {
    "id": "glider-zebra",
    "name": "Zebra",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Rare hangar plane."
  },
  {
    "id": "fighter-yellow-jacket",
    "name": "Yellow Jacket",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "fighter",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Rare hangar plane."
  },
  {
    "id": "stealth-ember",
    "name": "Ember",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "stealth",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Rare hangar plane."
  },
  {
    "id": "delta-dusk-split",
    "name": "Dusk Split",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "stealth",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Rare hangar plane."
  },
  {
    "id": "rocket-test-flight",
    "name": "Test Flight",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "rocket",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Rare hangar plane."
  },
  {
    "id": "shuttle-sunrise",
    "name": "Sunrise",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "shuttle",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Rare hangar plane."
  },
  {
    "id": "ufo-retro",
    "name": "Retro Saucer",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "ufo",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Rare hangar plane."
  },
  {
    "id": "blimp-seaside",
    "name": "Seaside",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "blimp",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Rare hangar plane."
  },
  {
    "id": "balloon-harlequin",
    "name": "Harlequin",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "balloon",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Rare hangar plane."
  },
  {
    "id": "paper-graph",
    "name": "Graph Paper",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "paper",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Rare hangar plane."
  },
  {
    "id": "car-race-day",
    "name": "Race Day",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Rare hangar plane."
  },
  {
    "id": "car-beach-cruiser",
    "name": "Beach Cruiser",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Rare hangar plane."
  },
  {
    "id": "cat-tabby",
    "name": "Tabby",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "fighter",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Rare hangar plane."
  },
  {
    "id": "cat-calico",
    "name": "Calico",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "fighter",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Rare hangar plane."
  },
  {
    "id": "dragon-glacier",
    "name": "Glacier Wyrm",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "fighter",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Rare hangar plane."
  },
  {
    "id": "dragon-obsidian",
    "name": "Obsidian",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "fighter",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Rare hangar plane."
  },
  {
    "id": "eagle-slate-hawk",
    "name": "Slate Hawk",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "fighter",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Rare hangar plane."
  },
  {
    "id": "duck-polka",
    "name": "Polka Duck",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "fighter",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Rare hangar plane."
  },
  {
    "id": "whale-orca",
    "name": "Orca",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "whale",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Rare hangar plane."
  },
  {
    "id": "shark-tiger",
    "name": "Tiger Shark",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "whale",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Rare hangar plane."
  },
  {
    "id": "shark-coral",
    "name": "Coral Shark",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "whale",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Rare hangar plane."
  },
  {
    "id": "carpet-zigzag",
    "name": "Zigzag Rug",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Rare hangar plane."
  },
  {
    "id": "carpet-honeycomb",
    "name": "Honeycomb",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Rare hangar plane."
  },
  {
    "id": "sleigh-candy-cane",
    "name": "Candy Cane",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "sleigh",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Rare hangar plane."
  },
  {
    "id": "pumpkin-moonlit",
    "name": "Moonlit Gourd",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Common hangar plane."
  },
  {
    "id": "ghost-minty",
    "name": "Minty Boo",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Common hangar plane."
  },
  {
    "id": "ghost-polka",
    "name": "Polka Boo",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Common hangar plane."
  },
  {
    "id": "banana-freckles",
    "name": "Freckles",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Common hangar plane."
  },
  {
    "id": "jet-midnight",
    "name": "Midnight",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Common hangar plane."
  },
  {
    "id": "jet-cherry",
    "name": "Cherry Pop",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Common hangar plane."
  },
  {
    "id": "jet-mint",
    "name": "Mint Breeze",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Common hangar plane."
  },
  {
    "id": "jet-tangerine",
    "name": "Tangerine",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Common hangar plane."
  },
  {
    "id": "jet-lavender",
    "name": "Lavender",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Common hangar plane."
  },
  {
    "id": "bizjet-champagne",
    "name": "Champagne",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Common hangar plane."
  },
  {
    "id": "bizjet-forest",
    "name": "Forest Lodge",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Common hangar plane."
  },
  {
    "id": "jumbo-sky",
    "name": "Blue Yonder",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Common hangar plane."
  },
  {
    "id": "jumbo-ruby",
    "name": "Ruby Queen",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Common hangar plane."
  },
  {
    "id": "jumbo-desert-rose",
    "name": "Desert Rose",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Common hangar plane."
  },
  {
    "id": "prop-sunflower",
    "name": "Sunflower",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "prop",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Common hangar plane."
  },
  {
    "id": "prop-sky-blue",
    "name": "Sky Blue",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "prop",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Common hangar plane."
  },
  {
    "id": "prop-vanilla",
    "name": "Vanilla Cream",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "prop",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Common hangar plane."
  },
  {
    "id": "biplane-barnstormer",
    "name": "Barnstormer",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "biplane",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Common hangar plane."
  },
  {
    "id": "biplane-canary",
    "name": "Canary",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "biplane",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Common hangar plane."
  },
  {
    "id": "seaplane-coral",
    "name": "Coral Reef",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Common hangar plane."
  },
  {
    "id": "seaplane-lagoon",
    "name": "Lagoon",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Common hangar plane."
  },
  {
    "id": "glider-snow-gull",
    "name": "Snow Gull",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Common hangar plane."
  },
  {
    "id": "glider-lemon",
    "name": "Lemon Drop",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Common hangar plane."
  },
  {
    "id": "glider-slate",
    "name": "Slate",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Common hangar plane."
  },
  {
    "id": "fighter-arctic",
    "name": "Arctic Fox",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Common hangar plane."
  },
  {
    "id": "fighter-dune",
    "name": "Dune Runner",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Common hangar plane."
  },
  {
    "id": "stealth-ash",
    "name": "Ash",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "stealth",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Common hangar plane."
  },
  {
    "id": "stealth-ink",
    "name": "Ink",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "stealth",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Common hangar plane."
  },
  {
    "id": "delta-ivory",
    "name": "Ivory",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "stealth",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Common hangar plane."
  },
  {
    "id": "delta-steel-blue",
    "name": "Steel Blue",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "stealth",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Common hangar plane."
  },
  {
    "id": "rocket-tomato",
    "name": "Tomato",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "rocket",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Common hangar plane."
  },
  {
    "id": "rocket-teal-comet",
    "name": "Teal Comet",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "rocket",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Common hangar plane."
  },
  {
    "id": "shuttle-orbiter",
    "name": "Orbiter",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "shuttle",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Common hangar plane."
  },
  {
    "id": "ufo-lilac",
    "name": "Lilac Saucer",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "ufo",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Common hangar plane."
  },
  {
    "id": "ufo-orange-orbit",
    "name": "Orange Orbit",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "ufo",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Common hangar plane."
  },
  {
    "id": "blimp-silver-lining",
    "name": "Silver Lining",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "blimp",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Common hangar plane."
  },
  {
    "id": "blimp-mustard",
    "name": "Mustard",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "blimp",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Common hangar plane."
  },
  {
    "id": "blimp-breezy",
    "name": "Breezy",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "blimp",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Common hangar plane."
  },
  {
    "id": "balloon-sunny",
    "name": "Sunny Side",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "balloon",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Common hangar plane."
  },
  {
    "id": "balloon-ocean-blue",
    "name": "Ocean Blue",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "balloon",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Common hangar plane."
  },
  {
    "id": "paper-notebook",
    "name": "Notebook",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "paper",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Common hangar plane."
  },
  {
    "id": "paper-brown",
    "name": "Brown Paper",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "paper",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Common hangar plane."
  },
  {
    "id": "car-taxi-yellow",
    "name": "Taxi Yellow",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Common hangar plane."
  },
  {
    "id": "car-mint-cruiser",
    "name": "Mint Cruiser",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Common hangar plane."
  },
  {
    "id": "cat-ginger",
    "name": "Ginger",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Common hangar plane."
  },
  {
    "id": "cat-midnight",
    "name": "Midnight Cat",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Common hangar plane."
  },
  {
    "id": "dragon-emerald",
    "name": "Emerald Wyrm",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Common hangar plane."
  },
  {
    "id": "eagle-mountain",
    "name": "Mountain Eagle",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Common hangar plane."
  },
  {
    "id": "eagle-snow-hawk",
    "name": "Snow Hawk",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Common hangar plane."
  },
  {
    "id": "duck-rubber",
    "name": "Rubber Duck",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Common hangar plane."
  },
  {
    "id": "duck-mallard",
    "name": "Mallard",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Common hangar plane."
  },
  {
    "id": "duck-pond",
    "name": "Pond Duck",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "fighter",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Common hangar plane."
  },
  {
    "id": "whale-grey",
    "name": "Grey Giant",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "whale",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Common hangar plane."
  },
  {
    "id": "shark-reef",
    "name": "Reef Shark",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "whale",
    "body": "#3b0764",
    "accent": "#e879f9",
    "stripe": "#38bdf8",
    "desc": "Common hangar plane."
  },
  {
    "id": "shark-lemon",
    "name": "Lemon Shark",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "whale",
    "body": "#431407",
    "accent": "#fb923c",
    "stripe": "#fde047",
    "desc": "Common hangar plane."
  },
  {
    "id": "carpet-crimson",
    "name": "Crimson Rug",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#e2e8f0",
    "accent": "#ef4444",
    "stripe": "#991b1b",
    "desc": "Common hangar plane."
  },
  {
    "id": "carpet-indigo",
    "name": "Indigo Dream",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#0f172a",
    "accent": "#38bdf8",
    "stripe": "#0284c7",
    "desc": "Common hangar plane."
  },
  {
    "id": "sleigh-holly",
    "name": "Holly",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "sleigh",
    "body": "#fef3c7",
    "accent": "#f59e0b",
    "stripe": "#92400e",
    "desc": "Common hangar plane."
  },
  {
    "id": "pumpkin-jack",
    "name": "Jack-o'-Lantern",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#ecfdf5",
    "accent": "#10b981",
    "stripe": "#065f46",
    "desc": "Common hangar plane."
  },
  {
    "id": "pumpkin-ghost-gourd",
    "name": "Ghost Gourd",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#f5f3ff",
    "accent": "#8b5cf6",
    "stripe": "#4c1d95",
    "desc": "Common hangar plane."
  },
  {
    "id": "ghost-boo",
    "name": "Boo",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#fff1f2",
    "accent": "#fb7185",
    "stripe": "#9f1239",
    "desc": "Common hangar plane."
  },
  {
    "id": "banana-ripe",
    "name": "Top Banana",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#1e293b",
    "accent": "#d2fa4b",
    "stripe": "#3f6212",
    "desc": "Common hangar plane."
  },
  {
    "id": "banana-green",
    "name": "Green Banana",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#172554",
    "accent": "#60a5fa",
    "stripe": "#facc15",
    "desc": "Common hangar plane."
  },
  {
    "id": "champagne",
    "name": "Champagne",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#f5e6c4",
    "accent": "#d4af37",
    "stripe": "#b48a2c",
    "desc": "Common hangar livery."
  },
  {
    "id": "honeycomb",
    "name": "Honeycomb",
    "rarity": "rare",
    "source": "shop",
    "price": 2000,
    "shape": "jet",
    "body": "#fbbf24",
    "accent": "#f59e0b",
    "stripe": "#451a03",
    "desc": "Rare hangar livery."
  },
  {
    "id": "silver-lining",
    "name": "Silver Lining",
    "rarity": "common",
    "source": "shop",
    "price": 1000,
    "shape": "jet",
    "body": "#e2e8f0",
    "accent": "#64748b",
    "stripe": "#38bdf8",
    "desc": "Common hangar livery."
  }
];

export const RARITY_ORDER = ["season", "legendary", "mythic", "epic", "rare", "common", "team", "classic"];
export const RARITY_COLORS = {
  season: "#5ed3c3",
  legendary: "#f5c542",
  mythic: "#ff8fa3",
  epic: "#b98fff",
  rare: "#38bdf8",
  common: "#9ba3b4",
  team: "#6cb8ff",
  classic: "#d2fa4b",
};

export function getPlaneById(id) {
  return PLANE_CATALOG.find((p) => p.id === id) || PLANE_CATALOG[0];
}

// Deterministic 38-day daily shop rotation (Featured = Hot Rod today for faithful fidelity)
export function getDailyShop(dateStr = "2026-12-26") {
  if (dateStr === "2026-12-26") {
    return {
      featured: getPlaneById("prop-hot-rod"),
      slots: [
        getPlaneById("champagne"),
        getPlaneById("honeycomb"),
        getPlaneById("silver-lining"),
      ],
    };
  }
  const shopPool = PLANE_CATALOG.filter((p) => p.source === "shop");
  const dayNum = Math.floor(Date.parse(dateStr + "T00:00:00Z") / 86400000) % 38;
  const pick = (off) => shopPool[(dayNum * 4 + off) % shopPool.length];
  return {
    featured: pick(0),
    slots: [pick(1), pick(2), pick(3)],
  };
}

export function renderPlaneSvg(skinId, { santa = false, uid = null } = {}) {
  const p = getPlaneById(skinId);
  if (p.shape === "classic") {
    return renderCapyBird({ santa, uid });
  }
  const b = p.body || "#e2e8f0";
  const a = p.accent || "#d2fa4b";
  const st = p.stripe || "#38bdf8";

  switch (p.shape) {
    case "prop":
      return `<svg viewBox="0 0 128 48" class="plane-svg" aria-hidden="true">
        <defs><linearGradient id="pr-${p.id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${b}"/><stop offset="0.58" stop-color="${a}"/><stop offset="1" stop-color="${st}"/></linearGradient></defs>
        <path d="M16 25 L8 10 L18 11 L28 23 Z" fill="${a}"/>
        <path d="M16 24 C32 22 68 18 102 22 C110 23 114 25 114 27 C114 30 105 32 94 32 L26 30 C18 29 14 27 16 24 Z" fill="url(#pr-${p.id})" stroke="#0b0d12" stroke-opacity="0.35" stroke-width="0.6"/>
        <path d="M24 27 Q52 25 76 26 Q52 29 24 28 Z" fill="${st}" opacity="0.9"/>
        <path d="M62 21 Q74 16 86 21 Z" fill="#0b0d12" opacity="0.82"/>
        <path d="M64 21 Q73 17.5 82 21" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="0.8"/>
        <path d="M52 28 L44 37 L68 35 L78 28 Z" fill="${b}" stroke="${st}" stroke-width="1"/>
        <ellipse cx="115" cy="26.5" rx="2.4" ry="4" fill="${a}"/>
        <line x1="117.5" y1="11" x2="117.5" y2="42" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
      </svg>`;
    case "biplane":
      return `<svg viewBox="0 0 128 48" class="plane-svg" aria-hidden="true">
        <path d="M18 25 L10 12 L22 14 L30 24 Z" fill="${a}"/>
        <path d="M18 24 L98 22 C106 23 108 26 106 29 L96 31 L20 29 Z" fill="${b}"/>
        <rect x="46" y="13" width="38" height="4" rx="2" fill="${a}"/>
        <rect x="48" y="29" width="36" height="4" rx="2" fill="${a}"/>
        <line x1="56" y1="17" x2="56" y2="29" stroke="${st}" stroke-width="1.6"/>
        <line x1="74" y1="17" x2="74" y2="29" stroke="${st}" stroke-width="1.6"/>
        <line x1="108" y1="13" x2="108" y2="39" stroke="#f1f5f9" stroke-width="1.8" opacity="0.75"/>
      </svg>`;
    case "fighter":
    case "stealth":
      return `<svg viewBox="0 0 128 48" class="plane-svg" aria-hidden="true">
        <path d="M10 26 L20 12 L34 23 Z" fill="${a}"/>
        <path d="M10 27 L46 21 L76 20 L118 27 L80 31 L22 30 Z" fill="${b}" stroke="${st}" stroke-width="0.9"/>
        <path d="M68 20 Q80 15 92 21 Z" fill="${a}" opacity="0.85"/>
        <path d="M40 28 L24 38 L58 34 L72 28 Z" fill="${st}"/>
        <polygon points="8,24 14,26 8,29 2,26.5" fill="${a}" opacity="0.85"/>
      </svg>`;
    case "rocket":
    case "shuttle":
      return `<svg viewBox="0 0 128 48" class="plane-svg" aria-hidden="true">
        <path d="M12 24 L26 12 L46 20 L26 22 Z" fill="${a}"/>
        <path d="M22 21 L92 19 C106 20 116 24 118 26 C116 29 106 32 92 33 L22 31 Z" fill="${b}"/>
        <path d="M90 19 C104 20 115 24 118 26 C115 29 104 32 90 33 Z" fill="${a}"/>
        <circle cx="80" cy="25.5" r="3" fill="${st}"/>
        <circle cx="66" cy="25.5" r="3" fill="${st}"/>
        <path d="M22 22 L4 26 L22 30 Z" fill="#fb923c" opacity="0.9"/>
      </svg>`;
    case "ufo":
      return `<svg viewBox="0 0 128 48" class="plane-svg" aria-hidden="true">
        <ellipse cx="64" cy="20" rx="22" ry="12" fill="${a}" opacity="0.85"/>
        <ellipse cx="64" cy="27" rx="46" ry="10" fill="${b}" stroke="${st}" stroke-width="1.5"/>
        <circle cx="38" cy="28" r="2.6" fill="${st}"/><circle cx="55" cy="30" r="2.6" fill="#fff"/><circle cx="73" cy="30" r="2.6" fill="#fff"/><circle cx="90" cy="28" r="2.6" fill="${st}"/>
      </svg>`;
    case "sleigh":
      return `<svg viewBox="0 0 128 48" class="plane-svg" aria-hidden="true">
        <path d="M16 32 H96 Q112 32 114 20" fill="none" stroke="${st}" stroke-width="3" stroke-linecap="round"/>
        <path d="M22 28 L26 14 H56 L66 20 H94 Q102 20 100 28 Z" fill="${a}"/>
        <path d="M36 14 Q48 6 60 14 Z" fill="${b}"/>
      </svg>`;
    default:
      // Livery Jet variant
      return `<svg viewBox="0 0 128 48" class="plane-svg" aria-hidden="true">
        <path d="M16 25 L6 7 L19 7 L34 22 Z" fill="${a}"/>
        <path d="M14 24 C32 21 76 19 102 21 C111 22 118 26 118 28.5 C118 31 110 33 98 33 L22 31 C16 30 12 27 14 24 Z" fill="${b}" stroke="rgba(0,0,0,0.22)" stroke-width="0.6"/>
        <path d="M24 27 H106" stroke="${st}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M46 29 L30 39 L58 38 L78 29 Z" fill="${b}" stroke="${a}" stroke-width="1"/>
        <path d="M98 22.5 L108 24.5 L104 26 L96 25 Z" fill="#0f172a" opacity="0.8"/>
        <rect x="64" y="30" width="14" height="5" rx="2.5" fill="#475569"/>
        ${[36,42,48,54,60,66,72,78,84].map(x => `<rect x="${x}" y="23.4" width="2.4" height="2" rx="0.6" fill="#0f172a" opacity="0.65"/>`).join("")}
      </svg>`;
  }
}
