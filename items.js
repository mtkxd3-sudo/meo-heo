// Hàng trong tiệm. Mỗi món: id, n = tên, p = giá XP, s = hình (gốc tọa độ là chỗ đeo). Chỉ để đẹp, không tăng sát thương.
{
const K = 'stroke="#2b1a12" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"', k3 = 'stroke="#2b1a12" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const two = s => s + `<g transform="scale(-1 1)">${s}</g>`;
const star = (x, y, r, c = '#fff') => `<path class="tw" d="M${x} ${y - r}l${r * .28} ${r * .72} ${r * .72} ${r * .28}-${r * .72} ${r * .28}-${r * .28} ${r * .72}-${r * .28}-${r * .72}-${r * .72}-${r * .28} ${r * .72}-${r * .28}Z" fill="${c}"/>`;
const five = (x, y, r) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .5 : r; return (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join('L') + 'Z';
const heart = (x, y, r) => `M${x} ${y + r}C${x - r * 1.7} ${y - r * .1} ${x - r} ${y - r * 1.2} ${x} ${y - r * .35}C${x + r} ${y - r * 1.2} ${x + r * 1.7} ${y - r * .1} ${x} ${y + r}Z`;
const chain = c => `<path d="M-46-12Q0 40 46-12" fill="none" stroke="#2b1a12" stroke-width="15" stroke-linecap="round"/><path d="M-46-12Q0 40 46-12" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
const gem = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r})"><path d="M-12-10H12L20 0 0 24-20 0Z" fill="#8fe6ff" ${k3}/><path d="M-20 0H20L0 24Z" fill="#4fc3ea"/><path d="M-7 0L-12-10H12L7 0 0 24Z" fill="#dff8ff"/><path d="M-20 0H20M-12-10L-7 0 0 24 7 0 12-10" fill="none" stroke="#2b7f9e" stroke-width="1.5"/></g>`;

window.SHOP = [
{ id: 'head', name: 'Nón mũ', none: 'Đầu trần', items: [
 { id: 'nonla', n: 'Nón lá', p: 40, s: `<path d="M-84 22L0-52L84 22Q0 44-84 22Z" fill="#f1dca6" ${K}/><path d="M-84 22L0-52L-30 34Q-60 31-84 22Z" fill="#d9bd78"/><path d="M-56 0Q0 14 56 0M-30-24Q0-16 30-24" fill="none" stroke="#b7954d" stroke-width="3"/>` },
 { id: 'khan', n: 'Khăn rằn', p: 80, s: `<path d="M-72 34Q0-10 72 34L68 54Q0 12-68 54Z" fill="#fff" ${K}/><path d="M-52 27l4 18M-32 18l3 18M-11 14l1 18M11 14l-1 18M32 18l-3 18M52 27l-4 18M-69 44Q0 2 69 44" stroke="#14292e" stroke-width="5" fill="none"/><path d="M-70 42l-24-14-2 24ZM-70 46l-20 18 16 10Z" fill="#fff" ${K}/>` },
 { id: 'no', n: 'Nơ công chúa', p: 130, s: `<g transform="translate(30 8) rotate(14)">${two(`<path d="M0 0C-14-30-52-30-46 0-42 28-16 22 0 0Z" fill="#ff6fa0" ${K}/><path d="M-6 2C-18 20-40 22-44 6-34 14-20 8-6 2Z" fill="#d9447a"/>`)}<circle r="11" fill="#ff9dc0" ${K}/></g>` },
 { id: 'phuthuy', n: 'Mũ phù thủy', p: 260, s: `<ellipse cy="14" rx="84" ry="16" fill="#5b3a8c" ${K}/><path d="M-48 10C-40-28-26-66 24-88 12-68 26-62 26-54 40-32 44-12 48 10Q0 26-48 10Z" fill="#7a50b8" ${K}/><path d="M-48 10C-40-28-26-66 24-88 0-58-14-26-16 18-30 17-40 14-48 10Z" fill="#5b3a8c"/><path d="M-47 4Q0 20 47 4L48 14Q0 30-48 14Z" fill="#ffcf33" ${k3}/><path d="${five(8, -28, 10)}" fill="#ffcf33"/>` },
 { id: 'mien', n: 'Vương miện', p: 480, s: `<path d="M-46 18L-54-36L-24-8L0-48L24-8L54-36L46 18Q0 30-46 18Z" fill="#ffcf33" ${K}/><path d="M-46 18L-54-36L-34-16L-26 22Z" fill="#e09a12"/><circle cx="0" cy="6" r="8" fill="#d92b22"/><circle cx="-26" cy="4" r="5" fill="#1f9fae"/><circle cx="26" cy="4" r="5" fill="#1f9fae"/>${star(48, -34, 13)}` },
 { id: 'thienthan', n: 'Vòng thiên thần', p: 750, s: `<ellipse cy="-26" rx="52" ry="15" fill="none" stroke="#2b1a12" stroke-width="17"/><ellipse cy="-26" rx="52" ry="15" fill="none" stroke="#ffe458" stroke-width="9"/><path d="M-40-32Q0-46 40-32" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${star(-54, -34, 14)}${star(50, -16, 11)}` },
 { id: 'rong', n: 'Sừng rồng vàng', p: 1300, s: `${two(`<path d="M-24 14C-44-4-76-10-80-48-66-36-58-34-52-32-56-50-50-64-40-74-38-46-22-24-8 8Z" fill="#ffcf33" ${K}/><path d="M-24 14C-44-4-76-10-80-48-66-24-40-14-18 11Z" fill="#e09a12"/>`)}<path d="M-50 22Q0-8 50 22L46 38Q0 10-46 38Z" fill="#d92b22" ${K}/><g transform="translate(0 12) scale(.75)">${gem(0, 0, 1)}</g>${star(-76, -46, 15)}${star(40, -72, 15)}${star(0, -20, 11)}` }
] },
{ id: 'eye', name: 'Mắt kính', none: 'Mắt trần', items: [
 { id: 'ram', n: 'Kính râm', p: 60, s: `<path d="M-58-14H58" fill="none" ${K}/><path d="M-56-16h48v16q-4 20-24 20t-24-20Z" fill="#14292e" ${K}/><path d="M8-16h48v16q-4 20-24 20T8 0Z" fill="#14292e" ${K}/><path d="M-46-8l12 0-10 14ZM18-8l12 0-10 14Z" fill="#fff" opacity=".75"/>` },
 { id: 'can', n: 'Kính học bá', p: 90, s: `<circle cx="-32" r="25" fill="#e4fbff" fill-opacity=".35" stroke="#2b1a12" stroke-width="7"/><circle cx="32" r="25" fill="#e4fbff" fill-opacity=".35" stroke="#2b1a12" stroke-width="7"/><path d="M-8-3Q0-9 8-3M-57-4l-10-6M57-4l10-6" fill="none" stroke="#2b1a12" stroke-width="7" stroke-linecap="round"/><path d="M-46-9l9-8M18-9l9-8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
 { id: 'tim', n: 'Kính trái tim', p: 190, s: `<path d="M-14-6H14" ${K}/><path d="${heart(-32, 0, 25)}" fill="#ff4d7d" ${K}/><path d="${heart(32, 0, 25)}" fill="#ff4d7d" ${K}/><path d="M-48-8q3-8 10-9M16-8q3-8 10-9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
 { id: 'pixel', n: 'Kính ngầu lòi', p: 340, s: `<path d="M-72-18H72V-8H64V2H56V12H46V20H18V12H10V2H4V-6H-4V2H-10V12H-18V20H-46V12H-56V2H-64V-8H-72Z" fill="#101a1c"/><path d="M-52-8h10v10h-10ZM-42 2h10v10h-10ZM-32-8h10v10h-10ZM16-8h10v10H16ZM26 2h10v10H26ZM36-8h10v10H36Z" fill="#fff"/>` },
 { id: 'sao', n: 'Kính siêu sao', p: 580, s: `<path d="M-12 0H12" ${K}/><path d="${five(-33, 0, 32)}" fill="#ffcf33" ${K}/><path d="${five(33, 0, 32)}" fill="#ffcf33" ${K}/><path d="${five(-33, 0, 19)}" fill="#14292e"/><path d="${five(33, 0, 19)}" fill="#14292e"/>${star(-52, -22, 13)}${star(54, 14, 11)}` }
] },
{ id: 'neck', name: 'Trang sức', none: 'Cổ trần', items: [
 { id: 'buom', n: 'Nơ bướm', p: 50, s: `<g transform="translate(0 8)">${two(`<path d="M0 0L-34-17Q-40 0-34 17Z" fill="#d92b22" ${K}/><path d="M-4 3L-34 17-36 4Z" fill="#a81712"/>`)}<rect x="-8" y="-9" width="16" height="18" rx="5" fill="#ff5a4d" ${K}/></g>` },
 { id: 'bac', n: 'Dây chuyền bạc', p: 120, s: `${chain('#dfe9ea')}<circle cy="24" r="13" fill="#dfe9ea" ${K}/><path d="${heart(0, 24, 6)}" fill="#8fa9ad"/>` },
 { id: 'ngoc', n: 'Chuỗi ngọc trai', p: 270, s: Array.from({ length: 9 }, (_, i) => { const t = i / 8, x = -46 + 92 * t, y = -12 * (1 - t) ** 2 + 80 * t * (1 - t) - 12 * t * t; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#fff6ee" ${k3}/><circle cx="${(x - 2.5).toFixed(1)}" cy="${(y - 3).toFixed(1)}" r="2.6" fill="#fff"/><path d="M${(x + 5).toFixed(1)} ${(y + 1).toFixed(1)}q-1 5-6 5" stroke="#e2b9b0" stroke-width="2.5" fill="none"/>`; }).join('') },
 { id: 'vang', n: 'Xích vàng đại ca', p: 520, s: `<path d="M-50-14Q0 44 50-14" fill="none" stroke="#2b1a12" stroke-width="21" stroke-linecap="round"/><path d="M-50-14Q0 44 50-14" fill="none" stroke="#ffcf33" stroke-width="13" stroke-linecap="round"/><path d="M-50-14Q0 44 50-14" fill="none" stroke="#c9820c" stroke-width="13" stroke-dasharray="3 10"/><circle cy="30" r="20" fill="#ffcf33" ${K}/><circle cy="30" r="13" fill="none" stroke="#c9820c" stroke-width="3"/><path d="${five(0, 31, 10)}" fill="#c9820c"/>${star(14, 16, 12)}` },
 { id: 'kc', n: 'Kim cương hột xoàn', p: 1000, s: `${chain('#eefbff')}<g>${gem(-31, 6, .55)}${gem(31, 6, .55)}${gem(0, 28, 1.05)}</g>${star(-16, 18, 14)}${star(18, 40, 12)}${star(36, -4, 10)}` }
] },
{ id: 'skin', name: 'Màu lông', none: 'Màu gốc', items: [
 { id: 'tuyet', n: 'Trắng tuyết', p: 150, m: ['#f7f3ee', '#f7f3ee'], d: '#d5cfcb', x: '#a9a2a6' },
 { id: 'than', n: 'Đen than', p: 220, m: ['#4b5358', '#4b5358'], d: '#333b40', x: '#20272b' },
 { id: 'mint', n: 'Bạc hà', p: 320, m: ['#8fe3c8', '#8fe3c8'], d: '#5fc2a5', x: '#2f8f78' },
 { id: 'chieu', n: 'Hoàng hôn', p: 580, m: ['#ffb14d', '#f0567f'], d: 'rgba(120,20,80,.22)', x: '#a92a63' },
 { id: 'vang', n: 'Vàng ròng', p: 950, m: ['#fff0a0', '#f2ab1d'], d: 'rgba(150,80,0,.28)', x: '#b36f05', st: 1 },
 { id: 'ngan', n: 'Ngân hà', p: 1600, m: ['#2f9ec9', '#4b2a86'], d: 'rgba(15,5,50,.35)', x: '#b9f2ff', st: 2 }
] },
{ id: 'ammo', name: 'Đồ ném', none: 'Cá khô, dép', items: [
 { id: 'banhmi', n: 'Ổ bánh mì', p: 70, s: `<path d="M4 28C6 10 30 6 46 6S86 12 86 27 66 46 45 46 4 46 4 28Z" fill="#dd9646" ${K}/><path d="M8 32Q45 42 83 30" fill="none" stroke="#fff0cf" stroke-width="7" stroke-linecap="round"/><path d="M12 33q8 5 14 0t14 3 14-2 14 0 12-4" fill="none" stroke="#3f9a4e" stroke-width="4" stroke-linecap="round"/><path d="M24 13l6 9M42 11l5 10M60 12l5 9" stroke="#a8622a" stroke-width="4" stroke-linecap="round"/>` },
 { id: 'chao', n: 'Cái chảo', p: 150, s: `<path d="M46 25H86" stroke="#2b1a12" stroke-width="15" stroke-linecap="round"/><path d="M50 25H85" stroke="#8c3e2a" stroke-width="7" stroke-linecap="round"/><circle cx="26" cy="25" r="22" fill="#47555a" ${K}/><circle cx="26" cy="25" r="14" fill="#2d383c"/><path d="M16 22q4-9 12-9" stroke="#9fb3b8" stroke-width="4" fill="none" stroke-linecap="round"/>` },
 { id: 'saurieng', n: 'Trái sầu riêng', p: 310, s: `<path d="M45 0L52 7 62 2 65 10 76 9 75 18 86 21 80 29 87 38 76 40 73 49 62 45 53 50 45 44 36 50 28 45 17 49 14 40 3 38 10 29 4 21 15 18 14 9 25 10 28 2 38 7Z" fill="#b5b83a" ${k3}/><path d="M28 16l5 9 5-9M46 14l5 9 5-9M22 30l5 8 5-8M40 30l5 9 5-9M58 27l5 9 5-9" fill="none" stroke="#7a7d1c" stroke-width="3" stroke-linejoin="round"/><path d="M45 4V-5" stroke="#6b4a24" stroke-width="6" stroke-linecap="round"/>` },
 { id: 'saobang', n: 'Sao băng', p: 680, s: `<path d="M50 6L0 12 22 20-6 26 22 32 2 42 52 44Z" fill="#ff7a2f"/><path d="M52 14L16 20 34 25 14 32 54 38Z" fill="#ffdf4d"/><path d="${five(62, 25, 26)}" fill="#fff3b8" ${K}/>${star(24, 8, 9)}${star(18, 40, 8)}` }
] },
{ id: 'aura', name: 'Hào quang', none: 'Người thường', items: [
 { id: 'tim', n: 'Tim bay', p: 170, s: [[-104, 20, 13], [-88, -64, 17], [104, -40, 14], [112, 34, 18], [-60, -110, 12], [66, -106, 15]].map(h => `<path class="up" d="${heart(...h)}" fill="#ff4d7d" ${k3}/>`).join('') },
 { id: 'sao', n: 'Lấp lánh', p: 300, s: [[-112, 10, 24], [-96, -70, 30], [-50, -118, 20], [22, -132, 26], [92, -92, 30], [118, -12, 22], [108, 66, 26], [-108, 76, 18]].map(h => star(...h, '#fffbe0')).join('') },
 { id: 'lua', n: 'Lửa chiến', p: 420, s: `<g class="fl"><path d="M-128 124C-158 50-118 14-124-44-98-26-92-6-90 14-88-50-62-92-70-140-32-112-24-78-20-52-8-92 10-120 4-160 48-128 50-84 48-52 60-78 78-94 80-122 108-88 96-50 98-18 112-30 122-42 126-58 146 0 140 78 128 124Z" fill="#e8391f"/><path d="M-104 124C-124 66-96 40-98 4-72 24-74 40-70 54-70 0-46-34-48-76-18-48-14-14-8 6 4-26 14-54 10-92 42-60 40-20 42 8 54-8 66-28 68-50 88-10 78 20 82 44 92 36 100 26 104 14 118 60 114 94 104 124Z" fill="#ff9a2f"/><path d="M-78 124C-94 88-70 66-68 40-46 62-44 78-38 88-34 50-20 20-22-10 2 12 6 42 10 60 24 40 32 20 32-4 56 28 52 56 54 78 64 70 72 60 76 48 88 84 86 108 78 124Z" fill="#ffdf4d"/></g>` },
 { id: 'mat', n: 'Thái dương', p: 850, s: `<g class="rot">${Array.from({ length: 14 }, (_, i) => `<path transform="rotate(${i * 360 / 14})" d="M-15-92L0-${i % 2 ? 148 : 172}L15-92Z" fill="${i % 2 ? '#ffcf33' : '#fff3b8'}"/>`).join('')}</g><circle r="116" fill="#ffcf33"/><circle r="100" fill="#fff3b8"/>${star(-104, -84, 22)}${star(108, -72, 26)}${star(120, 40, 18)}` }
] },
{ id: 'name', name: 'Tên lấp lánh', none: 'Tên thường', items: [
 { id: 'vang', n: 'Tên mạ vàng', p: 100 }, { id: 'lua', n: 'Tên bốc lửa', p: 230 }, { id: 'kc', n: 'Tên kim cương', p: 450 }, { id: 'cv', n: 'Tên cầu vồng', p: 800 }
] },
{ id: 'say', name: 'Câu gáy', none: 'Im lặng', items: [
 { id: 'a', n: 'Nhẹ tay thôi, t còn thương.', p: 30 }, { id: 'b', n: 'Nhường m trước ba giây đó.', p: 50 }, { id: 'c', n: 'T chưa học bài mà vẫn thắng.', p: 80 }, { id: 'd', n: 'Từ điển thấy t là gập lại.', p: 120 },
 { id: 'e', n: 'Khóc đi, t chờ.', p: 160 }, { id: 'f', n: 'T đấm bằng tiếng Anh, m đỡ bằng niềm tin.', p: 240 }, { id: 'tu', n: 'Tự viết câu gáy riêng', p: 450 }
] }
];
window.ITEM = (slot, id) => SHOP.find(s => s.id === slot)?.items.find(i => i.id === id);
}
