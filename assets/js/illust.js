// ภาพประกอบหน้าผู้เรียน (วาดด้วย SVG ในไฟล์นี้ ไม่ต้องโหลดรูปจากที่อื่น)

// ภาพใหญ่หน้าเข้าสู่ระบบ: ดอยเทิงยามเช้า พระอาทิตย์สีทอง หนังสือ แล็ปท็อป หมวกบัณฑิต
export const sceneLogin = `<svg class="ill" viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ภาพประกอบ: เรียนออนไลน์ท่ามกลางขุนเขายามเช้า">
<defs>
  <linearGradient id="lgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3d2e"/><stop offset=".55" stop-color="#1d6b4f"/><stop offset="1" stop-color="#4f9b72"/></linearGradient>
  <radialGradient id="lgSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#f5c400"/><stop offset="1" stop-color="#f5c400" stop-opacity="0"/></radialGradient>
  <linearGradient id="lgH1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7d5b"/><stop offset="1" stop-color="#1d5a41"/></linearGradient>
  <linearGradient id="lgH2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa877"/><stop offset="1" stop-color="#2f7d5b"/></linearGradient>
  <linearGradient id="lgH3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8a8"/><stop offset="1" stop-color="#5fae7c"/></linearGradient>
  <linearGradient id="lgScr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9fff2"/><stop offset="1" stop-color="#bfe9d1"/></linearGradient>
  <linearGradient id="lgGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#d4a72c"/></linearGradient>
</defs>
<rect width="480" height="360" fill="url(#lgSky)"/>
<circle cx="360" cy="120" r="110" fill="url(#lgSun)" opacity=".9"/>
<circle cx="360" cy="120" r="38" fill="#ffd84a"/>
<g fill="#fff" opacity=".18"><ellipse cx="90" cy="70" rx="46" ry="10"/><ellipse cx="120" cy="62" rx="30" ry="9"/><ellipse cx="250" cy="96" rx="40" ry="8"/></g>
<g fill="none" stroke="#0f3d2e" stroke-width="2.2" stroke-linecap="round" opacity=".55"><path d="M70 120q6-6 12 0q6-6 12 0"/><path d="M110 104q5-5 10 0q5-5 10 0"/><path d="M200 132q4-4 8 0q4-4 8 0"/></g>
<path d="M0 230 L70 160 L120 200 L190 130 L260 205 L320 165 L400 215 L480 170 V360 H0Z" fill="url(#lgH1)"/>
<path d="M0 262 Q80 215 160 250 T330 240 T480 230 V360 H0Z" fill="url(#lgH2)"/>
<path d="M0 300 Q120 262 240 292 T480 282 V360 H0Z" fill="url(#lgH3)"/>
<g opacity=".55"><path d="M40 300v-22m-8 10l8-10l8 10" stroke="#1d5a41" stroke-width="3" fill="none"/><path d="M440 292v-24m-9 11l9-11l9 11" stroke="#1d5a41" stroke-width="3" fill="none"/></g>
<!-- หนังสือ -->
<g transform="translate(70 262)">
  <rect x="0" y="34" width="150" height="20" rx="4" fill="#c2410c"/><rect x="6" y="38" width="140" height="4" fill="#fde7d6"/>
  <rect x="12" y="14" width="132" height="20" rx="4" fill="#1e40af"/><rect x="18" y="18" width="120" height="4" fill="#dbe4ff"/>
  <rect x="4" y="-6" width="140" height="20" rx="4" fill="#0f766e"/><rect x="10" y="-2" width="128" height="4" fill="#d7f5ee"/>
</g>
<!-- แล็ปท็อป -->
<g transform="translate(232 196)">
  <rect x="0" y="0" width="170" height="110" rx="10" fill="#0b2a20"/>
  <rect x="8" y="8" width="154" height="94" rx="6" fill="url(#lgScr)"/>
  <circle cx="85" cy="48" r="22" fill="#17624a"/><path d="M78 37 L97 48 L78 59Z" fill="#fff"/>
  <rect x="22" y="80" width="126" height="6" rx="3" fill="#9fd8b6"/><rect x="22" y="80" width="78" height="6" rx="3" fill="#17624a"/>
  <path d="M-16 110 H186 L176 124 H-6Z" fill="#cfd8d3"/><rect x="66" y="110" width="38" height="5" rx="2" fill="#9aa8a1"/>
</g>
<!-- หมวกบัณฑิต -->
<g transform="translate(108 196) rotate(-8)">
  <path d="M0 22 L50 0 L100 22 L50 44Z" fill="#102a22"/><path d="M22 32 V50 Q50 64 78 50 V32 L50 44Z" fill="#17392e"/>
  <path d="M86 27 V52" stroke="url(#lgGold)" stroke-width="3"/><circle cx="86" cy="55" r="5" fill="url(#lgGold)"/>
</g>
<g fill="#fff6c9"><circle cx="420" cy="60" r="2"/><circle cx="440" cy="90" r="1.5"/><circle cx="300" cy="50" r="1.5"/></g>
</svg>`;

// ภาพประกอบแถบต้อนรับในห้องเรียน: โต๊ะเรียน แล็ปท็อป หนังสือ ต้นไม้ ถ้วยกาแฟ
export const sceneDesk = `<svg class="ill" viewBox="0 0 260 180" aria-hidden="true">
<defs>
  <linearGradient id="dkScr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3fff8"/><stop offset="1" stop-color="#c9eedb"/></linearGradient>
  <linearGradient id="dkGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#d4a72c"/></linearGradient>
</defs>
<circle cx="170" cy="70" r="62" fill="#ffffff" opacity=".10"/>
<circle cx="214" cy="30" r="16" fill="url(#dkGold)" opacity=".95"/>
<rect x="10" y="150" width="240" height="10" rx="5" fill="#0b2a20" opacity=".35"/>
<!-- ต้นไม้ในกระถาง -->
<g transform="translate(20 92)"><path d="M18 30 Q2 10 14 0 Q22 14 20 30Z" fill="#7fd19b"/><path d="M22 30 Q40 6 30 -6 Q18 10 20 30Z" fill="#4fae75"/><path d="M8 30 h28 l-4 28 h-20z" fill="#d4a72c"/></g>
<!-- แล็ปท็อป -->
<g transform="translate(74 62)">
  <rect width="112" height="74" rx="8" fill="#0b2a20"/><rect x="6" y="6" width="100" height="62" rx="5" fill="url(#dkScr)"/>
  <rect x="14" y="14" width="44" height="30" rx="4" fill="#17624a"/><path d="M31 22 L43 29 L31 36Z" fill="#fff"/>
  <rect x="64" y="16" width="34" height="5" rx="2.5" fill="#9fd8b6"/><rect x="64" y="26" width="26" height="5" rx="2.5" fill="#9fd8b6"/><rect x="64" y="36" width="30" height="5" rx="2.5" fill="#9fd8b6"/>
  <rect x="14" y="52" width="84" height="5" rx="2.5" fill="#cfeedd"/><rect x="14" y="52" width="52" height="5" rx="2.5" fill="#f5c400"/>
  <path d="M-12 74 H124 L116 86 H-4Z" fill="#dfe7e2"/>
</g>
<!-- หนังสือ -->
<g transform="translate(192 112)"><rect y="22" width="52" height="12" rx="3" fill="#c2410c"/><rect x="4" y="10" width="46" height="12" rx="3" fill="#1e40af"/><rect x="2" y="-2" width="48" height="12" rx="3" fill="#0f766e"/></g>
<!-- ถ้วย -->
<g transform="translate(46 128)"><rect width="18" height="20" rx="4" fill="#fff"/><path d="M18 5 q8 0 8 6 q0 6 -8 6" fill="none" stroke="#fff" stroke-width="3"/><path d="M5 -4 q3 -5 0 -9 M11 -4 q3 -5 0 -9" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/></g>
<g fill="#fff6c9"><circle cx="40" cy="30" r="2"/><circle cx="120" cy="20" r="1.6"/><circle cx="240" cy="70" r="1.6"/></g>
</svg>`;

// ไอคอนเล็กสำหรับจุดเด่นหน้าเข้าสู่ระบบ
export const ICONS = {
  video: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="15" height="14" rx="3" fill="currentColor" opacity=".25"/><path d="M8 9l5 3-5 3z" fill="currentColor"/><path d="M17 10l5-3v10l-5-3z" fill="currentColor"/></svg>`,
  book: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1z" fill="currentColor" opacity=".25"/><path d="M21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z" fill="currentColor"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" opacity=".25"/><path d="M7 12.5l3.2 3.2L17 9" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};
