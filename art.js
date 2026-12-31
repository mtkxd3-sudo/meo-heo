// Tranh: sân thượng, mèo, heo (đồ đeo nằm ở items.js)
{
const K = 'stroke="#2b1a12" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const line = 'fill="none" ' + K;
const glove = (x, y, c, d) => `<g transform="translate(${x} ${y})"><rect x="-17" y="12" width="32" height="17" rx="5" fill="#fff" ${K}/><path d="M-25 2C-27-20-9-29 6-27S29-14 27 4 10 21-4 20-24 14-25 2Z" fill="${c}" ${K}/><path d="M-22 6C-20 14-10 18 0 18 14 18 24 12 25 2 18 10 4 12-6 10-14 9-20 8-22 6Z" fill="${d}"/><path d="M-8-8q9 5 8 15" ${line}/><path d="M6-19q8 1 11 8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`;
const x = (cx, cy, r) => `<path d="M${cx - r} ${cy - r}l${2 * r} ${2 * r}M${cx + r} ${cy - r}l${-2 * r} ${2 * r}" fill="none" stroke="#2b1a12" stroke-width="7" stroke-linecap="round"/>`;

const put = (slot, id, at) => { const i = id && ITEM(slot, id); return i?.s ? `<g transform="translate(${at})">${i.s}</g>` : ''; };
const wear = (w, top, eye, neck) => put('neck', w.neck, neck) + put('head', w.head, top) + put('eye', w.eye, eye);
const aura = (w, at) => put('aura', w.aura, at);
let gid = 0;
// đổi màu lông: thay bảng màu gốc bằng màu của món đã mua, đồ đeo thì giữ nguyên màu
function dye(svg, base, id, dots) {
 const k = id && ITEM('skin', id); if (!k) return svg.replace('<!--sky-->', '');
 const g = 'fur' + ++gid, flat = k.m[0] === k.m[1], main = flat ? k.m[0] : `url(#${g})`;
 for (const [c, to] of Object.entries(base)) svg = svg.replaceAll(c, to === 'm' ? main : k[to]);
 const st = !k.st ? '' : dots.map((p, i) => `<path class="tw" d="M${p[0]} ${p[1] - p[2]}l${p[2] * .3} ${p[2] * .7} ${p[2] * .7} ${p[2] * .3}-${p[2] * .7} ${p[2] * .3}-${p[2] * .3} ${p[2] * .7}-${p[2] * .3}-${p[2] * .7}-${p[2] * .7}-${p[2] * .3} ${p[2] * .7}-${p[2] * .3}Z" fill="#fff"/>`).join('');
 return svg.replace('<!--sky-->', st).replace('<g class="bob">', (flat ? '' : `<defs><linearGradient id="${g}" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="${k.m[0]}"/><stop offset="1" stop-color="${k.m[1]}"/></linearGradient></defs>`) + '<g class="bob">');
}
const CATC = { '#f59a31': 'm', '#d97a18': 'd', '#a94c0c': 'x', '#b9560f': 'x' }, PIGC = { '#ffb0c2': 'm', '#ee8aa2': 'd', '#f58aa3': 'm' };

const cat = w => dye(`<svg viewBox="0 0 240 262" role="img" aria-label="Mèo cam"><ellipse cx="120" cy="254" rx="84" ry="9" fill="#14292e" opacity=".28"/>${aura(w, '122 128')}<g class="bob">
<g class="tail"><path d="M66 214C16 216 6 170 24 132" fill="none" stroke="#2b1a12" stroke-width="28" stroke-linecap="round"/><path d="M66 214C16 216 6 170 24 132" fill="none" stroke="#f59a31" stroke-width="18" stroke-linecap="round"/><path d="M19 152Q19 142 24 132" fill="none" stroke="#b9560f" stroke-width="18" stroke-linecap="round"/></g>
<path d="M68 248C50 200 64 150 122 150s72 50 54 98Z" fill="#f59a31" ${K}/><path d="M70 246C54 200 66 160 98 153 80 180 78 216 92 246Z" fill="#d97a18"/><ellipse cx="130" cy="214" rx="30" ry="32" fill="#fff4e2"/>
<ellipse cx="94" cy="247" rx="25" ry="11" fill="#fff4e2" ${K}/><ellipse cx="152" cy="247" rx="25" ry="11" fill="#fff4e2" ${K}/>
<path d="M50 82L42 20Q44 8 56 14L104 44Z" fill="#f59a31" ${K}/><path d="M140 44L188 14Q200 8 202 20L194 82Z" fill="#f59a31" ${K}/><path d="M58 66L54 30L82 48Z" fill="#ff9d9d"/><path d="M186 66L190 30L162 48Z" fill="#ff9d9d"/>
<path d="M36 106C36 62 74 37 122 37s86 25 86 69-38 70-86 70-86-26-86-70Z" fill="#f59a31" ${K}/><path d="M39 108C39 76 56 56 80 47 58 74 58 138 92 171 58 164 39 142 39 108Z" fill="#d97a18"/>
<path d="M126 42v20M106 45l5 17M146 45l-5 17M203 104h-15M200 122l-14-3M42 108h12M45 126l12-3" fill="none" stroke="#a94c0c" stroke-width="8" stroke-linecap="round"/>
<ellipse cx="78" cy="132" rx="12" ry="7" fill="#ff8d6b"/><ellipse cx="186" cy="132" rx="10" ry="7" fill="#ff8d6b"/>
<ellipse cx="118" cy="138" rx="19" ry="14" fill="#fff4e2"/><ellipse cx="146" cy="138" rx="19" ry="14" fill="#fff4e2"/>
<path d="M88 142l-34-3M88 149l-32 7M176 142l32-4M176 149l30 7" fill="none" stroke="#2b1a12" stroke-width="3" stroke-linecap="round"/>
<path d="M123 123h18l-9 10Z" fill="#e2475f" ${K} stroke-width="3"/><path d="M132 134v5q-7 9-16 3M132 139q7 9 16 3" fill="none" stroke="#2b1a12" stroke-width="4" stroke-linecap="round"/>
<!--sky--><g class="e-n"><ellipse cx="100" cy="106" rx="15" ry="19" fill="#2b1a12"/><ellipse cx="164" cy="106" rx="15" ry="19" fill="#2b1a12"/><circle cx="106" cy="98" r="6.5" fill="#fff"/><circle cx="170" cy="98" r="6.5" fill="#fff"/><circle cx="95" cy="115" r="3" fill="#fff"/><circle cx="159" cy="115" r="3" fill="#fff"/></g>
<g class="e-h"><path d="M88 95l24 11-24 11M176 95l-24 11 24 11" ${line} stroke-width="7"/><ellipse cx="132" cy="150" rx="9" ry="10" fill="#7a1f2b"/></g>
<g class="e-k">${x(100, 106, 11)}${x(164, 106, 11)}<path d="M136 144q2 20 14 16 6-3 2-16Z" fill="#e2475f" ${K} stroke-width="3"/></g>
<g class="e-w"><path d="M85 111q15-20 30 0M149 111q15-20 30 0" ${line} stroke-width="7"/><path d="M118 143q14 22 28 0Z" fill="#7a1f2b"/></g>
<path d="M82 172q40 18 80 0" fill="none" stroke="#2b1a12" stroke-width="16" stroke-linecap="round"/><path d="M82 172q40 18 80 0" fill="none" stroke="#1f9fae" stroke-width="8" stroke-linecap="round"/><circle cx="124" cy="187" r="10" fill="#ffcf33" ${K} stroke-width="4"/>
${glove(66, 200, '#d92b22', '#a81712')}${glove(190, 190, '#d92b22', '#a81712')}</g></svg>`, CATC, w.skin, [[62, 84, 9], [178, 66, 10], [84, 156, 7], [188, 146, 8], [92, 206, 8], [156, 170, 6]]).replace(/<\/g><\/svg>$/, wear(w, '122 44', '132 106', '122 180') + '</g></svg>');

const pig = w => dye(`<svg viewBox="0 0 262 262" role="img" aria-label="Heo mập"><ellipse cx="130" cy="254" rx="108" ry="10" fill="#14292e" opacity=".28"/>${aura(w, '134 128')}<g class="bob">
<path d="M34 178C8 178 4 152 20 150s14 22-2 20" fill="none" stroke="#2b1a12" stroke-width="13" stroke-linecap="round"/><path d="M34 178C8 178 4 152 20 150s14 22-2 20" fill="none" stroke="#f58aa3" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="94" cy="248" rx="24" ry="11" fill="#8c3e50" ${K}/><ellipse cx="172" cy="248" rx="24" ry="11" fill="#8c3e50" ${K}/>
<path d="M24 178C24 130 68 104 130 104s106 26 106 74-34 70-106 70S24 226 24 178Z" fill="#ffb0c2" ${K}/><path d="M27 180C27 152 40 132 62 120 46 156 56 214 104 245 54 240 27 218 27 180Z" fill="#ee8aa2"/>
<path d="M50 126C36 142 28 162 28 184Q130 222 233 184C233 160 224 140 208 125Z" fill="#fffdf5" ${K}/><path d="M60 128Q46 156 48 190M88 140Q80 170 82 200M118 146v58M150 146q2 30 0 57M182 140q8 30 4 57" fill="none" stroke="#c9d6d6" stroke-width="4"/>
<path d="M33 216Q130 254 228 216C218 240 184 249 130 249S42 240 33 216Z" fill="#1f9fae" ${K}/><path d="M66 226l6 18M100 233l3 14M162 233l-3 14M196 226l-7 18M46 230Q130 256 214 230" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
<path d="M134 216q7 6 14 0" ${line} stroke-width="4"/>
<path d="M88 54C66 20 88 2 122 30Z" fill="#f58aa3" ${K}/><path d="M166 30C196 0 222 16 202 56Z" fill="#f58aa3" ${K}/>
<path d="M66 88C66 48 100 24 144 24s78 24 78 64-34 62-78 62-78-22-78-62Z" fill="#ffb0c2" ${K}/><path d="M69 90C69 62 84 44 106 34 88 64 90 116 118 146 88 140 69 120 69 90Z" fill="#ee8aa2"/>
<path d="M106 150q38 22 78 0" ${line} stroke-width="4"/>
<ellipse cx="96" cy="108" rx="12" ry="7" fill="#ff7f94"/><ellipse cx="208" cy="106" rx="9" ry="7" fill="#ff7f94"/>
<!--sky--><ellipse cx="156" cy="102" rx="34" ry="23" fill="#f7829c" ${K}/><ellipse cx="145" cy="102" rx="6" ry="9" fill="#8c3e50"/><ellipse cx="168" cy="102" rx="6" ry="9" fill="#8c3e50"/>
<g class="e-n"><ellipse cx="120" cy="74" rx="9" ry="11" fill="#2b1a12"/><ellipse cx="186" cy="74" rx="9" ry="11" fill="#2b1a12"/><circle cx="123" cy="71" r="3.5" fill="#fff"/><circle cx="189" cy="71" r="3.5" fill="#fff"/><path d="M106 67h28M172 67h28" stroke="#2b1a12" stroke-width="6" stroke-linecap="round"/><path d="M104 52l28 5M174 57l28-5" stroke="#8c3e50" stroke-width="8" stroke-linecap="round"/><path d="M134 132q22 12 46-2" ${line} stroke-width="4"/></g>
<g class="e-h"><path d="M108 63l22 10-22 10M198 63l-22 10 22 10" ${line} stroke-width="7"/><ellipse cx="156" cy="136" rx="11" ry="9" fill="#7a1f2b"/></g>
<g class="e-k">${x(120, 74, 10)}${x(186, 74, 10)}<path d="M160 128q2 20 14 16 6-3 2-17Z" fill="#e2475f" ${K} stroke-width="3"/></g>
<g class="e-w"><path d="M106 78q14-18 28 0M172 78q14-18 28 0" ${line} stroke-width="7"/><path d="M136 129q20 24 42-1Z" fill="#7a1f2b"/></g>
${glove(36, 190, '#1f5fc4', '#143f88')}${glove(226, 180, '#1f5fc4', '#143f88')}</g></svg>`, PIGC, w.skin, [[92, 74, 9], [206, 78, 9], [120, 44, 7], [92, 126, 7], [198, 130, 7], [130, 212, 6]]).replace(/<\/g><\/svg>$/, wear(w, '144 30', '153 74', '146 164') + '</g></svg>');

// Mấy đứa mới: chung thân hình với mèo nên đeo đồ vừa hết, khác tai, mặt, đuôi
const look = (a, b, y, mx, my, k = 1) => `<g class="e-n">${[a, b].map(e => `<ellipse cx="${e}" cy="${y}" rx="${12 * k}" ry="${15 * k}" fill="#2b1a12"/><circle cx="${e + 4 * k}" cy="${y - 6 * k}" r="${5 * k}" fill="#fff"/><circle cx="${e - 4 * k}" cy="${y + 7 * k}" r="${2.4 * k}" fill="#fff"/>`).join('')}</g>
<g class="e-h"><path d="M${a - 12} ${y - 11}l24 11-24 11M${b + 12} ${y - 11}l-24 11 24 11" ${line} stroke-width="7"/><ellipse cx="${mx}" cy="${my + 6}" rx="10" ry="10" fill="#7a1f2b"/></g>
<g class="e-k">${x(a, y, 11)}${x(b, y, 11)}<path d="M${mx} ${my}q2 20 14 16 6-3 2-16Z" fill="#e2475f" ${K} stroke-width="3"/></g>
<g class="e-w"><path d="M${a - 14} ${y + 5}q14-20 28 0M${b - 14} ${y + 5}q14-20 28 0" ${line} stroke-width="7"/><path d="M${mx - 15} ${my}q15 23 30 0Z" fill="#7a1f2b"/></g>`;
const PDOT = [[62, 84, 9], [178, 66, 10], [84, 156, 7], [188, 146, 8], [92, 206, 8], [156, 170, 6]], two = (cx, s) => s + `<g transform="translate(${2 * cx} 0) scale(-1 1)">${s}</g>`;
const pet = o => w => dye(`<svg viewBox="0 0 240 262" role="img" aria-label="${o.n}"><ellipse cx="120" cy="254" rx="84" ry="9" fill="#14292e" opacity=".28"/>${aura(w, '122 128')}<g class="bob">${o.back || ''}
<path d="M68 248C50 200 64 150 122 150s72 50 54 98Z" fill="${o.m}" ${K}/><path d="M70 246C54 200 66 160 98 153 80 180 78 216 92 246Z" fill="${o.d}"/><ellipse cx="130" cy="212" rx="33" ry="34" fill="${o.b}"/>
<ellipse cx="94" cy="247" rx="25" ry="11" fill="${o.f}" ${K}/><ellipse cx="152" cy="247" rx="25" ry="11" fill="${o.f}" ${K}/>${o.ear || ''}
<path d="M36 106C36 62 74 37 122 37s86 25 86 69-38 70-86 70-86-26-86-70Z" fill="${o.m}" ${K}/><path d="M39 108C39 76 56 56 80 47 58 74 58 138 92 171 58 164 39 142 39 108Z" fill="${o.d}"/>
${o.mid || ''}<ellipse cx="74" cy="134" rx="12" ry="7" fill="${o.r || '#ff8d6b'}"/><ellipse cx="190" cy="134" rx="10" ry="7" fill="${o.r || '#ff8d6b'}"/>
<!--sky-->${o.eyes}${w.head ? '' : o.bare || ''}
${glove(66, 200, ...o.g)}${glove(190, 190, ...o.g)}</g></svg>`, o.c, w.skin, PDOT).replace(/<\/g><\/svg>$/, wear(w, o.top || '122 44', o.eye || '132 106', '122 180') + '</g></svg>');
const smile = (mx, my) => `<path d="M${mx} ${my - 5}v5q-7 9-16 3M${mx} ${my}q7 9 16 3" fill="none" stroke="#2b1a12" stroke-width="4" stroke-linecap="round"/>`;
const nose = (c, y = 122) => `<path d="M120 ${y}q12-7 24 0-2 13-12 13t-12-13Z" fill="${c}" ${K} stroke-width="3"/>`;

const cho = pet({ n: 'Chó cỏ', m: '#dca267', d: '#b97c42', b: '#fff1dc', f: '#fff1dc', c: { '#dca267': 'm', '#b97c42': 'd', '#8a5426': 'x' }, g: ['#1f8a4c', '#146237'],
 back: `<g class="tail"><path d="M66 214C24 214 14 176 40 164 58 158 60 182 44 184" fill="none" stroke="#2b1a12" stroke-width="27" stroke-linecap="round"/><path d="M66 214C24 214 14 176 40 164 58 158 60 182 44 184" fill="none" stroke="#dca267" stroke-width="17" stroke-linecap="round"/></g>`,
 mid: two(122, `<path d="M66 46C30 34 12 66 16 112 20 132 40 130 50 112 58 92 62 70 78 56Z" fill="#8a5426" ${K}/>`) + `<ellipse cx="166" cy="104" rx="25" ry="29" fill="#8a5426"/><path d="M112 40Q122 74 132 96 142 74 136 38Z" fill="#fff1dc"/><ellipse cx="132" cy="141" rx="38" ry="25" fill="#fff1dc"/>` + nose('#2b1a12') + smile(132, 142),
 eyes: look(98, 166, 104, 132, 146) });
const ech = pet({ n: 'Ếch ộp', m: '#86cf5e', d: '#5dab3d', b: '#f3f8cf', f: '#86cf5e', r: '#ff9d7a', c: { '#86cf5e': 'm', '#5dab3d': 'd', '#3f8428': 'x' }, g: ['#ff8a3d', '#d2601a'], top: '125 24', eye: '125 54',
 ear: two(125, `<circle cx="84" cy="54" r="31" fill="#86cf5e" ${K}/>`),
 mid: `<path d="M56 62q30-26 60 0v22H56ZM134 62q30-26 60 0v22h-60Z" fill="#86cf5e"/>` + two(125, `<circle cx="84" cy="54" r="21" fill="#fff" ${K} stroke-width="4"/>`) + `<path d="M78 126Q130 160 180 124" ${line}/><path d="M118 106v4M138 106v4" stroke="#2b1a12" stroke-width="6" stroke-linecap="round"/><path d="M150 52h0M96 164q10 4 18 4" stroke="#3f8428" stroke-width="8" stroke-linecap="round"/>`,
 eyes: look(86, 164, 55, 130, 142, .8) });
const vit = pet({ n: 'Vịt vàng', m: '#ffd94f', d: '#eab023', b: '#fff4bd', f: '#ff9a2f', r: '#ff9d6b', c: { '#ffd94f': 'm', '#eab023': 'd', '#c98608': 'x' }, g: ['#1f9fae', '#157786'],
 back: `<g class="tail"><path d="M74 224C40 222 22 200 14 170 38 176 58 178 78 188Z" fill="#ffd94f" ${K}/></g>`, bare: `<path d="M118 40C104 18 112 8 124 4 122 16 128 22 134 12 142 20 138 32 130 40Z" fill="#ffd94f" ${K}/>`,
 mid: `<path d="M92 128Q132 104 176 126 186 140 170 146 132 160 98 146 82 138 92 128Z" fill="#ff9a2f" ${K}/><path d="M92 136Q134 146 176 134" ${line} stroke-width="4"/><path d="M120 122v2M144 121v2" stroke="#2b1a12" stroke-width="5" stroke-linecap="round"/>`,
 eyes: look(94, 168, 96, 132, 146) });
const capy = pet({ n: 'Capybara', m: '#c08e5c', d: '#98693b', b: '#e6c49a', f: '#7a5230', r: '#f08a70', c: { '#c08e5c': 'm', '#98693b': 'd', '#a9764a': 'x' }, g: ['#8d5bff', '#6537d1'], top: '122 42',
 ear: two(122, `<ellipse cx="62" cy="48" rx="18" ry="20" fill="#98693b" ${K}/><ellipse cx="63" cy="50" rx="8" ry="10" fill="#e8a99a"/>`), bare: `<circle cx="122" cy="20" r="20" fill="#ff9a2f" ${K}/><path d="M122 2C130-10 146-8 150-2 144 8 130 10 122 2Z" fill="#54b263" ${K} stroke-width="4"/><path d="M110 16q3-7 10-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
 mid: `<path d="M88 122Q90 100 134 100T180 122Q186 164 134 166T88 122Z" fill="#a9764a" ${K}/><path d="M112 114q6-6 12 0M144 114q6-6 12 0" ${line}/><path d="M134 122v14" ${line} stroke-width="4"/>` + smile(134, 140),
 eyes: look(84, 180, 90, 134, 142, .8).replace('</g>', '<path d="M68 80h32M164 80h32" stroke="#2b1a12" stroke-width="7" stroke-linecap="round"/></g>') });
const gau = pet({ n: 'Gấu trúc', m: '#fbfaf3', d: '#dcddd6', b: '#ffffff', f: '#3a4046', c: { '#fbfaf3': 'm', '#dcddd6': 'd', '#3a4046': 'x' }, g: ['#d92b22', '#a81712'],
 ear: two(122, `<circle cx="58" cy="54" r="25" fill="#3a4046" ${K}/>`),
 mid: `<ellipse cx="96" cy="108" rx="24" ry="29" transform="rotate(24 96 108)" fill="#3a4046"/><ellipse cx="168" cy="108" rx="24" ry="29" transform="rotate(-24 168 108)" fill="#3a4046"/>` + [99, 165].map(e => `<circle cx="${e}" cy="106" r="17" fill="#fff"/>`).join('') + nose('#2b1a12', 128) + smile(132, 148),
 eyes: look(99, 165, 106, 132, 150, .82), bare: `<g transform="rotate(24 176 40)"><path d="M172 62V26" stroke="#2b1a12" stroke-width="12" stroke-linecap="round"/><path d="M172 62V26" stroke="#54b263" stroke-width="5" stroke-linecap="round"/><path d="M172 30C160 24 152 12 152 0 166 4 174 14 172 30ZM172 30C182 26 194 18 196 6 182 6 174 16 172 30Z" fill="#6fce6d" ${K} stroke-width="4"/></g>` });
const rong = pet({ n: 'Khủng long', m: '#5fc0aa', d: '#3d9a85', b: '#fbf0b4', f: '#5fc0aa', c: { '#5fc0aa': 'm', '#3d9a85': 'd', '#ff8a3d': 'x' }, g: ['#ffcf33', '#d99a12'],
 back: `<g class="tail"><path d="M80 236C30 244 2 216 6 168 26 196 48 196 82 190Z" fill="#5fc0aa" ${K}/><path d="M10 186l-14-8 6 22M20 208l-18 2 14 14" fill="#ff8a3d" ${K} stroke-width="4"/></g>`,
 ear: `<path d="M44 78L20 62 40 46ZM62 54L46 28 78 34ZM92 42L88 10 118 30ZM126 38L138 8 154 36ZM164 44L190 24 188 58Z" fill="#ff8a3d" ${K}/>`,
 mid: `<path d="M86 132Q90 108 134 108T184 130Q182 164 134 166T86 132Z" fill="#fbf0b4"/><path d="M118 120v3M148 120v3" stroke="#2b1a12" stroke-width="7" stroke-linecap="round"/><path d="M96 140Q134 158 174 138" ${line}/><path d="M112 146l5 11 7-8M148 149l7 9 5-11" fill="#fff" ${K} stroke-width="3"/>`,
 eyes: look(94, 172, 90, 134, 144, .95) });

const fish = `<svg viewBox="0 0 90 50"><path d="M62 25L86 6v38Z" fill="#8fa9ad" ${K}/><path d="M4 26C16 6 46 4 66 25 46 46 16 46 4 26Z" fill="#c4d6d8" ${K}/><path d="M30 14v24M40 13v25M50 16v18" stroke="#7b979b" stroke-width="4"/><circle cx="17" cy="23" r="4" fill="#2b1a12"/></svg>`;
const holes = [[24, 20], [36, 16], [48, 16], [60, 20], [24, 32], [36, 34], [48, 34], [60, 31]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#c79a3a"/>`).join('');
const slipper = `<svg viewBox="0 0 90 50"><path d="M4 26C4 8 22 6 40 9S84 6 86 24 66 43 46 41 4 46 4 26Z" fill="#f6dc9a" ${K}/>${holes}<path d="M20 25Q44 6 56 25M20 25Q44 44 56 25" fill="none" stroke="#2b1a12" stroke-width="9" stroke-linecap="round"/><path d="M20 25Q44 6 56 25M20 25Q44 44 56 25" fill="none" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/></svg>`;

// sân thượng Sài Gòn chiều muộn
const house = ([hx, w, hgt, c, d, top]) => {
 const y = 545 - hgt; let s = `<rect x="${hx}" y="${y}" width="${w}" height="${hgt}" fill="${c}"/><rect x="${hx}" y="${y}" width="${w * .22}" height="${hgt}" fill="${d}"/><rect x="${hx - 5}" y="${y - 9}" width="${w + 10}" height="12" fill="${d}"/>`;
 for (let r = y + 22; r < 470; r += 58) s += `<rect x="${hx + w * .32}" y="${r}" width="${w * .52}" height="32" fill="#2c6d78"/><path d="M${hx + w * .58} ${r}v32" stroke="${c}" stroke-width="4"/><path d="M${hx + w * .32} ${r}h${w * .3}l-${w * .2} 32h-${w * .1}Z" fill="#5fb3ba"/><rect x="${hx + w * .26}" y="${r + 32}" width="${w * .64}" height="6" fill="${d}"/>`;
 const m = hx + w / 2;
 if (top === 1) s += `<path d="M${m - 14} ${y - 9}v-14M${m + 22} ${y - 9}v-14" stroke="#47656a" stroke-width="5"/><rect x="${m - 24}" y="${y - 52}" width="56" height="30" rx="13" fill="#dfe9ea"/><rect x="${m - 24}" y="${y - 34}" width="56" height="12" rx="6" fill="#a9bfc2"/>`;
 if (top === 2) s += `<path d="M${m} ${y - 9}v-48M${m - 20} ${y - 50}h40M${m - 14} ${y - 38}h28" stroke="#47656a" stroke-width="4"/>`;
 if (top === 3) s += `<path d="M${hx - 10} ${y - 6}L${m} ${y - 40}L${hx + w + 10} ${y - 6}Z" fill="#c4523a"/>`;
 return s;
};
const far = [[0, 70, 150], [60, 90, 210], [140, 60, 160], [230, 100, 240], [330, 70, 180], [400, 90, 220], [490, 60, 170], [560, 100, 250], [660, 70, 190], [730, 90, 230], [830, 70, 170], [890, 100, 220], [990, 80, 180], [1070, 130, 240]].map(b => `<rect x="${b[0]}" y="${545 - b[2]}" width="${b[1]}" height="${b[2]}"/>`).join('');
const near = [[-10, 110, 230, '#f6b27a', '#d98a52', 1], [112, 92, 170, '#fff0cf', '#e2c894', 2], [214, 100, 250, '#f58f7b', '#d46a58', 0], [330, 84, 150, '#ffd98a', '#e0b05a', 3], [700, 96, 160, '#fff0cf', '#e2c894', 1], [806, 104, 235, '#ffc27a', '#dd9648', 2], [922, 88, 180, '#f58f7b', '#d46a58', 3], [1020, 120, 260, '#fff0cf', '#e2c894', 1], [1142, 90, 200, '#ffd98a', '#e0b05a', 0]].map(house).join('');
const block = bx => `<g transform="translate(${bx} 512)"><rect width="44" height="44" fill="#fbe3ae"/><path d="M22 3Q41 3 41 22 41 41 22 41 3 41 3 22 3 3 22 3Z" fill="#b9854a"/><path d="M22 6Q28 16 38 22 28 28 22 38 16 28 6 22 16 16 22 6Z" fill="#fbe3ae"/></g>`;
const plant = (px, s) => `<g transform="translate(${px} 566) scale(${s})"><path d="M0-30C-10-70-44-74-56-62-34-60-14-46 0-30ZM0-30C6-80 40-92 58-80 34-74 14-54 0-30ZM0-30C-8-84-2-106 8-116 18-90 12-56 0-30Z" fill="#2f8f4e"/><path d="M0-30C6-80 40-92 58-80 40-70 18-50 0-30Z" fill="#54b263"/><path d="M-30-32h60l-8 46h-44Z" fill="#c4523a"/><path d="M-30-32h18l0 46h-10Z" fill="#9c3a27"/><rect x="-34" y="-38" width="68" height="12" rx="4" fill="#d96a4f"/></g>`;
const tee = (tx, c, d) => `<path d="M${tx} 402l22-12 14 8 14-8 22 12-9 20-11-5v50h-32v-50l-11 5Z" fill="${c}"/><path d="M${tx + 20} 417v50h9v-68l-7-9-22 12 9 20Z" fill="${d}"/>`;
const bg = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c9fb2"/><stop offset=".75" stop-color="#8fdccb"/></linearGradient></defs>
<rect width="1200" height="640" fill="url(#sky)"/><circle cx="610" cy="250" r="165" fill="#fff3b8" opacity=".35"/><circle cx="610" cy="250" r="112" fill="#fff3b8"/>
<path d="M250 176c-30 0-34-34-4-38 4-34 58-36 66-6 30-10 50 20 34 34 6 6 2 10-6 10Z" fill="#fff"/><path d="M250 176c-30 0-34-34-4-38-6 20 20 26 50 24 30 0 46-4 50 4 6 6 2 10-6 10Z" fill="#cdeeea"/>
<path d="M870 246c-24 0-28-26-4-30 6-28 48-28 54-4 26-6 40 14 28 26 4 4 0 8-6 8Z" fill="#fff"/><path d="M870 246c-24 0-28-26-4-30-2 14 18 20 42 18 20 0 36-2 40 4 4 4 0 8-6 8Z" fill="#cdeeea"/>
<g fill="#5dbcbd">${far}</g>${near}
<path d="M0 330Q300 392 452 352M0 346Q300 408 452 364M452 352Q800 400 1200 316M452 364Q800 414 1200 330" fill="none" stroke="#23474e" stroke-width="3"/><path d="M452 545V322M430 350h44M434 364h36" stroke="#3b5d63" stroke-width="10"/>
<g fill="#14292e"><path d="M560 370q2-14 14-14 10 0 12 8l8 3-8 2q-4 10-14 9l-14 6Z"/><path d="M590 372q2-14 14-14 10 0 12 8l8 3-8 2q-4 10-14 9l-14 6Z"/></g>
<path d="M470 392Q600 408 720 388" fill="none" stroke="#14292e" stroke-width="3"/>${tee(500, '#d92b22', '#a81712')}<path d="M590 402h44l4 48h-19l-7-26-7 26h-19Z" fill="#1f5fc4"/><path d="M590 402h14l-6 48h-12Z" fill="#143f88"/>${tee(650, '#fffdf5', '#c9d6d6')}
<rect y="500" width="1200" height="66" fill="#fbe3ae"/>${Array.from({ length: 26 }, (_, i) => block(i * 47 - 8)).join('')}<rect y="492" width="1200" height="16" fill="#fff0cf"/><rect y="504" width="1200" height="6" fill="#d9b574"/>
<rect y="560" width="1200" height="80" fill="#c4523a"/><path d="M0 562h1200" stroke="#8f3524" stroke-width="7"/><path d="M0 590h1200M0 622h1200${Array.from({ length: 25 }, (_, i) => `M${600 + (i - 12) * 52} 564L${600 + (i - 12) * 74} 640`).join('')}" stroke="#a84330" stroke-width="4" fill="none"/>
${plant(262, 1)}${plant(938, .9)}${plant(60, 1.2)}${plant(1150, 1.15)}`;

const ammo = (w, c) => { const i = w.ammo && ITEM('ammo', w.ammo); return i ? `<svg viewBox="0 0 90 50" overflow="visible">${i.s}</svg>` : c === 'cat' ? fish : slipper; };
window.ART = { cat, pig, cho, ech, vit, capy, gau, rong, ammo, bg };
}
