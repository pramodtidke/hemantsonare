/* Animated line illustrations for the five initiatives on the homepage (see css/20-initiatives.css).
   One SVG per initiative, same order as the list in icons.js. Colours come from the site tokens,
   and any fill="var(--ink)" is turned into the accent colour by css/12-accent.css. */
var H='<svg class="ia" viewBox="0 0 400 300" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
var IA=[

/* 1. Cotton Vidarbha: farm to fashion */
H+'<path d="M20 252h360" stroke="var(--line)"/>'+
'<g class="spin"><circle cx="330" cy="62" r="18" fill="var(--bg)"/><path d="M330 28v10M330 86v10M296 62h10M354 62h10M306 38l7 7M347 79l7 7M354 38l-7 7M313 79l-7 7" stroke="var(--mute)"/></g>'+
'<g class="sway"><path d="M62 252V150M62 214c-14-6-20-16-22-28M62 200c12-6 18-14 20-26"/><g fill="var(--bg)"><circle cx="62" cy="138" r="12"/><circle cx="50" cy="150" r="12"/><circle cx="74" cy="150" r="12"/></g></g>'+
'<g class="sway d1"><path d="M112 252V138M112 210c-14-6-20-16-22-28M112 196c12-6 18-14 20-26"/><g fill="var(--bg)"><circle cx="112" cy="126" r="12"/><circle cx="100" cy="138" r="12"/><circle cx="124" cy="138" r="12"/></g></g>'+
'<g class="sway d2"><path d="M162 252V158M162 220c-12-5-18-14-20-24M162 208c10-5 16-12 18-22"/><g fill="var(--bg)"><circle cx="162" cy="146" r="11"/><circle cx="151" cy="157" r="11"/><circle cx="173" cy="157" r="11"/></g></g>'+
'<path class="flow" d="M184 150c26-34 48-34 72-6" stroke="var(--mute)" stroke-dasharray="3 9"/>'+
'<path d="M252 136l5 9-10 2z" fill="var(--ink)" stroke="none"/>'+
'<g class="bob"><path d="M268 132l28-14c5 9 12 13 20 13s15-4 20-13l28 14-16 30-14-8v90h-76v-90l-14 8z" fill="var(--bg)"/><path d="M296 118c5 10 12 14 20 14s15-4 20-14" stroke="var(--mute)"/><path d="M316 140v100" stroke="var(--mute)" stroke-dasharray="2 7"/></g>'+
'<g class="spin"><circle cx="226" cy="232" r="14" fill="var(--bg)"/><circle cx="226" cy="232" r="4" fill="var(--ink)" stroke="none"/><path d="M226 218v-6M226 252v-6M212 232h-6M246 232h-6" stroke="var(--mute)"/></g>'+
'</svg>',

/* 2. Empowerment Foundation: a hub with five people around it */
H+'<g class="spin slow"><circle cx="200" cy="150" r="104" stroke="var(--mute)" stroke-dasharray="2 9"/><circle cx="200" cy="46" r="5" fill="var(--ink)" stroke="none"/></g>'+
'<circle class="ping" cx="200" cy="150" r="30" stroke="var(--ink)"/><circle class="ping d1" cx="200" cy="150" r="30" stroke="var(--ink)"/>'+
'<path d="M200 150L200 70M200 150L276 125M200 150L247 214M200 150L153 214M200 150L124 125" stroke="var(--mute)"/>'+
'<circle cx="200" cy="150" r="30" fill="var(--bg)"/><path d="M200 164c-14-9-18-15-18-22a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 7-4 13-18 22z" fill="var(--ink)" stroke="none"/>'+
'<g class="bob"><circle cx="200" cy="62" r="22" fill="var(--bg)"/><circle cx="200" cy="55" r="7"/><path d="M187 76c0-9 6-13 13-13s13 4 13 13"/></g>'+
'<g class="bob d1"><circle cx="284" cy="122" r="22" fill="var(--bg)"/><circle cx="284" cy="115" r="7"/><path d="M271 136c0-9 6-13 13-13s13 4 13 13"/></g>'+
'<g class="bob d2"><circle cx="252" cy="220" r="22" fill="var(--bg)"/><circle cx="252" cy="213" r="7"/><path d="M239 234c0-9 6-13 13-13s13 4 13 13"/></g>'+
'<g class="bob d3"><circle cx="148" cy="220" r="22" fill="var(--bg)"/><circle cx="148" cy="213" r="7"/><path d="M135 234c0-9 6-13 13-13s13 4 13 13"/></g>'+
'<g class="bob d4"><circle cx="116" cy="122" r="22" fill="var(--bg)"/><circle cx="116" cy="115" r="7"/><path d="M103 136c0-9 6-13 13-13s13 4 13 13"/></g>'+
'</svg>',

/* 3. Texcellence Institute of Design: drafting a pattern */
H+'<path d="M20 262h360" stroke="var(--line)"/>'+
'<g stroke="var(--line)" stroke-width="1.2"><path d="M222 74h150M222 104h150M222 134h150M222 164h150M222 194h150M222 224h150M252 54v190M282 54v190M312 54v190M342 54v190"/></g>'+
'<rect x="212" y="54" width="170" height="190" rx="6" fill="none"/>'+
'<path class="draw" pathLength="1" d="M244 226c-10-44 0-92 28-114 14 20 44 20 66 0 14 24 20 64 8 114z" stroke="var(--ink)"/>'+
'<path d="M262 150h60M262 178h60" stroke="var(--mute)" stroke-dasharray="3 6"/>'+
'<circle cx="130" cy="64" r="9" fill="var(--bg)"/><path d="M130 73v10"/>'+
'<path d="M102 96c10 8 18 10 28 10s18-2 28-10l8 46c0 22-8 44-14 66h-44c-6-22-14-44-14-66z" fill="var(--bg)"/>'+
'<path d="M98 144c20 8 52 8 62 0" stroke="var(--ink)" stroke-dasharray="4 5" class="flow"/>'+
'<path d="M130 208v46M104 262h52"/>'+
'<g class="slide"><rect x="40" y="272" width="320" height="14" rx="3" fill="var(--bg)" stroke="var(--mute)" stroke-width="1.6"/><path d="M60 272v7M80 272v5M100 272v7M120 272v5M140 272v7M160 272v5M180 272v7M200 272v5M220 272v7M240 272v5M260 272v7M280 272v5M300 272v7M320 272v5M340 272v7" stroke="var(--mute)" stroke-width="1.6"/></g>'+
'</svg>',

/* 4. Texcellence Clothing: a sewing machine stitching */
H+'<path d="M20 262h360" stroke="var(--line)"/>'+
'<rect x="60" y="238" width="280" height="24" rx="6" fill="var(--bg)"/>'+
'<path d="M96 120h196c12 0 20 8 20 20v98h-34V150h-134v88H96z" fill="var(--bg)"/>'+
'<rect x="96" y="104" width="216" height="38" rx="10" fill="var(--bg)"/>'+
'<g class="spin"><circle cx="326" cy="124" r="20" fill="var(--bg)"/><path d="M326 106v36M308 124h36" stroke="var(--mute)"/></g>'+
'<g class="spin"><circle cx="190" cy="82" r="14" fill="var(--bg)"/><path d="M178 82h24M190 70v24" stroke="var(--mute)"/></g><path d="M190 96v8" stroke="var(--mute)"/>'+
'<path d="M116 142v26" stroke="var(--mute)"/>'+
'<g class="needle"><path d="M116 168v38"/><circle cx="116" cy="208" r="3" fill="var(--ink)" stroke="none"/></g>'+
'<path d="M40 230c40 4 70-4 100-4s90 8 130 4l40-6" stroke="var(--mute)"/>'+
'<path class="flow fast" d="M40 226h76" stroke="var(--ink)" stroke-dasharray="7 7"/>'+
'<path d="M96 226h40" stroke="var(--mute)"/>'+
'<path d="M296 224h60v16h-60z" fill="var(--bg)"/>'+
'</svg>',

/* 5. MPCC Industry Cell: factories, network and growth */
H+'<path d="M20 252h360" stroke="var(--line)"/>'+
'<path d="M36 252V172l24-20v20l24-20v20l24-20v20h14v80z" fill="var(--bg)"/>'+
'<rect x="112" y="116" width="12" height="56" fill="var(--bg)"/>'+
'<circle class="smoke" cx="118" cy="104" r="6"/><circle class="smoke d1" cx="118" cy="104" r="6"/><circle class="smoke d2" cx="118" cy="104" r="6"/>'+
'<rect x="146" y="132" width="80" height="120" fill="var(--bg)"/>'+
'<path d="M162 152h12M184 152h12M206 152h12M162 176h12M184 176h12M206 176h12M162 200h12M184 200h12M206 200h12" stroke="var(--mute)"/>'+
'<rect x="242" y="92" width="56" height="160" fill="var(--bg)"/>'+
'<path d="M256 112h28M256 136h28M256 160h28M256 184h28" stroke="var(--mute)"/><path d="M262 252v-32h16v32"/>'+
'<path class="flow" d="M118 94L186 76 270 60" stroke="var(--ink)" stroke-dasharray="3 7"/>'+
'<g fill="var(--ink)" stroke="none"><circle class="pulse" cx="118" cy="94" r="6"/><circle class="pulse d1" cx="186" cy="76" r="6"/><circle class="pulse d2" cx="270" cy="60" r="6"/></g>'+
'<g class="grow-bars" stroke="none" fill="var(--ink)"><rect class="gb" x="318" y="212" width="16" height="40"/><rect class="gb d1" x="340" y="172" width="16" height="80"/><rect class="gb d2" x="362" y="132" width="16" height="120"/></g>'+
'</svg>'
];
