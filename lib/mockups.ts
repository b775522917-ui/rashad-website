/* SVG UI mockups, returned as inner markup for an 800x500 viewBox (static strings, no user input) */
const FF = 'IBM Plex Sans Arabic,Tahoma,sans-serif', INK = '#2D3028', MU = '#6b6f62';
const T = (x: number, y: number, t: string | number, z = 16, f = INK, w: number | string = 500, a = 'end') =>
  `<text x="${x}" y="${y}" font-size="${z}" fill="${f}" font-weight="${w}" text-anchor="${a}" font-family="${FF}">${t}</text>`;
const R = (x: number, y: number, w: number, h: number, f: string, r = 6, e = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const frame = (id: string, url: string, body: string) =>
  `<defs><clipPath id="cp-${id}"><rect width="800" height="500" rx="14"/></clipPath></defs><g clip-path="url(#cp-${id})">${R(0, 0, 800, 500, '#fff', 0)}${R(0, 0, 800, 40, '#f1f1ea', 0)}${['#e06c4f', '#e8bd55', '#7fb36a'].map((c, i) => `<circle cx="${22 + i * 18}" cy="20" r="6" fill="${c}"/>`).join('')}${R(250, 9, 300, 22, '#fff', 11)}${T(400, 25, url, 12, MU, 500, 'middle')}${body}</g>`;
const side = (brand: string, items: string[], act: number, bg: string, hi: string) =>
  R(640, 40, 160, 460, bg, 0) + T(776, 82, brand, 20, '#fff', 700) +
  items.map((t, i) => (i === act ? R(652, 106 + i * 42, 136, 34, hi, 8) : '') + T(774, 128 + i * 42, t, 14, i === act ? '#fff' : 'rgba(255,255,255,.7)', i === act ? 700 : 500)).join('');
const head = (t: string, sub: string, btn: string, col: string) =>
  T(616, 82, t, 24, INK, 700) + T(616, 106, sub, 13, MU) + (btn ? R(24, 62, 140, 36, col, 8) + T(94, 85, btn, 14, '#fff', 600, 'middle') : '');
const kpis = (a: [string, string, string?][], bg: string, y = 124) =>
  a.map((k, i) => { const x = 430 - i * 203; return R(x, y, 186, 76, bg, 10) + T(x + 170, y + 34, k[0], 24, k[2] || INK, 700) + T(x + 170, y + 60, k[1], 13, MU); }).join('');
const thead = (cols: [number, string][], bg: string) => R(24, 218, 592, 34, bg, 8) + cols.map(c => T(c[0], 240, c[1], 13, MU, 600)).join('');
const line = (y: number) => `<line x1="24" x2="616" y1="${y}" y2="${y}" stroke="#eeeee6"/>`;

export const mock: Record<string, (id: string) => string> = {
  tea: id => frame(id, 'dar-alshay.sa/admin/products',
    side('دار الشاي', ['لوحة التحكم', 'المنتجات', 'المخزون', 'الطلبات', 'العملاء', 'التقارير'], 1, '#3d2a17', '#a9773a') +
    head('المنتجات', '248 منتجًا في 6 فئات', '+ منتج جديد', '#a9773a') +
    kpis([['248', 'إجمالي المنتجات'], ['36', 'طلبات اليوم'], ['7', 'منخفضة المخزون', '#c0442a']], '#f8f4ec') +
    thead([[600, 'المنتج'], [390, 'الفئة'], [290, 'السعر'], [190, 'المخزون']], '#f1e9dc') +
    ([['شاي أخضر بالياسمين', 'شاي أخضر', '45', .82, '#7c9a45'], ['شاي أسود سيلاني', 'شاي أسود', '38', .56, '#5e2d14'], ['شاي بالنعناع', 'خلطات', '32', .14, '#3d8a68'], ['زهورات طبيعية', 'أعشاب', '28', .7, '#b9563f'], ['شاي كرك', 'خلطات', '25', .42, '#c08a42']] as [string, string, string, number, string][])
      .map((r, i) => { const y = 276 + i * 44; return `<circle cx="590" cy="${y}" r="13" fill="${r[4]}"/>` + T(568, y + 5, r[0], 15, INK, 600) + T(390, y + 5, r[1], 14, MU) + T(290, y + 5, r[2] + ' ر.س', 14, INK, 600) + R(40, y - 5, 150, 10, '#efe9e0', 5) + R(190 - 150 * r[3], y - 5, 150 * r[3], 10, r[3] < .2 ? '#c0442a' : '#a9773a', 5) + line(y + 22); }).join('')),
  law: id => {
    const pill: Record<string, [string, string]> = { 'منظورة': ['#0F3B57', '#eceee2'], 'مؤجلة': ['#94681f', '#f7eedb'], 'مغلقة': ['#6b6f62', '#efefeb'] };
    return frame(id, 'adl-system.com/cases', side('عدل', ['الرئيسية', 'القضايا', 'الجلسات', 'العملاء', 'المستندات'], 1, '#23282f', '#8c7748') +
      head('القضايا', '42 قضية منظورة حاليًا', '+ قضية جديدة', '#23282f') +
      kpis([['42', 'قضايا منظورة'], ['9', 'جلسات هذا الأسبوع'], ['120', 'عميلًا']], '#f4f4f1') +
      thead([[600, 'الرقم'], [520, 'القضية'], [300, 'الجلسة القادمة'], [130, 'الحالة']], '#ecece6') +
      [['1024', 'نزاع تجاري', '12 ديسمبر', 'منظورة'], ['1019', 'قضية عمالية', '15 ديسمبر', 'مؤجلة'], ['1011', 'عقد إيجار', '18 ديسمبر', 'منظورة'], ['0998', 'أحوال شخصية', '-', 'مغلقة'], ['0987', 'تحصيل ديون', '22 ديسمبر', 'منظورة']]
        .map((r, i) => { const y = 276 + i * 44, c = pill[r[3]]; return T(600, y + 5, '#' + r[0], 14, MU, 600) + T(520, y + 5, r[1], 15, INK, 600) + T(300, y + 5, r[2], 14, INK) + R(40, y - 13, 90, 26, c[1], 13) + T(85, y + 5, r[3], 13, c[0], 700, 'middle') + line(y + 22); }).join(''));
  },
  event: id => {
    const bk = [5, 10, 12, 17, 19, 24, 26, 31];
    let g = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'].map((d, c) => T(616 - 48 * c - 24, 140, d, 13, MU, 600, 'middle')).join('');
    for (let d = 1; d <= 31; d++) { const k = d + 1, c = k % 7, r = Math.floor(k / 7), x = 616 - 48 * (c + 1), y = 152 + r * 46, on = bk.includes(d); g += R(x + 3, y, 42, 40, on ? '#b0603f' : '#f5f4ef', 8) + T(x + 24, y + 26, d, 14, on ? '#fff' : INK, on ? 700 : 500, 'middle'); }
    return frame(id, 'eventpro.app/calendar', side('EventPro', ['الحجوزات', 'التقويم', 'القاعات', 'المورّدون', 'الفواتير'], 1, '#2D3028', '#b0603f') +
      T(616, 82, 'ديسمبر 2026', 24, INK, 700) + T(616, 106, '8 حجوزات مؤكدة هذا الشهر', 13, MU) + g + T(256, 140, 'المناسبات القادمة', 15, INK, 700) +
      [['حفل زفاف', '10 ديسمبر', '350 ضيفًا'], ['مؤتمر شركة', '12 ديسمبر', '120 ضيفًا'], ['حفل تخرج', '17 ديسمبر', '200 ضيف'], ['عيد ميلاد', '19 ديسمبر', '40 ضيفًا']]
        .map((e, i) => { const y = 156 + i * 74; return R(24, y, 236, 62, '#f8f1ec', 10) + R(252, y + 10, 4, 42, '#b0603f', 2) + T(242, y + 27, e[0], 15, INK, 700) + T(242, y + 49, e[1] + '، ' + e[2], 12, MU); }).join(''));
  },
  tour: id => frame(id, 'turath.sa/guides', R(0, 40, 800, 56, '#12324A', 0) + T(776, 77, 'تراث', 22, '#fff', 700) +
    ([['المرشدون', 690], ['الوجهات', 610], ['كيف يعمل', 530]] as [string, number][]).map(n => T(n[1], 74, n[0], 14, '#e6e8dc', 500)).join('') +
    R(24, 53, 124, 30, '#22A9E0', 15) + T(86, 73, 'سجّل كمرشد', 13, INK, 700, 'middle') + R(0, 96, 800, 100, '#efeee4', 0) +
    T(776, 138, 'اعثر على مرشد محلي لرحلتك', 24, INK, 700) + R(300, 154, 476, 32, '#fff', 16, 'stroke="#d6d7c6"') + T(758, 175, 'ابحث عن مدينة أو تجربة', 13, MU) +
    R(210, 154, 80, 32, '#12324A', 16) + T(250, 175, 'بحث', 14, '#fff', 700, 'middle') +
    [['أحمد', 'العُلا', '#c98a55'], ['سارة', 'أبها', '#6f8f62'], ['خالد', 'نجران', '#b8714a'], ['نورة', 'الطائف', '#7d8aa8']].map((g, i) => {
      const x = 600 - i * 192;
      return R(x, 212, 176, 272, '#fff', 12, 'stroke="#e5e5dc"') + `<path d="M${x} 312 v-88 a12 12 0 0 1 12 -12 h152 a12 12 0 0 1 12 12 v88z" fill="${g[2]}"/><path d="M${x} 312 l40 -42 l30 24 l46 -54 l60 72z" fill="rgba(255,255,255,.3)"/><circle cx="${x + 40}" cy="240" r="10" fill="rgba(255,255,255,.7)"/><circle cx="${x + 148}" cy="312" r="20" fill="#22A9E0" stroke="#fff" stroke-width="3"/>` +
        T(x + 164, 360, 'المرشد ' + g[0], 15, INK, 700) + T(x + 164, 382, g[1], 13, MU) + T(x + 164, 408, '★★★★★', 14, '#c9a14a') + T(x + 164, 454, 'من 150 ر.س للجولة', 13, '#12324A', 700);
    }).join('')),
  ads: id => {
    const p: [number, number][] = []; let v = 40;
    for (let i = 0; i < 30; i++) { v += Math.sin(i * 1.3) * 6 + 3; p.push([592 - i * (568 / 29), 380 - v * 1.4]); }
    const ln = p.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
    return frame(id, 'insight.app/campaigns', side('تحليلات', ['نظرة عامة', 'الحملات', 'الجمهور', 'المحتوى', 'التقارير'], 0, '#0F3B57', '#1786B8') +
      head('أداء الحملات', 'آخر 30 يومًا', 'تصدير التقرير', '#22A9E0') +
      kpis([['184K', 'مرات الظهور'], ['6.2K', 'نقرات'], ['3.4%', 'معدل النقر']], '#f3f3ec') + R(24, 216, 592, 176, '#f7f7f2', 10) +
      `<path d="${ln} L24 384 L592 384Z" fill="#1786B8" opacity=".18"/><path d="${ln}" fill="none" stroke="#0F3B57" stroke-width="3" stroke-linejoin="round"/><circle cx="${p[29][0]}" cy="${p[29][1]}" r="6" fill="#22A9E0" stroke="#fff" stroke-width="2"/>` +
      ([['انستقرام', .42, '#0F3B57'], ['سناب شات', .33, '#22A9E0'], ['قوقل', .25, '#9FD9F2']] as [string, number, string][]).map((c, i) => { const y = 420 + i * 28; return T(616, y + 5, c[0], 13, INK, 600) + R(130, y - 6, 400, 12, '#eeeee6', 6) + R(530 - 400 * c[1] * 1.8, y - 6, 400 * c[1] * 1.8, 12, c[2], 6) + T(118, y + 5, Math.round(c[1] * 100) + '%', 12, MU, 600); }).join(''));
  },
};

/* social post designs for a 180x320 phone screen */
export const post = (v: number) => {
  const pal = [['#CDEFFB', '#0F3B57', 'دار الشاي', 'خصم', '25%'], ['#0F2A3D', '#22A9E0', 'متجر العطور', 'وصل', 'جديد'], ['#D6FBF1', '#0E8F77', 'مطعم الحي', 'طبق', 'اليوم']][v % 3];
  return `<rect width="180" height="320" fill="#fff"/><circle cx="20" cy="22" r="10" fill="${pal[1]}"/>${T(160, 27, pal[2], 12, INK, 700)}<rect x="0" y="42" width="180" height="190" fill="${pal[0]}"/><circle cx="90" cy="148" r="56" fill="${pal[1]}" opacity=".95"/><circle cx="90" cy="148" r="34" fill="none" stroke="#F7F5EF" stroke-width="6"/><path d="M78 132 L106 148 L78 164Z" fill="#F7F5EF"/>${T(166, 72, pal[3], 14, v === 1 ? '#F7F5EF' : INK, 800)}${T(166, 94, pal[4], 20, v === 1 ? '#19F0C3' : pal[1], 800)}<rect x="0" y="232" width="180" height="4" fill="#eeeee6"/><rect x="60" y="232" width="120" height="4" fill="#22A9E0"/><path d="M146 258c0-6 9-6 9 0c0-6 9-6 9 0c0 6-9 11-9 11s-9-5-9-11z" fill="#c0442a"/>${T(138, 268, (1204 + v * 377).toLocaleString('en') + ' إعجاب', 12, INK, 700)}<rect x="40" y="284" width="126" height="8" rx="4" fill="#d9dacd"/><rect x="80" y="300" width="86" height="8" rx="4" fill="#e7e8de"/>`;
};
