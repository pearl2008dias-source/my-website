import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Camera,
  Upload,
  Aperture,
  Film,
  LayoutGrid,
  Volume2,
  VolumeX,
  AlertCircle,
  X,
  Sparkles,
  ImagePlus,
  Check,
  RefreshCw,
  Download,
  Trash2,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Calendar,
  Quote,
  ArrowLeft,
  Copy,
  Layers,
  Scissors,
  Wand2,
} from 'lucide-react';

// =============================================================================
// 1. EDITORIAL COMMENTARY DATA (24 Curated One-Liners)
// =============================================================================
const COMMENTARY_LINES = [
  "Face card never declines, even in 480p webcam lighting.",
  "Main character energy confirmed—someone call Vogue.",
  "Serving editorial drama without even trying.",
  "The camera didn't capture you—you allowed it to witness this.",
  "Direct-to-cover material. Tell the art director to cancel the rest of the shoot.",
  "K-drama second-lead heartbreak, but make it couture.",
  "Quiet luxury? No, this is loud, unmistakable icon behavior.",
  "Effortlessly outshining the flashbulb on every single frame.",
  "Breaking news: the photobooth curtain just asked for an autograph.",
  "Four frames of pure, unbothered cinematic tension.",
  "Somewhere in Paris, a fashion editor just felt a sudden chill.",
  "Proof that good angles are a state of mind, not a lighting budget.",
  "Soft-focus romance with the confidence of a finale runway walk.",
  "Warning: excessive charisma detected inside Booth No. 04.",
  "Archive this immediately—future historians will need primary sources.",
  "Giving late-night convenience store scene in an indie Seoul film.",
  "No retouching required; the raw film grain is practically swooning.",
  "Not a single bad frame. Statistically suspicious, aesthetically flawless.",
  "Starring you, directed by fate, scored by a dramatic string quartet.",
  "This strip belongs taped to a vintage vanity mirror forever.",
  "Even the shutter click sounded a little starstruck.",
  "Runway posture, scrapbook soul, zero apologies.",
  "Too iconic for the camera roll—this had to be printed on glossy stock.",
  "Caught red-handed being the best thing in the room.",
];

function getRandomCommentary(currentLine = '') {
  const pool = COMMENTARY_LINES.filter((line) => line !== currentLine);
  const index = Math.floor(Math.random() * pool.length);
  return pool[index] || COMMENTARY_LINES[0];
}

// =============================================================================
// 2. CUSTOM INLINE SVG STICKERS (18 Stickers across 3 Scrapbook Categories)
// =============================================================================
const STICKER_CATEGORIES = [
  { id: 'coquette', label: 'Cherry Blossom & Coquette' },
  { id: 'y2k', label: 'Y2K Scrapbook' },
  { id: 'vintage', label: 'Vintage Film' },
];

const STICKERS = [
  // --- CHERRY BLOSSOM & COQUETTE ---
  {
    id: 'sakura-blossom',
    name: 'Sakura Blossom',
    category: 'coquette',
    defaultSize: 20,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g transform="translate(60,60)" stroke="#4F3D39" stroke-width="2.6" stroke-linejoin="round">
        <path d="M0,-8 C-14,-22 -20,-45 -5,-50 C-1,-51 0,-44 0,-44 C0,-44 1,-51 5,-50 C20,-45 14,-22 0,-8 Z" fill="#FCE0EB" transform="rotate(0)"/>
        <path d="M0,-8 C-14,-22 -20,-45 -5,-50 C-1,-51 0,-44 0,-44 C0,-44 1,-51 5,-50 C20,-45 14,-22 0,-8 Z" fill="#F9BDD5" transform="rotate(72)"/>
        <path d="M0,-8 C-14,-22 -20,-45 -5,-50 C-1,-51 0,-44 0,-44 C0,-44 1,-51 5,-50 C20,-45 14,-22 0,-8 Z" fill="#FCE0EB" transform="rotate(144)"/>
        <path d="M0,-8 C-14,-22 -20,-45 -5,-50 C-1,-51 0,-44 0,-44 C0,-44 1,-51 5,-50 C20,-45 14,-22 0,-8 Z" fill="#F9BDD5" transform="rotate(216)"/>
        <path d="M0,-8 C-14,-22 -20,-45 -5,-50 C-1,-51 0,-44 0,-44 C0,-44 1,-51 5,-50 C20,-45 14,-22 0,-8 Z" fill="#FCE0EB" transform="rotate(288)"/>
        <circle cx="0" cy="0" r="10" fill="#FFF7FA"/>
        <circle cx="0" cy="0" r="4" fill="#F9BDD5" stroke="none"/>
        <line x1="0" y1="0" x2="0" y2="-18" stroke-width="1.8"/>
        <line x1="0" y1="0" x2="16" y2="-6" stroke-width="1.8"/>
        <line x1="0" y1="0" x2="10" y2="14" stroke-width="1.8"/>
        <line x1="0" y1="0" x2="-10" y2="14" stroke-width="1.8"/>
        <line x1="0" y1="0" x2="-16" y2="-6" stroke-width="1.8"/>
        <circle cx="0" cy="-19" r="2.6" fill="#4F3D39" stroke="none"/>
        <circle cx="17" cy="-6" r="2.6" fill="#4F3D39" stroke="none"/>
        <circle cx="11" cy="15" r="2.6" fill="#4F3D39" stroke="none"/>
        <circle cx="-11" cy="15" r="2.6" fill="#4F3D39" stroke="none"/>
        <circle cx="-17" cy="-6" r="2.6" fill="#4F3D39" stroke="none"/>
      </g>
    </svg>`,
  },
  {
    id: 'falling-petals',
    name: 'Falling Petals',
    category: 'coquette',
    defaultSize: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g stroke="#4F3D39" stroke-width="2.4" stroke-linejoin="round">
        <path d="M32,20 C44,14 54,28 45,42 C38,48 25,44 24,33 C23,27 28,27 30,24 Z" fill="#F9BDD5"/>
        <path d="M78,28 C94,25 100,42 86,52 C76,56 66,47 68,36 C69,31 74,33 78,28 Z" fill="#FCE0EB"/>
        <path d="M46,66 C60,60 72,76 60,92 C50,98 36,90 36,78 C36,72 42,72 46,66 Z" fill="#FCE0EB"/>
        <path d="M84,78 C96,76 102,90 92,100 C83,104 74,97 75,87 C76,82 80,82 84,78 Z" fill="#F9BDD5"/>
        <circle cx="62" cy="48" r="2.8" fill="#F9BDD5"/>
        <circle cx="26" cy="70" r="2.2" fill="#FFF7FA"/>
      </g>
    </svg>`,
  },
  {
    id: 'satin-ribbon-bow',
    name: 'Satin Ribbon Bow',
    category: 'coquette',
    defaultSize: 25,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g stroke="#4F3D39" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M54,54 C44,74 34,92 22,104 L36,99 L44,108 C50,90 56,72 59,56 Z" fill="#F9BDD5"/>
        <path d="M66,54 C76,74 86,92 98,104 L84,99 L76,108 C70,90 64,72 61,56 Z" fill="#F9BDD5"/>
        <path d="M56,48 C34,20 10,24 12,48 C14,68 38,66 56,54 Z" fill="#FCE0EB"/>
        <path d="M64,48 C86,20 110,24 108,48 C106,68 82,66 64,54 Z" fill="#FCE0EB"/>
        <path d="M22,42 C30,36 40,40 48,48" fill="none" stroke="#FFF7FA" stroke-width="3"/>
        <path d="M98,42 C90,36 80,40 72,48" fill="none" stroke="#FFF7FA" stroke-width="3"/>
        <rect x="51" y="42" width="18" height="18" rx="6" fill="#F9BDD5"/>
      </g>
    </svg>`,
  },
  {
    id: 'pearl-heart',
    name: 'Pearl Heart',
    category: 'coquette',
    defaultSize: 21,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <path d="M60,96 C32,76 18,58 18,40 C18,26 29,18 42,18 C50,18 56,22 60,29 C64,22 70,18 78,18 C91,18 102,26 102,40 C102,58 88,76 60,96 Z" fill="#FCE0EB" stroke="#4F3D39" stroke-width="2.5"/>
      <g fill="#FFF7FA" stroke="#4F3D39" stroke-width="2">
        <circle cx="60" cy="30" r="6"/><circle cx="48" cy="21" r="6"/>
        <circle cx="34" cy="21" r="6"/><circle cx="22" cy="30" r="6"/>
        <circle cx="19" cy="44" r="6"/><circle cx="25" cy="58" r="6"/>
        <circle cx="35" cy="71" r="6"/><circle cx="47" cy="83" r="6"/>
        <circle cx="60" cy="94" r="6"/><circle cx="73" cy="83" r="6"/>
        <circle cx="85" cy="71" r="6"/><circle cx="95" cy="58" r="6"/>
        <circle cx="101" cy="44" r="6"/><circle cx="98" cy="30" r="6"/>
        <circle cx="86" cy="21" r="6"/><circle cx="72" cy="21" r="6"/>
      </g>
      <path d="M60,72 C46,62 40,53 40,45 C40,39 45,35 51,35 C55,35 58,37 60,41 C62,37 65,35 69,35 C75,35 80,39 80,45 C80,53 74,62 60,72 Z" fill="#F9BDD5" stroke="#4F3D39" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'lace-doily',
    name: 'Lace Doily',
    category: 'coquette',
    defaultSize: 28,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g transform="translate(60,60)" stroke="#4F3D39" stroke-width="2">
        <g fill="#FFF7FA">
          <circle cx="0" cy="-44" r="10"/><circle cx="22" cy="-38" r="10"/>
          <circle cx="38" cy="-22" r="10"/><circle cx="44" cy="0" r="10"/>
          <circle cx="38" cy="22" r="10"/><circle cx="22" cy="38" r="10"/>
          <circle cx="0" cy="44" r="10"/><circle cx="-22" cy="38" r="10"/>
          <circle cx="-38" cy="22" r="10"/><circle cx="-44" cy="0" r="10"/>
          <circle cx="-38" cy="-22" r="10"/><circle cx="-22" cy="-38" r="10"/>
        </g>
        <circle cx="0" cy="0" r="40" fill="#FFF7FA"/>
        <circle cx="0" cy="0" r="31" fill="none" stroke-dasharray="4 4"/>
        <circle cx="0" cy="0" r="20" fill="#FCE0EB"/>
        <circle cx="0" cy="0" r="10" fill="#FFF7FA"/>
      </g>
    </svg>`,
  },
  {
    id: 'dainty-teacup',
    name: 'Dainty Teacup',
    category: 'coquette',
    defaultSize: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g stroke="#4F3D39" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M48,32 C44,24 52,20 48,14" fill="none" stroke="#F9BDD5" stroke-width="2.8"/>
        <path d="M62,30 C58,22 66,18 62,11" fill="none" stroke="#F9BDD5" stroke-width="2.8"/>
        <ellipse cx="56" cy="92" rx="40" ry="11" fill="#FCE0EB"/>
        <path d="M84,54 C100,54 102,74 82,76" fill="none" stroke-width="4.5"/>
        <path d="M26,46 L86,46 C86,76 74,90 56,90 C38,90 26,76 26,46 Z" fill="#FFF7FA"/>
        <ellipse cx="56" cy="46" rx="30" ry="7" fill="#F9BDD5"/>
        <path d="M56,74 C50,69 47,65 47,61 C47,58 50,56 52.5,56 C54,56 55.3,57 56,58.5 C56.7,57 58,56 59.5,56 C62,56 65,58 65,61 C65,65 62,69 56,74 Z" fill="#F9BDD5" stroke-width="2"/>
      </g>
    </svg>`,
  },

  // --- Y2K SCRAPBOOK ---
  {
    id: 'sparkle-stars',
    name: 'Sparkle Stars',
    category: 'y2k',
    defaultSize: 20,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g stroke="#4F3D39" stroke-width="2.6" stroke-linejoin="round">
        <path d="M48,14 C51,38 58,45 82,48 C58,51 51,58 48,82 C45,58 38,51 14,48 C38,45 45,38 48,14 Z" fill="#C8EAFA"/>
        <path d="M88,60 C90,74 94,78 108,80 C94,82 90,86 88,100 C86,86 82,82 68,80 C82,78 86,74 88,60 Z" fill="#F9BDD5"/>
        <path d="M28,78 C29,87 32,90 41,91 C32,92 29,95 28,104 C27,95 24,92 15,91 C24,90 27,87 28,78 Z" fill="#FFF7FA"/>
      </g>
    </svg>`,
  },
  {
    id: 'sewing-button',
    name: 'Pastel Button',
    category: 'y2k',
    defaultSize: 18,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g stroke="#4F3D39" stroke-width="2.8">
        <circle cx="60" cy="60" r="46" fill="#C8EAFA"/>
        <circle cx="60" cy="60" r="35" fill="#8CCCE3"/>
        <circle cx="48" cy="48" r="5" fill="#FFF7FA"/>
        <circle cx="72" cy="48" r="5" fill="#FFF7FA"/>
        <circle cx="48" cy="72" r="5" fill="#FFF7FA"/>
        <circle cx="72" cy="72" r="5" fill="#FFF7FA"/>
        <line x1="48" y1="48" x2="72" y2="72" stroke="#FCE0EB" stroke-width="4" stroke-linecap="round"/>
        <line x1="72" y1="48" x2="48" y2="72" stroke="#FFF7FA" stroke-width="4" stroke-linecap="round"/>
      </g>
    </svg>`,
  },
  {
    id: 'paper-airplane',
    name: 'Paper Airplane',
    category: 'y2k',
    defaultSize: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g stroke="#4F3D39" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12,96 C24,94 30,84 40,78" fill="none" stroke-dasharray="5 5"/>
        <polygon points="104,18 22,52 54,66" fill="#FFF7FA"/>
        <polygon points="104,18 54,66 72,94" fill="#C8EAFA"/>
        <polygon points="54,66 56,88 68,78" fill="#8CCCE3"/>
      </g>
    </svg>`,
  },
  {
    id: 'mini-chess',
    name: 'Mini Chess Piece',
    category: 'y2k',
    defaultSize: 18,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g stroke="#4F3D39" stroke-width="2.6" stroke-linejoin="round">
        <circle cx="60" cy="20" r="6" fill="#F9BDD5"/>
        <path d="M36,36 L44,24 L52,34 L60,24 L68,34 L76,24 L84,36 L78,48 L42,48 Z" fill="#FFF7FA"/>
        <rect x="42" y="48" width="36" height="8" rx="4" fill="#FCE0EB"/>
        <path d="M46,56 C46,72 38,84 34,92 L86,92 C82,84 74,72 74,56 Z" fill="#FFF7FA"/>
        <rect x="28" y="92" width="64" height="12" rx="5" fill="#F9BDD5"/>
      </g>
    </svg>`,
  },
  {
    id: 'checkered-heart',
    name: 'Checkered Heart',
    category: 'y2k',
    defaultSize: 21,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <clipPath id="chkHeartClip">
          <path d="M60,102 C28,80 14,60 14,40 C14,24 27,14 41,14 C50,14 56,19 60,27 C64,19 70,14 79,14 C93,14 106,24 106,40 C106,60 92,80 60,102 Z"/>
        </clipPath>
      </defs>
      <g clip-path="url(#chkHeartClip)">
        <rect x="0" y="0" width="120" height="120" fill="#FFF7FA"/>
        <rect x="10" y="10" width="20" height="20" fill="#F9BDD5"/>
        <rect x="50" y="10" width="20" height="20" fill="#F9BDD5"/>
        <rect x="90" y="10" width="20" height="20" fill="#F9BDD5"/>
        <rect x="30" y="30" width="20" height="20" fill="#F9BDD5"/>
        <rect x="70" y="30" width="20" height="20" fill="#F9BDD5"/>
        <rect x="10" y="50" width="20" height="20" fill="#F9BDD5"/>
        <rect x="50" y="50" width="20" height="20" fill="#F9BDD5"/>
        <rect x="90" y="50" width="20" height="20" fill="#F9BDD5"/>
        <rect x="30" y="70" width="20" height="20" fill="#F9BDD5"/>
        <rect x="70" y="70" width="20" height="20" fill="#F9BDD5"/>
        <rect x="50" y="90" width="20" height="20" fill="#F9BDD5"/>
      </g>
      <path d="M60,102 C28,80 14,60 14,40 C14,24 27,14 41,14 C50,14 56,19 60,27 C64,19 70,14 79,14 C93,14 106,24 106,40 C106,60 92,80 60,102 Z" fill="none" stroke="#4F3D39" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'starburst-badge',
    name: 'Iconic Starburst',
    category: 'y2k',
    defaultSize: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <polygon
        points="60,6 70,22 89,14 90,33 110,36 101,54 115,67 98,77 104,96 85,96 81,114 64,104 51,115 43,98 24,102 26,83 8,77 20,62 9,46 27,40 26,21 45,25"
        fill="#FCE0EB" stroke="#4F3D39" stroke-width="2.6" stroke-linejoin="round"
      />
      <circle cx="60" cy="60" r="32" fill="#C8EAFA" stroke="#4F3D39" stroke-width="2"/>
      <text x="60" y="57" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="16" fill="#4F3D39">ICONIC</text>
      <text x="60" y="72" text-anchor="middle" font-family="monospace" font-weight="700" font-size="9.5" fill="#4F3D39">★ 100% ★</text>
    </svg>`,
  },

  // --- VINTAGE FILM ---
  {
    id: 'airmail-stamp',
    name: 'Air-Mail Stamp',
    category: 'vintage',
    defaultSize: 25,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect x="10" y="20" width="100" height="80" rx="4" fill="#FFF7FA" stroke="#4F3D39" stroke-width="2.6" stroke-dasharray="6 4"/>
      <rect x="18" y="28" width="84" height="64" fill="#C8EAFA" stroke="#4F3D39" stroke-width="2"/>
      <rect x="24" y="34" width="72" height="16" fill="#F9BDD5" stroke="#4F3D39" stroke-width="1.6"/>
      <text x="60" y="45" text-anchor="middle" font-family="monospace" font-weight="700" font-size="10" fill="#4F3D39">PAR AVION</text>
      <text x="60" y="68" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="16" fill="#4F3D39">AIR MAIL</text>
      <text x="60" y="84" text-anchor="middle" font-family="monospace" font-size="9" fill="#4F3D39">POSTAGE • 26¢</text>
    </svg>`,
  },
  {
    id: 'film-sprockets',
    name: '35mm Sprockets',
    category: 'vintage',
    defaultSize: 28,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect x="10" y="34" width="100" height="52" rx="4" fill="#4F3D39"/>
      <g fill="#FFF7FA">
        <rect x="17" y="40" width="10" height="8" rx="1.5"/>
        <rect x="35" y="40" width="10" height="8" rx="1.5"/>
        <rect x="53" y="40" width="10" height="8" rx="1.5"/>
        <rect x="71" y="40" width="10" height="8" rx="1.5"/>
        <rect x="89" y="40" width="10" height="8" rx="1.5"/>
        <rect x="17" y="72" width="10" height="8" rx="1.5"/>
        <rect x="35" y="72" width="10" height="8" rx="1.5"/>
        <rect x="53" y="72" width="10" height="8" rx="1.5"/>
        <rect x="71" y="72" width="10" height="8" rx="1.5"/>
        <rect x="89" y="72" width="10" height="8" rx="1.5"/>
      </g>
      <text x="60" y="64" text-anchor="middle" font-family="monospace" font-weight="700" font-size="11" fill="#FCE0EB">35MM • ISO 400</text>
    </svg>`,
  },
  {
    id: 'rec-viewfinder',
    name: 'REC Viewfinder',
    category: 'vintage',
    defaultSize: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g fill="none" stroke="#4F3D39" stroke-width="3" stroke-linecap="round">
        <polyline points="12,38 12,24 28,24"/>
        <polyline points="92,24 108,24 108,38"/>
        <polyline points="12,82 12,96 28,96"/>
        <polyline points="92,96 108,96 108,82"/>
      </g>
      <rect x="22" y="40" width="76" height="40" rx="6" fill="#FFF7FA" stroke="#4F3D39" stroke-width="2.4"/>
      <circle cx="38" cy="60" r="7" fill="#D94F5C" stroke="#4F3D39" stroke-width="2"/>
      <text x="52" y="66" font-family="monospace" font-weight="700" font-size="18" fill="#4F3D39">REC</text>
    </svg>`,
  },
  {
    id: 'kodak-frame-num',
    name: 'Film Frame No.',
    category: 'vintage',
    defaultSize: 26,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect x="8" y="38" width="104" height="44" rx="4" fill="#4F3D39"/>
      <rect x="12" y="42" width="96" height="36" rx="2" fill="none" stroke="#F9BDD5" stroke-width="1.5" stroke-dasharray="3 3"/>
      <text x="60" y="58" text-anchor="middle" font-family="monospace" font-weight="700" font-size="12" fill="#FCE0EB">PORTRA 400</text>
      <text x="60" y="72" text-anchor="middle" font-family="monospace" font-weight="700" font-size="11" fill="#C8EAFA">◄ 24A • 25 ►</text>
    </svg>`,
  },
  {
    id: 'barcode-strip',
    name: 'Booth Barcode',
    category: 'vintage',
    defaultSize: 26,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect x="10" y="28" width="100" height="64" rx="4" fill="#FFF7FA" stroke="#4F3D39" stroke-width="2.4"/>
      <g fill="#4F3D39">
        <rect x="20" y="38" width="4" height="34"/><rect x="27" y="38" width="2" height="34"/>
        <rect x="33" y="38" width="6" height="34"/><rect x="43" y="38" width="2" height="34"/>
        <rect x="48" y="38" width="5" height="34"/><rect x="57" y="38" width="3" height="34"/>
        <rect x="64" y="38" width="6" height="34"/><rect x="74" y="38" width="2" height="34"/>
        <rect x="79" y="38" width="5" height="34"/><rect x="88" y="38" width="3" height="34"/>
        <rect x="95" y="38" width="5" height="34"/>
      </g>
      <text x="60" y="84" text-anchor="middle" font-family="monospace" font-weight="700" font-size="9.5" fill="#4F3D39">04-2026-ATELIER</text>
    </svg>`,
  },
  {
    id: 'masking-tape',
    name: 'Washi Tape',
    category: 'vintage',
    defaultSize: 28,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <g transform="rotate(-12 60 60)">
        <polygon
          points="10,42 18,46 12,53 18,60 12,68 18,74 10,78 110,78 102,73 108,66 102,60 108,52 102,46 110,42"
          fill="#FCE0EB" fill-opacity="0.92" stroke="#4F3D39" stroke-width="2.2" stroke-linejoin="round"
        />
        <line x1="28" y1="43" x2="22" y2="77" stroke="#F9BDD5" stroke-width="5"/>
        <line x1="48" y1="43" x2="42" y2="77" stroke="#C8EAFA" stroke-width="5"/>
        <line x1="68" y1="43" x2="62" y2="77" stroke="#F9BDD5" stroke-width="5"/>
        <line x1="88" y1="43" x2="82" y2="77" stroke="#C8EAFA" stroke-width="5"/>
      </g>
    </svg>`,
  },
];

function StickerSvg({ svg, className = 'w-full h-full' }) {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

// =============================================================================
// 3. SHARED CONSTANTS & CANVAS UTILITIES
// =============================================================================
const FILTERS = {
  normal: {
    id: 'normal',
    label: 'Normal (Warm Film)',
    shortLabel: 'Warm Film',
    css: 'contrast(1.05) saturate(1.08) sepia(0.08)',
  },
  bw: {
    id: 'bw',
    label: 'Black & White (High-Contrast Vintage)',
    shortLabel: 'B&W Vintage',
    css: 'grayscale(100%) contrast(1.25)',
  },
};

const LAYOUTS = {
  strip3: {
    id: 'strip3',
    label: '3-Pose Strip',
    count: 3,
    aspect: 4 / 3,
    captureW: 960,
    captureH: 720,
    width: 360,
    padding: 20,
    gap: 14,
    footerHeight: 118,
    cols: 1,
  },
  strip4: {
    id: 'strip4',
    label: '4-Pose Strip',
    count: 4,
    aspect: 320 / 216,
    captureW: 960,
    captureH: 648,
    width: 360,
    padding: 20,
    gap: 12,
    footerHeight: 114,
    cols: 1,
  },
  grid2x2: {
    id: 'grid2x2',
    label: '2×2 Polaroid Grid',
    count: 4,
    aspect: 1,
    captureW: 720,
    captureH: 720,
    width: 480,
    padding: 22,
    gap: 14,
    footerHeight: 124,
    cols: 2,
  },
};

const FRAME_SWATCHES = [
  { id: 'cream', label: 'Cream', hex: '#FFF7FA', textHex: '#4F3D39', mutedHex: '#7A635D' },
  { id: 'blush', label: 'Blush Pink', hex: '#FCE0EB', textHex: '#4F3D39', mutedHex: '#7A635D' },
  { id: 'ice', label: 'Ice Blue', hex: '#C8EAFA', textHex: '#4F3D39', mutedHex: '#5E6E77' },
  { id: 'espresso', label: 'Espresso', hex: '#4F3D39', textHex: '#FFF7FA', mutedHex: '#FCE0EB' },
];

function drawImageCover(ctx, source, x, y, w, h) {
  const srcW = source.videoWidth || source.naturalWidth || source.width;
  const srcH = source.videoHeight || source.naturalHeight || source.height;
  if (!srcW || !srcH) return;

  const srcRatio = srcW / srcH;
  const dstRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = srcW;
  let sh = srcH;

  if (srcRatio > dstRatio) {
    sw = srcH * dstRatio;
    sx = (srcW - sw) / 2;
  } else {
    sh = srcW / dstRatio;
    sy = (srcH - sh) / 2;
  }

  ctx.drawImage(source, sx, sy, sw, sh, x, y, w, h);
}

// Generate charming editorial demo frames when testing without a webcam
function generateDemoFrames(layoutConfig, filterCss) {
  const themes = [
    { bg: '#FCE0EB', accent: '#F9BDD5', badge: 'POSE 01', caption: 'Soft Launch', motif: 'heart' },
    { bg: '#C8EAFA', accent: '#8CCCE3', badge: 'POSE 02', caption: 'Runway Glance', motif: 'star' },
    { bg: '#FFF7FA', accent: '#F9BDD5', badge: 'POSE 03', caption: 'Candid Laugh', motif: 'flower' },
    { bg: '#FCE0EB', accent: '#C8EAFA', badge: 'POSE 04', caption: 'Finale Frame', motif: 'bow' },
  ];

  return Array.from({ length: layoutConfig.count }).map((_, idx) => {
    const t = themes[idx % themes.length];
    const canvas = document.createElement('canvas');
    canvas.width = layoutConfig.captureW;
    canvas.height = layoutConfig.captureH;
    const ctx = canvas.getContext('2d');

    ctx.save();
    ctx.filter = filterCss;

    // Background fill + subtle editorial grid
    ctx.fillStyle = t.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(79, 61, 57, 0.12)';
    ctx.lineWidth = 2;
    for (let x = 40; x < canvas.width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 40; y < canvas.height; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Center portrait silhouette medallion
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = Math.min(canvas.width, canvas.height) * 0.3;

    ctx.fillStyle = '#FFF7FA';
    ctx.strokeStyle = '#4F3D39';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy - 12, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner accent circle
    ctx.fillStyle = t.accent;
    ctx.beginPath();
    ctx.arc(cx, cy - 12, r * 0.78, 0, Math.PI * 2);
    ctx.fill();

    // Cute minimalist editorial smile illustration
    ctx.fillStyle = '#4F3D39';
    ctx.beginPath();
    ctx.arc(cx - r * 0.24, cy - 24, 9, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.24, cy - 24, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#4F3D39';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy - 6, r * 0.24, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();

    // Top-left pose tag
    ctx.fillStyle = '#FFF7FA';
    ctx.strokeStyle = '#4F3D39';
    ctx.lineWidth = 3;
    ctx.fillRect(34, 30, 146, 46);
    ctx.strokeRect(34, 30, 146, 46);

    ctx.fillStyle = '#4F3D39';
    ctx.font = '700 22px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.badge, 107, 54);

    // Bottom editorial caption
    ctx.font = 'italic 700 44px Georgia, serif';
    ctx.fillText(t.caption, cx, canvas.height - 62);

    ctx.restore();
    return canvas.toDataURL('image/jpeg', 0.94);
  });
}

// Synthesized Web Audio API mechanical shutter + countdown ticks
function createSoundEngine() {
  let ctx = null;

  const ensureContext = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };

  return {
    unlock() {
      ensureContext();
    },
    playTick(finalTick = false) {
      const audio = ensureContext();
      if (!audio) return;
      const now = audio.currentTime;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(finalTick ? 880 : 620, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    },
    playShutter() {
      const audio = ensureContext();
      if (!audio) return;
      const now = audio.currentTime;

      const bufferSize = Math.floor(audio.sampleRate * 0.11);
      const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audio.sampleRate * 0.025));
      }

      const noise = audio.createBufferSource();
      noise.buffer = buffer;

      const bandpass = audio.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(1900, now);
      bandpass.Q.setValueAtTime(1.1, now);

      const noiseGain = audio.createGain();
      noiseGain.gain.setValueAtTime(0.45, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      noise.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(audio.destination);
      noise.start(now);

      const clickOsc = audio.createOscillator();
      const clickGain = audio.createGain();
      clickOsc.type = 'sine';
      clickOsc.frequency.setValueAtTime(340, now);
      clickOsc.frequency.exponentialRampToValueAtTime(75, now + 0.045);
      clickGain.gain.setValueAtTime(0.28, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      clickOsc.connect(clickGain);
      clickGain.connect(audio.destination);
      clickOsc.start(now);
      clickOsc.stop(now + 0.055);
    },
  };
}

function computeStripGeometry(layoutKey) {
  const cfg = LAYOUTS[layoutKey];
  const { width, padding, gap, footerHeight, cols, count, aspect } = cfg;
  const innerWidth = width - padding * 2;
  const photoW = (innerWidth - gap * (cols - 1)) / cols;
  const photoH = Math.round(photoW / aspect);
  const rows = Math.ceil(count / cols);
  const photosBlockH = rows * photoH + (rows - 1) * gap;
  const height = padding + photosBlockH + footerHeight;

  const rects = [];
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    rects.push({
      x: padding + col * (photoW + gap),
      y: padding + row * (photoH + gap),
      w: photoW,
      h: photoH,
    });
  }

  return {
    width,
    height,
    padding,
    gap,
    footerHeight,
    footerTop: padding + photosBlockH,
    rects,
  };
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function loadSvgAsImage(svgString, pixelSize = 420) {
  return new Promise((resolve, reject) => {
    const sizedSvg = svgString.replace('<svg ', `<svg width="${pixelSize}" height="${pixelSize}" `);
    const blob = new Blob([sizedSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

// =============================================================================
// 4. PHASE 1 COMPONENT: CameraBooth
// =============================================================================
function CameraBooth({
  selectedLayout,
  onSelectLayout,
  selectedFilter,
  onSelectFilter,
  onComplete,
}) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);
  const abortRef = useRef(false);
  const soundRef = useRef(null);

  const [cameraStatus, setCameraStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [inputMode, setInputMode] = useState('camera');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [isCapturing, setIsCapturing] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [currentShotIndex, setCurrentShotIndex] = useState(0);
  const [capturedFrames, setCapturedFrames] = useState([]);
  const [showFlash, setShowFlash] = useState(false);

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const layoutConfig = LAYOUTS[selectedLayout];
  const filterConfig = FILTERS[selectedFilter];

  if (!soundRef.current) {
    soundRef.current = createSoundEngine();
  }

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const initCamera = useCallback(async () => {
    stopCamera();
    setCameraStatus('loading');
    setErrorMessage('');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus('denied');
      setErrorMessage('Camera access is not available in this preview. Use Upload Photos or Try Demo Strip below.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setCameraStatus('ready');
    } catch (err) {
      setCameraStatus('denied');
      setErrorMessage(
        err?.name === 'NotAllowedError'
          ? 'Camera permission was blocked or denied. You can upload photos or try a demo strip right away.'
          : 'No webcam detected. Switch to Upload Photos or try a demo strip to explore the Sticker Studio.'
      );
    }
  }, [stopCamera]);

  useEffect(() => {
    if (inputMode !== 'camera') {
      stopCamera();
      return;
    }

    initCamera();
    return () => {
      abortRef.current = true;
      stopCamera();
    };
  }, [inputMode, initCamera, stopCamera]);

  const latestFilterRef = useRef(filterConfig.css);
  useEffect(() => {
    latestFilterRef.current = filterConfig.css;
  }, [filterConfig.css]);

  const captureFrameFromVideo = useCallback((activeFilterCss, targetW, targetH) => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return null;

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');

    ctx.save();
    ctx.filter = activeFilterCss;
    ctx.translate(targetW, 0);
    ctx.scale(-1, 1);
    drawImageCover(ctx, video, 0, 0, targetW, targetH);
    ctx.restore();

    return canvas.toDataURL('image/jpeg', 0.94);
  }, []);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleStartBooth = async () => {
    if (isCapturing || cameraStatus !== 'ready') return;
    if (soundEnabled) soundRef.current.unlock();

    abortRef.current = false;
    setIsCapturing(true);
    setCapturedFrames([]);

    const total = layoutConfig.count;
    const frames = [];

    for (let i = 0; i < total; i++) {
      if (abortRef.current) break;
      setCurrentShotIndex(i + 1);

      for (let count = 3; count >= 1; count--) {
        if (abortRef.current) break;
        setCountdown(count);
        if (soundEnabled) soundRef.current.playTick(count === 1);
        await sleep(900);
      }

      if (abortRef.current) break;
      setCountdown(null);

      setShowFlash(true);
      if (soundEnabled) soundRef.current.playShutter();

      const frameUrl = captureFrameFromVideo(
        latestFilterRef.current,
        layoutConfig.captureW,
        layoutConfig.captureH
      );

      if (frameUrl) {
        frames.push(frameUrl);
        setCapturedFrames([...frames]);
      }

      await sleep(360);
      setShowFlash(false);

      if (i < total - 1 && !abortRef.current) {
        await sleep(550);
      }
    }

    setIsCapturing(false);
    setCountdown(null);

    if (!abortRef.current && frames.length === total) {
      stopCamera();
      onComplete(frames);
    }
  };

  const handleCancelBooth = () => {
    abortRef.current = true;
    setIsCapturing(false);
    setCountdown(null);
    setCapturedFrames([]);
  };

  const handleTryDemoStrip = () => {
    if (soundEnabled) {
      soundRef.current.unlock();
      soundRef.current.playShutter();
    }
    const demoFrames = generateDemoFrames(layoutConfig, filterConfig.css);
    stopCamera();
    onComplete(demoFrames);
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;

    const remainingSlots = layoutConfig.count - uploadedFiles.length;
    const toRead = files.slice(0, Math.max(remainingSlots, 0));

    toRead.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedFiles((prev) => {
          if (prev.length >= layoutConfig.count) return prev;
          return [...prev, reader.result];
        });
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const removeUploadedFile = (idx) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleDevelopUploaded = async () => {
    if (uploadedFiles.length !== layoutConfig.count) return;

    const bakedFrames = await Promise.all(
      uploadedFiles.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              const canvas = document.createElement('canvas');
              canvas.width = layoutConfig.captureW;
              canvas.height = layoutConfig.captureH;
              const ctx = canvas.getContext('2d');
              ctx.save();
              ctx.filter = filterConfig.css;
              drawImageCover(ctx, img, 0, 0, canvas.width, canvas.height);
              ctx.restore();
              resolve(canvas.toDataURL('image/jpeg', 0.94));
            };
            img.src = src;
          })
      )
    );

    stopCamera();
    onComplete(bakedFrames);
  };

  useEffect(() => {
    setUploadedFiles((prev) => prev.slice(0, layoutConfig.count));
  }, [layoutConfig.count]);

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
      {/* LEFT: Live Viewfinder or Upload Tray */}
      <div className="lg:col-span-8">
        <div className="booth-card overflow-hidden bg-[#FCE0EB] p-3 sm:p-4">
          {/* Booth Top Bar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4F3D39] bg-[#C8EAFA] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#4F3D39]">
                <span className="h-2 w-2 rounded-full bg-[#4F3D39]" />
                Booth No. 04
              </span>
              <span className="rounded-full border border-[#4F3D39] bg-[#FFF7FA] px-3 py-1 text-xs font-semibold">
                {filterConfig.shortLabel}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                disabled={isCapturing}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#4F3D39] bg-[#FFF7FA] shadow-[2px_2px_0px_#4F3D39] transition hover:bg-[#C8EAFA] disabled:opacity-50"
                title={soundEnabled ? 'Mute shutter click' : 'Unmute shutter click'}
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              <div className="inline-flex rounded-lg border border-[#4F3D39] bg-[#FFF7FA] p-0.5 shadow-[2px_2px_0px_#4F3D39]">
                <button
                  type="button"
                  disabled={isCapturing}
                  onClick={() => setInputMode('camera')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    inputMode === 'camera' ? 'bg-[#F9BDD5] text-[#4F3D39]' : 'hover:bg-[#FCE0EB]'
                  }`}
                >
                  <Camera className="h-3.5 w-3.5" />
                  Live Cam
                </button>
                <button
                  type="button"
                  disabled={isCapturing}
                  onClick={() => setInputMode('upload')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                    inputMode === 'upload' ? 'bg-[#C8EAFA] text-[#4F3D39]' : 'hover:bg-[#FCE0EB]'
                  }`}
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload Photos
                </button>
              </div>
            </div>
          </div>

          {/* Main Stage */}
          {inputMode === 'camera' ? (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-[#4F3D39] bg-[#FFF7FA]">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ filter: filterConfig.css }}
                className={`h-full w-full scale-x-[-1] object-cover transition-[filter] duration-200 ${
                  cameraStatus === 'ready' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Viewfinder Corner Brackets */}
              {cameraStatus === 'ready' && (
                <div className="pointer-events-none absolute inset-4">
                  <div className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#FFF7FA]" />
                  <div className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#FFF7FA]" />
                  <div className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#FFF7FA]" />
                  <div className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#FFF7FA]" />
                </div>
              )}

              {/* Loading State */}
              {cameraStatus === 'loading' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#4F3D39] bg-[#C8EAFA] shadow-[2px_2px_0px_#4F3D39]">
                    <Aperture className="h-6 w-6 animate-spin" />
                  </div>
                  <p className="font-editorial text-2xl italic font-semibold">
                    Warming up the lens…
                  </p>
                  <p className="max-w-xs text-xs text-[#4F3D39]/75">
                    Allow camera access in your browser prompt, or use Upload Photos / Demo Strip.
                  </p>
                </div>
              )}

              {/* Permission Denied / Fallback State */}
              {cameraStatus === 'denied' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#FFF7FA] p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#4F3D39] bg-[#F9BDD5] shadow-[2px_2px_0px_#4F3D39]">
                    <AlertCircle className="h-6 w-6" />
                  </div>
                  <div className="max-w-sm space-y-1">
                    <h3 className="font-editorial text-2xl italic font-bold">
                      Camera Unavailable
                    </h3>
                    <p className="text-sm text-[#4F3D39]/80">{errorMessage}</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={initCamera}
                      className="booth-btn bg-[#FFF7FA] hover:bg-[#FCE0EB]"
                    >
                      <Camera className="h-4 w-4" />
                      Retry Webcam
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputMode('upload')}
                      className="booth-btn bg-[#C8EAFA] hover:bg-[#8CCCE3]"
                    >
                      <Upload className="h-4 w-4" />
                      Upload Photos
                    </button>
                    <button
                      type="button"
                      onClick={handleTryDemoStrip}
                      className="booth-btn bg-[#F9BDD5] hover:bg-[#FCE0EB]"
                    >
                      <Wand2 className="h-4 w-4" />
                      Try Demo Strip
                    </button>
                  </div>
                </div>
              )}

              {/* Live Capture Progress Pill */}
              {isCapturing && (
                <div className="absolute left-4 top-4 rounded-full border border-[#4F3D39] bg-[#FFF7FA] px-3.5 py-1 text-xs font-bold shadow-[2px_2px_0px_#4F3D39]">
                  Pose {currentShotIndex} of {layoutConfig.count}
                </div>
              )}

              {/* 3-2-1 Countdown Overlay */}
              {countdown !== null && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div
                    key={`${currentShotIndex}-${countdown}`}
                    className="animate-pop-tick flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#4F3D39] bg-[#FFF7FA]/95 font-editorial text-7xl italic font-bold text-[#4F3D39] shadow-[4px_4px_0px_#4F3D39]"
                  >
                    {countdown}
                  </div>
                </div>
              )}

              {/* Shutter Flash Overlay */}
              {showFlash && (
                <div className="animate-booth-flash pointer-events-none absolute inset-0 bg-white" />
              )}
            </div>
          ) : (
            /* Upload Photos Fallback Stage */
            <div className="flex aspect-[4/3] w-full flex-col justify-between rounded-xl border-2 border-dashed border-[#4F3D39] bg-[#FFF7FA] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-editorial text-2xl italic font-bold">
                    Upload Your {layoutConfig.count} Poses
                  </h3>
                  <p className="text-xs text-[#4F3D39]/75">
                    Selected filter ({filterConfig.shortLabel}) will be baked onto every frame.
                  </p>
                </div>
                <span className="rounded-full border border-[#4F3D39] bg-[#C8EAFA] px-3 py-1 text-xs font-bold">
                  {uploadedFiles.length} / {layoutConfig.count} ready
                </span>
              </div>

              <div className="my-4 grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                {Array.from({ length: layoutConfig.count }).map((_, idx) => {
                  const preview = uploadedFiles[idx];
                  return (
                    <div
                      key={idx}
                      className="relative flex items-center justify-center overflow-hidden rounded-xl border border-[#4F3D39] bg-[#FCE0EB]/55"
                    >
                      {preview ? (
                        <>
                          <img
                            src={preview}
                            alt={`Pose ${idx + 1}`}
                            style={{ filter: filterConfig.css }}
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeUploadedFile(idx)}
                            className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#4F3D39] bg-[#FFF7FA] shadow-[1px_1px_0px_#4F3D39] hover:bg-[#F9BDD5]"
                            aria-label="Remove photo"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-2 text-center text-xs font-medium text-[#4F3D39]/70 transition hover:bg-[#FCE0EB]"
                        >
                          <ImagePlus className="h-5 w-5" />
                          <span>Pose {idx + 1}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadedFiles.length >= layoutConfig.count}
                    className="booth-btn bg-[#FFF7FA] hover:bg-[#FCE0EB]"
                  >
                    <Upload className="h-4 w-4" />
                    Select Images
                  </button>
                  <button
                    type="button"
                    onClick={handleTryDemoStrip}
                    className="booth-btn bg-[#C8EAFA] hover:bg-[#8CCCE3]"
                  >
                    <Wand2 className="h-4 w-4" />
                    Try Demo Strip
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleDevelopUploaded}
                  disabled={uploadedFiles.length !== layoutConfig.count}
                  className="booth-btn bg-[#F9BDD5] hover:bg-[#FCE0EB]"
                >
                  <Sparkles className="h-4 w-4" />
                  Develop ({uploadedFiles.length}/{layoutConfig.count})
                </button>
              </div>
            </div>
          )}

          {/* Live Filmstrip Progress Tray */}
          {capturedFrames.length > 0 && (
            <div className="mt-3 flex items-center gap-2 overflow-x-auto rounded-xl border border-[#4F3D39] bg-[#FFF7FA] p-2">
              {Array.from({ length: layoutConfig.count }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-[#4F3D39] bg-[#FCE0EB]/50"
                >
                  {capturedFrames[idx] ? (
                    <img
                      src={capturedFrames[idx]}
                      alt={`Captured ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[11px] font-semibold text-[#4F3D39]/50">
                      #{idx + 1}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Booth Controls */}
      <div className="flex flex-col gap-5 lg:col-span-4">
        {/* Filter Toggle Card */}
        <div className="booth-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4F3D39]/80">
              <Film className="h-4 w-4" />
              Film Stock Filter
            </span>
            <span className="rounded-md border border-[#4F3D39] bg-[#C8EAFA] px-2 py-0.5 text-[11px] font-bold">
              Live + Baked
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {Object.values(FILTERS).map((filter) => {
              const active = selectedFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onSelectFilter(filter.id)}
                  className={`flex items-center justify-between rounded-xl border border-[#4F3D39] px-3.5 py-3 text-left transition ${
                    active
                      ? 'bg-[#F9BDD5] shadow-[3px_3px_0px_#4F3D39]'
                      : 'bg-[#FFF7FA] hover:bg-[#FCE0EB]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold">{filter.label}</div>
                    <div className="text-[11px] text-[#4F3D39]/75">
                      {filter.id === 'normal'
                        ? 'Warm editorial tint with soft highlights'
                        : 'Crisp monochrome darkroom contrast'}
                    </div>
                  </div>
                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#4F3D39] ${
                      active ? 'bg-[#4F3D39] text-[#FFF7FA]' : 'bg-[#FFF7FA]'
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Layout Selector Card */}
        <div className="booth-card p-5">
          <div className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4F3D39]/80">
            <LayoutGrid className="h-4 w-4" />
            Print Layout
          </div>

          <div className="grid grid-cols-3 gap-2">
            {Object.values(LAYOUTS).map((layout) => {
              const active = selectedLayout === layout.id;
              return (
                <button
                  key={layout.id}
                  type="button"
                  disabled={isCapturing}
                  onClick={() => onSelectLayout(layout.id)}
                  className={`flex flex-col items-center gap-2 rounded-xl border border-[#4F3D39] p-3 text-center transition disabled:opacity-50 ${
                    active
                      ? 'bg-[#C8EAFA] shadow-[3px_3px_0px_#4F3D39]'
                      : 'bg-[#FFF7FA] hover:bg-[#FCE0EB]'
                  }`}
                >
                  <div
                    className={`flex h-11 w-9 items-center justify-center rounded border border-[#4F3D39] bg-[#FFF7FA] p-1 ${
                      layout.id === 'grid2x2' ? 'grid grid-cols-2 gap-0.5' : 'flex-col gap-0.5'
                    }`}
                  >
                    {Array.from({ length: layout.count }).map((_, i) => (
                      <span
                        key={i}
                        className="block h-full w-full rounded-[1px] border border-[#4F3D39]/40 bg-[#F9BDD5]"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold leading-tight">{layout.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trigger Action Card */}
        <div className="booth-card bg-[#FCE0EB] p-5">
          <p className="mb-3 font-editorial text-xl italic font-semibold leading-snug">
            “Take a breath, strike {layoutConfig.count} poses, and let the booth develop your moment.”
          </p>

          <div className="flex flex-col gap-2.5">
            {inputMode === 'camera' ? (
              !isCapturing ? (
                <button
                  type="button"
                  onClick={handleStartBooth}
                  disabled={cameraStatus !== 'ready'}
                  className="booth-btn w-full bg-[#F9BDD5] py-3.5 text-base hover:bg-[#C8EAFA]"
                >
                  <Aperture className="h-5 w-5" />
                  Start Booth ({layoutConfig.count} Poses)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCancelBooth}
                  className="booth-btn w-full bg-[#FFF7FA] py-3.5 text-base hover:bg-[#FCE0EB]"
                >
                  <X className="h-5 w-5" />
                  Cancel Session
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={handleDevelopUploaded}
                disabled={uploadedFiles.length !== layoutConfig.count}
                className="booth-btn w-full bg-[#C8EAFA] py-3.5 text-base hover:bg-[#8CCCE3]"
              >
                <Sparkles className="h-5 w-5" />
                Develop Strip ({uploadedFiles.length}/{layoutConfig.count})
              </button>
            )}

            {!isCapturing && (
              <button
                type="button"
                onClick={handleTryDemoStrip}
                className="booth-btn w-full bg-[#FFF7FA] py-2 text-xs hover:bg-[#C8EAFA]"
              >
                <Wand2 className="h-3.5 w-3.5" />
                No Camera? Preview Sticker Studio with Demo Strip
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// 5. PHASE 2 & 3 COMPONENT: StripEditor (Commentary + Tabbed Sticker Studio)
// =============================================================================
function StripEditor({ frames, layoutKey, onRetake }) {
  const stripRef = useRef(null);

  const [quote, setQuote] = useState(() => getRandomCommentary());
  const [printQuote, setPrintQuote] = useState(true);

  const [frameId, setFrameId] = useState('cream');
  const [showDateStamp, setShowDateStamp] = useState(true);
  const dateStampLabel = "DEC '26";

  const [activeCategory, setActiveCategory] = useState('coquette');
  const [placedStickers, setPlacedStickers] = useState([]);
  const [selectedStickerId, setSelectedStickerId] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const dragStateRef = useRef(null);

  const geometry = useMemo(() => computeStripGeometry(layoutKey), [layoutKey]);
  const activeFrame = FRAME_SWATCHES.find((f) => f.id === frameId) || FRAME_SWATCHES[0];
  const selectedSticker = placedStickers.find((s) => s.uid === selectedStickerId) || null;
  const visibleStickers = useMemo(
    () => STICKERS.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  const handleAddSticker = (stickerDef) => {
    const offset = (placedStickers.length % 5) * 4;
    const newSticker = {
      uid: `${stickerDef.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      stickerId: stickerDef.id,
      name: stickerDef.name,
      svg: stickerDef.svg,
      x: Math.min(82, Math.max(18, 46 + offset - 8)),
      y: Math.min(84, Math.max(16, 28 + offset * 2.4)),
      sizePct: stickerDef.defaultSize || 22,
      scale: 1,
      rotation: 0,
    };
    setPlacedStickers((prev) => [...prev, newSticker]);
    setSelectedStickerId(newSticker.uid);
  };

  const updateSticker = (uid, patch) => {
    setPlacedStickers((prev) =>
      prev.map((item) => (item.uid === uid ? { ...item, ...patch } : item))
    );
  };

  const deleteSticker = (uid) => {
    setPlacedStickers((prev) => prev.filter((item) => item.uid !== uid));
    if (selectedStickerId === uid) setSelectedStickerId(null);
  };

  const bringStickerToFront = (uid) => {
    setPlacedStickers((prev) => {
      const target = prev.find((item) => item.uid === uid);
      if (!target) return prev;
      return [...prev.filter((item) => item.uid !== uid), target];
    });
  };

  const duplicateSticker = (uid) => {
    const target = placedStickers.find((item) => item.uid === uid);
    if (!target) return;
    const copy = {
      ...target,
      uid: `${target.stickerId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      x: Math.min(90, target.x + 6),
      y: Math.min(90, target.y + 4),
    };
    setPlacedStickers((prev) => [...prev, copy]);
    setSelectedStickerId(copy.uid);
  };

  // Smooth Pointer/Touch dragging
  const handleStickerPointerDown = (e, sticker) => {
    e.stopPropagation();
    setSelectedStickerId(sticker.uid);

    const rect = stripRef.current?.getBoundingClientRect();
    if (!rect) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      uid: sticker.uid,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: sticker.x,
      startY: sticker.y,
      rectW: rect.width,
      rectH: rect.height,
    };
  };

  const handleStickerPointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag) return;

    const dxPct = ((e.clientX - drag.startClientX) / drag.rectW) * 100;
    const dyPct = ((e.clientY - drag.startClientY) / drag.rectH) * 100;

    const nextX = Math.max(4, Math.min(96, drag.startX + dxPct));
    const nextY = Math.max(4, Math.min(96, drag.startY + dyPct));
    updateSticker(drag.uid, { x: nextX, y: nextY });
  };

  const handleStickerPointerUp = (e) => {
    if (dragStateRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
      dragStateRef.current = null;
    }
  };

  // High-DPI 3x PNG Canvas Export
  const handleDownloadPng = async () => {
    if (isExporting) return;
    setIsExporting(true);

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const EXPORT_SCALE = 3;
      const { width, height, rects, footerTop, footerHeight, padding } = geometry;

      const canvas = document.createElement('canvas');
      canvas.width = width * EXPORT_SCALE;
      canvas.height = height * EXPORT_SCALE;
      const ctx = canvas.getContext('2d');
      ctx.scale(EXPORT_SCALE, EXPORT_SCALE);

      // 1. Frame Background
      ctx.fillStyle = activeFrame.hex;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = activeFrame.id === 'espresso' ? '#FCE0EB' : '#4F3D39';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(1, 1, width - 2, height - 2);

      // 2. Photos
      const loadedPhotos = await Promise.all(frames.map((src) => loadImage(src)));
      loadedPhotos.forEach((img, idx) => {
        const box = rects[idx];
        if (!box) return;

        ctx.save();
        ctx.beginPath();
        ctx.rect(box.x, box.y, box.w, box.h);
        ctx.clip();
        drawImageCover(ctx, img, box.x, box.y, box.w, box.h);
        ctx.restore();

        ctx.strokeStyle =
          activeFrame.id === 'espresso' ? 'rgba(255,247,250,0.45)' : 'rgba(79,61,57,0.85)';
        ctx.lineWidth = 1;
        ctx.strokeRect(box.x, box.y, box.w, box.h);
      });

      // 3. Footer Typography (Quote + Brand + Date Stamp)
      const footerCenterX = width / 2;
      if (printQuote && quote.trim()) {
        ctx.fillStyle = activeFrame.textHex;
        ctx.font = 'italic 600 15px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';

        const wrappedLines = wrapCanvasText(ctx, `“${quote.trim()}”`, width - padding * 2 - 12);
        const startY = footerTop + 14;
        wrappedLines.forEach((line, i) => {
          ctx.fillText(line, footerCenterX, startY + i * 18);
        });
      }

      const baselineY = footerTop + footerHeight - 16;
      ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = activeFrame.mutedHex;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('ATELIER BOOTH • NO. 04', padding, baselineY);

      if (showDateStamp) {
        ctx.font = '700 11px monospace';
        ctx.fillStyle = activeFrame.id === 'espresso' ? '#F9BDD5' : '#4F3D39';
        ctx.textAlign = 'right';
        ctx.fillText(dateStampLabel, width - padding, baselineY);
      }

      // 4. Composite SVG Stickers
      for (const sticker of placedStickers) {
        const stickerImg = await loadSvgAsImage(sticker.svg, 420);
        const drawSize = (sticker.sizePct / 100) * width * sticker.scale;
        const cx = (sticker.x / 100) * width;
        const cy = (sticker.y / 100) * height;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((sticker.rotation * Math.PI) / 180);
        ctx.drawImage(stickerImg, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        ctx.restore();
      }

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `atelier-booth-${layoutKey}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-7 lg:grid-cols-12">
      {/* LEFT COLUMN: Developing Photobooth Strip */}
      <div className="flex flex-col items-center lg:col-span-5">
        {/* Dispenser Slot */}
        <div className="mb-1 flex w-full max-w-[380px] flex-col items-center">
          <div className="flex w-full items-center justify-between rounded-t-2xl border border-b-0 border-[#4F3D39] bg-[#FCE0EB] px-4 py-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#4F3D39]">
              Print Dispenser
            </span>
            <span className="rounded-full border border-[#4F3D39] bg-[#C8EAFA] px-2 py-0.5 text-[10px] font-bold">
              Drag Stickers Freely
            </span>
          </div>
          <div className="h-3.5 w-full rounded-b-lg border border-[#4F3D39] bg-[#4F3D39] shadow-[3px_3px_0px_#4F3D39]" />
        </div>

        {/* Animated Developing Strip Stage */}
        <div className="flex w-full justify-center overflow-hidden pb-4 pt-2">
          <div
            ref={stripRef}
            onClick={() => setSelectedStickerId(null)}
            style={{
              width: layoutKey === 'grid2x2' ? 'min(100%, 420px)' : 'min(100%, 336px)',
              aspectRatio: `${geometry.width} / ${geometry.height}`,
              backgroundColor: activeFrame.hex,
              color: activeFrame.textHex,
            }}
            className="animate-strip-develop relative select-none border border-[#4F3D39] shadow-[5px_5px_0px_#4F3D39] transition-colors duration-200"
          >
            {/* Photos */}
            {geometry.rects.map((rect, idx) => (
              <div
                key={idx}
                style={{
                  left: `${(rect.x / geometry.width) * 100}%`,
                  top: `${(rect.y / geometry.height) * 100}%`,
                  width: `${(rect.w / geometry.width) * 100}%`,
                  height: `${(rect.h / geometry.height) * 100}%`,
                }}
                className={`absolute overflow-hidden border ${
                  activeFrame.id === 'espresso' ? 'border-[#FFF7FA]/45' : 'border-[#4F3D39]/85'
                }`}
              >
                {frames[idx] && (
                  <img
                    src={frames[idx]}
                    alt={`Strip pose ${idx + 1}`}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            ))}

            {/* Strip Footer Margin */}
            <div
              style={{
                top: `${(geometry.footerTop / geometry.height) * 100}%`,
                height: `${(geometry.footerHeight / geometry.height) * 100}%`,
                paddingLeft: `${(geometry.padding / geometry.width) * 100}%`,
                paddingRight: `${(geometry.padding / geometry.width) * 100}%`,
              }}
              className="pointer-events-none absolute inset-x-0 flex flex-col justify-between py-2.5"
            >
              <div className="flex flex-1 items-start justify-center px-1 pt-0.5 text-center">
                {printQuote && quote.trim() && (
                  <p className="line-clamp-3 font-editorial text-[14px] italic font-semibold leading-[1.2] sm:text-[15px]">
                    “{quote.trim()}”
                  </p>
                )}
              </div>

              <div className="flex items-end justify-between pb-0.5">
                <span
                  style={{ color: activeFrame.mutedHex }}
                  className="text-[9px] font-bold tracking-wider"
                >
                  ATELIER BOOTH • NO. 04
                </span>
                {showDateStamp && (
                  <span
                    style={{
                      color: activeFrame.id === 'espresso' ? '#F9BDD5' : '#4F3D39',
                    }}
                    className="font-mono text-[10.5px] font-bold tracking-wider"
                  >
                    {dateStampLabel}
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Placed Stickers */}
            {placedStickers.map((sticker) => {
              const isSelected = sticker.uid === selectedStickerId;
              return (
                <div
                  key={sticker.uid}
                  onPointerDown={(e) => handleStickerPointerDown(e, sticker)}
                  onPointerMove={handleStickerPointerMove}
                  onPointerUp={handleStickerPointerUp}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    left: `${sticker.x}%`,
                    top: `${sticker.y}%`,
                    width: `${sticker.sizePct * sticker.scale}%`,
                    transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg)`,
                  }}
                  className={`absolute aspect-square cursor-grab touch-none active:cursor-grabbing ${
                    isSelected
                      ? 'z-30 rounded-lg border-2 border-dashed border-[#4F3D39] bg-[#FFF7FA]/25'
                      : 'z-20'
                  }`}
                >
                  <StickerSvg svg={sticker.svg} />

                  {isSelected && (
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSticker(sticker.uid);
                      }}
                      title="Delete sticker"
                      className="absolute -right-2.5 -top-2.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#4F3D39] bg-[#F9BDD5] text-[#4F3D39] shadow-[2px_2px_0px_#4F3D39] hover:bg-[#FCE0EB]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Export & Retake Actions */}
        <div className="mt-1 flex w-full max-w-[380px] flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRetake}
            className="booth-btn flex-1 bg-[#FFF7FA] hover:bg-[#FCE0EB]"
          >
            <ArrowLeft className="h-4 w-4" />
            Retake Booth
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isExporting}
            className="booth-btn flex-[1.5] bg-[#C8EAFA] hover:bg-[#8CCCE3]"
          >
            <Download className="h-4 w-4" />
            {isExporting ? 'Developing PNG…' : 'Download Strip (PNG)'}
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN: Iconic Commentary + Frame Controls + Tabbed Sticker Studio */}
      <div className="flex flex-col gap-6 lg:col-span-7">
        {/* Iconic Commentary Card */}
        <section className="booth-card bg-[#FCE0EB] p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#4F3D39] bg-[#FFF7FA] shadow-[2px_2px_0px_#4F3D39]">
                <Quote className="h-4 w-4" />
              </span>
              <h2 className="font-editorial text-2xl italic font-bold">
                Iconic Commentary
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setQuote((prev) => getRandomCommentary(prev))}
              className="booth-btn bg-[#FFF7FA] px-3 py-1.5 text-xs hover:bg-[#C8EAFA]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reroll Line
            </button>
          </div>

          <blockquote className="mb-4 rounded-xl border border-[#4F3D39] bg-[#FFF7FA] px-4 py-3.5 font-editorial text-2xl italic font-semibold leading-snug text-[#4F3D39] shadow-[2px_2px_0px_#4F3D39]">
            “{quote || 'Write your own editorial caption below…'}”
          </blockquote>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-8">
              <label
                htmlFor="custom-quote"
                className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#4F3D39]/75"
              >
                Custom Quote
              </label>
              <input
                id="custom-quote"
                type="text"
                maxLength={110}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Type your own iconic one-liner..."
                className="w-full rounded-xl border border-[#4F3D39] bg-[#FFF7FA] px-3.5 py-2 text-sm text-[#4F3D39] placeholder:text-[#4F3D39]/45 focus:outline-none focus:ring-2 focus:ring-[#8CCCE3]"
              />
            </div>

            <div className="sm:col-span-4 sm:pt-5">
              <button
                type="button"
                onClick={() => setPrintQuote((v) => !v)}
                className={`flex w-full items-center justify-between rounded-xl border border-[#4F3D39] px-3 py-2 text-xs font-bold shadow-[2px_2px_0px_#4F3D39] transition ${
                  printQuote ? 'bg-[#C8EAFA]' : 'bg-[#FFF7FA]'
                }`}
              >
                <span>Print on Strip</span>
                <span
                  className={`inline-block rounded-full border border-[#4F3D39] px-2 py-0.5 text-[10px] ${
                    printQuote ? 'bg-[#4F3D39] text-[#FFF7FA]' : 'bg-[#FCE0EB]'
                  }`}
                >
                  {printQuote ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Frame Color & Date Stamp */}
        <section className="booth-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#4F3D39]/80">
                Strip Frame Color
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {FRAME_SWATCHES.map((swatch) => {
                  const active = frameId === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setFrameId(swatch.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border border-[#4F3D39] px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#F9BDD5] shadow-[2px_2px_0px_#4F3D39]'
                          : 'bg-[#FFF7FA] hover:bg-[#FCE0EB]'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: swatch.hex }}
                        className="h-4 w-4 rounded-full border border-[#4F3D39]"
                      />
                      {swatch.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#4F3D39]/80">
                Date Stamp
              </div>
              <button
                type="button"
                onClick={() => setShowDateStamp((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-xl border border-[#4F3D39] px-3.5 py-1.5 text-xs font-bold shadow-[2px_2px_0px_#4F3D39] transition ${
                  showDateStamp ? 'bg-[#C8EAFA]' : 'bg-[#FFF7FA]'
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                <span className="font-mono">{dateStampLabel}</span>
                <span className="text-[10px] opacity-75">
                  {showDateStamp ? '(ON)' : '(OFF)'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Tabbed Interactive Sticker Tray */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <h2 className="font-editorial text-2xl italic font-bold">
                Scrapbook Sticker Tray
              </h2>
            </div>
            {placedStickers.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPlacedStickers([]);
                  setSelectedStickerId(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[#4F3D39] bg-[#FFF7FA] px-2.5 py-1 text-[11px] font-semibold hover:bg-[#FCE0EB]"
              >
                <Trash2 className="h-3 w-3" />
                Clear All ({placedStickers.length})
              </button>
            )}
          </div>

          {/* Tactile Folder Tabs */}
          <div className="flex flex-wrap gap-1.5 pl-2">
            {STICKER_CATEGORIES.map((tab, idx) => {
              const active = activeCategory === tab.id;
              const tabBg =
                idx === 0
                  ? active
                    ? 'bg-[#FCE0EB]'
                    : 'bg-[#FFF7FA] hover:bg-[#FCE0EB]/70'
                  : idx === 1
                    ? active
                      ? 'bg-[#C8EAFA]'
                      : 'bg-[#FFF7FA] hover:bg-[#C8EAFA]/60'
                    : active
                      ? 'bg-[#F9BDD5]'
                      : 'bg-[#FFF7FA] hover:bg-[#F9BDD5]/60';

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative rounded-t-xl border border-b-0 border-[#4F3D39] px-3.5 py-2 text-xs font-bold transition ${tabBg} ${
                    active ? 'z-10 -mb-[1px] pb-2.5' : 'mt-1 text-[#4F3D39]/75'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Sticker Grid Panel */}
          <div className="booth-card rounded-tl-none p-4">
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {visibleStickers.map((sticker) => (
                <button
                  key={sticker.id}
                  type="button"
                  onClick={() => handleAddSticker(sticker)}
                  className="group flex flex-col items-center gap-1.5 rounded-xl border border-[#4F3D39] bg-[#FFF7FA] p-2.5 shadow-[2px_2px_0px_#4F3D39] transition hover:-translate-y-0.5 hover:bg-[#FCE0EB] active:translate-y-0"
                >
                  <div className="h-12 w-12 transition-transform group-hover:scale-105">
                    <StickerSvg svg={sticker.svg} />
                  </div>
                  <span className="line-clamp-1 text-[10px] font-semibold leading-tight text-[#4F3D39]">
                    {sticker.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Selected Sticker Transform Controls */}
            {selectedSticker ? (
              <div className="mt-4 rounded-xl border border-[#4F3D39] bg-[#FCE0EB] p-3.5">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold">
                    Editing: <span className="underline">{selectedSticker.name}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => bringStickerToFront(selectedSticker.uid)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#4F3D39] bg-[#FFF7FA] px-2 py-1 text-[11px] font-semibold hover:bg-[#C8EAFA]"
                    >
                      <Layers className="h-3 w-3" />
                      Front
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateSticker(selectedSticker.uid)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#4F3D39] bg-[#FFF7FA] px-2 py-1 text-[11px] font-semibold hover:bg-[#C8EAFA]"
                    >
                      <Copy className="h-3 w-3" />
                      Copy
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSticker(selectedSticker.uid)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#4F3D39] bg-[#F9BDD5] px-2 py-1 text-[11px] font-bold hover:bg-[#FFF7FA]"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Scale Slider */}
                  <div className="flex items-center gap-2 rounded-lg border border-[#4F3D39] bg-[#FFF7FA] px-2.5 py-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateSticker(selectedSticker.uid, {
                          scale: Math.max(0.5, +(selectedSticker.scale - 0.15).toFixed(2)),
                        })
                      }
                      className="p-0.5 hover:text-[#8CCCE3]"
                      aria-label="Shrink sticker"
                    >
                      <ZoomOut className="h-4 w-4" />
                    </button>
                    <input
                      type="range"
                      min="0.5"
                      max="2.2"
                      step="0.05"
                      value={selectedSticker.scale}
                      onChange={(e) =>
                        updateSticker(selectedSticker.uid, { scale: parseFloat(e.target.value) })
                      }
                      className="w-full accent-[#4F3D39]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateSticker(selectedSticker.uid, {
                          scale: Math.min(2.2, +(selectedSticker.scale + 0.15).toFixed(2)),
                        })
                      }
                      className="p-0.5 hover:text-[#8CCCE3]"
                      aria-label="Enlarge sticker"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-right font-mono text-[11px] font-bold">
                      {Math.round(selectedSticker.scale * 100)}%
                    </span>
                  </div>

                  {/* Rotate Slider */}
                  <div className="flex items-center gap-2 rounded-lg border border-[#4F3D39] bg-[#FFF7FA] px-2.5 py-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateSticker(selectedSticker.uid, {
                          rotation: Math.max(-180, selectedSticker.rotation - 15),
                        })
                      }
                      className="p-0.5 hover:text-[#8CCCE3]"
                      aria-label="Rotate left"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      step="1"
                      value={selectedSticker.rotation}
                      onChange={(e) =>
                        updateSticker(selectedSticker.uid, { rotation: parseInt(e.target.value, 10) })
                      }
                      className="w-full accent-[#4F3D39]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateSticker(selectedSticker.uid, {
                          rotation: Math.min(180, selectedSticker.rotation + 15),
                        })
                      }
                      className="p-0.5 hover:text-[#8CCCE3]"
                      aria-label="Rotate right"
                    >
                      <RotateCw className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-right font-mono text-[11px] font-bold">
                      {selectedSticker.rotation}°
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-center text-xs text-[#4F3D39]/70">
                Click any sticker to place it on your strip, then drag to move or tap to scale &amp; rotate.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

// =============================================================================
// 6. MAIN APP COMPONENT
// =============================================================================
export default function App() {
  const [phase, setPhase] = useState('booth'); // 'booth' | 'studio'
  const [layoutKey, setLayoutKey] = useState('strip4');
  const [filterKey, setFilterKey] = useState('normal');
  const [capturedFrames, setCapturedFrames] = useState([]);

  const handleCaptureComplete = (frames) => {
    setCapturedFrames(frames);
    setPhase('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    setCapturedFrames([]);
    setPhase('booth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .atelier-root {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          background-color: #FFF7FA;
          background-image: radial-gradient(rgba(79, 61, 57, 0.085) 1px, transparent 1px);
          background-size: 20px 20px;
          color: #4F3D39;
        }

        .font-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        .booth-card {
          border-radius: 1rem;
          border: 1px solid #4F3D39;
          background-color: #FFF7FA;
          box-shadow: 3px 3px 0px #4F3D39;
        }

        .booth-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border-radius: 0.75rem;
          border: 1px solid #4F3D39;
          padding: 0.625rem 1rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #4F3D39;
          box-shadow: 3px 3px 0px #4F3D39;
          transition: transform 100ms ease, box-shadow 100ms ease, background-color 150ms ease;
        }

        .booth-btn:active:not(:disabled) {
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0px #4F3D39;
        }

        .booth-btn:disabled {
          cursor: not-allowed;
          opacity: 0.5;
        }

        @keyframes boothFlash {
          0% { opacity: 0.96; }
          100% { opacity: 0; }
        }

        @keyframes stripDevelop {
          0% {
            transform: translateY(-48%) scale(0.98);
            opacity: 0;
            filter: brightness(1.3) contrast(0.85);
          }
          35% { opacity: 1; }
          100% {
            transform: translateY(0) scale(1);
            opacity: 1;
            filter: brightness(1) contrast(1);
          }
        }

        @keyframes popTick {
          0% { transform: scale(0.75); opacity: 0; }
          35% { transform: scale(1.06); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }

        .animate-booth-flash {
          animation: boothFlash 340ms ease-out forwards;
        }

        .animate-strip-develop {
          animation: stripDevelop 1050ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .animate-pop-tick {
          animation: popTick 380ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="atelier-root min-h-screen px-4 py-6 sm:px-6 lg:px-8">
        {/* Editorial Scrapbook Header */}
        <header className="mx-auto mb-7 max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#4F3D39] pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#4F3D39] bg-[#C8EAFA] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider shadow-[2px_2px_0px_#4F3D39]">
                  <Scissors className="h-3 w-3" />
                  Vol. 26 Scrapbook Edition
                </span>
                <span className="rounded-full border border-[#4F3D39] bg-[#FCE0EB] px-2.5 py-0.5 text-[11px] font-semibold">
                  100% Client-Side • Private
                </span>
              </div>
              <h1 className="font-editorial text-4xl italic font-bold tracking-tight text-[#4F3D39] sm:text-5xl">
                Atelier Photobooth
              </h1>
              <p className="mt-1 text-sm text-[#4F3D39]/80">
                Vintage film strips, editorial commentary, and handmade scrapbook stickers.
              </p>
            </div>

            {/* Phase Indicator Pill */}
            <nav
              aria-label="Photobooth workflow"
              className="inline-flex items-center rounded-xl border border-[#4F3D39] bg-[#FFF7FA] p-1 shadow-[3px_3px_0px_#4F3D39]"
            >
              <button
                type="button"
                onClick={handleRetake}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  phase === 'booth'
                    ? 'bg-[#F9BDD5] text-[#4F3D39]'
                    : 'text-[#4F3D39]/70 hover:bg-[#FCE0EB]'
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                1. Booth
              </button>
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                  phase === 'studio' ? 'bg-[#C8EAFA] text-[#4F3D39]' : 'text-[#4F3D39]/45'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                2. Sticker Studio
              </div>
            </nav>
          </div>
        </header>

        {/* Active Phase */}
        <main>
          {phase === 'booth' ? (
            <CameraBooth
              selectedLayout={layoutKey}
              onSelectLayout={setLayoutKey}
              selectedFilter={filterKey}
              onSelectFilter={setFilterKey}
              onComplete={handleCaptureComplete}
            />
          ) : (
            <StripEditor
              frames={capturedFrames}
              layoutKey={layoutKey}
              onRetake={handleRetake}
            />
          )}
        </main>

        <footer className="mx-auto mt-12 max-w-6xl border-t border-[#4F3D39]/30 pt-4 text-center text-xs text-[#4F3D39]/70">
          Atelier Photobooth • All photos stay locally in your browser and never leave your device.
        </footer>
      </div>
    </>
  );
}