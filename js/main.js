'use strict';

/**
 * ANIK CAP — Atmospheric Monochrome Studio & OEM Configurator
 * Zero external dependencies · Vanilla ES6+
 */

const CONFIG = Object.freeze({
  companyName: 'ANIK CAP',
  registrationNo: 'C-171995/2018',
  address: '173/1 Middle Paikpara, Mirpur 1, Dhaka 1216, Bangladesh',
  contactEmail: 'inquiries@anikcap.com',
  themeStorageKey: 'anikcap-polarity-v2'
});

/* ==========================================================================
   Data: Hero Stage Blueprint Overlays (viewBox 0 0 640 480)
   ========================================================================== */

const STAGE_MODES = {
  photo: {
    title: 'STUDIO EDITION — 6-PANEL PRO',
    svg: ''
  },
  overlay: {
    title: 'CAD OVERLAY — CROWN & VISOR GEOMETRY',
    svg: `
      <rect width="640" height="480" fill="url(#draft-grid-lg)"/>
      <g stroke="currentColor" fill="none">
        <line x1="76" y1="364" x2="564" y2="364" stroke-opacity="0.45" stroke-dasharray="5 4" stroke-width="1"/>
        <line x1="344" y1="74" x2="344" y2="386" stroke-opacity="0.32" stroke-dasharray="3 4" stroke-width="1"/>
        <path d="M196 296 C204 176, 260 112, 366 112 C458 112, 504 186, 514 294" stroke-width="1.8" stroke-dasharray="6 4"/>
        <path d="M196 296 C152 308, 114 330, 102 342 C142 356, 224 348, 306 318" stroke-width="1.8" stroke-dasharray="6 4"/>
        <circle cx="384" cy="108" r="10" stroke-width="1.4"/>
        <circle cx="358" cy="158" r="8" stroke-width="1.2"/>
        <line x1="102" y1="398" x2="514" y2="398" stroke-width="1" stroke-opacity="0.8"/>
        <line x1="102" y1="390" x2="102" y2="406" stroke-width="1"/>
        <line x1="514" y1="390" x2="514" y2="406" stroke-width="1"/>
      </g>
      <g fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="0.06em">
        <text x="308" y="420" text-anchor="middle">PROFILE SPAN · 244 MM  |  CROWN HEIGHT · 115 MM  |  6-GORE LAMINATION</text>
      </g>
    `
  },
  section: {
    title: 'LAMINATION STACK — 5-LAYER CROSS SECTION',
    svg: `
      <rect width="640" height="480" fill="url(#draft-grid-lg)"/>
      <g stroke="currentColor" fill="none" transform="translate(68, 84)">
        <rect x="0" y="0" width="248" height="26" stroke-width="2" fill="currentColor" fill-opacity="0.1"/>
        <line x1="248" y1="13" x2="296" y2="13" stroke-width="1" opacity="0.7"/>

        <rect x="0" y="54" width="248" height="22" stroke-width="1.6" stroke-dasharray="6 3"/>
        <line x1="248" y1="65" x2="296" y2="65" stroke-width="1" opacity="0.7"/>

        <rect x="0" y="106" width="248" height="18" stroke-width="1.4"/>
        <line x1="248" y1="115" x2="296" y2="115" stroke-width="1" opacity="0.7"/>

        <rect x="0" y="156" width="248" height="28" stroke-width="1.8" fill="currentColor" fill-opacity="0.06"/>
        <line x1="248" y1="170" x2="296" y2="170" stroke-width="1" opacity="0.7"/>

        <rect x="0" y="214" width="248" height="34" stroke-width="2.2" fill="currentColor" fill-opacity="0.16"/>
        <line x1="248" y1="231" x2="296" y2="231" stroke-width="1" opacity="0.7"/>
      </g>
      <g fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="0.05em">
        <text x="380" y="96" font-weight="600">01 / OUTER SHELL</text>
        <text x="380" y="112" opacity="0.72">310 GSM Brushed Cotton Twill</text>

        <text x="380" y="148" font-weight="600">02 / FRONT BUCKRAM</text>
        <text x="380" y="164" opacity="0.72">210 GSM Thermal-Fused @ 165°C</text>

        <text x="380" y="198" font-weight="600">03 / INTERIOR SEAM TAPE</text>
        <text x="380" y="214" opacity="0.72">14 mm Printed Herringbone</text>

        <text x="380" y="252" font-weight="600">04 / SWEATBAND ASSEMBLY</text>
        <text x="380" y="268" opacity="0.72">45 mm 4-Row Stitched Twill</text>

        <text x="380" y="312" font-weight="600">05 / VISOR CORE</text>
        <text x="380" y="328" opacity="0.72">2.2 mm Memory-Flex HDPE</text>
      </g>
    `
  }
};

/* ==========================================================================
   Data: Monochrome Tonal Dye Finishes (Section 01)
   ========================================================================== */

const TONAL_FINISHES = {
  obsidian: {
    code: 'TONE 01 · OBSIDIAN PITCH',
    name: 'Obsidian Matte Pitch',
    spec: 'REACTIVE VAT DYE',
    desc: 'Deep carbon-black reactive dye calibrated under D65 illumination with low-sheen enzyme finish and matched black oxide eyelets.',
    filter: 'grayscale(100%) contrast(1.06) brightness(1)'
  },
  graphite: {
    code: 'TONE 02 · SMOKED GRAPHITE',
    name: 'Smoked Graphite Slate',
    spec: 'SULFUR / BIO-ENZYME',
    desc: 'Mid-charcoal architectural slate tone lifted with gentle enzyme washing to highlight diagonal twill ridges and seam piping.',
    filter: 'grayscale(100%) contrast(0.95) brightness(1.38)'
  },
  ash: {
    code: 'TONE 03 · MINERAL ASH',
    name: 'Mineral Washed Ash',
    spec: 'PIGMENT STONE WASH',
    desc: 'Tonal silver-ash wash yielding understated high-low seam contrast across crown gores and multi-row brim stitching.',
    filter: 'grayscale(100%) contrast(0.84) brightness(1.75)'
  },
  chalk: {
    code: 'TONE 04 · RAW CHALK',
    name: 'Unbleached Chalk Ivory',
    spec: 'NATURAL GREIGE / BLEACHED',
    desc: 'High-value architectural monochrome chalk finish showcasing crisp shadow lines and stark tonal contrast stitching.',
    filter: 'grayscale(100%) invert(0.86) contrast(1.12) brightness(1.06)'
  }
};

/* ==========================================================================
   Data: 4 Silhouettes & Anatomical Hotspots (viewBox 0 0 600 380)
   ========================================================================== */

const SILHOUETTES = {
  'six-panel-pro': {
    code: 'AC-01',
    name: '6-Panel Structured Pro',
    dims: 'CROWN 115MM · BRIM 70MM',
    moq: 'STD MOQ: 300 PCS / COLORWAY',
    headline: 'Mid-to-High Structured Crown',
    summary: 'Engineered around a dual-gore laminated buckram front for vertical embroidery stability and crisp retail shelf presence.',
    svg: `
      <g stroke="currentColor" fill="none">
        <line x1="60" y1="292" x2="540" y2="292" stroke-opacity="0.22" stroke-dasharray="4 4"/>
        <path d="M168 258 C170 156, 222 86, 314 86 C406 86, 448 156, 456 258" stroke-width="2.4"/>
        <path d="M314 86 C300 144, 296 202, 296 258" stroke-width="1.4"/>
        <path d="M314 86 C360 138, 382 198, 388 258" stroke-width="1.4"/>
        <path d="M174 252 C180 170, 222 106, 302 98" stroke-width="1" stroke-dasharray="4 3" opacity="0.65"/>
        <path d="M168 258 C264 252, 366 252, 456 258" stroke-width="1.9"/>
        <path d="M168 258 C130 264, 92 278, 76 288 C114 298, 184 292, 274 270" stroke-width="2.4"/>
        <path d="M102 281 C146 278, 200 272, 266 260" stroke-width="0.9" stroke-dasharray="3 2" opacity="0.75"/>
        <path d="M394 256 C398 230, 426 222, 452 232" stroke-width="1.3"/>
        <rect x="432" y="234" width="18" height="11" stroke-width="1.4"/>
        <rect x="303" y="78" width="22" height="8" rx="3" fill="currentColor" stroke="none"/>
        <circle cx="250" cy="158" r="5" stroke-width="1.4"/>
        <circle cx="378" cy="158" r="5" stroke-width="1.4"/>
      </g>
    `,
    hotspots: [
      { id: 'crown', num: '01', x: 39, y: 40, title: 'Crown & Front Buckram', material: '210 GSM Hard Buckram', tolerance: '±1.5mm · 11 SPI', detail: 'Thermal-bonded hard woven buckram laminated across both front gores at 165°C, holding an 82° front angle without creasing.' },
      { id: 'visor', num: '02', x: 24, y: 74, title: 'Pre-Curved Visor Core', material: '2.2mm Recycled HDPE', tolerance: '70mm Length · 6-Row Stitch', detail: 'Memory-flex extruded polyethylene core encased in shell fabric with 6 concentric lockstitch rows at 4.5mm spacing.' },
      { id: 'sweatband', num: '03', x: 48, y: 67, title: 'Interior Twill Sweatband', material: '45mm Cotton / Poly Blend', tolerance: '4-Row Stabilized · 11 SPI', detail: 'Four-row stitched moisture-absorbent interior band backed with concealed elastic stability tape for consistent 58cm sizing.' },
      { id: 'seams', num: '04', x: 52, y: 44, title: 'Seam Taping & Joining', material: '14mm Herringbone Tape', tolerance: '6.0mm Seam Allowance', detail: 'Dual-needle chain-stitched gore seams covered internally with custom printed or plain herringbone cotton seam tape.' },
      { id: 'eyelets', num: '05', x: 63, y: 41, title: 'Button & Stitched Eyelets', material: '40/2 Spun Poly · 15mm Cap', tolerance: '6 Ventilation Eyelets', detail: 'Dense satin-stitched eyelets on every gore paired with a rustproof aluminum top button wrapped in matching shell textile.' },
      { id: 'closure', num: '06', x: 74, y: 63, title: 'Matte Slide Closure', material: 'Zinc / Brass Tri-Glide', tolerance: '48h Salt-Spray Tested', detail: 'Keyhole rear arch paired with a 16mm self-fabric strap, matte electrophoretic buckle, and concealed tuck tunnel.' }
    ]
  },
  'five-panel-camp': {
    code: 'AC-02',
    name: '5-Panel Camp / Box',
    dims: 'CROWN 98MM · BRIM 68MM FLAT',
    moq: 'STD MOQ: 300 PCS / COLORWAY',
    headline: 'Low-Profile Unstructured Box Crown',
    summary: 'Horizontal front panel construction engineered for woven damask labels, high-density silicone badges, and flat-camber visors.',
    svg: `
      <g stroke="currentColor" fill="none">
        <line x1="60" y1="292" x2="540" y2="292" stroke-opacity="0.22" stroke-dasharray="4 4"/>
        <path d="M174 260 L182 142 C186 112, 232 104, 316 104 C402 104, 444 128, 452 260" stroke-width="2.4"/>
        <path d="M180 156 C248 148, 344 150, 444 160" stroke-width="1.4"/>
        <path d="M276 151 L276 260" stroke-width="1.4"/>
        <path d="M174 260 L452 260" stroke-width="1.9"/>
        <path d="M174 260 L78 268 C74 272, 78 279, 88 280 L238 266" stroke-width="2.4"/>
        <line x1="94" y1="272" x2="210" y2="262" stroke-width="0.9" stroke-dasharray="3 2" opacity="0.75"/>
        <circle cx="344" cy="204" r="6" stroke-width="1.6"/>
        <circle cx="386" cy="204" r="6" stroke-width="1.6"/>
        <rect x="412" y="232" width="44" height="16" stroke-width="1.6"/>
        <line x1="428" y1="232" x2="428" y2="248" stroke-width="1.4"/>
      </g>
    `,
    hotspots: [
      { id: 'crown', num: '01', x: 35, y: 50, title: 'Flat Horizontal Front Panel', material: 'Unlined Canvas / Ripstop', tolerance: '98mm Low Profile', detail: 'Single continuous front panel eliminates center vertical seam distortion, allowing clean placement of rectangular woven patches.' },
      { id: 'visor', num: '02', x: 22, y: 71, title: 'Zero-Camber Flat Visor', material: '2.2mm Flat HDPE Board', tolerance: '68mm · 0° Camber', detail: 'Precision die-cut flat visor finished with reinforced multi-row perimeter stitching and clean underside contrast option.' },
      { id: 'sweatband', num: '03', x: 46, y: 68, title: 'Soft Cotton Twill Band', material: '40mm Unbleached Twill', tolerance: '±1.5mm · Double Lockstitch', detail: 'Flexible 40mm interior sweatband matched to lightweight camp crown tension so the cap packs flat without creasing.' },
      { id: 'seams', num: '04', x: 46, y: 41, title: 'Top-Stitched Box Seams', material: '14mm Bound Seam Tape', tolerance: 'Double-Needle 6mm', detail: 'Crown deck and side walls joined via double-needle lap seams with internal herringbone binding tape.' },
      { id: 'eyelets', num: '05', x: 61, y: 54, title: 'Matte Brass Side Grommets', material: '8mm Blackened Brass', tolerance: 'Twin Port & Starboard', detail: 'Rustproof matte black or antique brass two-piece side grommets backed with canvas reinforcement washers.' },
      { id: 'closure', num: '06', x: 72, y: 63, title: 'Webbing Strap & Pinch Clip', material: '20mm Nylon + Acetal POM', tolerance: '45 kgf Pull Tested', detail: 'Heavy-weave matte nylon webbing coupled with a low-profile quick-release acetal pinch buckle.' }
    ]
  },
  'unstructured-low': {
    code: 'AC-03',
    name: '6-Panel Unstructured Low',
    dims: 'CROWN 104MM · BRIM 70MM',
    moq: 'STD MOQ: 300 PCS / COLORWAY',
    headline: 'Enzyme-Washed Relaxed Silhouette',
    summary: 'Zero-buckram soft crown construction sewn from 275 GSM chino twill and bio-washed for natural drape and worn-in recovery.',
    svg: `
      <g stroke="currentColor" fill="none">
        <line x1="60" y1="292" x2="540" y2="292" stroke-opacity="0.22" stroke-dasharray="4 4"/>
        <path d="M170 258 C182 172, 232 104, 316 102 C398 100, 444 166, 452 258" stroke-width="2.2"/>
        <path d="M316 102 C298 156, 294 208, 294 258" stroke-width="1.3"/>
        <path d="M316 102 C360 150, 382 204, 388 258" stroke-width="1.3"/>
        <path d="M170 258 C264 253, 364 253, 452 258" stroke-width="1.8"/>
        <path d="M170 258 C132 266, 94 282, 82 294 C118 302, 188 294, 272 270" stroke-width="2.2"/>
        <path d="M104 286 C146 282, 198 274, 264 262" stroke-width="0.85" stroke-dasharray="3 2" opacity="0.7"/>
        <path d="M396 256 C400 232, 426 226, 450 234" stroke-width="1.2"/>
        <rect x="430" y="236" width="16" height="10" stroke-width="1.3"/>
        <rect x="306" y="95" width="20" height="7" rx="3" fill="currentColor" stroke="none"/>
        <circle cx="248" cy="170" r="4.5" stroke-width="1.3"/>
        <circle cx="376" cy="170" r="4.5" stroke-width="1.3"/>
      </g>
    `,
    hotspots: [
      { id: 'crown', num: '01', x: 40, y: 44, title: 'Soft Unlined Crown', material: '275 GSM Bio-Chino Twill', tolerance: '104mm Relaxed Height', detail: 'Constructed without stiff interlining so the front panels conform naturally to head shape and pack flat in luggage.' },
      { id: 'visor', num: '02', x: 24, y: 76, title: 'Pre-Curved Memory Brim', material: '2.0mm Flexible PE Core', tolerance: '4-Row Classic Stitch', detail: 'Slightly thinner 2.0mm polyethylene core delivers a broken-in natural curve right out of the master carton.' },
      { id: 'sweatband', num: '03', x: 48, y: 67, title: 'Self-Fabric Chino Band', material: '275 GSM Self-Twill', tolerance: 'Bio-Enzyme Pre-Washed', detail: 'Color-matched self-fabric sweatband undergoes garment bio-washing alongside the shell for zero tonal mismatch.' },
      { id: 'seams', num: '04', x: 52, y: 47, title: 'Garment-Washed Seams', material: '40/2 Core-Spun Poly', tolerance: 'Pucker-Controlled 10 SPI', detail: 'Tension-calibrated chain stitching resists seam puckering after stone or enzyme washing cycles.' },
      { id: 'eyelets', num: '05', x: 63, y: 44, title: 'Tonal Embroidered Eyelets', material: 'Matched Poly Thread', tolerance: '6 Low-Profile Vents', detail: 'Clean low-profile sewn eyelets matched seamlessly to the washed twill dye lot.' },
      { id: 'closure', num: '06', x: 73, y: 64, title: 'Antique Metal Buckle + Tuck', material: '16mm Brushed Brass', tolerance: 'Concealed Strap Tunnel', detail: 'Self-fabric strap threads through a low-profile tri-glide buckle and stores cleanly inside a stitched back tunnel.' }
    ]
  },
  'technical-runner': {
    code: 'AC-04',
    name: 'Technical Ripstop Runner',
    dims: 'CROWN 100MM · BRIM 66MM · ~48G',
    moq: 'STD MOQ: 500 PCS / COLORWAY',
    headline: 'Ultralight Laser-Perforated Active Cap',
    summary: 'Featherweight 115 GSM DWR micro-ripstop build featuring laser-cut airflow arrays, wicking sweatband, and packable EVA-PE visor.',
    svg: `
      <g stroke="currentColor" fill="none">
        <line x1="60" y1="292" x2="540" y2="292" stroke-opacity="0.22" stroke-dasharray="4 4"/>
        <path d="M172 258 C186 164, 240 108, 326 108 C406 108, 444 166, 452 258" stroke-width="2.2"/>
        <path d="M294 110 C280 162, 276 210, 276 258" stroke-width="1.3"/>
        <path d="M358 112 C384 156, 398 206, 404 258" stroke-width="1.3"/>
        <path d="M172 258 L452 258" stroke-width="1.8"/>
        <path d="M172 258 C134 264, 96 276, 82 285 C118 292, 184 286, 266 266" stroke-width="2.2"/>
        <path d="M104 278 C144 274, 192 269, 256 260" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.75"/>
        <g fill="currentColor" stroke="none" opacity="0.75">
          <circle cx="316" cy="176" r="2"/><circle cx="332" cy="176" r="2"/><circle cx="348" cy="176" r="2"/>
          <circle cx="312" cy="192" r="2"/><circle cx="328" cy="192" r="2"/><circle cx="344" cy="192" r="2"/><circle cx="360" cy="192" r="2"/>
          <circle cx="314" cy="208" r="2"/><circle cx="330" cy="208" r="2"/><circle cx="346" cy="208" r="2"/><circle cx="362" cy="208" r="2"/>
          <circle cx="320" cy="224" r="2"/><circle cx="336" cy="224" r="2"/><circle cx="352" cy="224" r="2"/>
        </g>
        <rect x="412" y="236" width="42" height="12" stroke-width="1.4"/>
        <circle cx="448" cy="242" r="5" fill="currentColor" stroke="none"/>
      </g>
    `,
    hotspots: [
      { id: 'crown', num: '01', x: 37, y: 45, title: 'DWR Ripstop Shell Crown', material: '115 GSM Nylon Micro-Ripstop', tolerance: 'Total Cap Mass ~48g', detail: 'High-tenacity filament nylon treated with C0 PFC-free water repellency; sheds light rain while drying rapidly post-run.' },
      { id: 'visor', num: '02', x: 24, y: 74, title: 'Crushable Flexible Visor', material: '1.8mm Soft EVA-PE Laminate', tolerance: '66mm · Pocket Packable', detail: 'Ultra-supple flexible visor folds cleanly into a running vest or pack without snapping or retaining permanent crease lines.' },
      { id: 'sweatband', num: '03', x: 47, y: 67, title: 'CoolDry Micro-Mesh Band', material: '140 GSM Wicking Poly', tolerance: 'Antimicrobial Treated', detail: 'Hydrophobic wicking sweatband pulls moisture laterally away from the brow line without absorbing water weight.' },
      { id: 'seams', num: '04', x: 46, y: 44, title: 'Low-Bulk Bound Seams', material: '12mm Ultralight Mesh Tape', tolerance: 'Chafe-Free Flat Interior', detail: 'Featherweight breathable tricot seam tape replaces heavy cotton twill to eliminate forehead friction under sweat.' },
      { id: 'eyelets', num: '05', x: 56, y: 52, title: 'Laser-Cut Micro Perforation', material: '1.5mm Sealed Holes', tolerance: 'Zero-Fray Thermal Edge', detail: 'Precision laser-perforated side and rear panels maximize cross-flow ventilation while sealing nylon yarns against fraying.' },
      { id: 'closure', num: '06', x: 73, y: 64, title: 'Micro-Webbing & Cord Lock', material: '15mm Webbing / Toggle', tolerance: 'One-Handed Mid-Run Adjust', detail: 'Minimalist shock-cord or 15mm slim webbing closure with micro-toggle tensioner and reflective pull tab.' }
    ]
  }
};

/* ==========================================================================
   Data: Spec Builder Lookups
   ========================================================================== */

const BUILDER_DATA = {
  silhouettes: {
    'six-panel-pro': { label: 'AC-01 / 6-Panel Structured Pro', yieldPerCap: 0.165, baseWeightG: 94, interlining: '210 GSM Hard Fused Buckram' },
    'five-panel-camp': { label: 'AC-02 / 5-Panel Camp / Box', yieldPerCap: 0.175, baseWeightG: 86, interlining: 'Soft Unlined Crown' },
    'unstructured-low': { label: 'AC-03 / 6-Panel Unstructured Low', yieldPerCap: 0.160, baseWeightG: 84, interlining: 'Zero Buckram (Bio-Washed)' },
    'technical-runner': { label: 'AC-04 / Technical Ripstop Runner', yieldPerCap: 0.155, baseWeightG: 54, interlining: 'Zero Buckram + Mesh Tape' }
  },
  fabrics: {
    'twill-310': { label: 'Brushed Heavy Cotton Twill (310 GSM)', weightMod: 1.0, leadDelta: 0 },
    'ripstop-115': { label: 'Nylon Micro-Ripstop DWR (115 GSM)', weightMod: 0.62, leadDelta: 2 },
    'canvas-360': { label: 'High-Abrasion Dry Duck Canvas (360 GSM)', weightMod: 1.12, leadDelta: 0 },
    'chino-275': { label: 'Enzyme-Washed Chino Twill (275 GSM)', weightMod: 0.94, leadDelta: 3 }
  },
  branding: {
    'flat-emb': { label: 'Flat Satin Embroidery', sampleDelta: 0, bulkDelta: 0 },
    'puff-3d': { label: '3D Raised Puff Embroidery', sampleDelta: 1, bulkDelta: 2 },
    'woven-patch': { label: 'Woven Damask Patch (Merrowed)', sampleDelta: 2, bulkDelta: 3 },
    'silicone': { label: 'High-Density Silicone Transfer', sampleDelta: 3, bulkDelta: 4 }
  },
  closures: {
    'brass-buckle': { label: 'Matte Electrophoretic Brass Buckle' },
    'poly-snap': { label: '7-Hole Virgin Poly Snapback' },
    'webbing-clip': { label: '20mm Nylon Webbing + Pinch Clip' },
    'velcro-self': { label: 'Self-Fabric Hook & Loop' }
  },
  destinations: {
    'eu-uk': { label: 'EU / UK Export Documentation Ready (EUR.1 / Commercial Pack)' },
    'north-america': { label: 'North America Export Packing & HTS Harmonized Manifest' },
    'apac': { label: 'APAC / Middle East Air & Sea Export Pack' },
    'domestic': { label: 'Bangladesh Domestic / Local Dispatch (Dhaka Metro / Chattogram)' }
  }
};

/* ==========================================================================
   Utilities & Feedback
   ========================================================================== */

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('app-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      resolve();
    } catch (err) {
      reject(err);
    } finally {
      document.body.removeChild(ta);
    }
  });
}

/* ==========================================================================
   1. Ambient Studio Canvas (Subtle Floating Silver Thread Particles)
   ========================================================================== */

function initAmbientCanvas() {
  const canvas = document.getElementById('hero-ambient-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let isVisible = true;
  const mouse = { x: -1000, y: -1000 };

  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00025,
    vy: (Math.random() - 0.5) * 0.00025,
    r: Math.random() * 1.3 + 0.5,
    alpha: Math.random() * 0.32 + 0.12
  }));

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame() {
    if (!isVisible) return;
    ctx.clearRect(0, 0, width, height);

    const isChalk = document.documentElement.getAttribute('data-theme') === 'chalk';
    const baseRgb = isChalk ? '15, 15, 18' : '245, 245, 243';

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = 1;
      if (p.x > 1) p.x = 0;
      if (p.y < 0) p.y = 1;
      if (p.y > 1) p.y = 0;

      const px = p.x * width;
      const py = p.y * height;

      const dx = mouse.x - px;
      const dy = mouse.y - py;
      const dist = Math.hypot(dx, dy);
      if (dist < 140 && dist > 1) {
        ctx.strokeStyle = `rgba(${baseRgb}, ${(1 - dist / 140) * 0.16})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }

      ctx.fillStyle = `rgba(${baseRgb}, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize);
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.parentElement.addEventListener('pointerleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(frame);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
    observer.observe(canvas);
  }

  resize();
  rafId = requestAnimationFrame(frame);
}

/* ==========================================================================
   2. Spotlight Card Glow & Hero 3D Perspective Tilt
   ========================================================================== */

function initSpotlightAndTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  const tiltCard = document.getElementById('hero-tilt-card');
  if (tiltCard && window.matchMedia('(hover: hover)').matches) {
    tiltCard.addEventListener('pointermove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-ny * 4.5).toFixed(2);
      const ry = (nx * 4.5).toFixed(2);
      tiltCard.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    tiltCard.addEventListener('pointerleave', () => {
      tiltCard.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
    });
  }
}

/* ==========================================================================
   3. Scroll Reveal Choreography
   ========================================================================== */

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.revealDelay || 0);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   4. Theme Polarity Switcher (Obsidian / Chalk)
   ========================================================================== */

function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const labelEl = document.getElementById('theme-label');

  function applyTheme(theme) {
    const next = theme === 'chalk' ? 'chalk' : 'obsidian';
    html.setAttribute('data-theme', next);
    if (labelEl) {
      labelEl.textContent = next.toUpperCase();
    }
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(next === 'chalk'));
    }
  }

  let saved = null;
  try {
    saved = localStorage.getItem(CONFIG.themeStorageKey);
  } catch {
    saved = null;
  }
  applyTheme(saved || 'obsidian');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') === 'chalk' ? 'chalk' : 'obsidian';
      const next = current === 'chalk' ? 'obsidian' : 'chalk';
      applyTheme(next);
      try {
        localStorage.setItem(CONFIG.themeStorageKey, next);
      } catch {
        // Ignore storage restriction
      }
      showToast(`Polarity switched to ${next.toUpperCase()}`);
    });
  }
}

/* ==========================================================================
   5. Mobile Navigation Drawer
   ========================================================================== */

function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  function setDrawerOpen(open) {
    toggleBtn.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      setDrawerOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1020 && !drawer.hidden) {
      setDrawerOpen(false);
    }
  });
}

/* ==========================================================================
   6. Hero Studio Stage Switcher (Studio Photo / CAD Overlay / Lamination)
   ========================================================================== */

function initHeroStage() {
  const tabs = document.querySelectorAll('[data-stage-mode]');
  const viewport = document.getElementById('showcase-viewport');
  const layer = document.getElementById('hero-cad-layer');
  const titleEl = document.getElementById('hero-stage-title');
  if (!tabs.length || !viewport || !layer || !titleEl) return;

  function setMode(mode) {
    const spec = STAGE_MODES[mode];
    if (!spec) return;

    viewport.classList.remove('mode-photo', 'mode-overlay', 'mode-section');
    viewport.classList.add(`mode-${mode}`);
    titleEl.textContent = spec.title;
    layer.innerHTML = spec.svg;

    tabs.forEach((tab) => {
      const active = tab.getAttribute('data-stage-mode') === mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setMode(tab.getAttribute('data-stage-mode')));
  });

  setMode('photo');
}

/* ==========================================================================
   7. Monochrome Tonal Dye-Lot Simulator
   ========================================================================== */

function initTonalSimulator() {
  const btns = document.querySelectorAll('[data-finish]');
  const img = document.getElementById('finish-preview-img');
  const codeEl = document.getElementById('finish-code');
  const nameEl = document.getElementById('finish-name');
  const specEl = document.getElementById('finish-spec');
  const descEl = document.getElementById('finish-desc');

  if (!btns.length || !img || !codeEl || !nameEl) return;

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.finish;
      const tone = TONAL_FINISHES[key];
      if (!tone) return;

      btns.forEach((b) => b.classList.toggle('is-active', b === btn));
      img.style.filter = tone.filter;
      codeEl.textContent = tone.code;
      nameEl.textContent = tone.name;
      specEl.textContent = tone.spec;
      descEl.textContent = tone.desc;
    });
  });
}

/* ==========================================================================
   8. Silhouette Architecture & Interactive Anatomy Inspector
   ========================================================================== */

function initSilhouetteInspector() {
  const silTabs = document.querySelectorAll('[data-silhouette]');
  const cadSvg = document.getElementById('silhouette-cad-svg');
  const hotspotLayer = document.getElementById('hotspot-layer');
  const compList = document.getElementById('component-index-list');

  if (!silTabs.length || !cadSvg || !hotspotLayer || !compList) return;

  const profileCodeEl = document.getElementById('sil-profile-code');
  const profileDimsEl = document.getElementById('sil-profile-dims');
  const moqHintEl = document.getElementById('sil-moq-hint');
  const insTagEl = document.getElementById('ins-sil-tag');
  const insTitleEl = document.getElementById('ins-sil-title');
  const insSummaryEl = document.getElementById('ins-sil-summary');

  const nodeNumEl = document.getElementById('ins-node-num');
  const nodeNameEl = document.getElementById('ins-node-name');
  const nodeDetailEl = document.getElementById('ins-node-detail');
  const nodeMatEl = document.getElementById('ins-node-mat');
  const nodeTolEl = document.getElementById('ins-node-tol');

  let currentSilKey = 'six-panel-pro';
  let currentNodeId = 'crown';

  function selectHotspot(nodeId) {
    const sil = SILHOUETTES[currentSilKey];
    const node = sil.hotspots.find((h) => h.id === nodeId) || sil.hotspots[0];
    currentNodeId = node.id;

    nodeNumEl.textContent = node.num;
    nodeNameEl.textContent = node.title;
    nodeDetailEl.textContent = node.detail;
    nodeMatEl.textContent = node.material;
    nodeTolEl.textContent = node.tolerance;

    hotspotLayer.querySelectorAll('.hotspot-node').forEach((btn) => {
      const active = btn.dataset.hotspot === node.id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    compList.querySelectorAll('.comp-item-btn').forEach((btn) => {
      const active = btn.dataset.hotspot === node.id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderSilhouette(silKey) {
    const sil = SILHOUETTES[silKey];
    if (!sil) return;
    currentSilKey = silKey;

    silTabs.forEach((tab) => {
      const active = tab.dataset.silhouette === silKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    profileCodeEl.textContent = `SPEC SHEET · ${sil.code}`;
    profileDimsEl.textContent = sil.dims;
    moqHintEl.textContent = sil.moq;
    insTagEl.textContent = `${sil.code} · ${sil.name.toUpperCase()}`;
    insTitleEl.textContent = sil.headline;
    insSummaryEl.textContent = sil.summary;

    cadSvg.innerHTML = `
      <defs>
        <pattern id="sil-grid-sm" width="15" height="15" patternUnits="userSpaceOnUse">
          <path d="M 15 0 L 0 0 0 15" fill="none" stroke="currentColor" stroke-opacity="0.06" stroke-width="0.75"/>
        </pattern>
        <pattern id="sil-grid-lg" width="75" height="75" patternUnits="userSpaceOnUse">
          <rect width="75" height="75" fill="url(#sil-grid-sm)"/>
          <path d="M 75 0 L 0 0 0 75" fill="none" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="600" height="380" fill="url(#sil-grid-lg)"/>
      ${sil.svg}
    `;

    hotspotLayer.innerHTML = '';
    compList.innerHTML = '';

    sil.hotspots.forEach((h) => {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'hotspot-node';
      pin.dataset.hotspot = h.id;
      pin.style.left = `${h.x}%`;
      pin.style.top = `${h.y}%`;
      pin.textContent = String(Number(h.num));
      pin.setAttribute('aria-label', `Inspect ${h.title}`);
      pin.addEventListener('click', () => selectHotspot(h.id));
      hotspotLayer.appendChild(pin);

      const listBtn = document.createElement('button');
      listBtn.type = 'button';
      listBtn.className = 'comp-item-btn';
      listBtn.role = 'option';
      listBtn.dataset.hotspot = h.id;

      const numSpan = document.createElement('span');
      numSpan.className = 'comp-item-num';
      numSpan.textContent = h.num;

      const nameSpan = document.createElement('span');
      nameSpan.textContent = h.title;

      listBtn.appendChild(numSpan);
      listBtn.appendChild(nameSpan);
      listBtn.addEventListener('click', () => selectHotspot(h.id));
      compList.appendChild(listBtn);
    });

    selectHotspot(currentNodeId);
  }

  silTabs.forEach((tab) => {
    tab.addEventListener('click', () => renderSilhouette(tab.dataset.silhouette));
  });

  renderSilhouette('six-panel-pro');
}

/* ==========================================================================
   9. Material & Trim Matrix Filtering
   ========================================================================== */

function initMaterialFilter() {
  const buttons = document.querySelectorAll('.filter-btn[data-filter]');
  const cards = document.querySelectorAll('#material-grid .mat-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      cards.forEach((card) => {
        card.hidden = !(filter === 'all' || card.dataset.category === filter);
      });
    });
  });
}

/* ==========================================================================
   10. Interactive OEM Spec Builder
   ========================================================================== */

function initSpecBuilder() {
  const silEl = document.getElementById('sb-silhouette');
  const fabEl = document.getElementById('sb-fabric');
  const brandEl = document.getElementById('sb-branding');
  const closeEl = document.getElementById('sb-closure');
  const qtyEl = document.getElementById('sb-quantity');
  const destEl = document.getElementById('sb-destination');
  const qtyDisplay = document.getElementById('sb-qty-display');
  const presetBtns = document.querySelectorAll('.preset-btn[data-qty]');

  if (!silEl || !fabEl || !brandEl || !closeEl || !qtyEl || !destEl) return;

  const dsTitle = document.getElementById('ds-title');
  const dsTier = document.getElementById('ds-tier');
  const dsShell = document.getElementById('ds-shell');
  const dsTrim = document.getElementById('ds-trim');
  const dsSampleLead = document.getElementById('ds-sample-lead');
  const dsBulkLead = document.getElementById('ds-bulk-lead');
  const dsFabricYield = document.getElementById('ds-fabric-yield');
  const dsCartons = document.getElementById('ds-cartons');
  const dsQc = document.getElementById('ds-qc');
  const feedbackEl = document.getElementById('spec-feedback');

  const loadRfqBtn = document.getElementById('load-to-rfq-btn');
  const copySpecBtn = document.getElementById('copy-spec-btn');
  const printSpecBtn = document.getElementById('print-spec-btn');

  function getBriefSummary() {
    const sil = BUILDER_DATA.silhouettes[silEl.value];
    const fab = BUILDER_DATA.fabrics[fabEl.value];
    const brand = BUILDER_DATA.branding[brandEl.value];
    const closure = BUILDER_DATA.closures[closeEl.value];
    const dest = BUILDER_DATA.destinations[destEl.value];
    const qty = Math.max(150, parseInt(qtyEl.value, 10) || 500);

    let tier = 'STANDARD EXPORT TIER';
    let bulkBase = 28;
    if (qty < 300) {
      tier = 'BOUTIQUE PILOT RUN';
      bulkBase = 22;
    } else if (qty >= 1000 && qty < 2500) {
      tier = 'PROGRAM SCALE TIER';
      bulkBase = 32;
    } else if (qty >= 2500) {
      tier = 'HIGH-VOLUME CONTRACT';
      bulkBase = 38;
    }

    const sampleMin = 10 + brand.sampleDelta;
    const sampleMax = sampleMin + 3;
    const bulkMin = bulkBase + fab.leadDelta + brand.bulkDelta;
    const bulkMax = bulkMin + 5;

    const meters = (qty * sil.yieldPerCap * 1.06).toFixed(1);
    const cartons = Math.ceil(qty / 144);
    const netKg = (qty * sil.baseWeightG * fab.weightMod) / 1000;
    const grossKg = Math.round(netKg + cartons * 1.4);

    return {
      qty,
      tier,
      silLabel: sil.label,
      shellLine: `${fab.label} + ${sil.interlining}`,
      trimLine: `${brand.label} · ${closure.label}`,
      sampleWindow: `${sampleMin} – ${sampleMax} Working Days`,
      bulkWindow: `${bulkMin} – ${bulkMax} Working Days (Post Gold-Seal Approval)`,
      yieldLine: `${meters} Linear Meters (incl. 6% cutting allowance)`,
      packingLine: `${cartons} Master Carton${cartons > 1 ? 's' : ''} (144 pcs/ctn) · ~${grossKg} kg Gross`,
      qcLine: `AQL 2.5 / 4.0 · ${dest.label}`
    };
  }

  function render() {
    const b = getBriefSummary();
    qtyDisplay.textContent = `${b.qty.toLocaleString('en-US')} PCS`;

    presetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.qty) === b.qty);
    });

    dsTitle.textContent = b.silLabel;
    dsTier.textContent = b.tier;
    dsShell.textContent = b.shellLine;
    dsTrim.textContent = b.trimLine;
    dsSampleLead.textContent = b.sampleWindow;
    dsBulkLead.textContent = b.bulkWindow;
    dsFabricYield.textContent = b.yieldLine;
    dsCartons.textContent = b.packingLine;
    dsQc.textContent = b.qcLine;
  }

  function buildPlainBrief() {
    const b = getBriefSummary();
    return [
      `ANIK CAP — PRELIMINARY OEM TECH PACK`,
      `Entity: ${CONFIG.companyName} (RJSC Reg. ${CONFIG.registrationNo})`,
      `Facility: ${CONFIG.address}`,
      `----------------------------------------`,
      `Silhouette: ${b.silLabel}`,
      `Order Volume: ${b.qty.toLocaleString('en-US')} pcs (${b.tier})`,
      `Shell & Interlining: ${b.shellLine}`,
      `Decoration & Closure: ${b.trimLine}`,
      `Est. Sample Lead: ${b.sampleWindow}`,
      `Est. Bulk Production: ${b.bulkWindow}`,
      `Est. Shell Consumption: ${b.yieldLine}`,
      `Carton Logistics: ${b.packingLine}`,
      `Inspection & Corridor: ${b.qcLine}`
    ].join('\n');
  }

  [silEl, fabEl, brandEl, closeEl, qtyEl, destEl].forEach((el) => {
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      qtyEl.value = btn.dataset.qty;
      render();
    });
  });

  if (loadRfqBtn) {
    loadRfqBtn.addEventListener('click', () => {
      const b = getBriefSummary();
      const rfqQty = document.getElementById('rfq-qty');
      const rfqSpec = document.getElementById('rfq-spec');
      const rfqResult = document.getElementById('rfq-result');
      const rfqForm = document.getElementById('rfq-form');

      if (rfqForm && rfqResult && !rfqResult.hidden) {
        rfqResult.hidden = true;
        rfqForm.hidden = false;
      }
      if (rfqQty) rfqQty.value = String(b.qty);
      if (rfqSpec) rfqSpec.value = buildPlainBrief();

      feedbackEl.textContent = 'Specification loaded into RFQ Dispatch form.';
      showToast('Tech pack loaded into RFQ form');
      const contactSection = document.getElementById('contact');
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (copySpecBtn) {
    copySpecBtn.addEventListener('click', () => {
      copyText(buildPlainBrief())
        .then(() => {
          feedbackEl.textContent = 'Preliminary tech pack copied to clipboard.';
          showToast('Tech pack copied to clipboard');
        })
        .catch(() => {
          feedbackEl.textContent = 'Clipboard unavailable — use Print Sheet or Load into RFQ.';
        });
    });
  }

  if (printSpecBtn) {
    printSpecBtn.addEventListener('click', () => window.print());
  }

  render();
}

/* ==========================================================================
   11. Production RFQ Compiler & Validation
   ========================================================================== */

function initRfqForm() {
  const form = document.getElementById('rfq-form');
  const resultBox = document.getElementById('rfq-result');
  if (!form || !resultBox) return;

  const nameInput = document.getElementById('rfq-name');
  const companyInput = document.getElementById('rfq-company');
  const emailInput = document.getElementById('rfq-email');
  const qtyInput = document.getElementById('rfq-qty');
  const specInput = document.getElementById('rfq-spec');

  const refEl = document.getElementById('rfq-ref-code');
  const previewEl = document.getElementById('rfq-preview');
  const mailtoLink = document.getElementById('rfq-mailto-link');
  const downloadBtn = document.getElementById('rfq-download-btn');
  const copyBtn = document.getElementById('rfq-copy-btn');
  const resetBtn = document.getElementById('rfq-reset-btn');

  let compiledDossier = '';
  let compiledRef = '';

  function setError(input, errId, msg) {
    const errEl = document.getElementById(errId);
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = msg;
    } else {
      input.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  }

  function validate() {
    let firstInvalid = null;

    if (nameInput.value.trim().length < 2) {
      setError(nameInput, 'err-name', 'Enter your full name.');
      firstInvalid = firstInvalid || nameInput;
    } else {
      setError(nameInput, 'err-name', '');
    }

    if (companyInput.value.trim().length < 2) {
      setError(companyInput, 'err-company', 'Enter your company or brand name.');
      firstInvalid = firstInvalid || companyInput;
    } else {
      setError(companyInput, 'err-company', '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim())) {
      setError(emailInput, 'err-email', 'Enter a valid business email address.');
      firstInvalid = firstInvalid || emailInput;
    } else {
      setError(emailInput, 'err-email', '');
    }

    const qtyVal = Number(qtyInput.value);
    if (!Number.isFinite(qtyVal) || qtyVal < 100) {
      setError(qtyInput, 'err-qty', 'Minimum inquiry quantity is 100 pcs.');
      firstInvalid = firstInvalid || qtyInput;
    } else {
      setError(qtyInput, 'err-qty', '');
    }

    if (specInput.value.trim().length < 15) {
      setError(specInput, 'err-spec', 'Provide at least 15 characters describing cap specs or requirements.');
      firstInvalid = firstInvalid || specInput;
    } else {
      setError(specInput, 'err-spec', '');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    const now = new Date();
    const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    compiledRef = `AC-RFQ-${ymd}-${rand}`;

    compiledDossier = [
      `==================================================`,
      `REQUEST FOR QUOTATION — ${CONFIG.companyName}`,
      `Reference ID: ${compiledRef}`,
      `Generated: ${now.toISOString()}`,
      `Addressed To: ${CONFIG.companyName} (${CONFIG.address})`,
      `RJSC Registration: ${CONFIG.registrationNo}`,
      `==================================================`,
      `BUYER CONTACT`,
      `Name: ${nameInput.value.trim()}`,
      `Company / Label: ${companyInput.value.trim()}`,
      `Work Email: ${emailInput.value.trim()}`,
      `Target Order Volume: ${Number(qtyInput.value).toLocaleString('en-US')} pcs`,
      `--------------------------------------------------`,
      `PROJECT & SPECIFICATION BRIEF`,
      specInput.value.trim(),
      `==================================================`
    ].join('\n');

    refEl.textContent = `REF: ${compiledRef}`;
    previewEl.textContent = compiledDossier;

    const subject = encodeURIComponent(`[${compiledRef}] Headwear Production RFQ — ${companyInput.value.trim()}`);
    const body = encodeURIComponent(compiledDossier);
    mailtoLink.href = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;

    form.hidden = true;
    resultBox.hidden = false;
    showToast(`Compiled ${compiledRef}`);
  });

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const blob = new Blob([compiledDossier], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${compiledRef || 'ANIK-CAP-RFQ'}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('RFQ dossier downloaded');
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyText(compiledDossier).then(() => showToast('RFQ dossier copied to clipboard'));
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resultBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }
}

/* ==========================================================================
   12. Secondary Page & Boot
   ========================================================================== */

function initIncorporationPage() {
  const printBtn = document.getElementById('print-dossier-page');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollReveal();
  initAmbientCanvas();
  initSpotlightAndTilt();
  initMobileMenu();
  initHeroStage();
  initTonalSimulator();
  initSilhouetteInspector();
  initMaterialFilter();
  initSpecBuilder();
  initRfqForm();
  initIncorporationPage();
});
