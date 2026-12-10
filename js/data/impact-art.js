/* Animated line illustrations for "Where the work lands" (homepage #impact, see css/21-impact.css).
   Same drawing language as initiative-art.js (css/20-initiatives.css supplies the .ia motion classes).
   IMP = one scene per area, in card order. IMI = a small line icon per area for the card badge. */
var IH='<svg class="ia" viewBox="0 0 400 300" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
var IMP=[

/* 1. Education: an open book, pages turning, a cap above it and ideas rising */
IH+'<path d="M20 262h360" stroke="var(--line)"/>'+
'<g class="spin slow"><circle cx="200" cy="150" r="118" stroke="var(--line)" stroke-dasharray="2 10"/><circle cx="200" cy="32" r="5" fill="var(--ink)" stroke="none"/></g>'+
'<path d="M200 250c-34-16-86-16-120-6v-72c34-10 86-10 120 6z" fill="var(--bg)"/>'+
'<path d="M200 250c34-16 86-16 120-6v-72c-34-10-86-10-120 6z" fill="var(--bg)"/>'+
'<path d="M200 178v72" stroke="var(--mute)"/>'+
'<path d="M104 190c26-4 56-2 80 8M104 208c26-4 56-2 80 8M104 226c26-4 56-2 80 8" stroke="var(--mute)"/>'+
'<g class="flip"><path d="M200 178c30-14 70-16 102-8v70c-32-8-72-6-102 10z" fill="var(--bg)"/><path d="M222 196c20-6 46-6 66-2M222 214c20-6 46-6 66-2" stroke="var(--mute)"/></g>'+
'<path class="flow" d="M200 164v-34" stroke="var(--ink)" stroke-dasharray="3 9"/>'+
'<g class="bob"><path d="M200 66l76 30-76 30-76-30z" fill="var(--bg)"/><path d="M160 112v24c0 12 18 20 40 20s40-8 40-20v-24"/><path d="M276 96v40" stroke="var(--mute)"/><circle cx="276" cy="142" r="5" fill="var(--ink)" stroke="none"/></g>'+
'<g fill="var(--ink)" stroke="none"><circle class="pulse" cx="92" cy="110" r="5"/><circle class="pulse d2" cx="318" cy="64" r="5"/><circle class="pulse d1" cx="330" cy="196" r="4"/></g>'+
'<circle class="ping" cx="92" cy="110" r="10" stroke="var(--ink)"/>'+
'</svg>',

/* 2. Textiles and clothing: spool, thread, needle and a dress taking shape */
IH+'<path d="M20 262h360" stroke="var(--line)"/>'+
'<g class="bob"><rect x="52" y="162" width="56" height="12" rx="4" fill="var(--bg)"/><rect x="52" y="234" width="56" height="12" rx="4" fill="var(--bg)"/><path d="M62 174h36v60H62z" fill="var(--bg)"/><path d="M62 188l36 8M62 202l36 8M62 216l36 8" stroke="var(--mute)"/></g>'+
'<path class="flow" d="M108 178c36-40 70 20 106-14" stroke="var(--ink)" stroke-dasharray="3 9"/>'+
'<g class="needle"><path d="M216 112v52"/><circle cx="216" cy="118" r="3" fill="var(--ink)" stroke="none"/></g>'+
'<circle cx="290" cy="94" r="9" fill="var(--bg)"/><path d="M290 103v8"/>'+
'<path d="M266 112c6 8 14 12 24 12s18-4 24-12l10 38-14 8 32 80H238l32-80-14-8z" fill="var(--bg)"/>'+
'<path d="M270 158h40" stroke="var(--mute)" stroke-dasharray="3 6"/>'+
'<path class="draw" pathLength="1" d="M246 222c28 12 70 12 88 0" stroke="var(--ink)"/>'+
'<path d="M290 238v14M270 252h40"/>'+
'<g class="spin"><circle cx="168" cy="226" r="16" fill="var(--bg)"/><circle cx="168" cy="226" r="3" fill="var(--ink)" stroke="none"/><path d="M160 220l16 12M176 220l-16 12" stroke="var(--mute)"/></g>'+
'<circle class="ping" cx="216" cy="164" r="8" stroke="var(--ink)"/>'+
'</svg>',

/* 3. Agriculture: cotton swaying under the sun, rain and a new sprout */
IH+'<path d="M20 252h360" stroke="var(--line)"/>'+
'<path d="M20 272c90-14 270-14 360 0" stroke="var(--line)"/>'+
'<g class="spin"><circle cx="334" cy="60" r="20" fill="var(--bg)"/><path d="M334 24v10M334 86v10M298 60h10M360 60h10M308 34l7 7M353 79l7 7M360 34l-7 7M315 79l-7 7" stroke="var(--mute)"/></g>'+
'<g class="sway"><path d="M70 252V140M70 214c-16-6-22-18-24-30M70 198c14-6 20-16 22-28"/><g fill="var(--bg)"><circle cx="70" cy="128" r="13"/><circle cx="57" cy="141" r="13"/><circle cx="83" cy="141" r="13"/></g></g>'+
'<g class="sway d1"><path d="M142 252V124M142 212c-16-6-22-18-24-30M142 196c14-6 20-16 22-28"/><g fill="var(--bg)"><circle cx="142" cy="112" r="13"/><circle cx="129" cy="125" r="13"/><circle cx="155" cy="125" r="13"/></g></g>'+
'<g class="sway d2"><path d="M214 252V150M214 220c-14-5-20-16-22-26M214 206c12-5 18-14 20-24"/><g fill="var(--bg)"><circle cx="214" cy="138" r="12"/><circle cx="202" cy="150" r="12"/><circle cx="226" cy="150" r="12"/></g></g>'+
'<path class="draw" pathLength="1" d="M290 252c0-30 2-50 12-66M302 186c-14-2-22-10-24-22M302 186c12-4 20-12 22-24" stroke="var(--ink)"/>'+
'<g fill="var(--ink)" stroke="none"><circle class="bob" cx="104" cy="78" r="3.5"/><circle class="bob d2" cx="180" cy="62" r="3.5"/><circle class="bob d3" cx="250" cy="92" r="3.5"/></g>'+
'<ellipse class="ping" cx="178" cy="252" rx="10" ry="3" stroke="var(--ink)"/>'+
'</svg>',

/* 4. Women and youth: two people climbing steps together toward a star */
IH+'<path d="M20 262h360" stroke="var(--line)"/>'+
'<g fill="var(--bg)"><path d="M50 262v-40h70v40z"/><path d="M120 262v-70h70v70z"/><path d="M190 262v-100h70v100z"/><path d="M260 262v-130h70v130z"/></g>'+
'<path class="flow" d="M168 142c30-40 60-46 84-38" stroke="var(--ink)" stroke-dasharray="3 9"/>'+
'<g class="bob"><circle cx="154" cy="150" r="13" fill="var(--bg)"/><path d="M132 192c0-26 8-38 22-38s22 12 22 38z" fill="var(--bg)"/><path d="M144 172h20" stroke="var(--mute)"/></g>'+
'<g class="bob d2"><circle cx="294" cy="90" r="12" fill="var(--bg)"/><path d="M274 132c0-24 7-36 20-36s20 12 20 36z" fill="var(--bg)"/><path d="M284 114l10 8 10-8" stroke="var(--mute)"/></g>'+
'<g class="spin slow"><circle cx="346" cy="52" r="26" stroke="var(--line)" stroke-dasharray="2 8"/></g>'+
'<path class="bob d1" d="M346 36l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="var(--ink)" stroke="none"/>'+
'<circle class="ping" cx="346" cy="54" r="12" stroke="var(--ink)"/>'+
'<path d="M80 244h18M146 214h18M216 184h18M286 154h18" stroke="var(--mute)"/>'+
'</svg>',

/* 5. Entrepreneurship: an idea, a coin and a rising chart with a drawn arrow */
IH+'<path d="M20 262h360" stroke="var(--line)"/>'+
'<g class="spin"><path d="M100 54v12M100 168v12M40 112h12M148 112h12M56 68l8 8M136 148l8 8M144 68l-8 8M64 148l-8 8" stroke="var(--mute)"/></g>'+
'<circle class="ping" cx="100" cy="112" r="34" stroke="var(--ink)"/><circle class="ping d1" cx="100" cy="112" r="34" stroke="var(--ink)"/>'+
'<g class="bob"><circle cx="100" cy="112" r="32" fill="var(--bg)"/><path d="M88 120l12-14 12 14M100 106v-6" stroke="var(--mute)"/><rect x="88" y="144" width="24" height="16" rx="4" fill="var(--bg)"/><path d="M92 152h16" stroke="var(--mute)"/><circle cx="100" cy="124" r="4" fill="var(--ink)" stroke="none"/></g>'+
'<g class="bob d2"><circle cx="124" cy="226" r="22" fill="var(--bg)"/><path d="M124 212v28M114 220h16a7 7 0 0 1 0 14h-16" stroke="var(--mute)"/></g>'+
'<g fill="var(--bg)"><rect x="206" y="202" width="24" height="50"/><rect x="244" y="172" width="24" height="80"/><rect x="282" y="142" width="24" height="110"/></g>'+
'<g stroke="none" fill="var(--ink)"><rect class="gb" x="206" y="202" width="24" height="50"/><rect class="gb d1" x="244" y="172" width="24" height="80"/><rect class="gb d2" x="282" y="142" width="24" height="110"/><rect class="gb d3" x="320" y="112" width="24" height="140"/></g>'+
'<path class="draw" pathLength="1" d="M200 184l44-34 30 14 66-66" stroke="var(--ink)"/><path d="M326 100h16v16"/>'+
'</svg>'
];
var IMI=[
'<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>',
'<path d="M12 8V6.5a2 2 0 1 1 2 2M12 8l9 6.5a1.4 1.4 0 0 1-.8 2.5H3.8A1.4 1.4 0 0 1 3 14.5z"/>',
'<path d="M12 21V11M12 15c-4 0-6-2-6-5 4 0 6 2 6 5zM12 12c0-4 2-6 6-6 0 4-2 6-6 6z"/>',
'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
'<path d="M4 20h16M7 20v-6M12 20V8M17 20v-10M5 9l5-4 4 3 5-4"/>'
];
