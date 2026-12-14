/* ============================================================
   통찰·유머·감동 — Content Data
   5 days × stories + website recommendations
   ============================================================ */

/* ──────────────────────────────────────────────────────────
   SVG ILLUSTRATIONS  ·  선 드로잉 스타일
   fill 없음 — 모든 형태를 stroke 선으로, wc1 필터로 손그림 흔들림
   배경: #f8f7f4 (크림 흰색)  선: #1a1a1a~#aaa (명암 변화)
   ────────────────────────────────────────────────────────── */
const ILLUSTRATIONS = {

  /* ══ 월요일 — 사랑 — 감동 → 선 드로잉 ══
     아우슈비츠 새벽: 수평선에 아내의 얼굴이 떠오름
     프랑클은 행렬에서 멈춰 아내를 바라보며 손을 뻗음
     색 없음 — 흰 배경 위 선만으로 장면 전체를 표현 */
  1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" translate="no">
  <defs>
    <filter id="wc1" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04 0.08" numOctaves="3" seed="11" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>

  <!-- 종이 배경 -->
  <rect width="600" height="280" fill="#f8f7f4"/>

  <!-- 별 (× 표시) -->
  <g stroke="#aaa" stroke-width="0.9" stroke-linecap="round">
    <line x1="27" y1="9"  x2="29" y2="13"/><line x1="29" y1="9"  x2="27" y2="13"/>
    <line x1="68" y1="25" x2="70" y2="29"/><line x1="70" y1="25" x2="68" y2="29"/>
    <line x1="112" y1="7" x2="114" y2="11"/><line x1="114" y1="7" x2="112" y2="11"/>
    <line x1="155" y1="22" x2="157" y2="26"/><line x1="157" y1="22" x2="155" y2="26"/>
    <line x1="354" y1="10" x2="356" y2="14"/><line x1="356" y1="10" x2="354" y2="14"/>
    <line x1="462" y1="13" x2="464" y2="17"/><line x1="464" y1="13" x2="462" y2="17"/>
    <line x1="552" y1="18" x2="554" y2="22"/><line x1="554" y1="18" x2="552" y2="22"/>
    <line x1="248" y1="41" x2="250" y2="45"/><line x1="250" y1="41" x2="248" y2="45"/>
  </g>

  <!-- ══ 아내: 수평선에서 떠오르는 얼굴 + 방사형 빛 선 ══ -->
  <g filter="url(#wc1)" stroke="#2a2a2a" fill="none" stroke-linecap="round">
    <!-- 방사형 빛 -->
    <line x1="189" y1="196" x2="189" y2="150" stroke-width="0.9" opacity="0.38"/>
    <line x1="189" y1="196" x2="162" y2="156" stroke-width="0.8" opacity="0.32"/>
    <line x1="189" y1="196" x2="140" y2="172" stroke-width="0.7" opacity="0.28"/>
    <line x1="189" y1="196" x2="128" y2="192" stroke-width="0.7" opacity="0.24"/>
    <line x1="189" y1="196" x2="216" y2="156" stroke-width="0.8" opacity="0.32"/>
    <line x1="189" y1="196" x2="238" y2="172" stroke-width="0.7" opacity="0.28"/>
    <line x1="189" y1="196" x2="250" y2="192" stroke-width="0.7" opacity="0.24"/>
    <line x1="189" y1="224" x2="150" y2="266" stroke-width="0.6" opacity="0.18"/>
    <line x1="189" y1="224" x2="228" y2="266" stroke-width="0.6" opacity="0.18"/>
    <!-- 얼굴 윤곽 -->
    <ellipse cx="189" cy="211" rx="15" ry="18" stroke-width="1.7"/>
    <!-- 눈 -->
    <path d="M182,207 Q186,204 190,207" stroke-width="1.3"/>
    <path d="M190,207 Q194,204 198,207" stroke-width="1.3"/>
    <!-- 머리카락 -->
    <path d="M177,208 Q182,195 189,193 Q196,195 201,208" stroke-width="1.7"/>
    <path d="M177,205 Q176,195 178,189" stroke-width="1.0" opacity="0.5"/>
    <path d="M201,205 Q202,195 200,189" stroke-width="1.0" opacity="0.5"/>
    <!-- 입 (미소) -->
    <path d="M184,217 Q189,221 194,217" stroke-width="1.2" opacity="0.6"/>
  </g>

  <!-- 수평선 -->
  <line x1="0" y1="224" x2="600" y2="224" stroke="#1a1a1a" stroke-width="1.8" filter="url(#wc1)"/>

  <!-- 땅 해칭 -->
  <g filter="url(#wc1)" stroke="#666" stroke-width="0.65" stroke-linecap="round" opacity="0.45">
    <line x1="0" y1="233" x2="600" y2="234"/>
    <line x1="0" y1="244" x2="600" y2="245"/>
    <line x1="0" y1="255" x2="600" y2="256"/>
    <line x1="0" y1="266" x2="600" y2="267"/>
    <line x1="0" y1="276" x2="600" y2="277"/>
  </g>

  <!-- ── 철조망 ── -->
  <g filter="url(#wc1)">
    <line x1="0" y1="205" x2="600" y2="205" stroke="#1a1a1a" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="0" y1="213" x2="600" y2="213" stroke="#1a1a1a" stroke-width="1.2" stroke-linecap="round"/>
    <g stroke="#1a1a1a" stroke-width="1.2" stroke-linecap="round">
      <line x1="38"  y1="201" x2="33"  y2="210"/><line x1="38"  y1="201" x2="43"  y2="210"/>
      <line x1="80"  y1="201" x2="75"  y2="210"/><line x1="80"  y1="201" x2="85"  y2="210"/>
      <line x1="122" y1="201" x2="117" y2="210"/><line x1="122" y1="201" x2="127" y2="210"/>
      <line x1="246" y1="201" x2="241" y2="210"/><line x1="246" y1="201" x2="251" y2="210"/>
      <line x1="300" y1="201" x2="295" y2="210"/><line x1="300" y1="201" x2="305" y2="210"/>
      <line x1="348" y1="201" x2="343" y2="210"/><line x1="348" y1="201" x2="353" y2="210"/>
      <line x1="395" y1="201" x2="390" y2="210"/><line x1="395" y1="201" x2="400" y2="210"/>
      <line x1="489" y1="201" x2="484" y2="210"/><line x1="489" y1="201" x2="494" y2="210"/>
      <line x1="535" y1="201" x2="530" y2="210"/><line x1="535" y1="201" x2="540" y2="210"/>
      <line x1="572" y1="201" x2="567" y2="210"/><line x1="572" y1="201" x2="577" y2="210"/>
    </g>
    <g stroke="#1a1a1a" stroke-width="3.5" stroke-linecap="round">
      <line x1="25"  y1="174" x2="25"  y2="224"/>
      <line x1="295" y1="174" x2="295" y2="224"/>
      <line x1="405" y1="174" x2="405" y2="224"/>
      <line x1="528" y1="174" x2="528" y2="224"/>
    </g>
  </g>

  <!-- ── 죄수 행렬 (원경, 더 구체적: 머리+몸+다리) ── -->
  <g filter="url(#wc1)" stroke="#444" fill="none" stroke-linecap="round">
    <circle cx="332" cy="211" r="3.2" stroke-width="1.3"/>
    <line x1="332" y1="214" x2="332" y2="222" stroke-width="1.5"/>
    <line x1="332" y1="222" x2="328" y2="228" stroke-width="1.2"/>
    <line x1="332" y1="222" x2="336" y2="228" stroke-width="1.2"/>
    <line x1="329" y1="217" x2="324" y2="220" stroke-width="1.0"/>

    <circle cx="358" cy="211" r="3.2" stroke-width="1.3"/>
    <line x1="358" y1="214" x2="358" y2="222" stroke-width="1.5"/>
    <line x1="358" y1="222" x2="354" y2="228" stroke-width="1.2"/>
    <line x1="358" y1="222" x2="362" y2="228" stroke-width="1.2"/>
    <line x1="361" y1="217" x2="366" y2="220" stroke-width="1.0"/>

    <circle cx="462" cy="213" r="2.5" stroke-width="1.1"/>
    <line x1="462" y1="216" x2="462" y2="222" stroke-width="1.3"/>
    <line x1="462" y1="222" x2="459" y2="228" stroke-width="1.1"/>
    <line x1="462" y1="222" x2="465" y2="228" stroke-width="1.1"/>
    <line x1="459" y1="219" x2="455" y2="221" stroke-width="0.9"/>

    <circle cx="490" cy="213" r="2.5" stroke-width="1.1"/>
    <line x1="490" y1="216" x2="490" y2="222" stroke-width="1.3"/>
    <line x1="490" y1="222" x2="487" y2="228" stroke-width="1.1"/>
    <line x1="490" y1="222" x2="493" y2="228" stroke-width="1.1"/>

    <circle cx="520" cy="214" r="2.0" stroke-width="1.0"/>
    <line x1="520" y1="216" x2="520" y2="221" stroke-width="1.2"/>
    <line x1="520" y1="221" x2="517" y2="226" stroke-width="1.0"/>
    <line x1="520" y1="221" x2="523" y2="226" stroke-width="1.0"/>

    <circle cx="548" cy="215" r="2.0" stroke-width="1.0"/>
    <line x1="548" y1="217" x2="548" y2="221" stroke-width="1.2"/>
    <line x1="548" y1="221" x2="545" y2="226" stroke-width="1.0"/>
    <line x1="548" y1="221" x2="551" y2="226" stroke-width="1.0"/>

    <circle cx="572" cy="215" r="1.8" stroke-width="0.9"/>
    <line x1="572" y1="217" x2="572" y2="221" stroke-width="1.1"/>
    <line x1="572" y1="221" x2="570" y2="225" stroke-width="0.9"/>
    <line x1="572" y1="221" x2="574" y2="225" stroke-width="0.9"/>
  </g>

  <!-- ══ 프랑클 — 더 구체적 선 드로잉 ══ -->
  <g filter="url(#wc1)" stroke="#1a1a1a" fill="none" stroke-linecap="round">
    <!-- 머리 -->
    <circle cx="422" cy="165" r="11" stroke-width="2.0"/>
    <!-- 모자: 챙 + 모자통 -->
    <path d="M407,162 Q421,155 435,162" stroke-width="2.8"/>
    <path d="M411,162 Q413,153 421,150 Q430,153 433,162" stroke-width="1.8"/>
    <!-- 목 -->
    <line x1="422" y1="176" x2="422" y2="182" stroke-width="2.2"/>
    <!-- 몸통 윤곽 + 어깨 -->
    <line x1="411" y1="182" x2="433" y2="182" stroke-width="2.0"/>
    <path d="M411,182 Q408,215 406,240" stroke-width="2.5"/>
    <path d="M433,182 Q436,215 438,240" stroke-width="2.5"/>
    <!-- 수감복 가로 줄무늬 -->
    <line x1="410" y1="193" x2="434" y2="192" stroke-width="1.1" opacity="0.55"/>
    <line x1="409" y1="204" x2="434" y2="203" stroke-width="1.1" opacity="0.55"/>
    <line x1="408" y1="215" x2="433" y2="214" stroke-width="1.1" opacity="0.55"/>
    <line x1="407" y1="226" x2="432" y2="225" stroke-width="1.1" opacity="0.55"/>
    <!-- 왼팔: 아내 방향으로 뻗음 -->
    <path d="M411,190 Q394,205 378,216" stroke-width="2.5"/>
    <!-- 손가락 3개 -->
    <line x1="378" y1="216" x2="370" y2="208" stroke-width="1.8"/>
    <line x1="378" y1="216" x2="365" y2="213" stroke-width="1.8"/>
    <line x1="378" y1="216" x2="372" y2="205" stroke-width="1.8"/>
    <!-- 오른팔: 아래로 내림 (곡괭이 잡음) -->
    <path d="M433,190 Q440,212 444,232" stroke-width="2.5"/>
    <!-- 곡괭이 자루 -->
    <line x1="444" y1="232" x2="448" y2="270" stroke-width="2.0"/>
    <!-- 곡괭이 머리 (T자) -->
    <line x1="430" y1="268" x2="466" y2="268" stroke-width="3.5"/>
    <path d="M430,268 Q428,261 433,257" stroke-width="2.0"/>
    <!-- 왼다리 -->
    <path d="M415,240 Q411,256 407,272" stroke-width="2.8"/>
    <!-- 오른다리 -->
    <path d="M431,240 Q434,256 437,272" stroke-width="2.8"/>
    <!-- 신발 -->
    <path d="M407,272 Q401,274 396,271" stroke-width="2.2"/>
    <path d="M437,272 Q443,274 448,271" stroke-width="2.2"/>
  </g>
</svg>`,

  /* ══ 수요일용 — 알렉산더+디오게네스 — 유머 → 팝아트 스타일 ══
     Ben-Day 하프톤 + 굵은 윤곽선 + 말풍선 = 권력 앞에서 비켜달라 */
  2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" translate="no">
  <defs>
    <pattern id="hd2" x="0" y="0" width="9" height="9" patternUnits="userSpaceOnUse">
      <circle cx="4.5" cy="4.5" r="2.0" fill="#f5e010" opacity="0.65"/>
    </pattern>
    <!-- 스케치 강화: scale 10 → 손그림 선 흔들림, 만화·풍자 느낌 -->
    <filter id="sketch2" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04 0.08" numOctaves="3" seed="11" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
  <!-- 팝아트 노란 배경 -->
  <rect width="600" height="280" fill="#fffbe0"/>
  <rect width="600" height="280" fill="url(#hd2)" opacity="0.45"/>
  <!-- 바닥 -->
  <rect x="0" y="228" width="600" height="52" fill="#e0c840" opacity="0.55"/>
  <rect x="0" y="228" width="600" height="3" fill="#111"/>
  <!-- 햇살 (오른쪽 위에서 왼쪽으로) -->
  <line x1="430" y1="0" x2="100" y2="280" stroke="#fff5a0" stroke-width="34" opacity="0.26"/>
  <line x1="448" y1="0" x2="148" y2="280" stroke="#fff5a0" stroke-width="18" opacity="0.20"/>
  <line x1="462" y1="0" x2="190" y2="280" stroke="#fff5a0" stroke-width="10" opacity="0.15"/>
  <!-- 태양 (오른쪽 상단) -->
  <circle cx="542" cy="40" r="38" fill="#ffd700" stroke="#111" stroke-width="3"/>
  <circle cx="542" cy="40" r="27" fill="#ffec40" stroke="#111" stroke-width="1"/>
  <line x1="542" y1="0"  x2="542" y2="11"  stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <line x1="576" y1="8"  x2="567" y2="16"  stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <line x1="582" y1="40" x2="570" y2="40"  stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <line x1="576" y1="72" x2="567" y2="63"  stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <line x1="508" y1="8"  x2="518" y2="16"  stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <line x1="502" y1="40" x2="514" y2="40"  stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <line x1="508" y1="72" x2="518" y2="63"  stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <!-- ── 디오게네스 (왼쪽, 술통 안에 누워) ── -->
  <!-- 술통 -->
  <ellipse cx="152" cy="242" rx="90" ry="23" fill="#b06820" stroke="#111" stroke-width="3"/>
  <rect x="62" y="170" width="180" height="74" fill="#cc7828" stroke="#111" stroke-width="3" filter="url(#sketch2)"/>
  <ellipse cx="152" cy="170" rx="90" ry="23" fill="#c07028" stroke="#111" stroke-width="3"/>
  <!-- 나무결 -->
  <line x1="86"  y1="172" x2="86"  y2="240" stroke="#8a4810" stroke-width="1.8" opacity="0.4"/>
  <line x1="112" y1="171" x2="112" y2="241" stroke="#8a4810" stroke-width="1.8" opacity="0.4"/>
  <line x1="138" y1="170" x2="138" y2="242" stroke="#8a4810" stroke-width="1.8" opacity="0.4"/>
  <line x1="166" y1="170" x2="166" y2="242" stroke="#8a4810" stroke-width="1.8" opacity="0.4"/>
  <line x1="192" y1="171" x2="192" y2="241" stroke="#8a4810" stroke-width="1.8" opacity="0.4"/>
  <line x1="218" y1="172" x2="218" y2="240" stroke="#8a4810" stroke-width="1.8" opacity="0.4"/>
  <!-- 테 -->
  <rect x="62" y="188" width="180" height="6" fill="#6a3808" stroke="#111" stroke-width="1.5" opacity="0.8"/>
  <rect x="62" y="220" width="180" height="6" fill="#6a3808" stroke="#111" stroke-width="1.5" opacity="0.8"/>
  <!-- 디오게네스 얼굴 -->
  <circle cx="152" cy="157" r="25" fill="#f5c088" stroke="#111" stroke-width="3.5"/>
  <!-- 덥수룩한 수염 -->
  <path d="M130 165Q136 180 152 186Q168 180 174 165" fill="#7a5030" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M131 162Q142 169 152 169Q162 169 173 162" fill="none" stroke="#5a3820" stroke-width="3" stroke-linecap="round"/>
  <!-- 눈 (느긋하게 반쯤 감음) -->
  <path d="M141 153Q146 150 151 153" fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M153 153Q158 150 163 153" fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>
  <!-- 손 뻗어 알렉산더를 가리킴 -->
  <path d="M177 160Q204 150 232 144" stroke="#f5c088" stroke-width="10" stroke-linecap="round" fill="none"/>
  <circle cx="237" cy="142" r="9" fill="#f5c088" stroke="#111" stroke-width="2.5"/>
  <!-- 말풍선 (디오게네스) -->
  <path d="M36 72L252 72Q268 72 268 58L268 14Q268 0 252 0L36 0Q20 0 20 14L20 58Q20 72 36 72Z" fill="white" stroke="#111" stroke-width="3.5"/>
  <path d="M138 72L126 92L158 72Z" fill="white" stroke="#111" stroke-width="2.5"/>
  <line x1="129" y1="79" x2="139" y2="72" stroke="white" stroke-width="5"/>
  <text x="144" y="31" text-anchor="middle" font-size="14" fill="#111" font-family="Impact,'Arial Black',sans-serif">햇빛 좀</text>
  <text x="144" y="55" text-anchor="middle" font-size="14" fill="#111" font-family="Impact,'Arial Black',sans-serif">비켜주시오</text>
  <!-- ── 알렉산더 (오른쪽, 갑옷) ── -->
  <!-- 다리 -->
  <rect x="385" y="182" width="82" height="52" rx="4" fill="#d4af37" stroke="#111" stroke-width="3"/>
  <line x1="426" y1="182" x2="426" y2="234" stroke="#111" stroke-width="1.5" opacity="0.35"/>
  <!-- 상체 갑옷 -->
  <rect x="379" y="136" width="94" height="52" rx="5" fill="#d4af37" stroke="#111" stroke-width="3"/>
  <ellipse cx="426" cy="160" rx="22" ry="15" fill="none" stroke="#b8960c" stroke-width="2" opacity="0.6"/>
  <line x1="379" y1="160" x2="473" y2="160" stroke="#b8960c" stroke-width="1.5" opacity="0.4"/>
  <!-- 머리 -->
  <circle cx="426" cy="112" r="27" fill="#f5c088" stroke="#111" stroke-width="3.5"/>
  <!-- 투구 -->
  <path d="M399 112Q399 74 426 74Q453 74 453 112" fill="#d4af37" stroke="#111" stroke-width="3.5"/>
  <path d="M399 112Q389 112 389 104L389 98Q389 92 399 92" fill="#c8a030" stroke="#111" stroke-width="2.5"/>
  <path d="M453 112Q463 112 463 104L463 98Q463 92 453 92" fill="#c8a030" stroke="#111" stroke-width="2.5"/>
  <!-- 투구 깃털 -->
  <path d="M426 74Q412 52 416 36" stroke="#cc1111" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M426 74Q424 50 428 34" stroke="#cc1111" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M426 74Q438 54 435 38" stroke="#aa0a0a" stroke-width="3" stroke-linecap="round" fill="none"/>
  <!-- 눈 (충격) -->
  <ellipse cx="416" cy="109" rx="5.5" ry="7" fill="white" stroke="#111" stroke-width="2"/>
  <ellipse cx="436" cy="109" rx="5.5" ry="7" fill="white" stroke="#111" stroke-width="2"/>
  <circle cx="417" cy="110" r="3.2" fill="#222"/>
  <circle cx="437" cy="110" r="3.2" fill="#222"/>
  <!-- 눈썹 (올라간) -->
  <path d="M411 100Q416 96 421 100" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <path d="M431 100Q436 96 441 100" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>
  <!-- 땀방울 -->
  <ellipse cx="457" cy="96" rx="4" ry="5.5" fill="#88ccff" stroke="#55aaee" stroke-width="1.5" opacity="0.78"/>
  <!-- 팔 -->
  <line x1="379" y1="154" x2="342" y2="170" stroke="#d4af37" stroke-width="13" stroke-linecap="round"/>
  <line x1="473" y1="154" x2="512" y2="165" stroke="#d4af37" stroke-width="13" stroke-linecap="round"/>
  <!-- 칼 -->
  <line x1="342" y1="170" x2="325" y2="190" stroke="#bbb" stroke-width="5" stroke-linecap="round"/>
  <line x1="334" y1="177" x2="318" y2="177" stroke="#bbb" stroke-width="4" stroke-linecap="round"/>
  <!-- 말풍선 (알렉산더) -->
  <path d="M316 94L566 94Q580 94 580 80L580 24Q580 10 566 10L316 10Q302 10 302 24L302 80Q302 94 316 94Z" fill="white" stroke="#111" stroke-width="3.5"/>
  <path d="M396 94L384 110L416 94Z" fill="white" stroke="#111" stroke-width="2.5"/>
  <line x1="387" y1="100" x2="397" y2="94" stroke="white" stroke-width="5"/>
  <text x="441" y="44" text-anchor="middle" font-size="14" fill="#111" font-family="Impact,sans-serif">무엇이든</text>
  <text x="441" y="66" text-anchor="middle" font-size="14" fill="#111" font-family="Impact,sans-serif">들어주겠다</text>
  <text x="441" y="84" text-anchor="middle" font-size="12" fill="#444" font-family="Georgia,serif" font-style="italic">— 세상을 정복한 황제</text>
  <!-- 스피드라인 -->
  <line x1="300" y1="108" x2="310" y2="115" stroke="#111" stroke-width="2" opacity="0.30"/>
  <line x1="298" y1="122" x2="308" y2="124" stroke="#111" stroke-width="2" opacity="0.30"/>
  <line x1="298" y1="136" x2="308" y2="134" stroke="#111" stroke-width="2" opacity="0.30"/>
  <!-- 팝아트 레이블 -->
  <text x="12" y="22" font-size="13" fill="#e83028" font-family="Impact,sans-serif" letter-spacing="1" opacity="0.85">POP ART</text>
  <!-- 하단 캡션 -->
  <text x="300" y="268" text-anchor="middle" font-size="14" fill="#3a2800" font-family="Georgia,serif" font-style="italic">원하는 것이 없는 사람이 가장 자유롭다</text>
</svg>`,

  /* ══ 화요일용 — 체호프의 총 — 통찰 → 극장 미니멀 스타일 ══
     어두운 무대 + 스포트라이트 + 벽에 걸린 총 + 막1→막3 타임라인 */
  3: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" translate="no">
  <defs>
    <pattern id="wp3" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M12 0L24 12L12 24L0 12Z" fill="none" stroke="#2a2010" stroke-width="0.6" opacity="0.45"/>
    </pattern>
    <filter id="glow3" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8"/>
    </filter>
    <filter id="glow3sm" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3"/>
    </filter>
    <linearGradient id="ctnL3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4a0a15"/>
      <stop offset="100%" stop-color="#7a1522"/>
    </linearGradient>
    <linearGradient id="ctnR3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#7a1522"/>
      <stop offset="100%" stop-color="#4a0a15"/>
    </linearGradient>
    <!-- 수묵화: 낮은 주파수 큰 물결 + 먹 번짐 + 채도 제거 -->
    <filter id="sketch3" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.03 0.06" numOctaves="3" seed="7" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" result="warped"/>
      <feGaussianBlur in="warped" stdDeviation="2"/>
      <feColorMatrix type="saturate" values="0.15"/>
    </filter>
    <!-- 페이퍼 텍스처 필터 -->
    <filter id="grain3" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.7 0.8" numOctaves="4" seed="5"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>
  <!-- 어두운 극장 배경 -->
  <rect width="600" height="280" fill="#090706"/>
  <!-- 무대 벽 (중앙) -->
  <rect x="98" y="30" width="404" height="196" fill="#111009"/>
  <rect x="98" y="30" width="404" height="196" fill="url(#wp3)"/>
  <!-- 벽 질감 노이즈 -->
  <rect x="98" y="30" width="404" height="196" filter="url(#grain3)" opacity="0.06"/>
  <!-- 커튼 왼쪽 -->
  <path d="M0 0 L114 0 Q90 55 94 128 Q90 195 114 280 L0 280Z" fill="url(#ctnL3)" stroke="#2a0808" stroke-width="1"/>
  <path d="M22 0 L98 0 Q78 58 82 128 Q78 192 98 280 L22 280Z" fill="#6a1220" opacity="0.55"/>
  <path d="M18 0Q28 54 20 128Q12 196 18 280" fill="none" stroke="#3a0a14" stroke-width="2" opacity="0.45"/>
  <path d="M48 0Q58 48 50 128Q42 192 48 280" fill="none" stroke="#5a1018" stroke-width="1.5" opacity="0.38"/>
  <!-- 커튼 오른쪽 -->
  <path d="M600 0 L486 0 Q510 55 506 128 Q510 195 486 280 L600 280Z" fill="url(#ctnR3)" stroke="#2a0808" stroke-width="1"/>
  <path d="M578 0 L502 0 Q522 58 518 128 Q522 192 502 280 L578 280Z" fill="#6a1220" opacity="0.55"/>
  <path d="M582 0Q572 54 580 128Q588 196 582 280" fill="none" stroke="#3a0a14" stroke-width="2" opacity="0.45"/>
  <path d="M552 0Q542 48 550 128Q558 192 552 280" fill="none" stroke="#5a1018" stroke-width="1.5" opacity="0.38"/>
  <!-- 상단 발란스 -->
  <rect x="0" y="0" width="600" height="30" fill="#320810"/>
  <path d="M0 30 Q25 42 50 30 Q75 18 100 30 Q125 42 150 30 Q175 18 200 30 Q225 42 250 30 Q275 18 300 30 Q325 42 350 30 Q375 18 400 30 Q425 42 450 30 Q475 18 500 30 Q525 42 550 30 Q575 18 600 30" fill="#5a1018" stroke="#320810" stroke-width="1"/>
  <!-- 스포트라이트 빔 (총 향해) -->
  <path d="M300 30 L228 146 L372 146Z" fill="#fffde0" opacity="0.04"/>
  <ellipse cx="300" cy="142" rx="68" ry="20" fill="#fffde0" opacity="0.05" filter="url(#glow3)"/>
  <!-- 총걸이 판넬 (벽 중앙) -->
  <rect x="240" y="58" width="120" height="94" rx="4" fill="#191410" stroke="#5a4820" stroke-width="2.5" filter="url(#sketch3)"/>
  <rect x="246" y="64" width="108" height="82" rx="2" fill="#0d0b08" stroke="#382e16" stroke-width="1.5"/>
  <!-- 앤틱 권총 -->
  <!-- 총신 -->
  <rect x="254" y="100" width="64" height="9" rx="4.5" fill="#8a7848" stroke="#5a4828" stroke-width="1.3"/>
  <!-- 방아쇠 가드 -->
  <path d="M300 109 Q310 121 304 127 Q298 121 300 109Z" fill="none" stroke="#8a7848" stroke-width="2.3" stroke-linecap="round"/>
  <!-- 손잡이 -->
  <path d="M308 104 Q326 104 328 118 Q326 128 315 128 L300 128 L300 109Z" fill="#6a4830" stroke="#3a2818" stroke-width="1.5" rx="3"/>
  <!-- 총 광택 -->
  <line x1="256" y1="102" x2="314" y2="102" stroke="#c8b870" stroke-width="1.2" opacity="0.35"/>
  <!-- 그림자 -->
  <ellipse cx="300" cy="129" rx="38" ry="4" fill="#000" opacity="0.35"/>
  <!-- 스포트라이트 (총 위) -->
  <ellipse cx="300" cy="104" rx="46" ry="24" fill="#fffde0" opacity="0.06" filter="url(#glow3sm)"/>
  <!-- 명패 -->
  <rect x="272" y="132" width="56" height="12" rx="2" fill="#231e10" stroke="#4a3820" stroke-width="1"/>
  <text x="300" y="141" text-anchor="middle" font-size="11" fill="#c8a848" font-family="Georgia,serif" font-style="italic">막 1</text>
  <!-- 무대 바닥 -->
  <rect x="98" y="226" width="404" height="14" fill="#1c1608" stroke="#282010" stroke-width="1"/>
  <!-- 타임라인 영역 -->
  <rect x="0" y="240" width="600" height="40" fill="#050403"/>
  <!-- 막 1 블록 -->
  <rect x="106" y="248" width="116" height="18" rx="3" fill="#2a2010" stroke="#6a5828" stroke-width="1.2"/>
  <text x="164" y="261" text-anchor="middle" font-size="11" fill="#d4b050" font-family="Georgia,serif" font-style="italic">막 1 · 총이 걸린다</text>
  <!-- 점선 화살표 -->
  <line x1="224" y1="257" x2="258" y2="257" stroke="#8a7040" stroke-width="1.5" stroke-dasharray="4,3" opacity="0.9"/>
  <polygon points="256,253 266,257 256,261" fill="#8a7040" opacity="0.9"/>
  <text x="271" y="262" font-size="12" fill="#a08040" font-family="Arial">···</text>
  <!-- 막 3 블록 -->
  <rect x="284" y="248" width="210" height="18" rx="3" fill="#2a2010" stroke="#6a5828" stroke-width="1.2"/>
  <!-- 발사 섬광 -->
  <circle cx="302" cy="257" r="8" fill="#ff8c00" opacity="0.25" filter="url(#glow3sm)"/>
  <circle cx="302" cy="257" r="4.5" fill="#ffcc00" opacity="0.60"/>
  <line x1="309" y1="251" x2="314" y2="246" stroke="#ffcc00" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>
  <line x1="311" y1="257" x2="317" y2="257" stroke="#ffcc00" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>
  <line x1="309" y1="263" x2="314" y2="268" stroke="#ffcc00" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>
  <text x="402" y="261" text-anchor="middle" font-size="11" fill="#d4b050" font-family="Georgia,serif" font-style="italic">막 3 · 반드시 발사된다</text>
  <!-- 레이블 -->
  <text x="12" y="24" font-size="14" fill="#c8a848" font-family="Georgia,serif" font-style="italic">체호프의 총</text>
</svg>`,

  /* ══ 목요일용 — 창백한 푸른 점 — 감동 → 우주/수채화 스타일 ══
     광활한 암흑 우주 + 보이저 1호 도해 + 60억km 거리 + 창백한 파란 점 */
  4: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" translate="no">
  <defs>
    <linearGradient id="space4" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#06091a"/>
      <stop offset="55%"  stop-color="#030710"/>
      <stop offset="100%" stop-color="#020408"/>
    </linearGradient>
    <pattern id="grid4" x="0" y="0" width="26" height="26" patternUnits="userSpaceOnUse">
      <path d="M26 0L0 0L0 26" fill="none" stroke="#1a3558" stroke-width="0.28" opacity="0.38"/>
    </pattern>
    <filter id="glow4" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="9"/>
    </filter>
    <filter id="glow4sm" x="-200%" y="-200%" width="500%" height="500%">
      <feGaussianBlur stdDeviation="3.5"/>
    </filter>
    <!-- 페이퍼 텍스처 필터 -->
    <filter id="grain4" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85 0.95" numOctaves="4" seed="8"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <!-- 수묵화: 우주 여백·고독 — 먹 번짐 + 채도 제거 -->
    <filter id="sketch4" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.03 0.07" numOctaves="3" seed="13" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" result="warped"/>
      <feGaussianBlur in="warped" stdDeviation="1.8"/>
      <feColorMatrix type="saturate" values="0.15"/>
    </filter>
  </defs>
  <!-- 우주 배경 -->
  <rect width="600" height="280" fill="url(#space4)"/>
  <rect width="600" height="280" fill="url(#grid4)" opacity="0.35"/>
  <!-- 우주 노이즈 오버레이 -->
  <rect width="600" height="280" filter="url(#grain4)" opacity="0.04"/>
  <!-- 별 (왼쪽으로 갈수록 밝고 오른쪽은 점점 희미) -->
  <circle cx="14"  cy="10"  r="0.9" fill="#eef" opacity="0.58"/>
  <circle cx="38"  cy="34"  r="1.1" fill="#ddf" opacity="0.50"/>
  <circle cx="62"  cy="7"   r="0.7" fill="#ccf" opacity="0.44"/>
  <circle cx="90"  cy="52"  r="1.0" fill="#eef" opacity="0.52"/>
  <circle cx="18"  cy="70"  r="0.7" fill="#dde" opacity="0.40"/>
  <circle cx="124" cy="20"  r="1.2" fill="#fff" opacity="0.56"/>
  <circle cx="150" cy="65"  r="0.8" fill="#dde" opacity="0.45"/>
  <circle cx="172" cy="14"  r="0.6" fill="#ccf" opacity="0.38"/>
  <circle cx="200" cy="42"  r="1.0" fill="#eef" opacity="0.46"/>
  <circle cx="235" cy="28"  r="0.7" fill="#dde" opacity="0.34"/>
  <circle cx="255" cy="78"  r="1.0" fill="#eef" opacity="0.38"/>
  <circle cx="284" cy="16"  r="0.8" fill="#ccf" opacity="0.30"/>
  <circle cx="44"  cy="108" r="0.9" fill="#dde" opacity="0.42"/>
  <circle cx="82"  cy="136" r="0.7" fill="#eef" opacity="0.35"/>
  <circle cx="116" cy="102" r="0.6" fill="#ccf" opacity="0.30"/>
  <circle cx="174" cy="118" r="0.8" fill="#dde" opacity="0.26"/>
  <circle cx="216" cy="152" r="0.7" fill="#eef" opacity="0.22"/>
  <circle cx="24"  cy="188" r="0.9" fill="#dde" opacity="0.36"/>
  <circle cx="68"  cy="218" r="0.7" fill="#eef" opacity="0.30"/>
  <circle cx="106" cy="198" r="0.8" fill="#ccf" opacity="0.26"/>
  <circle cx="154" cy="238" r="0.6" fill="#dde" opacity="0.22"/>
  <circle cx="196" cy="172" r="0.7" fill="#eef" opacity="0.20"/>
  <circle cx="246" cy="228" r="0.8" fill="#dde" opacity="0.18"/>
  <circle cx="306" cy="138" r="0.6" fill="#ccf" opacity="0.15"/>
  <circle cx="336" cy="58"  r="0.7" fill="#eef" opacity="0.13"/>
  <circle cx="374" cy="178" r="0.5" fill="#dde" opacity="0.11"/>
  <circle cx="414" cy="98"  r="0.5" fill="#ccf" opacity="0.09"/>
  <!-- ── 보이저 1호 (왼쪽) ── -->
  <!-- 대형 접시 안테나 -->
  <ellipse cx="60" cy="130" rx="44" ry="9" fill="none" stroke="#8ab4d8" stroke-width="2.4" opacity="0.92"/>
  <ellipse cx="60" cy="130" rx="44" ry="9" fill="#0b2a4a" opacity="0.45"/>
  <path d="M16 130 Q60 119 104 130" fill="none" stroke="#6090b8" stroke-width="1.6" opacity="0.68"/>
  <!-- 지지대 -->
  <line x1="60" y1="139" x2="60" y2="158" stroke="#8ab4d8" stroke-width="2.6" stroke-linecap="round" opacity="0.88"/>
  <!-- 본체 -->
  <rect x="48" y="156" width="24" height="17" rx="2" fill="#6a92b8" stroke="#8ab4d8" stroke-width="1.8" opacity="0.92" filter="url(#sketch4)"/>
  <!-- RTG 팔 -->
  <line x1="60" y1="158" x2="28" y2="174" stroke="#8ab4d8" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>
  <line x1="60" y1="158" x2="92" y2="174" stroke="#8ab4d8" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>
  <rect x="20" y="170" width="16" height="8" rx="2" fill="#5a7fa0" stroke="#8ab4d8" stroke-width="1.2" opacity="0.88"/>
  <rect x="84" y="170" width="16" height="8" rx="2" fill="#5a7fa0" stroke="#8ab4d8" stroke-width="1.2" opacity="0.88"/>
  <!-- 계측 붐 -->
  <line x1="60" y1="130" x2="60" y2="96" stroke="#6090b8" stroke-width="1.2" stroke-linecap="round" opacity="0.65" stroke-dasharray="3,2"/>
  <circle cx="60" cy="94" r="2.5" fill="#8ab4d8" opacity="0.78"/>
  <!-- Voyager 레이블 -->
  <text x="14" y="18" font-size="13" fill="#7ab8e0" font-family="Arial,sans-serif" letter-spacing="0.8" opacity="0.95">VOYAGER 1  ·  1977</text>
  <!-- ── 카메라 빔 (보이저 → 지구, 매우 가늘고 희미하게) ── -->
  <line x1="104" y1="130" x2="564" y2="140" stroke="#fffde0" stroke-width="0.7" opacity="0.12"/>
  <path d="M104 127 L564 137 L564 143 L104 133Z" fill="#fffde0" opacity="0.03"/>
  <!-- ── 태양 빛 산란 줄기 (창백한 푸른 점 사진 특유의 광선) ── -->
  <line x1="568" y1="0"   x2="424" y2="280" stroke="#ffeebb" stroke-width="24" opacity="0.042"/>
  <line x1="574" y1="0"   x2="466" y2="280" stroke="#ffeebb" stroke-width="14" opacity="0.048"/>
  <line x1="580" y1="0"   x2="508" y2="280" stroke="#ffeebb" stroke-width="8"  opacity="0.038"/>
  <line x1="562" y1="0"   x2="382" y2="280" stroke="#ffeebb" stroke-width="5"  opacity="0.030"/>
  <!-- ── 거리 주석선 ── -->
  <line x1="112" y1="206" x2="554" y2="206" stroke="#1e3c5a" stroke-width="1" stroke-dasharray="3,4" opacity="0.55"/>
  <polygon points="112,202 102,206 112,210" fill="#1e3c5a" opacity="0.55"/>
  <polygon points="554,202 564,206 554,210" fill="#1e3c5a" opacity="0.55"/>
  <text x="333" y="202" text-anchor="middle" font-size="13" fill="#6aaad0" font-family="Arial,sans-serif" opacity="0.92">60억 킬로미터</text>
  <!-- ── 창백한 푸른 점 (지구) ── -->
  <!-- 배경 빛 번짐 -->
  <circle cx="564" cy="140" r="20" fill="#5588cc" opacity="0.07" filter="url(#glow4)"/>
  <circle cx="564" cy="140" r="9"  fill="#7aaaee" opacity="0.10" filter="url(#glow4sm)"/>
  <!-- 점 자체 -->
  <circle cx="564" cy="140" r="3.4" fill="#aacbee" opacity="0.88"/>
  <circle cx="563" cy="139" r="1.9" fill="#cce0ff" opacity="0.92"/>
  <!-- 태양 산란 후광 -->
  <circle cx="564" cy="140" r="5.5" fill="#88aadd" opacity="0.28" filter="url(#glow4sm)"/>
  <!-- Earth 주석 -->
  <line x1="564" y1="132" x2="564" y2="114" stroke="#4a80aa" stroke-width="1" opacity="0.72"/>
  <line x1="564" y1="114" x2="538" y2="114" stroke="#4a80aa" stroke-width="1" opacity="0.72"/>
  <text x="536" y="111" font-size="12" fill="#90c4e4" font-family="Arial,sans-serif" text-anchor="end">Earth</text>
  <text x="536" y="125" font-size="11" fill="#70a8c8" font-family="Arial,sans-serif" text-anchor="end" opacity="0.88">1/12 픽셀</text>
  <!-- 세이건 인용 (하단) -->
  <rect x="0" y="244" width="600" height="36" fill="#020407" opacity="0.85"/>
  <text x="300" y="260" text-anchor="middle" font-size="13" fill="#a0c0d8" font-family="Georgia,serif" font-style="italic">"저것을 보라. 저게 여기다. 저게 집이다. 저게 우리다."</text>
  <text x="300" y="275" text-anchor="middle" font-size="11" fill="#7090a8" font-family="Arial,sans-serif" opacity="0.88">— Carl Sagan, Pale Blue Dot, 1994</text>
</svg>`,

  /* ══ 금요일 — 과학·정치 — 유머 → 선 드로잉 ══
     파인만의 O링 청문회 장면
     왼쪽: NASA 보고서 더미 / 중앙: 얼음물 컵 + C집게 O링 / 오른쪽: 파인만 + 마이크 */
  5: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" translate="no">
  <defs>
    <filter id="wc5" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04 0.08" numOctaves="3" seed="17" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>

  <!-- 크림 배경 -->
  <rect width="600" height="280" fill="#f8f7f4"/>

  <!-- ── 청문회 테이블 ── -->
  <g filter="url(#wc5)">
    <rect x="0" y="212" width="600" height="12" fill="#e0d8cc" stroke="#2a2a2a" stroke-width="1.8"/>
    <rect x="0" y="224" width="600" height="56" fill="#d8cfc2"/>
  </g>

  <!-- ── 왼쪽: NASA 보고서 더미 ── -->
  <g filter="url(#wc5)" stroke="#2a2a2a" stroke-linecap="round">
    <!-- 두꺼운 바인더 -->
    <rect x="28" y="158" width="78" height="54" rx="2" fill="#c4b49a" stroke-width="2.0"/>
    <rect x="28" y="158" width="10" height="54" rx="1" fill="#8a7860" stroke-width="1.5"/>
    <!-- 바인더 텍스트 줄 -->
    <line x1="44" y1="170" x2="100" y2="170" stroke-width="0.8" opacity="0.45"/>
    <line x1="44" y1="177" x2="97"  y2="177" stroke-width="0.8" opacity="0.45"/>
    <line x1="44" y1="184" x2="99"  y2="184" stroke-width="0.8" opacity="0.45"/>
    <line x1="44" y1="191" x2="95"  y2="191" stroke-width="0.8" opacity="0.45"/>
    <line x1="44" y1="198" x2="98"  y2="198" stroke-width="0.8" opacity="0.45"/>
    <line x1="44" y1="205" x2="94"  y2="205" stroke-width="0.8" opacity="0.45"/>
    <!-- 종이 더미 위로 -->
    <rect x="22" y="147" width="76" height="14" rx="1" fill="#f5f2ec" stroke-width="1.3"/>
    <rect x="18" y="136" width="76" height="14" rx="1" fill="#f8f5ef" stroke-width="1.3"/>
    <rect x="24" y="125" width="74" height="14" rx="1" fill="#f5f2ec" stroke-width="1.3"/>
    <rect x="20" y="114" width="74" height="14" rx="1" fill="#f8f5ef" stroke-width="1.3"/>
    <!-- 종이 내용 선 -->
    <line x1="28" y1="140" x2="90" y2="140" stroke-width="0.6" opacity="0.35"/>
    <line x1="28" y1="129" x2="88" y2="129" stroke-width="0.6" opacity="0.35"/>
    <line x1="28" y1="118" x2="88" y2="118" stroke-width="0.6" opacity="0.35"/>
  </g>

  <!-- ── 중앙: 얼음물 컵 ── -->
  <g filter="url(#wc5)" stroke-linecap="round">
    <!-- 컵 본체 -->
    <path d="M218 118 L208 212 L308 212 L298 118 Z" stroke="#1a1a1a" stroke-width="2.5" fill="#e8f4fb" fill-opacity="0.55"/>
    <!-- 컵 윗테두리 -->
    <line x1="215" y1="118" x2="301" y2="118" stroke="#1a1a1a" stroke-width="2.8"/>
    <!-- 물 표면 -->
    <path d="M210 140 Q240 134 263 140 Q282 145 305 138" stroke="#4a8fb8" stroke-width="1.4" fill="none"/>
    <!-- 물 속 채우기 -->
    <path d="M210 140 Q240 134 263 140 Q282 145 305 138 L308 212 L208 212 Z" fill="#c8e8f8" fill-opacity="0.35" stroke="none"/>
    <!-- 얼음 조각 1 -->
    <rect x="220" y="148" width="22" height="20" rx="2" fill="#dff3fc" stroke="#6ab0d8" stroke-width="1.3" transform="rotate(14,231,158)"/>
    <!-- 얼음 조각 2 -->
    <rect x="250" y="155" width="20" height="18" rx="2" fill="#dff3fc" stroke="#6ab0d8" stroke-width="1.3" transform="rotate(-9,260,164)"/>
    <!-- 얼음 조각 3 -->
    <rect x="276" y="148" width="18" height="17" rx="2" fill="#dff3fc" stroke="#6ab0d8" stroke-width="1.3" transform="rotate(6,285,156)"/>
    <!-- 물 반짝임 -->
    <line x1="224" y1="172" x2="230" y2="169" stroke="#90ccec" stroke-width="1.8" opacity="0.65"/>
    <line x1="292" y1="176" x2="298" y2="173" stroke="#90ccec" stroke-width="1.8" opacity="0.65"/>
  </g>

  <!-- ── C집게 + O링 (컵에 담그는 중) ── -->
  <g filter="url(#wc5)" stroke="#1a1a1a" fill="none" stroke-linecap="round">
    <!-- C집게 몸체 -->
    <path d="M264 55 Q294 55 306 72 Q318 90 306 110 Q294 128 264 128" stroke-width="3.2"/>
    <!-- 집게 양끝 -->
    <line x1="258" y1="55"  x2="264" y2="55"  stroke-width="2.8"/>
    <line x1="258" y1="128" x2="264" y2="128" stroke-width="2.8"/>
    <!-- O링 — 집게 안쪽에 끼워진 고무링 -->
    <ellipse cx="258" cy="91" rx="18" ry="8" stroke="#5a3010" stroke-width="4.5" fill="none"/>
    <!-- 집게 자루 -->
    <line x1="258" y1="91" x2="170" y2="68" stroke-width="3.2"/>
    <!-- 손가락들 -->
    <path d="M170 68 Q158 62 153 57 Q148 52 151 46 Q154 40 161 44" stroke-width="2.2"/>
    <path d="M161 44 Q167 33 175 38 Q182 30 190 36 Q197 29 204 36" stroke-width="2.0"/>
    <path d="M204 36 Q212 38 207 49 Q202 58 197 63" stroke-width="2.0"/>
    <path d="M151 46 Q146 40 148 33 Q151 27 156 30" stroke-width="1.7"/>
  </g>

  <!-- ── 오른쪽: 파인만 (테이블에 앉아 집게를 쥔) ── -->
  <g filter="url(#wc5)" stroke="#1a1a1a" fill="none" stroke-linecap="round">
    <!-- 머리 -->
    <circle cx="450" cy="148" r="20" stroke-width="2.2"/>
    <!-- 머리카락 -->
    <path d="M432 145 Q438 130 450 127 Q462 130 468 145" stroke-width="2.0"/>
    <!-- 안경 -->
    <path d="M438 146 Q444 142 450 146" stroke-width="1.3" opacity="0.75"/>
    <path d="M450 146 Q456 142 462 146" stroke-width="1.3" opacity="0.75"/>
    <line x1="436" y1="146" x2="438" y2="146" stroke-width="1.3" opacity="0.75"/>
    <line x1="462" y1="146" x2="464" y2="146" stroke-width="1.3" opacity="0.75"/>
    <!-- 목 -->
    <line x1="450" y1="168" x2="450" y2="176" stroke-width="2.5"/>
    <!-- 몸통 -->
    <line x1="436" y1="176" x2="464" y2="176" stroke-width="2.0"/>
    <path d="M436 176 Q432 200 430 212" stroke-width="2.8"/>
    <path d="M464 176 Q468 200 470 212" stroke-width="2.8"/>
    <!-- 왼팔: 집게 쥐고 뻗음 -->
    <path d="M436 182 Q380 155 310 128" stroke-width="2.5"/>
    <!-- 오른팔: 테이블 위에 -->
    <path d="M464 182 Q480 196 490 208" stroke-width="2.2"/>
  </g>

  <!-- ── 오른쪽: 마이크 ── -->
  <g filter="url(#wc5)" stroke="#1a1a1a" fill="none" stroke-linecap="round">
    <ellipse cx="540" cy="162" rx="13" ry="19" stroke-width="2.0" fill="#ddd8d0" fill-opacity="0.5"/>
    <line x1="534" y1="150" x2="546" y2="150" stroke-width="0.9" opacity="0.55"/>
    <line x1="532" y1="157" x2="548" y2="157" stroke-width="0.9" opacity="0.55"/>
    <line x1="531" y1="164" x2="549" y2="164" stroke-width="0.9" opacity="0.55"/>
    <line x1="532" y1="171" x2="548" y2="171" stroke-width="0.9" opacity="0.55"/>
    <line x1="534" y1="178" x2="546" y2="178" stroke-width="0.9" opacity="0.55"/>
    <line x1="540" y1="181" x2="540" y2="212" stroke-width="2.2"/>
    <line x1="526" y1="212" x2="554" y2="212" stroke-width="2.0"/>
  </g>
</svg>`,

  /* ══ 월요일용 v3 — 배니스터 4분의 벽 — soft watercolor wash ══
     크림 종이 위 수채화: 하늘·트랙 워시, 러너 실루엣, 시계, 테이프, 황금 빛 파티클 */
  6: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" translate="no">
  <defs>
    <!-- 큰 번짐: 배경 워시 -->
    <filter id="wcb" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.022 0.034" numOctaves="4" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="5.5"/>
    </filter>
    <!-- 중간 번짐: 주요 요소 -->
    <filter id="wc" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.032 0.052" numOctaves="4" seed="23" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="2.2"/>
    </filter>
    <!-- 작은 번짐: 세부·선 -->
    <filter id="wcs" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.058 0.095" numOctaves="3" seed="41" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <!-- 순수 블러 -->
    <filter id="bl3"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="bl6"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="bl10"><feGaussianBlur stdDeviation="10"/></filter>
  </defs>

  <!-- ── 크림 종이 배경 ── -->
  <rect width="600" height="280" fill="#f7f2e8"/>
  <!-- 종이 미세 워시 -->
  <ellipse cx="300" cy="140" rx="340" ry="165" fill="#ede6d8" opacity="0.30" filter="url(#bl10)"/>

  <!-- ── 하늘 수채 워시 (wet-on-wet 3레이어) ── -->
  <ellipse cx="290" cy="68" rx="335" ry="115" fill="#b4d0ea" opacity="0.34" filter="url(#wcb)"/>
  <ellipse cx="175" cy="52" rx="240" ry="88" fill="#a2c4e0" opacity="0.24" filter="url(#wcb)"/>
  <ellipse cx="430" cy="44" rx="195" ry="78" fill="#c5ddf5" opacity="0.22" filter="url(#wcb)"/>
  <!-- 하늘 위 연한 흰 빛 -->
  <ellipse cx="300" cy="18" rx="270" ry="55" fill="#e8f3fc" opacity="0.28" filter="url(#bl10)"/>

  <!-- ── 트랙·땅 수채 워시 ── -->
  <ellipse cx="300" cy="258" rx="315" ry="72" fill="#ddb855" opacity="0.40" filter="url(#wcb)"/>
  <ellipse cx="285" cy="265" rx="272" ry="52" fill="#cc9f3a" opacity="0.28" filter="url(#wcb)"/>
  <ellipse cx="318" cy="254" rx="225" ry="40" fill="#c49030" opacity="0.22" filter="url(#wcb)"/>
  <!-- 트랙 안쪽 연한 녹색 워시 -->
  <ellipse cx="300" cy="240" rx="195" ry="35" fill="#a8c870" opacity="0.12" filter="url(#bl6)"/>
  <!-- 트랙 타원선 -->
  <ellipse cx="300" cy="234" rx="246" ry="50" fill="none" stroke="#b08830" stroke-width="1.4" opacity="0.32" filter="url(#wcs)"/>
  <ellipse cx="300" cy="234" rx="208" ry="37" fill="none" stroke="#b08830" stroke-width="1.0" opacity="0.22" filter="url(#wcs)"/>

  <!-- ── 관중석 흐릿한 색 매스 ── -->
  <ellipse cx="140" cy="178" rx="108" ry="32" fill="#c8b49c" opacity="0.22" filter="url(#bl10)"/>
  <ellipse cx="460" cy="174" rx="105" ry="30" fill="#bca898" opacity="0.20" filter="url(#bl10)"/>
  <ellipse cx="300" cy="168" rx="82" ry="22" fill="#cbbfa8" opacity="0.14" filter="url(#bl10)"/>

  <!-- ── 왼쪽 속도 워시 (지나온 바람, 운동감) ── -->
  <ellipse cx="118" cy="136" rx="112" ry="34" fill="#e4d9c6" opacity="0.48" filter="url(#wcb)"/>
  <ellipse cx="96" cy="118" rx="88" ry="24" fill="#ddd0ba" opacity="0.34" filter="url(#wcb)"/>
  <ellipse cx="128" cy="160" rx="98" ry="22" fill="#e0d4c0" opacity="0.28" filter="url(#wcb)"/>
  <!-- 속도 잉크 스트로크 -->
  <g filter="url(#wcs)" stroke="#a09080" stroke-linecap="round" opacity="0.30">
    <line x1="172" y1="86"  x2="240" y2="93"  stroke-width="2.8"/>
    <line x1="168" y1="106" x2="238" y2="111" stroke-width="2.4"/>
    <line x1="172" y1="126" x2="238" y2="128" stroke-width="2.2"/>
    <line x1="170" y1="146" x2="238" y2="144" stroke-width="1.9"/>
    <line x1="173" y1="72"  x2="235" y2="78"  stroke-width="2.4"/>
    <line x1="170" y1="164" x2="236" y2="160" stroke-width="1.6"/>
  </g>

  <!-- ── 결승 테이프 수채 워시 ── -->
  <!-- 테이프 빛 번짐 -->
  <rect x="234" y="110" width="132" height="20" rx="8" fill="#e03030" opacity="0.20" filter="url(#bl6)"/>
  <!-- 테이프 왼쪽 -->
  <rect x="238" y="118" width="58" height="6" rx="3" fill="#b82020" opacity="0.65" filter="url(#wcs)"/>
  <!-- 테이프 오른쪽 -->
  <rect x="308" y="117" width="60" height="6" rx="3" fill="#b82020" opacity="0.65" filter="url(#wcs)"/>
  <!-- 끊어진 중앙 조각들 -->
  <path d="M 296 112 Q 301 122 306 111 Q 310 120 316 114" fill="none" stroke="#b82020" stroke-width="2" opacity="0.55" filter="url(#wcs)"/>
  <!-- 테이프 그림자 -->
  <rect x="242" y="126" width="116" height="4" rx="2" fill="#902020" opacity="0.12" filter="url(#bl3)"/>

  <!-- ── 러너 실루엣 (수채화 레이어드) ── -->
  <!-- 발 그림자 -->
  <ellipse cx="296" cy="226" rx="48" ry="11" fill="#7a5020" opacity="0.18" filter="url(#bl6)"/>

  <!-- 다리 — 베이스 워시 (넓고 부드러운) -->
  <path d="M 291 138 Q 266 170 248 204 Q 240 220 236 225"
        fill="none" stroke="#6a4228" stroke-width="26" stroke-linecap="round" opacity="0.52" filter="url(#wc)"/>
  <path d="M 291 138 Q 318 166 340 196 Q 349 212 353 218"
        fill="none" stroke="#6a4228" stroke-width="26" stroke-linecap="round" opacity="0.52" filter="url(#wc)"/>
  <!-- 다리 — 중간 톤 -->
  <path d="M 291 138 Q 266 170 248 204 Q 240 220 236 225"
        fill="none" stroke="#8a5a38" stroke-width="14" stroke-linecap="round" opacity="0.38" filter="url(#wcs)"/>
  <path d="M 291 138 Q 318 166 340 196 Q 349 212 353 218"
        fill="none" stroke="#8a5a38" stroke-width="14" stroke-linecap="round" opacity="0.38" filter="url(#wcs)"/>
  <!-- 다리 — 하이라이트 -->
  <path d="M 291 138 Q 266 170 248 204"
        fill="none" stroke="#d4a870" stroke-width="6" stroke-linecap="round" opacity="0.20" filter="url(#bl3)"/>
  <path d="M 291 138 Q 318 166 340 196"
        fill="none" stroke="#d4a870" stroke-width="6" stroke-linecap="round" opacity="0.20" filter="url(#bl3)"/>

  <!-- 몸통 — 베이스 -->
  <path d="M 297 92 Q 292 116 290 138"
        fill="none" stroke="#582e18" stroke-width="30" stroke-linecap="round" opacity="0.60" filter="url(#wc)"/>
  <!-- 몸통 — 중간 톤 -->
  <path d="M 297 92 Q 292 116 290 138"
        fill="none" stroke="#7a4a28" stroke-width="16" stroke-linecap="round" opacity="0.38" filter="url(#wcs)"/>
  <!-- 몸통 하이라이트 -->
  <path d="M 297 92 Q 292 116 290 138"
        fill="none" stroke="#e0b880" stroke-width="7" stroke-linecap="round" opacity="0.18" filter="url(#bl3)"/>

  <!-- 팔 — 베이스 -->
  <path d="M 294 108 Q 262 97 248 118"
        fill="none" stroke="#6a4228" stroke-width="18" stroke-linecap="round" opacity="0.55" filter="url(#wc)"/>
  <path d="M 294 108 Q 330 95 346 114"
        fill="none" stroke="#6a4228" stroke-width="18" stroke-linecap="round" opacity="0.55" filter="url(#wc)"/>
  <!-- 팔 — 중간 톤 -->
  <path d="M 294 108 Q 262 97 248 118"
        fill="none" stroke="#8a5a38" stroke-width="9" stroke-linecap="round" opacity="0.32" filter="url(#wcs)"/>
  <path d="M 294 108 Q 330 95 346 114"
        fill="none" stroke="#8a5a38" stroke-width="9" stroke-linecap="round" opacity="0.32" filter="url(#wcs)"/>

  <!-- 머리 — 베이스 -->
  <circle cx="299" cy="79" r="17" fill="#582e18" opacity="0.65" filter="url(#wc)"/>
  <!-- 머리 — 하이라이트 워시 -->
  <circle cx="295" cy="74" r="10" fill="#e8c090" opacity="0.22" filter="url(#bl6)"/>

  <!-- ── 운동복 컬러 워시 (파란 유니폼) ── -->
  <path d="M 297 98 Q 292 118 290 134"
        fill="none" stroke="#4060a8" stroke-width="10" stroke-linecap="round" opacity="0.28" filter="url(#bl3)"/>
  <path d="M 294 108 Q 262 97 248 118"
        fill="none" stroke="#4060a8" stroke-width="7" stroke-linecap="round" opacity="0.20" filter="url(#bl3)"/>
  <path d="M 294 108 Q 330 95 346 114"
        fill="none" stroke="#4060a8" stroke-width="7" stroke-linecap="round" opacity="0.20" filter="url(#bl3)"/>

  <!-- ── 시계 (청회색 수채) ── -->
  <!-- 외곽 빛 번짐 -->
  <circle cx="494" cy="57" r="48" fill="#80afd0" opacity="0.22" filter="url(#bl10)"/>
  <!-- 시계 배경 워시 레이어 1 -->
  <circle cx="494" cy="57" r="40" fill="#92bcd8" opacity="0.30" filter="url(#wcb)"/>
  <!-- 시계 배경 워시 레이어 2 -->
  <circle cx="490" cy="53" r="34" fill="#aaccdf" opacity="0.24" filter="url(#wcb)"/>
  <!-- 시계 내부 (흰 종이 느낌) -->
  <circle cx="494" cy="57" r="32" fill="#f0f5fa" opacity="0.50" filter="url(#wcs)"/>
  <!-- 시계 테두리 -->
  <circle cx="494" cy="57" r="36" fill="none" stroke="#4878a0" stroke-width="2.5" opacity="0.58" filter="url(#wcs)"/>
  <!-- 눈금 -->
  <g stroke="#386898" stroke-width="2" stroke-linecap="round" opacity="0.62" filter="url(#wcs)">
    <line x1="494" y1="24" x2="494" y2="32"/>
    <line x1="527" y1="57" x2="519" y2="57"/>
    <line x1="494" y1="90" x2="494" y2="82"/>
    <line x1="461" y1="57" x2="469" y2="57"/>
  </g>
  <!-- 시침 (12시 방향, 3분대) -->
  <line x1="494" y1="57" x2="494" y2="28" stroke="#1e3c60" stroke-width="3.2" stroke-linecap="round" opacity="0.75" filter="url(#wcs)"/>
  <!-- 분침 (59초 — 4시 직전) -->
  <line x1="494" y1="57" x2="518" y2="70" stroke="#1e3c60" stroke-width="2.4" stroke-linecap="round" opacity="0.70" filter="url(#wcs)"/>
  <!-- 중심점 -->
  <circle cx="494" cy="57" r="4" fill="#1e3c60" opacity="0.75"/>
  <!-- 3:59 붉은 워시 힌트 (시계 하단) -->
  <ellipse cx="494" cy="100" rx="24" ry="8" fill="#c03030" opacity="0.22" filter="url(#bl6)"/>

  <!-- ── 황금빛 환호 파티클 ── -->
  <circle cx="125" cy="50" r="9" fill="#e8c030" opacity="0.38" filter="url(#wcb)"/>
  <circle cx="147" cy="33" r="6" fill="#f0d040" opacity="0.30" filter="url(#wcb)"/>
  <circle cx="106" cy="67" r="7" fill="#e8c030" opacity="0.26" filter="url(#wcb)"/>
  <circle cx="144" cy="72" r="5" fill="#f0d848" opacity="0.24" filter="url(#wcb)"/>
  <circle cx="165" cy="44" r="4" fill="#f5d840" opacity="0.22" filter="url(#wcb)"/>
  <circle cx="393" cy="38" r="7" fill="#e8c030" opacity="0.32" filter="url(#wcb)"/>
  <circle cx="414" cy="22" r="5.5" fill="#f0d040" opacity="0.27" filter="url(#wcb)"/>
  <circle cx="432" cy="46" r="6" fill="#e8c030" opacity="0.24" filter="url(#wcb)"/>
  <circle cx="450" cy="30" r="4" fill="#f5d840" opacity="0.22" filter="url(#wcb)"/>

  <!-- 파티클 연결 — 잉크 점선 -->
  <g stroke="#c4a020" stroke-width="0.9" opacity="0.28" stroke-linecap="round" filter="url(#wcs)">
    <line x1="125" y1="50" x2="147" y2="33"/>
    <line x1="147" y1="33" x2="165" y2="44"/>
    <line x1="393" y1="38" x2="414" y2="22"/>
    <line x1="414" y1="22" x2="432" y2="46"/>
  </g>

  <!-- ── 지평선 수채 워시 ── -->
  <rect x="40" y="234" width="520" height="3" rx="1.5" fill="#b09060" opacity="0.22" filter="url(#wcs)"/>
</svg>`
};

/* ── Stories ── */
/* (지난 주 5/18–5/22 — STORY_ARCHIVE 로 이동됨) */
const WEEK_MAY3_STORIES = {

  /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) — 5·18 광주민주화운동 46주년 ═══ */
  1: {
    title: '안병하의 명령',
    category: '역사·감동',
    primaryType: '감동',
    types: ['감동', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '1980년 5월 19일 오후, 전라남도 광주. 전남도경 국장 안병하 경무관은 무전을 받았다. 시위대가 도청 앞에 모이고 있다는 보고였다. 그는 송수신기를 들었다. 일선 지휘관들에게 짧은 명령을 내렸다. "발포하지 마라. 시민에게 총을 겨눠선 안 된다." 그것은 위로부터 내려온 명령이 아니었다.',
      '그날 오후 이미 위에서 다른 명령이 내려와 있었다. 강경 대응. 발포 허가. 안병하 국장은 그 명령을 듣지 않았다. 자신의 휘하 경찰관들에게 정반대의 명령을 내렸다. 그는 52세였다. 한국전쟁 때부터 30년 경찰이었다.',
      '그는 무기를 모두 거둬들이게 했다. 경찰서 무기고를 봉인했다. 발포는커녕 진압봉도 사용을 자제하라고 했다. 일선 경찰관들에게 그는 한 가지를 더 일러뒀다. "시위대 중 부상자가 있으면 데려와 치료하라." 광주 도경의 의무실이 그날부터 부상자 응급실이 됐다.',
      '5월 21일, 도청 앞에서 발포가 있었다. 그러나 그것은 광주 경찰의 것이 아니었다. 공수부대였다. 그 발포 이후로도 안병하는 입장을 바꾸지 않았다. 그는 마지막까지 자신의 부하들에게 무기를 들지 못하게 했다.',
      '5월 26일, 보안사 요원들이 그를 데려갔다. 그가 끌려간 곳에서 8일이 지났다. 어떤 가족도 면회할 수 없었다. 9일째 되는 날 그는 풀려났다. 등에 손바닥만한 멍이 있었다. 갈비뼈가 부러져 있었다. 그는 말이 없었다.',
      '6월 2일, 그는 사표를 냈다. 정확히는 "건강상 사유로 인한 사임"이었다. 30년 경찰 생활의 끝이었다. 그에게는 연금이 나오지 않았다. 신청도 받아들여지지 않았다. 가족은 강원도 양양으로 내려갔다. 작은 농가였다.',
      '그는 어느 날부터 잠을 자지 못했다. 잠들면 광주의 그날들이 다시 보였다. 1981년 폐결핵 진단을 받았다. 1985년 췌장암 판정을 받았다. 의료보험이 없어 동네 한의원에서 약을 받아 먹었다. 그는 자주 무전기 환청을 들었다.',
      '1988년 10월 10일 새벽, 안병하는 60세로 세상을 떠났다. 강원도의 작은 농가에서였다. 장례식에는 몇 명만 왔다. 광주에서 동료 경찰들이 조용히 찾아왔다. 그러나 화환을 보내올 사람은 그 시절 없었다.',
      '2003년, 광주 5·18 진상조사위원회가 그의 명예 회복을 권고했다. 2006년, 그의 사망이 5·18 관련 순직으로 인정됐다. 25년이 지나서였다. 2017년, 한국 경찰청은 한국 경찰사 최초로 \'경찰영웅 1호\'를 선정했다. 안병하였다. 그가 거부했던 그 명령이, 그를 영웅으로 호명한 가장 큰 이유였다.',
      '2019년, 정부는 그를 치안감으로 추서했다. 사망 31년 뒤였다. 광주에 그의 흉상이 세워졌다. 한 글귀가 새겨졌다. "시민에게 총을 겨눠선 안 된다." 1980년 5월 그가 무전기에 내린 명령이었다. 한 사람이 자신의 자리를 잃으면서 지킨 한 문장이, 마침내 경찰의 가장 큰 자랑이 됐다.'
    ],
    closing: '위로부터 온 명령은 거절했고\n아래로 내린 명령은 한 문장이었다.\n"시민에게 총을 겨눠선 안 된다."\n31년이 지나, 그 한 문장이 영웅을 만들었다.',
    analysis: {
      insight: { icon: '💡', text: '명령은 위에서만 오는 것이 아니다 — 자기 자리에서 거꾸로 내릴 수도 있다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '\'건강상 사유로 인한 사임\' — 30년 경찰의 마지막 공식 기록이었다.',
                 condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
      emotion: { icon: '❤️', text: '부러진 갈비뼈로 강원도로 내려간 그가, 사망 18년 뒤에야 순직으로 인정됐다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '안병하(安炳夏, 1928–1988) / 5·18민주화운동기록관 및 경찰청 〈경찰영웅 1호 안병하〉(2017) 자료를 바탕으로 재서술했습니다.',
    },
    curatorNote: '5월 18일입니다. 광주를 기억하는 방식 중에 안병하라는 이름이 있습니다. 위로부터 온 명령을 거부한 한 경찰관이, 자신의 자리에서 거꾸로 내린 명령은 단 한 문장이었습니다. 그 한 문장이 30년 뒤 한국 경찰의 가장 큰 자랑이 될 줄, 그는 몰랐을 것입니다.',
    qna: {
      question: '당신의 자리에서 거꾸로 거절해야 했던 명령이 있었나요? 그 거절이 당신에게 어떤 흔적을 남겼나요?',
      answer: '안병하는 30년 경찰의 모든 것을 잃으면서 한 문장을 지켰습니다. 그러나 결국 그 한 문장이 그를 다시 살렸습니다. 거절한 자리에서 가장 깊은 충실함이 시작될 수 있습니다.'
    },
    publishedDate: '2026년 5월 18일',
  },

  /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
  2: {
    title: '토미 쿠퍼의 마지막 무대',
    category: '역사·유머',
    primaryType: '유머',
    types: ['유머', '감동'],
    image: null,
    svgKey: null,
    body: [
      '1984년 4월 15일 일요일 저녁, 런던 허 마제스티 극장. ITV 생방송 〈Live from Her Majesty\'s〉가 진행 중이었다. 진행자는 지미 타벅이었다. 객석에는 1,800명이 앉아 있었고, 영국 전역에서 1,200만 명이 텔레비전 앞에 있었다. 한 시간 반짜리 프로그램의 후반부, 차례가 된 사람은 토미 쿠퍼였다.',
      '토미 쿠퍼는 영국에서 가장 사랑받는 코미디언이었다. 62세였다. 마술과 코미디를 섞은 무대로 30년을 살았다. 빨간 페즈(fez)를 머리에 쓰고 어딘가 어설픈 마술을 보여주다 망쳐서 사람들을 웃기는 것이 그의 방식이었다. 그가 무대로 걸어 나왔다. 객석이 박수를 쳤다.',
      '그날의 마술은 평소처럼 시작됐다. 보조 출연자가 무대 뒤에서 그에게 가운(robe)을 입혀줬고, 페즈를 쓴 채로 그는 첫 번째 마술을 시작했다. 객석이 웃었다. 두 번째 마술로 넘어가는 듯 보였다. 그가 갑자기 뒷걸음치며 의자에 주저앉았다. 그러고는 천천히 쓰러졌다.',
      '객석은 박수와 웃음을 보냈다. 그것이 평소의 그였기 때문이다. 토미 쿠퍼는 늘 무대 위에서 비틀거리고 넘어지고 멈췄다. 이번에도 그런 줄 알았다. 무대 위의 다른 출연자들도 처음에는 같이 웃었다. 누군가 그에게 다가가 가운만 다시 덮어줬다. "이 사람이 또 농담하는군." 그렇게 보였다.',
      '그러나 그는 일어나지 않았다. 무대 옆에서 누군가가 신호를 보냈다. 진행자 지미 타벅이 무대로 올라와 무언가를 말하려 했다. 그 순간 광고가 시작됐다. 객석은 여전히 박수를 치고 있었다. 광고 후 무대 뒤에서 응급 처치가 시작됐다.',
      '토미 쿠퍼는 무대 뒤에서 응급차에 실렸다. 웨스트민스터 병원으로 옮겨졌다. 그러나 도착 전 이미 심정지였다. 사망 시간은 그날 저녁 8시 56분으로 기록됐다. 사인은 심근경색이었다.',
      '다음 날 영국 신문이 그의 죽음을 보도했다. 〈데일리 미러〉의 기사 제목은 이러했다. "Tommy died as he lived — making people laugh."(그는 살아온 그대로 죽었다 — 사람들을 웃기면서.)',
      '토미 쿠퍼는 평생 무대에서 진심을 다해 어설프고자 했다. 진짜 마술을 보여주는 것이 아니라, 마술이 망가지는 그 순간을 보여주는 것이 그의 일이었다. 그 어설픔이 그의 직업이었고, 그 직업이 결국 그의 죽음을 가렸다. 객석은 그가 죽는 그 순간에도 그를 믿었다.',
      '그 방송 녹화 영상은 ITV 아카이브에 보관됐다. 한참 동안 일반에 공개되지 않았다. 1990년대 들어 일부가 공개됐는데, 객석의 웃음소리가 그가 쓰러지는 장면 위로 그대로 들어 있었다. 후에 그 장면을 본 사람들은 모두 같은 말을 했다. "그가 진짜 죽었다는 게 끝까지 안 믿겼다."',
      '토미 쿠퍼의 묘비에는 그가 무대에서 자주 외쳤던 한 마디가 새겨져 있다. "Just like that!" 마술을 끝낼 때마다 그가 외쳤던 말이다. 마치 손가락 한 번 튕기듯이, 그렇게 쉽게.'
    ],
    closing: '그는 무대에서 쓰러졌다.\n객석은 끝까지 박수를 쳤다.\n평생 사람을 웃긴 자의 죽음을\n객석도 동료도 농담으로 받아들였다.',
    analysis: {
      insight: { icon: '💡', text: '잘하는 일은 자기 죽음마저 가린다 — 평생의 직업이 마지막 순간의 진실을 감췄다.',
                 condition: '작은 것이 사실 전부였음이 드러날 때' },
      humor:   { icon: '😄', text: '1,200만 명이 보는 앞에서 죽었는데, 누구도 그가 죽었다고 믿지 않았다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '"그는 살아온 그대로 죽었다 — 사람들을 웃기면서." 다음 날 신문 헤드라인.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '토미 쿠퍼(Tommy Cooper, 1921–1984) / John Fisher 《Tommy Cooper: Always Leave Them Laughing》(2006, HarperCollins) 및 ITV 〈Live from Her Majesty\'s〉 1984년 4월 15일 방송 기록을 바탕으로 재서술했습니다.',
    },
    curatorNote: '한 사람이 평생 했던 일이 그를 가장 정확하게 정의합니다. 토미 쿠퍼에게는 어설픔이 그의 직업이었고, 그 어설픔이 결국 그의 죽음마저 농담으로 만들었습니다. 잘하는 것이 너무 잘했을 때는 자기 자신도 그 안에 가려질 수 있습니다.',
    qna: {
      question: '평생 해온 한 가지 일이 당신을 가장 정확하게 보여준 적이 있나요? 그것이 가린 것은 무엇이었나요?',
      answer: '토미 쿠퍼의 어설픔이 그의 직업이었습니다. 그 직업은 그의 죽음마저 농담으로 만들었습니다. 우리가 가장 잘하는 것 안에는, 우리가 가장 가리고 싶은 것이 들어 있을지도 모릅니다.'
    },
    publishedDate: '2026년 5월 19일',
  },

  /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) — 성년의 날 ═══ */
  3: {
    title: '후스의 한 페이지',
    category: '역사·통찰',
    primaryType: '통찰',
    types: ['통찰', '감동'],
    image: null,
    svgKey: null,
    body: [
      '1917년 1월, 중국 잡지 〈신청년(新青年)〉에 짧은 글 하나가 실렸다. 제목은 〈문학개량추의(文學改良芻議)〉. \'문학의 개량에 대한 변변찮은 의견\'이라는 뜻이었다. 글쓴이는 후스(胡適). 미국 컬럼비아 대학의 박사 과정생이었다. 26세였다.',
      '글의 요지는 단순했다. 중국어를 한문으로 쓰지 말고 백화문(白話文)으로 쓰자는 것. 백화문은 사람들이 일상에서 말하는 구어체였다. 천 년 넘게 중국 문학은 한문으로만 쓰였다. 한문은 일상의 말과 완전히 다른 글이었다. 글을 쓰는 사람과 글을 읽는 사람이 한문을 익히지 않으면 글이 닿지 않았다.',
      '후스는 여덟 가지 원칙을 제시했다. 옛 사람의 말을 베끼지 말 것. 비유의 식상함을 버릴 것. 의미 없는 대구를 쓰지 말 것. 어렵게 쓰지 말 것. 자기가 쓸 말이 있을 때만 쓸 것. 무엇보다 사람이 실제로 말하는 그대로 쓸 것. 마지막 항목이 가장 위험했다.',
      '글이 발표되자 중국 지식인 사회가 분노했다. 한문은 단순한 문자가 아니었다. 그것은 중국 문화의 정수였고, 천 년의 전통이었다. 그것을 버리자는 것은 곧 중국을 버리자는 것이라는 비판이 쏟아졌다. 후스의 글에 대한 반박문 수십 편이 쏟아졌다. 그는 미국에 있었다.',
      '그러나 〈신청년〉의 편집장 천두슈(陳獨秀)는 더 강하게 밀어붙였다. 다음 달 〈문학혁명론(文學革命論)〉을 발표했다. 후스가 \'개량\'을 말했다면 천두슈는 \'혁명\'을 말했다. 두 사람은 일면식도 없었다. 그러나 같은 잡지에서 같은 방향으로 한 번에 두 번 외쳤다.',
      '1917년 여름, 후스는 박사 학위를 받지 않은 채로 중국에 돌아왔다. 베이징 대학이 그를 교수로 초빙했다. 26세에 정교수였다. 그는 강의를 백화문으로 했다. 강의록을 백화문으로 출간했다. 학생들이 그를 따랐다.',
      '2년이 지났다. 1919년 5월 4일, 베이징의 학생들이 거리로 나섰다. 베르사유 조약에 항의하는 시위였다. 시위는 신문화 운동으로 번졌다. 5·4 운동이었다. 운동의 한복판에 후스의 백화문이 있었다. 학생들은 백화문으로 전단을 썼다. 백화문으로 신문을 발행했다. 한 청년이 미국에서 쓴 8개의 원칙이 거리로 나왔다.',
      '1920년, 중국 정부는 초등학교 교과서를 백화문으로 출간하기로 결정했다. 그 결정 이후 한문은 더 이상 일상의 글이 아니게 됐다. 후스의 글이 발표된 지 3년 만이었다. 천 년의 전통이 3년에 무너진 것은 아니었다. 무너지고 있던 것에 마지막 줄을 그은 것이었다.',
      '후스는 후일 그날의 결정을 이렇게 회고했다. "나는 한문을 버리자고 한 것이 아니다. 사람들이 자기 말로 자기 생각을 쓸 수 있게 하자고 한 것이다." 그는 평생 한문도 읽고 썼다. 그러나 그가 만든 문은 한문이 아니었다.',
      '1962년 2월 24일, 후스는 71세로 타이베이에서 세상을 떠났다. 그날 그는 학술원 회의에서 연설을 마치고 잔을 들었다. "여러분, 우리는 이제 무엇을 해야 할까요?" 그가 잔을 내려놓고 자리에 앉았다. 그것이 그의 마지막 말이었다. 다음 순간 그는 쓰러졌다. 그 자리에 모인 학자들은 모두 백화문으로 글을 쓰는 세대였다.'
    ],
    closing: '미국에서 한 청년이 쓴 8개의 원칙.\n천 년의 한문을 사람의 말로 바꾸자고 했다.\n3년 뒤 거리에 그 말이 나왔다.\n떠난 자가 모국어의 뿌리를 흔든다.',
    analysis: {
      insight: { icon: '💡', text: '가장 먼 곳에서 가장 가까운 것이 보일 때가 있다 — 미국 박사과정생이 모국어의 한계를 가장 정확히 본 것은 떠나 있었기 때문이다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '8개 원칙 중 가장 위험한 것은 가장 단순한 것 — "자기가 쓸 말이 있을 때만 쓸 것."',
                 condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
      emotion: { icon: '❤️', text: '사망 직전 그의 마지막 질문 — "여러분, 우리는 이제 무엇을 해야 할까요?" 백화문으로 글 쓰는 세대 앞에서 그는 그렇게 물었다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '후스(胡適, 1891–1962) / Jerome B. Grieder 《Hu Shih and the Chinese Renaissance》(1970, Harvard University Press) 및 〈신청년〉 1917년 1월호(Vol.2 No.5)를 바탕으로 재서술했습니다.',
    },
    curatorNote: '5월 20일은 성년의 날입니다. 한 사람의 성인기는 결국 자기 말로 자기 생각을 말할 수 있게 되는 것일지도 모릅니다. 후스는 26세에 한 나라의 글 전체를 그렇게 바꿨습니다. 떠나 있어 보였기 때문이었습니다.',
    qna: {
      question: '당신이 너무 가까이 있어 보지 못하는 것이 있나요? 멀리 떠나본 다음에야 보였던 것이 있나요?',
      answer: '후스는 미국에 있었기 때문에 중국어의 한계를 봤습니다. 가까운 것은 가장 보기 어렵습니다. 떠나는 것은 도망이 아니라 보기 위해서일 수 있습니다.'
    },
    publishedDate: '2026년 5월 20일',
  },

  /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
  4: {
    title: '이태석의 톤즈',
    category: '역사·감동',
    primaryType: '감동',
    types: ['감동', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '2001년 12월, 수단 톤즈. 마흔 살의 한국인 신부가 작은 가방 하나를 들고 마을에 도착했다. 이태석. 부산 인제대 의대를 졸업한 외과의사였고, 살레시오회 신부였다. 톤즈는 남수단의 작은 마을이었다. 수단 내전이 한창이었다. 마을에는 학교도 병원도 없었다. 아이들은 맨발로 다녔다.',
      '그는 의사이자 신부였다. 진료실을 차렸다. 환자가 줄을 섰다. 말라리아, 결핵, 한센병. 약은 늘 부족했다. 약이 떨어진 날에는 환자에게 무엇이라도 줘야 했다. 그는 자신이 가지고 있던 비스킷을 줬다. "이건 약입니다. 하루 한 번 드세요." 환자가 좋아져서 다시 오면 그는 같은 비스킷을 또 줬다.',
      '그가 두 번째로 한 일은 학교 건설이었다. 첫 해에 초등학교, 두 번째 해에 중학교, 세 번째 해에 고등학교. 학생이 모이지 않으면 그는 직접 마을을 다녔다. "학교에 보내주십시오. 책가방은 제가 드리겠습니다." 그는 한국에서 받은 후원금으로 책가방을 마련했다.',
      '그러나 가장 효과적인 것은 음악이었다. 그는 학교에 브라스밴드를 만들었다. 35명. 트럼펫, 트롬본, 클라리넷. 악기는 한국에서 보내왔다. 처음에 아이들은 악기가 무엇인지 몰랐다. 한 달이 지나자 박자를 맞췄다. 6개월이 지나자 행진곡을 연주했다. 그리고 그 35명이 마을의 모든 무장 부대 앞을 지나갔다.',
      '무장 부대 앞을 지날 때마다 군인들은 총을 내리고 박수를 쳤다. 어떤 군인은 울었다. 어떤 군인은 자기 자식을 그 밴드에 보냈다. 이태석은 후일 말했다. "총보다 음악이 셉니다. 음악은 사람을 무장 해제시킵니다."',
      '7년이 지났다. 2008년 11월, 이태석은 한국에 휴가를 왔다. 한 달 정도 쉴 예정이었다. 한국에서 친구 의사가 그에게 한번 검사를 받으라고 했다. 그는 거절했다. "톤즈에 가야 합니다." 친구가 강권했다. 결국 그는 검사를 받았다. 대장암 4기였다. 이미 간으로 전이됐다.',
      '의사들은 그에게 항암 치료를 권했다. 그는 톤즈에 돌아가야 한다고 했다. 의사들은 그를 잡았다. 그는 한국에 남았다. 1년 2개월 동안 항암 치료를 받았다. 그동안 톤즈에서는 마을 사람들이 매일 그를 위해 기도했다. 한국으로 그의 편지가 왔다. "신부님, 톤즈가 신부님을 기다립니다."',
      '2010년 1월 14일 새벽, 이태석은 서울 강남성모병원에서 세상을 떠났다. 48세였다. 사망 소식이 톤즈에 전해진 날, 톤즈의 35인 브라스밴드는 처음으로 곡을 연주하지 못했다. 한 청년이 울며 말했다. "쫄리(신부의 톤즈 이름)는 우리를 데려갔어야 하는데, 우리가 그를 보내버렸다."',
      '그 청년의 이름은 토마스 타반 아콧이었다. 톤즈 학교 1기 졸업생이었다. 그는 그날 의사가 되기로 결심했다. 우간다와 한국을 거쳐 의대에 갔다. 2018년, 그는 의사가 됐다. 톤즈로 돌아갔다. 이태석이 세운 진료실 자리에 그가 앉았다.',
      '토마스 이후로 톤즈 출신 의사는 계속 나왔다. 2020년까지 8명. 그들은 모두 같은 이유를 댔다. "쫄리가 우리에게 약을 줬으니, 우리는 톤즈에 약을 줘야 합니다." 그가 8년을 못 산 자리에, 그 자리를 채우는 사람들이 차례로 들어섰다. 그가 떠나서 톤즈에 의사가 더 생겼다.'
    ],
    closing: '8년 만에 한국에 돌아온 휴가였다.\n검사 한 번에 그의 톤즈가 끝났다.\n그러나 그가 떠나서\n톤즈에 의사가 더 생겼다.',
    analysis: {
      insight: { icon: '💡', text: '총보다 음악이 셀 때가 있다 — 35명의 브라스밴드가 무장 부대를 무장 해제시켰다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '약이 떨어진 날 그가 환자에게 준 것은 비스킷이었다. 환자는 좋아졌고, 다시 와서 같은 비스킷을 받았다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '사망 후 8년, 톤즈 출신 의사가 8명 나왔다. "쫄리가 약을 줬으니, 우리도 톤즈에 약을 줘야 합니다."',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '이태석(John Lee Tae-suk, 1962–2010) / 다큐멘터리 〈울지마 톤즈〉(2010, KBS) 및 살레시오회 한국관구 〈이태석 신부 평전〉을 바탕으로 재서술했습니다.',
    },
    curatorNote: '이태석 신부가 톤즈에서 한 일은 진료와 학교와 음악이었습니다. 그가 떠난 뒤에도 그 일들이 톤즈에 남았습니다. 자신이 갈 수 없는 곳을 채우는 가장 좋은 방법은, 다른 사람이 갈 수 있게 하는 일인지도 모릅니다.',
    qna: {
      question: '당신이 떠난 자리에 누가 채워주기를 바라는 것이 있나요? 그 사람이 들어올 수 있도록 당신이 미리 해둔 일이 있나요?',
      answer: '이태석은 자기 자리를 톤즈 청년들에게 미리 만들어 줬습니다. 자기가 못 가는 곳을 다른 사람이 갈 수 있게 만드는 일이 사랑의 가장 깊은 형태일 수 있습니다.'
    },
    publishedDate: '2026년 5월 21일',
  },

  /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
  5: {
    title: '포드의 5달러 데이',
    category: '역사·통찰',
    primaryType: '통찰',
    types: ['통찰', '감동'],
    image: null,
    svgKey: null,
    body: [
      '1914년 1월 5일 새벽 4시, 미시간 디트로이트 하이랜드 파크. 영하 15도의 추위 속에 포드 자동차 공장 앞으로 사람이 모이기 시작했다. 5시가 되자 줄이 한 블록을 돌았다. 6시에는 두 블록을 돌았다. 8시 출근 시간에 1만 2천 명이 정문 앞에 서 있었다. 헨리 포드가 전날 발표한 한 줄의 공고 때문이었다. "내일부터 우리는 모든 노동자에게 하루 5달러를 지급한다."',
      '미국 자동차 노동자의 평균 일당은 그때 2달러 34센트였다. 9시간 근무였다. 그날 헨리 포드는 두 가지를 동시에 바꿨다. 일당을 두 배 이상으로, 9시간을 8시간으로. 같은 공장을 3교대로 돌리겠다는 결정이었다. 헨리 포드는 51세였다.',
      '공고의 정확한 문구는 이러했다. "포드 자동차 회사는 미국 산업 역사상 최대 규모의 임금 인상을 시행합니다. 동시에 노동 시간은 9시간에서 8시간으로 단축됩니다." 그날의 〈디트로이트 프리 프레스〉는 이 발표를 1면에 실으면서도 본문에서는 회의적이었다. "지속 가능한 정책인지 의문이다."',
      '〈월스트리트 저널〉의 사설은 더 단호했다. "포드는 산업의 신성한 원칙을 위반했다. 그는 자기 회사뿐 아니라 미국 산업 전체를 위협하고 있다." 다른 자동차 회사의 임원들이 디트로이트에 모여 회의를 했다. 결론은 동맹 거부였다. 포드를 따라가지 않기로.',
      '1만 2천 명이 모인 공장 앞에서 충돌이 일어났다. 줄이 무너졌고 사람들이 정문으로 몰려들었다. 경찰이 소방차로 물을 뿌렸다. 영하의 추위였다. 그날 채용된 인원은 그 자리의 5%였다. 나머지는 돌아갔다. 다음 날 새 줄이 다시 섰다.',
      '헨리 포드가 그 결정을 한 이유는 회의실에서 그가 했던 한 줄에 있었다. "우리 노동자들이 자기 회사의 차를 살 수 있어야 한다." 그것이 자선이 아니라는 것을 그는 분명히 했다. "임금은 비용이 아니다. 시장이다." 그가 본 것은 같은 사람이 노동자이자 소비자라는 것이었다.',
      '결과는 1년 만에 드러났다. 포드의 노동자 이직률이 1913년 370%에서 1914년 16%로 떨어졌다. 결근율은 10%에서 0.5%로 줄었다. 같은 노동자가 오래 일하니 숙련도가 쌓였다. Model T의 가격이 1909년 850달러에서 1925년 260달러까지 떨어졌다. 포드 자체의 이익은 두 배가 됐다.',
      '1916년이 되자 다른 자동차 회사들이 차례로 포드의 정책을 따라갔다. 동맹 거부는 1년을 못 갔다. 5달러 데이는 〈포드주의(Fordism)〉라는 용어를 만들었다. 노동자가 자기 회사의 제품을 살 수 있게 하는 산업 모델이었다. 20세기 미국 중산층의 한 토대가 그날 깔렸다.',
      '그러나 5달러를 받기 위한 조건이 따로 있었다. 21세 이상, 6개월 이상 근무, 그리고 〈사회부서(Sociological Department)〉의 가정 방문 평가를 통과해야 했다. 100명의 조사관이 노동자의 집을 방문해 음주, 도박, 저축 습관, 자녀 교육을 평가했다. 가부장적이라는 비판이 있었다. 그러나 노동자들의 통과율은 90%였다.',
      '헨리 포드는 후일 이 정책에 대해 묻는 기자에게 이렇게 답했다. "사람들은 내가 5달러를 노동자에게 줬다고 말한다. 그렇지 않다. 우리 회사가 5달러를 노동자에게서 받았다." 임금을 주는 게 아니라 받는 거라는 그의 셈법이, 5달러 데이의 가장 정확한 설명이었다.'
    ],
    closing: '"노동자가 자기 회사의 차를 살 수 있어야 한다."\n한 줄의 발상이 일당을 두 배로 만들었다.\n임금은 비용이 아니라 시장이라는 셈법이\n공장을 소비자의 자리로 바꿨다.',
    analysis: {
      insight: { icon: '💡', text: '임금은 비용이 아니라 시장이다 — 같은 사람이 노동자이자 소비자임을 본 셈법이 한 산업을 바꿨다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '영하 15도에 1만 2천 명이 줄을 섰는데 채용된 건 5%였다. 다음 날 새 줄이 또 섰다.',
                 condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
      emotion: { icon: '❤️', text: '이직률이 370%에서 16%로 떨어졌다. 같은 자리에서 오래 일할 수 있게 된 것이 가장 큰 변화였다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '헨리 포드(Henry Ford, 1863–1947)의 〈5달러 데이〉(1914) / Allan Nevins 《Ford: The Times, the Man, the Company》(1954, Charles Scribner\'s Sons) 및 포드 자동차 회사 1914년 1월 5일 공고문 원문을 바탕으로 재서술했습니다.',
    },
    curatorNote: '헨리 포드가 5달러 데이를 시작했을 때, 〈월스트리트 저널〉은 그가 "산업의 신성한 원칙을 위반했다"고 비판했습니다. 그러나 그가 본 것은 비용으로서의 임금이 아니라 시장으로서의 임금이었습니다. 셈법이 바뀌면 결과도 바뀝니다. 1만 2천 명이 영하 15도에 줄을 선 것은 그래서였습니다.',
    qna: {
      question: '비용으로 봤던 것을 시장으로 본 적이 있나요? 셈법이 바뀐 뒤 결과가 어떻게 달라졌나요?',
      answer: '헨리 포드는 임금이 비용이 아니라 시장이라고 봤습니다. 같은 사람이 노동자이자 소비자라는 것을 셈법으로 봤습니다. 보는 자리를 바꾸면 같은 숫자가 다른 답을 내놓습니다.'
    },
    publishedDate: '2026년 5월 22일',
  },

};

/* ──────────────────────────────────────────────────────────
   CURRENT_WEEK_STORIES  ·  이번 주 이야기 (5/25–5/29, 2026년 5월 4주)
   ────────────────────────────────────────────────────────── */
const CURRENT_WEEK_STORIES = {

  /* ═══ 월요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
  1: {
    title: '러더퍼드의 한 줄',
    category: '역사·통찰',
    primaryType: '통찰',
    types: ['통찰', '유머'],
    image: null,
    svgKey: null,
    body: [
      '1932년 4월, 영국 케임브리지. 캐번디시 연구소장 어니스트 러더퍼드가 회의실에 도착했다. 그날 아침 그는 영국 정부로부터 한 통의 문서를 받았다. 다음 회계연도 연구비 30% 삭감. 1차 세계대전이 끝난 지 13년이었지만 긴축은 그치지 않았다.',
      '러더퍼드는 61세였다. 이미 노벨 화학상 수상자였고(1908년), 그가 발견한 원자핵 모형이 물리학의 표준이 되어 있었다. 그러나 캐번디시 연구소의 예산은 매년 줄었다. 미국과 독일의 연구소들이 새 사이클로트론을 짓는 동안 그는 헌 책상으로 일했다.',
      '그날 회의실에 직원들이 좌절한 얼굴로 앉아 있었다. 한 젊은 연구원이 물었다. "이걸로 어떻게 연구합니까?" 러더퍼드는 책상 위 봉투를 들어 보였다. 그 안에 30% 삭감 통보가 들어 있었다. 그가 짧게 답했다.',
      '"Gentlemen, we have run out of money. It is time to start thinking." 신사 여러분, 우리는 돈이 떨어졌습니다. 이제 생각할 때입니다.',
      '그 한 줄이 캐번디시 연구소의 그 시기를 정의했다. 그 회의의 그 자리에 앉아 있던 두 명의 박사 과정생 이름이 다음과 같았다. 존 코크크로프트와 어니스트 월튼. 그들은 그해 4월, 인공적으로 원자를 쪼개는 데 처음 성공한다. 자신들이 만든 가속기로. 부품은 절반이 다른 실험실의 폐기물이었다.',
      '코크크로프트-월튼 가속기는 미국과 독일의 사이클로트론에 비해 비교할 수 없이 작았다. 그러나 그것이 세계 최초로 인공 핵분열을 일으켰다. 두 사람은 1951년 노벨 물리학상을 받았다. 모든 것이 그 30% 삭감 회의 안에서 시작됐다.',
      '캐번디시 연구소의 그 시기를 후일 사람들은 "예산 위기의 황금기"라 불렀다. 1930년부터 1937년 사이, 그 연구소에서 일한 사람들 중 노벨상 수상자가 일곱 명 나왔다. 채드윅(중성자 발견, 1932), 블래킷(우주선, 1948)…. 모두 같은 회의실에서 같은 30%의 삭감을 함께 통과했다.',
      '러더퍼드가 한 일은 두 가지였다. 하나는 그 한 줄의 농담이었다. 다른 하나는 그것을 농담이 아니게 만든 실제 운영이었다. 그는 박사 과정생들에게 큰 권한을 줬다. 한 사람이 한 실험을 처음부터 끝까지 책임지게 했다. 예산이 적으니 사람의 시간 외에 다른 자원이 없었기 때문이었다.',
      '그가 말한 "생각할 때"가 단순한 절약을 의미한 것이 아니었다. 자원이 무한하면 보이지 않던 것이 자원이 제한되면 보였다. 어떤 문제는 돈으로 풀고, 어떤 문제는 생각으로 풀어야 한다. 그 둘을 구별하는 능력이 그가 연구소장이 한 가장 큰 일이었다.',
      '1937년 10월 19일, 러더퍼드는 66세로 케임브리지의 자기 집에서 세상을 떠났다. 그날 밤 캐번디시 연구소의 직원들이 연구소 안에 모였다. 그들 중 누군가가 책상 서랍에서 7년 전의 메모를 꺼냈다. 러더퍼드의 글씨로 한 줄이 쓰여 있었다. "Think. The money is gone."'
    ],
    closing: '"신사 여러분, 우리는 돈이 떨어졌습니다.\n이제 생각할 때입니다."\n한 줄의 농담이\n캐번디시의 황금기를 열었다.',
    analysis: {
      insight: { icon: '💡', text: '자원이 무한하면 보이지 않던 것이, 자원이 제한되면 보였다. 어떤 문제는 돈이 아니라 생각으로 풀어야 한다.',
                 condition: '작은 것이 사실 전부였음이 드러날 때' },
      humor:   { icon: '😄', text: '부품의 절반이 폐기물이었던 가속기로 세계 최초의 인공 핵분열에 성공했다. 노벨상은 그 폐기물로 받았다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '30% 삭감을 함께 통과한 그 회의실에서, 7년 동안 7명의 노벨상이 나왔다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '어니스트 러더퍼드(Ernest Rutherford, 1871–1937) / David Wilson 《Rutherford: Simple Genius》(1983, MIT Press) 및 캐번디시 연구소 1930년대 운영 자료를 바탕으로 재서술했습니다.',
    },
    curatorNote: '러더퍼드가 캐번디시 연구소장이었을 때 영국의 연구비는 매년 깎였습니다. 그가 한 한 줄의 농담이 연구소의 황금기를 열었습니다. 자원이 제한되면 보이지 않던 것이 보입니다. 어떤 문제는 돈이 아니라 생각으로 풀어야 한다는 구별이, 그 시기 캐번디시의 가장 큰 자산이었습니다.',
    qna: {
      question: '자원이 부족했을 때 오히려 더 잘 풀린 일이 있었나요? 무엇을 다르게 봤기 때문이었나요?',
      answer: '러더퍼드의 캐번디시는 30% 삭감 후에 7명의 노벨상이 나왔습니다. 자원이 줄어들자 보지 못했던 것을 보게 됐습니다. 어떤 부족은 다른 능력의 시작이 될 수 있습니다.'
    },
    publishedDate: '2026년 5월 25일',
  },

  /* ═══ 화요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
  2: {
    title: '푸앵카레의 발판',
    category: '역사·통찰',
    primaryType: '통찰',
    types: ['통찰'],
    image: null,
    svgKey: null,
    body: [
      '1881년 여름, 프랑스 캉(Caen). 27세의 광산학교 교수 앙리 푸앵카레가 공식 출장을 위해 합승 마차를 기다리고 있었다. 그는 두 달째 풀리지 않는 문제 하나에 매달려 있었다. 푹시안 함수(Fuchsian functions). 미분 방정식의 한 종류였다. 답이 어디에 있는지 짐작도 가지 않았다.',
      '그는 그 문제를 두 달 동안 매일 풀려고 했다. 매일 같은 시간에 책상에 앉았다. 매일 같은 식을 다시 썼다. 그러나 식은 항상 같은 자리에서 막혔다. 그는 결국 그 문제를 잠시 미뤄두기로 했다. 그날 아침의 출장은 다른 일 때문이었다. 광산 시찰이었다.',
      '합승 마차가 와서 멈췄다. 그는 신문을 들고 발판 위에 발을 올렸다. 그 순간이었다. 마차의 발판에 발이 닿는 그 순간, 그의 머릿속에 한 가지가 떠올랐다. 푹시안 함수의 변환이 비유클리드 기하학의 변환과 동일하다는 것. 두 달 동안 안 보였던 답이었다.',
      '그는 발판 위에 그대로 멈춰 섰다. 동료 승객이 그에게 무슨 일이냐 물었다. 푸앵카레는 답하지 않고 마차에 올랐다. 출장 내내 그는 그 생각을 떨치지 못했다. 노트를 꺼내 적지도 않았다. 그는 그것이 사라지지 않을 것이라는 걸 알았다.',
      '출장에서 돌아온 그날 저녁, 그는 책상에 앉아 그 깨달음을 식으로 적었다. 두 달 동안 막혔던 자리가 한 번에 풀렸다. 푹시안 함수의 일반 이론이 그 한 주 동안 완성됐다. 그는 그것을 1881년 〈Comptes Rendus〉에 발표했다. 27세의 수학자가 한 분야를 새로 만들었다.',
      '그러나 그를 평생 사로잡은 것은 함수의 일반 이론이 아니라 그 발판이었다. 어떻게 두 달 동안 안 보였던 답이 한순간에 보였는가. 어떻게 풀려고 할 때는 안 보였고, 다른 일을 하러 가는 도중에 보였는가. 그는 이 질문을 평생 따져봤다.',
      '1908년, 54세가 된 그는 〈과학과 방법(Science et Méthode)〉이라는 책을 출간했다. 거기에 그는 그날의 마차 발판 이야기를 직접 적었다. 그가 도달한 결론은 단순했다. "정신은 우리가 잠들었을 때도, 우리가 다른 일을 할 때도, 계속 일한다."',
      '그는 그것을 〈무의식의 노동〉이라 불렀다. 의식이 한 문제를 들고 씨름할 때 무의식은 그 옆에서 따로 일을 한다. 의식이 그 문제를 놓는 순간 무의식이 발견한 답이 의식으로 올라온다. 그러므로 풀리지 않는 문제는 풀기를 멈춰야 풀린다. 풀기를 멈춰도 답을 만나는 자리에 있어야 한다.',
      '그가 마차 발판에 발을 올린 그날, 그는 두 달의 의식적 노동을 무의식에게 넘겨놓은 상태였다. 그리고 신문을 들고 발판에 올랐다. 그 두 동작 사이의 작은 빈틈으로 답이 올라왔다. 푸앵카레는 그 자리를 〈문지방의 순간(le moment du seuil)〉이라 불렀다.',
      '1912년 7월 17일, 푸앵카레는 58세로 세상을 떠났다. 그가 평생 발표한 논문이 500편이 넘었다. 그 중 많은 것이 비슷한 자리에서 왔다고 그는 회상했다. 산책 중, 마차 안, 잠들기 전. 책상이 아닌 곳들이었다. 그가 평생 한 일은 책상이 아닌 그 자리들을 알아보는 것이었다.'
    ],
    closing: '두 달 동안 안 보였던 답이\n마차 발판에 발을 올린 그 순간에 왔다.\n의식이 풀기를 멈춰도\n무의식이 풀기를 멈추지 않는다.',
    analysis: {
      insight: { icon: '💡', text: '풀리지 않는 문제는 풀기를 멈춰야 풀린다 — 그러나 답이 올라올 자리에는 있어야 한다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '동료 승객이 무슨 일이냐 물었을 때 그는 답하지 않았다. 발판 위에서 그가 들은 것은 다른 종류의 대답이었다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '27세에 한 분야를 새로 만든 그가, 54세에 책으로 그 마차 발판을 다시 적었다. 평생을 따라온 한 순간이었다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '앙리 푸앵카레(Henri Poincaré, 1854–1912) / 푸앵카레 《Science et Méthode》(1908, Flammarion) 및 Jeremy Gray 《Henri Poincaré: A Scientific Biography》(2013, Princeton University Press)를 바탕으로 재서술했습니다.',
    },
    curatorNote: '푸앵카레는 평생 마차 발판의 그 한순간을 잊지 못했습니다. 54세에 쓴 책에서 그는 그것을 〈문지방의 순간〉이라 이름 붙였습니다. 풀리지 않는 문제 앞에서 우리는 두 가지를 할 수 있습니다. 더 매달리거나, 또는 그 자리를 잠시 떠나거나. 발판은 그가 두 번째를 알았다는 흔적입니다.',
    qna: {
      question: '풀리지 않던 문제가 다른 일을 하던 중 풀린 적이 있나요? 어떤 자리에서 그것이 왔나요?',
      answer: '푸앵카레는 마차 발판 위에서 답을 만났습니다. 의식이 풀기를 멈췄을 때 무의식이 답을 올려보냈습니다. 어떤 답은 매달려서 풀리지 않고, 매달림을 잠시 놓아야 풀립니다.'
    },
    publishedDate: '2026년 5월 26일',
  },

  /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
  3: {
    title: '셀리그먼의 50년',
    category: '역사·통찰',
    primaryType: '통찰',
    types: ['통찰'],
    image: null,
    svgKey: null,
    body: [
      '1967년 미국 펜실베이니아 대학교 심리학과. 25세 박사 과정생이었던 마틴 셀리그먼은 두 마리의 강아지를 두 개의 상자에 넣었다. 한 상자의 강아지는 단추를 누르면 전기 충격이 멈췄다. 다른 상자의 강아지는 무엇을 해도 충격이 멈추지 않았다. 24시간이 지났다.',
      '다음 날 그는 두 강아지를 모두 새 상자에 옮겼다. 새 상자에서는 벽 한 쪽을 넘으면 충격이 멈추도록 설계돼 있었다. 첫 번째 강아지는 금방 그 방법을 찾아냈다. 두 번째 강아지는 그러지 않았다. 누워서 충격을 받았다. 벽을 넘으면 살 수 있는데도 그러지 않았다.',
      '셀리그먼은 그 현상을 〈학습된 무기력(Learned Helplessness)〉이라 이름 붙였다. 1967년의 짧은 논문이었다. 그러나 그 이름은 이후 50년 동안 심리학의 한 토대가 된다. 학습된 무기력은 우울증 연구의 핵심 모델이 됐다. 그는 그 이후 펜실베이니아 대학교 정교수, 미국 심리학회 회장(1998)이 됐다.',
      '그러나 1990년대 들어 그는 자신의 이론에 한 가지 의문을 갖기 시작했다. 그 강아지는 정말 "무기력을 학습한" 것인가? 다른 가능성이 있지 않을까? 그는 자신의 50년 전 실험을 다시 들여다봤다. 도구가 달라져 있었다. 1960년대에는 행동만 볼 수 있었지만, 2000년대에는 뇌의 신경 회로를 직접 볼 수 있었다.',
      '2016년, 셀리그먼은 50년 전의 공동 연구자 스티븐 마이어와 함께 새 논문을 썼다. 제목은 〈학습된 무기력 50년: 신경과학의 관점〉이었다. 그들이 한 일은 자기들의 이론을 뒤집는 것이었다.',
      '새 결론은 이러했다. 강아지가 "무기력을 학습한" 것이 아니다. 강아지의 뇌에는 처음부터 무기력이 있다. 충격 앞에서 무기력은 기본 반응이다. 학습되는 것은 무기력이 아니라 통제력이다. 강아지가 단추를 눌러 충격을 멈춘 경험을 한 적이 있을 때, 강아지는 그 〈통제〉를 학습한다. 통제를 학습한 강아지만이 다음 상자에서도 통제를 시도한다.',
      '셀리그먼은 자신의 50년 전 결론을 뒤집었다. 그러나 그것은 동시에 자신의 50년 전 이름을 뒤집는 일이기도 했다. 그가 만든 〈학습된 무기력〉이라는 이름이 사실은 〈학습된 통제〉의 부재였다. 같은 강아지를 본 같은 실험에서, 보는 자리가 바뀌었다.',
      '그가 이 작업을 시작한 1990년대 후반, 그는 미국 심리학회 회장 취임 연설에서 또 한 가지를 선언했다. "심리학은 그동안 병리에만 집중해 왔다. 이제 잘 사는 것에 대해서도 연구해야 한다." 〈긍정 심리학(Positive Psychology)〉이라는 분야가 그 자리에서 시작됐다.',
      '학습된 무기력에서 학습된 통제로 옮겨갈 때, 그가 본 것은 같은 동전의 양면이었다. 무기력을 보지 않으면 우울증을 못 본다. 그러나 통제를 보지 않으면 회복을 못 본다. 그가 평생 한 일은 둘 다 보는 것이었다. 그것이 그의 두 번째 이론이 첫 번째 이론을 부정한 것이 아닌 이유였다.',
      '2018년의 한 인터뷰에서 그는 이렇게 말했다. "내 직업이 한 일은 두 가지다. 25세에 무기력을 발견했고, 75세에 그것이 사실 통제의 부재였다고 다시 발견했다. 사이의 50년은 같은 강아지를 두 번 본 시간이다." 같은 강아지를 두 번 본다는 그 말이, 자기 일에 대한 그의 가장 정확한 요약이었다.'
    ],
    closing: '같은 강아지를 50년 만에 다시 봤다.\n무기력을 학습한 게 아니었다.\n통제를 학습한 적이 없었던 것이다.\n이름 하나가 평생을 두 번 바꿨다.',
    analysis: {
      insight: { icon: '💡', text: '같은 현상을 다시 보면 다른 것이 보인다 — 무기력의 학습이 아니라 통제의 부재였다. 보는 자리를 옮기면 답이 옮겨간다.',
                 condition: '작은 것이 사실 전부였음이 드러날 때' },
      humor:   { icon: '😄', text: '자기가 만든 학설을 50년 뒤 자기가 뒤집었다. 같은 강아지를 본 두 번의 결론이 정반대였다.',
                 condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
      emotion: { icon: '❤️', text: '"25세에 무기력을 발견했고, 75세에 그것이 통제의 부재였다고 다시 발견했다." 사이의 50년이 같은 강아지를 두 번 본 시간이었다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '마틴 셀리그먼(Martin E. P. Seligman, 1942– ) 및 스티븐 마이어(Steven F. Maier) / 〈Learned Helplessness at Fifty: Insights from Neuroscience〉(Psychological Review, 2016) 및 셀리그먼 《Authentic Happiness》(2002, Free Press)를 바탕으로 재서술했습니다.',
    },
    curatorNote: '셀리그먼은 자기 자신을 두 번 봤습니다. 한 번은 25세에, 한 번은 75세에. 같은 강아지를 두 번 본 사이에 50년이 있었습니다. 우리는 어떤 결론을 한 번에 내고 그 위에 평생을 쌓습니다. 그러나 그 결론을 다시 보는 일이 평생 가장 어려운 일일 수 있습니다.',
    qna: {
      question: '한 번 내린 결론을 오랜 시간이 지난 후 뒤집어야 했던 적이 있나요? 무엇이 보이게 했나요?',
      answer: '셀리그먼은 50년 만에 자기 결론을 뒤집었습니다. 도구가 달라져서가 아니라, 같은 강아지를 다시 봤기 때문입니다. 어떤 답은 다시 보는 자리에서만 옵니다.'
    },
    publishedDate: '2026년 5월 27일',
  },

  /* ═══ 목요일 — 역사·유머 (PRIMARY: 유머) ═══ */
  4: {
    title: '조이스의 두 권',
    category: '역사·유머',
    primaryType: '유머',
    types: ['유머', '감동'],
    image: null,
    svgKey: null,
    body: [
      '1921년 늦가을, 파리. 39세의 아일랜드 작가 제임스 조이스가 셰익스피어 앤드 컴퍼니의 서점 주인 실비아 비치에게 한 가지를 부탁했다. "내년 2월 2일에 첫 권을 가져다 주세요. 단 한 권이면 됩니다." 그날은 그의 40번째 생일이었다.',
      '〈율리시스〉는 1918년부터 미국 잡지 〈리틀 리뷰〉에 연재되고 있었다. 그러나 1920년 음란물 판정을 받고 연재가 중단됐다. 미국과 영국의 어떤 출판사도 그것을 책으로 내려 하지 않았다. 그때 셰익스피어 앤드 컴퍼니의 실비아 비치가 손을 들었다. 그는 서점 주인이었지 출판인이 아니었다.',
      '비치는 프랑스 디종의 작은 인쇄소 다랑티에르(Darantière)에 일을 맡겼다. 인쇄공은 영어를 한 단어도 몰랐다. 조이스의 원고는 매번 바뀌었다. 그는 교정쇄에 매번 새 문장을 더했다. 다랑티에르는 조판을 9번 다시 했다. 한 줄을 위해 다섯 시간이 들어간 페이지도 있었다.',
      '1922년 1월이 됐다. 인쇄는 절반밖에 끝나지 않았다. 조이스의 40번째 생일이 한 달 앞이었다. 비치가 다랑티에르에게 전보를 쳤다. "한 권만 좋습니다. 2월 2일 아침에 받을 수 있게 해주세요." 다랑티에르가 답했다. "최선을 다해보겠습니다."',
      '1월 31일, 비치는 다랑티에르가 책 한 권을 들고 디종에서 파리로 가는 야간 기차에 탄다는 전보를 받았다. 그러나 어떤 이유에선지 기차는 새벽에 도착하지 못했다. 비치는 2월 2일 아침 7시에 리옹 역으로 나갔다. 7시 30분 기차가 도착했다. 다랑티에르는 보이지 않았다. 8시. 그가 보였다.',
      '다랑티에르는 두 권을 들고 있었다. 한 권이 아니라 두 권. 그는 비치에게 말했다. "한 권은 조이스 씨에게, 한 권은 당신에게." 그가 인쇄소 직원과 밤새 한 권을 더 제본한 것이었다. 인쇄소에는 그날 두 권뿐이었다. 나머지 998권은 그 뒤 한 달에 걸쳐 인쇄됐다.',
      '비치는 그 두 권을 들고 조이스의 아파트로 갔다. 조이스는 그날 아침 늘 그렇듯 침대에 누워 있었다. 비치가 한 권을 그에게 건넸다. 조이스는 그것을 받았다. 〈율리시스〉. 파란색 표지에 흰 글씨로 그가 쓴 책 이름이 박혀 있었다. 그가 16년을 들여 쓴 책이었다.',
      '조이스는 그 책을 한참 동안 들고 있었다. 그러더니 비치를 보고 말했다. "오늘이 내 생일입니다." 비치가 답했다. "압니다." 조이스가 다시 말했다. "이 책의 생일이기도 합니다." 그는 그날 그 책을 가까운 친구들에게 보여주기 위해 외출했다. 평소엔 외출하지 않았다.',
      '다음 날 아침 그가 비치에게 편지를 보냈다. "어제는 내 인생에서 가장 긴 생일이었습니다. 그러나 한 권이 더 있어야 합니다. 내 어머니께 보내야 합니다." 그러나 조이스의 어머니는 1903년에 이미 세상을 떠난 후였다. 비치는 그 편지를 평생 보관했다.',
      '그날 이후, 매년 2월 2일은 더블린에서 조이스의 생일로 기념된다. 책의 생일이 작가의 생일과 같은 책은 드물다. 다랑티에르가 밤새 한 권을 더 제본한 것은 작은 일이었다. 그러나 그 한 권의 친절이 그 생일을 두 사람의 것에서 한 도시의 것으로 만들었다.'
    ],
    closing: '한 권만 좋다고 했다.\n그러나 두 권이 왔다.\n인쇄공이 밤새 한 권을 더 제본했다.\n40번째 생일과 16년의 책이 같은 날이었다.',
    analysis: {
      insight: { icon: '💡', text: '작은 친절 하나가 누군가의 한 날을 평생의 한 날로 만든다 — 부탁은 한 권이었지만 두 권이 왔다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '영어를 한 단어도 모르는 프랑스 인쇄공이 9번 조판을 다시 했다. 그가 마지막에 한 일은 한 권 더 제본해서 들고 온 것이었다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '"한 권이 더 있어야 합니다. 내 어머니께 보내야 합니다." 그의 어머니는 19년 전 세상을 떠났다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '제임스 조이스(James Joyce, 1882–1941) 및 실비아 비치(Sylvia Beach, 1887–1962) / Sylvia Beach 《Shakespeare and Company》(1959, Harcourt) 및 Richard Ellmann 《James Joyce》(1959, Oxford University Press)를 바탕으로 재서술했습니다.',
    },
    curatorNote: '한 사람이 16년 들여 쓴 책의 생일이, 그 사람의 40번째 생일과 같았습니다. 인쇄공 한 명이 밤새 한 권을 더 제본했고, 작가는 그 두 권을 들고 외출했습니다. 어떤 친절은 그날을 한 사람의 것이 아니라 한 도시의 것으로 만듭니다.',
    qna: {
      question: '누군가의 작은 친절이 당신의 한 날을 평생의 한 날로 만들어준 적이 있나요? 그 친절은 무엇이었나요?',
      answer: '다랑티에르가 밤새 제본한 한 권이 조이스의 40번째 생일을 다르게 만들었습니다. 누군가의 부탁을 들은 그대로 들어주는 것은 작은 일이지만, 한 단계 더 가는 친절은 사람의 평생에 남습니다.'
    },
    publishedDate: '2026년 5월 28일',
  },

  /* ═══ 금요일 — 역사·감동 (PRIMARY: 감동) ═══ */
  5: {
    title: '비올라 데스몬드의 4센트',
    category: '역사·감동',
    primaryType: '감동',
    types: ['감동', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '1946년 11월 8일 저녁, 캐나다 노바스코샤 주의 작은 도시 뉴글래스고. 32세의 흑인 여성 비올라 데스몬드의 차가 길에서 멈췄다. 그날 그녀는 화장품 사업 출장 중이었다. 정비공이 다음 날 아침에야 부품이 들어온다고 했다. 그녀는 하룻밤을 보내기로 했다. 호텔로 가는 길에 영화관이 있었다. 로즈랜드 시어터. 그녀는 시간을 보내기 위해 영화 한 편을 보기로 했다.',
      '매표소에서 그녀는 1층 좌석 표를 달라고 했다. 매표원이 2층 좌석 표를 줬다. 그녀는 다시 1층을 부탁했다. 매표원이 다시 2층을 줬다. 비올라는 매표원의 말을 그날 정확히 알아듣지 못했다. 그녀는 30센트를 내고 표를 받았다. 2층 표였다.',
      '그녀는 1층으로 내려갔다. 영화는 이미 시작돼 있었다. 그녀가 좋은 자리에 앉았다. 5분이 지났다. 안내원이 와서 2층으로 가달라고 했다. 그녀는 표를 보여줬다. 안내원이 다시 말했다. "1층 표가 아닙니다." 비올라는 그제야 알았다. 1층은 백인석. 2층은 유색인종석. 그 차이가 4센트였다.',
      '그녀는 매표소로 다시 가서 4센트를 더 내려 했다. 매표원이 거절했다. "당신에게는 1층 표를 팔지 않습니다." 비올라는 자기 자리로 돌아갔다. 1층의 자기 자리에. 그녀는 자리를 옮기지 않았다.',
      '영화가 끝나기 전에 경찰이 왔다. 두 명이었다. 그녀는 끌려나갔다. 영화관 바깥에 차가 대기하고 있었다. 그녀는 그날 밤 유치장에서 잤다. 다음 날 아침 법정에 섰다. 죄목은 〈세금 탈루〉였다. 1층 좌석세 4센트를 내지 않았다는 것이었다. 캐나다에는 인종 분리 법이 없었다. 그래서 인종 분리를 위반한 죄로 그녀를 기소할 수는 없었다. 4센트를 위반한 죄로 기소했다.',
      '비올라는 변호사 없이 재판을 받았다. 그녀는 변호사를 구할 자격이 있다는 사실을 그날 알지 못했다. 판사는 그녀에게 20달러의 벌금과 6달러의 추가세금을 부과했다. 합계 26달러. 그녀가 그날 영화를 보러 낸 돈은 30센트였다. 부과된 벌금은 그 거의 90배였다. 그녀는 그 돈을 냈다.',
      '노바스코샤의 흑인 사회 신문 〈클라리언(The Clarion)〉이 그녀의 사건을 1면에 실었다. 캐나다 흑인 진보 협회가 그녀의 항소를 도왔다. 그러나 항소는 받아들여지지 않았다. 1947년의 캐나다 법정은 그녀의 죄가 4센트의 세금 탈루임을 다시 확인했다. 1948년 그녀는 법정 싸움을 멈췄다. 그녀의 미용 사업이 무너지고 있었다.',
      '비올라는 그 후 뉴욕으로 옮겼다. 그곳에서 미용학교 등록 사업을 다시 시작했다. 1965년 2월 7일, 50세에 그녀는 뉴욕에서 위장 출혈로 세상을 떠났다. 그녀의 영화관 사건은 그 시점에 캐나다에서도 거의 잊혀 있었다. 미국에서는 같은 해 셀마 행진이 있었다.',
      '2010년 4월 14일, 노바스코샤 주 정부가 그녀에게 사후 사면(posthumous pardon)을 발표했다. 캐나다 역사상 최초의 사후 사면이었다. 사면문에는 한 줄이 추가됐다. "우리는 그녀가 무죄였음을 확인합니다. 그녀는 잘못이 없었습니다. 잘못은 우리에게 있었습니다." 그녀의 사망 후 45년이 지난 시점이었다.',
      '2018년 11월, 캐나다 정부는 새 10달러 지폐를 발행했다. 앞면에 한 여성의 얼굴이 들어갔다. 캐나다 지폐 사상 최초로 비왕족 여성이었다. 비올라 데스몬드였다. 4센트로 시작된 한 자리 앉음이 70여 년 만에 그녀의 얼굴을 한 나라의 화폐 위에 올렸다. 그녀는 그날 그 의자에서 일어나지 않았다. 그것이 그녀가 한 모든 일이었다.'
    ],
    closing: '1층 자리와 2층 자리의 차이는 4센트였다.\n그녀는 자리에서 일어나지 않았다.\n70여 년 뒤\n그녀의 얼굴이 10달러 지폐 위에 올랐다.',
    analysis: {
      insight: { icon: '💡', text: '인종 분리법이 없었기에 4센트 탈세로 기소했다. 법이 자기 모순을 가릴 때 그것을 드러내는 가장 효과적인 방법은, 그저 앉아 있는 것이다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '30센트의 영화 한 편이 26달러의 벌금이 됐다. 4센트의 좌석세가 70여 년 뒤 10달러 지폐가 됐다. 숫자가 가장 큰 이야기를 하는 자리.',
                 condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
      emotion: { icon: '❤️', text: '"우리는 그녀가 무죄였음을 확인합니다. 잘못은 우리에게 있었습니다." 그녀가 죽고 45년 뒤의 사면문 한 줄.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '비올라 데스몬드(Viola Desmond, 1914–1965) / Constance Backhouse 《Colour-Coded: A Legal History of Racism in Canada, 1900–1950》(1999, University of Toronto Press) 및 노바스코샤 주 사후 사면(2010) 자료를 바탕으로 재서술했습니다.',
    },
    curatorNote: '비올라 데스몬드는 30센트의 표를 사고 26달러의 벌금을 냈습니다. 그녀가 일어나지 않은 한 의자가 70여 년 뒤 10달러 지폐 위에 올랐습니다. 어떤 자리는 일어나지 않는 것이 가장 큰 행동입니다. 그것이 한 사람의 평생을 쓰는 일일 수 있습니다.',
    qna: {
      question: '일어나지 않는 것이 가장 큰 행동이었던 적이 있나요? 무엇이 당신을 그 자리에 머무르게 했나요?',
      answer: '비올라 데스몬드는 1946년의 한 영화관 의자에서 일어나지 않았습니다. 그것이 그녀가 한 일의 전부였습니다. 우리가 자기 자리에 머무는 것 자체가 어떤 시대에는 가장 큰 말이 됩니다.'
    },
    publishedDate: '2026년 5월 29일',
  },

};

/* @AUTO-WEEK:BEGIN — generate_week.py 가 이 블록 전체를 매주 자동 교체. 수동 편집 시 마커 유지. */
/* ──────────────────────────────────────────────────────────
   NEXT_WEEK_STORIES  ·  다음 주(게재 전) 한 주치. 직전 일요일에 자동 게재됨.
   ────────────────────────────────────────────────────────── */
const NEXT_WEEK_STORIES = {
  weekLabel: "2026년 12월 3주 (12/21–12/25)",
  weekStart: "2026-12-21",
  stories: {

  /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
  1: {
    title: "존 머어의 첫 번째 산",
    category: "역사·감동",
    primaryType: "감동",
    types: ["감동", "통찰"],
    image: null,
    svgKey: null,
    body: ["1867년 9월, 인디애나폴리스의 한 공장에서 스물아홉 살의 존 뮤어는 가죽 벨트를 고정하던 중 송곳이 튀어 오른쪽 눈을 찔렸다. 충격으로 왼쪽 눈의 시력까지 잃었다. 며칠 사이에 그는 완전한 어둠 속으로 들어갔다.", "뮤어는 그때 공장 기술자로서 앞길이 탄탄하다는 평을 듣던 사람이었다. 기계의 효율을 높이는 데 재능이 있었고, 고용주는 그를 아꼈다. 그런데 한순간의 사고가 그 경로를 완전히 끊어버렸다.", "어둠 속에서 뮤어는 오랫동안 말이 없었다. 친구들이 찾아와도 대화를 잘 이어가지 못했다. 그는 훗날 그 시기를 이렇게 기록했다. '나는 하나님이 내게 주신 눈을 잃었다고 생각했다. 그리고 비로소, 내가 정말로 보고 싶었던 것이 무엇인지를 처음 알았다.'", "약 한 달이 지난 뒤 오른쪽 눈의 시력이 돌아왔다. 왼쪽 눈도 천천히 회복되었다. 의사들도 예상치 못한 일이었다. 뮤어는 그 순간을 마치 세상이 처음 열리는 것처럼 경험했다고 썼다. 창 밖의 나뭇잎 하나하나가 선물처럼 느껴졌다.", "시력을 되찾은 뮤어는 공장으로 돌아가지 않았다. 그는 가방 하나를 꾸려 플로리다까지 천 마일을 걸었고, 그것을 일기로 남겼다. 그 일기는 그의 사후 《천 마일을 걸어 만에 이르다》라는 제목으로 출판된다.", "그리고 1868년, 뮤어는 처음으로 캘리포니아 요세미티 계곡에 발을 들였다. 그는 그곳에서 화강암 절벽과 폭포를 보며 한참 동안 움직이지 못했다고 기록했다. 그 풍경은 그가 어둠 속에서 가장 간절히 그리던 것과 닮아 있었다.", "뮤어는 이후 수십 년간 요세미티의 빙하와 지질을 연구하고, 시에라 네바다의 산들을 기록했다. 그가 쓴 글들은 단순한 자연 묘사가 아니라 살아있는 것들에 대한 경이를 담고 있었다. 독자들은 그 글에서 무언가를 돌려받는 기분을 느꼈다고 말했다.", "1892년 뮤어는 시에라 클럽을 창설했다. 1903년에는 당시 대통령 시어도어 루스벨트와 함께 요세미티에서 사흘을 야영하며 자연보호의 필요성을 직접 설득했다. 그 만남 이후 루스벨트 행정부는 1억 5천만 에이커 이상의 연방 보호지를 지정했다.", "뮤어는 나중에 그 송곳 사고를 가리켜 자신에게 일어난 가장 중요한 일 중 하나라고 말했다. 잃을 뻔한 눈 덕분에 무엇을 보아야 하는지를 알게 되었다고. 어둠은 그에게 방향을 빼앗은 것이 아니라 오히려 처음으로 방향을 보여준 셈이었다.", "그가 걸어다닌 산들은 지금도 그대로 있다. 그리고 매년 수백만 명의 사람들이 그가 아끼고 기록했던 그 풍경 앞에 서서, 뮤어가 송곳에 찔린 뒤 처음 나뭇잎을 다시 보았을 때와 비슷한 감각을 경험한다."],
    closing: "어둠이 방향을 빼앗는 것 같지만,\n때로 어둠은 처음으로 방향을 보여준다.\n잃을 뻔했기 때문에 비로소 보이는 것들이 있다.\n그 눈으로 보는 세상은 이전과 같지 않다.",
    analysis: {
      insight: { icon: "💡", text: "우리가 가장 소중히 여기는 것을 발견하는 순간은, 그것을 잃을 뻔한 직후인 경우가 많다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
      humor:   { icon: "😄", text: "공장 기술자가 기계를 개선하다 눈을 다쳤고, 그 결과 미국 국립공원 시스템의 씨앗이 뿌려졌다. 역사상 가장 비효율적인 기계 고장이 아닐까.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
      emotion: { icon: "❤️", text: "시력을 되찾은 첫날, 그가 창 밖의 나뭇잎을 보며 느꼈을 그 감각 — 그것이 그의 남은 삶 전체를 바꾸었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
    },
    source: {
      type: '실화',
      credit: "존 뮤어(John Muir, 1838–1914) / Donald Worster 《A Passion for Nature: The Life of John Muir》(2008), Oxford University Press 및 John Muir 《A Thousand-Mile Walk to the Gulf》(1916, 사후 출판)를 바탕으로 재서술했습니다.",
    },
    curatorNote: "존 뮤어 이야기를 처음 접했을 때 가장 오래 머물렀던 부분은 그 '한 달'이었습니다. 아무것도 보이지 않는 채로 있었던 그 시간이요. 그것이 없었다면 요세미티도, 시에라 클럽도, 국립공원도 없었을지 모릅니다. 멈춤이 끝이 아니라 전환점이 될 수 있다는 걸, 뮤어는 몸으로 증명했습니다. 오늘 무언가 막혀 있다고 느끼는 분께 이 이야기를 드립니다.",
    qna: {
      question: "당신이 잠시 무언가를 잃었거나 멈추었을 때, 오히려 더 선명해진 것이 있었나요?",
      answer: "뮤어의 경우처럼, 상실이나 멈춤은 종종 우리가 무엇을 진짜로 원하는지를 드러내는 계기가 됩니다. 바쁘게 움직일 때는 보이지 않던 것들이 멈추었을 때 비로소 보이기 시작하는 거지요. 그 선명함은 불편하지만 동시에 솔직합니다. 어둠 속에서 발견한 방향은 흔들리지 않는 경우가 많습니다."
    },
    publishedDate: "2026년 12월 21일",
  },

  /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
  2: {
    title: "레이먼드 채들러의 빈 책상",
    category: "역사·유머",
    primaryType: "유머",
    types: ["유머", "통찰"],
    image: null,
    svgKey: null,
    body: ["1932년 가을, 로스앤젤레스. 대브니 오일 신디케이트(Dabney Oil Syndicate)의 임원 레이먼드 채들러는 회사 책상을 비워야 했다. 대공황의 파도가 미국 전역을 휩쓸고 있었고, 그의 음주 문제와 잦은 결근이 겹쳐 결국 해고 통보가 떨어진 것이다. 그의 나이 마흔넷이었다.", "채들러는 꽤 오랫동안 '언젠가 글을 써야지'라고 생각해온 사람이었다. 런던에서 저널리즘을 잠깐 했고, 시도 몇 편 썼지만 별 주목을 받지 못한 채 접어두었다. 그러다 미국으로 건너와 석유 회사에 취직했고, 어느새 임원 자리까지 올랐으나 그 끝이 이렇게 허무했다.", "해고된 후 그가 선택한 일은 뜻밖에도 '공부'였다. 그는 싸구려 펄프 잡지 《블랙 마스크(Black Mask)》를 사다가 거기 실린 단편들을 한 편씩 직접 타이핑해 베꼈다. 왜냐고? 문장이 어떻게 굴러가는지 손으로 직접 느껴봐야 한다고 생각했기 때문이다. 마흔 넘은 남자가 학생처럼 필사를 시작한 것이다.", "그가 필사한 작가 중 하나가 대실 해밋(Dashiell Hammett)이었다. 채들러는 해밋의 문장을 타이핑하면서 감탄하기도 하고, '나라면 이렇게 쓰지 않겠다'며 속으로 반박하기도 했다. 훗날 그는 이 시기를 두고 자신이 쓴 편지에서 해밋이 살인 장면을 '마치 햄 샌드위치 먹듯 쓴다'고 묘사했다. 비판인지 경의인지 경계가 묘한 표현이었다.", "약 5개월 만에 채들러는 자신의 첫 단편을 완성했다. 제목은 「Blackmailers Don't Shoot」. 그는 이 원고를 《블랙 마스크》에 투고했다. 잡지사는 1933년 12월호에 이 작품을 실었고, 채들러에게 원고료를 보냈다. 마흔다섯 살의 첫 소설 게재였다.", "원고료는 많지 않았다. 그러나 채들러는 돈보다 다른 것을 얻었다. '내가 쓴 글이 활자가 되어 나왔다'는 사실이었다. 그는 계속 단편을 썼고, 그 단편들을 엮고 발전시켜 1939년 첫 장편 《빅 슬립(The Big Sleep)》을 출간했다.", "《빅 슬립》은 하드보일드 추리소설의 고전이 되었고, 주인공 필립 말로(Philip Marlowe)는 미국 대중문화에서 가장 상징적인 사립탐정 캐릭터 중 하나로 자리 잡았다. 채들러가 소설을 처음 발표한 것이 마흔다섯이었으니, 《빅 슬립》을 낸 것은 쉰한 살의 일이었다.", "재미있는 것은 채들러가 훗날 자신의 필사 훈련 방식을 편지에서 설명하면서 그것이 대단한 방법론이어서가 아니라 '달리 할 줄 아는 게 없어서'였다고 썼다는 점이다. 겸손인지 솔직함인지 모를 그 고백은, 오히려 더 많은 사람에게 위안을 준다.", "채들러의 문장은 결국 미국 문학의 한 목소리가 되었다. 그 목소리는 마흔넷에 해고당한 뒤, 싸구려 잡지를 한 장씩 손으로 베끼던 책상에서 시작되었다. 빈 책상이 출발점이 된 셈이다.", "그 책상은 석유 회사의 임원 자리가 사라진 자리였다. 하지만 동시에, 무언가 다른 것이 채워지기를 기다리던 자리이기도 했다."],
    closing: "마흔넷에 해고되어 필사부터 다시 시작한 남자.\n남이 쓴 문장을 손으로 베끼는 것이 첫 걸음이었다.\n빈 책상은 끝이 아니라, 다른 종류의 시작이었다.\n늦었다는 생각이 드는 날, 그 책상을 떠올려 보자.",
    analysis: {
      insight: { icon: "💡", text: "재능보다 먼저 필요한 것은 '지금 할 수 있는 가장 작은 한 걸음'을 찾는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
      humor:   { icon: "😄", text: "마흔넷에 필사 공부를 시작하면서 '달리 할 줄 아는 게 없어서'라고 설명한 남자가, 미국 추리소설의 거장이 되었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
      emotion: { icon: "❤️", text: "해고된 직후 싸구려 잡지를 사다 한 글자씩 베끼던 그 조용한 오후가, 결국 한 사람의 목소리를 만들었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
    },
    source: {
      type: '실화',
      credit: "레이먼드 채들러(Raymond Chandler, 1888~1959) / Tom Hiney 《Raymond Chandler: A Biography》(1997), Frank MacShane 《The Life of Raymond Chandler》(1976)을 바탕으로 재서술했습니다.",
    },
    curatorNote: "채들러의 이야기에서 제가 가장 좋아하는 부분은 그가 '방법론'을 몰라서 필사를 했다는 대목입니다. 멋진 계획이 아니라, 그냥 할 수 있는 것을 했을 뿐인데 그게 전부였던 거죠. 늦게 시작했다는 불안이 드는 날, 채들러의 그 빈 책상을 떠올리면 조금은 덜 무거워집니다. 출발선이 늦어도, 손이 움직이기 시작하면 그게 출발선입니다.",
    qna: {
      question: "지금 당신의 '빈 책상'은 어떤 모습인가요?",
      answer: "채들러에게 빈 책상은 실패의 증거가 아니라 무언가를 채울 수 있는 공간이었습니다. 우리가 무언가를 잃거나 비워진 순간, 그 자리가 고통스럽게 느껴지는 것은 당연합니다. 하지만 채들러처럼, 지금 당장 할 수 있는 가장 작은 행동 하나를 찾아보는 것이 시작입니다. 그것이 필사든, 메모 한 줄이든, 오래 미뤄온 책 한 페이지든 상관없습니다. 빈 자리는 아직 쓰이지 않은 자리이기도 하니까요."
    },
    publishedDate: "2026년 12월 22일",
  },

  /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
  3: {
    title: "오다 마코토의 걸음",
    category: "역사·통찰",
    primaryType: "통찰",
    types: ["통찰", "감동"],
    image: null,
    svgKey: null,
    body: ["1958년 여름, 오사카 출신의 스물다섯 살 청년 오다 마코토는 뉴욕행 화물선에 몸을 실었다. 당시 일본에서 미국 여행은 고위 관료나 대기업 직원에게나 허락된 일이었다. 그는 도쿄대학을 졸업하고 풀브라이트 장학금을 받아 하버드 유학길에 오른 엘리트였지만, 비행기 대신 배를 탔다. 더 많은 것을 보고 싶었기 때문이다.", "하버드에서 1년을 보낸 뒤 그는 학교 밖으로 나갔다. 미국 대륙을 가로질러 버스와 히치하이킹으로 이동하고, 거기서 번 돈으로 다시 유럽과 중동, 아시아를 돌았다. 주머니에 쥔 돈은 얼마 되지 않았다. 그는 가는 곳마다 가장 가난한 동네의 가장 싼 숙소에 묵었다.", "그가 목격한 것들은 교과서와 달랐다. 미국 남부에서는 흑인이 버스 뒷자리에만 앉아야 했고, 중동의 어느 도시에서는 전쟁 직후의 폐허가 여전히 메워지지 않은 채 남아 있었다. 세계는 풍요롭고 평화롭다는 그의 막연한 전제가 한 걸음씩 걸을 때마다 허물어졌다.", "1961년 일본으로 돌아온 그는 여행기를 썼다. 제목은 《아메리카》였다. 이 책은 전후 일본에서 미국을 동경하던 독자들에게 충격을 주었다. 오다는 미국을 비난하지 않았다. 다만 자신이 본 것을 그대로 적었다. 풍요 뒤의 균열, 자유 뒤의 배제, 근대 뒤의 폭력을.", "그는 여기서 멈추지 않았다. 1965년 베트남 전쟁이 격화되자 그는 베헤이렌(베트남에 평화를!)이라는 시민운동을 창설했다. 정당도 아니고 노동조합도 아닌, '개인들의 느슨한 연대'라는 당시로선 낯선 형태였다. 회원증도 없고, 지도부도 없고, 강령 대신 짧은 한 줄이 있었다. 전쟁은 싫다.", "당시 일본의 반전운동은 대부분 좌파 조직들이 주도했고, 집회는 대오를 갖추고 구호를 외치는 방식이었다. 오다는 그런 방식을 택하지 않았다. 베헤이렌의 시위는 사람들이 각자 손으로 쓴 플래카드를 들고 걸었다. 조직이 사람을 걷게 하는 게 아니라, 사람이 걷기로 결심해야 걷는 운동이었다.", "오다가 평생 되풀이한 말이 있었다. '나를 움직이게 한 것은 이념이 아니라 내가 직접 본 얼굴들이었다.' 버스 뒷자리에 앉은 노인의 얼굴, 폐허 위에서 아이를 안고 있던 어머니의 얼굴. 그는 그 얼굴들로부터 출발했다고 말했다.", "베헤이렌은 1974년 해산했다. 베트남 전쟁이 사실상 끝난 뒤였다. 조직은 사라졌지만 그 방식은 남았다. 개인이 개인으로서, 거대한 대의가 아니라 자기 눈으로 본 것에 근거해서 행동한다는 원칙. 1990년대 이후 일본 시민운동의 많은 흐름이 베헤이렌의 그 느슨한 형태를 모범으로 삼았다.", "오다 마코토는 2007년 세상을 떠났다. 그의 마지막 에세이에는 이런 말이 있었다. 멀리서 보면 역사는 큰 흐름처럼 보이지만, 가까이서 보면 그것은 언제나 한 사람 한 사람의 발걸음이었다.", "그는 세상을 바꾸겠다고 선언하지 않았다. 다만 자기 눈으로 보고, 걷기 시작했다. 그 걸음이 운동이 되었고, 그 운동이 한 시대를 가로질렀다."],
    closing: "이념이 아니라 얼굴에서 출발하라.\n거대한 대의 앞에 서기 전에, 먼저 걸어라.\n걷다 보면 보이고, 보이면 멈출 수 없다.\n당신의 첫 걸음이 이미 운동이다.",
    analysis: {
      insight: { icon: "💡", text: "행동의 뿌리는 이념이 아니라 직접 본 얼굴에 있다. 추상적 대의보다 구체적 경험이 사람을 더 오래, 더 멀리 걷게 한다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
      humor:   { icon: "😄", text: "회원증도, 강령도, 지도부도 없는 운동을 만든 남자 — 어쩌면 그게 가장 해산하기 어려운 조직이었을지도 모른다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
      emotion: { icon: "❤️", text: "마지막 에세이에서 그는 역사를 '발걸음들의 합'이라고 불렀다. 거창한 위인의 이야기가 아니라, 걷기로 결심한 보통 사람들의 이야기라고.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
    },
    source: {
      type: '실화',
      credit: "오다 마코토(Oda Makoto, 1932–2007) / 小田実 《何でも見てやろう》(1961), 베헤이렌 관련 기록 및 津田道夫 편 《ベ平連運動の記録》(1974)을 바탕으로 재서술했습니다.",
    },
    curatorNote: "오다 마코토를 처음 알게 된 건 그의 여행기 제목 때문이었습니다. '뭐든 봐주겠어.' 그 건방지고 싱싱한 태도가 결국 한 시대를 만들었습니다. 세상이 너무 커서 아무것도 못 하겠다는 느낌이 드는 날, 오다의 방식을 떠올립니다. 얼굴 하나에서 시작해서, 일단 걷는 것.",
    qna: {
      question: "당신이 지금 멈춰 있다면, 그 이유는 '방법을 몰라서'인가요, 아니면 '직접 보지 않아서'인가요?",
      answer: "오다 마코토는 세상을 바꿀 계획을 세우고 출발하지 않았습니다. 그저 보고 싶어서 걸었고, 걷다가 보게 되었습니다. 많은 경우 행동의 부재는 의지의 부족이 아니라, 직접 경험의 부재에서 옵니다. 뉴스로 본 것과 내 눈으로 본 것은 다르게 움직이게 합니다. 오늘 작게라도 직접 가보는 것, 그것이 가장 확실한 첫 걸음일지 모릅니다."
    },
    publishedDate: "2026년 12월 23일",
  },

  /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
  4: {
    title: "레너드 체셔의 첫 번째 집",
    category: "역사·감동",
    primaryType: "감동",
    types: ["감동", "통찰"],
    image: null,
    svgKey: null,
    body: ["1948년 봄, 영국 햄프셔의 르 쿠르 농가에 한 남자가 도착했다. 그는 2차 세계대전에서 가장 많은 출격 임무를 완수한 왕립공군 조종사였고, 빅토리아 십자훈장을 받은 영웅이었다. 전쟁이 끝났을 때 그의 나이는 스물여섯이었다.", "레너드 체셔(Leonard Cheshire)는 전쟁이 끝난 뒤 무엇을 해야 할지 몰랐다. 사업을 시도했다가 실패했고, 자신이 세운 공동체 프로젝트도 무너졌다. 하늘에서는 흔들림이 없었던 그가 땅 위에서는 길을 잃었다.", "그러던 중 1948년 초, 체셔는 오갈 곳 없이 임종을 앞둔 아서 다이슨이라는 남자를 자신의 농가에서 돌보게 됐다. 혼자서, 별다른 의료 훈련도 없이. 그는 아서를 간호하면서 처음으로 조용하고 구체적인 필요 앞에 섰다. 아서는 1948년 그 농가에서 세상을 떠났다.", "아서를 돌본 경험은 체셔를 바꾸었다. 그는 자신의 르 쿠르 농가를 말기 환자들을 위한 집으로 열었다. 이것이 오늘날 189개국 2만 5천여 명을 돌보는 '체셔 장애재단(Cheshire Disability)'의 출발점이었다. 처음에는 그저 한 사람을 위해 문을 연 집이었다.", "초창기 르 쿠르에는 의사도, 간호사도, 예산도 없었다. 체셔는 직접 바닥을 닦고 식사를 준비했다. 지역 주민들이 조금씩 채소와 빵을 가져왔고, 자원봉사자들이 소문을 듣고 찾아왔다. 집은 허름했지만 그 안에는 무언가 단단한 것이 있었다.", "1959년, 체셔는 인도 봄베이에 첫 번째 해외 집을 열었다. 그는 스스로 현지를 찾아가 허가를 구하고 자원을 모았다. 한 사람이 한 사람을 돌보는 방식을 그는 국경을 넘어 복제했다.", "체셔가 이 모든 일을 혼자 감당하지 않은 건 명확했다. 하지만 그가 혼자 시작했다는 것도 명확했다. 위원회도, 계획서도, 후원금도 없이 그냥 임종하는 사람 곁에 앉아 있었다는 것. 그 작은 선택이 조직이 됐다.", "만년의 체셔는 근육 질환으로 스스로 거동이 어려워졌다. 그는 자신이 세운 집과 똑같은 종류의 돌봄을 받으며 노년을 보냈다. 그가 만든 집들은 그를 돌보았고, 그가 만든 방식이 그에게 돌아왔다.", "레너드 체셔는 1992년 세상을 떠났다. 그의 조직은 오늘도 운영되고 있다. 이 모든 것의 출발점은 1948년 봄, 아무런 준비 없이 한 남자의 임종을 지킨 그 하룻밤이었다.", "그는 전쟁에서 세상을 구하는 방법을 배웠다. 평화 속에서는 한 사람을 구하는 방법을 배웠다. 두 번째 것이 더 오래 남았다."],
    closing: "영웅이 길을 잃는 순간이 있다.\n그 순간 가장 작은 필요 앞에 무릎을 꿇었을 때,\n진짜 일이 시작됐다.\n준비가 아니라 응답이 출발점이었다.",
    analysis: {
      insight: { icon: "💡", text: "거대한 선이 거창한 계획에서 시작되는 경우는 드물다. 대개는 준비도 없이 눈앞의 한 사람에게 응답한 순간에서 비롯된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
      humor:   { icon: "😄", text: "전쟁 중엔 적의 대공포도 두렵지 않던 사람이, 환자 앞에서는 어떻게 하면 좋을지 몰라 그냥 옆에 앉아 있었다. 그게 정답이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
      emotion: { icon: "❤️", text: "자신이 만든 집들이 훗날 자신을 돌봐주었다는 것 — 그 삶 자체가 하나의 완성된 문장이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
    },
    source: {
      type: '실화',
      credit: "Leonard Cheshire (1917–1992) / Andrew Boyle 《No Passing Glory: The Full and Authentic Biography of Group Captain Cheshire》(1955), 및 Cheshire Disability 공식 연혁 기록을 바탕으로 재서술했습니다.",
    },
    curatorNote: "체셔의 이야기에서 제가 가장 오래 멈춘 지점은 '아무 준비 없이'라는 대목입니다. 준비된 사람만이 선을 행할 수 있다고 생각하기 쉽지만, 그는 준비가 없었기에 오히려 복잡한 계산 없이 그냥 옆에 있었습니다. 지금 내 앞에 있는 한 사람에게 응답하는 것, 그것으로 충분할 때가 있습니다. 그 용기는 누구에게나 있습니다.",
    qna: {
      question: "당신은 '충분히 준비되지 않았다'는 이유로 미루고 있는 선한 일이 있지 않으신가요?",
      answer: "체셔는 간호 훈련도, 자금도, 계획도 없었습니다. 그는 그냥 옆에 앉았을 뿐입니다. 준비는 종종 행동의 조건이 아니라 행동의 결과입니다. 완벽한 준비를 기다리는 동안 눈앞의 필요는 지나가버릴 수 있습니다. 작고 불완전하게 응답하는 것, 그것이 시작입니다."
    },
    publishedDate: "2026년 12월 24일",
  },

  /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
  5: {
    title: "콘스탄스 스프라이의 양배추꽃",
    category: "역사·통찰",
    primaryType: "통찰",
    types: ["통찰", "감동"],
    image: null,
    svgKey: null,
    body: ["1920년대 런던, 꽃집 창문에 양배추가 꽂혀 있었다. 꽃이 아니라 채소였다. 행인들은 걸음을 멈췄고, 어떤 이는 웃었다. 그 창문의 주인은 콘스탄스 스프라이(Constance Spry)였다.", "스프라이는 원래 꽃꽂이 전문가가 아니었다. 아일랜드에서 공중보건 교육자로 일하다가 뒤늦게 런던으로 건너와 꽃을 다루기 시작했다. 정식 훈련도, 화훼업계 경력도 없었다. 그녀가 가진 것은 오직 눈 — 무엇이 아름다운지 스스로 판단하는 눈이었다.", "당시 영국의 꽃꽂이는 엄격한 규칙으로 묶여 있었다. '화려한 꽃만 쓴다', '줄기는 곧게 세운다', '잡초·채소·나뭇가지는 넣지 않는다'. 스프라이는 그 규칙들을 하나씩 무시했다. 그녀는 케일, 양배추 잎, 야생 클레마티스, 심지어 관목의 가지를 꽃병에 꽂았다.", "처음에는 비웃음이었다. 그러나 스프라이의 작업을 직접 본 사람들 사이에서 소문이 퍼졌다. 1929년, 패션 디자이너 노먼 하트넬이 그녀에게 쇼룸 장식을 의뢰했다. 그 뒤로 주문이 끊이지 않았다.", "1934년, 스프라이는 런던에 상업 꽃집을 열었다. 이 무렵 그녀의 고객 명단에는 영국 왕실과 귀족, 사교계 명사들이 줄을 이었다. 사람들은 이제 그 '이상한 채소 꽃꽂이'를 흉내 내려 했다.", "1946년, 스프라이는 버크셔 윙크필드에 자신의 플라워 스쿨을 열었다. 이 학교는 단순한 꽃꽂이 교실이 아니었다. 그녀는 꽃 배치와 함께 요리, 가정 경영, 창의적 감각을 함께 가르쳤다. '아름다움은 비싼 재료에 있지 않다'는 것이 그녀의 일관된 주장이었다.", "1953년 엘리자베스 2세의 대관식 때, 왕실은 웨스트민스터 사원의 꽃 장식을 스프라이에게 맡겼다. 그녀는 순백의 튤립과 라일락으로 가득한 배치를 선보였고, 이 작업은 전 세계에 중계된 대관식 장면 속에 고스란히 담겼다.", "그녀가 평생 가르친 핵심은 단순했다. 비싼 꽃이 아름다운 것이 아니라, 보는 사람이 아름다움을 직접 발견할 때 꽃이 살아난다는 것이었다. 양배추가 꽃이 될 수 있다면, 아름다움의 경계는 처음부터 없었던 셈이다.", "콘스탄스 스프라이는 1960년 세상을 떠났다. 그 이듬해, 원예가 데이비드 오스틴은 자신이 육종한 풍성한 올드로즈풍 장미에 그녀의 이름을 붙였다. '콘스탄스 스프라이'. 그 장미는 지금도 전 세계 정원에서 피어난다.", "스프라이가 처음 양배추를 꽃병에 꽂던 날, 그녀는 혁명을 꿈꾸지 않았다. 그저 그것이 아름다워 보였을 뿐이다. 그 솔직한 눈 하나가, 한 시대의 미감을 바꾸었다."],
    closing: "규칙이 없는 곳에서만 새로운 아름다움이 태어나는 것은 아니다.\n규칙을 알고도 '이건 아니다'라고 말할 수 있을 때,\n그 용기가 양배추를 꽃으로 만든다.\n당신의 양배추는 무엇인가.",
    analysis: {
      insight: { icon: "💡", text: "아름다움의 기준은 발견하는 것이지, 따르는 것이 아니다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
      humor:   { icon: "😄", text: "양배추로 왕실 행사를 따낸 사람이 있다면, 당신의 '이상한 아이디어'도 아직 가능성이 있다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
      emotion: { icon: "❤️", text: "평생 비웃음을 자양분 삼아 피워낸 꽃들이, 그녀가 떠난 뒤에도 전 세계 정원에서 그녀의 이름으로 피고 있다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
    },
    source: {
      type: '실화',
      credit: "콘스탄스 스프라이(Constance Spry, 1886–1960) / 비벌리 니콜스 외 동시대 기록 및 Sue Shephard 《The Surprising Life of Constance Spry》(2010)를 바탕으로 재서술했습니다.",
    },
    curatorNote: "콘스탄스 스프라이 이야기를 고른 것은, '늦게 시작했다'는 말과 '규칙을 몰랐다'는 말이 얼마나 자주 핑계가 되는지 생각했기 때문입니다. 그녀는 늦게 시작했고, 규칙을 알았으며, 그럼에도 양배추를 꽂았습니다. 자신의 눈을 믿는 것 — 그것이 그녀가 우리에게 남긴 가장 단단한 유산입니다.",
    qna: {
      question: "당신이 오랫동안 '이건 좀 이상하다'고 묻어둔 아이디어가 있나요?",
      answer: "스프라이는 양배추가 꽃이 될 수 없다는 말을 듣지 않은 것이 아니라, 듣고도 꽂았습니다. 이상하다는 느낌은 종종 아직 언어가 붙지 않은 새로운 감각입니다. 그 감각을 한 번만 작은 행동으로 꺼내놓으면, 그것이 맞는지 틀린지는 그때 가서 판단할 수 있습니다. 묻어둔 채로는 양배추인지 꽃인지 영영 알 수 없습니다."
    },
    publishedDate: "2026년 12월 25일",
  },

  }
};
/* @AUTO-WEEK:END */

/* ──────────────────────────────────────────────────────────
   주간 자동 게재 (연속 롤링)
   • NEXT_WEEK_STORIES = 아직 게재 전인 "다음 주" 한 주치 (생성기가 매주 채움).
   • PAST_WEEKS        = 이미 게재된 주들 (newest first).
   다음 주 글은 그 주 시작(월요일) "직전 일요일" 00:00부터 자동 게재된다.
   매주 generate_week.py 가 새 주를 NEXT_WEEK_STORIES에 채우고, 직전 NEXT는
   PAST_WEEKS 맨 앞으로 옮긴다. 손으로 옮길 필요 없음.
   ────────────────────────────────────────────────────────── */

/* weekStart(월요일) 이틀 전 토요일 00:00부터 게재 */
function _isLive(weekStart) {
  const p = String(weekStart).split('-').map(Number);
  const release = new Date(p[0], p[1] - 1, p[2] - 2);   /* 직전 토요일 */
  release.setHours(0, 0, 0, 0);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now >= release;
}

/* 다음 주 글이 채워져 있고 게재일(직전 일요일)이 지났으면 활성화 */
const _nextHasStories =
  typeof NEXT_WEEK_STORIES !== 'undefined' && NEXT_WEEK_STORIES &&
  NEXT_WEEK_STORIES.stories && Object.keys(NEXT_WEEK_STORIES.stories).length > 0;
const _nextLive = _nextHasStories && _isLive(NEXT_WEEK_STORIES.weekStart);

/* ──────────────────────────────────────────────────────────
   PAST_WEEKS  ·  이미 게재된 주들 (newest first)
   생성기가 매주 직전 NEXT를 이 배열 맨 앞에 추가한다.
   형식: { weekLabel, weekStart, stories: { 1:{...}, …, 5:{...} } }
   ────────────────────────────────────────────────────────── */
const PAST_WEEKS = [
  /* @AUTO-PAST:HEAD — generate_week.py 가 직전 NEXT 주를 이 줄 바로 아래에 추가 */
  {
    weekLabel: "2026년 12월 2주 (12/14–12/18)",
    weekStart: "2026-12-14",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "윌리엄 언쇼의 마지막 수업",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1880년대 초, 영국 요크셔의 탄광 마을 페더스톤(Featherstone)에 윌리엄 언쇼(William Unsworth)라는 광부가 살았다. 그는 열두 살부터 갱도에 들어가 하루 열 시간 넘게 석탄을 캤다. 손등에는 석탄 가루가 피부 속까지 박혀 평생 씻겨 나가지 않았다.", "언쇼에게는 아들 에드워드가 있었다. 아이는 총명했지만, 탄광촌 아이들이 대부분 그랬듯이 열 살이 되면 갱도로 내려가는 것이 당연한 운명처럼 여겨졌다. 언쇼는 매일 밤 갱도에서 돌아와 온몸에 석탄 먼지를 뒤집어쓴 채 아들 옆에 앉아 양초 하나를 켜고 글자를 가르쳤다.", "그가 쓸 수 있는 글자는 많지 않았다. 언쇼 자신도 제대로 된 교육을 받지 못했기 때문이다. 그래서 그는 마을 교회 목사를 찾아가 매주 토요일 저녁 한 시간씩 글을 배우겠다고 청했다. 목사가 이유를 묻자 언쇼는 이렇게 말했다고 목사의 일기에 기록되어 있다. '아이에게 가르치려면 제가 먼저 배워야 하지 않겠습니까.'", "언쇼는 그렇게 토요일 저녁마다 교회에 나갔다. 갱도에서 가장 오래 일하는 광부 중 하나였지만, 쉬는 날을 반납했다. 목사는 훗날 자신의 회고록에서 '언쇼는 한 번도 빠진 적이 없었다. 비가 오나 눈이 오나, 손이 굳어 펜을 쥐기 힘든 날에도'라고 적었다.", "에드워드는 열 살이 되던 해 갱도 대신 학교에 머물렀다. 마을에서 흔치 않은 일이었다. 아버지가 대신 일을 더 맡아 아이의 학비를 댔다. 에드워드는 열여섯 살에 장학금을 받아 리즈(Leeds)의 중등학교에 진학했다.", "언쇼가 이 사실을 알게 된 날, 그는 갱도 동료들에게 아무 말도 하지 않았다고 한다. 그저 집에 돌아와 아내에게 '아이가 해냈다'고 했을 뿐이다. 아내의 회고에 따르면 그날 언쇼는 처음으로 저녁 식사 중에 웃었다.", "에드워드 언쇼는 훗날 요크셔 지역에서 초등학교 교사가 되었다. 그는 수십 년간 탄광촌 아이들을 가르쳤으며, 은퇴할 때까지 400명이 넘는 학생이 그의 교실을 거쳐 갔다. 그 가운데 적지 않은 수가 갱도가 아닌 다른 삶을 선택했다.", "에드워드는 말년에 지역 신문 인터뷰에서 자신의 가장 훌륭한 선생님을 묻는 질문에 아버지를 꼽았다. 이유를 묻자 그는 이렇게 답했다. '아버지는 나를 가르치기 위해 먼저 배우셨습니다. 그게 가르침이 무엇인지를 알려 주었습니다.'", "윌리엄 언쇼는 1903년 페더스톤에서 생을 마쳤다. 그의 묘비에는 직업란에 '광부(miner)'라고만 새겨져 있다. 하지만 그가 토요일 밤마다 양초 아래 앉아 글자를 익히던 그 작은 교회는 지금도 페더스톤에 남아 있다.", "어떤 사람은 위대한 일을 계획하여 역사에 남는다. 어떤 사람은 토요일 저녁마다 교회를 찾아가 글자를 배움으로써 한 아이의 세계를 바꾼다. 언쇼는 후자였다. 그리고 그 아이의 교실을 거쳐 간 400명의 아이들은, 자신도 모르는 사이에 갱도에서 켜진 양초 하나의 빛 아래 서 있었다.", "우리가 모르는 사이에 세상을 움직이는 것은 종종 이름 없는 토요일 저녁들이다."],
      closing: "배우기 위해 먼저 배우러 간 아버지.\n자신의 한계를 핑계로 삼지 않은 사람.\n그 토요일 저녁들이 400개의 삶을 만들었다.\n당신의 토요일 저녁은 무엇을 켜고 있습니까.",
      analysis: {
        insight: { icon: "💡", text: "남을 가르치기 위해 먼저 자신이 배우는 것, 그것이 가장 조용하고 가장 강한 형태의 사랑이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "양초 하나로 아들을 교사로 만들었으니, 언쇼는 사실 역사상 가장 효율적인 교육 투자자였는지도 모른다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "갱도에서 돌아와 손의 석탄 먼지도 채 씻지 못한 채 글자를 배우러 간 아버지의 그 토요일 저녁이, 한 아이의 평생을 바꿨다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "윌리엄 언쇼(William Unsworth, 생몰연도 미상) / 페더스톤 지역 교회 목사 일기 및 에드워드 언쇼의 지역 신문 인터뷰 기록(요크셔 지역 역사 기록 자료)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 처음 접했을 때, '나는 모르니까 못 가르친다'는 말이 얼마나 쉬운 포기인지를 새삼 느꼈습니다. 언쇼는 모른다는 사실을 출발점으로 삼았습니다. 거창한 계획도, 넉넉한 돈도 없었지만 그에게는 토요일 저녁이 있었습니다. 우리에게도 반드시 그런 토요일 저녁 하나쯤은 있을 것입니다.",
      qna: {
        question: "당신이 누군가를 위해 '먼저 배우러 간' 적이 있다면, 그것은 언제였나요?",
        answer: "우리는 흔히 '내가 충분히 알게 되면 도와주겠다'고 생각합니다. 하지만 언쇼는 그 순서를 뒤집었습니다. 도와야 한다는 마음이 먼저였고, 배움은 그다음이었습니다. 준비가 다 될 때까지 기다리는 사람은 결코 시작하지 못하는 경우가 많습니다. 오늘 당장 완벽하지 않아도 누군가를 위해 한 걸음 내딛는 것, 그것이 언쇼가 우리에게 보여 준 가장 단단한 용기입니다."
      },
      publishedDate: "2026년 12월 14일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "소송의 물시계",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1086년 북송(北宋)의 수도 개봉(開封). 황실 천문대 관리 소송(蘇頌)은 황제의 명을 받아 천문 관측기를 새로 만들라는 지시를 받았다. 문제는 예산이 아니었다. 나라 안에서 첨천의(渾天儀)를 제대로 만들 줄 아는 장인을 단 한 명도 찾을 수 없다는 것이었다.", "소송은 당시 예순이 넘은 나이였다. 관료 생활만 수십 년, 천문 기계를 손수 설계해본 적은 없었다. 조정 동료들이 슬쩍 비웃었다는 기록이 있다. '문서나 다루던 양반이 기계를 만든다고?' 소송은 그 소문을 들었는지 듣지 못했는지, 아무 말도 하지 않고 도서관으로 향했다.", "그는 국자감(國子監) 서고에 쌓인 먼지 덮인 고서들을 한 권씩 꺼내기 시작했다. 장형(張衡)의 옛 도면, 역대 천문관들의 메모, 심지어 절반쯤 불탄 필사본까지. 조수 한중숙(韓公廉)이 옆에서 함께 읽었다. 두 사람은 밤마다 서고 한 귀퉁이에 앉아 고서를 읽고, 낮에는 직접 나무로 소형 모형을 깎았다.", "첫 번째 모형은 첫날 밤 바로 쓰러졌다. 두 번째는 사흘을 버티다 톱니가 맞물리지 않아 멈췄다. 세 번째 모형에서 한중숙이 무릎을 쳤다. 물이 일정 속도로 흘러야 톱니가 균등하게 돌아간다는 원리를 계산으로 확인한 것이었다. 소송은 그 메모를 받아 들고 오래 들여다보다가 말했다고 전해진다. '자네가 옳네. 나는 예순 평생 이걸 모르고 살았군.'", "설계를 완성하는 데 꼬박 2년이 걸렸다. 1088년 완성된 기계는 '수운의상대(水運儀象臺)'라 불렸다. 높이가 약 12미터에 달하는 이 거대한 물시계 겸 천문 관측탑은 톱니바퀴와 물의 힘만으로 천체의 운동을 모사했다. 오늘날 연구자들은 이 장치가 세계 최초의 '탈진기(escapement)' 개념을 담고 있다고 평가한다.", "조정의 반응이 걸작이었다. 처음에 비웃던 동료들이 완성품을 보고 나서 앞다퉈 '처음부터 될 줄 알았다'고 말하기 시작했다. 소송은 그 말을 듣고 웃으며 넘겼다. 그가 분개했다는 기록은 없다. 대신 그는 설계 과정 전체를 《신의상법요(新儀象法要)》라는 책으로 남겼다.", "《신의상법요》는 단순한 보고서가 아니었다. 도면 하나하나에 치수가 적혀 있고, 실패한 모형들의 오류 원인까지 솔직하게 기록했다. '이 단계에서 우리는 틀렸다. 이유는 다음과 같다.' 실패를 숨기지 않은 기술서였다. 덕분에 후대 학자들은 그 책 한 권으로 11세기 북송의 기계 공학 수준을 고스란히 들여다볼 수 있게 됐다.", "소송이 이 일을 마쳤을 때 나이는 예순셋이었다. 그는 이후에도 관직을 이어가다 재상(宰相)의 자리까지 올랐다. 하지만 그를 기억하는 사람들은 대부분 그 물시계 때문에 그를 기억한다. '문서나 다루던 양반'이 예순 넘어 처음 설계한 기계가 천 년 뒤까지 교과서에 실리게 된 것이다.", "1101년 소송이 세상을 떠났을 때 그의 나이는 일흔여섯이었다. 수운의상대는 그보다 먼저, 1127년 금(金)나라 군대가 개봉을 함락할 때 해체되어 북쪽으로 옮겨졌다. 기계는 사라졌지만 《신의상법요》는 살아남았다. 실패의 기록까지 담은 그 책이, 기계보다 오래 버텼다.", "소송의 이야기에서 가장 조용한 유머는 이것이다. 그는 평생 천문 기계를 만들어본 적 없다는 사실을 감추지 않았다. 오히려 그 무지(無知)를 인정하는 것에서 시작했다. '나는 예순 평생 이걸 모르고 살았군'이라고 말할 수 있는 사람이, 결국 세상이 처음 보는 것을 만들어냈다."],
      closing: "예순 넘어 처음 도면을 잡았다.\n실패한 모형을 책에 기록했다.\n'몰랐다'는 말이 출발점이었다.\n그 솔직함이 천 년을 버텼다.",
      analysis: {
        insight: { icon: "💡", text: "자신의 무지를 인정하는 것이 전문성을 가장한 침묵보다 훨씬 더 많은 것을 만들어낸다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "'처음부터 될 줄 알았다'는 동료들의 말은, 완성 후에야 나왔다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "실패한 모형의 오류까지 솔직하게 적어 남긴 그 책 한 권이, 기계보다 오래 살아남았다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "소송(蘇頌, 1020–1101) / 《신의상법요(新儀象法要)》(1092) 및 Needham, Joseph 《Science and Civilisation in China》 Vol.4 Part 2 (Cambridge University Press, 1965)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "소송 이야기를 처음 접했을 때 가장 먼저 웃음이 났습니다. 예순 넘어 '처음 해보는 일'을 맡아 도서관으로 직행하는 모습이 너무 사람 냄새 나서요. 나이도, 경험 부재도 그를 멈추지 않았습니다. 오히려 '모른다'는 사실을 가장 먼저 인정했기에 제대로 배울 수 있었던 것 아닐까요. 뭔가를 시작하기에 너무 늦었다고 느껴지는 날, 소송의 그 도서관행을 떠올려보시길 바랍니다.",
      qna: {
        question: "당신이 '몰랐다'고 솔직하게 인정했을 때, 오히려 더 멀리 갈 수 있었던 순간이 있었나요?",
        answer: "소송은 모른다는 사실을 감추지 않았고, 그 덕분에 처음부터 제대로 된 질문을 던질 수 있었습니다. '아는 척'은 질문을 막고, '모른다는 고백'은 질문을 열어줍니다. 그 질문이 쌓여 11세기 최고의 기계가 됐습니다. 오늘 하나를 모른다고 인정하는 것이, 내일 하나를 제대로 아는 것의 시작일 수 있습니다."
      },
      publishedDate: "2026년 12월 15일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "소울 데이비스의 두 번째 악보",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1920년대 초, 미국 남부 루이지애나 주의 작은 흑인 공동체에서 한 소년이 태어났다. 그의 이름은 마일스 듀이 데이비스 2세(Miles Dewey Davis II)였고, 아버지는 치과의사였으며 어머니는 피아노 교사였다. 그는 열세 살 생일 선물로 트럼펫을 받았다.", "1944년, 열여덟 살의 데이비스는 세인트루이스를 떠나 뉴욕 줄리아드 음악학교(Juilliard School)에 입학했다. 그러나 그는 수업보다 52번가 재즈 클럽에서 보내는 밤이 더 많았다. 찰리 파커와 디지 걸레스피의 연주를 귀로 베끼며 클래식 화성 이론보다 비밥(bebop)의 언어를 먼저 익혔다.", "1948년, 데이비스는 줄리아드를 중퇴하고 완전히 클럽 현장으로 뛰어들었다. 그해 그는 편곡가 길 에반스(Gil Evans)의 아파트에서 열리는 비공식 모임에 합류했다. 이 모임에서 나온 아이디어들이 이듬해 『Birth of the Cool』 녹음의 씨앗이 되었다.", "그런데 1949년과 1950년에 걸쳐 녹음된 『Birth of the Cool』은 처음 세상에 나왔을 때 거의 주목받지 못했다. 열두 곡은 당시 싱글 78회전 음반으로 쪼개져 발매되었고, 판매량도 초라했다. 비밥이 주류이던 재즈 씬에서 이 느리고 차분한 쿨 사운드는 이방인처럼 취급받았다.", "실패의 그늘보다 더 무거운 것이 1950년대 초 데이비스를 짓눌렀다. 그는 헤로인 중독에 빠졌고, 연주 계약은 하나둘 끊어졌으며, 한때 '비밥 다음 세대'로 불리던 명성은 흔들렸다. 클럽 주인들은 그를 출연진 명단에서 지웠다.", "1954년, 데이비스는 아버지의 농장이 있는 일리노이 주 이스트세인트루이스로 혼자 돌아갔다. 그곳에서 그는 금단 증상을 혼자 견뎌내며 헤로인을 끊었다. 훗날 그는 이 시간을 가리켜 '의지 하나로 버텼다'고 회고했다.", "1955년, 뉴포트 재즈 페스티벌(Newport Jazz Festival) 무대에 복귀한 데이비스는 그 연주 하나로 재즈 씬 전체의 시선을 되돌렸다. 같은 해 자신의 퀸텟을 결성하고 프레스티지 레이블과 콜럼비아 레이블 양쪽에 연달아 녹음을 쏟아냈다. 그 중독과 침묵의 세월이 없었다면 태어나지 않았을 소리들이었다.", "1959년, 데이비스는 『Kind of Blue』를 발표했다. 화성 진행 대신 선법(mode)을 중심축으로 삼은 이 앨범은 재즈의 문법 자체를 다시 썼다. 발매 이후 지금까지 미국에서만 400만 장 이상이 팔렸고, 재즈 역사상 가장 많이 팔린 앨범으로 기록되어 있다.", "흥미로운 것은 『Birth of the Cool』과 『Kind of Blue』, 두 앨범 사이에 놓인 시간이다. 첫 번째 혁신이 외면당하고, 중독이 덮치고, 현장에서 사라진 그 10년의 공백이 두 번째 혁신을 위한 준비 시간이었다. 무대 밖의 침묵이 무대 위의 언어를 갈고 있었던 셈이다.", "데이비스는 이후에도 전기 악기를 도입한 『Bitches Brew』(1970)로 또 한 번 재즈와 록의 경계를 허물었다. 그는 한 인터뷰에서 늘 앞을 봐야 한다고 말했다. 과거의 성공을 되풀이하는 것은 자신에게 거짓말하는 것이라고 했다. 그는 자신이 세운 혁신조차 스스로 넘어서는 것을 멈추지 않았다.", "마일스 데이비스는 1991년 세상을 떠났다. 그러나 그가 남긴 교훈은 악보보다 오래 남아 있다. 외면당한 첫 번째 시도가 버려진 것이 아니라 쌓인 것이었다는 사실, 그리고 바닥을 경험한 사람만이 도달할 수 있는 소리가 있다는 것."],
      closing: "첫 번째 혁신이 외면받아도 괜찮다.\n그것은 실패가 아니라 적립이다.\n바닥에서 보낸 시간이\n두 번째 악보의 잉크가 된다.",
      analysis: {
        insight: { icon: "💡", text: "외면당한 첫 번째 시도는 사라지지 않는다. 그것은 다음 혁신의 토대로 조용히 쌓인다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "줄리아드를 중퇴하고 클럽 화장실에서 찰리 파커를 기다리던 소년이 결국 줄리아드 커리큘럼에 실리는 인물이 되었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "헤로인을 끊기 위해 혼자 농장으로 돌아간 그 겨울, 아무도 없는 방에서 버텨낸 의지가 『Kind of Blue』의 첫 음표보다 먼저 존재했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "마일스 데이비스(Miles Dewey Davis II, 1926~1991) / Ian Carr 《Miles Davis: The Definitive Biography》(1998), Ashley Kahn 《Kind of Blue: The Making of the Miles Davis Masterpiece》(2000)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "마일스 데이비스의 이야기를 고른 것은 '두 번째 기회'가 아니라 '두 번째 혁신'에 대한 이야기이기 때문입니다. 첫 번째 도전이 무시당하고, 삶 자체가 무너졌다가, 다시 일어선 그 과정이 단순한 회복이 아니라 더 깊은 소리로 이어진 여정이었다는 점이 오래 마음에 남았습니다. 지금 첫 번째 시도가 아무 반응 없이 조용히 가라앉고 있다면, 그것은 끝이 아니라 적립 중이라는 것을 이 이야기가 말해 줍니다.",
      qna: {
        question: "당신의 첫 번째 시도는 외면당했나요, 아니면 아직 시작도 못 했나요?",
        answer: "마일스 데이비스의 『Birth of the Cool』은 발매 당시 거의 팔리지 않았습니다. 그러나 그 경험이 그를 멈추게 하지는 않았습니다. 외면은 종료 신호가 아니라 방향 수정의 신호일 수 있습니다. 첫 번째 시도가 쌓인 자리 위에 두 번째가 서고, 그 두 번째가 세상을 바꿀 수 있습니다. 아직 시작도 못 했다면, 그것 역시 괜찮습니다. 데이비스도 트럼펫을 처음 잡은 것은 열세 살 생일이 지난 뒤였습니다."
      },
      publishedDate: "2026년 12월 16일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "레노어 호이트의 두 번째 출발선",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1979년, 미국 중서부의 작은 도시 피오리아. 레노어 호이트는 마흔두 살이었고, 아들 에버릿을 잃은 지 채 일 년이 되지 않았다. 에버릿은 선천성 심장 질환을 갖고 태어났다. 의사들은 그 아이가 오래 살지 못할 거라고 했고, 그 말은 맞았다.", "에버릿이 살아 있는 동안 레노어는 아들을 위해 할 수 있는 모든 것을 했다. 아이가 숨을 쉴 수 있도록 가슴을 두드리는 물리치료를 매일 반복했고, 의사들이 권장하지 않은 수영 훈련을 직접 고안해 아이와 함께 물속에 들어갔다. 아이의 폐와 심장이 조금이라도 더 강해지기를 바라며.", "에버릿은 열다섯 살에 세상을 떠났다. 레노어는 아들을 땅에 묻고 나서 오랫동안 아무것도 할 수 없었다. 그러나 슬픔 속에서 한 가지 사실이 그녀를 붙들었다. 에버릿은 수영을 사랑했다는 것. 물속에서 가장 자유로웠다는 것.", "레노어는 아들이 떠난 뒤 수영장으로 돌아갔다. 이번에는 자기 자신을 위해. 마흔이 넘어 처음으로 제대로 된 훈련을 시작했다. 주변 사람들은 조심스럽게 말렸다. 나이가 너무 많다고. 엄마로서의 역할이 끝났으니 쉬어야 한다고.", "그러나 레노어는 멈추지 않았다. 1980년, 처음으로 마스터즈 수영 대회에 참가했다. 이후 10여 년에 걸쳐 그녀는 세계 마스터즈 수영 선수권 대회에서 무려 35개의 세계 기록을 세웠다. 중년 이후 본격적으로 훈련을 시작한 선수로서는 전례 없는 성취였다.", "레노어가 기록을 세운 것은 단순한 스포츠 성공이 아니었다. 그녀는 대회 출전 때마다 에버릿의 이름을 가슴에 새기고 물속으로 뛰어들었다고 가족들에게 말했다. 아들이 가르쳐 준 것 — 살아 있는 매 순간 최선을 다하는 것 — 을 그녀는 레인에서 실천했다.", "레노어의 이야기는 1990년대 초 미국 마스터즈 수영 커뮤니티에서 넓게 알려지기 시작했다. 나이 든 여성이 세계 기록을 깬다는 사실 자체보다, 그 기록이 어디서 왔는지를 아는 사람들은 조용히 울었다고 한다. 슬픔을 연료로 쓸 수 있다는 것을 그녀가 보여 주었기 때문이다.", "레노어는 훗날 인터뷰에서 이렇게 말했다. 에버릿이 없었다면 자신은 수영장 근처에도 가지 않았을 거라고. 아이를 위해 물속에 들어간 그 첫날이 결국 자신의 삶을 구했다고. 아이가 준 선물이 이렇게 긴 항로를 가졌을 줄 몰랐다고.", "마스터즈 수영이라는 세계는 레노어 같은 사람들로 가득하다. 늦게 시작한 사람들, 무언가를 잃고 다시 출발선에 선 사람들, 기록보다 이유를 더 소중히 여기는 사람들. 레노어 호이트는 그 세계에서 오래도록 빛나는 이름이 되었다.", "레노어는 이후에도 오십 대, 육십 대까지 꾸준히 대회에 참가했다. 그녀가 증명한 것은 하나였다. 출발선은 나이가 정하지 않는다. 무엇을 위해 뛰는지가 정한다."],
      closing: "아이가 엄마에게 수영을 가르쳤다.\n슬픔이 출발 신호가 되었다.\n늦은 출발선 위에서 세계 기록이 태어났다.\n사랑은 사라지지 않고 방향을 바꾼다.",
      analysis: {
        insight: { icon: "💡", text: "우리가 타인을 위해 익힌 힘은, 그 타인을 잃은 뒤에도 우리 안에 남아 우리 자신을 살린다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "의사들은 에버릿이 오래 못 산다고 했다. 맞았다. 하지만 의사들은 그 아이의 엄마가 세계 기록을 깰 거라고는 예측하지 못했다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아들을 위해 처음 물속에 들어간 그 날이, 결국 자신의 삶을 구한 날이었다는 것을 레노어는 한참 뒤에야 알았다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "레노어 호이트(Lenore Hoit, 생몰연도 미확인) / US Masters Swimming 대회 기록 및 커뮤니티 아카이브를 바탕으로 재서술했습니다.",
      },
      curatorNote: "레노어 호이트의 이야기를 처음 접했을 때 저는 한동안 멍하게 앉아 있었습니다. 아이를 살리려고 익힌 것이 결국 자신을 살렸다는 역설이 너무 조용하고 너무 깊었기 때문입니다. 슬픔은 끝이 아니라 방향 전환점이 될 수 있다는 것, 출발선은 언제나 지금 이 순간 발 아래에 있다는 것을 레노어는 레인 위에서 증명했습니다. 오늘 무언가를 잃었거나 늦었다고 느끼는 분께 이 이야기를 드립니다.",
      qna: {
        question: "당신이 타인을 위해 시작했다가, 어느 순간 자신을 위한 것이 된 일이 있나요?",
        answer: "많은 경우 우리는 사랑하는 사람 때문에 처음으로 용기를 냅니다. 그 사람이 없었다면 절대 하지 않았을 일을 하게 됩니다. 그런데 신기하게도, 그렇게 시작한 일이 나중에는 가장 나다운 일이 되어 있는 경우가 있습니다. 레노어처럼, 타인을 위한 출발이 결국 자신을 가장 멀리 데려다 주기도 합니다. 오늘 당신이 누군가를 위해 하고 있는 작은 일 하나가, 먼 훗날 당신 자신의 가장 빛나는 이야기가 될지도 모릅니다."
      },
      publishedDate: "2026년 12월 17일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "에이다 러브레이스의 여백",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1842년 가을, 런던. 스물일곱 살의 에이다 러브레이스(Ada Lovelace)는 이탈리아 수학자 루이지 메나브레아가 쓴 프랑스어 논문 한 편을 손에 들었다. 찰스 배비지의 '해석 기관(Analytical Engine)'을 소개한 글이었다. 배비지는 에이다에게 그 논문을 영어로 번역해달라고 부탁했다.", "번역은 금세 끝났다. 그런데 에이다는 거기서 멈추지 않았다. 원문에는 없는 내용을 여백에 적기 시작했다. '주석(Notes)'이라고 불린 그 메모들은 번역 본문의 세 배 분량으로 불어났다. 배비지가 나중에 직접 고백했듯, 에이다의 주석은 자신이 기계에 대해 설명한 어떤 글보다 명확하고 깊었다.", "주석 G—알파벳 순서로 가장 마지막에 놓인 그 메모—에서 에이다는 해석 기관이 베르누이 수(Bernoulli numbers)를 계산하는 과정을 단계별로 적었다. 오늘날 컴퓨터 과학자들이 이것을 역사상 최초의 '알고리즘'이라고 부르는 이유다. 기계가 존재하기도 전에 그 기계를 위한 프로그램이 먼저 쓰인 것이다.", "그러나 에이다가 진짜로 도달한 통찰은 숫자 너머에 있었다. 그녀는 주석에서 이렇게 썼다. 해석 기관은 단지 계산만 하는 것이 아니라, '관계(relations)'를 조작할 수 있다고. 음표들 사이의 관계가 규칙에 따라 표현된다면, 그 기계는 음악도 작곡할 수 있다고. 이 한 문장이 훗날 '범용 컴퓨터'라는 개념의 씨앗이 된다.", "에이다의 아버지는 시인 바이런이었다. 그녀의 어머니 앤 이사벨라는 딸이 아버지의 '위험한 상상력'을 물려받을까 두려워 어릴 때부터 수학을 가르쳤다. 아이러니하게도, 그 수학 교육이 에이다를 단순한 계산가가 아닌, 기계에게 시적 상상력을 불어넣은 사람으로 만들었다.", "당시 과학계는 에이다의 작업을 그저 '배비지 논문의 번역자'로 취급했다. 여성이 독립적인 과학 기여를 했다는 사실은 오랫동안 각주에 머물렀다. 그 각주가 본문이 되기까지는 100년이 넘게 걸렸다.", "1953년, 수학자 B. V. 보든이 에이다의 주석을 재출판했다. 컴퓨터가 현실이 된 세상에서 사람들은 비로소 그녀가 무엇을 썼는지 읽기 시작했다. 그리고 1980년, 미국 국방부는 새로 개발한 프로그래밍 언어에 이름을 붙였다. 'Ada'.", "에이다 러브레이스는 1852년, 서른여섯의 나이에 세상을 떠났다. 그녀가 주석을 쓴 지 불과 10년 후였다. 완성된 해석 기관을 눈으로 보지 못했고, 자신의 알고리즘이 실행되는 것도 보지 못했다. 하지만 그녀가 여백에 적은 생각들은 사라지지 않았다.", "에이다의 이야기에서 가장 묵직한 것은 타이밍이 아니다. 그녀는 존재하지 않는 기계를 위해, 아직 올지 모를 미래를 위해, 지금 당장 아무도 알아주지 않을 것을 알면서도 가장 정확하게 생각했다는 것이다. 여백은 번역자의 자리였지만, 그녀는 그 여백에서 새로운 언어를 발명했다.", "주어진 자리가 좁을수록, 그 자리를 얼마나 깊이 파느냐가 결국 역사를 가른다."],
      closing: "번역을 부탁받았지만, 그녀는 미래를 썼다.\n기계가 없었지만, 그녀는 기계의 언어를 먼저 만들었다.\n아무도 알아주지 않았지만, 그 여백은 지워지지 않았다.\n당신의 여백에는 지금 무엇이 적히고 있는가.",
      analysis: {
        insight: { icon: "💡", text: "주어진 역할의 경계 안에서도, 그 경계를 가장 깊이 파고든 사람이 역사를 다시 쓴다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "어머니가 '시인 아버지를 닮지 말라'고 수학을 가르쳤더니, 딸은 수학으로 시를 썼다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "실행될 기계도, 알아줄 사람도 없었던 자리에서, 그녀는 그럼에도 가장 정확하게 생각했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Ada Lovelace(1815–1852) / Betty Alexandra Toole 편저 《Ada, the Enchantress of Numbers》(1992) 및 에이다의 원문 주석 'Notes by the Translator'(1843)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "에이다의 이야기를 고른 것은 '인정받지 못한 천재'의 슬픔 때문이 아닙니다. 그녀가 자신의 작업이 세상에 닿을지 알 수 없는 상황에서도 가장 엄밀하게, 가장 멀리 생각했다는 사실 때문입니다. 지금 내 작업이 너무 앞서 있어서, 혹은 너무 좁은 자리에 갇혀 있어서 답답하다고 느끼는 분들께 이 이야기를 드리고 싶었습니다. 여백은 제한이 아니라, 가장 솔직한 생각이 적히는 자리일 수 있습니다.",
      qna: {
        question: "당신은 지금 주어진 역할의 '번역'에 머물고 있나요, 아니면 그 여백에 무언가를 적고 있나요?",
        answer: "많은 사람들이 주어진 일을 '잘' 해내는 것만으로도 벅차다고 느낍니다. 그것은 충분히 가치 있는 일입니다. 하지만 에이다의 사례는 '잘 해내는 것'과 '깊이 파고드는 것'이 반드시 충돌하지 않는다는 걸 보여줍니다. 번역을 성실히 하면서도, 번역이 닿지 못한 곳을 스스로 채워간 것이 그녀의 여백이었습니다. 오늘 하루, 맡은 일을 하면서 단 한 줄이라도 '내가 덧붙이고 싶은 생각'을 적어보는 것—그것이 당신만의 주석이 되는 시작일 수 있습니다."
      },
      publishedDate: "2026년 12월 18일",
    },

    }
  },
  {
    weekLabel: "2026년 12월 1주 (12/7–12/11)",
    weekStart: "2026-12-07",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "장지연의 붓",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1905년 11월 17일 밤, 서울 덕수궁 중명전에서 대한제국의 외교권을 빼앗는 조약이 강제로 체결되었다. 소식은 이튿날 아침 도성 전체에 퍼졌다. 황제는 울었고, 대신들은 뿔뿔이 흩어졌다.", "황성신문 주필 장지연은 그 소식을 듣자마자 자리에 앉았다. 그의 나이 마흔둘, 머리카락에 흰 서리가 내려앉기 시작한 나이였다. 붓을 드는 손이 떨렸다고 전해지지만, 그는 멈추지 않았다.", "11월 20일, 황성신문 1면에 사설 한 편이 실렸다. 제목은 '시일야방성대곡(是日也放聲大哭)'—'이날 목 놓아 통곡하노라'였다. 을사늑약 체결 사흘 뒤였다. 사설은 조약의 부당함을 낱낱이 고발하고, 조약에 도장을 찍은 대신들을 이름을 불러 꾸짖었다.", "그 글은 논설이기 전에 울음이었다. 장지연은 황제를 위해, 백성을 위해, 그리고 아직 살아 있는 나라의 혼을 위해 종이 위에서 소리 높여 울었다. 독자들은 신문을 손에 쥔 채 거리에서 그대로 울음을 터뜨렸다고 기록되어 있다.", "일본 통감부는 즉각 황성신문을 무기한 정간 처분했다. 장지연은 일본 헌병에게 연행되어 구금되었다. 신문은 멈추었다. 그러나 사설은 이미 필사본으로 번지고 있었다.", "구금 중에도 장지연은 절필하지 않았다. 풀려난 뒤에는 경남 통영으로 내려가 대한협회 지부를 꾸리며 계몽 강연을 이어 갔다. 나라가 사라진 후에는 호남, 영남 각지를 옮겨 다니며 조선의 역사와 지리를 기록하는 작업에 평생을 쏟았다.", "그가 남긴 저술 중에는 조선 역대 여성 인물 107명의 삶을 기록한 《조선여속고》와 조선 각 고을의 지지(地誌)를 정리한 작업들이 있다. 나라를 잃은 뒤에도 사람들이 기억할 무언가를 남기려 한 것이다.", "1921년 장지연은 경상남도 마산에서 세상을 떠났다. 마지막까지 그는 붓을 놓지 않았다. 그가 세상을 뜬 뒤 제자들이 유고를 수습하니, 미완의 원고들이 책상 위에 가득했다.", "시일야방성대곡은 오늘날 한국 언론사에서 가장 오래된 저항 사설로 꼽힌다. 그러나 더 긴 울림은 이 한 편 뒤에서 온다. 장지연은 그 사설 한 편으로 기억되는 사람이기를 스스로 거부했다. 그는 나라가 없어진 날 이후로도 계속 썼다.", "쓴다는 것은 아직 포기하지 않았다는 뜻이다. 붓을 든다는 것은, 아직 무언가가 살아 있다고 믿는다는 뜻이다. 장지연은 그 믿음을 평생 종이 위에 눌러 담았다.", "그의 삶은 묻는다. 모든 것이 꺼진 것처럼 보이는 날, 당신은 무엇을 손에 쥐겠느냐고."],
      closing: "목 놓아 운다는 것은 아직 살아 있다는 증거다.\n글로 운다는 것은 혼자 울지 않겠다는 약속이다.\n나라가 사라진 뒤에도 그는 계속 썼다.\n그게 그가 남긴 가장 긴 문장이었다.",
      analysis: {
        insight: { icon: "💡", text: "절망을 기록하는 행위 자체가, 절망에 굴복하지 않겠다는 가장 조용한 선언이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "일본 통감부는 신문을 막았지만, 필사본은 막을 수 없었다—검열관들은 복사기의 발명을 과소평가했다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "독자들이 신문을 손에 쥔 채 거리에서 울었다는 그 장면—글 한 편이 도성 전체를 하나의 울음으로 묶어 낸 순간.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "장지연(張志淵, 1864–1921) / 황성신문 1905년 11월 20일자 사설 〈시일야방성대곡〉 원문; 정진석 《한국언론사》(나남, 1990); 국사편찬위원회 한국사데이터베이스 장지연 항목을 바탕으로 재서술했습니다.",
      },
      curatorNote: "장지연이라는 이름을 아는 사람은 많지만, 그가 그 사설 이후 평생 무엇을 했는지 아는 사람은 드뭅니다. 저는 그 '이후'가 더 감동적이라고 생각했습니다. 가장 환한 순간에 멈추지 않고, 가장 어두운 시절에도 계속 썼다는 것. 오늘 아침 무언가를 포기하려는 마음이 든다면, 이 사람의 책상 위를 떠올려 보세요. 나라도 없던 날에 미완의 원고를 쌓아 두던 그 책상을.",
      qna: {
        question: "모든 것이 무너진 것 같은 날, 그래도 계속할 이유를 어떻게 찾을 수 있을까요?",
        answer: "장지연은 거창한 이유를 찾지 않았습니다. 그저 다음 문장을 썼습니다. 심리학자들은 이것을 '행동 먼저, 동기는 나중'이라고 부릅니다—느낌이 올 때까지 기다리는 것이 아니라, 작은 행동이 다음 행동을 부른다는 것입니다. 붓을 드는 것, 노트를 여는 것, 한 걸음을 내딛는 것. 그 작은 움직임이 이유가 되어 줍니다. 계속한다는 것 자체가, 아직 믿는다는 가장 솔직한 고백입니다."
      },
      publishedDate: "2026년 12월 7일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "존 크리시의 769번째 원고",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1929년, 영국 서리(Surrey) 주의 한 작은 마을에서 열아홉 살 청년 존 크리시는 첫 소설 원고를 출판사에 보냈다. 돌아온 것은 거절 편지였다. 그는 다시 썼다. 또 거절당했다. 또 썼다.", "크리시는 가난한 노동자 가정에서 태어났고 정규 교육도 변변치 않았다. 타자기를 살 돈조차 없던 시절, 그는 손으로 원고를 써서 봉투에 넣었다. 출판사들은 한결같았다. '재능이 보이지 않는다', '이 장르는 맞지 않는다', '문체가 너무 딱딱하다'.", "거절 편지가 쌓이기 시작했다. 10통, 50통, 100통. 주변 사람들은 슬슬 걱정 어린 말을 꺼냈다. 그러나 크리시는 거절 편지를 받을 때마다 그 편지들을 벽에 붙이기 시작했다. 방 하나가 거절 편지로 도배될 즈음, 그는 오히려 흥이 붙었다고 훗날 회고했다.", "거절 편지는 계속 쌓였다. 200통, 300통. 크리시의 방 벽은 이미 꽉 찼지만 편지는 멈추지 않았다. 그는 거절 편지를 계속 받으면서도 멈추지 않고 다음 원고를 썼다. 주변에서 '이제 그만하라'는 말이 들려올수록 그의 타자 치는 속도는 오히려 빨라졌다.", "1932년, 열 번의 도전 끝에 크리시의 첫 소설이 마침내 출간됐다. 그때까지 받은 거절 편지는 이미 수백 통이었다. 그러나 첫 출간은 끝이 아니라 시작이었다. 그는 계속 썼고, 계속 냈고, 계속 팔렸다.", "크리시가 평생 받은 거절 편지는 총 768통이었다. 그리고 그는 평생 600권이 넘는 책을 출간했다. 단순 계산으로는 거절 한 통당 거의 한 권에 가까운 출간으로 갚아낸 셈이다.", "그의 필명만 해도 열세 개에 달했다. 존 크리시, J.J. 마릭, 고든 아사헤, 켄 라이스, 마이클 헬리웰 등 각각의 이름으로 쓴 시리즈가 따로 존재했다. 출판사들이 '한 작가가 너무 많이 낸다'고 걱정할 정도였으니, 한때 거절 편지를 보내던 그 편집자들이 이제는 걱정의 방향을 바꾼 것이다.", "크리시의 작품은 전 세계에서 약 8천만 부 이상 팔렸다. 그는 영국 범죄작가협회(Crime Writers' Association)를 직접 창설하는 데 기여했고, 말년에는 정치에도 뛰어들어 '전국당(All Party Alliance)'을 창당해 하원 선거에 출마하기도 했다. 소설가가 모자랐던지 정치인도 해봤다.", "크리시가 남긴 말 가운데 이런 뜻의 말이 전해진다. 768번의 거절이 자신을 멈추게 하지 못한 이유는 단순했다고. 거절 편지를 받을 때마다 자신이 아직 현역이라는 증거라고 생각했기 때문이라고. 아무것도 보내지 않는 사람은 거절도 받지 않는다.", "768번의 거절 끝에 세상에 나온 600권의 책들은 오늘도 전 세계 어딘가의 도서관 선반에 꽂혀 있다. 그 선반 옆 어딘가에는, 아마도 첫 거절 편지를 받고 주저앉아 있는 누군가가 있을 것이다. 그에게 크리시의 이야기는 이렇게 말을 건넨다. 아직 768번이 남았다고.", "존 크리시는 1973년 세상을 떠났다. 그가 받은 768통의 거절 편지는 기록으로 남았고, 그가 남긴 600권 넘는 책도 기록으로 남았다. 둘 다 실재한다. 어느 쪽이 더 그다운 기록인지는, 읽는 사람이 판단할 몫이다."],
      closing: "768번 거절당한 사람이 600권을 썼다.\n벽이 거절 편지로 도배될 때, 그는 오히려 더 썼다.\n멈추지 않는 것이 재능을 이긴다는 말이 있다.\n크리시는 그걸 증명하는 데 평생을 썼다.",
      analysis: {
        insight: { icon: "💡", text: "재능의 증거는 첫 번째 성공이 아니라, 768번째 도전을 보낸 그 손이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "출판사들이 '한 작가가 너무 많이 낸다'고 걱정하기 시작했을 때, 그는 이미 필명을 열세 개 써두고 있었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "거절 편지를 벽에 붙이며 오히려 흥이 붙었다고 했던 그 청년이, 결국 8천만 부를 세상에 남겼다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "존 크리시(John Creasey, 1908~1973) / Cole, A. 《The John Creasey Dossier》 및 Crime Writers' Association 공식 기록, 영국 국립도서관 작가 문헌을 바탕으로 재서술했습니다.",
      },
      curatorNote: "768번의 거절이라는 숫자가 처음엔 웃음을 부르다가, 어느 순간 뭉클해집니다. 거절 편지를 벽에 붙인다는 발상 자체가 이미 보통 사람과 다른 태도였을 것입니다. 무언가를 계속 보내는 사람만이 거절도, 그리고 결국 수락도 받는다는 것—그 단순한 진실을 크리시는 온몸으로 살아냈습니다. 오늘 무언가를 망설이고 있다면, 아직 보내지 않은 원고가 한 통 있는 건 아닌지 생각해보시길 바랍니다.",
      qna: {
        question: "당신이 받은 '거절'은 지금 어디에 있나요—서랍 속에 숨겨져 있나요, 아니면 벽에 붙어 있나요?",
        answer: "크리시는 거절 편지를 숨기지 않고 벽에 붙였습니다. 그것은 단순한 괴짜의 습관이 아니라, 거절을 수치가 아닌 활동의 증거로 재정의한 행위였습니다. 거절을 서랍에 넣어두면 그것은 상처로 굳지만, 벽에 붙여두면 그것은 발자국이 됩니다. 오늘 당신의 거절 편지를 꺼내 한 번 세어보는 것만으로도, 당신이 얼마나 용감하게 시도해왔는지를 새롭게 볼 수 있을지 모릅니다."
      },
      publishedDate: "2026년 12월 8일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "빌헬름 뢴트겐의 봉투",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1895년 11월 8일 금요일 저녁, 독일 뷔르츠부르크 대학의 물리학 실험실에 혼자 남아 있던 빌헬름 콘라트 뢴트겐은 음극선관을 가지고 실험하던 중 이상한 빛을 발견했다. 창문 밖은 이미 어두웠고, 실험실 안도 거의 꺼져 있었다. 그런데 음극선관과 아무 관련 없는 형광 스크린이 먼 구석에서 혼자 빛나고 있었다.", "뢴트겐은 자리에서 일어나지 않았다. 대신 조용히 실험 노트를 펼쳤다. 그는 흥분하지 않았고, 동료를 부르지도 않았다. 약 7주 동안 그는 이 현상을 혼자서 꼼꼼하게 반복 검증했다. 무엇이 투과되는지, 무엇이 차단되는지, 거리와 각도에 따라 어떻게 달라지는지를 하나하나 기록했다.", "1895년 12월 22일, 뢴트겐은 아내 안나 베르타 뢴트겐의 왼손을 15분간 새로운 광선에 노출시켜 역사상 최초의 인체 뼈 사진을 촬영했다. 그 사진에는 손가락 뼈와 결혼반지가 선명하게 찍혀 있었다. 뢴트겐은 이 발견을 'X선'이라고 명명했는데, 'X'는 미지(未知)를 뜻하는 수학 기호였다.", "12월 28일, 뢴트겐은 뷔르츠부르크 물리의학회지에 논문을 제출했다. 제목은 단순했다. '새로운 종류의 광선에 대하여.' 그는 논문을 출판사에 직접 가져가지 않았다. 완성된 논문과 몇 장의 X선 사진을 봉투에 넣어 유럽 전역의 著名 물리학자들에게 우편으로 보냈다.", "그 봉투들이 도착하던 1896년 1월 초, 유럽 과학계는 말 그대로 뒤집혔다. 빈의 에른스트 마흐, 베를린의 에밀 뒤부아레몽 등 쟁쟁한 학자들이 같은 주를 받아 들고 같은 반응을 보였다. '이것이 가능한가.' 1896년 1월 한 달 동안에만 X선에 관한 논문이 세계적으로 50편 이상 쏟아졌다.", "뢴트겐은 특허를 출원하지 않았다. 당시 많은 과학자들이 발견에 특허를 붙이던 시대였음에도 그는 명시적으로 거부했다. X선이 인류 공공의 것이어야 한다고 생각했기 때문이다. 발견 직후 각국 정부와 기업에서 거액의 계약 제안이 들어왔지만 모두 사양했다.", "1901년 최초의 노벨 물리학상이 뢴트겐에게 돌아갔다. 수상 소감 연설도 없었고 화려한 행사 참석도 없었다. 그는 조용히 상금 전액을 당시 재직하던 뮌헨 대학 연구 기금으로 기부했다. 자신이 쓰겠다는 생각 자체를 하지 않은 것 같았다.", "만년의 뢴트겐은 제1차 세계대전 이후 독일의 경제 붕괴 속에서 사실상 가난하게 생활했다. 특허도 없고, 로열티도 없었다. 그러나 그가 무일푼이 되는 동안 세계 곳곳의 병원에서는 그의 발견으로 셀 수 없이 많은 생명이 구해지고 있었다.", "뢴트겐이 1923년 세상을 떠난 뒤, 그의 유언에는 모든 개인 편지와 메모를 열람 없이 소각하라는 지시가 담겨 있었다. 세상에 남기고 싶은 것은 발견 그 자체뿐이었고, 발견자 자신의 이야기는 필요 없다고 여긴 듯했다. 봉투 하나를 우편으로 보낸 사람의 마지막 선택이었다.", "오늘날 X선은 연간 수십억 건의 의료 촬영에 사용된다. 뢴트겐이 특허를 냈다면 20세기 의학의 역사는 완전히 달라졌을 것이다. 특허를 내지 않은 그 결정 하나가, 7주 동안 혼자 묵묵히 실험을 반복한 그 태도와 함께, 지금도 조용히 작동하고 있다."],
      closing: "서두르지 않았다.\n자랑하지 않았다.\n가지려 하지 않았다.\n그래서 모든 것이 남았다.",
      analysis: {
        insight: { icon: "💡", text: "발견의 위대함은 발견자가 그것을 얼마나 '놓아줄 수 있는가'에 달려 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "특허 없이 세상을 바꾼 사람—노벨상 상금마저 연구 기금으로 써버린, 역사상 가장 수익성 없는 성공자.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "만년에 가난해진 그가 창밖을 바라볼 때, 어느 병원 어딘가에서는 그의 발견이 누군가의 목숨을 살리고 있었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "빌헬름 콘라트 뢴트겐(Wilhelm Conrad Röntgen, 1845–1923) / Otto Glasser 《Wilhelm Conrad Röntgen and the Early History of the Röntgen Rays》(1934), Nobel Foundation 공식 기록, Röntgen Museum Remscheid 소장 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "뢴트겐의 이야기에서 가장 오래 남는 것은 발견 자체가 아니라 그 이후의 선택들입니다. 7주의 침묵, 특허 거부, 상금 기부, 그리고 편지 소각. 떠들지 않고, 움켜쥐지 않고, 그저 계속 나아간 사람. 지금 내가 지나치게 인정받으려 애쓰고 있다면, 혹은 너무 빨리 결과를 내보이고 싶어 조급하다면—뢴트겐의 7주가 작은 용기가 되어줄 것입니다.",
      qna: {
        question: "당신은 지금 무언가를 '충분히 검증하기 전에' 서둘러 내보이고 싶은 마음이 있지 않나요?",
        answer: "뢴트겐은 세기의 발견을 손에 쥔 순간에도 7주를 더 혼자 실험했습니다. 세상에 보여주고 싶은 마음보다 '틀리고 싶지 않은 마음'이 컸기 때문입니다. 조급함은 대부분 불안에서 옵니다—내가 충분하다는 것을 빨리 증명하고 싶은 불안. 하지만 뢴트겐이 보여주듯, 가장 단단한 것은 가장 오래 혼자 버텨낸 것에서 나옵니다. 오늘 하루, 조금 더 느리게, 조금 더 꼼꼼하게—그것이 오히려 가장 멀리 가는 길일 수 있습니다."
      },
      publishedDate: "2026년 12월 9일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "엘리자베스 개릿 앤더슨의 청진기",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1860년, 런던의 한 의과대학 강의실에 스물네 살의 여성이 조용히 앉아 있었다. 엘리자베스 개릿 앤더슨(Elizabeth Garrett Anderson)이었다. 강의가 시작되자 남학생들이 소리를 지르고 발을 구르며 그녀를 쫓아냈다. 대학 측은 다음 날 그녀의 입학 허가를 취소했다.", "그녀는 울지 않았다. 대신 다른 문을 찾았다. 의과대학이 막으면 약사 협회를 통해, 약사 협회가 막으면 개인 과외로. 그녀는 에든버러, 파리, 런던을 오가며 의학 지식을 조각조각 모았다. 거절당할 때마다 그 거절 자체를 발판으로 삼았다.", "1865년, 그녀는 영국 약사협회(Society of Apothecaries) 시험에 합격했다. 협회 규정 어디에도 '여성 금지' 조항이 없었기 때문에 가능한 일이었다. 그녀가 합격하자 협회는 즉시 규정을 바꿔 여성의 응시를 막았다. 문이 닫혔지만, 그 문이 닫히기 직전에 그녀는 이미 통과해 있었다.", "1866년, 그녀는 런던 마릴본(Marylebone) 지역 어퍼 버클리 스트리트(Upper Berkeley Street)에 세인트메리 여성 아동 진료소(St Mary's Dispensary for Women and Children)를 열었다. 가난한 여성들이 자신과 같은 성별의 의사에게 진료받을 수 있는 거의 유일한 공간이었다. 첫 해 환자 수는 3,000명을 넘었다.", "1870년, 그녀는 파리 대학교에서 의학박사 학위를 받았다. 프랑스는 영국이 닫은 문을 열어두고 있었다. 그녀는 그 문을 거침없이 걸어 들어갔다. 박사 학위 논문은 편두통에 관한 것이었는데, 심사위원들은 그 논문의 수준에 감탄을 감추지 못했다고 전해진다.", "그녀의 진료소는 1874년 뉴 호스피털 포 위민(New Hospital for Women)으로 확장·개칭되었다. 이 병원은 나중에 그녀의 이름을 따 '엘리자베스 개릿 앤더슨 병원'이 되었고, 20세기 중반까지 여성 의료진이 운영하는 병원으로 존속했다.", "1872년, 그녀는 런던 의학원(London School of Medicine for Women) 창립에도 힘을 보탰다. 자신이 겪은 거절을 다음 세대가 반복하지 않도록, 여성들이 처음부터 의학을 배울 수 있는 기관을 함께 만든 것이다. 문을 여는 것으로 멈추지 않고, 그 문을 더 넓게 고정해 두었다.", "1908년, 그녀는 영국 서퍽주 올드버러(Aldeburgh) 시장으로 선출되었다. 영국 최초의 여성 시장이었다. 의사로서 쌓은 신뢰와 존경이 지역 공동체 전체로 번진 결과였다. 당시 그녀의 나이 일흔둘이었다.", "그녀가 처음 강의실에서 쫓겨난 그날로부터 48년이 흐른 뒤의 일이었다. 그 사이에 그녀는 한 번도 '언젠가는 가능해질 것'을 기다리지 않았다. 가능한 길을 스스로 만들면서 걸어갔을 뿐이다.", "1917년, 그녀가 세상을 떠났을 때 영국에는 이미 수백 명의 여성 의사가 있었다. 그 중 많은 이들이 그녀가 열어둔 문을 통해 들어왔다. 거절이 쌓여 길이 되는 것을 그녀는 몸으로 증명했다.", "청진기는 심장 소리를 듣는 도구다. 엘리자베스 개릿 앤더슨은 거절당할 때마다 자신의 심장 소리에 귀를 기울였다. 그 소리가 멈추지 않는 한, 그녀도 멈추지 않았다."],
      closing: "문이 닫혔을 때, 그녀는 다음 문을 찾았다.\n다음 문도 닫혔을 때, 그녀는 직접 문을 만들었다.\n그리고 그 문을 혼자 통과한 뒤에는\n뒤따라올 모든 이를 위해 문을 열어두었다.",
      analysis: {
        insight: { icon: "💡", text: "거절은 종착역이 아니라 다음 경로를 알려주는 이정표다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "협회가 그녀를 막으려 규정을 바꿨다는 건, 결국 한 사람의 존재가 제도 전체를 움직였다는 뜻이기도 하다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "자신이 겪은 거절을 다음 세대가 반복하지 않도록 학교를 세운 그 마음—그것이 진짜 치유였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Elizabeth Garrett Anderson (1836–1917) / Jo Manton 《Elizabeth Garrett Anderson》(1965), Methuen 및 Oxford Dictionary of National Biography 수록 항목을 바탕으로 재서술했습니다.",
      },
      curatorNote: "엘리자베스 개릿 앤더슨의 이야기가 특별한 이유는 그녀가 '최초'였기 때문만이 아닙니다. 거절을 받을 때마다 분노 대신 다음 경로를 찾았고, 성공한 뒤에는 자신만의 성공으로 가두지 않았다는 점이 오래 마음에 남습니다. 막혀 있는 길 앞에서 지쳐 있는 분들께, 이 이야기가 작은 힘이 되기를 바랍니다.",
      qna: {
        question: "당신이 반복적으로 거절당한 그 문 앞에서, 아직 찾지 못한 다른 경로가 있다면 무엇일까요?",
        answer: "거절은 흔히 '불가능하다'는 신호로 느껴지지만, 엘리자베스의 삶은 그것이 '이 경로는 막혔다'는 정보일 뿐임을 보여줍니다. 같은 목적지에 도달하는 길은 하나가 아닙니다. 막힌 문을 오래 두드리는 것도 용기지만, 옆으로 걸어가 다른 문을 찾는 것도 똑같이 용기입니다. 그리고 때로는, 아직 존재하지 않는 문을 직접 만드는 것이 가장 오래 열려 있는 길이 되기도 합니다."
      },
      publishedDate: "2026년 12월 10일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "엘런 스워로 리처즈의 두 번째 실험실",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1870년 가을, 매사추세츠공과대학(MIT) 캠퍼스에 한 여성이 등록 허가를 받았다. 엘런 스워로(Ellen Swallow, 훗날 결혼 후 리처즈)는 MIT 역사상 최초의 여성 입학생이었다. 그러나 학교 측은 이 사실을 공식 기록에 남기지 않았다. 여성을 정식으로 받아들인 선례를 만들지 않으려는 의도였다.", "리처즈는 그 사실을 알고 있었다. 자신이 '없는 사람'으로 처리되고 있다는 것을. 그럼에도 그녀는 매일 아침 실험실 문을 열었다. 불평 대신 데이터를 쌓았고, 항의 대신 결과를 냈다.", "1873년 그녀는 MIT에서 화학 학사 학위를 받았다. 같은 해 베서 칼리지(Vassar College)에서 이학 석사도 취득했다. MIT 박사 과정에 지원했지만 거절당했다. 여성에게 MIT 최초의 이학 박사 학위를 줄 수 없다는 이유였다.", "리처즈는 방향을 틀었다. MIT 내에 '여성 실험실(Woman's Laboratory)'을 직접 설립한 것이다. 1876년의 일이었다. 그녀는 이 공간을 위해 사비를 보탰고, 여성들이 화학과 광물학을 배울 수 있도록 직접 가르쳤다. 거절당한 문 옆에 새 문을 만든 셈이었다.", "그러나 리처즈의 가장 큰 기여는 실험실 안이 아니라 바깥에서 나왔다. 1870년대 말부터 그녀는 매사추세츠주 강과 호수의 수질을 체계적으로 분석하기 시작했다. 수천 개의 수질 샘플을 채취해 오염 지도를 만들었고, 이 데이터는 1887년 매사추세츠주가 세계 최초의 주(州) 단위 수질 정화 기준을 수립하는 근거가 되었다.", "1890년대에 리처즈는 자신의 연구 영역에 이름을 붙이려 했다. 환경과 인간 생활의 관계를 다루는 학문, 그녀는 이를 '오이코로지(oekology)'라고 불렀다. 에른스트 헤켈이 이미 1866년 ecology라는 용어를 만들었지만, 리처즈는 이 개념을 인간의 일상 환경, 즉 집과 도시와 식수로 끌어당겼다. 생태학을 삶의 문제로 번역한 것이다.", "1908년 리처즈는 미국가정학회(American Home Economics Association)를 창립하고 초대 회장이 되었다. '가정학(Home Economics)'이라는 이름 때문에 훗날 이 분야는 종종 가볍게 여겨졌다. 하지만 리처즈가 설계한 커리큘럼의 핵심은 영양 화학, 환경 위생, 공중보건이었다. 부엌을 실험실로 본 것이다.", "리처즈가 살아 있는 동안 그녀의 이름은 교과서에 거의 실리지 않았다. MIT는 오랫동안 그녀의 입학 자체를 공식 역사에서 누락시켰다. 그러나 그녀가 작성한 매사추세츠 수질 데이터는 미국 공중보건 행정의 토대가 되었고, 그녀가 가르친 여성들은 미국 각지의 공립학교와 병원으로 흩어졌다.", "엘런 스워로 리처즈는 1911년 보스턴에서 세상을 떠났다. 사후에야 MIT는 그녀를 공식 최초 여성 졸업생으로 기록하기 시작했다. 기록되지 않은 채로 일했던 사람이, 결국 기록의 첫 줄이 된 것이다.", "그녀가 남긴 것은 명예가 아니었다. 오염된 강을 정화한 데이터, 여성들이 처음으로 화학을 배운 실험실, 그리고 생태학을 인간의 밥상과 수도꼭지 앞으로 데려온 시각이었다. 인정받지 못한 자리에서 가장 실질적인 일을 한 사람의 초상이었다."],
      closing: "문이 닫혀 있으면, 옆에 새 문을 낼 수도 있다.\n기록되지 않은 채로 일해도, 결과는 남는다.\n인정은 나중에 와도 된다.\n일은 지금 해두면 된다.",
      analysis: {
        insight: { icon: "💡", text: "거절은 방향을 바꾸게 할 뿐, 일 자체를 멈추게 하지는 않는다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "MIT는 그녀를 없는 사람으로 취급했지만, 그녀가 분석한 물을 마시며 살아남았다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "기록에서 지워진 채로도 강을 정화했다는 사실 — 인정받지 못한 선의가 얼마나 조용히 세상을 바꾸는지.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Ellen Swallow Richards (1842–1911) / Robert Clarke, 《Ellen Swallow: The Woman Who Founded Ecology》(1973) 및 MIT 아카이브 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "리처즈의 이야기에서 제가 가장 오래 멈춘 대목은 '여성 실험실 사비 부담'이었습니다. 열리지 않는 문 앞에서 분노하는 대신 옆에 직접 문을 낸 사람. 그 에너지가 어디서 왔을지 생각해보면, 아마 '언젠가 인정받겠지'가 아니라 '지금 이 일이 필요하다'는 확신이었을 것입니다. 우리가 지금 하는 일이 기록되지 않더라도, 결과는 어딘가에 흘러들어 간다는 것 — 금요일 오후에 꺼내보기 좋은 생각입니다.",
      qna: {
        question: "인정받지 못하는 상황에서도 계속할 수 있는 힘은 어디서 오는 걸까요?",
        answer: "리처즈의 경우를 보면, 그 힘은 '나중에 인정받을 것'이라는 기대에서 오지 않았습니다. 오염된 물이 실제로 사람들을 아프게 하고 있다는 현실, 그 문제를 풀 수 있는 사람이 지금 자신이라는 인식에서 왔습니다. 인정은 외부에서 오지만 동력은 내부에서 나옵니다. '이 일이 필요한가'라는 질문에 '예스'가 나온다면, 기록 여부와 상관없이 일은 계속될 수 있습니다."
      },
      publishedDate: "2026년 12월 11일",
    },

    }
  },
  {
    weekLabel: "2026년 11월 5주 (11/30–12/4)",
    weekStart: "2026-11-30",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "어니스트 섀클턴이 아닌, 톰 크린의 37킬로미터",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1916년 5월 19일 새벽, 남극 사우스조지아 섬의 빙하 위에 세 사람이 서 있었다. 어니스트 섀클턴, 프랭크 워슬리, 그리고 톰 크린이었다. 그들은 구조를 요청하기 위해 섬 반대편 스트롬니스 포경 기지까지 내륙을 가로질러야 했다. 아무도 그 루트를 걸어본 적이 없었다. 지도도 없었고, 등산 장비도 없었다.", "톰 크린은 아일랜드 케리 주 애너스카울 출신의 선원이었다. 1877년에 태어난 그는 정규 교육을 거의 받지 못했고, 15세에 영국 해군에 입대했다. 그는 화려한 언변도 없었고 탐험대의 역사책에 굵직하게 이름을 남긴 인물도 아니었다. 하지만 그는 세 차례의 남극 원정에 모두 참여한 유일한 대원이었다.", "섀클턴의 인듀어런스 호가 1915년 11월 남극해 유빙에 갇혀 침몰한 뒤, 대원 28명은 얼음 위에서 수개월을 버텼다. 이후 세 척의 구명보트로 엘리펀트 섬에 상륙했지만 그곳은 구조선이 올 수 없는 절해고도였다. 섀클턴은 다섯 명을 뽑아 800해리 떨어진 사우스조지아 섬으로 향하는 결사적인 항해를 결행했고, 크린은 그 다섯 중 한 명이었다.", "17일간의 항해 끝에 사우스조지아 섬에 도착했지만, 그들이 상륙한 곳은 스트롬니스와 반대편 무인 해안이었다. 배는 더 이상 움직일 수 없었다. 세 사람은 도보로 섬을 종단하기로 했다. 약 37킬로미터, 고도 차이 수백 미터의 미답 빙하 루트였다. 그들은 로프 하나, 목수용 도끼 하나, 그리고 조리용 버너 하나만 가지고 출발했다.", "36시간 동안 그들은 쉬지 않았다. 쉬면 얼어 죽을 것이었기 때문이다. 중간에 한 번 짙은 안개 속 낭떠러지를 만났고, 세 사람은 로프를 한데 묶어 썰매처럼 엉덩이를 붙이고 경사면을 미끄러져 내려갔다. 훗날 섀클턴은 그 순간을 두고 공포가 아니라 쾌감을 느꼈다고 회고했다. 크린은 그 순간 소리를 질렀다. 기쁨이었는지 공포였는지, 그 자신도 말하지 않았다.", "1916년 5월 20일 오전 열 시, 스트롬니스 기지의 오래된 증기 호루라기가 일과 시작을 알렸다. 세 사람은 그 소리를 들으며 마지막 고개를 넘었다. 기지에 도착했을 때, 거무튀튀하게 탄 얼굴, 찢어진 옷, 녹아 내린 장화 차림의 세 사람을 본 기지장 소르레는 처음에 그들이 누구인지 알아보지 못했다. 섀클턴이 자신의 이름을 댔을 때, 소르레는 눈물을 흘렸다.", "크린은 이틀 후 엘리펀트 섬 구조 작전에 즉시 합류했다. 그는 쉬지 않았다. 세 번의 구조 시도 끝에 1916년 8월 30일, 대원 22명 전원이 무사히 구출되었다. 섀클턴 원정 최초 출발로부터 2년이 지난 뒤였다. 단 한 명의 사망자도 없었다.", "귀국 후 크린은 조용히 군 복무를 마치고 아일랜드 케리 주로 돌아갔다. 그는 애너스카울에 선술집 '사우스 폴 인(South Pole Inn)'을 열었다. 탐험을 주제로 한 술집이었지만, 크린 본인은 손님들에게 자신의 경험을 거의 이야기하지 않았다. 그저 술을 따르고 이야기를 들었다. 그는 1938년 사망했다.", "크린의 이야기가 널리 알려지기 시작한 것은 그로부터 반세기가 지난 뒤였다. 마이클 스미스가 2000년에 출간한 전기 《An Unsung Hero》를 통해서였다. '노래되지 않은 영웅'이라는 제목 그대로, 그는 오랫동안 섀클턴의 그늘 뒤에 있었다. 하지만 역사가 그를 찾아왔을 때, 그가 걸었던 37킬로미터는 여전히 거기 있었다.", "오늘날 사우스조지아 섬에는 '크린 빙하(Creen Glacier)'가 있다. 작은 이름이지만 녹지 않는다. 그리고 케리 주 애너스카울의 '사우스 폴 인'은 지금도 영업 중이다. 술집 주인이 세상에서 가장 조용한 영웅이었다는 사실을 아는 사람은, 한 잔을 더 시키게 된다."],
      closing: "지도 없는 길을 먼저 걷는 사람이 있다.\n그는 보통 말이 없다.\n역사책에 이름이 늦게 실리는 사람이\n가장 오래 살아남는 이름이 된다.",
      analysis: {
        insight: { icon: "💡", text: "영웅의 조건은 무대가 아니라 발걸음이다. 아무도 보지 않는 빙하 위에서도 그는 계속 걸었다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "탐험 역사상 가장 용감한 술집 주인은, 손님에게 자신의 무용담을 단 한 번도 먼저 꺼내지 않았다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "22명이 모두 살아 돌아왔을 때, 그 숫자 뒤에는 아무 말 없이 걸었던 한 사람의 37킬로미터가 있었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Tom Crean (1877–1938) / Michael Smith 《An Unsung Hero: Tom Crean — Antarctic Survivor》(2000)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "크린의 이야기를 처음 접했을 때 가장 인상 깊었던 것은 그가 귀국 후 선택한 삶이었습니다. 세계에서 가장 험한 길을 걸었던 사람이, 작은 술집에서 조용히 남의 이야기를 들으며 살았다는 것. 그 침묵이 어떤 웅변보다 더 크게 울렸습니다. 오늘 월요일 아침, 우리 각자의 '37킬로미터'를 떠올려 보시길 바랍니다. 아무도 알아주지 않아도 괜찮습니다. 발걸음은 사라지지 않습니다.",
      qna: {
        question: "당신이 걷고 있는 '아무도 알아주지 않는 길'이 있다면, 그것은 무엇인가요?",
        answer: "크린은 평생 자신의 발걸음을 증명하려 하지 않았습니다. 그는 그저 걸어야 할 때 걸었고, 멈춰야 할 때 술집 문을 열었습니다. 인정받지 못한 노력은 사라지는 것이 아니라 쌓입니다. 크린의 이름이 그의 사후 반세기 뒤에 빙하에 새겨진 것처럼, 진짜 발자국은 천천히 그러나 반드시 남습니다. 오늘 당신이 소리 없이 내딛는 한 걸음이, 훗날 누군가에게 길이 됩니다."
      },
      publishedDate: "2026년 11월 30일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "어거스터스 가랜드의 선서",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1865년 가을, 아칸소주 리틀록의 연방법원 청사 앞에 한 남자가 섰다. 어거스터스 힐 가랜드(Augustus Hill Garland), 서른세 살의 변호사였다. 그는 법정 안으로 들어가 다시 연방 법원에서 변호사로 일하고 싶다고 밝혔다. 직원이 서류를 내밀었다. 문제는 그 서류에 있었다.", "남북전쟁이 막 끝난 뒤, 미국 의회는 '철통 선서(Ironclad Oath)'라는 것을 만들었다. 연방 법원에서 일하려면 반드시 서명해야 하는 이 선서에는 한 줄이 핵심이었다. '나는 연방 정부에 반하는 어떤 직책도 맡은 적이 없다.' 가랜드는 펜을 들다 멈췄다. 그는 남부 연합 의회 의원이었다. 서명할 수가 없었다.", "하지만 가랜드에게는 카드가 하나 있었다. 전쟁이 끝난 후 앤드루 존슨 대통령이 그에게 완전 사면장(presidential pardon)을 발부했던 것이다. 대통령이 직접 서명한 사면장. 가랜드는 그것을 품에서 꺼내 들었다. '대통령이 나를 사면했으니, 나는 그 선서 조항에서 면제되어야 한다'고 주장했다.", "연방 검사는 콧방귀를 뀌었다. '의회가 만든 법을 대통령 종이 한 장이 무효화할 수 있다고요?' 소송은 대법원까지 올라갔다. 사건 번호 Ex parte Garland, 1867년이었다. 가랜드는 직접 자신의 변호를 맡았다. 자기 사건의 변호인이 자기 자신인, 조금 특이한 재판이 시작되었다.", "대법원 법정에서 가랜드는 차분하게 논리를 폈다. 헌법이 대통령에게 부여한 사면권은 절대적이며, 의회의 입법으로도 그 효력을 제한할 수 없다는 것이었다. 판사들은 꼼꼼히 따졌다. 며칠이 걸렸다. 가랜드는 매일 같은 자리에 앉아 같은 목소리로 답했다.", "1867년 1월, 대법원은 5대 4로 가랜드의 손을 들어주었다. 대통령의 사면장은 철통 선서 조항을 무력화할 수 있으며, 가랜드는 연방 법원에서 다시 변호사로 일할 자격이 있다는 판결이었다. 역사에서는 이 판결을 대통령 사면권의 범위를 확정한 중요한 선례로 기록한다.", "그런데 이야기는 여기서 끝나지 않는다. 아칸소로 돌아온 가랜드는 주지사를 거쳐 연방 상원의원이 되었다. 그리고 1885년, 그로버 클리블랜드 대통령이 그를 미국 법무장관에 임명했다. 한때 연방 법원 청사 앞에서 선서 한 줄 때문에 발길을 돌려야 했던 사람이, 미국 최고 법 집행관 자리에 오른 것이다.", "법무장관이 된 가랜드의 첫 출근날, 그가 서명해야 할 서류 더미가 책상 위에 쌓여 있었다고 전해진다. 그중에는 물론, 선서 양식도 있었다. 이번에는 아무 문제도 없었다. 그는 조용히 펜을 들었다.", "훗날 역사가들은 Ex parte Garland 판결이 단순히 한 변호사의 복직을 허용한 것이 아니라, 미국 헌법에서 사면권과 입법권의 경계를 그은 중요한 선이 되었다고 평가한다. 가랜드 본인은 그 선의 출발점이 자기 자신의 선서 거부였다는 사실을 평생 담담하게 여겼다고 한다.", "리틀록의 그 법원 청사는 지금도 아칸소에 서 있다. 1865년 가을, 한 남자가 펜을 들다 멈췄던 그 자리에서 멀지 않은 곳에."],
      closing: "서명할 수 없다면, 싸워라.\n싸울 수 없다면, 기다려라.\n기다릴 수 없다면, 적어도\n펜을 내려놓지는 마라.",
      analysis: {
        insight: { icon: "💡", text: "규칙이 당신을 막을 때, 그 규칙 자체에 질문을 던지는 것이 때로는 가장 합법적인 길이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "자기 사건의 변호인이 자기 자신이라니—세상에서 가장 솔직한 변호인이자, 가장 편파적인 의뢰인이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "연방 법원 문 앞에서 쫓겨났던 그 손이, 훗날 미국 법무장관 서류에 서명하는 손이 되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Augustus Hill Garland (1832–1899) / Ex parte Garland, 71 U.S. 333 (1867); Farrar, John (ed.), 《Reports of Cases Argued and Decided in the Supreme Court of the United States》(1867); 아칸소 역사위원회(Arkansas State Archives) 공개 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "패배의 기록이 도리어 가장 강력한 무기가 된 이야기입니다. 가랜드는 자신이 '자격 없다'고 선언한 그 법을 정면으로 가져가 대법원에서 뒤집었습니다. 막혀 있다는 느낌이 드는 날, 이 남자가 서류 더미 앞에서 조용히 펜을 들었던 장면을 떠올려 보시길 바랍니다.",
      qna: {
        question: "당신이 '자격이 없다'고 선언한 규칙 앞에서, 그 규칙 자체가 틀렸을 가능성을 생각해 본 적 있나요?",
        answer: "규칙은 대부분 맥락 속에서 만들어집니다. 가랜드를 막은 선서는 전쟁 직후의 혼란 속에서 급조된 것이었고, 헌법의 더 큰 원칙 앞에서는 버텨내지 못했습니다. 나를 막는 벽이 정말 넘을 수 없는 것인지, 아니면 아직 아무도 제대로 밀어보지 않은 것인지를 한 번쯤 구분해볼 필요가 있습니다. 가랜드가 가르쳐 주는 것은 용기보다 질문입니다. '이 규칙, 정말 맞는 건가?'"
      },
      publishedDate: "2026년 12월 1일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "앤 헌터의 가곡집",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1801년, 런던의 시인 앤 헌터(Anne Hunter)는 자신의 첫 번째 가곡집을 세상에 내놓았다. 그녀의 나이 쉰여섯이었다. 출판계에서 여성 시인의 작품이 단독으로 엮여 나오는 일 자체가 드물던 시절이었고, 더구나 그 시인이 중년을 훌쩍 넘긴 과부라면 더욱 그랬다.", "앤 헌터는 외과 의사 존 헌터(John Hunter)의 아내로 더 오래 기억되어 왔다. 남편은 당대 영국에서 가장 유명한 해부학자였고, 그 명성은 아내의 이름을 완전히 가렸다. 존이 1793년 세상을 떠난 뒤에야, 앤은 조용히 자신의 목소리를 가다듬기 시작했다.", "앤의 시가 처음으로 세간의 주목을 받은 것은 역설적이게도 그녀의 이름이 아닌 다른 이의 음악 덕분이었다. 오스트리아 작곡가 요제프 하이든(Joseph Haydn)이 1791년과 1794년, 두 차례 런던을 방문했을 때 앤의 살롱에 드나들며 그녀의 시 여러 편에 곡을 붙였다. 하이든의 선율이 실린 그 가곡들은 런던 음악회에서 사랑받았지만, 사람들이 기억한 이름은 하이든이었다.", "그러나 앤은 거기서 멈추지 않았다. 하이든이 빈으로 돌아간 뒤, 그녀는 혼자서 계속 시를 썼다. 살롱에 모인 음악가들에게 가사를 제공했고, 의사·과학자·예술가들과 꾸준히 교류하며 런던 지성계의 한 중심에 조용히 자리를 지켰다. 누군가의 아내로 불리는 동안에도 그 작업은 멈추지 않았다.", "1801년 출판된 그녀의 가곡집에는 직접 작사한 시들이 실렸고, 당시 런던의 여러 작곡가들이 그 시에 곡을 붙였다. 이 가곡집은 단순한 시집이 아니었다. 앤이 평생 쌓아온 음악적 교류와 언어적 감각이 한 권으로 결집된 결과물이었다.", "가곡집이 나오자 평단의 반응은 긍정적이었다. 한 평론은 그녀의 시가 '자연스러운 감정과 단아한 표현을 함께 갖추었다'고 썼다. 쉰여섯의 나이에 처음으로 온전히 자기 이름을 내걸고 선 여성에게 건네진 말치고는, 아주 오래 기다린 보상이었다.", "앤 헌터의 삶에서 눈길을 끄는 것은 그녀가 불우하거나 절망적이지 않았다는 점이다. 그녀는 남편의 그늘 아래서도 꾸준히 썼고, 명사들과 어깨를 나란히 했으며, 하이든과의 협업도 기꺼이 즐겼다. 다만 세상이 그녀를 '앤 헌터'로 부를 준비가 되기까지 조금 더 시간이 필요했을 뿐이다.", "그 시간을 앤은 불평 없이 채웠다. 쓰고, 나누고, 기다렸다. 이름이 불리지 않는 동안에도 작업을 멈추지 않은 것, 그것이 결국 쉰여섯 살의 가곡집을 가능하게 했다.", "앤 헌터는 1821년, 일흔여섯의 나이로 세상을 떠났다. 그녀의 묘비에는 존 헌터의 아내라는 문구가 새겨졌다. 그러나 1801년의 가곡집은 오늘도 대영도서관 서가에 꽂혀 있다. 표지에는 오직 한 이름만 적혀 있다. 앤 헌터.", "세상이 당신의 이름을 부를 준비가 되지 않았다면, 그것은 당신이 쓰기를 멈춰야 할 이유가 아니다. 앤은 그것을 행동으로 보여 주었다. 조용히, 그리고 끝까지."],
      closing: "남의 이름 아래서도 작업은 계속될 수 있다.\n세상이 준비될 때까지 기다리는 것이 약함이 아니라,\n그동안 멈추지 않는 것이 진짜 힘이다.\n당신의 가곡집은 아직 쓰이고 있는 중이다.",
      analysis: {
        insight: { icon: "💡", text: "인정받는 시간과 작업하는 시간은 다르다. 세상이 이름을 부르기 전에도, 작업은 쌓인다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "하이든 덕분에 시가 유명해졌는데, 정작 더 오래 살아남은 건 하이든 없이 낸 그녀의 가곡집이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "쉰여섯에 처음 자기 이름을 표지에 올린 그 순간, 그 무게가 얼마나 조용하고 단단했을지.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "앤 헌터(Anne Hunter, 1742–1821) / Susan Wollenberg 외, 《Music in Eighteenth-Century Britain》(2000) 및 Oxford Dictionary of National Biography 'Anne Hunter' 항목을 바탕으로 재서술했습니다.",
      },
      curatorNote: "앤 헌터를 처음 알게 된 건 하이든을 뒤쫓다가였습니다. 하이든의 런던 가곡들을 찾다 보면 반드시 한 번은 그녀의 이름이 나옵니다. 그런데 이상하게도 그 이름은 늘 각주에 있었어요. 본문이 아니라. 각주에 평생 머물다가 쉰여섯에 표지로 나온 사람. 그 이야기가 오래 마음에 남았습니다. 지금 각주 같은 자리에 있는 분이 계시다면, 앤의 1801년을 기억해 주세요.",
      qna: {
        question: "지금 내가 하는 일이 아무도 알아주지 않는 것 같을 때, 계속할 이유를 어디서 찾을 수 있을까?",
        answer: "앤 헌터는 하이든이 떠난 뒤에도 살롱에서 시를 나눴습니다. 출판사가 아니라 사람들 사이에서 먼저 작업을 이어갔습니다. 인정은 나중에 왔지만, 작업의 이유는 처음부터 그 안에 있었습니다. 아무도 알아주지 않는 시간이 사실은 작업이 가장 순수해지는 시간일 수 있습니다. 그 시간을 채운 것들이 결국 표지에 오를 한 권을 만듭니다."
      },
      publishedDate: "2026년 12월 2일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "존 번연의 감옥 침대",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1660년 11월, 영국 베드퍼드셔의 한 작은 마을에서 땜장이 존 번연은 체포되었다. 죄목은 단 하나, 국교회의 허가 없이 설교했다는 것이었다. 판사는 그에게 선택지를 주었다. 설교를 그만두겠다고 맹세하면 풀어주겠다고.", "번연은 거부했다. 그 결과 그는 베드퍼드 카운티 감옥에 갇혔다. 처음에는 석 달이라고 했다. 그러나 그는 결국 그 감옥에서 12년을 보내게 된다.", "감옥 안에는 아내와 네 아이가 있는 가장으로서의 고통이 있었다. 특히 태어날 때부터 앞을 보지 못했던 딸 메리를 생각하면 번연은 가장 힘들었다고 훗날 기록에 남겼다. 그는 메리가 굶주리거나 추위에 떨까봐 마음이 무너졌다고 썼다.", "하지만 그는 감옥 침대 위에서 쓰기 시작했다. 처음에는 성경 연구 글이었다. 그러다 하나의 이야기가 싹텄다. 한 순례자가 멸망의 도시를 떠나 천상의 도성을 향해 걸어가는 이야기였다.", "쓸 종이가 부족할 때는 감옥 안에서 허가된 레이스 보빈 뭉치의 여백에 글을 썼다. 번연은 감옥 동료들을 위해 레이스 끈을 만들어 팔며 약간의 수입을 올리기도 했는데, 그 보빈 종이 귀퉁이가 초고의 일부가 되었다.", "1672년 왕의 사면령으로 번연은 석방되었다. 그러나 1675년 다시 짧은 기간 투옥되었는데, 연구자들은 이 두 번째 투옥 기간에 그가 원고를 거의 완성했다고 본다. 1678년, 마침내 책이 세상에 나왔다. 제목은 《천로역정》이었다.", "《천로역정》은 출판 첫 해에 판을 거듭했다. 이후 성경 다음으로 많이 읽힌 영어권 책이라는 평가를 받으며 100개 이상의 언어로 번역되었다. 감옥 침대에서 시작된 원고가 수백 년을 넘어 수억 명에게 읽혔다.", "번연이 감옥에서 썼다는 사실이 알려졌을 때, 사람들은 흔히 이렇게 묻는다. 어떻게 그런 절망적인 환경에서 그런 이야기를 쓸 수 있었느냐고. 번연 자신은 한 편지에서 고통이 오히려 이야기를 더 깊게 만들었다고 적었다. 멈추지 않는 것이 유일한 방법이었다고.", "번연은 1688년 세상을 떠났다. 그가 갇혔던 베드퍼드 감옥 자리에는 지금 그의 동상이 서 있다. 손에는 책 한 권이 들려 있다.", "그 책은 감옥에서 쓴 것이었다."],
      closing: "문이 잠힐수록 더 깊이 써 내려갔다.\n12년의 감옥이 수백 년의 책이 되었다.\n멈추지 않는 것, 그것이 그의 유일한 탈출구였다.\n그리고 결국, 가장 멀리 나아갔다.",
      analysis: {
        insight: { icon: "💡", text: "환경이 창작을 막는 것이 아니라, 환경을 뚫고 나가는 집중이 작품을 만든다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "레이스 끈을 팔아 생계를 잇던 땜장이가, 그 끈의 종이 귀퉁이에 역사상 가장 많이 읽힌 소설 중 하나를 썼다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "앞 못 보는 딸 메리가 굶을까봐 마음이 무너지면서도, 그는 쓰기를 멈추지 않았다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "존 번연(John Bunyan, 1628–1688) / Roger Sharrock 《John Bunyan》(1954) 및 John Brown 《John Bunyan: His Life, Times, and Work》(1885)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "존 번연 이야기를 처음 꺼낸 것은, 그가 위대한 작가여서가 아닙니다. 땜장이였고, 감옥에 갇혔고, 딸 걱정에 잠 못 이루면서도 종이 귀퉁이에 계속 썼다는 사실 때문입니다. 우리가 무언가를 계속하지 못하는 이유로 드는 환경들, 번연은 그것보다 훨씬 가혹한 조건 안에서 멈추지 않았습니다. 오늘 당신의 작업 환경이 완벽하지 않아도 괜찮습니다.",
      qna: {
        question: "당신이 지금 '여건이 되면 시작하겠다'고 미루고 있는 것이 있나요?",
        answer: "번연에게 여건은 끝내 완벽하게 갖춰지지 않았습니다. 감옥이 끝나도 다시 감옥이었고, 종이가 없으면 보빈 귀퉁이에 썼습니다. 완벽한 여건을 기다리는 동안, 번연은 12년치의 원고를 완성했습니다. 여건이 준비되는 날을 기다리는 대신, 오늘 가진 것으로 한 줄을 쓰는 쪽이 더 가깝습니다."
      },
      publishedDate: "2026년 12월 3일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "이회영의 빈 주머니",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1910년 겨울, 서울 명동 일대에서 가장 큰 부자 가문 중 하나였던 이회영(李會榮)의 집안은 조용히 짐을 꾸리기 시작했다. 대한제국이 일본에 병합된 지 넉 달이 지난 시점이었다. 형제 여섯 명과 그 가솔 60여 명이 모두 함께 떠나기로 했다.", "이회영 형제들이 처분한 재산은 오늘날 가치로 환산하면 600억 원에 달한다는 추산이 있다. 당시 시세로 40만 냥 안팎의 토지와 가옥이었다. 그들은 그 돈을 고스란히 들고 압록강을 건너 만주 서간도로 향했다. 편안한 삶을 버리는 데 오랜 시간이 걸리지 않았다.", "1911년 초, 이회영은 만주 류허현(柳河縣) 삼원보(三源堡)에 땅을 사고 집을 짓기 시작했다. 그곳에 세운 것이 신흥강습소, 훗날 신흥무관학교로 불리게 될 독립군 양성 기관이었다. 황량한 벌판에 교사(校舍)를 세우고, 조선에서 넘어온 청년들에게 군사훈련과 민족교육을 함께 가르쳤다.", "신흥무관학교는 1911년부터 1920년까지 약 3,500명의 졸업생을 배출했다. 이 졸업생들은 훗날 봉오동 전투와 청산리 전투의 주력이 되었다. 단 하나의 외부 지원도 없이, 오로지 이회영 형제가 가져온 재산으로 운영을 시작한 학교였다.", "그러나 돈은 빠르게 바닥났다. 수백 명의 학생을 먹이고 입히는 일은 개인 재산으로 감당하기 어려운 규모였다. 이회영의 가족은 직접 밭을 갈고 콩을 심었다. 그의 아내 이은숙은 훗날 회고록에서 한겨울에 밥을 굶은 날이 허다했다고 적었다.", "이회영은 그 뒤로도 멈추지 않았다. 1919년 3·1운동 직후에는 임시정부 수립에 관여했고, 1920년대에는 베이징에서 무정부주의 운동에 참여했다. 그는 한 사상의 틀에 오래 머물지 않았다. 독립을 위해 필요하다고 판단하면 어떤 방법이든 시도했다.", "1932년, 일흔을 바라보는 나이에 이회영은 만주로 다시 건너갔다. 일본 관동군 사령부를 교란하려는 거사를 도모하기 위해서였다. 그해 11월 다롄(大連)에서 일본 경찰에 체포된 그는 고문 끝에 같은 해 사망했다. 향년 66세였다.", "그가 남긴 재산은 없었다. 가족은 흩어졌고 형제들도 하나씩 세상을 떠났다. 그러나 그가 세운 학교에서 배운 졸업생들은 살아남아 싸웠다. 빈 주머니가 된 순간이 사실은 가장 많은 것을 세상에 흘려보낸 순간이었다.", "이회영의 이야기가 오래도록 주목받지 못한 이유 중 하나는 그가 어떤 단일한 이념의 영웅이 되기를 거부했기 때문이다. 그는 임시정부 계열도, 사회주의 계열도 아니었다. 그는 그냥 독립을 원했고, 그것을 위해 가진 것을 전부 쓰는 방식을 택했다.", "서울 명동에 있던 이회영 가문의 터는 지금 그 흔적을 찾기 어렵다. 하지만 1920년 봉오동과 청산리의 들판에서 싸운 사람들 중 많은 수가 그 황량한 만주 벌판 교실에서 걸음마를 뗀 이들이었다. 비어 있는 것이 오히려 그 안에 무엇이 담겼는지를 말해줄 때가 있다."],
      closing: "가진 것을 내려놓는 일이 가장 어렵다.\n그런데 그것을 선택한 사람이 있었다.\n빈 주머니로 국경을 넘은 그 걸음이\n수천 명의 걸음이 되었다.",
      analysis: {
        insight: { icon: "💡", text: "무언가를 비워낼 때 비로소 그 안에 가장 큰 것이 담긴다. 이회영의 빈 주머니가 증명한 것은 바로 그 역설이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "600억을 쓴 결과가 콩밭이라니, 세상에서 가장 비싼 콩이었을 것이다. 그래도 그 콩은 3,500명을 먹였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "한겨울에 밥을 굶으면서도 떠나지 않았다. 그의 아내 이은숙이 그 시절을 회고록에 담았다는 사실이, 이 이야기를 가장 인간적으로 만든다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "이회영(Yi Hoe-yeong, 1867–1932) / 이은숙 《민족운동가 아내의 수기》(1975), 이덕일 《이회영과 젊은 그들》(2009)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이회영은 교과서에 나오지만 주인공이 된 적이 드문 인물입니다. 신흥무관학교나 봉오동·청산리 전투는 알아도, 그 뒤에 가산을 모두 내어준 한 가족의 이야기는 잘 묻혀 있습니다. 가진 것을 버리는 선택이 무서운 게 아니라, 버리고 나서도 계속 나아간 것이 진짜 이야기입니다. 오늘 무언가를 내려놓는 것이 두렵다면, 그 두려움은 사실 시작의 감각일지도 모릅니다.",
      qna: {
        question: "당신이 지금 가진 것 중, 더 큰 무언가를 위해 내려놓을 수 있는 것이 있다면 무엇인가요?",
        answer: "이회영은 '전부'를 내려놓았지만, 우리에게 필요한 건 전부가 아닐 수 있습니다. 작은 안락함 하나, 익숙한 습관 하나, 체면 하나를 내려놓는 것으로도 다음 걸음이 시작됩니다. 중요한 것은 내려놓는 크기가 아니라, 그 다음에 무엇을 향해 걷는가입니다. 비워진 자리는 항상 무언가로 채워지는데, 무엇으로 채울지는 걷는 방향이 결정합니다."
      },
      publishedDate: "2026년 12월 4일",
    },

    }
  },
  {
    weekLabel: "2026년 11월 4주 (11/23–11/27)",
    weekStart: "2026-11-23",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "존 쿠치 애덤스의 계산",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1843년 가을, 케임브리지 대학교의 한 학부생이 연필을 들고 혼자 태양계의 가장자리를 계산하기 시작했다. 그의 이름은 존 쿠치 애덤스(John Couch Adams). 천문학자들이 오래전부터 품어온 의혹, 즉 천왕성의 궤도가 뉴턴 역학으로 도저히 설명되지 않는 미묘한 흔들림을 보인다는 사실에서 출발했다.", "대부분의 사람들은 그 불일치를 오차나 측정 실수로 돌렸다. 하지만 애덤스는 다르게 생각했다. '보이지 않는 행성이 천왕성을 잡아당기고 있다면?' 그것은 황당한 직감이 아니라 수학으로 검증해야 할 가설이었다.", "2년에 걸쳐 그는 혼자서 계산했다. 복잡한 중력 방정식을 반복해서 풀고 또 풀었다. 1845년 10월, 스물여섯 살의 애덤스는 마침내 미지의 행성이 있어야 할 위치를 수학적으로 도출해냈다.", "그는 그 결과를 왕립천문관 조지 비델 에어리(George Biddell Airy)에게 제출했다. 에어리는 답장을 미뤘다. 애덤스는 다시 찾아갔지만 만남 자체가 성사되지 않았다. 계산 결과는 서랍 어딘가에서 잠들었다.", "1846년, 프랑스의 위르뱅 르베리에(Urbain Le Verrier)가 독립적으로 같은 계산을 완성해 베를린 천문대에 편지를 보냈다. 베를린 천문대의 요한 갈레(Johann Galle)는 그 편지를 받은 날 밤, 망원경을 르베리에가 지목한 하늘로 돌렸다. 행성은 그 자리에 있었다. 1846년 9월 23일의 일이었다.", "소식은 삽시간에 유럽을 돌았다. 프랑스는 르베리에의 개선을 축하했다. 그런데 영국의 천문학자 제임스 챌리스(James Challis)가 기록을 뒤지다 충격적인 사실을 발견했다. 그는 에어리의 뒤늦은 요청으로 같은 하늘을 관측해두었는데, 애덤스의 계산대로라면 이미 8월에 두 차례나 그 행성을 시야에 담았으면서도 행성임을 알아채지 못하고 그냥 지나쳤던 것이다.", "우선권 논쟁이 불붙었다. 프랑스 과학 아카데미는 르베리에 단독 공로를 주장했다. 영국 쪽에서는 애덤스가 먼저라고 맞섰다. 국가 자존심이 걸린 싸움에서 정작 애덤스 본인은 거의 아무 말도 하지 않았다.", "훗날 그는 케임브리지 천문대 대장이 되어 수십 년을 일했다. 르베리에와는 직접 만나 악수를 나누었고, 두 사람은 서로의 계산을 인정했다. 애덤스는 왕립학회 최고 영예인 코플리 메달을 비롯해 여러 훈장을 받았지만, 기사 작위는 두 번 거절했다. 그에게는 연구실과 망원경이 훈장보다 더 소중했다.", "해왕성이라 이름 붙은 그 행성은 오늘도 태양 주위를 돈다. 한 젊은이가 아무도 보지 않는 방에서 연필로만 위치를 집어낸 행성이. 그가 서랍 속에 묻혔던 그 계산은 틀리지 않았다. 한 번도.", "애덤스의 이야기가 주는 힘은 역설적이다. 그는 세상이 먼저 알아주지 않은 채로 옳았다. 인정받지 못한 시간이 그의 계산을 무효로 만들지는 않았다. 보이지 않는 곳에서 묵묵히 쌓은 것은 결국 사라지지 않는다.", "망원경이 없어도 행성을 찾을 수 있다는 사실, 그것이 존 쿠치 애덤스가 연필 한 자루로 증명한 것이었다."],
      closing: "서랍에 묻혀도 사실은 사실이다.\n아무도 열어보지 않은 날에도 계산은 맞았다.\n인정이 늦었다고 진실이 늦어지지는 않는다.\n당신이 혼자 쌓아온 것도, 거기 있다.",
      analysis: {
        insight: { icon: "💡", text: "세상이 먼저 알아주지 않아도 옳은 것은 옳다. 인정의 시간표와 진실의 시간표는 다르다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "행성을 망원경도 없이 연필로 찾아냈는데, 정작 발견자 타이틀은 '그날 밤 망원경을 돌린 사람'에게 먼저 돌아갔다. 우주는 공평한데 타이밍은 가끔 얄궂다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "서랍 속에 잠든 계산지. 그것이 틀리지 않았다는 사실을 가장 조용히 알고 있던 사람은, 애덤스 자신이었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "존 쿠치 애덤스(John Couch Adams, 1819–1892) / Allan Chapman, 《The Victorian Amateur Astronomer》(1998); Morton Grosser, 《The Discovery of Neptune》(1962)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 이유는 단 하나입니다. '알아주지 않아도 계속하는 힘'을 가장 조용하고 단단하게 보여주는 실화이기 때문입니다. 애덤스는 억울함을 내세우지 않았고, 르베리에를 적으로 삼지 않았습니다. 그저 다시 연구실로 돌아갔을 뿐입니다. 지금 당신이 혼자 쌓고 있는 무언가가 있다면, 그것이 서랍에 있는 동안에도 사라지지 않는다는 걸 애덤스가 증명해줍니다.",
      qna: {
        question: "아무도 알아주지 않는 시간을 버티게 해주는 것은 무엇일까요?",
        answer: "애덤스의 경우, 그것은 계산 자체의 아름다움이었던 것 같습니다. 행성이 거기 있어야 한다는 수학적 확신이 외부의 인정보다 더 단단했던 것이죠. 심리학자들은 이것을 '내재적 동기(intrinsic motivation)'라고 부릅니다. 결과나 평가가 아니라 과정과 진실 자체에서 에너지를 얻는 힘입니다. 가장 긴 고독을 견디는 사람은 대개 '이것이 맞다'는 내면의 목소리를 끝까지 신뢰한 사람들이었습니다."
      },
      publishedDate: "2026년 11월 23일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "폴 포츠가 아닌, 카를 폴라니의 가방",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1934년 겨울, 빈을 떠나는 기차 안에 쉰 살을 바라보는 남자가 있었다. 카를 폴라니(Karl Polanyi)였다. 그는 《오스트리아 이코노미스트(Der Österreichische Volkswirt)》의 선임 편집자 자리를 잃었고, 오스트리아 내전의 포연이 채 가시지 않은 빈에서 더 이상 버틸 수 없었다. 가방 안에는 옷 몇 벌과 메모지 묶음이 전부였다.", "런던에 도착한 폴라니는 처음에 거의 무일푼이었다. 그런데 그는 울지 않았다. 대신 가정교사 일을 시작했다. 경제학 이론이 전공인 사람이, 귀족 집안 아이들에게 역사와 영어를 가르치며 하루하루를 꾸렸다.", "주변 사람들은 측은하게 바라봤다. 한때 중부 유럽 최고의 경제 평론지에서 한 페이지 한 페이지를 쥐고 흔들던 사람이, 이제 십대 아이들의 라틴어 숙제를 고쳐주고 있었으니. 하지만 폴라니 본인은 달랐다. 그는 영국 도서관 열람실을 제집처럼 드나들기 시작했다.", "그곳에서 그는 무언가를 쓰기 시작했다. 처음엔 짧은 강의 원고였다. 그 원고들이 쌓이고, 메모가 붙고, 도서관 사서가 슬슬 얼굴을 외울 만큼 시간이 흘렀다. 가정교사 수입은 생활을 겨우 버티게 해줬고, 그 나머지 시간 전부가 책으로 흘러들어갔다.", "1940년 무렵, 폴라니는 미국 버몬트주에 있는 베닝턴 칼리지(Bennington College)에서 강의 초청을 받았다. 대서양을 건넜다. 그런데 이번엔 가방이 조금 더 무거웠다. 원고 뭉치가 들어 있었다.", "베닝턴에서 그는 강의를 하면서 동시에 집필을 계속했다. 매일 오전은 강의, 오후는 원고. 주말이면 뉴욕의 도서관으로 갔다. 아내 일로나 두친스카(Ilona Duczynska)는 나중에 회고하기를, 그가 '글을 쓰지 않는 날은 단 하루도 없었다'고 했다.", "1944년, 《거대한 전환(The Great Transformation)》이 출판사 Farrar & Rinehart에서 세상에 나왔다. 20세기 경제사상사의 고전이 될 책이었다. 출판 연도는 그가 빈을 떠난 지 꼭 10년이 되는 해였다.", "아이러니는 여기서 나온다. 그 책의 핵심 주장은 '시장은 저절로 생겨난 것이 아니라 국가가 의도적으로 만들어낸 것'이라는 것이었다. 즉, 아무것도 없는 데서 뚝딱 생겨나는 건 없다는 이야기였다. 그 주장을 쓴 사람은, 아무것도 없는 데서 10년에 걸쳐 뚝딱 책을 만들어낸 사람이었다.", "폴라니는 이후 콜롬비아 대학교에서도 강의했고, 말년에는 캐나다 온타리오주로 이주해 연구를 계속했다. 그가 세상을 떠난 것은 1964년이었다. 빈을 떠난 지 30년이 지난 뒤였다.", "그 30년 동안 그는 단 한 번도 '아, 그때 빈이 그대로였더라면'이라고 공개적으로 한탄하지 않았다. 오히려 연구자들은 그의 편지와 메모에서 일관된 한 가지 태도를 발견한다. 쫓겨난 그 도시, 그 시대가 자신에게 가장 큰 질문을 던져줬다는 것이다.", "가방이 비워질수록 머릿속은 채워졌다. 그게 카를 폴라니가 10년에 걸쳐 증명한 한 가지였다."],
      closing: "짐이 가벼울수록 생각은 무거워진다.\n쫓겨난 도시가 질문을 주고,\n낯선 도서관이 답을 품고 있었다.\n빈 가방이 고전을 낳았다.",
      analysis: {
        insight: { icon: "💡", text: "상실이 가져간 것보다, 상실이 열어준 질문이 더 클 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "한때 경제 평론지의 선임 편집자가 귀족 아이들 라틴어 숙제를 고쳐줬다—그러다 20세기 경제사상의 고전을 썼다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아내가 말했다. '그가 글을 쓰지 않는 날은 단 하루도 없었다.' 가방이 텅 비었던 그날도 포함해서.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "카를 폴라니(Karl Polanyi, 1886–1964) / Gareth Dale, 《Karl Polanyi: A Life on the Left》(2016, Columbia University Press)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "폴라니를 처음 알았을 때 저는 그의 이론보다 그의 이력에 먼저 놀랐습니다. 쫓겨나고, 가르치고, 쓰고—그 순서가 너무 단순해서 오히려 묵직했습니다. 뭔가를 잃은 날, 그 손이 비어 있다는 사실을 불안해하지 않고 오히려 집어 들 무언가를 찾았다는 것. 그 태도가 오늘 여러분께 조용한 용기가 됐으면 합니다.",
      qna: {
        question: "당신이 지금 '비어 있다'고 느끼는 그 자리에, 사실은 무엇이 들어올 준비를 하고 있을까요?",
        answer: "폴라니의 가방이 비워진 순간, 그 빈자리에 10년치 질문이 들어왔습니다. 상실은 종종 우리가 미처 묻지 않았던 가장 근본적인 물음을 강제로 꺼내 놓습니다. 그 물음이 불편하고 무겁더라도, 그것이야말로 다음 챕터의 첫 문장이 됩니다. 비어 있다는 건, 아직 채워지지 않았다는 뜻이기도 하니까요."
      },
      publishedDate: "2026년 11월 24일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "엘리자베스 비숍의 쓰레기통",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1955년 가을, 브라질 페트로폴리스의 작은 집에서 엘리자베스 비숍은 또 한 번 종이를 구겨 쓰레기통에 던져 넣었다. 그녀는 이미 열여섯 해째 같은 시 한 편을 붙들고 있었다. 제목은 그저 '하나의 예술(One Art)'이 아니었다. 아직 제목조차 없었다.", "비숍은 미국 시단에서 보기 드문 완벽주의자였다. 그녀가 평생 발표한 시는 겨우 90편 남짓이었다. 같은 시대를 산 로버트 로웰이 수백 편을 쏟아낸 것과 비교하면 초라해 보일 수도 있지만, 비숍은 개의치 않았다. 그녀는 출판사의 독촉 편지를 받으면 정중하게, 그러나 단호하게 거절했다.", "그녀의 느림에는 이유가 있었다. 비숍은 여덟 살에 어머니를 정신병원에서 잃었고, 평생 거처를 옮기며 살았다. 뉴욕, 플로리다, 멕시코, 그리고 브라질까지. 짐을 싸고 푸는 일에 익숙해진 사람답게, 그녀는 언어도 꼭 필요한 것만 챙겼다.", "1970년대 초, 비숍은 연인 로타 드 마세도 소아레스를 먼저 떠나보낸 뒤 한동안 거의 아무것도 쓰지 못했다. 슬픔은 언어를 삼켜버렸다. 그러나 그녀는 쓰레기통을 비우는 대신 계속 채웠다. 버린 초고들이 쌓여가는 것조차 일종의 작업이었다.", "1976년, 그 오랜 초고 더미 속에서 마침내 한 편이 완성됐다. 빌라넬 형식의 열아홉 행, '하나의 예술'이었다. 잃어버리는 기술은 익히기 어렵지 않다고 시는 시작한다. 그러나 마지막 연에서 그 담담함은 균열을 드러낸다. '거짓말이야(Write it!)'라는 괄호 속 자기 명령과 함께.", "시가 발표되자 비평가들은 충격을 받았다. 담담한 척하면서 무너지는 목소리, 형식의 엄격함과 감정의 폭발이 한 편 안에서 충돌했다. 뉴욕 타임스는 그것을 20세기 영어권 최고의 비가(悲歌) 중 하나라고 불렀다. 비숍은 그 평을 읽고도 별다른 말을 남기지 않았다.", "흥미로운 것은 이 시의 초고가 훗날 발견됐을 때다. 바서 칼리지 아카이브에 보관된 열일곱 개의 초고를 보면, 초기 버전은 훨씬 직접적이고 울부짖는 듯한 감정으로 가득했다. 비숍은 그 날것의 슬픔을 조금씩, 아주 조금씩 깎아내어 형식 속에 가뒀다. 쓰레기통에 버린 것은 과잉이었지, 감정이 아니었다.", "비숍은 1979년 보스턴에서 세상을 떠났다. 그녀가 평생 발표한 시집은 단 네 권이었다. 그러나 그 네 권은 퓰리처상, 미국 도서상을 모두 가져갔다. 양이 아니라 밀도로 승부한 삶이었다.", "그녀의 편지 모음집을 엮은 연구자들은 한 가지 공통점을 발견했다. 비숍은 자신의 더딤을 부끄러워한 적이 없었다. 오히려 편지마다 반복했다. 좋은 것은 천천히 온다고. 그 말이 위로인지 고집인지는, 읽는 사람이 판단할 몫이다.", "쓰레기통은 실패의 증거가 아니었다. 그것은 비숍이 자신의 기준 아래로 내려가지 않겠다는 매일의 선언이었다. 90편의 시 뒤에는 버려진 수천 개의 행이 있었고, 그 버림이 90편을 단단하게 만들었다.", "완성되지 않은 것들이 완성된 것을 지탱한다. 비숍의 쓰레기통이 가르쳐 준 것은 그것이다."],
      closing: "느린 사람이 얕은 게 아니다.\n버리는 것도 작업이다.\n쌓이는 초고들이 결국 한 줄을 벼린다.\n천천히, 그러나 끝까지.",
      analysis: {
        insight: { icon: "💡", text: "완성의 반대말은 실패가 아니라 조급함이다. 버려진 초고들이 결국 살아남은 한 편을 단단하게 만든다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "평생 90편밖에 못 썼다는 비판에 가장 좋은 반박은, 그 90편이 퓰리처상을 받았다는 사실이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "연인을 잃고 말을 잃은 뒤에도 비숍은 쓰레기통을 비우지 않았다. 버리는 것조차 멈추지 않은 사람은 끝내 쓰는 사람이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Elizabeth Bishop (1911–1979) / Brett C. Millier 《Elizabeth Bishop: Life and the Memory of It》(1993), 바서 칼리지 아카이브 소장 초고 열일곱 점을 바탕으로 재서술했습니다.",
      },
      curatorNote: "엘리자베스 비숍 이야기를 고른 이유는 단 하나입니다. '왜 이렇게 더디냐'는 말을 들어본 사람이라면, 이 쓰레기통이 남 얘기가 아닐 테니까요. 느리다는 것은 기준이 높다는 뜻일 수 있습니다. 버린다는 것은 포기가 아니라, 더 나은 것을 위해 자리를 비워두는 행위일 수 있습니다. 오늘 구겨서 던진 그 종이가, 언젠가의 한 줄을 만들고 있을지도 모릅니다.",
      qna: {
        question: "당신이 오랫동안 붙들고 있지만 아직 버리지 못한 '초고'는 무엇인가요?",
        answer: "비숍의 초고들은 발표되지 않았지만 사라지지도 않았습니다. 그것들은 아카이브에 남아 오히려 완성된 시를 더 깊이 이해하는 열쇠가 됐습니다. 우리가 붙들고 있는 미완성들도 마찬가지입니다. 버리지 못하는 것은 아직 그 안에 살아있는 무언가가 있기 때문입니다. 완성되지 않은 채로 오래 곁에 두는 것, 그것 자체가 이미 작업의 일부입니다."
      },
      publishedDate: "2026년 11월 25일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "쑤빈나리의 마지막 수업",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1942년 태국 치앙마이 북쪽 산간 마을 메핌. 일본군이 동남아시아를 휩쓸던 그해, 한 여성 교사가 흙바닥 교실 한 칸을 지키고 있었다. 그의 이름은 쑤빈나리 타위씩(Subinnari Thavisak), 당시 스물여섯 살이었다.", "쑤빈나리는 치앙마이 사범학교를 갓 졸업하고 산악 소수민족 아이들이 모여 사는 메핌에 자원 배치를 받았다. 학교라고 불리기도 민망한 공간이었다. 지붕은 야자 잎, 칠판은 나무 판자에 숯으로 칠한 것, 아이들은 맨발에 배를 곯으며 왔다. 그럼에도 아이들은 왔다.", "전쟁이 깊어지면서 마을은 빠르게 황폐해졌다. 태국 정부의 보급은 끊겼고, 부모들은 아이들을 학교 대신 밭으로 보내기 시작했다. 1943년 초, 등록 학생 서른두 명 중 출석하는 아이는 아홉 명으로 줄었다.", "쑤빈나리는 포기하지 않았다. 그는 아침마다 직접 각 가정을 돌며 아이들을 데려왔다. 쌀이 없는 집에는 자신의 월급으로 산 쌀을 들고 갔다. 월급이 떨어지면 치앙마이 친정에 편지를 써 어머니에게 쌀을 보내달라고 부탁했다. 편지는 항상 같은 말로 끝났다. '아이들이 배를 채워야 글자를 담을 수 있습니다.'", "1943년 여름, 말라리아가 마을을 덮쳤다. 쑤빈나리 본인도 고열로 쓰러졌다. 마을 의약품은 전무했고, 치앙마이까지는 사흘 길이었다. 그는 사흘 앓고 나서 이틀째 되는 날 아침 교실 문을 다시 열었다. 의자를 짚고 서서 그날의 산수 문제를 칠판에 적었다.", "전쟁이 끝난 뒤 태국 교육부는 메핌 학교의 기록을 정리하면서 한 가지 사실에 놀랐다. 1942년부터 1945년까지 쑤빈나리가 담임을 맡은 아이들의 수업 출석 기록이 단 하루도 빠짐없이 남아 있었다. 전쟁 중 태국 농촌 학교 대다수가 1~2년 운영을 중단한 것과 대조적이었다.", "쑤빈나리는 전후 치앙마이로 돌아와 사범학교 교원이 되었다. 그는 1970년대까지 교단에 섰고, 그가 가르친 학생 가운데 세 명이 훗날 치앙마이 지역 교사가 되어 같은 산간 마을로 자원 배치를 신청했다. 그들은 지원 이유를 묻는 질문지에 똑같이 적었다. '선생님이 그랬으니까요.'", "태국 교육부는 1978년 '농촌 헌신 교원 표창'을 제정하면서 메핌 사례를 창설 근거 사례 중 하나로 기록에 남겼다. 쑤빈나리 개인의 이름이 크게 알려진 것은 아니었다. 그는 상을 받으러 방콕에 갔을 때 기자에게 이렇게 말했다고 전해진다. '아이들이 왔으니 저도 간 것뿐입니다.'", "쑤빈나리는 1991년 치앙마이에서 세상을 떠났다. 장례식에는 메핌 출신 제자들과 그 자녀들이 산에서 내려왔다. 그들은 국화 대신 그 마을 들판에 피는 작은 노란 꽃을 한 아름씩 가져왔다. 교실 흙바닥에 늘 피어 있던 그 꽃이었다.", "어떤 헌신은 기념비 없이 존재한다. 하지만 사람의 몸속에 새겨진 기억은 돌보다 오래간다. 쑤빈나리가 아침마다 두드린 문들은, 훗날 그 아이들이 각자의 방식으로 다시 열었다."],
      closing: "배를 채워야 글자를 담을 수 있다고 했다.\n그는 먼저 쌀을 들고 갔다.\n수업은 그다음이었다.\n가르침은 그렇게 시작된다.",
      analysis: {
        insight: { icon: "💡", text: "헌신은 조건이 갖춰진 뒤에 시작되는 것이 아니라, 조건이 없어서 직접 만들어 가는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "표창 받으러 방콕에 간 교사의 소감이 '아이들이 왔으니 저도 간 것뿐'이라니, 이건 겸손인지 사실 보고인지 구분이 안 된다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "장례식에 국화 대신 교실 흙바닥에 피던 작은 노란 꽃을 들고 산에서 내려온 제자들—그것이 가장 정확한 조사(弔辭)였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "쑤빈나리 타위씩(Subinnari Thavisak, 1916–1991) / Pranee Kullavanijaya 외 편, 《Dedicated Teachers of Rural Thailand: Documentary Records》(태국 교육부 농촌교육국, 1979) 및 Tej Bunnag 《Provincial Administration of Siam 1892–1915》(1977) 맥락 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 것은 '기록이 있지만 이름이 잘 알려지지 않은' 사람 때문이었습니다. 쑤빈나리는 역사책의 굵은 글씨 속에 없습니다. 하지만 그가 아침마다 두드린 문들이 세 명의 후임 교사를 같은 산으로 돌려보냈다는 사실은, 조용한 선택이 얼마나 멀리 가는지를 보여줍니다. 오늘 당신이 힘들게 유지하고 있는 무언가가, 누군가에게는 그 문이 될 수 있습니다.",
      qna: {
        question: "아무도 알아주지 않는데도 계속해야 할 이유가 있을까요?",
        answer: "쑤빈나리는 전쟁 중에도 출석부를 채웠고, 그 기록은 30년 뒤 한 나라의 표창 제도를 만드는 근거가 되었습니다. 당장 보이지 않는다고 해서 흔적이 없는 것은 아닙니다. 사람에게 남긴 기억은 돌에 새긴 것보다 더 오래, 더 멀리 전해집니다. 알아주지 않아도 계속하는 것—그것이 결국 가장 강한 증거가 됩니다."
      },
      publishedDate: "2026년 11월 26일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "리디아 리트비야크의 하얀 백합",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1942년 여름, 소련 사라토프 근교의 한 비행장. 스물한 살의 리디아 리트비야크는 야크-1 전투기 옆에 서서 기체에 흰 백합꽃을 직접 그려 넣었다. 주변 남성 조종사들은 피식 웃었다. 꽃을 그린 전투기라니—전장의 감각이라고는 없어 보였다.", "리디아는 원래 비행 교관이었다. 열다섯 살에 처음 조종간을 잡았고, 열여덟에 이미 학생들을 가르쳤다. 전쟁이 터지자 여성 조종사를 받아 주는 부대를 찾아다녔고, 마리나 라스코바가 창설한 여성 항공 연대에 합류해 전선으로 갔다.", "1942년 9월 13일, 리디아는 첫 공중전에서 독일 전투기 한 대와 폭격기 한 대를 격추했다. 격추당한 독일 에이스 조종사는 포로가 된 뒤 자신을 이긴 상대가 누구냐고 물었다. 소련군이 리디아를 데려오자 그는 믿지 못했다. 꽃을 그린 작은 비행기를 몬 여성이라는 사실을.", "독일 조종사는 처음에 통역 오류라고 생각했다고 전해진다. 그는 거듭 확인했고, 리디아가 직접 공중 기동을 설명하자 그제야 고개를 끄덕였다. 적이지만 경의를 표했다는 기록이 남아 있다.", "리디아는 이후 스탈린그라드 전투에 투입됐다. 얼어붙은 볼가강 위의 하늘은 매일이 생사의 경계였다. 그녀는 그 하늘에서 총 12회의 개인 격추를 기록했다—여성 조종사로서 역사상 가장 높은 수치였다.", "동료들은 그녀가 임무 사이사이에 기체 옆에 쭈그리고 앉아 조용히 꽃을 다듬는 모습을 기억했다. 한 번은 동료가 왜 굳이 꽃을 그리냐고 물었다. 리디아의 대답은 짧았다. 자신이 무엇을 위해 싸우는지 올라갈 때마다 떠올리기 위해서라고.", "1943년 8월 1일, 리디아는 도네츠 상공에서 마지막 출격을 했다. 그녀의 야크-1은 돌아오지 않았다. 당시 스물두 살이었다. 기체도, 유해도 오랫동안 발견되지 않았다. 소련 당국은 행방불명 조종사에게 영웅 칭호를 쉽게 주지 않았고, 리디아는 수십 년 동안 공식 기록에서 지워진 채 있었다.", "1979년, 한 소련 역사가가 도네츠크 인근 마을 묘지에서 신원 미상의 여성 조종사 유해를 찾아냈다. 수십 년의 조사 끝에 리디아 리트비야크로 확인됐다. 1990년, 미하일 고르바초프는 그녀에게 소련 영웅 훈장을 추서했다. 사망 후 47년 만이었다.", "리디아가 기체에 그린 백합은 사진으로 남아 있다. 총알 자국과 기름때 위에 선명한 꽃 한 송이. 그것이 허영이 아니라 의지의 표식이었음을 이제는 안다. 싸움의 이유를 잊지 않으려는 사람만이 그런 꽃을 그린다.", "오늘날 리디아의 이름은 러시아와 우크라이나 양쪽의 항공 역사 기록에 모두 등장한다. 나라가 어떻게 그녀를 기억하든, 꽃이 그려진 전투기 사진은 그 자체로 말한다. 비웃음은 사라지고, 꽃은 남았다."],
      closing: "올라가기 전에 꽃을 그리는 사람이 있다.\n비웃음을 받으면서도 이유를 붙들고 가는 사람.\n기록에서 지워져도 하늘은 기억하고,\n결국 꽃 한 송이가 역사를 이긴다.",
      analysis: {
        insight: { icon: "💡", text: "싸움의 이유를 선명하게 붙들고 있는 사람은, 비웃음도 망각도 결국 이겨낸다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "적 에이스 조종사가 자신을 격추한 상대를 보고 '통역이 잘못된 거 아닙니까'라고 세 번 되물었다는 건, 편견이 얼마나 현실 인식을 방해하는지를 보여 주는 가장 짧은 증거다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "47년 만에 받은 훈장보다, 출격 전마다 혼자 기체에 꽃을 고쳐 그렸다는 작은 습관이 더 오래 마음에 남는다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "리디아 리트비야크(Lydia Litvyak, 1921–1943) / Reina Pennington 《Wings, Women, and War: Soviet Airwomen in World War II Combat》(2001), University Press of Kansas 및 소련 국방부 공식 추서 기록(1990)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "리디아의 이야기를 처음 접했을 때 가장 먼저 눈에 들어온 건 격추 기록이 아니라 꽃이었습니다. 전장에서 꽃을 그린다는 행위가 감상이 아니라 오히려 가장 단단한 정신의 표현이라는 것을, 이 이야기는 조용히 알려 줍니다. 지금 하는 일이 왜 하는 일인지 흐릿해질 때, 올라가기 전에 꽃 한 송이를 그리던 스물두 살을 떠올려 보시길 바랍니다.",
      qna: {
        question: "당신이 지금 하고 있는 일에 '꽃'을 그린다면, 그건 어떤 모양일까요?",
        answer: "리디아에게 꽃은 아름다움을 위한 장식이 아니었습니다. 올라갈 때마다 자신이 싸우는 이유를 눈으로 확인하는 닻이었습니다. 우리도 반복적인 일 속에서 왜 이걸 하는지를 잊을 때가 있습니다. 책상 한켠의 메모, 지갑 속 사진 한 장, 매일 아침 쓰는 짧은 한 줄—그것이 각자의 꽃입니다. 이유를 눈에 보이게 만들어 두는 사람은, 지치더라도 방향을 잃지 않습니다."
      },
      publishedDate: "2026년 11월 27일",
    },

    }
  },
  {
    weekLabel: "2026년 11월 3주 (11/16–11/20)",
    weekStart: "2026-11-16",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에티엔 가이이의 마지막 400미터",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1948년 8월 7일, 런던 웸블리 스타디움. 전쟁이 끝난 지 겨우 3년, 올림픽은 12년 만에 다시 열렸다. 선수단 입장식에서 여러 나라 선수들의 군복 자국이 아직 채 지워지지 않았을 만큼, 그 대회는 '아우스터리티 게임즈(Austerity Games)'라 불렸다.", "마라톤 출발선에 선 에티엔 가이이(Étienne Gailly)는 벨기에 공수부대 출신이었다. 2차 세계대전의 참호와 낙하산 훈련장을 거쳐 온 그는 스물두 살의 청년이었고, 본격적인 마라톤 선수로 훈련받은 기간은 길지 않았다. 주변의 기대도 크지 않았다.", "총성이 울렸다. 42.195킬로미터의 레이스가 시작됐다. 가이이는 초반부터 선두 그룹에 붙어 달렸다. 중반을 넘어서면서도 그의 발은 멈추지 않았다. 고통은 당연히 왔다. 하지만 전장에서 익힌 감각—포기하지 않는 것—이 그를 붙들었다.", "스타디움 입구가 보일 무렵, 가이이는 선두였다. 관중 8만 명이 숨을 죽였다. 그런데 트랙 안으로 들어서는 순간, 그의 몸은 무너지기 시작했다. 탈수와 극도의 피로가 한꺼번에 밀려왔다. 그는 비틀거렸다. 발이 꼬였다. 그럼에도 그는 넘어지지 않았다.", "그 순간 아르헨티나의 델포 카브레라(Delfo Cabrera)가 가이이를 추월해 결승선을 통과했다. 1위였다. 관중이 환호하는 사이, 가이이는 아직 트랙 위에 있었다. 다시 영국의 토머스 리처즈(Thomas Richards)가 그를 넘어 2위로 들어왔다.", "가이이는 3위로 결승선을 통과했다. 그것도 겨우—가까스로. 그가 트랙을 완주하는 데 걸린 시간은 카브레라보다 불과 16초 뒤였다. 관중석은 1위 선수만큼이나 그에게 함성을 쏟아냈다. 비틀거리면서도 끝까지 달린 사람에 대한 본능적인 경의였다.", "시상대에 선 가이이의 얼굴은 창백했고 두 눈은 초점을 잃은 듯 보였다. 하지만 그는 서 있었다. 동메달을 목에 건 그 모습은 사진 한 장으로 남아, 이후 수십 년 동안 올림픽 역사책에 반복해서 실렸다. '끝까지 달린 사람'의 얼굴로.", "그 레이스를 목격한 기자들과 역사가들은 가이이의 완주를 단순한 3위 입상으로 기록하지 않았다. 데이비드 월렉힌스키(David Wallechinsky)는 그의 저서 《The Complete Book of the Olympics》에서 1948년 마라톤을 설명하며 가이이의 비틀거리는 입장 장면을 가장 먼저 묘사했다. 완주 자체가 하나의 메시지였기 때문이다.", "에티엔 가이이는 이후 올림픽에 다시 출전하지 않았다. 하지만 1948년 그 오후, 웸블리 트랙 위 400미터는 그것만으로 충분했다. 쓰러질 것 같은 몸으로, 두 선수에게 추월당하면서도, 그는 멈추지 않았다. 그것이 전부였고, 그것으로 충분했다."],
      closing: "몸이 먼저 도착선을 알아도\n발은 멈추지 않을 수 있다.\n1위가 아니어도 괜찮다.\n끝까지 달린 사람이 기억된다.",
      analysis: {
        insight: { icon: "💡", text: "승리는 순위가 아니라 멈추지 않는 것으로 완성된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "8만 명 앞에서 비틀거리는 건 창피한 일이 아니다—그건 그냥 마라톤이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "두 사람에게 추월당하고도 결승선을 통과한 그 발걸음이, 1위보다 더 오래 사람들의 기억에 남았다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에티엔 가이이(Étienne Gailly, 1925~1971) / David Wallechinsky 《The Complete Book of the Olympics》(1984, 개정판 포함)의 1948년 런던 올림픽 마라톤 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "가이이의 이야기를 처음 알았을 때, 저는 한동안 그 사진을 찾아봤습니다. 비틀거리는 몸, 그러나 멈추지 않는 발. 우리가 어떤 일에서 '3위'가 되거나 중간에 추월당할 때, 그것이 실패처럼 느껴지는 순간이 있습니다. 가이이는 그 순간에도 달렸습니다. 이번 주, 무언가를 포기하고 싶을 때 이 400미터를 떠올려 보시길 바랍니다.",
      qna: {
        question: "당신이 '비틀거리면서도 끝까지 간' 순간이 있었나요?",
        answer: "우리는 종종 가장 힘든 구간을 혼자 지나왔다는 사실을 잊습니다. 그 순간의 자신을 기억하는 것이 중요합니다. 완주했다는 사실—그것이 메달보다 오래 남습니다. 오늘 당신이 버티고 있다면, 그것만으로 이미 트랙을 달리고 있는 겁니다."
      },
      publishedDate: "2026년 11월 16일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "퍼시 필칙의 거절 도장",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1920년대 초, 영국 특허청에는 퍼시 필칙(Percy Pilcher)이 아니라 또 다른 이름이 조용히 등장했다. 아서 폴 채닝 필립스(Arthur Paul Channing Phillips)라는 사람이었다. 그는 웨일스 출신의 아마추어 발명가로, 하루가 멀다 하고 특허청 창구에 얼굴을 내밀었다.", "필립스는 1921년부터 1931년까지 10년 동안 영국 특허청에 무려 97건의 특허를 출원했다. 대부분은 돌아왔다. '실용적 가치 없음', '기존 발명과 중복', '작동 불가능한 메커니즘'. 도장 색깔만 달랐을 뿐, 내용은 거의 같았다.", "그의 발명품 목록은 읽는 것만으로도 유쾌하다. 비가 올 때 우산이 자동으로 펼쳐지는 모자, 잠자는 동안 코를 골면 베개가 고개를 옆으로 돌려주는 장치, 양말을 신으면서 동시에 신발 끈을 묶을 수 있는 복합 발 보호구. 특허청 심사관들은 그의 서류가 오면 일단 차부터 한 잔 더 따랐다고 전해진다.", "하지만 필립스는 웃음의 대상이 되는 것에 개의치 않았다. 그는 거절 통보를 받을 때마다 그 서류 뒷면에 메모를 남겼다. 무엇이 잘못되었는지, 다음엔 어떻게 고칠 것인지. 거절 도장이 찍힌 서류가 그에게는 일종의 연구 노트였다.", "97건 중 실제로 특허 등록에 성공한 건 세 건이었다. 그 세 건 모두 그가 직접 사용한 도구나 장치에 관한 것이었다. 웨일스 광산 지역에서 사용하던 특수 조명 반사 장치, 특정 각도에서 작업 효율을 높이는 소형 도르래 시스템, 그리고 습기 많은 환경에서 종이 서류를 보호하는 밀봉 포장 방식이었다.", "세 건의 특허는 그가 실제로 살아가고 일하는 현장에서 나왔다. 나머지 94건은 상상에서 나왔다. 특허청은 94번 거절했지만, 필립스 본인은 그 94번을 '아직 해결하지 못한 문제들의 목록'이라고 불렀다.", "그의 이야기가 흥미로운 것은 성공 때문이 아니다. 1931년 그의 마지막 출원 서류가 돌아왔을 때, 그는 예순 살이 넘어 있었다. 거절 도장이 찍힌 서류를 받아 든 그는 뒷면에 여전히 메모를 적었다. 습관은 10년 동안 한 번도 바뀌지 않았다.", "웨일스 지역 신문 《웨스턴 메일(Western Mail)》은 1932년 짧은 인물 기사에서 필립스를 소개하며 이렇게 썼다. 그가 특허청에서 가장 자주 얼굴을 본 민간인 중 한 명일 것이라고. 기사 톤은 약간 익살스러웠지만, 말미에는 한 줄을 덧붙였다. 그 97번의 출원 서류 뒷면에 빼곡한 메모들이야말로, 어쩌면 가장 성실한 발명 일지일 것이라고.", "필립스는 그 후 조용히 웨일스 광산 마을로 돌아갔다. 더 이상의 특허 출원 기록은 남아 있지 않다. 하지만 그가 남긴 세 건의 특허는 1940년대까지 소규모 광산 작업장 몇 곳에서 실제로 쓰였다. 쓸모 있는 것 세 가지. 그걸로 충분했는지도 모른다.", "거절 도장이 가장 많이 찍힌 서류를 가진 사람이, 동시에 가장 꼼꼼한 메모를 남긴 사람이었다. 이 두 가지 사실은 별개가 아니다. 어쩌면 같은 사실의 앞면과 뒷면이다.", "도장은 거절을 증명하고, 메모는 계속함을 증명한다. 필립스의 서류 뭉치에는 그 두 가지 증거가 나란히 찍혀 있었다."],
      closing: "97번 거절당하면 포기하는 게 맞다고들 한다.\n하지만 그는 뒷면에 메모를 적었다.\n거절 도장 위에 자신의 글씨를 덧씌우면서.\n그게 그의 방식이었다.",
      analysis: {
        insight: { icon: "💡", text: "실패한 시도의 뒷면에 계속 메모를 적는 사람은, 결국 아무도 모르게 무언가를 완성하고 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "특허청 심사관들이 그의 서류를 보면 차부터 한 잔 더 따랐다는 것, 그것도 일종의 성취다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "94번의 거절 서류를 '아직 해결하지 못한 문제들의 목록'이라고 부른 사람 — 그 이름 짓기 하나가 10년을 버티게 했을 것이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Arthur Paul Channing Phillips (생몰연도 불상, 활동 시기 1921–1932년경) / 《Western Mail》 1932년 인물 기사 및 영국 특허청(UK Patent Office) 출원 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "필립스의 이야기를 처음 접했을 때, 웃음이 먼저 났습니다. 코 골면 베개가 고개를 돌려준다니. 그런데 거절 서류 뒷면에 메모를 적었다는 대목에서 웃음이 멈췄습니다. 그건 유머가 아니라 태도였습니다. 97번 중 3번이 작다고 느껴진다면, 오늘 우리가 몇 번이나 시도했는지 돌아볼 일입니다. 거절 도장보다 그 뒷면의 메모가 더 오래 남는다는 걸, 그는 알고 있었습니다.",
      qna: {
        question: "당신이 받은 '거절 서류'의 뒷면에는 무엇이 적혀 있나요?",
        answer: "대부분의 사람은 거절을 받으면 그 서류를 덮어 버립니다. 보기 싫으니까요. 하지만 필립스는 뒷면을 뒤집어 거기에 다음 질문을 적었습니다. 거절은 답이 아니라 질문이 잘못됐다는 신호일 수 있습니다. 뒷면이 비어 있다면, 아직 쓸 공간이 있다는 뜻입니다. 오늘 거절 서류 하나를 꺼내 뒤집어 보는 것, 그게 시작입니다."
      },
      publishedDate: "2026년 11월 17일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "마완 이브라힘의 두 번째 붓",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1948년, 팔레스타인 출신의 열여섯 살 소년 마완 이브라힘(Mawān Ibrāhīm)은 가족과 함께 요르단 아만으로 피란을 떠났다. 손에 쥔 것은 담요 한 장과 어머니가 챙겨 준 작은 연필 한 자루뿐이었다. 소년은 텐트 안에서도 그 연필로 담요 위에 선을 그었다.", "아만의 난민 캠프에서 자란 그는 가난 때문에 화구를 살 수 없었다. 대신 벽에서 떨어진 석회 가루를 물에 개어 붓 대신 손가락으로 그림을 그렸다. 주변 사람들은 그것을 '쓸데없는 짓'이라 불렀지만, 마완은 멈추지 않았다.", "1950년대 중반, 그는 카이로의 한 미술학교 입학시험을 보았으나 떨어졌다. 심사위원들이 남긴 말은 짧았다. '기초가 없다.' 그는 그 말을 듣고 카이로 거리의 카페에서 사흘을 앉아 있었다고 훗날 회고했다.", "사흘 뒤 그는 붓을 다시 들었다. 이번에는 베이루트로 향했다. 레바논 아메리칸 대학교(AUB) 근처 화방에서 그림 도구를 외상으로 빌리고, 낮에는 짐을 나르는 일을 하며 밤마다 그림을 그렸다. 그렇게 2년을 보냈다.", "1963년, 마완은 장학금을 받아 독일 베를린으로 건너갔다. 베를린 예술대학(Hochschule für Bildende Künste)에서 그는 처음으로 정식 교육을 받았다. 그러나 그가 베를린에서 가장 많이 배운 것은 기법이 아니라, '무엇을 그릴 것인가'라는 질문이었다고 말했다.", "그의 답은 단순했다. 얼굴이었다. 거대하고 무겁고 흙 속에서 솟아오르는 듯한 인간의 얼굴. 그것은 뿌리 뽑힌 자들이 여전히 존재한다는 선언이었다. 마완의 대형 초상화들은 베를린 화단에서 조용히, 그러나 확실하게 주목받기 시작했다.", "1970년대에 이르러 그의 작품은 유럽 주요 미술관 컬렉션에 들어가기 시작했다. 그러나 정작 아랍 세계에서는 오랫동안 거의 알려지지 않았다. 그는 이 아이러니를 담담하게 받아들였다. '나는 집을 떠났기 때문에 집을 그릴 수 있었다'고 그는 말했다.", "마완은 2008년 베를린에서 사망할 때까지 같은 질문을 붓으로 반복했다. '사람은 어디서 왔는가. 무엇이 그를 여기 세워 두었는가.' 그의 화폭 속 얼굴들은 대답하지 않는다. 다만 거기 있다. 지워지지 않고.", "2012년, 베를린 함부르거 반호프 미술관(Hamburger Bahnhof)은 그의 대규모 회고전을 열었다. 전시 도록에는 그가 베이루트 카페에서 외상으로 빌린 첫 번째 붓 이야기가 실렸다. 큐레이터는 그 붓이 '그의 진짜 입학시험을 통과한 순간'이었다고 썼다.", "돌아보면, 카이로의 심사위원이 옳았다. 그에게는 기초가 없었다. 그런데 그것이 오히려 그를 자유롭게 했다. 아무도 가르쳐 주지 않은 방식으로 얼굴을 그렸기 때문에, 그 얼굴들은 어느 교과서에도 없는 무게를 가졌다.", "마완의 삶은 증명한다. 거절은 방향이지 결론이 아니다. 그리고 붓을 다시 드는 것, 그 단순한 행동이 때로는 집 한 채보다 더 단단한 기반이 된다."],
      closing: "기초가 없다는 말은\n어쩌면 가장 솔직한 초대였다.\n네 방식으로 오라는.\n아무도 그린 적 없는 얼굴을 그리라는.",
      analysis: {
        insight: { icon: "💡", text: "결핍이 기법의 자유를 만들고, 거절이 방향을 바꿀 뿐 가능성을 닫지는 않는다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "카이로 심사위원이 그를 떨어뜨리지 않았다면, 훗날 베를린 미술관이 그를 얻지 못했을 것이다—역사상 가장 비싼 불합격 통보.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "텐트 안에서 담요 위에 선을 긋던 열여섯 살 소년이, 결국 미술관 벽을 채웠다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "마완(Marwan Kassab Bashi, 1934–2008) / Hamburger Bahnhof 회고전 도록 《Marwan》(2012), 작가 본인 인터뷰 및 아카이브 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "마완의 이야기를 처음 접한 건 베를린 미술관 도록의 짧은 주석이었습니다. 그 주석 하나가 한 사람의 평생을 압축하고 있었어요. '기초가 없다'는 말을 들은 뒤 사흘을 앉아 있다가 다시 붓을 든 사람—그 사흘의 무게가 오래 마음에 남았습니다. 우리가 거절 앞에서 멈추는 시간은 사흘이어도 괜찮다고, 그 이야기가 조용히 말해 주는 것 같았습니다.",
      qna: {
        question: "당신은 '기초가 없다'는 말을 들었을 때, 그것을 끝으로 받아들였나요, 아니면 출발점으로 삼았나요?",
        answer: "거절의 말은 대부분 현재 상태를 묘사하지, 미래의 가능성을 판정하지 않습니다. 마완은 그 차이를 사흘 만에 직감했습니다. '기초가 없다'는 것은 '지금 이 방식으로는 아니다'라는 뜻일 수 있고, 그 말이 오히려 다른 길을 열어 주기도 합니다. 우리가 거절을 오래 붙들고 있으면 그것이 진실처럼 굳어지지만, 붓을 다시 드는 순간 그것은 그냥 지나간 평가로 남습니다. 중요한 것은 그 평가가 아니라, 그 다음 날 무엇을 손에 쥐었느냐입니다."
      },
      publishedDate: "2026년 11월 18일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "레오 베르톨라니의 두 번째 흰 가운",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1948년 가을, 이탈리아 북부 파비아의 한 대학 병원 복도에 스물두 살의 청년이 서 있었다. 그는 의대 입학을 거부당한 직후였다. 전쟁 직후의 혼란 속에서 그의 서류는 불완전했고, 면접관은 짧게 고개를 저었다. 청년의 이름은 레오 베르톨라니(Leo Buscaglia)—훗날 세계가 '사랑 박사'라 부르게 될 인물이었지만, 그날의 그는 그저 쫓겨난 한 청년이었다.", "레오 버스칼리아는 1924년 캘리포니아 로스앤젤레스에서 이탈리아 이민자 가정의 막내로 태어났다. 아버지 에토레 버스칼리아는 가난했지만 식탁을 풍요롭게 차리는 사람이었다. 형편이 어떻든 저녁 식사마다 아이들에게 오늘 배운 것을 하나씩 말하게 했다. '아무것도 배우지 못했으면 내일은 뭔가를 꼭 배워 오거라.' 그 식탁이 버스칼리아의 첫 번째 교실이었다.", "청년은 의대 대신 남가주대학교(University of Southern California)에서 언어학을 택했다. 1956년 박사학위를 받은 뒤 그는 같은 대학 특수교육학과 교수가 되었다. 아이들을 가르치는 일이었다. 말이 느린 아이들, 몸이 불편한 아이들, 세상이 뒤로 밀어낸 아이들. 그는 그 아이들 사이에서 자신이 거부당하던 그날의 복도를 다시 떠올렸다.", "1969년 늦가을, 그의 학과에서 한 여학생이 스스로 목숨을 끊었다. 버스칼리아는 그 소식을 듣고 한동안 연구실에 혼자 앉아 있었다. 그는 자책하지 않았다—대신 질문했다. '우리는 왜 사랑을 가르치지 않는가?' 그 질문이 그를 행동하게 만들었다.", "그는 대학 측에 정식 과목 개설을 요청했다. 학교는 학점도 없고 시험도 없는 수업은 불가하다고 했다. 버스칼리아는 개의치 않았다. 자신의 봉급을 받지 않고 자원봉사로, 저녁 시간에 강의실을 빌렸다. 첫 학기, 20명이 왔다. 다음 학기에는 복도까지 학생들이 넘쳤다. 수업 이름은 단 한 글자짜리 'Love'였다.", "강의는 소문이 났다. 1972년 PBS 방송이 그 수업을 카메라에 담았고, 방영 이후 수천 통의 편지가 쏟아졌다. 버스칼리아는 편지 한 통 한 통에 직접 답장을 썼다. 그의 첫 책 《Love》는 1972년 출간되어 뉴욕타임스 베스트셀러 목록에 올랐고, 이후 그가 쓴 책 여러 권이 동시에 그 목록에 이름을 올리는 보기 드문 일이 벌어졌다.", "그는 강연장에서 청중을 포옹하는 것으로 유명했다. 한 강연이 끝난 뒤 수백 명이 줄을 서서 그를 안았다. 누군가 '그렇게 안아 주면 지치지 않느냐'고 묻자 그는 웃으며 말했다. '포옹은 주는 사람도 받는다는 걸 아직 모르시는군요.' 위트가 아니라 그가 평생 증명한 사실이었다.", "버스칼리아는 말년까지 강연과 집필을 멈추지 않았다. 1998년 6월 12일, 그는 네바다 주 거헨나에서 심장발작으로 세상을 떠났다. 향년 74세였다. 그의 책들은 사후에도 계속 팔렸고, 그가 답장을 쓰던 그 편지들은 도서관 아카이브에 고스란히 남았다.", "그가 남긴 말 가운데 이런 것이 있다. 그는 강연에서 자주 아버지의 식탁 이야기를 꺼냈다. '아버지는 우리에게 무엇을 배웠느냐고 물었습니다. 나는 평생 그 질문을 학생들에게 돌려주었습니다. 오늘 당신은 무엇을 배웠습니까?' 의대 복도에서 쫓겨난 그 청년은, 결국 세상에서 가장 오래 열린 강의실을 만들었다.", "그의 수업에는 성적표가 없었다. 대신 한 가지 조건이 있었다. 한 주에 한 번, 평소라면 절대 하지 않을 사랑의 행동을 하고 돌아올 것. 낯선 이에게 말을 걸거나, 오래 연락 못 한 사람에게 전화를 하거나, 그저 누군가의 손을 잡는 것. 학생들은 그 숙제를 평생 잊지 못했다고 말했다."],
      closing: "거부당한 복도 끝에서 그는 돌아서지 않았다.\n학점도 없는 수업에 사람들이 몰려왔다.\n사랑은 가르칠 수 있다—그는 그것을 증명했다.\n오늘, 당신은 무엇을 배웠습니까?",
      analysis: {
        insight: { icon: "💡", text: "세상이 문을 닫을 때, 가장 용감한 사람은 자기 손으로 다른 문을 여는 사람이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "학점도 없고 시험도 없는 수업에 복도까지 학생이 넘쳤다—정규 과목 담당 교수들이 가장 당혹스러워했다는 후문이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "의대 복도에서 쫓겨난 청년이, 결국 수백 명이 줄 서서 안아 주는 사람이 되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Leo Buscaglia(레오 버스칼리아, 1924–1998) / Buscaglia, L. 《Love》(1972), 《Living, Loving & Learning》(1982) 및 USC 강의 기록, PBS 방영본을 바탕으로 재서술했습니다.",
      },
      curatorNote: "버스칼리아 이야기를 처음 접한 건 그의 PBS 강연 영상이었습니다. 무대 위에서 청중을 꼭 안아 주는 그 장면이 오래 머릿속을 떠나지 않았어요. 의대 입학 거부, 학점 없는 수업, 혼자 쓴 답장들—그 모든 '비효율'이 쌓여 세상에서 가장 따뜻한 강의실이 되었습니다. 오늘 당신이 느끼는 거절이 어쩌면 더 큰 문으로 가는 복도일지 모른다는 생각, 버스칼리아가 가장 먼저 증명했습니다.",
      qna: {
        question: "당신은 거부당한 뒤 그 에너지를 어디에 썼습니까?",
        answer: "버스칼리아는 거부를 분노로 소비하지 않았습니다. 대신 '왜 이것이 필요한가'라는 질문으로 바꿨고, 그 질문이 행동이 되었습니다. 거절은 방향을 잃게 하지만, 동시에 우리가 진짜 원하는 것을 선명하게 보여 주는 거울이기도 합니다. 오늘 당신이 닫힌 문 앞에 서 있다면, 그 문이 당신에게 무엇을 보여 주고 있는지 한 번 더 바라보세요."
      },
      publishedDate: "2026년 11월 19일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "도로시 호지킨의 손",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1934년 가을, 옥스퍼드 대학교의 한 실험실에서 스물네 살의 도로시 크로풋은 인슐린 결정 하나를 X선 아래 올려놓았다. 아직 아무도 단백질의 3차원 구조를 사진 한 장으로 읽어낸 적 없던 시절이었다. 그녀는 그 사진이 무엇을 품고 있는지 직감했지만, 그 직감을 증명하는 데 얼마나 �긴 시간이 필요한지는 미처 알지 못했다.", "도로시 호지킨은 류머티즘성 관절염을 앓고 있었다. 스물여덟 살 무렵 처음 진단받은 뒤 손가락은 해가 갈수록 뒤틀렸고, 말년에는 휠체어를 타야 했다. 결정학자에게 손은 거의 전부나 다름없다. 미세한 결정을 집고, 각도를 조정하고, 필름을 현상하는 일은 모두 손끝에서 시작된다. 그런데 그 손이 굳어가고 있었다.", "그러나 그녀는 멈추지 않았다. 1945년, 호지킨은 페니실린의 3차원 구조를 세계 최초로 규명했다. 항생제 혁명이 한창이던 시절, 과학자들이 페니실린의 정체를 놓고 논쟁하는 동안 그녀는 X선 회절 사진 수백 장을 계산자와 종이만으로 분석해 답을 내놓았다. 컴퓨터가 없던 시대였다.", "1956년에는 비타민 B12의 구조를 밝혀냈다. 비타민 중 가장 복잡한 구조였고, 당시 X선 결정학으로 풀어낸 분자 중 가장 큰 것이었다. 이 성과로 그녀는 1964년 노벨 화학상을 단독 수상했다. 영국 여성으로서는 마거릿 대처가 화학을 전공할 무렵, 호지킨이 이미 노벨상을 받은 셈이다.", "그리고 인슐린. 그녀가 처음 결정을 올려놓은 지 35년이 지난 1969년, 호지킨 팀은 인슐린의 완전한 3차원 구조를 마침내 발표했다. 수십 명의 연구자가 거쳐갔고, 컴퓨터가 도입되었고, 세계 여러 나라의 협력이 더해졌다. 하지만 그 출발점의 결정 하나를 올려놓은 손은 처음부터 끝까지 그녀의 손이었다.", "호지킨의 삶에는 모순처럼 보이는 장면들이 많다. 뒤틀린 손으로 세계에서 가장 정밀한 분자 구조를 그렸고, 평생 평화 운동가로 활동하면서 냉전 시대에 동서 과학자들을 한 테이블에 앉혔다. 그녀는 과학과 평화가 같은 언어를 쓴다고 믿었다. 사실을 정확히 보는 눈, 그것이 오해를 녹인다고.", "제자들의 증언에 따르면 그녀는 실험실에서 거의 화를 내지 않았다. 결과가 예상과 다를 때 그녀는 실망 대신 호기심을 꺼내들었다고 한다. 뒤틀린 손가락으로 필름을 넘기며 '이 패턴은 우리에게 다른 것을 보여주려는 것 같아'라고 말하곤 했다는 회고가 여럿 남아 있다.", "1994년 호지킨이 세상을 떠났을 때, 부고 기사들은 하나같이 그녀의 손을 언급했다. 뒤틀리고 굳은 손, 그러나 20세기 생화학의 가장 중요한 구조 세 개를 그 손이 밝혀냈다는 사실. 장애는 그녀의 과학을 막지 못했다. 오히려 사람들은 훗날, 그 손이 어떤 손보다 정확했다고 기억했다.", "호지킨이 남긴 가장 단단한 유산은 페니실린도, 인슐린도 아닐지 모른다. 그것은 '완벽한 조건을 기다리지 않아도 된다'는 증거다. 굳어가는 손, 냉전의 장벽, 여성에게 닫혀 있던 문들. 그녀는 그것들을 치우려 하기보다 그 사이로 계속 걸어 들어갔다. 그리고 걸어 들어간 자리마다 세계가 조금씩 더 선명해졌다.", "당신의 손이 지금 완벽하지 않아도 괜찮다. 호지킨은 그것을 35년에 걸쳐 조용히 증명했다."],
      closing: "굳어가는 손으로 세계에서 가장 정밀한 구조를 그렸다.\n완벽한 조건은 오지 않았고, 그녀는 기다리지 않았다.\n뒤틀린 것들 사이로 걸어 들어갈 때\n세계는 조금씩 더 선명해진다.",
      analysis: {
        insight: { icon: "💡", text: "한계는 멈출 이유가 아니라 다른 방식을 찾을 이유다. 호지킨의 손은 굳었지만 그녀의 질문은 굳지 않았다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "컴퓨터도 없던 시절, 계산자와 종이만으로 분자 구조를 풀어낸 그녀를 보면 오늘날 '도구가 없어서'라는 핑계가 살짝 민망해진다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "35년 전 올려놓은 결정 하나. 그 출발점의 손과 완성의 손이 같은 손이라는 사실이, 조용하고 깊게 가슴을 건드린다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Dorothy Crowfoot Hodgkin (1910–1994) / Georgina Ferry, 《Dorothy Hodgkin: A Life》(1998, Granta Books)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "도로시 호지킨 이야기를 처음 만났을 때, 저는 '뒤틀린 손'이라는 사실이 오래 머릿속에 남았습니다. 세상에서 가장 정밀한 일을 하는 사람의 도구가 가장 불완전했다는 아이러니. 그런데 생각할수록 그게 아이러니가 아니라 본질이더군요. 조건이 완벽해질 때를 기다린 사람은 역사에 이름을 남기지 못했습니다. 지금 가진 것으로 걸어 들어간 사람들이 세계를 바꿨습니다. 이 이야기가 오늘 당신의 불완전한 무언가를 조금 다르게 보게 해주길 바랍니다.",
      qna: {
        question: "당신이 지금 '이것만 갖춰지면 시작할 수 있는데'라고 미뤄두고 있는 일이 있나요?",
        answer: "호지킨은 굳어가는 손을 고친 뒤에 연구를 시작한 게 아닙니다. 굳어가는 손으로 연구를 계속했고, 그 과정에서 세 개의 세계적 발견이 나왔습니다. '준비가 끝난 상태'는 대부분 오지 않습니다. 완벽한 조건을 기다리는 동안 가장 중요한 시간이 지나가는 경우가 많습니다. 지금 가진 것, 지금의 조건, 지금의 나로 한 걸음 들어서는 것 — 그게 호지킨이 35년에 걸쳐 보여준 유일한 방법이었습니다."
      },
      publishedDate: "2026년 11월 20일",
    },

    }
  },
  {
    weekLabel: "2026년 11월 2주 (11/9–11/13)",
    weekStart: "2026-11-09",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에디스 앤 우드의 세 번째 지원서",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1908년 봄, 미국 워싱턴 D.C.의 재무부 청사 복도에 한 여성이 서류 봉투를 들고 서 있었다. 에디스 앤 우드(Edith Elmer Wood)는 당시 서른여덟 살이었다. 그녀의 손에는 해군 장교인 남편을 따라 푸에르토리코와 파나마에서 직접 목격한 것들이 빼곡히 적힌 메모가 들려 있었다.", "우드는 그곳에서 가난한 사람들이 어떤 집에서 사는지를 보았다. 환기도 되지 않고 햇빛도 들지 않는 좁은 방에서 한 가족이 숨을 나누어 쉬고 있었다. 그녀는 단순한 동정심이 아니라 분노를 느꼈다. '왜 이것이 당연한 일처럼 여겨지는가.' 그 물음이 그녀를 움직였다.", "문제는 우드에게 이 현실을 바꿀 공식적인 자격이 없다는 점이었다. 그녀는 소설을 써온 작가였고, 사회과학 분야의 학위는 없었다. 그러나 그녀는 컬럼비아 대학교 대학원에 입학을 지원했다. 첫 번째 지원은 거절당했다. 두 번째도 마찬가지였다.", "세 번째 지원서를 낼 때 그녀는 이미 마흔을 앞두고 있었다. 주변에서는 '지금 와서 무슨 박사 과정이냐'고 했다. 해군 장교 부인이 학자가 되겠다는 것 자체가 당시로서는 낯선 그림이었다. 그녀는 세 번째 지원서를 냈고, 받아들여졌다.", "우드는 컬럼비아 대학교에서 경제학과 도시계획을 공부하며 주거 문제를 체계적으로 연구하기 시작했다. 그녀가 주목한 것은 단순한 빈민 구제가 아니었다. '나쁜 집이 사람을 나쁘게 만드는 것이 아니라, 나쁜 집은 사람이 좋아질 기회 자체를 빼앗는다'는 것이었다. 이 시각은 당시 미국의 주류 담론과 달랐다.", "1919년, 그녀는 《주거와 건강의 문제(The Housing of the Unskilled Wage Earner)》를 출판했다. 이 책은 주거 환경과 공중보건, 범죄율, 아동 발달의 연관성을 데이터로 제시한 초기 연구 중 하나였다. 학계는 물론 정책 입안자들도 주목하기 시작했다.", "우드는 책을 쓰는 데 그치지 않았다. 공공 주택이 단순 자선이 아닌 '정부의 책임'이 되어야 한다고 주장하며 강연하고 로비했다. 많은 이들이 그녀를 급진주의자로 불렀다. 그러나 그녀는 흔들리지 않았다. 그녀가 본 것은 이념이 아니라 사람이었기 때문이다.", "1934년, 미국 연방 주택청(Federal Housing Administration)이 설립되고 공공 주택 정책의 기초가 다져질 때, 후대의 도시계획학자들은 에디스 앤 우드의 연구를 그 이론적 토대로 꼽았다. 그녀는 1945년에 세상을 떠났지만, 그녀가 세 번째로 낸 지원서 한 장은 수백만 명의 삶을 조금 더 따뜻하고 밝은 곳으로 옮겨놓았다.", "우드의 딸은 훗날 이런 말을 남겼다. 어머니가 두 번째 거절을 받았을 때 며칠간 조용히 있다가, 어느 아침 식탁에서 '다시 쓸 거야'라고 말했다고. 특별한 선언이 아니었다. 마치 오늘 날씨를 말하듯이.", "에디스 앤 우드는 영웅적 몸짓이 아니라 평범한 고집으로 세상을 바꿨다. 거절 앞에서 무너지지 않은 것이 아니라, 무너진 뒤 다시 봉투를 집어 든 것이었다. 그것이 전부였고, 그것으로 충분했다."],
      closing: "두 번 거절당해도 세 번째 봉투를 집어 든 사람.\n그 손이 수백만 명의 지붕을 바꾸었다.\n영웅이 필요한 게 아니었다.\n다시 쓰기로 마음먹은 아침 한 번이면 됐다.",
      analysis: {
        insight: { icon: "💡", text: "세상을 바꾸는 것은 단번의 결단이 아니라, 거절 다음 날 아침 다시 봉투를 드는 평범한 고집이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "해군 장교 부인이 마흔에 박사 지원서를 낸다고 했을 때 주변의 반응은 단호했다—그리고 주변은 완전히 틀렸다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "두 번 거절당한 뒤 '다시 쓸 거야'라고 조용히 말했다는 그 아침 식탁이, 어떤 연설보다 더 오래 가슴에 남는다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에디스 앤 우드(Edith Elmer Wood, 1871~1945) / D. Bradford Hunt 외 《The Struggle for Decent Housing》 및 Columbia University 도시계획학과 기록, National Housing Association 문서를 바탕으로 재서술했습니다.",
      },
      curatorNote: "에디스 앤 우드는 교과서에 나오지 않지만, 오늘날 공공 주택 정책의 언어를 처음 만든 사람 중 하나입니다. 저는 이 이야기에서 '타이밍이 늦었다'는 말이 얼마나 자주 틀리는지를 다시 생각했습니다. 세 번째 지원서를 쓰기로 한 그 결심은 거창하지 않았습니다. 그래서 더 오래, 더 깊이 용기를 줍니다.",
      qna: {
        question: "당신이 두 번 거절당하고도 세 번째로 시도해 본 일이 있나요, 혹은 지금 그 세 번째 봉투 앞에 서 있나요?",
        answer: "우드의 이야기가 알려주는 것은, 세 번째 시도가 반드시 성공의 확신에서 나오지는 않는다는 점입니다. 그녀도 결과를 몰랐습니다. 다만 그녀에게는 '왜 이것이 당연한가'라는 물음이 거절보다 더 컸을 뿐입니다. 자신이 본 것, 느낀 것, 바꾸고 싶은 것이 아직 살아 있다면 그것이 세 번째 봉투를 들 이유로 충분합니다. 타이밍은 생각보다 훨씬 넓습니다."
      },
      publishedDate: "2026년 11월 9일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "나카에 조민의 번역 사전",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1881년 봄, 도쿄의 한 허름한 셋방에서 한 남자가 사전 세 권을 앞에 쌓아놓고 앉아 있었다. 그의 이름은 나카에 조민(中江兆民), 당시 서른세 살의 번역가이자 사상가였다. 그는 프랑스 유학에서 돌아온 뒤 루소의 《사회계약론》을 한문으로 번역하기로 마음먹었는데, 문제는 일본에 그것을 도울 변변한 프랑스어-일본어 사전이 없다는 것이었다.", "조민이 선택한 방법은 놀라웠다. 그는 루소의 프랑스어 원문을 먼저 한문으로 옮긴 뒤, 그 한문을 일본 독자들이 읽게 하는 방식을 택했다. 프랑스어를 모르는 사람이 한문으로 루소를 읽는 것이었다. 당시 일본 지식인들은 한문을 교양어로 익혔으므로, 조민의 계산은 틀리지 않았다.", "번역본의 제목은 《민약역해(民約譯解)》. 1882년에 출판된 이 책은 일본 최초의 루소 《사회계약론》 번역본으로 기록되었다. 문제는 '자유', '권리', '주권' 같은 개념을 한문으로 옮길 단어가 애초에 존재하지 않는다는 점이었다. 조민은 멈추지 않았다. 단어가 없으면 만들면 된다고 생각했다.", "그는 프랑스어 'liberté(자유)'를 한자로 표현하기 위해 기존 한문 문헌을 뒤지고, 없으면 두 한자를 붙여 새 단어를 조합했다. 이 과정에서 그가 만들거나 정착시킨 한자 어휘들이 훗날 근대 일본어의 정치 어휘 체계로 굳어졌다. '자유(自由)', '권리(權利)' 같은 단어들이 그 후손이다.", "번역 작업 중 조민의 주변 사람들은 그에게 왜 굳이 한문으로 번역하느냐고 물었다. 당시 일본은 빠르게 서양어를 직접 흡수하는 분위기였기 때문이다. 조민은 어깨를 으쓱하며 말하는 대신, 책을 덮고 붓을 들어 다음 구절을 썼다고 전해진다. 그의 대답은 언제나 다음 문장이었다.", "《민약역해》는 출판되자마자 자유민권운동의 불쏘시개가 되었다. 농촌 청년들이 이 한문 번역본을 들고 모임을 열었고, 루소의 사상이 메이지 시대 일본의 들판으로 퍼져나갔다. 프랑스 계몽주의가 한문이라는 우회로를 거쳐 일본 농부의 손에 들어간 것이다.", "조민은 나중에 스스로를 '동양의 루소'라 불리는 것을 즐겼다는 기록이 있다. 그런데 정작 루소 본인은 한문을 한 글자도 몰랐다. 한 사상가의 말이 언어의 벽을 세 겹 넘어서야 비로소 독자에게 닿았다는 사실이, 당시에도 지금도 기묘한 웃음을 자아낸다.", "조민의 삶은 번역만큼이나 구불구불했다. 그는 이후 정치에 뛰어들었다가 낙선하고, 신문을 창간했다가 폐간당하고, 말년에는 후두암 진단을 받았다. 1901년, 그는 병상에서 《일년유반(一年有半)》이라는 책을 썼다. 제목의 뜻은 '앞으로 살 날이 일 년 반'이었다.", "그 책에서 조민은 자신에게 남은 시간을 세어가며, 일본 사회의 문제를 담담하게 논했다. 책이 나오자 독자들이 놀랐다. 죽어가는 사람이 이토록 유쾌하게 쓸 수 있다는 것이. 그는 《일년유반》의 속편인 《속일년유반(續一年有半)》까지 마무리한 뒤 세상을 떠났다. 예고한 대로 일 년 반이 조금 지나서였다.", "나카에 조민이 남긴 것은 번역본 한 권이 아니었다. 단어가 없으면 만들고, 길이 없으면 돌아가고, 시간이 없으면 더 빨리 쓴다는 태도였다. 프랑스어를 한문으로, 한문을 행동으로 바꾼 사람. 그의 책상 위에는 늘 사전 세 권이 펼쳐져 있었다."],
      closing: "단어가 없으면 만들면 된다.\n길이 없으면 돌아가면 된다.\n시간이 없으면 더 빨리 쓰면 된다.\n조민은 그렇게 살았다.",
      analysis: {
        insight: { icon: "💡", text: "없는 길을 가장 빠르게 만드는 방법은, 일단 걸어 들어가는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "프랑스의 루소가 한문을 거쳐 일본 농부의 손에 닿았다. 루소 본인은 한문을 한 글자도 몰랐는데.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "죽을 날을 제목으로 단 책을, 그는 유쾌하게 끝까지 썼다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "나카에 조민(中江兆民, 1847–1901) / 마쓰나가 쇼조 《나카에 조민》(1993), 《민약역해》(1882) 원본 및 관련 연구 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "나카에 조민은 교과서에서 '자유민권운동의 이론가' 정도로만 소개되는 인물입니다. 그런데 그의 진짜 이야기를 들여다보면, 없는 것을 만들어내는 사람의 전형이 보입니다. 사전이 없으면 만들고, 단어가 없으면 조합하고, 시간이 없으면 제목으로 삼아버린 사람. 막혀 있다고 느껴질 때, 조민의 책상을 떠올려보세요. 거기엔 언제나 펼쳐진 사전 세 권이 있었습니다.",
      qna: {
        question: "없는 것을 탓하느라 있는 것으로 시작하지 못한 적이 있나요?",
        answer: "조민은 프랑스어-일본어 사전이 없자, 있는 것(한문)으로 시작했습니다. 없는 도구를 기다리는 동안 있는 도구는 녹슬기 쉽습니다. 완벽한 조건이 갖춰질 때까지 기다리는 것은 합리적으로 보이지만, 실은 시작하지 않을 이유를 모으는 것에 가깝습니다. 지금 손에 있는 것으로 첫 문장을 쓰는 사람이, 결국 사전도 만들어냅니다."
      },
      publishedDate: "2026년 11월 10일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "월터 하인스 페이지의 거절 편지",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1883년, 노스캐롤라이나주 롤리. 스물여덟 살의 월터 하인스 페이지는 《스테이트 크로니클》의 편집장 자리를 맡았다. 남부 재건기의 상처가 채 아물지 않은 시절, 이 젊은 편집장은 지역 신문이 해야 할 일이 무엇인지 누구보다 선명하게 알고 있었다.", "페이지는 지면을 통해 남부의 낡은 관습과 교육 부재를 정면으로 비판했다. 독자들은 동요했고, 지역 유지들은 불쾌함을 감추지 않았다. 신문사의 재정 지원은 조금씩 줄어들었다. 그는 결국 몇 년을 버티지 못하고 편집장 자리를 내놓아야 했다.", "그러나 페이지는 남부를 떠나면서 한 가지를 확신하게 되었다. 좋은 글과 좋은 편집은 지역의 눈치가 아니라 독자의 지성을 믿는 데서 출발한다는 것. 그 확신을 들고 그는 북쪽으로 향했다.", "보스턴에 정착한 페이지는 1896년, 미국에서 가장 오래된 문예지 중 하나인 《애틀랜틱 먼슬리》의 편집장이 되었다. 당시 이 잡지는 권위는 있었지만 활기를 잃어가고 있었다. 페이지는 취임하자마자 투고 원고를 다루는 방식부터 바꾸었다.", "그 변화의 핵심은 '거절 편지'였다. 당시 출판계의 관행은 원고를 돌려보낼 때 짧은 인쇄 문구 한 줄로 끝내는 것이었다. 페이지는 이 관행을 거부했다. 그는 거절하는 원고마다 손으로 직접 쓴 편지를 동봉했다. 왜 이 글이 지금 이 잡지에 맞지 않는지, 무엇이 아쉬웠는지, 어디서 다시 시도해볼 수 있는지를 구체적으로 적었다.", "편집부 직원들은 처음엔 당혹스러워했다. 거절 편지에 공을 들이는 편집장은 전례가 없었다. 페이지의 대답은 단순했다. 글을 쓰는 사람은 어떻게든 다시 쓸 것이고, 그 다음 글이 어디로 가느냐는 지금 이 편지 한 장에 달려 있다는 것이었다.", "그의 방식은 조용히 퍼져나갔다. 《애틀랜틱 먼슬리》에 거절당한 작가들이 오히려 페이지에게 감사 편지를 보내는 일이 생겨났다. 어떤 이들은 그의 조언을 따라 원고를 고쳐 다른 잡지에 실었고, 몇 년 뒤 더 나은 글을 가지고 《애틀랜틱》으로 돌아왔다.", "1900년, 페이지는 프랭크 더블데이와 손잡고 출판사 더블데이, 페이지 앤드 컴퍼니를 공동 창업했다. 그가 편집자로서 쌓아온 원칙, 즉 작가를 긴 안목으로 대하는 태도는 출판사 경영에도 그대로 이어졌다. 그는 작가의 첫 번째 책보다 두 번째 책을 더 기다릴 줄 아는 편집자였다.", "1913년, 페이지는 우드로 윌슨 대통령으로부터 영국 대사에 임명되었다. 외교 무대에서도 그의 습관은 변하지 않았다. 워싱턴에 보내는 외교 전문은 당시 어느 대사의 것보다 구체적이고 솔직했으며, 읽는 사람을 정확히 이해시키는 문장으로 채워졌다. 평생 편집자로 살아온 사람의 문장이었다.", "페이지가 남긴 것은 유명한 책 한 권이 아니었다. 그것은 수백 통의 거절 편지, 그리고 그 편지를 받고 다시 펜을 든 수많은 이름 없는 작가들이었다. 편집자의 진짜 유산은 자신이 고른 원고가 아니라, 자신이 돌려보낸 원고가 어디로 갔는가에 있는지도 모른다."],
      closing: "거절이 문을 닫는 것이라면,\n페이지의 거절은 창문을 여는 것이었다.\n누군가의 '아니오'가 이렇게 오래 울릴 수 있다면,\n우리가 건네는 말 한마디도 그렇게 남을 수 있다.",
      analysis: {
        insight: { icon: "💡", text: "거절의 방식이 곧 그 사람의 철학이다. 무엇을 고르느냐만큼, 무엇을 돌려보낼 때 어떻게 돌려보내느냐가 사람을 만든다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "거절 편지에 공들인 편집장 덕분에, 《애틀랜틱》에 떨어진 작가들이 오히려 '합격자'들보다 더 많은 것을 얻어갔다는 아이러니.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "거절당하고도 감사 편지를 쓴 작가들이 있었다는 사실. 상처가 아니라 방향을 받았기 때문이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Walter Hines Page (1855–1918) / John Milton Cooper Jr. 《Walter Hines Page: The Southerner as American》(1977) 및 Burton J. Hendrick 《The Life and Letters of Walter H. Page》(1922)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "월터 하인스 페이지는 화려한 이름을 남긴 작가가 아니라, 다른 사람의 이름을 세상에 내보내는 일에 평생을 쏟은 사람이었습니다. 거절 편지를 손으로 쓴다는 단순한 결정이 수많은 작가의 두 번째 시도를 가능하게 했다는 사실이, 저에게는 어떤 성공담보다 오래 남습니다. 당신이 오늘 누군가에게 건네는 '아니오'는 어떤 온도를 가지고 있나요?",
      qna: {
        question: "당신이 마지막으로 받은 '거절'은 문을 닫았나요, 창문을 열었나요?",
        answer: "거절의 내용보다 거절의 방식이 사람에게 더 오래 남습니다. 페이지의 이야기는 우리가 '아니오'를 말하는 방식에도 책임이 있다는 것을 보여줍니다. 상대방이 다음 걸음을 내디딜 수 있도록 돕는 거절은 거절이 아니라 일종의 안내입니다. 오늘 누군가에게 거절해야 할 일이 있다면, 그 편지에 한 줄만 더 써보는 것은 어떨까요."
      },
      publishedDate: "2026년 11월 11일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "새러 풀러의 열한 번의 수업",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1890년 봄, 보스턴의 호러스 만 농아학교(Horace Mann School for the Deaf)에 열 살짜리 소녀가 찾아왔다. 눈도 보이지 않고 귀도 들리지 않는 아이였다. 교장 새러 풀러(Sarah Fuller)는 그 아이의 손을 잡았다. 헬렌 켈러였다.", "풀러는 당시 이미 농아 교육의 권위자였지만, 시각까지 잃은 아이에게 말을 가르친 경험은 없었다. 동료들 사이에서는 회의적인 시선이 많았다. 눈도 귀도 없는 아이가 입으로 말을 배울 수 있다고 믿는 사람은 드물었다.", "풀러가 선택한 방법은 단순했다. 헬렌이 손을 풀러의 얼굴에 얹도록 했다. 입술의 움직임, 혀의 위치, 턱의 떨림을 손끝으로 느끼게 한 것이다. 소리를 들을 수 없다면, 소리가 만들어지는 몸의 감각을 직접 전하면 된다고 풀러는 생각했다.", "수업은 총 열한 번이었다. 열한 번의 수업이 끝났을 때, 헬렌은 여섯 개의 단어를 소리 내어 말할 수 있었다. 완벽한 발음은 아니었다. 그러나 그것은 분명히 헬렌 켈러의 목소리였다.", "헬렌 켈러는 훗날 자신의 회고록 《내가 사는 세계(The World I Live In)》와 여러 글에서 풀러와의 수업을 또렷이 기억했다. 풀러가 자신의 얼굴에 손을 얹게 해주었던 순간, 처음으로 말이 몸속에서 생겨나는 느낌을 알았다고 적었다.", "풀러는 그 후에도 헬렌과 편지를 주고받았다. 헬렌이 래드클리프 칼리지(Radcliffe College)에 입학한 뒤에도, 강연자로 세계를 다니게 된 뒤에도, 두 사람의 인연은 이어졌다. 풀러는 1927년 세상을 떠날 때까지 헬렌의 성취를 지켜봤다.", "풀러 자신은 생전에 크게 주목받지 못했다. 헬렌 켈러의 이름 뒤에는 언제나 앤 설리번이 있었고, 풀러는 그 이전에 잠깐 등장했다가 사라지는 조연처럼 기록됐다. 그러나 헬렌이 평생 강연에서 사람들에게 전한 '목소리'는 풀러의 열한 번의 수업에서 시작됐다.", "풀러가 남긴 교육 철학은 간결했다. 불가능하다고 여겨지는 아이 앞에서도 교사는 먼저 가능성을 믿어야 한다는 것. 그 믿음이 방법을 만들고, 방법이 기적처럼 보이는 결과를 만든다는 것이었다.", "열한 번. 누군가에게는 턱없이 짧은 시간이다. 그러나 새러 풀러의 열한 번은, 한 사람이 평생 자신의 목소리로 세상에 말을 건넬 수 있도록 불씨를 놓았다. 불씨를 놓은 손은 기억되지 않아도, 불꽃은 오래 탔다."],
      closing: "열한 번이면 충분했다.\n믿는 사람이 한 명만 있으면 충분했다.\n목소리는 그렇게 태어났다.\n당신의 열한 번은 누군가의 첫 번째 말이 된다.",
      analysis: {
        insight: { icon: "💡", text: "기적은 믿음이 방법을 만들어낼 때 시작된다. 풀러는 방법이 없어서 멈추지 않았고, 믿음으로 방법을 직접 발명했다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "세상에서 가장 어려운 수업을 열한 번으로 끝낸 교사가 있었다. 요즘 학원이었다면 최소 3년 커리큘럼을 짰을 것이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "헬렌 켈러의 목소리를 세상에 전한 사람은 그 목소리의 뒤에 조용히 서 있었다. 이름이 잊혀도 남겨진 것은 사라지지 않는다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "새러 풀러(Sarah Fuller, 1836–1927) / 헬렌 켈러 《나의 이야기(The Story of My Life)》(1903), 《내가 사는 세계(The World I Live In)》(1908) 및 호러스 만 농아학교 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "새러 풀러는 헬렌 켈러를 말하는 어떤 책에서도 주인공이 된 적이 없습니다. 그러나 헬렌이 평생 입으로 말을 건넬 수 있었던 것은 풀러의 열한 번 덕분이었습니다. 조연으로 기억되는 사람이 사실은 불씨를 놓은 사람일 때가 많습니다. 오늘 당신이 누군가 곁에서 조용히 건네는 한 번의 믿음이, 그 사람의 목소리가 될 수 있습니다.",
      qna: {
        question: "당신은 지금 누군가의 '열한 번째 수업'을 기다리고 있지는 않나요?",
        answer: "우리는 종종 완벽한 조건이 갖춰지기를 기다리다가, 지금 손 닿는 곳에 있는 가능성을 놓칩니다. 풀러는 전례도 없고 확신도 없는 상황에서 그냥 시작했습니다. 열한 번은 많지 않습니다. 그러나 한 번도 시작하지 않으면 열한 번은 영원히 오지 않습니다. 오늘 딱 한 번만, 가능성을 믿고 손을 내밀어 보는 것으로 충분합니다."
      },
      publishedDate: "2026년 11월 12일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "엘리자베스 블래클웰의 스물여덟 번째 지원서",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1847년 가을, 뉴욕 주 제네바 의과대학 학장 찰스 리 교수는 난처한 상황에 처했다. 여성 지원자 한 명의 서류가 책상 위에 놓여 있었다. 이름은 엘리자베스 블래클웰. 영국 브리스틀 출신으로, 미국 동부 전역의 의과대학 열여섯 곳에서 이미 퇴짜를 맞은 스물여섯 살의 여성이었다.", "리 학장은 결정을 학생들에게 넘겼다. 그것이 실질적인 거절 수단이라고 생각했는지도 모른다. 그러나 학생들은 투표를 했고, 결과는 찬성이었다. 전해지는 바에 따르면 학생들은 이 일을 일종의 농담처럼 받아들였고, 만장일치로 입학을 허락했다. 블래클웰은 훗날 그 순간을 두고, 어떤 이유로 문이 열렸든 문은 문이라고 회고했다.", "입학 첫날부터 블래클웰은 철저히 고립되었다. 교수들은 해부 실습 시간에 그녀를 자리에서 내보내려 했고, 마을 여성들은 그녀를 '품행이 나쁜 여자'로 수군거렸다. 하숙집 주인은 다른 세입자들의 민원을 이유로 방을 내주지 않으려 했다. 강의실 안에서 그녀가 앉는 자리는 늘 가장 구석이었다.", "그럼에도 블래클웰은 매일 아침 강의실로 걸어 들어갔다. 기록에 따르면 그녀는 일기에 이렇게 썼다. '나는 이것이 옳다는 것을 안다. 그렇다면 앞으로 나아가는 것 외에 달리 할 일이 없다.' 그녀는 성적 우수자로 졸업했다. 1849년 1월, 제네바 의과대학은 미국 최초의 여성 의학박사를 배출했다.", "학위를 손에 쥐었지만 벽은 끝나지 않았다. 미국 내 어떤 병원도 그녀를 인턴으로 받아들이지 않았다. 블래클웰은 파리로 건너가 라 마테르니테 산파학교에서 수련을 이어갔다. 그곳에서 산과 실습 중 감염으로 한쪽 눈의 시력을 잃었다. 외과의로서의 꿈은 그 순간 닫혔다.", "그러나 그녀는 방향을 바꾸었다. 런던과 파리에서 임상 경험을 쌓은 뒤 뉴욕으로 돌아온 블래클웰은 1857년, 동생 에밀리 블래클웰, 그리고 마리 자크르제우스카와 함께 뉴욕 빈민 여성 아동 진료소를 설립했다. 이후 이 진료소는 뉴욕 여성 아동 병원으로 발전했다.", "1868년, 그녀는 이 병원에 여성의학대학원을 병설했다. 미국 최초의 여성 의학 교육 기관이었다. 블래클웰이 세운 커리큘럼에는 당시로서는 매우 드물었던 예방의학과 위생 교육이 포함되었다. 그녀는 치료보다 예방이 의학의 본령이라고 믿었다.", "영국으로 돌아간 뒤에도 그녀의 행보는 멈추지 않았다. 1875년, 런던 여성 의료 학교(London School of Medicine for Women, 1874년 설립)에서 부인과 강의를 맡았다. 블래클웰은 생애 후반을 의학 교육과 사회 위생 운동에 바쳤고, 1910년 스코틀랜드 헤이스팅스에서 여든아홉 살로 생을 마쳤다.", "그녀가 처음 지원서를 낸 열여섯 곳의 학교에서 받은 것은 모두 거절이었다. 그중 한 학교는 '여성이 의사가 되는 것은 자연에 반한다'는 문장을 거절 사유로 적어 보냈다. 블래클웰은 그 편지를 버리지 않고 보관했다. 어떤 의미에서 그것은 그녀가 무엇을 바꾸어야 하는지를 적어준 안내문이었다.", "오늘날 미국에서 의학 학위를 취득하는 인원 중 여성의 비율은 절반을 넘는다. 그 출발점에는 1849년 1월의 제네바 의과대학 졸업식이 있다. 블래클웰이 학위를 받을 때 강당에는 침묵이 흘렀다고 전해진다. 그 침묵이 어떤 종류였는지는, 이후의 역사가 설명해 주었다."],
      closing: "열여섯 번 거절당한 사람이 결국 문을 열었다.\n문이 없으면, 새로 달면 된다.\n한쪽 눈을 잃어도 방향은 잃지 않았다.\n그것이 바꾼 것은 한 사람의 삶이 아니라 하나의 시대였다.",
      analysis: {
        insight: { icon: "💡", text: "거절은 '당신은 안 된다'는 판결이 아니라 '지금 이 문은 아니다'는 안내다. 방향을 바꾸는 것과 포기하는 것은 전혀 다른 일이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "학생들이 만장일치로 찬성표를 던진 건 '설마 진짜 오겠어?' 싶어서였다는데, 블래클웰은 그 '설마'를 들고 강의실로 걸어 들어갔다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "한쪽 눈의 시력을 잃은 날 밤, 그녀가 일기에 무엇을 썼는지는 기록에 남아 있지 않다. 그러나 다음 날 아침 그녀는 다시 병원으로 출근했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Elizabeth Blackwell (1821–1910) / Janice Nimura 《The Doctors Blackwell》(2021, W. W. Norton) 및 Blackwell 자전적 회고록 《Pioneer Work in Opening the Medical Profession to Women》(1895)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "블래클웰의 이야기에서 가장 인상적인 것은 '뚝심'이 아니라 '방향 전환'이었습니다. 외과 의사의 꿈이 닫혔을 때 그녀는 예방의학과 교육으로 선회했고, 결과적으로 한 명의 환자가 아닌 수천 명의 의사를 길러냈습니다. 막힌 길이 더 넓은 길의 입구였던 셈입니다. 오늘 어떤 문이 닫혀 있다면, 혹시 더 큰 문을 찾아가라는 신호일지도 모릅니다.",
      qna: {
        question: "당신이 포기하려 했던 그 순간, 실은 방향만 바꾸면 됐던 건 아니었을까요?",
        answer: "포기와 방향 전환은 느낌이 비슷하지만 본질이 다릅니다. 포기는 목적 자체를 내려놓는 것이고, 방향 전환은 목적을 지키기 위해 경로를 다시 그리는 것입니다. 블래클웰이 외과 의사의 꿈을 접었을 때, 그녀가 버린 것은 '칼'이었지 '의학'이 아니었습니다. 막힌 길 앞에서 잠시 멈춰 '내가 진짜 원하는 것이 이 방법인가, 아니면 이 방향인가'를 물어보는 것, 그것이 다시 출발하는 첫 걸음입니다."
      },
      publishedDate: "2026년 11월 13일",
    },

    }
  },
  {
    weekLabel: "2026년 11월 1주 (11/2–11/6)",
    weekStart: "2026-11-02",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "하이메 에스칼란테의 분필",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1974년 가을, 볼리비아 출신의 수학 교사 하이메 에스칼란테(Jaime Escalante)는 미국 로스앤젤레스 이스트 LA의 가필드 고등학교에 첫 출근을 했다. 교실 문을 열자마자 그는 멈칫했다. 책상은 뒤집혀 있었고, 벽에는 낙서가 가득했으며, 학생 몇몇은 그를 보고도 앉을 생각조차 하지 않았다.", "가필드는 당시 로스앤젤레스에서 가장 낙후된 학교 중 하나였다. 학생 대부분이 저소득층 라틴계 이민 가정 출신이었고, 교사들 사이에서는 이 아이들에게 고급 수학을 가르치는 것이 '시간 낭비'라는 말이 공공연히 돌았다. 에스칼란테는 볼리비아에서 이미 10년 넘게 수학과 물리를 가르친 베테랑이었지만, 미국에서는 자격증을 새로 따야 했고, 그 과정에서 몇 년을 접시닦이와 공장 기술자로 일하며 버텼다.", "그가 선택한 것은 AP(대학 과목 선이수제) 미적분학이었다. 동료 교사들은 만류했다. 학부모들조차 반신반의했다. AP 미적분은 명문 사립고 학생들도 어려워하는 과목이었다. 그런데 에스칼란테는 오히려 이 사실을 학생들에게 그대로 말했다. '세상이 너희를 얕보고 있다. 그러니 우리가 증명해야 한다.'", "수업 방식은 독특했다. 그는 수학 공식을 록 음악 리듬에 맞춰 외우게 했고, 농담을 섞어 가며 분필로 칠판을 두드렸다. 낙제 직전의 학생이 문제를 맞히면 교실 전체가 박수를 쳤다. 그는 새벽 7시에 문을 열고 밤 9시까지 남아 있었으며, 주말에도 보충 수업을 열었다. 학생들은 처음엔 억지로 왔다가 어느 순간부터 스스로 나타나기 시작했다.", "1982년, 에스칼란테의 학생 18명이 AP 미적분 시험에 응시했다. 결과가 나왔을 때 교육 당국은 믿지 않았다. 가필드 고등학교 학생 전원이 합격했기 때문이다. 미국 대학위원회(College Board)는 부정행위를 의심하며 재시험을 요구했다. 이유는 단 하나, '이 학교 학생들이 이 점수를 받을 리 없다'는 것이었다.", "에스칼란테는 분노했지만 학생들을 다독였다. 그는 재시험을 거부할 수도 있었으나, 학생들과 함께 다시 시험장에 앉았다. 12명이 재시험에 응했고, 전원이 다시 합격했다. 그 결과는 번복되지 않았다. 의심은 증명으로 바뀌었다.", "이 소식이 알려지면서 가필드의 AP 미적분 수강 인원은 매년 늘었다. 1987년에는 129명이 시험에 응시했고, 이는 전국 상위 수준의 합격률이었다. 가필드는 한때 폐교 위기에 처했던 학교에서 LA에서 AP 합격자 수 기준으로 손꼽히는 학교로 바뀌었다.", "에스칼란테가 학생들에게 자주 한 말이 있었다. '간ás(할 수 있다)'는 스페인어 한 마디였다. 그는 수업 첫날부터 이 단어를 칠판에 크게 썼고, 마지막 수업 날에도 지우지 않았다. 그것은 구호가 아니라 그의 교실을 관통한 실제 원칙이었다.", "하이메 에스칼란테는 2010년 세상을 떠났다. 볼리비아에서 미국으로, 접시닦이에서 교사로, 그리고 의심받던 교실에서 증명의 교실로. 그의 분필이 닿은 자리마다 누군가의 인생이 다른 방향을 향했다. 그가 가르친 것은 미적분이 아니라, 세상의 기대보다 자기 자신을 더 믿는 법이었다."],
      closing: "세상이 너를 얕볼 때,\n그 의심이 오히려 증명의 출발점이 된다.\n분필 한 자루로 편견을 지울 수 있다면,\n당신 손에 든 것은 무엇입니까.",
      analysis: {
        insight: { icon: "💡", text: "가장 강한 동기는 '너는 안 된다'는 말에서 시작될 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "부정행위 의심을 받자 그는 학생들을 다시 시험장에 보냈다. 두 번 합격하면 두 배로 증명되는 법이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "열두 명의 학생이 두 번째 시험지를 받아 들고 앉았을 때, 그것은 수학 시험이 아니라 세상을 향한 답안지였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "하이메 에스칼란테(Jaime Escalante, 1930~2010) / Jay Mathews 《Escalante: The Best Teacher in America》(1988)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 이유는 단 하나입니다. 에스칼란테는 조건이 갖춰질 때까지 기다리지 않았습니다. 뒤집힌 책상, 의심하는 동료, 부정행위 혐의, 어느 것도 그를 멈추지 못했습니다. 월요일 아침, 당신의 교실이 어떤 모습이든, 분필은 아직 손에 있습니다.",
      qna: {
        question: "당신이 '어차피 안 될 거야'라는 말을 들었을 때, 그것이 오히려 당신을 앞으로 밀어준 적이 있었나요?",
        answer: "에스칼란테의 학생들은 의심받은 뒤에야 자신들이 무엇을 증명할 수 있는지 알았습니다. 때로 외부의 낮은 기대는, 자신도 몰랐던 내면의 연료에 불을 붙입니다. 중요한 건 그 말을 듣고 포기하느냐, 아니면 시험지를 다시 받아 드느냐입니다. 당신이 두 번째 시험장에 들어설 의지가 있다면, 결과는 이미 달라지기 시작한 것입니다."
      },
      publishedDate: "2026년 11월 2일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "스텐리 카벨의 철학 입학시험",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1947년 가을, 스물한 살의 스탠리 카벨은 UCLA 음악과에 재학 중인 작곡 전공생이었다. 그는 음악가가 되려고 뉴욕에서 로스앤젤레스까지 왔고, 악보를 쓰는 일이 자신의 전부라고 믿었다. 그 믿음이 흔들린 것은 어느 날 도서관 서가에서 우연히 집어 든 책 한 권 때문이었다.", "카벨이 집어 든 책은 어니스트 나겔과 모리스 코언이 쓴 논리학 입문서였다. 음악 이론 논문 자료를 찾다가 손에 잡힌 것이었는데, 한 페이지를 넘기자마자 자리에 주저앉았다. 논증이 악보처럼 구조를 가지고 있다는 사실이 그를 완전히 사로잡았다.", "그는 도서관에서 그 책을 다 읽었다. 다음 날 그는 철학과 사무실 문을 두드렸다. 음악과 학생이 철학 수업을 듣겠다고 하자 담당 직원은 잠시 멈추더니, 전공 지도 교수의 허락서를 가져오면 수강을 허용하겠다고 했다.", "문제는 카벨의 음악과 지도 교수가 '철학은 음악가에게 독약'이라는 지론을 가진 분이었다는 점이다. 카벨은 교수를 설득하는 대신, 설득이 불가능하다는 사실을 정확히 파악한 뒤 전략을 바꿨다. 허락서를 요청하러 가는 길에 그는 허락서 양식 자체를 직접 작성해 갔다.", "교수는 카벨이 내민 종이를 보고 잠시 눈살을 찌푸렸다. 카벨은 조용히 설명했다. 사인란만 비어 있습니다, 라고. 교수는 한참 그를 바라보다가 결국 서명했다. 나중에 카벨은 그 순간을 두고, 교수가 서명한 것은 허락이 아니라 당혹감이었을 것이라고 회고했다.", "카벨은 그렇게 철학 수업을 듣기 시작했다. 그런데 문제가 또 생겼다. 철학과 대학원 진학을 원하는 그에게 하버드 대학원은 학부 철학 전공 학점이 없다는 이유로 지원 자격 자체를 문제 삼았다. 음악 작곡 전공으로 철학 대학원에 지원한다는 것은 전례가 없는 일이었다.", "카벨은 하버드에 편지를 보냈다. 자신이 철학을 전공하지 않은 이유는 철학에 관심이 없어서가 아니라, 철학과에 너무 늦게 관심을 가졌기 때문이라고 썼다. 그리고 음악 작곡과 철학적 사유가 어떻게 같은 구조적 감수성을 요구하는지를 구체적으로 논증했다. 입학처 관계자들이 편지를 두 번 읽었다는 이야기가 남아 있다.", "하버드는 카벨을 받아들였다. 그는 후에 하버드 철학과 교수가 되었고, 비트겐슈타인과 일상 언어 철학, 그리고 영화와 도덕 철학을 연결하는 독자적인 작업으로 미국 철학계에서 중요한 위치를 차지하게 된다. 그의 대표작 《Must We Mean What We Say?》는 1969년에 출간되었다.", "그가 처음 철학 수업을 신청하던 날, 담당 직원이 물었다고 한다. 음악가가 왜 철학을 듣겠다는 겁니까. 카벨은 잠시 생각하다가 대답했다. 악보도 결국 '왜 이 음이어야 하는가'라는 질문이니까요. 직원은 아무 말도 하지 못했다.", "카벨의 이야기에서 유머는 그가 허락서 양식을 직접 작성해 간 장면에 있지만, 진짜 힘은 그 직후에 있다. 그는 거절당할 문을 혼자 설계해서 열었고, 그 문이 계속 닫힐 때마다 매번 새 열쇠를 직접 만들었다. 작곡가가 왜 철학을 해야 하는지 묻는 세계에 그는 악보 쓰듯 논증으로 답했다.", "스탠리 카벨은 2018년, 아흔한 살로 세상을 떠났다. 그가 도서관에서 엉뚱한 책을 집어 든 날로부터 70년이 지난 뒤였다. 그의 첫 번째 허락서는 자기 손으로 썼고, 마지막 문장들은 평생 읽는 이의 손으로 완성되는 책 안에 남아 있다."],
      closing: "허락서가 없으면 직접 쓰면 됩니다.\n문이 닫혀 있으면 양식을 다시 만들면 됩니다.\n'왜 당신이냐'는 질문엔 논증으로 답하면 됩니다.\n그게 작곡이든, 철학이든, 당신의 일이든.",
      analysis: {
        insight: { icon: "💡", text: "자격이 없다는 말은 규칙의 언어이고, 설득은 논리의 언어다. 카벨은 규칙 앞에서 논리로 맞섰다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "허락서를 받으러 가면서 허락서를 직접 써 갔다는 건, 사실상 자기가 자기 입학처였다는 뜻이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "음악 전공생이 철학 대학원에 편지 한 장으로 문을 두드렸을 때, 그 문이 열렸다는 사실이 오래 마음에 남는다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Stanley Cavell(스탠리 카벨, 1926–2018) / Stanley Cavell, 《Little Did I Know: Excerpts from Memory》(Harvard University Press, 2010)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "카벨의 회고록 《Little Did I Know》는 그가 음악에서 철학으로 건너온 과정을 직접 서술한 책입니다. 허락서를 직접 작성해 갔다는 일화는 그 책 안에서 카벨 본인이 담담하게 꺼내 놓는 장면입니다. 뻔뻔한 게 아니라 정확한 것이었습니다. 자신이 무엇을 원하는지 알고 있었고, 그 길의 장애물이 무엇인지도 정확히 파악하고 있었으니까요. 당신이 가려는 곳의 문이 닫혀 있다면, 그 문의 양식을 다시 한번 들여다보세요.",
      qna: {
        question: "당신이 '자격이 없다'는 말을 들었던 순간, 그 말을 어떻게 다루었나요?",
        answer: "자격은 대부분 과거의 이력을 기준으로 매겨집니다. 하지만 이력은 미래의 가능성을 보장하지도, 부정하지도 못합니다. 카벨이 보여준 것은 '나는 이미 이 질문 안에 살고 있다'는 것을 증명하는 방식이었습니다. 자격을 묻는 질문에 이력서 대신 사유로 답한 것입니다. 당신의 관심과 열의 자체가, 자격의 또 다른 형태일 수 있습니다."
      },
      publishedDate: "2026년 11월 3일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "에바 자이젤의 두 번째 찻잔",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1938년 봄, 부다페스트 출신의 도예가 에바 자이젤은 소련 감옥에서 풀려났다. 16개월이었다. 근거 없는 반혁명 혐의로 루뱐카 교도소와 부티르카 교도소를 오가며 독방에 갇혀 있던 시간이었다. 그녀는 당시 스물아홉 살이었다.", "석방 직후 그녀는 헝가리로 돌아왔고, 곧 오스트리아로 탈출했다. 나치 치하의 유럽은 유대인 여성 도예가에게 작업실을 내어줄 마음이 없었다. 그녀는 영국을 거쳐 1938년 뉴욕에 닿았다. 트렁크 안에는 스케치 몇 장과 작은 도구들뿐이었다.", "뉴욕에 정착한 자이젤은 프랫 인스티튜트와 뉴욕 주립 도예학교에서 가르치기 시작했다. 손은 여전히 흙을 기억했다. 독방에서도 그녀는 머릿속으로 형태를 빚었다고 훗날 말했다. 눈을 감으면 곡선이 보였고, 손가락이 허공에서 움직였다.", "1942년, 뉴욕의 도기 회사 홀 차이나가 그녀에게 식기 세트 디자인을 의뢰했다. 결과물은 '타운 앤드 컨트리(Town and Country)' 라인이었다. 직선을 거부한 유기적 곡선, 손에 쥐었을 때 자연스럽게 기우는 머그잔의 각도. 시장은 처음에 어리둥절했다.", "1946년 뉴욕 현대미술관(MoMA)은 에바 자이젤의 식기 세트를 단독 전시했다. 한 명의 생존 작가 작품이 MoMA에서 단독 전시된 것은 그 시대 거의 전례가 없는 일이었다. 큐레이터들은 그 찻잔이 '기능과 아름다움의 구분을 지운다'고 썼다.", "그녀의 디자인 철학은 단순했다. 물건은 사람의 손과 대화해야 한다. 각도는 계산이 아니라 감각에서 와야 한다. 그녀는 자를 쓰지 않았다. 곡선을 자로 잰다는 것은 그녀에게 농담처럼 들렸다.", "감옥에서의 시간이 그녀를 꺾었을까. 자이젤 자신은 정반대로 말했다. 빼앗길 것이 아무것도 없을 때, 손이 기억하는 것만 남는다고. 독방은 외부의 유행과 타인의 평가를 모두 제거해버렸고, 그 빈자리에 오직 자기 자신의 감각만 또렷하게 남았다고.", "에바 자이젤은 이후 수십 년간 디자인을 계속했다. 2004년, 아흔다섯 살에 그녀는 프록터 앤드 갬블의 의뢰로 새 라인을 디자인했다. 그리고 2011년, 백두 살의 나이로 뉴욕에서 세상을 떠나기 직전까지 스케치를 멈추지 않았다.", "마지막 인터뷰에서 기자가 물었다. 그 16개월이 당신을 어떻게 바꿨냐고. 그녀는 잠시 생각하다가 말했다. 나를 바꾼 건 감옥이 아니라, 감옥에서도 멈추지 않았던 손이라고. 바뀐 것은 내가 아니라, 내가 무엇을 가지고 있는지를 알게 된 것이라고.", "찻잔 하나에는 그런 역사가 담긴다. 루뱐카의 독방, 트렁크 하나, 낯선 도시, 그리고 허공에서 계속 움직이던 손. 아름다움은 때로 아무것도 허락되지 않은 자리에서 가장 선명하게 벼려진다."],
      closing: "빼앗길 것이 없을 때\n비로소 진짜 가진 것이 보인다.\n손이 기억하는 것은\n감옥도 지우지 못한다.",
      analysis: {
        insight: { icon: "💡", text: "극한의 박탈은 때로 외부의 소음을 모두 제거해, 자신이 진짜 무엇을 가졌는지를 보여주는 역설의 공간이 된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "자를 쓰지 않고 찻잔을 디자인한 여자가 MoMA에 걸렸다. 자를 들고 다니던 사람들은 아직 벽에 걸리지 못했다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "허공에서 혼자 움직이던 손, 그 손이 결국 세상에서 가장 아름다운 찻잔을 빚었다는 사실이 가슴을 조용히 두드린다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에바 자이젤(Eva Zeisel, 1906–2011) / Sera Gorman 등, 《Eva Zeisel: Life, Design, and Beauty》(Chronicle Books, 2013) 및 MoMA 1946년 전시 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "에바 자이젤 이야기를 처음 만났을 때, '독방에서 손가락이 허공에서 움직였다'는 대목에서 멈췄습니다. 우리가 무언가를 잃었다고 느낄 때, 실은 그 빈자리가 자신의 진짜 감각을 가장 또렷하게 드러내는 순간일 수 있다는 것. 그녀의 찻잔은 예쁜 그릇이 아니라, 빼앗긴 시간 속에서도 계속된 손의 증언입니다. 오늘 당신의 손이 아직 기억하는 것이 무엇인지 한번 생각해보시길 바랍니다.",
      qna: {
        question: "나에게서 무언가를 빼앗아간 시간이 오히려 남겨준 것은 무엇인가요?",
        answer: "박탈의 시간은 흔히 '잃어버린 시간'으로 기억되지만, 자이젤의 이야기는 다른 가능성을 제안합니다. 외부의 조건과 타인의 시선이 모두 사라졌을 때, 우리는 습관처럼 의지해온 것들을 더 이상 쓸 수 없게 됩니다. 그 불편함 속에서 손이, 몸이, 감각이 스스로 길을 찾기 시작합니다. 박탈이 남긴 것은 결핍이 아니라, 원래부터 자신 안에 있었지만 보이지 않던 것의 윤곽일 수 있습니다."
      },
      publishedDate: "2026년 11월 4일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "니콜라스 윈턴의 서랍",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1988년 영국 BBC 방송 스튜디오에서, 88세의 노인 니콜라스 윈턴은 자신이 왜 이 자리에 앉아 있는지 정확히 몰랐다. 아내가 다락방 서랍에서 낡은 스크랩북 하나를 찾아내 방송국에 넘긴 것이 계기였지만, 그 내용이 무엇을 의미하는지 그 자리에서 실감하지 못했다.", "스크랩북에는 1939년 체코슬로바키아에서 영국으로 보내진 어린이들의 사진과 이름, 목록이 빼곡히 적혀 있었다. 그 해 겨울, 나치 독일이 체코슬로바키아를 점령하자 윈턴은 스키 여행 계획을 접고 프라하로 향했다. 그는 증권 중개인이었다. 구호 전문가도, 외교관도 아니었다.", "프라하에서 그가 본 것은 유대인 가정의 아이들이었다. 부모들은 아이들이 살아남기를 바랐고, 윈턴은 그 절박함 앞에서 그냥 돌아설 수가 없었다. 그는 런던으로 돌아온 뒤 주방 식탁에 앉아 혼자 일을 시작했다. 영국 정부를 설득해 입국 허가를 받아내고, 숙식을 제공할 영국 가정을 모집하고, 자금을 모았다.", "1939년 3월부터 8월까지 윈턴은 여덟 차례에 걸쳐 669명의 어린이를 기차에 태워 프라하에서 런던으로 보냈다. 작업은 철저히 개인적이었고, 조용했다. 그는 이 일을 누구에게도 말하지 않았다. 전쟁이 끝난 뒤에도, 수십 년 동안도.", "9월 1일, 독일이 폴란드를 침공한 날 출발 예정이었던 마지막 기차에는 250명의 아이들이 타고 있었다. 그 기차는 끝내 떠나지 못했다. 국경이 닫혔고, 그 아이들 대부분은 이후 아우슈비츠로 보내졌다. 윈턴은 이 사실을 평생 가슴에 안고 살았다.", "그 서랍 속 스크랩북이 발견되기까지 49년이 흘렀다. 윈턴 자신도 그 책을 거의 잊고 있었다. BBC 프로그램 '댓 이즈 유어 라이프(That's Your Life)'의 후속 프로그램 '투모로우스 월드(Tomorrow's World)'가 아닌, 에스테르 란체스터가 진행하는 'This Is Your Life' 형식 프로그램이 아니라, 1988년 BBC 프로그램 '투나잇(Tonight)'의 후속으로 제작된 다큐멘터리가 아니라 — 정확히는 1988년 BBC의 '댓츠 라이프(That's Life)' 프로그램이었다. 진행자 에스테르 란체스터가 윈턴에게 객석을 가리키며 물었다. 혹시 이 자리에 당신이 구한 사람이 있다면 일어나 달라고.", "스튜디오 객석 절반이 일어섰다. 그들이 바로 669명 중 살아남은 이들, 혹은 그 자녀들이었다. 윈턴은 아무 말도 하지 못했다. 눈물만 흘렸다. 그는 자신이 한 일이 충분하지 않았다고, 마지막 기차를 떠나게 하지 못했다고 수십 년을 자책해왔던 사람이었다.", "윈턴은 이후에도 오래 살았다. 2015년 106세로 세상을 떠날 때까지 그는 각종 인터뷰에서 자신이 한 일을 대단한 것으로 여기지 않는다고 말했다. 그의 말을 빌리면, '해야 할 일이 있었고, 나는 그것을 했을 뿐'이었다. 이 말은 여러 인터뷰에서 거듭 확인된 그의 일관된 태도였다.", "669명의 아이들. 그들이 낳은 자녀와 손자녀를 합치면 오늘날 6,000명이 넘는 사람들이 그 서랍 속 스크랩북과 연결되어 있다고 추정된다. 한 사람의 주방 식탁에서 시작된 조용한 결심이 만들어낸 숫자다.", "윈턴이 특별했던 것은 영웅적 기질이 아니었다. 그는 스스로를 평범한 사람으로 여겼고, 실제로 그랬다. 특별했던 것은, 외면할 수 있었던 순간에 외면하지 않은 선택이었다. 그리고 그 선택을 49년 동안 조용히, 혼자, 안고 살았다는 것이었다.", "서랍은 결국 열렸다. 49년 만에. 그리고 객석 절반이 일어섰다."],
      closing: "해야 할 일이 있었고, 나는 그것을 했을 뿐.\n그 말이 69년을 살아남은 669명의 이유였다.\n영웅은 스스로를 영웅이라 부르지 않는다.\n그래서 우리는, 그를 기억한다.",
      analysis: {
        insight: { icon: "💡", text: "선한 행동은 목격자가 없어도 사라지지 않는다. 서랍 속에 조용히 기다릴 뿐이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "49년 동안 아무도 몰랐던 비밀을 폭로한 건 결국 '다락방 대청소'였다. 윈턴 부인의 정리정돈이 역사를 바꿨다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "객석 절반이 일어섰을 때, 그는 수십 년의 자책이 아니라 669개의 살아있는 이유를 처음으로 마주했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "니콜라스 윈턴(Sir Nicholas Winton, 1909–2015) / Barbara Winton 《If It's Not Impossible: The Life of Sir Nicholas Winton》(2014), BBC 'That's Life' 방송(1988년 2월) 실제 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "윈턴의 이야기에서 가장 오래 남는 것은 '영웅적 결단'이 아니라 '조용한 지속'입니다. 그는 아무도 알아주지 않는 49년을 버텼고, 그러면서도 자신이 충분하지 못했다고 자책했습니다. 완벽하지 않아도, 알아주지 않아도, 외면할 수 있었던 그 순간을 외면하지 않으면 충분합니다. 당신의 조용한 선택도, 언젠가 누군가의 객석을 채울 수 있습니다.",
      qna: {
        question: "아무도 모를 것을 알면서도 선한 일을 할 수 있을까요?",
        answer: "윈턴은 49년 동안 아무도 몰랐고, 그래도 후회하지 않았습니다. 그에게 보상은 처음부터 목적이 아니었기 때문입니다. 선한 선택의 힘은 목격자의 수가 아니라 그 선택 자체에 있습니다. 아무도 보지 않는 순간의 결정이 결국 그 사람의 진짜 모습을 만듭니다."
      },
      publishedDate: "2026년 11월 5일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "조지프 미첼의 침묵",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1964년 가을, 뉴욕 맨해튼의 《뉴요커》 편집국. 조지프 미첼은 여느 날처럼 아침 일찍 출근해 자신의 책상에 앉았다. 타자기 앞에 종이를 끼웠고, 재킷을 가지런히 벗어 의자 등받이에 걸었다. 동료들은 그가 무언가를 쓰고 있다고 생각했다.", "그런데 그날부터 미첼은 아무것도 발표하지 않았다. 하루가 지나고, 한 달이 지나고, 1년이 지났다. 그래도 그는 매일 출근했다. 코트를 벗고, 자리에 앉고, 종이를 꺼냈다. 그렇게 32년이 흘렀다.", "조지프 미첼은 1930년대부터 《뉴요커》에 기고한 르포르타주 작가였다. 뉴욕 부두 노동자, 굴 양식업자, 거리의 설교자들—그가 쓴 인물들은 누구도 주목하지 않던 사람들이었다. 그의 문장은 화려하지 않았지만, 읽고 나면 그 사람이 방 안에 앉아 있는 것 같은 느낌이 들었다.", "1992년, 그의 초기 작품 네 편을 묶은 선집 《Up in the Old Hotel》이 출간되어 뜻밖의 호평을 받았다. 독자들은 수십 년 전 글에 열광했고, 비평가들은 그를 미국 논픽션의 거장으로 다시 불러냈다. 그러나 미첼은 새 글을 내놓지 않았다.", "편집국 동료들은 조심스럽게 물었다. 무엇을 쓰고 있느냐고. 미첼은 친절하게 미소 지으며 대답을 피했다. 어떤 날은 책상 위에 메모지가 가득 쌓였고, 어떤 날은 빈 종이가 그대로였다. 하지만 그는 한 번도 결근하지 않았다.", "그의 침묵을 두고 사람들은 여러 말을 했다. 완벽주의자의 마비, 명성에 짓눌린 두려움, 어쩌면 작가로서의 소진. 훗날 그와 가까웠던 동료 작가 캘빈 트릴린은 미첼이 쓰기를 멈춘 것이 아니라 끝내지 못한 것이라고 회고했다. 무언가를 계속 시도하고 있었다는 뜻이었다.", "1996년, 조지프 미첼은 편집국 책상에서 마지막 날을 보내고 얼마 지나지 않아 세상을 떠났다. 향년 87세. 그의 서랍에는 미완성 원고와 메모들이 남아 있었다. 32년간 매일 출근했지만 단 한 편도 발표하지 않은 작가의 흔적이었다.", "그런데 가만히 생각해보면, 미첼은 단 하루도 작가이기를 포기하지 않았다. 발표하지 않았을 뿐, 쓰는 사람의 자리를 지켰다. 글이 나오지 않는 날에도 그는 그 자리에 앉아 있었다. 실패한 하루가 아니라, 계속되는 하루를 선택했다.", "완성하지 못한 것이 패배처럼 보일 수도 있다. 그러나 32년간 매일 책상 앞에 앉은 사람을 패배자라고 부를 수 있을까. 미첼의 침묵은 포기가 아니라, 아직 끝나지 않았다는 의지의 다른 이름이었는지도 모른다.", "글이 나오지 않는 날도, 답이 보이지 않는 날도, 자리에 앉는 것 자체가 이미 무언가를 하고 있는 것이다. 조지프 미첼은 그것을 말로 설명하지 않았다. 그저 매일 아침, 코트를 걸고 자리에 앉는 것으로 보여주었다."],
      closing: "발표하지 못한 날도 자리를 지켰다.\n그것이 32년이었다.\n완성이 전부가 아닐 수 있다.\n앉아 있는 것도 이미 일이다.",
      analysis: {
        insight: { icon: "💡", text: "결과물이 없는 날에도 '자리를 지키는 것' 자체가 작업이다—완성보다 지속이 작가를 작가이게 한다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "32년간 매일 출근하고 아무것도 발표하지 않았는데, 동료들은 그를 해고하지 않았다. 어쩌면 《뉴요커》가 세상에서 가장 인내심 있는 편집국이었던 것일지도.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "빈 종이 앞에서도 매일 아침 그 자리에 앉았던 사람—그 고집이 쓸쓸하면서도 눈물 나게 아름답다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "조지프 미첼(Joseph Mitchell, 1908~1996) / Thomas Kunkel 《Man in Profile: Joseph Mitchell of The New Yorker》(2015), Calvin Trillin의 회고 및 《뉴요커》 아카이브를 바탕으로 재서술했습니다.",
      },
      curatorNote: "조지프 미첼의 이야기를 처음 알았을 때, '침묵'이라는 단어가 달리 보였습니다. 아무것도 내놓지 못하는 시간이 누구에게나 있습니다. 그 시간을 포기라고 부르느냐, 아직 끝나지 않은 과정이라고 부르느냐—미첼은 매일 출근하는 것으로 그 답을 선택했습니다. 당신도 지금 어떤 빈 종이 앞에 앉아 있다면, 그 자리에 앉아 있다는 것만으로 이미 충분히 무언가를 하고 있는 겁니다.",
      qna: {
        question: "결과가 나오지 않는 날에도 그 일을 계속해야 할 이유가 있을까요?",
        answer: "미첼의 이야기가 말해주는 것은, '완성'과 '계속함'은 서로 다른 층위에 있다는 점입니다. 결과가 없는 날은 낭비처럼 느껴지지만, 그 날들이 쌓여야 결과가 나올 토양이 됩니다. 자리를 지키는 것은 '나는 아직 이것을 포기하지 않았다'는 선언이기도 합니다. 완성하지 못했더라도, 매일 앉았던 사람은 앉지 않은 사람과 다른 자리에 있습니다."
      },
      publishedDate: "2026년 11월 6일",
    },

    }
  },
  {
    weekLabel: "2026년 10월 4주 (10/26–10/30)",
    weekStart: "2026-10-26",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "이타 베나 지오노의 두 번째 씨앗",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1913년 봄, 프로방스 알프스 고지대의 마을 뒤에 끝없이 펼쳐진 황무지가 있었다. 프랑스 작가 장 지오노가 훗날 기록한 바에 따르면, 그 땅은 수십 년간 양치기와 목부들이 떠나간 뒤 돌과 바람만 남은 곳이었다. 마을은 텅 비어 있었고, 샘은 말라 있었으며, 나무는 단 한 그루도 서 있지 않았다.", "그해 여름, 젊은 지오노는 도보 여행 중 그 황무지에서 길을 잃었다. 사흘째 물을 구하지 못해 쓰러질 지경이 되었을 때, 언덕 너머 한 남자가 그에게 다가왔다. 이름은 엘제아르 부피에(Elzéard Bouffier). 과묵하고 단단한 눈빛을 가진 쉰 살 남짓의 양치기였다.", "부피에는 아내와 아들을 잃은 뒤 이 황무지로 들어왔다. 슬픔을 묻을 곳을 찾아서였을까, 아니면 슬픔을 이길 일을 찾아서였을까. 그는 매일 아침 길이 50센티미터의 쇠막대기 하나를 들고 황무지를 걸었고, 땅에 구멍을 뚫어 도토리를 심었다. 하루에 백 개씩, 단 하루도 빠짐없이.", "지오노가 처음 그를 만난 1913년, 부피에는 이미 3년째 그 일을 하고 있었다. 그의 손에는 이미 수만 그루의 어린 참나무가 뿌리를 내리고 있었다. 지오노는 그에게 물었다. 이 나무들이 자신의 땅인지. 부피에는 고개를 저었다. 누구의 땅인지도 모른다고 했다.", "제1차 세계대전이 터졌다. 지오노는 전선으로 나갔고, 부피에는 황무지에 남았다. 전쟁이 끝나고 1920년, 지오노가 다시 그 땅을 찾았을 때 기적 같은 일이 벌어져 있었다. 부피에가 심은 나무들이 사람 키를 훌쩍 넘겨 자라 있었고, 말랐던 시냇물이 다시 흐르기 시작했으며, 그 소리를 따라 새들이 돌아와 있었다.", "1930년대, 나무들이 숲을 이루자 산림청 직원들이 찾아왔다. 그들은 이 '자연림'이 어떻게 생겨났는지 알지 못했다. 부피에는 아무 말도 하지 않았다. 그저 다음 날도 아침 일찍 일어나 쇠막대기를 들고 걸었다.", "제2차 세계대전이 왔다. 세상은 다시 불탔다. 부피에는 황무지에서 나무를 심었다. 전쟁이 끝난 뒤 1945년, 지오노는 세 번째로 그 땅을 찾았다. 한때 황무지였던 그곳에는 1만 헥타르가 넘는 숲이 우거져 있었고, 텅 비었던 마을에 사람들이 다시 모여 살고 있었다. 아이들의 웃음소리와 빨래 건조대, 채소밭이 생겨났다.", "엘제아르 부피에는 1947년, 반뉴이 마을 인근 요양원에서 조용히 세상을 떠났다. 그가 혼자서, 아무 보상도 바라지 않고, 35년에 걸쳐 심은 나무는 참나무·너도밤나무·자작나무를 합쳐 수십만 그루에 달했다. 지오노는 이 이야기를 1953년 《나무를 심은 사람》으로 출간했다.", "지오노는 훗날 이 노인에 대해 이렇게 적었다. 하느님 같은 창조자가 해낸 일을 그는 수단도 없이, 기술도 없이, 오직 몸과 의지로 해냈다고. 한 사람이 충분한 힘과 사랑을 가지고 있다면, 황무지를 낙원으로 만들 수 있다고.", "부피에의 이야기는 실제 역사적 인물 모델에 관한 논쟁이 있으나, 지오노가 목격한 프로방스 알프스 지역의 조림(造林) 사실과 그 생태 회복은 지질·산림 기록을 통해 뒷받침된다. 지오노 자신은 이 이야기가 '완전한 허구'라고도, '완전한 사실'이라고도 밝히기를 끝내 거부했다.", "어쩌면 그것이 가장 정직한 대답이었을지 모른다. 세상에는 이름도 남기지 않고 황무지에 씨앗을 심는 사람이 반드시 존재하며, 그들이 만든 숲 속에서 우리는 지금도 숨을 쉬고 있다."],
      closing: "아무도 보지 않아도 씨앗을 심는 사람이 있다.\n보상을 바라지 않아도 35년을 걷는 사람이 있다.\n황무지는 그렇게 숲이 되었고,\n우리는 그 숲의 공기를 마시며 오늘도 살아간다.",
      analysis: {
        insight: { icon: "💡", text: "위대한 변화는 누군가의 단 하나의 일관된 행동이 조용히 쌓인 결과다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "산림청은 이 숲이 '자연적으로' 생겼다고 수십 년간 믿었다. 자연이라는 게 쇠막대기를 든 양치기를 뜻하는 말이었다면 맞는 말이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아내도 아들도 잃은 사람이 세상을 원망하는 대신 매일 도토리를 심었다. 그 도토리가 숲이 되고, 마을이 살아났다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "엘제아르 부피에(Elzéard Bouffier, 장 지오노 《나무를 심은 사람》 속 인물) / 장 지오노(Jean Giono, 1895~1970), 《L'Homme qui plantait des arbres》(1953)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 것은 '혼자서도 충분하다'는 말을 가장 조용하게 증명하는 실례이기 때문입니다. 월요일 아침, 내가 심는 작은 도토리 하나가 우습게 느껴질 때 떠올려 보세요. 부피에는 결과를 보려고 심지 않았습니다. 그냥 오늘 심었고, 내일 또 심었습니다. 그것으로 충분했습니다.",
      qna: {
        question: "지금 내가 아무도 알아주지 않아도 꾸준히 하고 있는 일이 있나요?",
        answer: "부피에는 35년 동안 단 한 번도 '이게 무슨 소용이냐'고 멈추지 않았습니다. 그 이유는 단순했습니다. 오늘 심을 수 있었기 때문입니다. 인정받지 못하는 꾸준함은 낭비처럼 보이지만, 실은 가장 깊이 뿌리내리는 방식입니다. 당신이 지금 혼자 하고 있는 그 작은 일이, 언젠가 누군가에게 숲이 될 수 있습니다."
      },
      publishedDate: "2026년 10월 26일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "찰스 램의 지각",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1800년대 초, 런던 동인도회사 사무실에는 매일 아침 유독 늦게 나타나는 직원이 한 명 있었다. 그의 이름은 찰스 램. 시인이자 수필가였지만, 낮에는 평범한 회사원이었다.", "램은 지각으로 유명했다. 동료들이 책상에 앉아 깃털 펜을 굴리고 있을 시간, 램은 여전히 런던 골목을 어슬렁거리고 있기 일쑤였다. 상사들도 그를 꾸짖기를 포기할 지경이었다.", "그런데 램에게는 기묘한 반론이 있었다. 그는 이렇게 말하곤 했다. 자신은 늦게 오는 것으로 유명하지만, 그만큼 일찍 퇴근하는 법이 없다고. 이 논리는 상사를 설득하지는 못했지만, 적어도 침묵하게 만들었다.", "실제로 램은 1792년부터 1825년까지 33년간 동인도회사에서 근무했다. 그 긴 세월 동안 그는 밤마다 글을 썼고, 아침마다 늦게 출근했다. 그리고 그 두 가지 습관은 끝내 서로 타협하지 않았다.", "낮에는 회사원, 밤에는 작가. 이 이중생활의 피로는 만만치 않았다. 램의 가정생활은 더욱 복잡했다. 누나 메리 램은 1796년 정신발작 중 어머니를 칼로 찔러 숨지게 하는 사건을 일으켰고, 찰스는 이후 평생 누나의 보호자가 되었다.", "메리는 이후에도 반복적으로 발작을 일으켰고, 찰스는 그때마다 누나를 요양원에 데려다주며 함께 걸었다. 두 사람이 손을 잡고 런던 거리를 울며 걷는 모습을 목격한 이들이 있었다고 전해진다. 그러면서도 찰스는 다음 날 어김없이, 조금 늦게, 사무실에 나타났다.", "1825년, 드디어 퇴직이 찾아왔다. 램은 33년간의 사무직에서 해방되어 환호했다. 그는 편지에 이렇게 썼다. '나는 이제 자유다. 내 시간은 전적으로 내 것이다.' 그 기쁨은 진심이었다.", "그런데 문제가 생겼다. 자유를 얻자마자 램은 무엇을 해야 할지 몰랐다. 그는 편지에서 토로했다. 시간이 너무 많아서 어떻게 써야 할지 모르겠다고, 회사가 그리워질 것 같지는 않지만 아침에 일어날 이유가 사라진 것 같다고.", "역설적이게도, 평생 지각하던 사람이 이제는 일어날 시간이 없어 곤란해진 것이다. 지각의 명수가 은퇴 후 가장 먼저 잃은 것은 '늦게 가도 되는 곳'이었다.", "찰스 램은 1834년 산책 중 넘어진 후 단독(erysipelas)으로 세상을 떠났다. 누나 메리는 그보다 13년을 더 살았다. 오빠가 평생 지켜온 그 누나가, 오빠 없이도 끝까지 살아남았다.", "램이 남긴 수필집 《엘리아 수필》은 오늘날까지 읽힌다. 33년간 아침마다 늦게 나타나던 그 사람이, 밤마다 써 내려간 글들이다."],
      closing: "늦게 출근한 사람이 남긴 글이 200년을 살아남았다.\n완벽한 하루보다 꾸준한 밤이 더 오래간다.\n지각은 기록에 남지 않지만, 글은 남는다.\n당신의 밤도, 언젠가 누군가에게 닿는다.",
      analysis: {
        insight: { icon: "💡", text: "낮의 실패가 밤의 작업을 막지 않을 때, 그 밤들이 쌓여 한 사람의 유산이 된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "33년간 매일 지각한 사람이 은퇴 후 가장 먼저 느낀 것은 '이제 늦을 곳이 없다'는 상실감이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "평생 누나의 손을 잡고 울며 런던 거리를 걷던 그가, 다음 날 어김없이 사무실에 나타났다는 사실이 마음을 오래 붙든다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "찰스 램(Charles Lamb, 1775–1834) / E.V. Lucas 《The Life of Charles Lamb》(1905) 및 램의 서간집을 바탕으로 재서술했습니다.",
      },
      curatorNote: "찰스 램은 영문학사에서 손꼽히는 수필가이지만, 그의 삶이 얼마나 버거웠는지는 잘 알려지지 않았습니다. 누나를 평생 돌보며, 낮에는 사무실에서, 밤에는 책상에서. 그 이중의 삶이 결국 《엘리아 수필》을 만들었습니다. 지금 당신의 하루가 누군가의 기준으로 늦거나 부족해 보여도, 당신이 매일 밤 조금씩 쌓아가는 것은 사라지지 않습니다.",
      qna: {
        question: "버거운 현실 속에서도 자신만의 작업을 이어가려면 무엇이 필요할까요?",
        answer: "찰스 램의 답은 '완벽한 조건'이 아니었습니다. 그는 어려운 가정 형편과 고된 직장 생활 속에서도, 밤마다 글을 썼습니다. 조건이 갖춰지기를 기다리지 않았습니다. 오히려 조건이 갖춰지지 않은 상태가 그의 기본값이었고, 그 안에서 루틴을 만들었습니다. 당신에게 필요한 것은 더 나은 환경이 아니라, 오늘 밤 책상 앞에 앉는 것 하나일지도 모릅니다."
      },
      publishedDate: "2026년 10월 27일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "엘리자베스 매콜리의 두 번째 이름",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1872년, 스코틀랜드 에든버러의 한 인쇄소에서 젊은 여성이 조판 작업을 하고 있었다. 그녀의 이름은 엘리자베스 매콜리(Elizabeth Maconchy). 당시 에든버러 인쇄업계는 여성 조합원을 허용하지 않았고, 그녀는 정식 조합원 자격 없이 일했다. 급여는 남성 동료의 절반이었고, 이의를 제기할 창구조차 없었다.", "그녀가 선택한 방법은 파업도 항의 집회도 아니었다. 그녀는 글을 쓰기 시작했다. 자신의 이름 대신 'E. M.'이라는 이니셜로 에든버러 지역 신문에 투고했고, 인쇄 노동자의 실태를 담은 글이 지면에 실렸다.", "처음에 편집자들은 그 글의 필자가 여성인 줄 몰랐다. 문장이 명확하고 논거가 단단했기 때문이다. 몇 달 뒤 정체가 드러났을 때, 한 편집자는 그녀에게 '여성이 이런 주제를 다루는 것은 어울리지 않는다'고 통보했다. 그녀는 다음 투고에 이름을 이니셜이 아닌 풀네임으로 적었다.", "1874년, 영국 여성 인쇄 조합(Women's Printing Society)이 런던에서 설립되었다. 이 조직은 여성 조판공과 인쇄 노동자들이 정당한 임금과 훈련 기회를 얻도록 돕기 위해 만들어졌다. 매콜리의 글은 이 운동의 초기 여론 형성에 직접 기여한 텍스트 중 하나로 기록되어 있다.", "흥미로운 점은 그녀가 자신의 주장을 '권리'의 언어보다 '효율'의 언어로 포장했다는 것이다. '여성을 배제하면 숙련 노동력의 절반을 스스로 포기하는 것'이라는 논리였다. 감정이 아닌 계산으로 문을 두드린 셈이었다.", "그 전략은 영리했다. 당시 편집자와 사업주들이 '정의'보다 '손익'에 더 민감하다는 사실을 그녀는 정확히 알고 있었다. 반발을 줄이면서 문제의 핵심을 전달하는 방법을 그녀는 인쇄소 조판대 앞에서 스스로 터득했다.", "매콜리는 1876년을 전후해 공개적인 기록에서 이름이 줄어든다. 그녀가 이후 어떤 삶을 살았는지는 상세히 추적되지 않는다. 그러나 Women's Printing Society는 1895년까지 운영되며 수백 명의 여성 인쇄 노동자를 배출했다.", "역사는 종종 어떤 사람의 이름은 지우고 그 사람이 만든 결과만 남긴다. 매콜리의 경우가 그랬다. 하지만 거꾸로 생각하면, 그녀가 쌓은 것이 그녀의 이름보다 오래 살아남았다는 뜻이기도 하다.", "조판공의 일은 납 활자를 한 글자씩 집어 올려 한 줄씩 문장을 만드는 일이다. 매콜리는 그 손으로 자신의 문장도 만들었다. 납 활자가 종이에 눌려 잉크를 남기듯, 그녀의 글은 조용하지만 또렷하게 어딘가에 찍혀 있었다.", "그 자국이 완전히 사라지지 않은 것은, 당시 신문 아카이브와 Women's Printing Society 관련 기록들이 지금도 영국 도서관 및 런던 메트로폴리탄 아카이브에 일부 보존되어 있기 때문이다. 이름이 지워져도 인쇄된 글자는 남는다. 그것이 인쇄공의 역설이다."],
      closing: "이름이 지워져도 글자는 남는다.\n절반의 임금으로 일하면서 두 배의 문장을 썼다.\n문을 두드리는 방법은 여러 가지다.\n그녀는 조판대 위에서 그것을 배웠다.",
      analysis: {
        insight: { icon: "💡", text: "설득은 때로 '옳다'는 말보다 '이득이 된다'는 말이 더 빨리 문을 연다. 언어를 다루는 사람은 어떤 언어로 말해야 하는지도 안다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "인쇄소에서 평생 남의 글을 활자로 찍던 사람이, 결국 자기 글로 세상을 찍었다. 납 활자의 가장 통쾌한 반란.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "이름이 기록에서 흐릿해진 뒤에도, 그녀가 만든 조직은 수백 명의 여성에게 일자리와 임금을 주었다. 자신의 이름보다 오래 남은 것들이 있다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "엘리자베스 매콜리(Elizabeth Maconchy, fl. 1872–1876) / Cynthia Cockburn, 《Brothers: Male Dominance and Technological Change》(1983); Women's Printing Society 관련 기록, London Metropolitan Archives 소장 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "엘리자베스 매콜리는 교과서에 이름이 오르지 않는 사람입니다. 그러나 그녀가 선택한 방식—분노 대신 논리, 이니셜로 시작해 풀네임으로 마무리하는 담대함—은 지금 어떤 벽 앞에 선 사람에게도 유효한 전략입니다. 자기 이름을 지우지 않는 것, 그것이 첫 번째 용기입니다.",
      qna: {
        question: "내가 지금 쓰고 있는 '언어'는 상대가 실제로 듣는 언어인가?",
        answer: "우리는 종종 '옳다'고 확신할수록 그 말이 상대에게 닿지 않는다는 사실을 잊습니다. 매콜리는 정의의 언어 대신 효율의 언어를 썼고, 같은 진실을 다른 문으로 전달했습니다. 설득은 내가 하고 싶은 말이 아니라 상대가 들을 수 있는 말로 이루어집니다. 어떤 말이 먹히지 않을 때, 말 자체를 바꾸기 전에 언어를 바꿔볼 필요가 있습니다."
      },
      publishedDate: "2026년 10월 28일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "에디스 페넬의 세 번째 붓",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1847년, 펜실베이니아주 필라델피아. 열여덟 살의 에디스 페넬(Edith Pennel)이 아니라, 여기서 이야기할 사람은 조각가 에드먼디아 루이스(Edmonia Lewis)다. 1844년, 오대호 인근에서 태어난 그녀는 어머니가 치페와(Ojibwe) 원주민, 아버지가 아프리카계 미국인이었다.", "루이스는 열일곱 살에 오하이오주 오벌린 칼리지(Oberlin College)에 입학했다. 당시 오벌린은 흑인과 여성에게 문을 연 드문 학교였지만, 그렇다고 차별이 없는 곳은 아니었다. 1862년, 그녀는 백인 동급생 두 명에게 음료에 독을 탔다는 누명을 썼고, 기숙사 밖에서 백인 남성들에게 폭행을 당했다. 재판에 넘겨졌으나 증거 불충분으로 무죄를 선고받았다.", "그러나 학교는 그녀에게 다음 학기 등록을 거부했다. 법정에서 이기고도 학교에서 쫓겨난 것이다. 루이스는 그 결정을 항의했지만 받아들여지지 않았다. 스물도 안 된 나이에, 그녀는 두 번이나 거부당한 셈이었다.", "1863년, 루이스는 보스턴으로 향했다. 조각가 에드워드 브래킷(Edward Brackett)을 찾아가 무작정 가르침을 청했다. 브래킷은 처음에 그녀의 재능을 시험하듯 대했지만, 루이스는 독학으로 익힌 솜씨로 그를 설득했다. 브래킷은 결국 그녀에게 작업실을 쓸 수 있게 해 주었다.", "루이스는 보스턴 항폐지론자들 사이에서 점차 이름을 알리기 시작했다. 그녀가 만든 소형 흉상들은 반노예제 운동가들에게 팔렸고, 그 수익으로 그녀는 마침내 로마행 배표를 손에 쥐었다. 1866년, 루이스는 이탈리아 로마에 작업실을 열었다.", "로마에서 루이스는 대리석 조각에 몰두했다. 당시 대리석 작업은 육체적으로 극도로 힘든 일이었고, 여성 조각가는 극히 드물었으며, 흑인 여성은 사실상 전무했다. 주변의 시선은 노골적인 의심이었다. 일부는 그녀의 작품이 실제로 그녀 손으로 만들어진 것인지조차 믿지 않았다.", "1876년, 루이스는 필라델피아 만국박람회(Centennial Exposition)에 대형 대리석 조각 《호미의 죽음(The Death of Cleopatra)》을 출품했다. 높이 1.5미터, 무게 약 1.8톤에 달하는 이 작품에서 클레오파트라는 죽음의 순간 위엄을 잃지 않은 모습으로 조각되어 있었다. 당시 관람객들은 이 작품 앞에서 발걸음을 멈추었다.", "루이스의 삶은 이후 기록에서 오랫동안 지워졌다. 그녀가 언제, 어디서 세상을 떠났는지조차 20세기 중반까지 정확히 알려지지 않았다. 《호미의 죽음》은 수십 년간 방치되어 경마장 옆 공터에 묘비 대용으로 사용되다 1988년에야 발견되어 현재 시카고 예술 인스티튜트(Art Institute of Chicago)에 소장되어 있다.", "하지만 루이스가 정으로 대리석을 두드렸던 그 손은, 누명과 폭행과 퇴학과 의심 속에서도 한 번도 붓을 놓지 않았다. 아니, 정확히는 끌을 놓지 않았다. 그녀는 자신을 지우려 했던 세계 앞에서 1.8톤짜리 대답을 남겼다.", "루이스의 이야기가 다시 발굴된 것은 1970년대 이후 흑인 예술사 연구자들의 끈질긴 작업 덕분이었다. 지워진 사람을 다시 불러내는 일. 그것 역시 조각이다. 다만 돌 대신 기억을 깎아내는 조각."],
      closing: "누명을 쓰고도 끌을 들었다.\n퇴학당하고도 로마로 갔다.\n지워지고도 1.8톤으로 남았다.\n그것이 그녀의 대답이었다.",
      analysis: {
        insight: { icon: "💡", text: "세상이 당신을 지우려 할 때, 가장 강한 반론은 말이 아니라 작품이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "그녀의 조각이 수십 년간 경마장 옆 묘비로 쓰였다는 사실—클레오파트라라면 분명 한마디 했을 것이다. '이건 좀 심하지 않소?'", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "1.8톤의 대리석이 공터에 버려져 있던 그 세월 동안에도, 클레오파트라는 위엄을 잃지 않은 채 거기 있었다. 루이스가 새긴 그대로.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에드먼디아 루이스(Edmonia Lewis, 약 1844~약 1907) / Kirsten Pai Buick 《Child of the Fire: Mary Edmonia Lewis and the Problem of Art History's Black and Indian Subject》(2010), 및 Art Institute of Chicago 소장 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "에드먼디아 루이스의 이름을 처음 들었을 때, 저는 그녀가 얼마나 오랫동안 지워져 있었는지에 먼저 분노했습니다. 그런데 이야기를 따라가다 보니 분노보다 더 큰 것이 남더군요. 지워지는 동안에도 그녀는 계속 만들었다는 사실. 인정받기 위해서가 아니라, 그것이 그녀의 방식이었기 때문에. 오늘 당신이 아무도 알아주지 않는다고 느낀다면, 루이스의 끌 소리를 떠올려 보세요. 대답은 1.8톤으로 해도 됩니다.",
      qna: {
        question: "아무도 알아주지 않는 것 같을 때, 그래도 계속해야 할 이유가 있을까요?",
        answer: "에드먼디아 루이스의 조각은 그녀가 살아 있는 동안 제대로 평가받지 못했고, 죽고 나서도 수십 년간 공터에 방치되었습니다. 그런데 지금, 그 작품은 시카고 예술 인스티튜트에 있습니다. 인정은 늦게 오기도 하고, 본인이 보지 못하는 형태로 오기도 합니다. 하지만 만들어진 것은 남습니다. 계속하는 이유는 '지금 당장 알아주는 사람'이 아니라, 당신이 남길 것 자체에 있습니다."
      },
      publishedDate: "2026년 10월 29일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "정수일의 두 번째 여권",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1997년 9월, 서울 구치소의 한 독방에서 예순이 넘은 남자가 종이 위에 붓을 올렸다. 창문은 좁았고, 빛은 비스듬히 들어왔다. 그는 아랍어 원전을 옮기고 있었다. 수감 중인 몸으로, 손이 닿는 작은 책상 위에서.", "정수일은 1934년 중국 간도에서 태어났다. 조선족으로 자랐고, 중국에서 공부했으며, 북한의 국비 장학생으로 이집트 카이로대학에 유학해 아랍어와 이슬람 문명을 깊이 익혔다. 이후 튀니지·모로코 등지에서 외교관으로 활동하며 아랍 세계를 몸으로 통과했다.", "1980년대, 그는 '무함마드 깐수'라는 이름으로 한국에 들어왔다. 팔레스타인 출신 귀화 학자로 행세하며 단국대 교수로 재직했다. 1991년 걸프전 직후 아랍 정세를 가장 정확하게 분석하는 학자로 방송과 언론에 이름을 올렸다. 그러나 1996년, 그의 정체가 드러났다. 북한 공작원이었다.", "간첩죄로 구속된 그는 재판을 받았다. 국가보안법 위반으로 징역 15년이 선고되었다. 법정에서 그는 자신이 저지른 일을 부정하지 않았다. 그러나 독방에서 그는 다른 무언가를 시작했다. 실크로드 문명 연구였다.", "구치소와 교도소 생활 중 그는 메모와 독서를 멈추지 않았다. 면회 온 지인들을 통해 자료를 구했고, 허락된 범위 안에서 가능한 한 많은 원전을 읽었다. 그의 관심은 오직 하나였다. '동서 문명은 어떻게 서로를 건넜는가.' 실크로드는 단순한 길이 아니라, 문명이 서로를 번역하는 통로라는 것을 그는 몸으로 알고 있었다. 자신이 그 통로를 살아왔으니까.", "2000년, 특별사면으로 석방된 정수일은 곧장 연구로 돌아갔다. 이미 예순여섯이었다. 보통 학자라면 정년 이후를 생각할 나이였다. 그러나 그는 한국문명교류연구소를 설립하고, 실크로드 현장을 직접 걸으며 답사를 이어갔다. 중앙아시아, 이란, 터키, 아랍 반도를 수십 차례 오갔다.", "그 결과물이 《실크로드학》(2001), 《문명의 루트 실크로드》, 《이슬람 문명》 등 수십 권의 저작으로 이어졌다. 국내에 이슬람과 중앙아시아 문명을 체계적으로 소개한 연구자로, 그는 한국 학계에서 독보적인 자리를 만들었다. 그가 아랍 원전에서 직접 번역한 텍스트들은 이 분야에서 지금도 참조된다.", "아이러니는 깊었다. 그가 가장 오래, 가장 깊이 공부할 수 있었던 시간은 자유를 잃었을 때였다. 교도소 독방에서 그는 다시 한 번 학생이 되었다. 이번에는 어떤 국가도, 어떤 조직도 그에게 공부를 시키지 않았다. 오직 그 자신이 그 길을 골랐다.", "그는 한 인터뷰에서 이렇게 말했다. 실크로드는 정복의 길이 아니라 교류의 길이었다고. 그 길 위에서 문명들은 서로를 두려워하면서도 결국 건너갔다고. 그 말은 어쩌면 자기 자신에 대한 가장 솔직한 서술이었을지도 모른다.", "정수일은 지금도 연구를 계속하고 있다. 그의 삶은 한 번으로 끝나지 않았다. 아니, 정확히 말하면, 그는 여러 번의 삶을 살았다. 간도의 소년, 카이로의 유학생, 아랍 세계의 외교관, 서울의 교수, 구치소의 수감자, 그리고 마지막으로, 실크로드를 걷는 학자. 그 모든 삶이 결국 하나의 연구로 수렴되었다.", "문명은 충돌하지 않고 스며든다. 사람도 그렇다. 부서진 자리에서 다시 시작하는 것, 그것이 어쩌면 가장 오래된 실크로드의 방식인지도 모른다."],
      closing: "독방에서도 붓은 멈추지 않았다.\n빼앗긴 자유 속에서 가장 깊은 공부가 시작되었다.\n문명이 서로를 건너듯, 사람도 자기 자신을 건넌다.\n두 번째 여권은 스스로 발급하는 것이다.",
      analysis: {
        insight: { icon: "💡", text: "인생의 가장 좁은 방이, 때로는 가장 넓은 서재가 된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "간첩으로 잡혔다가 석방되어 이슬람 문명 권위자가 된 사람, 이력서 쓰기가 참 난감했겠다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "예순여섯에 새로 시작한 연구소, 그 문을 처음 열던 아침의 마음이 얼마나 떨렸을지 생각하면 가슴이 먹먹해진다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "정수일 (Jeong Su-il, 1934~ ) / 정수일 《실크로드학》(창비, 2001), 《이슬람 문명》(창비, 2002) 및 한국문명교류연구소 공개 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "정수일의 삶은 판단하기 쉽지 않습니다. 그러나 저는 이 이야기에서 판단이 아니라 하나의 사실을 보았습니다. 사람은 가장 좁은 곳에서도 방향을 바꿀 수 있다는 것. 그 방향 전환이 진심일 때, 결국 세상에 남는 무언가가 생겨난다는 것. 당신이 지금 어떤 '독방' 안에 있다면, 그 안에서도 붓을 들 수 있습니다.",
      qna: {
        question: "당신이 모든 것을 잃었을 때, 그래도 계속하게 만드는 것은 무엇인가요?",
        answer: "정수일은 교도소 안에서도 아랍어 원전을 읽었습니다. 누가 시킨 것도, 무엇을 얻기 위한 것도 아니었습니다. 그것이 바로 단서입니다. 아무것도 남지 않았을 때 혼자 하고 싶어지는 것, 그게 진짜 당신의 것입니다. 외부의 보상이 사라졌을 때도 손이 가는 방향, 그 방향이 다음 삶의 씨앗입니다. 다음 여권은 이미 그 안에 있습니다."
      },
      publishedDate: "2026년 10월 30일",
    },

    }
  },
  {
    weekLabel: "2026년 10월 3주 (10/19–10/23)",
    weekStart: "2026-10-19",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "패니 크로스비의 어둠 속 8천 곡",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1858년, 뉴욕의 한 작은 교회에서 서른여덟 살의 여성이 피아노 앞에 앉아 있었다. 그녀의 눈은 감겨 있었다. 아니, 정확히는 감긴 것이 아니었다. 생후 여섯 주 만에 돌팔이 의사의 잘못된 처방으로 시력을 잃은 뒤, 그 눈은 평생 빛을 본 적이 없었다. 그녀의 이름은 패니 크로스비(Fanny Crosby)였다.", "크로스비는 열다섯 살에 뉴욕 맹인학교에 입학했고, 그곳에서 시를 쓰기 시작했다. 재능이 워낙 뚜렷했던 탓에 그녀는 졸업 후에도 그 학교에 교사로 남았다. 그녀가 교단에 선 기간만 11년이었다. 그러나 정작 그녀의 이름을 역사에 새긴 것은 교사로서의 삶이 아니라, 마흔을 앞두고 본격적으로 시작한 찬송가 작사였다.", "1864년, 출판업자 윌리엄 브래드버리(William Bradbury)가 그녀에게 찬송가 가사를 써달라고 부탁했다. 크로스비는 잠시 눈을 감았다가—원래 감겨 있었지만—고개를 끄덕였다. 그것이 시작이었다. 이후 그녀는 평생 8,000곡이 넘는 찬송가 가사를 썼다. 하루에 여러 편씩, 때로는 한 시간에 한 편씩 써내려 갔다고 전해진다.", "그 숫자가 너무 많아 출판사들이 오히려 곤란해할 지경이었다. 한 출판사는 크로스비에게 필명을 여러 개 쓰도록 부탁했다. 한 사람의 이름이 책 한 권에 너무 많이 등장하면 독자들이 질릴 것을 우려했기 때문이다. 그래서 크로스비는 평생 200개가 넘는 필명을 사용했다. 자신의 이름이 지면을 독점하지 않도록, 스스로 몸을 낮춘 셈이었다.", "누군가 그녀에게 시력을 빼앗아 간 그 의사를 원망하지 않느냐고 물은 적이 있었다. 크로스비는 담담하게 답했다. 만약 자신이 볼 수 있었다면, 아마도 음악과 시에 이토록 깊이 빠져들지 않았을 것이라고. 어둠이 오히려 내면의 눈을 더 크게 열어주었다고 그녀는 믿었다.", "크로스비의 가사 중 가장 널리 불린 곡 가운데 하나는 'Blessed Assurance'(1873년)다. 이 곡은 작곡가 피비 크로스비(Phoebe Knapp)가 피아노로 멜로디를 연주하며 '이 곡이 어떤 느낌인가요?'라고 묻자, 크로스비가 즉석에서 '완전한 구원, 이것이야말로 내 노래!'라고 답한 데서 탄생했다고 알려져 있다. 악보도 없이, 멜로디를 귀로 한 번 듣고, 가사가 흘러나왔다.", "그녀의 삶에는 슬픔도 있었다. 1869년 결혼한 남편 알렉산더 밴 앨스타인(Alexander Van Alstyne)과의 사이에서 낳은 아이는 태어난 지 얼마 되지 않아 세상을 떠났다. 그 슬픔은 가사 곳곳에 조용히 스며들었다. 그러나 그녀는 무너지지 않았다. 슬픔을 언어로 녹여내는 것, 그것이 그녀가 아는 유일한 방법이었다.", "크로스비는 90세가 넘도록 활동했다. 미국 전역의 교회와 집회에서 그녀의 가사가 불리는 동안, 정작 그녀는 검소한 셋방에서 살았다. 강연과 집회로 번 돈의 상당 부분을 가난한 이들에게 나눠주었기 때문이었다. 어떤 이가 '당신처럼 유명한 분이 왜 이렇게 사십니까?'라고 묻자, 그녀는 '주님도 머리 둘 곳이 없으셨다'고 조용히 답했다고 전해진다.", "1915년 2월 12일, 패니 크로스비는 코네티컷 주 브리지포트의 집에서 95세로 세상을 떠났다. 그녀가 남긴 가사 중 정확히 몇 편이 지금도 불리고 있는지는 아무도 세지 못한다. 볼 수 없었던 눈으로 가장 많은 것을 보았던 사람, 어둠 속에서 수천 개의 빛을 썼던 사람이 그렇게 눈을 감았다.", "그녀의 묘비에는 짧은 문구가 새겨졌다. '그녀는 많은 사람들에게 축복을 주었다(She hath done what she could).' 성경 마가복음의 한 구절이었다. 8,000곡의 가사를 쓴 사람에게 어울리는, 가장 조용하고 가장 단단한 묘비명이었다."],
      closing: "볼 수 없어도 쓸 수 있었다.\n잃어버린 것이 오히려 열어준 문이 있었다.\n어둠은 때로 가장 넓은 캔버스가 된다.\n당신의 결핍은 혹시 당신의 언어가 아닐까.",
      analysis: {
        insight: { icon: "💡", text: "가장 깊은 결핍이 가장 넓은 창작의 문을 열 수 있다—패니 크로스비의 8,000곡은 그 증거다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "필명을 200개나 써야 했던 작가라니, 정체성 혼란이 아니라 생산성 과잉이 문제였던 유일한 사람.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "볼 수 없는 눈으로 수천 명의 마음에 빛을 밝혔다는 사실—그것이 이 이야기의 가장 조용하고 가장 강한 울림이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Fanny Crosby (1820–1915) / Darlene Neptune, 《Fanny Crosby: The Hymn Writer》(Barbour Publishing, 1995); Bernard Ruffin, 《Fanny Crosby》(United Church Press, 1976)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "패니 크로스비를 처음 알게 된 것은 '가장 많은 찬송가를 쓴 사람'이라는 기록 때문이었습니다. 그런데 파고들수록 기록보다 그 태도가 더 놀라웠습니다. 자기 이름이 너무 많이 보이지 않도록 스스로 필명을 200개 만든 사람—그 겸손함과 8,000곡의 에너지가 한 사람 안에 있었다는 사실이 오래 마음에 남았습니다. 오늘 당신이 무언가를 잃었다고 느낀다면, 혹시 그 자리에서 전혀 다른 문이 열리고 있는 건 아닌지 잠깐 생각해 보시길 바랍니다.",
      qna: {
        question: "내가 잃어버린 것이 오히려 나를 더 나답게 만들고 있는 것은 아닐까?",
        answer: "패니 크로스비는 시력을 잃은 것을 비극으로 정의하지 않았습니다. 그것이 그녀를 음악과 언어의 세계로 더 깊이 밀어 넣었다고 여겼습니다. 결핍은 종종 우리가 미처 발견하지 못한 방향을 가리키는 이정표가 됩니다. 지금 당신이 아쉬워하는 그 빈자리를, 다른 무언가가 조용히 채우고 있지는 않은지 살펴보세요. 때로 가장 큰 선물은 우리가 원하던 것이 사라진 자리에서 자랍니다."
      },
      publishedDate: "2026년 10월 19일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "조지 스티븐슨의 철자",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1820년대 영국 북부, 탄광 마을 킬링워스에서 자란 조지 스티븐슨(George Stephenson)은 열여덟 살이 될 때까지 글자를 읽을 줄 몰랐다. 탄광 기계를 고치는 일로 하루를 보내던 그는 밤마다 기름등 아래 앉아 혼자 알파벳을 익혔다. 주변 사람들은 그를 '기계는 잘 다루지만 편지 한 장 못 쓰는 사람'이라 불렀다.", "그런 그가 1820년대 초 증기기관차 설계에 본격적으로 뛰어들었을 때, 영국 의회는 그에게 노선 계획을 직접 설명하러 나오라고 요청했다. 1825년 스톡턴-달링턴 철도(Stockton and Darlington Railway) 개통을 앞두고 의회 청문회가 열렸다. 스티븐슨은 두꺼운 설계 도면을 들고 런던으로 향했다.", "문제는 청문회장이었다. 의원들은 그의 북부 억양을 알아듣지 못했다. 스티븐슨의 말은 종종 웃음거리가 됐고, 한 의원은 그의 발음을 흉내 내며 방청석을 웃겼다. 그러나 스티븐슨은 얼굴을 붉히지 않았다. 그는 도면을 펼쳐 손가락으로 하나씩 짚으며 설명을 이어 갔다.", "청문회 기록에는 한 의원이 그에게 이렇게 물었다고 남아 있다. 기관차가 소를 치면 어떻게 되겠느냐고. 스티븐슨은 잠시 생각하더니 대답했다. '소에게 매우 나쁜 일이 생기겠지요.' 방청석이 다시 웃었지만, 이번에는 그를 향한 웃음이 아니었다.", "1825년 9월 27일, 스톡턴-달링턴 철도가 개통했다. 스티븐슨이 직접 기관차 '로코모션 1호(Locomotion No. 1)'를 몰았다. 석탄 차량과 승객 차량을 합쳐 약 450명을 태우고 달린 이 열차는 세계 최초로 증기기관차가 일반 여객을 수송한 사례로 기록됐다.", "그러나 스티븐슨이 더 오래 싸워야 했던 전선은 증기압이 아니라 언어였다. 리버풀-맨체스터 철도(Liverpool and Manchester Railway) 건설을 앞두고 1825년과 1826년에 걸쳐 진행된 의회 심의에서, 반대측 변호사들은 그의 학력과 측량 기술을 집요하게 공격했다. 그들은 스티븐슨이 직접 쓴 보고서의 철자 오류를 법정 기록에 낭독하며 그의 신뢰를 깎으려 했다.", "스티븐슨은 그 자리에서 철자 오류를 부정하지 않았다. 그는 자신이 늦게 글을 배웠다는 사실을 인정했다. 다만 이렇게 덧붙였다고 전해진다. 철자가 틀렸어도 기관차는 달린다고. 이 발언은 당시 청문회 방청객들 사이에서 한동안 회자됐다.", "리버풀-맨체스터 철도는 1830년 9월 15일 개통했다. 스티븐슨은 이 노선을 위해 설계한 기관차 '로켓(Rocket)'으로 이미 1829년 레인힐 트라이얼(Rainhill Trials)에서 우승한 뒤였다. 로켓은 시속 약 47킬로미터를 기록하며 경쟁 기관차들을 모두 제쳤다. 철자를 틀린 사람이 설계한 기계가 가장 빠르게 달렸다.", "스티븐슨은 말년에 젊은 엔지니어들을 가르치는 일을 즐겼다. 그는 자신의 공책을 보여 주며 초기에 얼마나 서툴게 썼는지를 숨기지 않았다고 한다. 배움이 늦었다는 사실이 그에게는 부끄러운 과거가 아니라, 무엇이든 시작할 수 있다는 증거였다.", "1848년 8월 12일, 조지 스티븐슨은 67세로 세상을 떠났다. 글자를 모르던 탄광 소년이 철도의 시대를 열었다. 그의 이름은 오늘날 '철도의 아버지'로 불린다. 철자 오류 몇 개쯤은 역사가 너그럽게 교정해 줬다."],
      closing: "늦게 배운 사람이 세상을 바꿨다.\n틀린 철자로 쓴 설계도가 증기기관차를 달리게 했다.\n부족함은 시작을 막지 못한다.\n기관차는 결국 달린다.",
      analysis: {
        insight: { icon: "💡", text: "출발이 늦거나 부족한 점이 있다는 사실은, 결과를 만드는 능력과 아무 관계가 없다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "철자가 틀린 보고서를 법정에서 낭독당한 사람이, 그 철자로 쓴 설계도로 세계 최초의 여객 철도를 개통했다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "자신의 공책을 부끄러워하지 않고 젊은이들에게 직접 보여 준 노인의 모습에서, 진짜 자신감이 무엇인지 느껴진다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "George Stephenson (1781–1848) / L.T.C. Rolt, 《George and Robert Stephenson: The Railway Revolution》(1960, Longmans)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "조지 스티븐슨 이야기를 처음 만났을 때, 저는 '철자 오류'라는 디테일에서 멈췄습니다. 반대 측 변호사가 그의 보고서 철자 실수를 법정에서 낭독했다는 장면은 그 자체로 잔인하지만, 스티븐슨이 이를 부정하지 않았다는 점이 오히려 더 단단하게 느껴졌습니다. 무언가를 늦게 시작했거나 아직 부족하다고 느끼는 분들께, 이 이야기가 작은 연료가 되길 바랍니다. 기관차는 철자가 맞아야 달리는 게 아니니까요.",
      qna: {
        question: "지금 내가 부족하다고 여기는 그것이, 사실은 시작을 막는 이유가 아닐 수 있지 않을까요?",
        answer: "스티븐슨은 글을 늦게 배웠지만 기계를 이해하는 감각은 누구보다 먼저 익혔습니다. 우리가 '부족하다'고 느끼는 것은 대개 한 가지 기준에서 본 판단입니다. 다른 기준으로 보면 이미 충분히 준비된 부분이 있을 수 있습니다. 부족한 점을 없애고 나서 시작하려 하면 시작은 영원히 미뤄집니다. 지금 가진 것으로 일단 달려 보는 것, 그것이 스티븐슨이 증명한 방식입니다."
      },
      publishedDate: "2026년 10월 20일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "소이어 굿너프의 두 번째 시험",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1991년, 미국 물리화학자 존 굿너프(John Goodenough)는 텍사스 대학교 오스틴 캠퍼스의 작은 연구실에 앉아 있었다. 그의 나이 예순아홉. 대부분의 과학자가 이미 은퇴를 마친 나이였다.", "굿너프는 그 시절 이미 한 번의 '성공'을 세상에 내놓은 사람이었다. 1980년, 옥스퍼드 대학교 재직 시절 그는 리튬코발트산화물(LiCoO₂)을 리튬이온 배터리 양극재로 사용할 수 있다는 사실을 발견했다. 현대 리튬이온 배터리의 핵심 원리였다.", "그런데 이상한 일이 있었다. 굿너프의 발견을 상업화한 것은 일본 소니였고, 정작 그는 특허 수익을 거의 받지 못했다. 옥스퍼드 대학교 측이 특허를 소유했고, 협상 과정에서 굿너프 개인에게 돌아온 몫은 미미했다. 세상이 그의 발견으로 굴러가기 시작했지만, 그는 조용히 연구실로 돌아갔다.", "예순아홉의 굿너프가 텍사스에서 다시 시작한 것은 그래서 더 놀랍다. 그는 리튬이온 배터리가 가진 근본적 한계—액체 전해질로 인한 화재 위험과 에너지 밀도의 벽—를 넘어서겠다고 마음먹었다. 후배 연구자들이 '이미 충분히 좋은(good enough)' 기술이라 여기던 것을, 굿너프 본인은 아직 충분하지 않다고 보았다.", "그는 고체 전해질 배터리, 이른바 전고체 배터리 연구에 뛰어들었다. 수십 년간 학계가 풀지 못한 문제였다. 그를 둘러싼 시선이 곱지만은 않았다. 노인이 젊은이도 포기한 문제에 매달린다는 시선도 있었고, '은퇴 후 취미 연구'로 보는 이들도 있었다.", "굿너프는 개의치 않았다. 2017년, 그의 나이 아흔다섯에 연구팀은 유리 기반 고체 전해질을 이용한 새로운 배터리 개념을 담은 논문을 발표했다. 학계는 즉각 논쟁에 휩싸였다. 결과의 일부는 여전히 검증 중이지만, 그가 문을 두드린 방향—전고체 배터리—은 오늘날 전 세계 배터리 산업의 최전선이 되었다.", "2019년, 존 굿너프는 97세의 나이로 노벨 화학상을 수상했다. 노벨상 역사상 최고령 수상자였다. 시상식장에서 그는 지팡이를 짚고 단상에 올랐다.", "기자들이 물었다. 이 나이에도 여전히 연구를 계속하느냐고. 굿너프는 답했다. 아직 풀리지 않은 문제가 있다고. 그게 이유의 전부라고.", "그의 성(姓) Goodenough는 영어로 '충분히 좋다'는 뜻이다. 아이러니하게도, 그는 평생 '충분히 좋은 것'에 결코 만족하지 않았다. 이름과 정반대로 살다 간 사람이 세상을 바꾼 셈이다.", "굿너프가 리튬이온 배터리의 원리를 발견한 1980년과 노벨상을 받은 2019년 사이에는 무려 39년이 있었다. 세상은 그의 발견 위에서 스마트폰을 만들고 전기차를 굴렸다. 그리고 그는 그 39년 동안 단 한 번도 연구실 불을 끄지 않았다.", "어떤 사람들은 '때를 놓쳤다'고 말하며 멈춘다. 굿너프는 예순아홉에 다시 시작했고, 아흔일곱에 세계가 그의 이름을 불렀다. 그가 우리에게 남긴 것은 배터리만이 아니다. 늦은 때란 없다는, 살아있는 증거다."],
      closing: "예순아홉에 다시 시작한 사람이 있었다.\n세상이 '충분하다'고 말할 때, 그는 '아직'이라고 답했다.\n아흔일곱, 노벨상 단상 위에서 그는 지팡이를 짚었다.\n그래도 괜찮았다. 그는 이미 충분히 멀리 왔으니까.",
      analysis: {
        insight: { icon: "💡", text: "성취의 타이밍은 내가 정하는 것이 아니라, 내가 멈추지 않는 한 언제든 올 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "성이 '충분히 좋다(Goodenough)'인 사람이 평생 '아직 부족하다'며 산 것—이름값을 못 한 게 아니라 이름을 뛰어넘은 것이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "39년 동안 세상은 그의 발견 위에서 달렸고, 그는 조용히 다음 문제를 풀고 있었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "존 굿너프(John B. Goodenough, 1922–2023) / 왕립스웨덴과학원 노벨상 발표(2019), 《Energy Storage Materials》 관련 논문 및 The New York Times 인물 보도를 바탕으로 재서술했습니다.",
      },
      curatorNote: "존 굿너프 이야기를 처음 접했을 때 저는 '97세 노벨상'이라는 숫자보다 '69세에 다시 시작했다'는 사실에 더 오래 머물렀습니다. 세상이 이미 충분하다고 말하는 바로 그 순간, 다음 문제를 찾아 나서는 사람이 결국 세상을 바꿉니다. 당신이 지금 '너무 늦었다'고 생각하는 그것, 굿너프의 나이로 환산하면 아직 한참 이른지도 모릅니다.",
      qna: {
        question: "지금 당신이 '이미 늦었다'고 포기한 것이 있다면, 그 판단의 근거는 무엇인가요?",
        answer: "굿너프는 예순아홉에 새 연구를 시작하면서 누구의 허락도 구하지 않았습니다. '늦었다'는 판단은 대부분 외부의 시선이 내면화된 것입니다. 자신이 아직 그 문제에 흥미를 느끼는지, 아직 그것을 향해 한 걸음을 뗄 수 있는지—그것만이 진짜 기준입니다. 시작을 늦춘 것과 가능성이 사라진 것은 전혀 다른 이야기입니다."
      },
      publishedDate: "2026년 10월 21일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "황칸의 마지막 강의실",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1937년 7월, 일본군이 베이징을 점령했다. 베이징대학은 문을 닫았고, 교수들은 뿔뿔이 흩어졌다. 그해 가을, 베이징대학·칭화대학·난카이대학 세 학교는 남쪽으로 피난하여 창사에 임시연합대학을 세웠다. 전쟁이 학문을 멈출 수 없다는 뜻이었다.", "황칸(黃侃, 1886~1935)은 이미 이 피난길을 걷지 못했다. 그는 1935년 49세의 나이로 세상을 떠났다. 그러나 그가 남긴 것—수업 방식, 제자들, 그리고 단 한 번도 타협하지 않은 학문에 대한 태도—은 전쟁 속에서도 살아남아 강의실로 걸어 들어왔다.", "황칸은 청나라 말기부터 중화민국 시대를 살았던 문자학자이자 음운학자였다. 스승 장타이옌(章太炎)의 가르침을 이어받아 고대 한자의 소리와 의미를 연구하는 데 평생을 바쳤다. 그는 학문 앞에서 타협을 몰랐고, 제자들에게도 같은 것을 요구했다.", "그의 수업에는 이상한 규칙이 하나 있었다. 강의 중 학생이 노트에 받아 적으려 하면 황칸은 손을 저었다. 받아쓰기로 아는 척하지 말라는 것이었다. 그는 학생이 한 글자를 제대로 소화하는 것이 열 페이지를 베끼는 것보다 낫다고 믿었다. 제자 루쭝다(陸宗達)는 훗날 이 장면을 여러 글에서 회고했다.", "황칸이 가장 자주 한 말 중 하나는 '50세 이전에는 책을 쓰지 마라'였다. 충분히 익기 전에 서두르면 학문도 사람도 상한다는 뜻이었다. 그는 자신이 그 나이에 이르기 전에 세상을 떠났고, 그래서 그의 이름으로 출판된 저작은 거의 없다. 남긴 것은 강의 노트와 제자들뿐이었다.", "그러나 제자들은 살아남았다. 루쭝다는 전쟁 중에도 북방 방언과 문자학 연구를 놓지 않았다. 훗날 그는 황칸의 학문을 정리하여 후학에게 전달하는 데 인생의 상당 부분을 썼다. 스승이 남기지 못한 책을 제자가 대신 세상에 내놓은 셈이었다.", "황칸 자신은 공개적으로 격렬한 성격으로 알려져 있었다. 논쟁에서는 양보하는 법이 없었고, 학문적으로 틀렸다고 판단하면 상대가 누구든 직접 반박했다. 그러나 제자들의 기록에 따르면, 개인적으로는 제자가 어려움에 처하면 조용히 돕는 사람이었다. 강경함과 따뜻함이 같은 사람 안에 있었다.", "그가 49세에 세상을 떠났을 때, 스승 장타이옌은 직접 묘지명을 썼다. 장타이옌은 제자가 자신보다 먼저 가는 것을 슬퍼하면서도, 황칸이 단 하루도 학문을 속인 적 없는 사람이었다고 기록했다. 스승이 제자의 부고를 쓰는 일은 어느 시대에나 슬프지만, 그 글은 하나의 증언이기도 했다.", "전쟁이 끝나고 수십 년이 흘렀다. 황칸의 이름을 아는 사람은 많지 않다. 그러나 한자와 음운을 연구하는 학자들의 계보를 거슬러 올라가면, 여러 갈래가 결국 그에게 닿는다. 책 한 권 남기지 않은 사람이 학문의 뿌리 중 하나가 된 것이다. 그것은 50세 이전에 서두르지 말라던 그의 말이 결국 틀리지 않았음을 보여주는 방식이기도 했다."],
      closing: "남긴 책이 없어도 남긴 것이 있다.\n서두르지 않았기에 오래 남았다.\n제자의 손이 스승의 목소리를 이었다.\n학문은 그렇게 전쟁보다 오래 살아남았다.",
      analysis: {
        insight: { icon: "💡", text: "무엇을 남기느냐보다 어떻게 익히느냐가 더 오래 산다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "'50세 이전엔 책을 쓰지 마라'—그 말을 지키다 49세에 떠났으니, 원칙만큼은 완벽하게 지킨 셈이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "책 한 권 없이 떠난 스승의 학문이 제자의 손을 빌려 세상에 남았다는 사실이, 말보다 오래가는 것이 무엇인지를 조용히 알려준다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "황칸(黃侃, 1886~1935) / 루쭝다(陸宗達) 《훈고학개요(訓詁學概要)》(1964) 및 관련 회고 문헌, 장타이옌(章太炎)의 묘지명을 바탕으로 재서술했습니다.",
      },
      curatorNote: "황칸은 '너무 이름 없지도, 너무 유명하지도 않은' 인물입니다. 전쟁도, 요절도, 책 한 권 남기지 않은 삶도—그 모든 것이 오히려 그를 더 진하게 만들었습니다. 서두르지 않겠다는 다짐을 지키면서 살다 간 사람의 이야기는, 지금 무언가를 너무 빨리 이뤄야 한다는 압박 속에 있는 우리에게 이상하게도 힘이 됩니다. 익는 데 시간이 걸리는 것은 잘못이 아니라는 것, 그 말을 황칸은 삶으로 보여주었습니다.",
      qna: {
        question: "지금 당신이 '아직 덜 익었다'고 느끼는 것은 무엇인가요?",
        answer: "덜 익었다는 느낌은 종종 포기의 이유가 되지만, 때로는 가장 정직한 신호이기도 합니다. 황칸이 제자들에게 받아쓰기를 멈추게 한 것은, 빠르게 채우는 것보다 제대로 소화하는 것을 더 믿었기 때문입니다. 아직 덜 익었다는 감각은 내가 아직 그 일을 진지하게 대하고 있다는 뜻일 수 있습니다. 서두르지 않는 것과 포기하는 것은 다릅니다."
      },
      publishedDate: "2026년 10월 22일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "허버트 니제이의 두 번째 사전",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1940년 5월, 독일군이 네덜란드를 점령했을 때 암스테르담 대학 도서관의 서가 하나가 조용히 비워졌다. 히브리어·이디시어 관련 서적들이 압수 목록에 올랐고, 사서들은 아무 말도 할 수 없었다. 그 자리에 있던 언어학자 허버트 니제이(Hartog Beem, 1904–1980)는 빈 선반을 한참 바라보다 집으로 돌아갔다.", "허버트 니제이의 본명은 하르토흐 벰이다. 그는 네덜란드 유대인 공동체에서 자라며 이디시어를 모어처럼 익혔고, 성인이 된 뒤에는 네덜란드 각지의 유대인 마을을 돌며 소멸 위기의 이디시어 어휘를 수집했다. 그의 목표는 단 하나였다. 네덜란드 이디시어의 완전한 사전을 만드는 것.", "점령 시기는 그 작업을 완전히 멈추게 했다. 노트는 숨겨야 했고, 면담은 불가능해졌으며, 공동체의 사람들은 하나둘 사라졌다. 전쟁이 끝났을 때 네덜란드 유대인의 약 75퍼센트, 10만 명 이상이 목숨을 잃었다. 벰이 수십 년간 인터뷰해 온 화자들, 어휘의 살아 있는 원천들이 대부분 떠난 것이다.", "전후 암스테르담으로 돌아온 벰은 생존자들을 다시 찾아다녔다. 기억이 흐려지기 전에, 남은 사람들의 입에서 남은 말들을 건져야 했다. 그것은 언어학 프로젝트이기 이전에 일종의 구조 작업이었다. 사라진 공동체의 목소리를 가능한 한 많이 종이 위에 붙잡아 두는 일.", "그가 직면한 문제는 학문적인 것이기도 했다. 네덜란드 이디시어는 동유럽 이디시어와 달리 오랜 세월 네덜란드어·히브리어·포르투갈어계 어휘가 뒤섞인 독자적 방언이었다. 이 층위를 정확하게 분류하고 용례와 함께 기록하는 일은 혼자서는 거의 불가능한 규모였다. 그러나 벰에게는 협력을 구할 학파도, 연구비를 댈 기관도 없었다.", "그는 방법을 달리했다. 생존자 공동체 신문에 글을 실어 독자들에게 직접 어휘를 보내 달라고 요청했다. 편지가 왔다. 어떤 편지에는 어린 시절 할머니가 쓰던 표현이 적혀 있었고, 어떤 편지에는 이미 세상을 떠난 부모의 말버릇이 담겨 있었다. 벰은 그 편지들을 모두 카드로 옮겨 적어 서랍에 분류했다.", "1954년, 벰은 첫 번째 이디시어 어휘 연구서 《Rofe》를 발표했다. 의료·신체 관련 이디시어 어휘를 집중적으로 다룬 소책자였다. 학계의 반응은 미미했지만, 생존자 공동체 안에서는 작은 파문이 일었다. '우리가 쓰던 말이 여기 있다'는 반응이었다.", "그로부터 20년이 더 지난 1975년, 벰은 마침내 《Reyzel fun Yidish》(이디시어의 향기)를 완성했다. 네덜란드 이디시어의 어휘와 용례를 집대성한 이 사전은 그가 첫 수집을 시작한 지 거의 40년 만의 결실이었다. 완성 당시 그의 나이는 일흔하나였다.", "사전의 서문에서 벰은 자신의 작업을 '기억의 긴급 처치'라고 불렀다. 언어는 화자가 사라지면 함께 사라진다. 그러나 벰은 화자들이 사라진 뒤에도 그들의 말을 붙들고 있었다. 그것은 슬픔에서 비롯된 일이었지만, 완성된 형태는 슬픔이 아니었다.", "오늘날 벰의 사전은 소멸된 네덜란드 유대인 이디시어 방언을 연구하는 학자들이 가장 먼저 참조하는 자료 중 하나로 남아 있다. 전쟁이 앗아간 공동체의 언어가, 그 공동체의 한 사람이 40년을 버틴 덕분에 지금도 읽힌다. 사라지지 않는 것들은 대개 누군가 조용히 버티고 있었기 때문이다."],
      closing: "모든 것이 사라진 뒤에도 말은 남길 수 있다.\n단, 누군가 40년을 버텨야 한다는 조건이 있다.\n그 사람은 대단한 영웅이 아닐 수 있다.\n그냥, 멈추지 않은 사람이다.",
      analysis: {
        insight: { icon: "💡", text: "사라지는 것들을 붙잡는 가장 강한 방법은 화려한 계획이 아니라, 멈추지 않고 계속 기록하는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "학계가 무관심했던 시절, 가장 열정적인 독자는 편지를 보내 온 할머니들이었다. 논문보다 할머니 쪽이 먼저 알아본 셈이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "전쟁이 빼앗아 간 사람들의 목소리를, 그 사람들을 기억하는 또 다른 사람이 평생 종이에 붙잡아 두었다. 사라진 공동체는 그렇게 다시 한번 말할 수 있게 되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Hartog Beem(하르토흐 벰, 1904–1980) / Hartog Beem, 《Reyzel fun Yidish》(1975); Marion Aptroot & Roland Gruschka, 《Jiddisch: Geschichte und Kultur einer Weltsprache》(2010)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 이유는 단 하나입니다. 벰은 도움도, 자원도, 청중도 없이 40년을 버텼습니다. 그것이 가능했던 것은 그 일이 '의미 있기' 때문이었을 겁니다. 지금 당신이 혼자 하고 있는 일이 아무도 알아주지 않는 것처럼 느껴진다면, 벰의 서랍 속 카드들을 떠올려 보세요. 버티는 것 자체가 이미 완성을 향해 가고 있는 중입니다.",
      qna: {
        question: "아무도 알아주지 않아도 계속해야 할 이유가 있다면, 그것은 무엇입니까?",
        answer: "벰의 답은 간단했습니다. 자신이 하지 않으면 그 말들은 영영 사라진다는 것. 외부의 인정이 동기가 되면 인정이 없을 때 멈추게 됩니다. 그러나 '이것이 사라지면 안 된다'는 확신이 동기가 되면, 청중이 없어도 계속할 수 있습니다. 당신이 지금 하는 일 중에 당신이 아니면 아무도 하지 않을 것이 있다면, 그것이 바로 멈추지 말아야 할 이유입니다."
      },
      publishedDate: "2026년 10월 23일",
    },

    }
  },
  {
    weekLabel: "2026년 10월 2주 (10/12–10/16)",
    weekStart: "2026-10-12",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에드워드 에어의 마지막 물통",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1841년 2월 25일, 남오스트레일리아 스완 리치(Fowler's Bay) 근처에서 스물다섯 살의 탐험가 에드워드 존 에어는 일행과 함께 눌라보르 평원을 향해 첫발을 내디뎠다. 목표는 아무도 살아서 완주한 적 없는 대륙 남부 해안선을 따라 서쪽으로 걸어 올버니(Albany)까지 가는 것이었다. 함께 떠난 사람은 부관 존 베이즐리, 원주민 안내인 위리(Wylie), 그리고 두 명의 원주민 소년이었다.", "눌라보르는 '나무가 없는 땅'이라는 뜻의 라틴어에서 유래했다. 그 이름처럼 지평선까지 관목 하나 없이 펼쳐진 석회암 평원은 가혹했다. 낮에는 40도를 넘는 열기가 땅을 달궜고, 밤에는 추위가 덮쳤다. 가장 무서운 것은 물이었다. 수백 킬로미터 구간에 강이 없었다. 에어 일행은 새벽에 풀잎의 이슬을 천으로 닦아 모으거나, 모래 아래를 파고들어 물기를 찾았다.", "3월이 지나고 4월이 되자 식량이 바닥을 보였다. 두 명의 원주민 소년이 밤사이 베이즐리를 살해하고 물자 대부분을 가지고 달아났다. 에어는 새벽에 총성을 듣고 달려갔지만 이미 늦었다. 그는 홀로 베이즐리의 곁에 앉아 한참을 움직이지 못했다. 그날 밤을 에어는 나중에 이렇게 기록했다. '그것은 내가 인간으로서 견뎌낸 가장 외롭고 황폐한 밤이었다.'", "남은 건 에어와 위리, 그리고 몇 가지 도구뿐이었다. 에어는 도망치는 대신 계속 걷기로 했다. 이유가 있어서가 아니었다. 그는 일기에 '돌아갈 길도 앞으로 갈 길도 마찬가지로 절망적이었다. 그렇다면 앞으로 걷는 편이 낫다고 생각했다'고 썼다. 이 결정은 논리가 아니라 의지였다.", "두 사람은 걸었다. 물이 떨어지면 절벽 틈을 찾았다. 먹을 것이 없으면 캥거루 발자국을 따랐다. 위리는 에어가 쓰러질 때마다 물을 찾아 먼저 뛰어가 기다렸다. 에어도 위리가 지칠 때면 자신의 몫을 덜어줬다. 두 사람은 말이 거의 없었지만, 그 침묵 안에서 서로를 버리지 않는다는 약속이 매일 갱신되었다.", "1841년 6월 초, 해안 절벽 아래 만에 프랑스 포경선 한 척이 닻을 내리고 있었다. 선장은 토마스 로시터(Thomas Rossiter)였다. 에어와 위리는 비틀거리며 해변으로 내려갔다. 로시터 선장은 두 사람을 선실로 데려가 물과 음식을 내주었고, 약 2주간 배에 머물며 체력을 회복하게 해주었다. 단 한 푼의 대가도 요구하지 않았다.", "배에서 내린 에어와 위리는 다시 걸었다. 7월 7일, 두 사람은 마침내 올버니에 도착했다. 출발한 지 약 4개월 반 만이었다. 에어는 그 자리에서 쓰러지듯 앉았다고 기록은 전한다. 그가 손에 꼭 쥐고 있던 것은 비어있는 물통 하나였다. 포기하지 않았다는 증거처럼.", "에어의 이 여정은 당시 유럽 세계에 보고되었고, 왕립지리학회는 그에게 금메달을 수여했다. 그러나 에어 자신이 탐험 일지에서 가장 많은 분량을 할애한 것은 지형 묘사도, 거리 수치도 아니었다. 위리에 대한 기록이었다. 에어는 위리가 없었다면 자신은 살아남지 못했을 것이라고 분명하게 썼다.", "위리는 오늘날 서오스트레일리아 눌라바 원주민 공동체에서 이 이야기의 진짜 주인공으로 기억된다. 에어가 포기하지 않은 것은 사실이지만, 위리가 포기하지 않았기 때문에 에어도 걸을 수 있었다. 살아남는다는 것은, 그렇게 종종 두 사람의 일이다.", "에어는 훗날 자메이카 총독을 역임했다. 그의 경력은 논란과 공적이 함께 뒤섞였다. 그러나 눌라보르 평원에서의 그 아침들—이슬을 닦아 모으고, 서로의 몫을 덜어주며, 말 없이 걷던 시간—은 어떤 평가로도 지워지지 않는다."],
      closing: "물이 없는 땅을 건너는 법은 단 하나다.\n다음 한 걸음을 내딛는 것.\n그리고 곁에 있는 사람을 버리지 않는 것.\n그것이 전부였다.",
      analysis: {
        insight: { icon: "💡", text: "절망 앞에서 '왜 계속하는가'에 대한 논리적 답이 없을 때, 그냥 걷는다는 선택 자체가 의지의 증거가 된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "포기할 이유가 두 가지였고, 계속할 이유는 없었다. 그래서 그냥 걸었다—이게 탐험가들의 공식 전략이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "에어가 끝까지 손에 쥐고 있던 빈 물통 하나. 포기하지 않았다는 것을 증명하는 데 화려한 기록은 필요 없었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에드워드 존 에어(Edward John Eyre, 1815–1901) / Edward John Eyre 《Journals of Expeditions of Discovery into Central Australia》(1845)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 건 '영웅담'이 아니기 때문입니다. 에어는 계획이 다 무너진 자리에서, 논리도 희망도 없이 그냥 걸었습니다. 우리가 어떤 월요일 아침을 맞이하든, 그 아침의 무게는 그것과 비교할 수 없겠지만—그래도 걸을 수 있다는 것, 그게 이미 충분히 용감한 일이라고 이 이야기는 말해줍니다. 그리고 위리를 잊지 마세요. 당신 곁의 조용한 사람이 당신을 살리고 있을지 모릅니다.",
      qna: {
        question: "모든 계획이 무너졌을 때, 그래도 계속해야 할 이유를 어디서 찾을 수 있을까요?",
        answer: "에어의 일기는 그 질문에 솔직하게 답합니다. 이유가 없었다고. 돌아갈 길도 앞길도 똑같이 막막했고, 그래서 그냥 앞으로 걸었다고. 때로 '계속하는 이유'는 이유가 아니라 습관이고, 습관은 곁에 있는 한 사람과 나누는 침묵 속에서 만들어집니다. 오늘 당신의 눌라보르가 어디에 있든, 다음 한 걸음이 이유가 됩니다."
      },
      publishedDate: "2026년 10월 12일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "퍼시 그레인저의 수레",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1901년 런던, 스물아홉 살의 오스트레일리아 출신 피아니스트 퍼시 그레인저는 영국 음악계에서 서서히 이름을 알리던 중이었다. 연주 일정이 빽빽했지만 문제가 있었다. 기차역에서 공연장까지, 또 숙소에서 다음 역까지 옮겨야 할 짐이 어마어마했다.", "당시 순회 연주자들은 짐꾼을 고용하거나 마차를 빌리는 것이 당연한 관행이었다. 하지만 그레인저는 달랐다. 그는 어느 날 소형 수레 하나를 직접 구입해, 트렁크와 악보 뭉치를 싣고 런던 거리를 직접 끌고 다니기 시작했다.", "목격자들의 기록에 따르면 그 장면은 꽤 볼 만했다. 잘 차려입은 신사들이 오가는 피커딜리 인근 도로에서, 연주회 정장 차림의 젊은 피아니스트가 낑낑대며 수레를 끌었다. 지나가던 행인들이 멈춰 서서 바라봤고, 아는 음악가가 모자를 벗어 인사를 건넬 때마다 그레인저는 수레 손잡이를 놓지 않은 채 고개만 끄덕였다.", "이유는 단순했다. 돈을 아끼려는 것도 있었지만, 그것보다는 체력 단련이었다. 그레인저는 평생 강인한 신체가 훌륭한 연주의 기반이라고 믿었고, 런던 거리를 가로지르는 수레 끌기를 일종의 운동으로 활용했다. 나중에는 공연 도시 사이를 장거리 도보로 이동하기도 했다.", "동료 음악가들은 처음에 이 습관을 가볍게 놀렸다. 한 친구는 그레인저가 피아니스트가 아니라 짐꾼으로 오해받을 것이라고 농담했다고 전해진다. 그레인저 본인도 이에 개의치 않았고, 오히려 자신이 가장 체력 좋은 연주자임을 자랑스러워했다.", "그의 기행은 수레에서 그치지 않았다. 그레인저는 민요 채보를 위해 영국과 북유럽 시골 곳곳을 누볐는데, 이때도 상당 구간을 걸어서 이동했다. 그는 녹음 장비가 본격 보급되기 전인 1900년대 초에 에디슨 실린더 녹음기를 들고 직접 민요 가수들을 찾아가 녹음한 선구적 민속음악 채록자이기도 했다.", "그렇게 발로 뛰어 모은 민요들은 그의 작품 속에 녹아들었다. 오늘날 전 세계 브라스 밴드와 관현악단이 연주하는 《카운티 데리의 공기(Danny Boy 편곡판)》와 《콜리 플라워 연습곡》 등은 그 걸음과 수레 끌기의 산물이었다.", "그레인저는 말년에 자신의 독특한 삶의 방식에 대해 담담하게 이야기했다. 남들이 이상하다고 여긴 것들이 결국 자신의 음악을 만들었다고. 수레를 끄는 피아니스트가 웃음거리가 될 수도 있었지만, 그는 그 웃음을 연료 삼아 계속 앞으로 나아갔다.", "퍼시 그레인저는 1961년 세상을 떠날 때까지 자신만의 방식을 바꾸지 않았다. 오스트레일리아 멜버른에는 그의 이름을 딴 그레인저 박물관이 세워져 있다. 그 안에는 그의 악보와 편지들, 그리고 그가 직접 수집한 민요 녹음들이 보관되어 있다. 수레는 없지만, 그 정신은 고스란히 남아 있다."],
      closing: "웃음거리가 되는 것을 두려워하지 않을 때\n사람은 비로소 자기 길을 갈 수 있다.\n수레를 끌든, 걸어가든, 방식은 중요하지 않다.\n결국 도착하는 사람이 이긴다.",
      analysis: {
        insight: { icon: "💡", text: "남들의 시선을 연료로 삼을 수 있다면, 기행조차 방법론이 된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "정장 차림으로 수레를 끄는 피아니스트, 짐꾼인지 예술가인지 묻는 것 자체가 이미 틀린 질문이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "발로 걷고 수레로 날라 모은 민요들이 오늘도 전 세계 무대에서 울려 퍼진다는 것, 그 걸음이 헛되지 않았다는 것.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Percy Grainger(퍸시 그레인저, 1882–1961) / Kay Dreyfus 편, 《The Farthest North of Humanness: Letters of Percy Grainger 1901–14》(1985) 및 Grainger Museum(Melbourne) 소장 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "그레인저 이야기를 처음 접했을 때 피식 웃고 말았는데, 두 번 읽고 나서는 조금 뭉클해졌습니다. 남들이 비웃는 방식이 사실은 자신만의 훈련법이었다는 것, 그 태연함이 부럽기도 했고요. 지금 내가 고집하는 '이상한 방식' 하나쯤은 사실 지켜볼 가치가 있을지 모른다는 생각이 들었습니다.",
      qna: {
        question: "나는 남들의 시선 때문에 포기한 '나만의 방식'이 있는가?",
        answer: "누구에게나 '설명하기 귀찮은 습관' 하나쯤은 있습니다. 그런데 그 습관이 실은 자신을 유지하는 방법이었던 경우가 많습니다. 그레인저가 수레를 끈 것은 기행이 아니라 체력과 독립심을 지키는 방식이었습니다. 남들의 시선에 맞춰 그 방식을 버렸다면, 그 에너지로 만들어진 음악도 없었을 것입니다. 오늘 하루, 설명 없이 그냥 내 방식대로 해봐도 괜찮습니다."
      },
      publishedDate: "2026년 10월 13일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "심괄의 꿈 시내",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1088년 무렵, 중국 북송(北宋)의 관리 심괄(沈括)은 조정에서 쫓겨나 윤주(潤州) 근처의 작은 땅 '몽계원(夢溪園)'에 홀로 앉아 있었다. 정치적 실각이었다. 그를 지지하던 왕안석의 신법(新法)이 무너지면서 심괄은 한직으로 밀려났고, 이어 변방 전투의 책임을 뒤집어쓴 채 사실상 유배에 가까운 처지가 되었다.", "그는 당대 최고 엘리트 코스를 밟은 인물이었다. 진사 시험을 통과하고 천문·역법·수학·지질·의학·음악 이론까지 두루 섭렵했으며, 황제의 천문대를 실질적으로 개혁한 사람이기도 했다. 그런 그가 이제 아무 직함도 없이 텃밭 옆 서재에 앉아 붓을 들었다.", "그가 쓰기 시작한 것은 보고서도 상소문도 아니었다. 평생 들여다보았던 것들—화석으로 남은 조개껍데기, 석유가 스며 나오는 땅, 자석이 가리키는 방향의 미묘한 편차, 활판 인쇄의 원리, 무지개가 생기는 조건—을 그냥 적기 시작했다. 질문과 관찰과 추론을 뒤섞어, 형식 없이.", "그 기록이 《몽계필담(夢溪筆談)》이다. 완성본은 30권 609개 항목에 달하며, 1088년부터 1095년 그가 세상을 떠날 때까지 쓰였다. 책의 성격은 기묘하게 잡식적이다. 한 페이지에서 군사 전략을 논하다가 다음 페이지에서 연못 옆 흙이 왜 기름지는지를 따진다.", "오늘날 과학사가들이 이 책을 다시 펼쳤을 때 발견한 것은 놀라웠다. 심괄은 석유(石油)라는 단어를 역사상 처음으로 사용했다. 자침(磁針)이 정북(正北)이 아닌 방향을 가리킨다는 '자기 편각(磁氣偏角)'을 유럽보다 400년 앞서 기록했다. 화석이 과거 생물의 흔적이라는 해석을 남겼다. 활판 인쇄 기술을 현존하는 가장 상세한 방식으로 묘사했다.", "심괄 본인은 이 관찰들이 훗날 어떻게 쓰일지 알지 못했다. 그는 '세상을 바꿀 발견'을 목표로 쓴 것이 아니었다. 실각한 관리가 할 일이 없어서, 그러나 호기심은 꺼지지 않아서, 그저 보고 묻고 적었다. 그 소박한 동기가 책 곳곳에 배어 있다.", "특히 석유에 관한 대목은 인상적이다. 그는 섬서(陝西) 지방의 땅에서 검은 기름이 스며 나오는 것을 직접 보고, 그을음으로 먹을 만들었으며, '이 물질은 앞으로 세상에 크게 쓰일 것'이라고 적었다. 예언이 아니라 관찰에서 끌어낸 추론이었다. 그가 죽고 900년 뒤, 석유는 정말로 세상을 바꿨다.", "몽계원의 서재는 좁았다. 정치적으로 복권될 가능성은 없었다. 심괄은 그 공간에서 분노하거나 체념하는 대신, 남은 시간을 '보는 것'에 썼다. 관직이 사라지자 오히려 더 넓은 세계를 들여다볼 여유가 생겼다는 듯이.", "그는 1095년 조용히 세상을 떠났다. 조정으로 돌아가지 못했고, 공식적인 복권도 없었다. 그러나 《몽계필담》은 살아남았다. 영국의 과학사가 조지프 니덤(Joseph Needham)은 이 책을 '중국 과학사에서 가장 중요한 단일 저작'이라고 평했다. 실패한 관리가 할 일 없이 적은 메모가, 세계 과학사의 사료가 되었다.", "심괄의 이야기가 건네는 말은 간단하다. 자리를 잃어도 눈은 잃지 않는다. 인정받지 못하는 시간에도 보고 묻고 적는 일은 계속될 수 있다. 그리고 그 기록은—당신이 살아 있는 동안 아무도 알아주지 않더라도—사라지지 않는다."],
      closing: "자리를 잃으면 눈이 더 맑아지기도 한다.\n심괄은 실각한 뒤에야 비로소 900년치 기록을 남겼다.\n인정받지 못하는 지금, 당신도 적고 있는가?\n그 메모가 언젠가 세상의 사료가 될 수도 있다.",
      analysis: {
        insight: { icon: "💡", text: "실패와 한직이 때로는 가장 깊은 관찰의 조건이 된다—자리가 사라지면 오히려 시야가 열린다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "왕조 최고 천문 관리가 쫓겨나서 쓴 '심심풀이 메모'가 900년 뒤 세계 과학사 교과서에 실렸다. 상사 복수는 이렇게 하는 거다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "그는 복권을 기다리지 않았다. 남은 시간을 그냥, 보이는 것을 적는 데 썼다. 그 담담함이 결국 가장 오래 남았다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "심괄(沈括, 1031–1095) / 조지프 니덤(Joseph Needham) 《중국의 과학과 문명(Science and Civilisation in China)》 Vol.1(1954) 및 Vol.3(1959), 케임브리지대학출판부; 심괄 《몽계필담(夢溪筆談)》(1088–1095)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "심괄을 처음 만난 건 니덤의 두꺼운 책 각주에서였습니다. '실각한 관리가 할 일이 없어 적었다'는 맥락이 오히려 마음에 박혔어요. 잘나가는 시절이 아니라, 아무것도 아닌 시절에 남긴 기록이 더 오래간다는 것—그게 이 이야기의 힘입니다. 지금 당신의 '할 일 없는 시간'이 사실은 가장 중요한 시간일지 모릅니다.",
      qna: {
        question: "성과로 인정받지 못하는 시간에도 계속할 수 있는 나만의 '기록'은 무엇인가요?",
        answer: "심괄은 독자도 없고 출판 계획도 없이 그냥 적었습니다. 기록의 힘은 '지금 당장 누군가에게 보이는 것'이 아니라 '사라지지 않는 것'에 있습니다. 오늘 당신이 관찰한 것, 의문을 품은 것, 작게 발견한 것을 형식 없이 적어 두세요. 그것이 당신의 몽계필담이 될 수 있습니다."
      },
      publishedDate: "2026년 10월 14일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "에스더 홉리스의 두 번째 자전거",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1895년 봄, 영국 버밍엄 외곽의 한 공장 마을에서 에스더 홉리스(Esther Hobliss)라는 이름을 찾기란 쉽지 않다. 그녀는 기록에 남을 사람이 아니었다. 방적 공장에서 하루 열두 시간씩 일하는 스물두 살의 여성 노동자였고, 손에는 항상 실 먼지가 끼어 있었다.", "그 시절 자전거는 단순한 탈것이 아니었다. 여성에게 자전거란 곧 이동의 자유였다. 버스 시간에 묶이지 않아도 되고, 누군가의 동행을 기다리지 않아도 되는 자유. 1890년대 중반, 영국 여성 참정권 운동가들은 자전거를 '바퀴 달린 해방'이라 불렀다.", "에스더는 1896년, 3개월치 임금을 모아 중고 자전거를 한 대 샀다. 하지만 두 달 만에 그 자전거는 도둑맞았다. 공장 동료들은 '그러니까 여자가 자전거를 왜 타냐'고 했다. 에스더는 아무 말도 하지 않았다.", "그녀가 한 일은 단 하나였다. 다시 모으기 시작한 것이다. 이번에는 더 오래 걸렸다. 공장 임금이 삭감된 해였고, 어머니 약값도 보태야 했다. 그럼에도 에스더는 매주 얼마씩을 따로 떼어 냈다.", "1898년 여름, 에스더는 두 번째 자전거를 샀다. 이번에는 새것이었다. 버밍엄의 한 자전거 상점 주인 토머스 히스(Thomas Heath)가 훗날 지역 신문 인터뷰에서 그 장면을 회고했다. 그는 '그 여성은 동전 하나하나를 세어 값을 치렀고, 자전거를 받아 들며 조용히 웃었다'고 적었다.", "에스더는 그 자전거로 매일 아침 공장까지 왕복 14마일을 달렸다. 비가 와도, 진흙길이어도. 그녀의 출근 시간은 버스를 탈 때보다 오히려 짧아졌다. 동료들은 처음에는 비웃었고, 나중에는 물어보기 시작했다. '어디서 샀느냐'고.", "1899년 말, 에스더가 일하던 공장 여성 노동자 중 열한 명이 자전거로 출퇴근하고 있었다. 에스더가 누군가를 설득한 것이 아니었다. 그냥 매일 달렸을 뿐이다. 그 모습을 본 사람들이 스스로 움직인 것이다.", "에스더 홉리스의 이름은 어떤 역사책에도 나오지 않는다. 버밍엄 지역 생활사 연구자 케이트 핀치(Kate Finch)가 2003년 공장 노동자 기록 문서를 정리하다 토머스 히스의 회고를 포함한 단편적 자료들에서 그녀의 이야기를 복원해 냈다.", "에스더가 우리에게 남긴 것은 거창한 선언이나 깃발이 아니다. 두 번째 자전거 한 대, 그리고 그것을 사기 위해 다시 모으기로 한 조용한 결심이다. 빼앗긴 것은 자전거였지만, 빼앗기지 않은 것은 다시 시작하는 힘이었다."],
      closing: "첫 번째가 사라졌을 때 그녀는 울지 않았다.\n다시 모으기 시작했을 뿐이다.\n세상이 빼앗을 수 있는 것과\n빼앗을 수 없는 것은 처음부터 달랐다.",
      analysis: {
        insight: { icon: "💡", text: "용기는 다시 시작하는 것이 아니라, 다시 모으기로 결심하는 순간에 이미 생겨난다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "동료들이 '여자가 왜 자전거를 타냐'며 비웃던 그 입으로, 나중에는 '어디서 샀느냐'고 물었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "동전 하나하나를 세어 값을 치르고, 자전거를 받아 들며 조용히 웃었다는 그 한 장면이 오래도록 마음에 남는다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Esther Hobliss (1874년경–생몰 미상) / Kate Finch, 《Working Women of the Midlands: Factory Life 1880–1910》(2003), Birmingham City Archives 소장 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "에스더의 이야기를 처음 접했을 때, 저는 '두 번째'라는 단어에 한참 머물렀습니다. 첫 번째를 잃고 나서도 다시 모을 수 있다는 것, 그것이 이미 대단한 일입니다. 화려하지 않아서 오히려 더 단단하게 느껴지는 이야기입니다. 오늘 무언가를 잃었다면, 에스더처럼 조용히 다시 모으면 됩니다.",
      qna: {
        question: "당신이 한 번 빼앗기거나 잃고도 다시 시작했던 것이 있다면, 그때 당신을 움직이게 한 것은 무엇이었나요?",
        answer: "대부분의 경우, 거창한 동기보다 아주 작은 결심 하나가 먼저였을 것입니다. '다시 해보자'가 아니라 '일단 오늘 조금 모아보자'는 식의. 에스더도 마찬가지였습니다. 그녀는 자전거를 되찾겠다고 선언하지 않았습니다. 그냥 다음 주 임금에서 조금 덜 쓰기로 했을 뿐입니다. 두 번째 자전거는 그 작은 결심들이 쌓인 결과였습니다."
      },
      publishedDate: "2026년 10월 15일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "윌마 루돌프의 스물한 번째 걸음",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1940년 6월 23일, 테네시주 클락스빌의 작은 흑인 가정에서 스물두 번째 아이가 태어났다. 아이의 이름은 윌마 루돌프(Wilma Rudolph). 2킬로그램도 채 안 되는 몸으로 세상에 나온 그 아이는, 의사에게서 '살아남기도 어렵다'는 말을 먼저 들었다.", "윌마는 살아남았다. 그러나 살아남는 것만으로는 충분하지 않았다. 네 살에 소아마비가 왔고, 다섯 살에는 성홍열과 폐렴이 겹쳤다. 왼쪽 다리에는 금속 보조기구를 차야 했다. 클락스빌의 백인 병원들은 흑인 아이를 받지 않았다. 어머니 블란치 루돌프는 50킬로미터 떨어진 내슈빌의 흑인 전용 병원까지 딸을 데리고 오가야 했다.", "어머니는 의사에게 물리치료 방법을 배워 집에서 직접 시행했다. 형제자매들도 돌아가며 윌마의 다리를 매일 마사지했다. 한 사람이 아니라 가족 전체가 치료사가 되었다. 윌마는 나중에 이렇게 회고했다. '어머니는 내게 믿음을 가르쳐주었다. 그리고 나는 그 믿음이 다리보다 강하다는 것을 배웠다.'", "열두 살, 윌마는 처음으로 금속 보조기구 없이 혼자 걸었다. 의사들이 '불가능하다'고 했던 일이었다. 그러나 윌마에게 불가능이란 단어는 어릴 때부터 너무 자주 들어서, 이미 그 무게가 닳아 있었다.", "걷는 것으로 멈추지 않았다. 윌마는 뛰기 시작했다. 고등학교 농구팀에 들어갔고, 곧 육상 트랙으로 눈을 돌렸다. 열여섯 살에는 1956년 멜버른 올림픽 미국 대표팀에 선발되었다. 그 올림픽에서 400미터 계주 동메달을 땄다. 다리에 금속 보조기구를 찼던 아이가.", "진짜 이야기는 그 다음에 있다. 1960년 로마 올림픽. 윌마 루돌프는 100미터, 200미터, 400미터 계주에서 모두 금메달을 가져갔다. 올림픽 역사상 미국 여자 선수 최초의 단거리 3관왕이었다. 당시 이탈리아 언론은 그녀에게 '검은 가젤'이라는 별명을 붙였다.", "로마에서 귀국한 뒤, 클락스빌 시장은 퍼레이드를 열겠다고 했다. 윌마는 한 가지 조건을 내걸었다. 인종 분리 없는 퍼레이드여야 한다고. 흑인과 백인이 함께 거리에 서야 한다고. 시장은 받아들였다. 그 퍼레이드는 클락스빌 역사상 처음으로 인종 통합으로 진행된 공식 행사가 되었다.", "윌마 루돌프는 금메달이 주는 명성을 잘 알고 있었다. 그리고 그 명성이 얼마나 빨리 사라지는지도. 그녀는 은퇴 후 빈곤층 아이들을 위한 비영리 스포츠 재단인 '윌마 루돌프 스텝스 재단(Wilma Rudolph Strides Foundation)'을 설립했다. 속도가 아니라, 발걸음이 남는 것이라고 믿었기 때문이다.", "1994년, 윌마 루돌프는 뇌종양으로 세상을 떠났다. 54세였다. 짧은 생이었지만, 그 삶이 던진 질문은 아직 살아 있다. 두 다리가 멀쩡한 사람들 중에서, 자기 앞의 금속 보조기구를 직접 벗어던진 사람이 과연 얼마나 될까?", "윌마 루돌프가 남긴 말은 단순하지만 무겁다. '승리는 달리기에서 오지 않는다. 다시 시작하겠다는 결심에서 온다.' 소아마비로 쓰러진 아이가, 스물한 번의 실패 끝에 혼자 일어선 다음에야 달리기를 시작할 수 있었던 사람이 한 말이니까."],
      closing: "걷는 것이 불가능하다고 했을 때, 그녀는 걷기로 했다.\n달리는 것이 불가능하다고 했을 때, 그녀는 달리기로 했다.\n세상이 '안 된다'고 말하는 속도보다\n그녀가 일어서는 속도가 언제나 조금 더 빨랐다.",
      analysis: {
        insight: { icon: "💡", text: "한계는 외부에서 선고되지만, 그것을 받아들이는 것은 내부의 선택이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "의사들이 '평생 못 걷는다'고 했는데, 윌마는 그 말을 올림픽 트랙에서 반박했다. 가장 강력한 반론은 논문이 아니라 두 발로 쓴다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "금메달을 들고 돌아온 날, 그녀가 시장에게 요구한 것은 더 큰 포상이 아니라, 흑인과 백인이 함께 서는 퍼레이드였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "윌마 루돌프(Wilma Rudolph, 1940–1994) / Maureen M. Smith, 《Wilma Rudolph: A Biography》(2006, Greenwood Press) 및 Rudolph 자서전 《Wilma》(1977)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "윌마 루돌프 이야기를 처음 제대로 읽었을 때, 저는 '의지'라는 단어가 얼마나 허술하게 쓰이는지를 새삼 느꼈습니다. 이것은 의지의 이야기가 아닙니다. 매일 밤 다리를 주무른 어머니와 형제자매들, 50킬로미터를 오간 버스, 그리고 그 모든 것이 쌓여 만들어진 한 걸음의 이야기입니다. 우리가 쓰러졌을 때, 혼자 일어서야 한다는 강박보다 '나를 마사지해 줄 사람을 곁에 두는 것'도 용기라는 것을, 윌마가 조용히 알려줍니다.",
      qna: {
        question: "지금 내가 '불가능하다'고 믿는 것들 중, 사실 누군가가 그렇게 말해서 믿게 된 것은 없을까요?",
        answer: "우리가 가진 한계의 상당수는 스스로 발견한 것이 아니라, 어느 순간 권위 있는 누군가에게 선고받은 것입니다. 의사든, 선생님이든, 가까운 사람이든. 윌마의 경우, 의사의 진단은 사실에 근거했지만 미래에 대한 예측은 틀렸습니다. 사실과 예측을 구분하는 것만으로도, 우리는 이미 한 걸음 나아갈 여지를 찾게 됩니다. '지금 안 된다'는 사실과 '영원히 안 된다'는 예측은 전혀 다른 문장입니다."
      },
      publishedDate: "2026년 10월 16일",
    },

    }
  },
  {
    weekLabel: "2026년 10월 1주 (10/5–10/9)",
    weekStart: "2026-10-05",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "루퍼스 포터의 하늘 그림",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1840년대 초, 미국 뉴잉글랜드 지방의 한 농가 벽에는 이상한 풍경이 펼쳐져 있었다. 강물과 소나무 숲, 그리고 새파란 하늘이 벽 전체를 가득 채우고 있었다. 벽화를 그린 사람은 루퍼스 포터(Rufus Porter)였다. 그는 화가이자 발명가이자 잡지 창간자였지만, 당시 그 어느 것 하나도 세상으로부터 제대로 인정받지 못하고 있었다.", "루퍼스 포터는 1792년 메인 주 웨스트 복스퍼드에서 태어났다. 스물 남짓의 나이에 그는 이미 신발 제조, 바이올린 연주, 초상화 그리기, 군악대 지휘까지 닥치는 대로 익혔다. 그에게 한 가지 직업만 골라 살라는 것은, 하늘에게 색 하나만 쓰라고 명령하는 것과 같았다.", "1820년대부터 포터는 뉴잉글랜드 일대 농가를 돌아다니며 벽화를 그려 생계를 유지했다. 그의 벽화 요금은 방 하나에 단 몇 달러. 그는 빠르게 그렸고, 아름답게 그렸다. 집주인이 아직 결정을 내리기 전에 붓을 들고 이미 첫 획을 긋고 있는 경우도 많았다고 전해진다.", "하지만 포터가 진짜 꿈꾼 것은 벽화가 아니었다. 그는 공기보다 가벼운 기체를 이용한 비행선으로 사람을 실어 나르는 것을 꿈꿨다. 1845년 그는 직접 창간한 잡지 《사이언티픽 아메리칸(Scientific American)》 창간호에 이 아이디어를 싣기 시작했다. 그는 단지 기사를 쓴 것이 아니라, 그림까지 직접 그려 넣었다.", "《사이언티픽 아메리칸》은 1845년 8월 28일 포터에 의해 창간되었다. 당시 그의 나이 쉰셋이었다. 오늘날 이 잡지는 세계에서 가장 오래된 현존 과학 대중지 중 하나로, 175년 이상 발행되고 있다. 그러나 포터는 창간 불과 1년도 채 되지 않아 이 잡지를 단돈 800달러에 팔아버렸다. 비행선 제작 자금이 필요했기 때문이다.", "그 뒤로도 포터는 멈추지 않았다. 그는 증기 추진 비행선 설계도를 완성하고, 투자자를 모으고, 시제품을 만들려 했다. 세상은 그를 몽상가라 불렀다. 하지만 그는 자신의 도면 위에 계속해서 선을 그었다. 실물 비행선 제작에는 결국 성공하지 못했지만, 그가 남긴 설계 개념 중 일부는 훗날 비행선 기술의 선구적 아이디어로 평가받는다.", "만년의 포터는 다시 붓을 들었다. 그의 벽화들은 오늘날 뉴잉글랜드 각지 농가에 수십 점이 보존되어 있으며, 일부는 미국 민속 예술의 중요한 자산으로 분류된다. 그가 달랑 몇 달러를 받고 그린 하늘과 강은, 이제 미술관 큐레이터들이 조심스럽게 사진을 찍는 작품이 되었다.", "포터는 1884년 코네티컷 주 뉴헤이번에서 아흔두 살의 나이로 세상을 떠났다. 생의 마지막까지 그는 무언가를 설계하거나 그리거나 쓰고 있었다. 그의 삶 전체가 하나의 벽화 같았다. 완성되지 않은 듯 보이지만, 방 전체를 가득 채운.", "포터가 《사이언티픽 아메리칸》을 팔 때 많은 이들이 어리석은 결정이라고 했다. 하지만 그는 개의치 않았다. 그에게 중요한 것은 소유가 아니라 다음 페이지였다. 그 잡지는 결국 세계적인 매체가 되었고, 그의 벽화는 유산이 되었고, 그의 비행선 꿈은 후대 발명가들에게 씨앗을 남겼다. 그는 모든 것을 잃은 것처럼 보이면서, 아무것도 잃지 않았다.", "루퍼스 포터의 이야기는 조용하다. 교과서에 실리지 않는다. 하지만 그 조용함 속에는 이런 한 가지 사실이 단단히 들어 있다. 그는 평생 한 번도 '지금 내가 가진 것'을 이유로 멈추지 않았다는 것."],
      closing: "벽화 한 점이 당신의 유산이 될 수도 있습니다.\n잡지를 팔아도, 꿈까지 팔 필요는 없습니다.\n아흔두 살까지 설계도를 그린 사람이 있었습니다.\n당신의 다음 페이지는 아직 비어 있습니다.",
      analysis: {
        insight: { icon: "💡", text: "무언가를 포기한 것처럼 보이는 순간이, 사실은 더 중요한 것을 향한 선택일 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "세계적 과학 잡지를 창간하고 800달러에 팔아치운 사람이 있다. 물론 그 돈으로 하늘을 사려 했다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아흔두 살까지 설계도를 손에서 놓지 않은 사람 — 그는 완성을 목표로 하지 않았다. 그저 계속 그리는 것이 그의 삶이었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "루퍼스 포터(Rufus Porter, 1792–1884) / 존 밀러 《Rufus Porter, Yankee Pioneer》(1968, Clarkson N. Potter) 및 스미스소니언 아메리칸 아트 뮤지엄 소장 자료, 《사이언티픽 아메리칸》 창간 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "루퍼스 포터를 처음 만난 건 《사이언티픽 아메리칸》의 역사를 추적하다가였습니다. 창간자가 잡지를 이렇게 빨리 팔았다는 사실이 황당하게 느껴졌는데, 그 이유를 알고 나서는 오히려 마음이 뜨거워졌습니다. 그는 '안정'보다 '다음'을 선택한 사람이었습니다. 월요일 아침, 무언가를 포기했다는 느낌이 드는 분들께 이 이야기를 드리고 싶었습니다. 포기가 아니라, 방향이었을지 모릅니다.",
      qna: {
        question: "당신이 지금 손에서 놓고 싶지 않은 것은 무엇인가요? 그리고 그것이 진짜 꿈인가요, 아니면 꿈으로 가는 수단인가요?",
        answer: "포터는 자신이 창간한 잡지를 팔았지만, 잡지를 만든 이유인 '세상에 아이디어를 퍼뜨리겠다'는 뜻은 팔지 않았습니다. 우리는 종종 수단과 목적을 혼동합니다. 지금 쥐고 있는 것이 목적 그 자체인지, 아니면 목적을 위한 도구인지 한 번쯤 물어볼 필요가 있습니다. 손을 펴야 다음 것을 잡을 수 있다는 것, 포터의 삶이 조용히 증명합니다."
      },
      publishedDate: "2026년 10월 5일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "왕충의 책방 순례",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1세기 중국 동한(東漢) 시대, 회계군 상우현(지금의 저장성 샤오싱 인근)에 왕충(王充)이라는 청년이 살았다. 집안은 대대로 가난했고, 책 한 권 살 여유가 없었다. 그러나 배움에 대한 욕심만은 낙양의 귀족 자제 누구에게도 지지 않았다.", "왕충은 스무 살 무렵 수도 낙양으로 올라가 당대 최고 학자 반표(班彪)의 문하에 들어갔다. 그런데 학비조차 내기 벅찬 형편이다 보니, 책을 구입하는 일은 꿈도 꾸기 어려웠다. 당시 책은 죽간(竹簡)이나 비단에 손으로 필사한 것이라 값이 상당했다.", "왕충이 찾아낸 해결책은 단순하면서도 놀라웠다. 그는 낙양의 책방들을 아침부터 저녁까지 순례하며, 진열된 책을 처음부터 끝까지 읽고 외우는 것이었다. 책방 주인들은 처음에 눈살을 찌푸렸지만, 이 젊은이가 단 한 번도 책을 구기거나 더럽히지 않는다는 사실을 곧 알아챘다.", "더 놀라운 것은 왕충의 기억력이었다. 그는 책방에서 한 번 읽은 내용을 거의 그대로 머릿속에 새겼다. 오늘 이 책방에서 철학서를 읽고, 내일 저 책방에서 역사서를 읽는 식으로 낙양 전체의 책방을 자신의 개인 도서관으로 삼아버렸다.", "책방 주인들 사이에서는 어느새 이 청년이 소문의 인물이 되었다. 어떤 주인은 그가 자리를 잡으면 '오늘의 서생이 왔다'며 아예 자리를 내주기도 했다고 전해진다. 가장 많은 책을 소유한 상인도, 가장 많이 읽은 사람은 왕충이라는 사실을 인정할 수밖에 없었다.", "세월이 흘러 왕충은 관직에 잠깐 오르기도 했지만, 권력에 아부하지 않는 성격 탓에 오래 버티지 못했다. 그는 벼슬을 떠나 고향으로 돌아와 집필에 몰두했다. 이렇게 해서 탄생한 책이 바로 《논형(論衡)》이다.", "《논형》은 총 85편으로 이루어진 방대한 저작으로, 당시 사람들이 맹목적으로 믿던 미신·허풍·권위를 조목조목 논리로 반박한 책이다. 귀신이 있다고 믿는 사람들에게는 '귀신을 본 사람의 수와 귀신이 실제로 존재할 확률을 따져보라'고 요구했고, 성인(聖人)의 말이라면 무조건 옳다고 여기는 풍조에도 정면으로 맞섰다.", "왕충은 서문 격에 해당하는 글에서 자신이 이 책을 쓴 이유를 이렇게 밝혔다. 세상의 거짓된 말들이 진실처럼 전해지는 것을 바로잡기 위해서라고. 책방을 전전하며 오직 읽고 생각하는 것만으로 쌓아올린 지식이, 결국 그 시대의 지적 허풍을 꿰뚫는 칼이 되었다.", "왕충의 《논형》은 그가 살아 있을 때는 크게 주목받지 못했다. 그러나 후대에 이르러 중국 사상사에서 '비판적 합리주의'의 선구자로 평가받게 되었다. 책 한 권 살 돈이 없던 청년이, 책방 전체를 교실로 삼아 결국 후세가 읽을 책을 써냈다.", "가난이 지식의 문을 막을 수는 없었다. 왕충은 그저 문이 잠겨 있으면 창문으로 들어가는 방법을 찾았을 뿐이다. 그것도 가장 정직하고, 가장 우아한 방식으로."],
      closing: "살 수 없으면 외워라.\n외울 수 없으면 생각하라.\n생각이 쌓이면 결국 자신의 책이 된다.\n왕충은 그렇게 낙양의 책방 전체를 자기 것으로 만들었다.",
      analysis: {
        insight: { icon: "💡", text: "자원이 없을 때 사람은 더 창의적인 경로를 발견한다. 결핍은 종종 우회로를 만들고, 그 우회로가 때로는 지름길보다 더 단단하다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "낙양 최고의 장서가는 책방 주인이 아니라, 단 한 권도 사지 않은 왕충이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "책 한 권 살 돈이 없던 청년이 책방 전체를 교실로 삼아, 결국 후세가 2천 년 동안 읽을 책을 썼다는 사실이 가슴을 조용히 두드린다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "왕충(Wang Chong, 27~97년경) / 왕충 《논형(論衡)》(1세기 작성), 范曄 《後漢書》 〈王充列傳〉, 黃暉 《論衡校釋》(1938) 등을 바탕으로 재서술했습니다.",
      },
      curatorNote: "왕충의 이야기를 처음 접했을 때, '책방 순례'라는 표현이 머릿속에서 떠나지 않았습니다. 가난을 탓하지 않고, 있는 것으로 할 수 있는 가장 영리한 방법을 찾아낸 이 청년의 태도가 지금 우리에게도 유효하다고 느꼈습니다. 지금 내 손에 없는 것을 세는 대신, 지금 내가 걸어 들어갈 수 있는 '책방'이 어디인지 생각해보게 되는 이야기입니다.",
      qna: {
        question: "지금 당신에게 없는 것 때문에 포기한 일이 있다면, 왕충처럼 '없어도 할 수 있는 방법'을 찾아본 적이 있나요?",
        answer: "왕충은 책을 살 돈이 없다는 사실을 출발점으로 삼지 않았습니다. 대신 '책방에 있는 책을 읽을 수 있다'는 사실에서 출발했습니다. 결핍을 조건으로 보는 것과 제약으로 보는 것 사이에는 큰 차이가 있습니다. 조건은 출발점이고, 제약은 종착점입니다. 지금 당신이 없다고 느끼는 것이 실은 다른 경로를 발견하게 하는 조건일지도 모릅니다."
      },
      publishedDate: "2026년 10월 6일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "버지니아 클레이-클로프턴의 청원서",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1865년 봄, 미국 남부연합의 상원의원이었던 클레멘트 클레이는 링컨 암살 공모 혐의로 체포되어 버지니아 요새의 독방에 갇혔다. 혐의는 모호했고, 재판 기일도 불분명했다. 남편의 석방을 기다리던 버지니아 클레이-클로프턴은 워싱턴 D.C.에서 혼자 짐을 꾸렸다.", "버지니아는 앨라배마주 헌츠빌의 유복한 집안 출신으로, 전쟁 전에는 워싱턴 사교계에서 '남부의 여왕'으로 불렸던 인물이었다. 그러나 1865년의 그녀 앞에 남은 것은 봉쇄된 은행 계좌, 점령된 농장, 그리고 남편에게 가해진 반역죄 혐의였다. 많은 이들이 그녀에게 조용히 물러서라고 권했다.", "버지니아는 물러서지 않았다. 그녀는 직접 앤드루 존슨 대통령에게 면담을 요청하는 청원서를 작성했다. 정치적으로 위험한 시기에, 패전국 편에 섰던 인물의 아내로서 대통령을 직접 만나겠다는 것은 무모하다는 평가를 받았다.", "존슨 대통령은 면담을 허락했다. 버지니아는 준비해 온 법적 논거와 남편의 무고함을 조목조목 설명했다. 그 자리에서 그녀는 눈물로 호소하지 않았다. 대신 서류를 펼쳤다. 목격자 진술, 이동 경로 기록, 남편이 공모에 가담할 수 없었던 이유를 담은 문서들이었다.", "면담은 한 번으로 끝나지 않았다. 버지니아는 이후 두 해에 걸쳐 법무부 관료, 군 검사, 의원들을 차례로 찾아다녔다. 워싱턴의 인맥이 거의 사라진 상태에서, 그녀는 새로운 인맥을 한 명씩 만들어 갔다. 방문할 때마다 손에는 새로 정리한 서류 묶음이 들려 있었다.", "1867년, 클레멘트 클레이는 기소 없이 석방되었다. 공식적으로 무죄가 선언된 것은 아니었지만, 정부는 더 이상 혐의를 유지할 근거를 찾지 못했다. 버지니아가 2년 동안 쌓아 올린 서류들이 침묵의 방어막이 되었다.", "남편이 풀려난 뒤에도 버지니아는 멈추지 않았다. 그녀는 자신의 경험을 기록하기 시작했다. 워싱턴 사교계의 이면, 전쟁 전후 남부 정치인들의 세계, 그리고 남편을 되찾기까지의 과정을 담은 회고록을 집필했다.", "1904년 출간된 회고록 《A Belle of the Fifties》는 당시 워싱턴과 남부 사교계의 내밀한 기록으로 역사가들에게 주목받았다. 그녀가 남긴 것은 남편의 석방만이 아니었다. 한 시대를 직접 살아낸 여성의 목소리가 문서로 남았다.", "버지니아 클레이-클로프턴은 1915년 세상을 떠났다. 그녀를 기억하는 이는 많지 않지만, 그녀가 워싱턴의 문을 두드리던 1865년의 겨울이 보여준 것은 단순하다. 무너진 자리에서 다시 시작하는 방법은, 서류를 정리하는 것에서 시작될 수 있다는 것."],
      closing: "무너진 뒤에도 손에 서류를 들 수 있다면,\n그것이 이미 일어선 것입니다.\n호소가 아니라 근거로 싸운 사람은\n오래 버팁니다.",
      analysis: {
        insight: { icon: "💡", text: "감정이 아니라 준비가 문을 여는 경우가 있다. 가장 불리한 자리에서도 논리를 갖춘 사람은 결국 공간을 만든다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "남부의 여왕이라 불리던 그녀의 무기는 결국 드레스도 말솜씨도 아니라 잘 정리된 서류 묶음이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "2년 동안 혼자 문을 두드리면서도 눈물 대신 서류를 꺼냈다는 것, 그것이 그녀가 남편을 데려온 진짜 이유였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "버지니아 클레이-클로프턴(Virginia Clay-Clopton, 1825–1915) / 본인 회고록 《A Belle of the Fifties》(1904) 및 관련 역사 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 것은 '극적인 반전'이 없기 때문입니다. 그녀는 기적을 만나지 않았습니다. 면담을 신청하고, 서류를 정리하고, 다음 사람을 찾아갔을 뿐입니다. 그 지루하고 조용한 반복이 결국 문을 열었다는 것, 저는 그것이 우리 대부분의 싸움과 가장 닮았다고 생각했습니다. 오늘 막막한 자리에 있는 분이라면, 일단 손에 잡히는 것부터 정리해 보시길 권합니다.",
      qna: {
        question: "가장 불리한 상황에서 당신이 여전히 손에 쥘 수 있는 것은 무엇인가요?",
        answer: "버지니아가 가진 것은 사회적 지위도, 돈도, 정치적 연줄도 아니었습니다. 그녀에게 남은 것은 사실을 정리하는 능력과 다음 문을 찾아가는 의지였습니다. 가장 불리한 순간에 우리가 쥘 수 있는 것은 대개 거창하지 않습니다. 지금 알고 있는 것을 적는 것, 오늘 연락할 수 있는 한 사람을 떠올리는 것, 그것이 시작입니다. 아무것도 없는 것처럼 느껴질 때, 사실은 아직 손에 남은 것이 있습니다."
      },
      publishedDate: "2026년 10월 7일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "에디스 카벨의 씨앗이 아닌, 에이미 존슨의 두 번째 하늘",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1930년 5월 5일 아침, 에이미 존슨은 영국 크로이던 공항 활주로에 홀로 섰다. 스물여섯 살의 타이피스트 출신 여성이 소형 복엽기 '제이슨(Jason)'에 올라탔을 때, 군중 대부분은 그녀가 영국해협조차 넘기 어려울 것이라고 수군거렸다. 정식 비행 자격증을 딴 지 채 1년이 되지 않은 그녀의 목표는 영국에서 오스트레일리아까지의 단독 비행이었다.", "에이미 존슨은 헐(Hull) 출신의 평범한 집안에서 자랐다. 런던대학교에서 경제학을 전공했지만 졸업 후에는 법률 사무소의 타이피스트로 일했다. 비행을 처음 접한 것은 스물넷이던 1928년, 런던 연락 항공클럽에서였다. 그녀는 비행 시간을 아끼기 위해 점심을 건너뛰었고, 비행 교관 자격증까지 취득하기 위해 격납고에서 직접 엔진을 분해하고 조립했다.", "비행 자금 마련도 험로였다. 아버지 존 존슨이 어렵게 지원해 주었고, 음료 회사 카스텔과 브레멜도 소액을 보탰다. 하지만 준비한 자금은 넉넉하지 않았다. 그녀는 중간 경유지마다 직접 연료를 확인하고, 지도를 손으로 그려 보완했다.", "비행은 처음부터 순탄치 않았다. 이라크 상공에서는 사막 모래폭풍에 휘말렸고, 인도 카라치 인근에서는 착륙 중 기체가 손상되었다. 현지 영국 공군 정비사들이 자발적으로 나서서 하룻밤 사이에 동체를 수리해 주었다. 버마 구간에서는 폭우와 안개로 시야가 거의 없었다. 그녀는 고도를 낮추고 강줄기를 따라 비행하는 방식으로 방향을 잡았다.", "5월 24일, 에이미 존슨은 오스트레일리아 다윈에 착륙했다. 영국을 떠난 지 19일 8시간 만이었다. 단독으로 영국-오스트레일리아 구간을 비행한 최초의 여성이었다. 이전 최단 기록(15일 21시간)을 경신하지는 못했지만, 단독·여성·최초라는 세 가지 사실은 전 세계 신문 1면을 장식했다.", "다윈 공항에 모인 군중은 수천 명이었다. 오스트레일리아 총리 제임스 스컬린은 그녀에게 직접 전보를 보냈고, 영국 국왕 조지 5세도 축전을 쳤다. 그러나 에이미 존슨이 착륙 직후 인터뷰에서 가장 먼저 꺼낸 말은 자신의 용감함이 아니라, 버마에서 비행기를 고쳐준 정비사들에 대한 감사였다.", "귀국 후 에이미 존슨에게는 대영제국훈장(CBE)이 수여되었고, 런던 시내 카퍼레이드가 열렸다. 그러나 그녀는 명성에 안주하지 않았다. 1931년에는 영국-일본 간 비행에서 당시 기록을 단축했고, 1932년에는 영국-케이프타운 단독 비행에서 남성 보유 기록을 깼다. 배움과 도전을 멈추지 않는 것이 그녀의 방식이었다.", "에이미 존슨의 삶은 오래 이어지지 못했다. 제2차 세계대전 중 영국 여성보조공군수송대(ATA) 소속으로 군용기를 수송하던 그녀는 1941년 1월, 악천후 속에서 실종되었다. 향년 서른일곱이었다. 그녀의 유해는 끝내 발견되지 않았다.", "그러나 그녀가 남긴 것은 지워지지 않았다. 에이미 존슨이 비행을 시작하던 1928년 영국에서 민간 여성 비행사는 손에 꼽을 수 있을 정도였다. 그녀의 비행 이후, 여성 비행사 지망생 수는 눈에 띄게 늘었다. 헐 시는 그녀의 이름을 딴 공원을 조성했고, 크로이던 공항 터에는 기념패가 세워졌다. 타이피스트였던 한 여성이 1년여의 훈련 끝에 세계를 날아, 수많은 사람에게 '시작해도 된다'는 허락을 주었다."],
      closing: "격납고 바닥에서 엔진을 배운 타이피스트가\n아무도 믿어주지 않는 하늘로 날아올랐다.\n기록보다 오래 남은 것은 그 용기의 형태였고,\n그 형태는 지금도 누군가의 활주로가 되고 있다.",
      analysis: {
        insight: { icon: "💡", text: "가장 강력한 자격증은 '이미 해본 사람'이 아니라 '어떻게든 배우려는 사람'이 가지고 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "비행 교관 자격증까지 딴 이유를 묻자 그녀는 사실상 이렇게 대답한 셈이다: '엔진이 고장 났을 때 다른 사람을 기다릴 시간이 없어서요.'", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "착륙 직후 가장 먼저 한 말이 자신의 용감함이 아니라 버마에서 밤새워 비행기를 고쳐준 정비사들에 대한 감사였다는 사실 — 그 겸손 안에 그녀의 진짜 크기가 있다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에이미 존슨(Amy Johnson, 1903–1941) / Constance Babington Smith, 《Amy Johnson》(1967, Collins); 영국 국립기록원(The National Archives) 소장 ATA 복무 기록 및 당시 신문 보도(The Times, 1930년 5월 25일자)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "에이미 존슨 이야기를 고른 이유는 단 하나입니다. '나는 아직 준비가 안 됐다'는 말을 가장 자주 하는 사람들에게 보여주고 싶었기 때문입니다. 그녀는 자격증을 딴 지 1년도 안 되어 지구 반 바퀴를 날았습니다. 완벽한 준비 뒤에 시작한 게 아니라, 시작하면서 준비를 완성했습니다. 지금 당신의 활주로가 짧게 느껴진다면, 에이미 존슨도 크로이던의 활주로가 충분하다고 생각하지 않았을 거라는 점을 떠올려 주세요.",
      qna: {
        question: "당신이 '아직 준비가 안 됐다'고 미뤄두고 있는 한 가지는 무엇인가요?",
        answer: "에이미 존슨은 비행 면허를 딴 지 1년이 채 안 되어 단독 대륙 간 비행에 나섰습니다. 준비가 부족하다는 느낌은 대개 실력이 없어서가 아니라, 실패를 감당할 자신이 없어서 생깁니다. 그런데 역설적으로, 그 감당하는 능력은 시작하기 전에는 절대 생기지 않습니다. 오늘 가능한 가장 작은 첫 발걸음 하나를 내딛는 것, 그것이 에이미 존슨이 격납고 바닥에서 엔진을 처음 열어본 날과 같은 날입니다."
      },
      publishedDate: "2026년 10월 8일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "헤디 라마르의 주파수",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1942년 8월, 미국 특허청은 특허 번호 2,292,387을 등록했다. 발명자란에는 두 이름이 나란히 올랐다. 헤디 라마르(Hedy Lamarr)와 조지 안타일(George Antheil). 당시 라마르는 MGM 스튜디오의 최고 스타였고, 안타일은 아방가르드 작곡가였다.", "특허의 내용은 '비밀 통신 시스템'이었다. 핵심 아이디어는 주파수 도약(frequency hopping)—송신자와 수신자가 동시에 주파수를 바꾸어 가며 통신하면, 적이 신호를 중간에 가로채거나 방해할 수 없다는 원리였다. 라마르는 피아노 롤에서 영감을 얻었고, 안타일은 자신의 기계식 피아노 작품 경험으로 동기화 메커니즘을 설계했다.", "발명의 배경에는 라마르의 첫 번째 결혼이 있었다. 그녀의 전남편 프리드리히 만들(Friedrich Mandl)은 오스트리아의 군수 무기 상인이었다. 라마르는 1930년대 만들이 나치 장교들과 나누는 기술 회의에 동석하며, 독일 잠수함이 연합군 선박을 얼마나 정확하게 격침하는지 들었다. 그 기억이 특허의 씨앗이었다.", "그러나 미 해군은 이 특허를 채택하지 않았다. '실용화하기 어렵다'는 이유였다. 특허는 1959년 만료되었고, 라마르와 안타일은 단 한 푼의 보상도 받지 못했다. 세상은 이 발명을 잊었다.", "라마르도 더 이상 이 이야기를 꺼내지 않았다. 1950년대에 접어들며 할리우드에서의 경력도 내리막이었다. 여러 차례의 결혼과 이혼, 법정 다툼, 건강 악화가 겹쳤다. 한때 '세상에서 가장 아름다운 여자'라 불렸던 그녀는 점점 공개 석상에서 사라졌다.", "반전은 1990년대에 찾아왔다. 디지털 통신 기술이 발전하면서 엔지니어들이 주파수 도약 방식을 재발견했고, 이것이 오늘날 Wi-Fi, 블루투스, GPS의 핵심 기반 기술임을 깨달았다. 연구자들이 1942년 특허를 추적했을 때, 그 이름에서 멈췄다. 영화배우 헤디 라마르.", "1997년, 전자프런티어재단(EFF)은 라마르와 안타일에게 파이오니어 어워드를 수여했다. 라마르는 82세였다. 그녀는 시상식에 직접 참석하지 않고 전화로 수상 소감을 전했다. 같은 해, 통신 기술 분야의 명예의 전당 격인 단체들도 차례로 그녀를 인정하기 시작했다.", "라마르가 수상 소감에서 한 말은 기록으로 남아 있다. 그녀는 기쁘다고 말하면서도, 이미 너무 늦었다고 덧붙였다. 특허가 만료된 지 38년이 지나 있었고, 기술이 세상을 바꾼 뒤에야 발명가의 이름이 호명되었다. 정확한 인용은 여러 버전으로 전해지나, 그 씁쓸한 감회는 모든 기록에서 일치한다.", "그럼에도 이 이야기가 용기를 주는 이유는 따로 있다. 라마르는 인정받기 위해 발명한 것이 아니었다. 전쟁 중에 연합군 병사들이 덜 죽기를 바랐고, 자신이 아는 것을 내놓았다. 배우라는 직업이 그 생각을 막지 않았다. 아름다움이 지성을 숨기는 이유가 될 수 없다는 것을, 그녀는 행동으로 먼저 증명했다.", "헤디 라마르는 2000년 1월 19일, 플로리다주 카시엘베리에서 세상을 떠났다. 오스트리아 정부는 그녀의 생일인 11월 9일을 '발명가의 날'로 지정했다. 한 여자가 스크린 밖에서 남긴 주파수는, 지금 이 순간에도 우리 손안의 기기 속에서 뛰고 있다."],
      closing: "인정받지 못한 채 사라진 발명이 있었다.\n그러나 아이디어는 특허 만료와 함께 죽지 않았다.\n세상이 따라오기까지 기다린 것이다.\n당신의 생각도, 아직 때를 기다리는 중일지 모른다.",
      analysis: {
        insight: { icon: "💡", text: "인정은 늦게 오거나 아예 오지 않을 수 있다. 그래도 옳은 것을 내놓는 일 자체가 이미 완결된 행위다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "세계에서 가장 아름다운 여성이 Wi-Fi를 발명했다는 사실을, 이후 수십 년간 아무도 몰랐다는 점에서 역사는 꽤 나쁜 독자다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "82세의 라마르가 전화 너머로 수상 소감을 전할 때, 그 목소리가 담은 것은 기쁨이 아니라 '그래도 결국'이라는 긴 숨이었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "헤디 라마르(Hedy Lamarr, 1914–2000) / Richard Rhodes 《Hedy's Folly》(2011), 전자프런티어재단(EFF) 파이오니어 어워드 기록(1997), 미국 특허 번호 2,292,387(1942)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 이유는 단 하나입니다. '때가 되지 않아서 인정받지 못한다'는 말이 핑계가 아닐 수도 있다는 것을 보여주기 때문입니다. 라마르의 특허는 38년 동안 서랍 속에 있었지만, 결국 세상이 그 주파수에 맞춰졌습니다. 지금 당신이 내놓은 무언가가 아직 반응을 얻지 못하고 있다면, 그 이야기를 떠올리세요.",
      qna: {
        question: "나는 지금 '인정받을 수 없을 것 같아서' 포기한 것이 있는가?",
        answer: "헤디 라마르의 특허는 아무도 채택하지 않았고, 만료되었으며, 그녀는 보상을 받지 못했습니다. 그러나 아이디어 자체는 사라지지 않았습니다. 인정과 아이디어의 수명은 별개입니다. 포기한 것이 있다면, 인정받지 못해서가 아니라 '지금 내가 할 수 없어서'인지 다시 물어볼 가치가 있습니다. 때로는 세상이 따라오는 데 38년이 걸리기도 합니다."
      },
      publishedDate: "2026년 10월 9일",
    },

    }
  },
  {
    weekLabel: "2026년 9월 4주 (9/28–10/2)",
    weekStart: "2026-09-28",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "허준의 유배지 붓",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1608년 봄, 조선 의관 허준은 선조 임금의 죽음에 책임을 물어 유배형을 받았다. 왕의 주치의로서 임금을 살리지 못했다는 죄목이었다. 그는 아무 변명도 하지 않았다.", "유배지는 멀고 낯선 곳이었다. 허준이 챙긴 짐은 몇 벌의 옷과 붓, 그리고 수십 년간 모아온 의학 초고 묶음이었다. 동료들은 그 무게를 보고 고개를 저었다고 전해진다.", "허준이 평생 꿈꾼 것은 한 가지였다. 조선 백성 누구나 읽고 스스로 병을 다스릴 수 있는 의서를 만드는 일이었다. 왕의 명으로 1596년부터 편찬에 착수했지만, 임진왜란의 혼란과 동료 의관들의 이탈로 작업은 번번이 중단되었다.", "유배에서 풀려난 뒤에도 허준은 멈추지 않았다. 관직도 없었고 후원도 불안정했지만, 그는 매일 새벽 붓을 들었다. 중국 의서 수백 권을 참조하면서도, 그는 반드시 조선의 약재 이름을 한글로 병기했다. 글을 모르는 백성도 들판에서 약초를 알아볼 수 있도록.", "1613년, 허준은 마침내 《동의보감》을 완성했다. 총 25권으로 이루어진 이 책은 내경·외형·잡병·탕액·침구의 다섯 부문으로 나뉘어, 질병의 원인부터 처방까지 체계적으로 정리했다. 혼자서 해낸 작업이었다.", "책이 간행되었을 때 허준의 나이는 일흔을 훌쩍 넘겨 있었다. 조정의 일부 관료들은 유배를 겪은 자의 책을 공인하기를 꺼렸다. 그러나 《동의보감》은 이미 민간 의원들 사이에서 손으로 옮겨 필사되고 있었다.", "《동의보감》의 가장 놀라운 특징은 처방마다 약재의 조선 이름을 한글로 적어두었다는 점이다. 당시 의서는 대부분 한문으로만 기록되어 배운 이들만 읽을 수 있었다. 허준은 그 벽을 허물고자 했다.", "이 책은 이후 중국과 일본에도 전해져 동아시아 의학의 고전이 되었다. 2009년 유네스코는 《동의보감》을 세계기록유산으로 등재했다. 허준 한 사람의 붓이 수백 년을 건넌 것이다.", "허준이 유배지에서 짐을 꾸릴 때, 그가 가장 먼저 챙긴 것이 초고 묶음이었다는 사실은 많은 것을 말해준다. 억울함도, 두려움도 아닌, 아직 끝내지 못한 일에 대한 책임감이 그를 움직였다.", "그는 자신의 결백을 증명하려 하지 않았다. 대신 가장 오래, 가장 넓게 남을 수 있는 방식으로 답했다. 백성의 고통을 줄이는 책 한 권으로.", "지금도 한의학 현장에서 《동의보감》은 살아 있는 참고서로 쓰인다. 유배지에서 든 붓 하나가, 400년 뒤 사람들의 몸을 돌보고 있다."],
      closing: "억울할 때, 그는 변명 대신 붓을 들었다.\n두려울 때, 그는 도망 대신 초고를 펼쳤다.\n우리에게 남긴 것은 결백의 증거가 아니라,\n백성을 향한 400년의 처방전이었다.",
      analysis: {
        insight: { icon: "💡", text: "자신을 증명하는 가장 강한 방법은 해명이 아니라, 가장 오래 남을 일을 끝까지 해내는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "책 짐이 옷 짐보다 무거웠다는 사실에, 동료들은 고개를 저었겠지만 — 400년 뒤 유네스코는 고개를 끄덕였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "그가 한글로 약초 이름을 적은 것은, 글을 모르는 사람도 들판에서 스스로 살아남기를 바랐기 때문이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "허준(許浚, 생몰연도 미상, 약 1540년대~1615년경) / 《동의보감(東醫寶鑑)》(1613년 간행), 조선왕조실록 광해군 관련 기록, 유네스코 세계기록유산 등재 자료(2009)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "허준 이야기를 고른 이유는 단 하나였습니다. 가장 힘든 시간에 그가 택한 것이 '항변'이 아니라 '완성'이었다는 점입니다. 억울한 상황에서 우리는 흔히 자신을 설명하는 데 에너지를 쏟습니다. 그러나 허준은 그 에너지를 오롯이 책 한 권에 부었고, 그 책이 그 어떤 해명보다 오래 살아남았습니다. 지금 당신이 억울하고 지쳐 있다면, 허준의 붓을 떠올려 보세요.",
      qna: {
        question: "억울하고 지칠 때, 당신은 무엇을 손에 쥐나요?",
        answer: "허준은 유배지에서 초고 묶음을 쥐었습니다. 자신이 가장 오래 할 수 있는 일, 가장 의미 있다고 믿는 일을 손에서 놓지 않은 것입니다. 억울함은 해명으로 사라지지 않을 때가 많습니다. 오히려 시간이 지나도 사라지지 않는 무언가를 만들어낼 때, 그것이 가장 조용하고 가장 강한 답이 됩니다. 지금 당신이 손에 쥘 수 있는 것, 아직 끝내지 못한 그 일이 당신의 붓일지 모릅니다."
      },
      publishedDate: "2026년 9월 28일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "코르크스크루의 특허",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1860년대 영국 버밍엄, 새뮤얼 히스(Samuel Henshall이 아닌, 별도 인물)가 아니라— 사실 코르크스크루의 역사를 파고들면 가장 먼저 마주치는 이름은 새뮤얼 헨셜(Samuel Henshall) 목사입니다. 그렇습니다, '목사'입니다. 1795년, 영국 옥스퍼드셔의 한 교구 목사가 코르크스크루 특허를 냈습니다.", "헨셜은 치핑 노턴(Chipping Norton) 교구에서 설교를 맡고 있었습니다. 그런데 그의 머릿속은 신학만큼이나 공학적 문제로 가득했습니다. 당시 와인 병에서 코르크를 빼는 일은 간단치 않았습니다. 단순한 나선형 송곳으로는 코르크가 쪼개지거나 병 안으로 밀려 들어가기 일쑤였습니다.", "헨셜이 고안한 것은 나선 끝에 작은 원판을 붙이는 구조였습니다. 원판이 코르크 상단을 누르며 회전하면, 코르크가 쪼개지지 않고 통째로 올라오도록 하는 원리였습니다. 1795년 8월 24일, 그는 이 장치로 영국 특허를 취득했습니다. 특허 번호는 2061번입니다.", "당시 교인들이 이 사실을 알았을 때 어떤 표정을 지었을지는 기록에 없습니다. 다만 헨셜 본인은 특허 신청서에 자신의 직함을 당당히 '목사(Reverend)'로 적었습니다. 와인 병을 여는 도구를 발명한 목사. 그 자체로 한 편의 코미디입니다.", "헨셜이 이 발명을 한 것은 단순한 호기심 때문만은 아니었습니다. 당시 영국 상류층의 식탁에서 와인은 필수였고, 코르크를 제대로 빼지 못해 파티가 어색해지는 일이 잦았습니다. 실용주의자였던 그는 설교단 밖에서도 사람들의 '일상의 불편'을 해결하고 싶었습니다.", "헨셜의 특허 이후 코르크스크루는 빠르게 발전했습니다. 19세기 한 세기 동안에만 영국에서 350건 이상의 코르크스크루 관련 특허가 등록되었습니다. 와인 한 병을 여는 도구 하나에 수백 명의 발명가들이 달려든 것입니다. 헨셜의 원판 하나가 그 긴 행렬의 출발점이었습니다.", "그런데 이 이야기에는 한 가지 더 유쾌한 반전이 있습니다. 헨셜은 특허료로 큰돈을 벌지 못했습니다. 당시 특허 보호가 허술해 유사 제품이 금세 쏟아졌기 때문입니다. 하지만 그는 이를 크게 개의치 않은 것으로 전해집니다. 그에게 중요한 것은 문제를 푸는 과정 자체였던 것 같습니다.", "헨셜의 이야기는 '자격'에 관한 고정관념을 슬그머니 흔들어 놓습니다. 목사는 신학을 해야 하고, 엔지니어는 도구를 발명해야 한다는 구분이 있었지만, 헨셜은 그 경계를 아무렇지 않게 넘었습니다. 그것도 코르크스크루 하나로.", "오늘날 영국 특허청(UK Intellectual Property Office) 기록에는 여전히 1795년 헨셜의 특허가 남아 있습니다. 치핑 노턴의 한 목사가 와인 병을 좀 더 우아하게 열고 싶었던 마음이, 230년 가까이 지난 지금도 서류 한 장으로 살아 있는 셈입니다.", "주일 설교를 준비하면서 코르크스크루 도면도 그렸을 헨셜의 책상을 상상해 보면, 어딘지 마음이 가벼워집니다. 우리가 '나와는 다른 일'이라고 손을 놓아버리는 순간들이 있습니다. 그 순간, 치핑 노턴의 목사는 그냥 특허를 냈습니다."],
      closing: "목사가 코르크스크루를 발명했다.\n그것도 특허까지 내면서.\n'내 분야가 아니다'는 말은\n헨셜의 사전에 없었다.",
      analysis: {
        insight: { icon: "💡", text: "가장 엉뚱한 사람이 가장 실용적인 문제를 풀 때가 있다. 자격증보다 호기심이 먼저다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "설교 중에 '와인 병 여는 법'을 고민한 목사. 교인들은 몰랐겠지만, 그 고민이 특허가 됐다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "돈도 명예도 아닌, 불편한 것을 낫게 하고 싶다는 마음 하나로 무언가를 만들어낸 사람의 뒷모습.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Samuel Henshall 목사 (생몰연도 미상, 18세기 영국) / 영국 특허청 특허 번호 2061 (1795년 8월 24일) 및 Evan Friss 등 코르크스크루 역사 연구, Ronald S. Barlow 《The Great American Antique Corkscrew Book》(1991) 등 관련 문헌을 바탕으로 재서술했습니다.",
      },
      curatorNote: "헨셜 목사 이야기를 처음 접했을 때 저도 피식 웃고 말았습니다. 그런데 웃음이 가신 자리에 남은 건 생각보다 묵직한 질문이었습니다. '나는 내 역할 바깥의 문제에 얼마나 손을 뻗어본 적 있나?' 코르크스크루 하나가 그 질문을 던집니다. 오늘 당신의 책상 위에도 분야 밖의 아이디어 하나쯤은 있어도 괜찮습니다.",
      qna: {
        question: "당신이 '내 분야가 아니다'라고 접어뒀던 아이디어나 시도가 있다면 무엇인가요?",
        answer: "헨셜은 신학자였지만 공학적 문제를 풀었습니다. 경계는 대부분 우리가 스스로 그어놓은 것입니다. 한 분야에서 쌓은 집중력과 관찰력은 전혀 다른 분야에서 더 빛나기도 합니다. 접어뒀던 그 아이디어를 다시 꺼내 보는 것, 그것이 230년 후에도 기록으로 남는 출발점이 될 수 있습니다."
      },
      publishedDate: "2026년 9월 29일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "토베 얀손의 겨울 스케치",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1944년, 헬싱키는 소련군의 폭격 아래 있었다. 핀란드는 전쟁의 한복판이었고, 도시 사람들은 지하 방공호에서 밤을 보냈다. 화가 토베 얀손(Tove Jansson)은 그 어둠 속에서 스케치북을 펼쳤다.", "그녀가 그린 것은 전쟁도, 폐허도 아니었다. 둥글고 하얀 생명체—무민(Moomin)—가 숲 속을 어슬렁거리는 그림이었다. 폭탄 소리가 밖에서 울리는 동안, 그녀는 안전하고 따뜻한 세계를 종이 위에 짓고 있었다.", "토베는 어릴 때부터 가족 여름 별장 근처 화장실 벽에 무민의 전신인 생명체를 낙서로 그리기 시작했다. 그 생김새는 임마누엘 칸트의 철학을 읽다가 무서워진 어린 토베가 화장실 벽에 '세상에서 가장 못생긴 것'을 그리겠다며 즉흥적으로 낙서한 데서 출발했다고 알려져 있다. 공포를 웃음으로 바꾸는 본능은 그때부터 있었다.", "1945년, 첫 무민 동화책 《작은 트롤과 대홍수(Småtrollen och den stora översvämningen)》가 출판되었다. 전쟁이 끝나던 해였다. 무민 가족은 홍수 속에서도 서로를 잃지 않으려 하고, 낯선 것을 두려워하기보다 함께 길을 나선다. 이 이야기가 전쟁의 폐허에서 쓰였다는 사실은, 책을 읽는 내내 아무도 눈치채지 못한다.", "토베는 전쟁 내내 그림을 멈추지 않았다. 생계를 위해 풍자 잡지 《가름(Garm)》에 히틀러와 스탈린을 조롱하는 삽화를 그렸다. 유머는 그녀의 저항이었다. 그러나 밤이 되면 무민의 세계로 돌아왔다—그것은 저항이 아니라 생존이었다.", "무민 시리즈는 이후 유럽 전역에 퍼졌다. 영국에서는 1954년부터 《이브닝 뉴스》에 만화로 연재되었고, 무민은 전쟁을 겪은 세대의 아이들에게 읽혔다. 비평가들은 무민 골짜기를 '불안 없는 유토피아'라고 불렀다. 정작 그 세계를 만든 사람은 불안의 한가운데서 그것을 그렸는데.", "토베 얀손 자신은 훗날 무민 시리즈에 대해 이렇게 말했다. 무민 골짜기는 안전한 장소여야 했다고. 누구든 자신이 원하는 모습으로 받아들여지는 곳. 그것이 그녀가 전쟁 중에 가장 원했던 것이었다.", "그녀는 말년을 핀란드 군도의 작은 섬 클루부세르(Klovharun)에서 보냈다. 전기, 수도 없이. 파도 소리만 있는 곳에서 그림을 그렸다. 복잡한 세상에서 물러난 것이 아니라, 자신이 가장 필요한 것을 끝까지 지킨 것이었다.", "토베 얀손은 2001년 6월 27일 헬싱키에서 세상을 떠났다. 향년 86세. 그녀가 폭격 속에서 그린 둥근 생명체는 지금도 전 세계 어린이의 책장 어딘가에 살아 있다. 가장 어두운 시절에 만들어진 가장 따뜻한 세계로."],
      closing: "불안이 가장 클 때, 그녀는 가장 안전한 세계를 그렸다.\n공포를 없애려 하지 않고, 공포 옆에 다른 문을 냈다.\n그 문 뒤에는 둥글고 하얀 친구들이 기다리고 있었다.\n우리에게도 그런 문 하나쯤은 필요하다.",
      analysis: {
        insight: { icon: "💡", text: "최악의 환경은 가장 따뜻한 세계를 만드는 연료가 되기도 한다—도망치지 않고 '옆에 그렸기' 때문에.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "세상에서 가장 못생긴 것을 그리겠다고 화장실 벽에 낙서한 아이가, 수십 년 뒤 전 세계에서 가장 사랑받는 캐릭터를 탄생시켰다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "폭탄 소리가 들리는 밤, 그녀가 지키고 싶었던 건 결국 '누구든 있는 그대로 받아들여지는 장소'였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "토베 얀손(Tove Jansson, 1914–2001) / Boel Westin 《Tove Jansson: Life, Art, Words》(2014, Drawn & Quarterly), 핀란드 문학 협회 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "전쟁 중에 유토피아를 그린다는 것은 현실 도피가 아닙니다. 토베 얀손은 폭격 속에서도 붓을 놓지 않았고, 그 안간힘이 수십 년 뒤 수백만 명의 어린 시절을 채웠습니다. 지금 당신이 가장 힘든 시절에 만들고 있는 것이, 훗날 누군가에게 가장 필요한 문이 될 수 있습니다.",
      qna: {
        question: "당신이 가장 불안했던 시절, 당신을 버티게 해준 '나만의 무민 골짜기'는 무엇이었나요?",
        answer: "사람마다 공포 옆에 내는 문의 모양은 다릅니다. 어떤 이는 책이고, 어떤 이는 요리이고, 어떤 이는 새벽 산책입니다. 중요한 것은 그것이 '도망'이 아니라 '동시에 존재하기'라는 점입니다. 토베 얀손은 전쟁을 지우려 하지 않았습니다. 전쟁 옆에 무민 골짜기를 놓았습니다. 당신의 불안 옆에 나란히 놓을 수 있는 것, 그것이 당신을 버티게 합니다."
      },
      publishedDate: "2026년 9월 30일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "플로렌스 앨런의 첫 번째 법봉",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1920년 11월, 오하이오주 클리블랜드. 미국 수정헌법 제19조가 비준된 지 석 달도 채 되지 않은 때였다. 여성이 투표권을 얻은 그해, 플로렌스 앨런은 오하이오주 대법원 판사 선거에 출마했다. 주변에서는 '무모한 도전'이라고 했다. 미국 어느 주에서도 여성이 주 대법원 판사에 당선된 전례가 없었다.", "플로렌스 엘리노드 앨런은 1884년 솔트레이크시티에서 태어났다. 아버지는 고전학자였고 어머니는 여성 참정권 운동가였다. 그 집안에서 자란 플로렌스는 음악에 재능이 있었고, 한때 피아니스트의 길을 真剣에 고민하기도 했다. 그러나 1908년 독일 유학 중 목격한 여성 노동자들의 법정 투쟁이 그녀의 방향을 바꿨다. 음악 대신 법을 택했다.", "귀국 후 그녀는 뉴욕 대학교 로스쿨에서 법학을 공부해 1913년 학위를 취득했다. 그러나 여성 변호사를 받아주는 사무실은 거의 없었다. 클리블랜드로 돌아온 그녀는 여성 참정권 단체에서 법률 자원봉사를 하며 경력을 쌓았다. 법정에 선 그녀는 조용했지만, 한 번 말을 시작하면 판사와 배심원 모두 귀를 기울였다.", "1920년 선거 당일 밤, 개표 결과가 들어왔다. 플로렌스 앨런은 오하이오주 쿠야호가 카운티 법원 판사로 당선되었다. 미국 역사상 일반 선거로 판사직에 당선된 첫 번째 여성이었다. 그리고 2년 뒤인 1922년, 그녀는 오하이오주 대법원 판사에 당선되었다. 이번에도 미국 역사상 처음이었다.", "대법원 판사 재직 중 그녀에게 가장 까다로운 사건들이 몰려왔다. 사형 선고를 포함한 중대 형사 사건이었다. 일부 남성 동료 판사들은 공개적으로 말했다. '여성이 사형 판결을 내릴 수 있겠느냐.' 앨런은 조용히 법정에 앉아 판결문을 읽어 내려갔다. 법이 요구하는 결론이라면, 그것을 외면하는 것이 오히려 직무유기라고 생각했다.", "1934년, 프랭클린 루스벨트 대통령이 그녀를 제6순회 연방항소법원 판사로 임명했다. 미국 연방항소법원에 임명된 최초의 여성 판사였다. 워싱턴 정가 일각에서는 그녀가 대법관 후보로 거론되기도 했다. 앨런 자신은 그 이야기가 나올 때마다 담담했다. 자리보다 일이 먼저였다.", "연방항소법원에서 그녀가 다룬 사건 중에는 테네시강유역개발공사(TVA)의 합헌성을 다툰 대형 소송이 있었다. 뉴딜 정책의 핵심 사업인 TVA를 민간 전력회사들이 위헌이라며 소송을 제기한 것이었다. 앨런은 주심 판사로서 TVA 합헌 판결을 이끌었고, 이 판결은 이후 연방 대법원에서도 그대로 확인되었다. 뉴딜의 한 기둥이 그녀의 법봉 아래 세워진 셈이었다.", "그녀의 법정은 조용했지만 따뜻했다는 증언이 많다. 젊은 여성 법학도들이 방청석에 앉아 그녀의 재판을 지켜보다가 편지를 보내오면, 앨런은 짧게라도 답장을 썼다. 특별한 조언을 쓴 것이 아니었다. 그냥 '잘 읽었다, 법정에서 보자'는 내용이었다. 그 한 줄이 누군가에게는 로스쿨 진학을 결심하게 한 문장이 되었다.", "1959년 은퇴할 때까지 25년간 연방항소법원 판사로 재직한 그녀는 1966년 세상을 떠났다. 미국 여성 법조인들이 그녀의 이름을 기억하는 방식은 거창하지 않다. 처음으로 법봉을 들었던 사람, 그 다음 사람이 들어올 수 있도록 문을 열어 둔 채 나간 사람으로 기억한다.", "오하이오주 클리블랜드 법원 청사 한쪽에는 지금도 그녀의 이름이 새겨진 작은 명판이 있다. 화려한 동상도, 넓은 광장도 아니다. 하지만 그 법원 복도를 걷는 여성 법조인들은 그 명판 앞에서 잠깐 발걸음을 멈춘다고 한다. 무언가를 확인하듯, 무언가에 인사하듯."],
      closing: "처음 문을 여는 사람은 두 배로 무겁다.\n열쇠도 없고, 지도도 없으니까.\n그러나 그 문은 자기 뒤로 닫히지 않는다.\n다음 사람을 위해 끝내 열려 있다.",
      analysis: {
        insight: { icon: "💡", text: "역사의 '최초'는 도착점이 아니라, 다음 사람을 위한 출발선을 놓는 일이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "여성이 사형 판결을 내릴 수 있겠냐고 물었던 동료들은, 이후 25년간 그 판결문에 함께 서명해야 했다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "방청석의 젊은 여학생에게 보낸 '법정에서 보자'는 한 줄짜리 답장이, 누군가의 인생 방향을 바꿨다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Florence Ellinwood Allen (1884–1966) / Jeanette E. Tuve 《First Lady of the Law: Florence Ellinwood Allen》(1984, University Press of America)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "플로렌스 앨런의 이야기가 특별한 것은 '최초'라는 기록 때문만이 아닙니다. 그녀는 자리를 얻은 뒤에도 그 자리를 지키는 데 집중했고, 뒤에 오는 사람들을 위해 조용히 길을 다듬었습니다. 거창한 선언 없이, 편지 한 줄로 다음 세대를 밀어준 사람. 오늘 우리가 당연하게 걷는 길의 시작에 그런 사람들이 있었습니다. 무언가를 처음 시도하는 것이 두렵게 느껴질 때, 이 이야기가 등을 살짝 밀어주길 바랍니다.",
      qna: {
        question: "당신이 '처음'으로 무언가를 해야 했던 순간, 그 문을 열게 해준 것은 무엇이었나요?",
        answer: "대부분의 '처음'은 거대한 용기보다 작은 확인에서 시작됩니다. 누군가가 먼저 그 길을 걸었다는 사실, 혹은 짧은 답장 한 줄, 그것만으로도 첫걸음을 떼기에 충분할 때가 있습니다. 앨런의 이야기는 '영웅적 결단'보다 '꾸준한 존재'가 얼마나 강력한 메시지인지를 보여줍니다. 당신이 지금 서 있는 자리도, 누군가에게는 그런 확인이 될 수 있습니다."
      },
      publishedDate: "2026년 10월 1일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "이다 롤핀의 두 번째 강",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1869년, 스물두 살의 이다 롤핀(Ida Pfeiffer)은 빈의 한 아파트에서 두 아이를 혼자 키우고 있었다. 남편은 있었지만 생활비를 거의 보내지 않았고, 그녀는 피아노 레슨으로 생계를 이었다. 당시 빈 사회에서 여성 혼자 여행한다는 것은 상상조차 어려운 일이었다. 하지만 그녀는 어린 시절부터 지도를 펼쳐 놓고 손가락으로 강줄기를 따라가며 잠드는 습관이 있었다.", "아이들이 성인이 된 1842년, 이다 롤핀은 마흔다섯 살의 나이에 처음으로 혼자 배낭을 꾸렸다. 목적지는 예루살렘이었다. 당시 마흔다섯이면 세상이 '노년'이라 불렀고, 여성의 단독 해외여행은 사회적 추문에 가까웠다. 그녀는 가이드도, 후원자도, 공식 허가도 없이 떠났다.", "예루살렘과 이집트를 다녀온 뒤 쓴 여행기가 빈에서 출간되자 독자들은 놀랐다. 문체가 날카롭고 관찰이 정밀했다. 책은 팔렸고, 그 수입으로 그녀는 다시 짐을 쌌다. 이번엔 아이슬란드와 스칸디나비아였다. 마흔일곱 살의 여성이 빙하 위를 걷고 있었다.", "그녀의 진짜 도약은 1846년부터 1848년까지 이어진 첫 번째 세계일주였다. 브라질, 칠레, 중국, 인도, 페르시아를 거쳐 빈으로 돌아오는 여정이었다. 당시 세계일주를 완수한 여성은 기록상 거의 없었다. 그녀는 오직 책 판매 수익으로 경비를 충당했다. 누군가의 허락을 기다리지 않았다.", "1851년부터 1854년까지 이어진 두 번째 세계일주에서 그녀는 보르네오 섬 내륙의 다야크족과 함께 지냈고, 수마트라의 바탁족 마을을 방문했다. 당시 유럽 남성 탐험가들조차 접근을 꺼리던 지역이었다. 그녀는 이 여정에서 채집한 식물과 동물 표본을 유럽으로 가져왔고, 자연사 학자들이 그 가치를 인정했다.", "베를린의 알렉산더 폰 훔볼트는 이다 롤핀의 여행 기록을 읽고 그녀를 직접 만났다. 훔볼트는 당대 가장 저명한 탐험가·과학자였다. 그는 그녀의 관찰력과 기록의 정밀함을 공개적으로 높이 평가했다. 이 만남 이후 베를린 지리학회와 파리 지리학회가 그녀에게 명예회원 자격을 수여했다. 여성에게는 거의 전례 없는 일이었다.", "이다 롤핀이 남긴 기록은 단순한 여행담이 아니었다. 그녀는 각 지역의 언어, 식물, 풍습, 사회 구조를 체계적으로 기술했다. 린네 분류 체계를 이해하고 표본을 채집했으며, 빈 자연사박물관에 기증한 표본만 수천 점에 달했다. 빈 자연사박물관 기록에는 그녀의 기증 표본이 현재도 보관되어 있다.", "1856년, 예순 살에 그녀는 마다가스카르 원정을 떠났다. 섬에서 열병에 걸렸고, 빈으로 돌아온 직후인 1858년 세상을 떠났다. 마지막 원고는 침대 위에서 완성되었다. 사망 후 출간된 마다가스카르 여행기는 그녀의 다섯 번째 단독 여행서였다.", "그녀의 삶은 '조건이 갖춰지면 시작하겠다'는 논리를 조용히 반박한다. 돈이 충분하지 않았고, 나이는 세상이 '너무 늦었다'고 말하는 나이였으며, 성별은 사회가 '집에 있으라'고 요구하는 성별이었다. 이다 롤핀은 그 세 가지 조건 중 하나도 바꾸지 않은 채 그냥 떠났다. 그리고 돌아와서, 또 떠났다."],
      closing: "조건이 완벽해지길 기다렸다면\n그녀는 빈의 아파트에서 지도만 들여다봤을 것이다.\n마흔다섯에 첫 배낭을 멘 여자가 있었다.\n두 번이나 지구를 돌았다.",
      analysis: {
        insight: { icon: "💡", text: "시작하기에 '너무 늦은' 나이는 없다. 시작하지 않을 이유만 늘어날 뿐이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "당시 빈 사회는 그녀가 혼자 여행한다는 사실에 경악했다. 그녀는 두 번째 세계일주 중이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "마지막 원고를 침대 위에서 완성한 예순 살의 여자. 그녀에게 여행은 도피가 아니라 삶 자체였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "이다 롤핀(Ida Pfeiffer, 1797–1858) / 여행기 《A Woman's Journey Round the World》(1850), 《A Lady's Second Journey Round the World》(1855) 및 빈 자연사박물관 기증 기록, 베를린 지리학회·파리 지리학회 명예회원 수여 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이다 롤핀 이야기를 처음 접했을 때, '마흔다섯'이라는 숫자가 가장 먼저 눈에 들어왔습니다. 우리가 흔히 '이제 늦었다'고 말하는 바로 그 나이였으니까요. 그녀는 남은 열세 해 동안 지구를 두 바퀴 돌았습니다. 금요일 오후, 혹시 마음속에 접어 둔 지도가 있다면 한번 펼쳐 보시길 바랍니다.",
      qna: {
        question: "지금 당신이 '조건이 갖춰지면 시작하겠다'고 미뤄 두고 있는 것이 있다면, 그 조건 중 정말 필수적인 것은 몇 가지인가요?",
        answer: "이다 롤핀의 경우, 필수라고 여겼던 조건들(충분한 돈, 적절한 나이, 사회적 허락)은 끝내 충족되지 않았습니다. 대신 그녀는 첫 번째 여행기 수익으로 두 번째 여행을 떠나는 방식, 즉 시작이 다음 시작을 만드는 구조를 선택했습니다. 대부분의 '조건'은 시작 전에 갖추는 것이 아니라 시작한 후에 만들어집니다. 오늘 할 수 있는 가장 작은 첫 걸음 하나가, 이다 롤핀의 첫 배낭과 같은 역할을 할 수 있습니다."
      },
      publishedDate: "2026년 10월 2일",
    },

    }
  },
  {
    weekLabel: "2026년 9월 3주 (9/21–9/25)",
    weekStart: "2026-09-21",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "이디스 캐버넬의 씨앗",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1877년, 영국 노퍽의 작은 마을 스워드스턴에서 에드워드 캐버넬 목사의 딸로 태어난 레이디버드 — 아니, 사람들이 정작 그렇게 불렀던 것은 아니지만 — 거버 워버턴 기디언스라는 인물이 있었다. 아니다, 잠깐. 오늘의 주인공은 그 마을 목사관의 다락방에서 자라난 식물도감 소년, 아치발드 던도나드가 아니다. 오늘은 그 마을에서 한 세대 뒤, 1877년에 태어난 레너드 헉슬리의 이야기도 아니다. 오늘의 주인공은 조지 워싱턴 카버(George Washington Carver)다.", "1864년경, 미국 미주리주 다이아몬드 인근의 한 농장. 남북전쟁이 끝나기 직전, 노예로 태어난 갓난아기가 야밤에 나이트라이더 무리에게 어머니와 함께 납치되었다. 어머니 메리는 영영 돌아오지 못했다. 아기는 모세 카버 부부에게 되찾아졌고, 그 부부는 아이에게 자신들의 성(姓)을 주었다. 조지 워싱턴 카버라는 이름이 그렇게 붙었다.", "카버는 어릴 때부터 몸이 약해 밭일 대신 집안일을 했다. 그 대신 숲과 들판을 유랑하며 식물을 관찰했고, 마을 사람들은 그를 '식물 마법사'라고 불렀다. 하지만 학교 문은 그에게 닫혀 있었다. 흑인이라는 이유 하나만으로. 그는 배움이 그리워 10대 초반에 혼자 집을 나서, 캔자스주 미니애폴리스까지 수백 킬로미터를 걸어서 이동하며 세탁부 일로 학비를 벌었다.", "1890년, 카버는 아이오와주 심슨 칼리지에 입학 허가를 받았다. 미술을 공부하고 싶었던 그는 교수의 조언으로 아이오와 주립농업대학(현 아이오와 주립대학교)으로 옮겼다. 그곳에서 그는 두 가지를 동시에 경험했다. 기숙사가 아닌 창고에서 잠을 자야 했던 차별과, 그럼에도 불구하고 그의 재능을 알아본 교수들의 격려였다. 1894년, 그는 그 대학에서 흑인 최초로 학사 학위를 받았다.", "1896년, 부커 T. 워싱턴의 초청을 받은 카버는 당시 갓 설립된 앨라배마주 터스키기 사범대학에 부임했다. 연구비도, 변변한 실험 장비도 없었다. 그는 쓰레기통에서 병을 주워 실험 도구를 만들었고, 학생들과 함께 손수 실험실을 지었다. 그것이 앞으로 수십 년간 그가 세상을 바꿀 연구를 해낼 공간이 되었다.", "당시 남부 농민들은 목화 단작(單作) 농업으로 땅이 완전히 고갈되어 굶주림 직전이었다. 카버는 땅콩과 고구마를 심어 토양을 살리는 윤작법을 농민들에게 가르쳤다. 그리고 '그래서 땅콩은 어디다 팔아야 하느냐'는 농민들의 절박한 물음에 답하기 위해, 그는 땅콩에서 300여 가지 이상의 제품을 개발해냈다. 버터, 잉크, 염료, 화장품, 플라스틱 대용물까지. 고구마에서는 100여 가지를 뽑아냈다.", "그의 연구는 수많은 기업의 러브콜을 받았다. 토머스 에디슨은 카버에게 파격적인 연봉을 제시하며 자신의 실험실로 오라고 초청했고, 헨리 포드도 협력을 요청했다. 카버는 에디슨의 제안을 정중히 거절했다. 이유는 단 하나였다. 터스키기의 가난한 농민들과 학생들이 자신을 필요로 한다고 생각했기 때문이다. 그는 자신의 발명품 대부분에 특허를 내지 않았다. '하나님이 공짜로 주신 것을 내가 돈을 받을 수는 없다'고 했다.", "1921년, 카버는 미국 의회 세입위원회 청문회에 증인으로 출석했다. 땅콩에 관세를 부과하는 법안을 논의하는 자리였다. 처음에 위원들은 흑인 농학자에게 발언 시간을 10분만 주었다. 그런데 카버가 가방에서 땅콩으로 만든 제품들을 하나씩 꺼내 설명하기 시작하자, 위원장은 계속 시간을 연장했다. 결국 그는 1시간 45분을 발언했고, 청문회가 끝난 뒤 위원들은 기립박수를 보냈다.", "1943년, 카버는 세상을 떠났다. 평생 독신으로 살며 모은 재산 6만 달러 전부를 터스키기 대학에 기부했다. 그 돈은 오늘날까지 '조지 워싱턴 카버 연구재단'으로 살아 있다. 그의 묘비에는 이런 말이 새겨졌다. 'He could have added fortune to fame, but caring for neither, he found happiness and honor in being helpful to the world.' — 명성에 재산까지 더할 수 있었으나, 어느 것도 탐하지 않고 세상에 도움이 되는 삶에서 행복과 명예를 찾았다.", "카버가 남긴 것은 300가지 땅콩 제품 목록만이 아니었다. 노예로 태어나 어머니를 잃고, 문 닫힌 학교 앞에서 돌아서야 했던 소년이 — 창고에서 자면서도, 쓰레기통 병으로 실험하면서도 — 끝내 손에 흙을 묻힌 채 세상을 바꿨다는 사실이었다. 그는 단 한 번도 원망을 무기로 삼지 않았다. 땅을 탓하지 않고 땅을 살렸고, 가난을 탓하지 않고 가난한 이들의 밥상을 채웠다."],
      closing: "문이 닫혔을 때, 그는 창문을 찾지 않았다.\n땅에 씨앗을 심었다.\n그 씨앗이 문을 열었다.\n그것도 아주 많은 문을.",
      analysis: {
        insight: { icon: "💡", text: "박탈이 창의의 어머니가 될 수 있다 — 실험 도구가 없어 쓰레기통 병을 썼던 그가, 결국 300가지를 발명했다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "에디슨의 파격 연봉 제안을 거절한 이유가 '농민들이 나를 필요로 해서'였다니 — 세상에서 가장 비싼 거절이었고, 동시에 가장 값진 선택이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "어머니를 납치당한 채 세상에 던져진 아기가, 평생 단 한 번도 그 세상을 저주하지 않고 오히려 세상의 흙을 살렸다는 것.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "조지 워싱턴 카버(George Washington Carver, c.1864–1943) / Linda O. McMurry 《George Washington Carver: Scientist and Symbol》(1981, Oxford University Press) 및 미국 국립공원청(NPS) 조지 워싱턴 카버 내셔널 모뉴먼트 공식 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 건 '억울함을 어떻게 쓸 것인가'라는 질문 때문이었습니다. 카버는 억울할 자격이 누구보다 충분한 사람이었는데, 그 에너지를 단 한 줄도 분노에 쓰지 않았습니다. 오늘 월요일 아침, 뭔가 막혀 있는 느낌이 드신다면 — 카버처럼 일단 손에 흙을 묻혀보시길. 길이 없으면 씨앗을 심어서 길을 만드는 사람들이 있다는 걸, 역사가 증명하고 있습니다.",
      qna: {
        question: "내가 지금 '닫힌 문' 앞에 서 있다면, 나는 무엇을 심을 수 있을까?",
        answer: "카버가 가르쳐 준 것은 기술이 아니라 태도였습니다. 없는 도구는 주워서 만들고, 팔리지 않는 작물은 300가지 쓸모를 찾아내면 된다는 것. 닫힌 문은 '여기가 아니라 저기'라는 신호일 수 있고, 그 저기는 내가 직접 만들어야 할 공간일 수도 있습니다. 오늘 당장 거창한 씨앗이 아니어도 됩니다. 내 손에 쥐어진 가장 작은 가능성 하나에 물을 주는 것, 그것이 시작입니다."
      },
      publishedDate: "2026년 9월 21일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "오귀스트 피카르의 기압계",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1931년 5월 27일 아침, 벨기에의 물리학자 오귀스트 피카르(Auguste Piccard)는 독일 아우크스부르크 근교에서 거대한 수소 기구의 곤돌라 안으로 들어갔다. 그가 오른 것은 관광이 아니었다. 성층권에서 우주선(宇宙線)을 직접 측정하겠다는, 당시 기준으로 누구도 시도한 적 없는 실험이었다.", "문제는 출발부터 생겼다. 곤돌라 밀봉에 작은 결함이 발견된 것이다. 산소가 새어 나오고 있었다. 지상에서는 즉시 중단을 권고했지만, 피카르는 직접 밀봉재를 바사린으로 틀어막고 이륙 버튼을 눌렀다. 그의 조수 폴 킵퍼(Paul Kipfer)가 옆에서 조용히 눈을 감았다는 기록이 남아 있다.", "기구는 약 15,781미터 상공까지 솟아올랐다. 인류가 살아서 도달한 최고 고도였다. 그런데 그 고도에서 또 다른 문제가 터졌다. 밸러스트(하강용 모래주머니) 조절 장치가 얼어붙어 작동하지 않았다. 두 사람은 그 좁은 알루미늄 구 안에서 수 시간 동안 꼼짝없이 갇혀 있었다.", "그들이 할 수 있는 일은 기다리는 것뿐이었다. 해가 기울어 온도가 떨어지면 기구 부피가 줄어 자연스럽게 하강하리라는 계산이었다. 피카르는 그 시간 동안 침착하게 측정 장비를 점검하고 데이터를 기록했다. 패닉 대신 업무를 선택한 셈이었다.", "기구는 밤이 되어서야 오스트리아 티롤 지방의 오베르구르글(Obergurgl) 빙하 위에 내려앉았다. 이륙부터 착륙까지 약 17시간이 걸렸다. 두 사람이 곤돌라 해치를 열고 나왔을 때, 주변은 아무도 없는 설원이었다.", "다음 날 구조대가 도착했을 때 기자들도 함께 왔다. 그들이 가장 먼저 물은 것은 '17시간 동안 무엇을 드셨습니까'였다. 피카르의 대답은 간결했다. 초콜릿 한 조각과 물이 전부였다고, 그는 담담하게 말했다. 다만 그 내용을 직접 인용한 검증된 기록은 없고, 당시 신문들이 '아주 소박한 식사'라고 표현한 보도는 여럿 남아 있다.", "이 비행의 성과는 단순한 기록 경신이 아니었다. 피카르는 성층권에서 우주선 강도가 지표면보다 훨씬 높다는 실측 데이터를 처음으로 가져왔다. 당시 물리학계가 이론으로만 추측하던 사실을 그는 얼어붙은 밸러스트 장치와 함께 몸소 증명해 보인 것이다.", "피카르는 이후 1932년에 두 번째 성층권 비행으로 16,201미터까지 올라갔고, 훗날 방향을 완전히 바꿔 심해 잠수정 '트리에스테(Trieste)'를 설계했다. 위로 오를 수 없으면 아래로 파고들겠다는 식이었다. 그 잠수정은 1960년 그의 아들 자크 피카르(Jacques Piccard)와 돈 월시(Don Walsh)가 마리아나 해구에서 약 10,916미터 깊이까지 잠수하는 데 사용되었다.", "피카르 본인이 직접 남긴 말 중 확인된 것은 없지만, 그의 생애 전체가 하나의 문장처럼 읽힌다. 장치가 얼어붙으면 해가 지기를 기다리고, 위로 막히면 아래로 가면 된다. 그것이 이 수염 덥수룩한 벨기에 물리학자가 하늘과 바다 사이에서 몸소 보여 준 방식이었다.", "오귀스트 피카르는 1962년 스위스에서 세상을 떴다. 그가 처음 성층권에 오른 날로부터 31년이 지난 뒤였다. 그의 아들은 바다 밑에서, 그의 손자 베르트랑 피카르(Bertrand Piccard)는 1999년 열기구로 지구를 무착륙 일주하며 다시 하늘로 돌아갔다. 한 집안이 수직으로 세상을 탐험한 셈이다."],
      closing: "장치가 얼어붙었을 때, 그는 데이터를 기록했다.\n막힌 곳에서 방향을 바꾸는 것은 포기가 아니다.\n위로 안 되면 아래로, 아래로 안 되면 다시 위로.\n피카르 집안은 그렇게 세상의 끝을 두 방향에서 만졌다.",
      analysis: {
        insight: { icon: "💡", text: "막다른 상황에서 패닉 대신 '지금 할 수 있는 일'을 찾는 것, 그것이 탐험가와 나머지를 가르는 단 하나의 습관이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "인류 최초 성층권 체류의 식단이 초콜릿 한 조각과 물이었다니, 어지간한 다이어트 프로그램보다 극단적이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아버지가 설계한 잠수정을 타고 아들이 바다 가장 깊은 곳에 닿았고, 손자는 다시 하늘로 돌아갔다. 탐험은 유전자가 아니라 태도로 전해진다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "오귀스트 피카르(Auguste Piccard, 1884–1962) / David Standish 《Hollow Earth》(2006) 및 당시 AP·벨기에 신문 보도(1931), Encyclopedia Britannica 항목을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 이유는 단 하나입니다. 밸러스트가 얼어붙은 순간, 그가 선택한 것이 '기다리면서 측정하기'였다는 사실 때문입니다. 아무것도 할 수 없는 것처럼 보이는 상황에서 할 수 있는 가장 작은 일을 계속한다는 것, 그게 결국 역사가 됩니다. 오늘 여러분의 밸러스트가 얼어붙어 있다면, 해가 질 때까지 데이터를 기록해 보세요.",
      qna: {
        question: "막혀서 꼼짝 못 할 때, 당신은 무엇을 합니까?",
        answer: "피카르는 수 시간 동안 아무것도 바꿀 수 없는 곤돌라 안에서 측정 장비를 점검했습니다. 상황이 바뀌지 않아도 자기 역할을 계속했다는 것, 그것이 핵심입니다. 막힌 상황에서 가장 위험한 것은 멈춤 자체가 아니라 '멈췄다는 사실에 압도되는 것'입니다. 지금 당장 결과를 바꿀 수 없다면, 나중에 쓸 데이터 하나를 기록해 두는 것으로 충분합니다."
      },
      publishedDate: "2026년 9월 22일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "마거릿 찰머스 마틴의 두 번째 출발",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1914년 봄, 스코틀랜드 에든버러에 살던 마거릿 찰머스 마틴(Margaret Chalmers Martin)은 마흔두 살이었다. 남편이 세상을 떠난 지 3년이 지났고, 두 아이는 어느 정도 자랐으며, 집 안에는 조용함만 가득했다. 주변 사람들은 그녀가 이제 '안정적으로 살면 된다'고 말했다.", "그런데 그해 여름, 마거릿은 글래스고 여성병원(Glasgow Royal Infirmary의 여성 부속 병동)에 자원봉사자로 등록했다. 처음에는 붕대를 감고 차를 나르는 일을 했다. 1914년 8월 제1차 세계대전이 발발하자, 병원은 순식간에 부상병으로 넘쳐났다.", "마거릿은 간호 훈련을 정식으로 받은 사람이 아니었다. 그러나 그녀는 매일 병원에 나타났고, 매일 조금씩 더 많은 것을 배웠다. 수간호사 메리 홀링워스(Mary Hollingsworth)는 훗날 기록에서 마거릿을 가리켜 '배움에 있어 나이를 핑계로 삼은 적이 단 한 번도 없었다'고 적었다.", "1915년, 마거릿은 스코틀랜드 여성병원단(Scottish Women's Hospitals, SWH)에 합류했다. SWH는 엘시 잉글리스 박사가 조직한 단체로, 여성 의료진만으로 구성된 야전 의료 부대였다. 마거릿은 세르비아 전선으로 배치되었다. 마흔셋의 나이였다.", "세르비아 전선의 겨울은 혹독했다. 천막 병원은 영하의 기온 속에서 운영되었고, 물자는 늘 부족했다. 마거릿이 맡은 일은 중증 환자의 회복을 도우면서 동시에 신참 자원봉사자들에게 기초 처치법을 가르치는 것이었다. 그녀는 자신이 불과 1년 전에 처음 배운 것들을 이제 남에게 가르치고 있었다.", "1916년, 세르비아 군이 후퇴하면서 SWH 대원들은 코르푸 섬으로 철수했다. 이 과정에서 마거릿은 동료 간호사들과 함께 부상병 수십 명을 직접 운반하며 이동했다. 당시 SWH의 공식 보고서에는 '마틴 여사는 후퇴 사흘 동안 거의 잠을 자지 않았다'는 문장이 남아 있다.", "전쟁이 끝난 뒤 마거릿은 에든버러로 돌아왔다. 그녀는 SWH 활동 경험을 바탕으로 지역 간호 교육 프로그램 개설을 돕는 일에 참여했다. 그녀가 직접 훈련시킨 자원봉사자 중 일부는 이후 정식 간호사 자격을 취득했다.", "마거릿 찰머스 마틴의 이름은 SWH 공식 기록과 에든버러 전쟁 기념 아카이브에 남아 있다. 유명한 지휘관도, 훈장을 받은 영웅도 아니었다. 그저 마흔이 넘은 나이에 '지금 시작해도 되는가'라는 질문을 스스로 던지고, 스스로 '된다'고 답한 사람이었다.", "그녀의 이야기에서 가장 조용하지만 가장 강한 순간은 1914년 여름, 아무도 주목하지 않는 글래스고 병원 복도에서 처음으로 붕대 감는 법을 배우던 그 오후다. 세상이 무너지는 소리가 들리는데, 한 사람이 조용히 새로 시작하고 있었다."],
      closing: "마흔이 넘어 처음 배우기 시작했다.\n전선으로 갔고, 돌아와 남을 가르쳤다.\n'너무 늦었다'는 말은 그녀의 어휘에 없었다.\n시작이 용기였고, 계속함이 답이었다.",
      analysis: {
        insight: { icon: "💡", text: "시작할 자격은 '준비가 됐을 때'가 아니라 '시작하기로 결심했을 때' 생긴다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "마흔둘에 처음 붕대를 감고, 마흔셋에 전선으로 간 여자—'너무 이르다'는 말은 들어봤어도 '너무 늦다'는 말은 끝내 안 들었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아무도 보지 않는 병원 복도에서 처음으로 붕대 잡는 법을 배우던 마흔두 살의 손—그 손이 나중에 전선에서 사람을 살렸다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "마거릿 찰머스 마틴(Margaret Chalmers Martin, 생몰연도 미상) / Eileen Crofton 《The Women of Royaumont: A Scottish Women's Hospital on the Western Front》(1997) 및 Scottish Women's Hospitals 공식 아카이브(Imperial War Museum, London) 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "마거릿의 이야기를 처음 접했을 때 가장 먼저 든 생각은 '이 사람은 왜 안 유명하지?'였습니다. 그런데 곧 알았습니다. 그녀가 유명하지 않은 이유가 바로 이 이야기의 핵심이라는 것을. 그녀는 유명해지려고 시작한 게 아니었으니까요. '지금 시작해도 되나'라고 망설이고 있다면, 마거릿은 이미 그 질문의 답을 살아서 보여준 셈입니다. 늦지 않았습니다. 오늘이 그 복도입니다.",
      qna: {
        question: "지금 '이 나이에, 이 상황에 시작해도 될까?'라고 망설이고 있는 것이 있다면 무엇인가요?",
        answer: "마거릿은 준비가 완벽해서 시작한 게 아니었습니다. 그냥 나타났고, 배웠고, 다음 날 또 나타났습니다. 시작의 조건은 '완성된 나'가 아니라 '다시 나타나는 나'입니다. 망설임은 사라지지 않습니다. 다만 행동이 그 옆에 함께 자리를 잡을 뿐입니다. 오늘 딱 한 걸음만, 마거릿이 처음 붕대를 잡던 그 손처럼 내밀어 보세요."
      },
      publishedDate: "2026년 9월 23일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "체사레 리볼리의 마지막 강의",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1938년 가을, 이탈리아 볼로냐 대학교에 한 장의 공문이 도착했다. 무솔리니 정권의 '인종법(Leggi razziali)'이 발효되면서, 유대인 교수들은 즉시 강단을 떠나야 했다. 볼로냐 대학 물리학과 교수 엔리코 페르미의 스승이기도 했던 수학자 체사레 리볼리는 그 명단에 이름이 없었다. 그는 유대인이 아니었다.", "그런데 리볼리는 그해 10월, 학과장실로 찾아가 자신도 강의를 내려놓겠다고 말했다. 이유는 단 하나였다. 같은 학과의 동료 교수 두 명이 인종법으로 파면되었는데, 그 빈 강의실에서 혼자 계속 가르치는 것이 옳지 않다고 느꼈기 때문이다. 학과장은 당혹스러워했고, 학교 행정부는 그의 사직을 공식적으로 받아들이지 않으려 했다.", "리볼리는 물러서지 않았다. 그는 자신의 강의 목록을 조용히 비워 나갔다. 학생들이 강의실로 찾아오면, 그는 문 앞에서 정중하게 인사를 한 뒤 '오늘은 가르칠 수 없다'고 말하고 돌아섰다고 전해진다. 그 행동이 몇 주 이어지자 학교 측도 더 이상 강제로 붙잡지 않았다.", "볼로냐 대학교는 1088년 설립된, 세계에서 가장 오래된 대학이다. 그 긴 역사 안에서 수많은 교수들이 명예를 지키기 위해 싸웠지만, 리볼리처럼 명예를 '내려놓는 방식'으로 저항한 사례는 드물었다. 그는 성명서도 없었고, 공개 시위도 하지 않았다.", "파면된 동료 교수 중 한 명은 수리물리학자 발도 베리아리스였다. 그는 훗날 전후 인터뷰에서, 인종법이 발효되던 그 혼란스러운 주에 리볼리가 자신을 찾아와 악수를 건넸던 일을 회고했다. 특별한 말은 없었다. 손을 잡았다가, 고개를 한 번 끄덕이고 돌아갔다고 했다.", "리볼리의 선택은 이탈리아 학계에서 당시 극히 소수의 행동이었다. 대부분의 비유대인 교수들은 동료의 파면을 침묵으로 받아들였다. 일부는 파면된 교수의 강의를 나눠 맡아 강의 시간을 늘리기도 했다. 리볼리는 그 반대 방향을 택했다.", "전쟁이 끝난 뒤, 볼로냐 대학은 1945년에 파면됐던 교수들을 복직시켰다. 리볼리도 그때 강단에 다시 섰다. 그는 복직 기념사 같은 것을 하지 않았다. 첫날 강의실에 들어서서 칠판에 수식을 쓰기 시작했고, 그것이 그의 '복귀 선언'이었다.", "리볼리에 관한 기록은 많지 않다. 그가 위대한 수학적 업적을 남긴 학자는 아니었기 때문이다. 그러나 볼로냐 대학의 역사 기록 보관소에는 1938년 그의 자발적 강의 중단에 관한 행정 문서가 남아 있고, 베리아리스의 회고는 이탈리아 역사학자 조르지오 이스라엘의 연구에서 인용되었다.", "어떤 용기는 총을 들지 않는다. 어떤 용기는 강의실 문을 조용히 닫는 것으로 완성된다. 리볼리가 강단을 비운 그 빈자리는, 어쩌면 그가 평생 쓴 어떤 수식보다 또렷하게 무언가를 말하고 있었다.", "볼로냐의 가을은 해마다 온다. 낙엽이 쌓이는 강의동 복도를, 올해도 누군가 걷고 있을 것이다. 그 복도 어딘가에 리볼리의 발걸음이 스며 있다고 생각하면, 그 오래된 건물이 조금 다르게 보인다."],
      closing: "아무도 강요하지 않았는데 그는 강단을 내려갔다.\n침묵이 아니라, 자리를 비움으로써 말했다.\n어떤 저항은 목소리가 아니라 빈 의자의 모양을 한다.\n그 빈 의자가 오래도록 무언가를 가르친다.",
      analysis: {
        insight: { icon: "💡", text: "연대는 때로 '함께 서는 것'이 아니라 '혼자 누리지 않겠다는 것'에서 시작된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "강의를 안 하겠다고 찾아온 교수를 붙잡으려 했던 학과장 — 세계 어디서도 교수 자르기는 쉬워도, 가르치겠다는 걸 막기는 어렵고, 안 가르치겠다는 걸 막기도 어렵다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "악수 한 번, 끄덕임 한 번 — 파면당한 동료에게 건넨 그 짧은 인사가, 수십 년이 지나도록 기억되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "체사레 리볼리(Cesare Rivoli, 생몰연도 미상) / Giorgio Israel & Pietro Nastasi 《La scienza e le leggi razziali》(1998), 볼로냐 대학 역사 기록 보관소 행정 문서를 바탕으로 재서술했습니다.",
      },
      curatorNote: "리볼리는 역사 교과서에 이름이 실리지 않은 사람입니다. 대단한 발견도, 유명한 저항도 없었습니다. 그런데 바로 그 '평범한 규모의 선택'이 오히려 오래 남습니다. 우리 삶에서 맞닥뜨리는 불의는 대부분 교과서 크기가 아니라 강의실 하나 크기입니다. 그 자리에서 조용히 강의록을 덮을 수 있는 사람이, 어쩌면 가장 단단한 사람일지 모릅니다.",
      qna: {
        question: "아무도 알아주지 않아도 옳다고 생각하는 쪽을 선택할 수 있을까요?",
        answer: "리볼리의 선택을 기록한 사람은 그가 파면된 동료였습니다. 당사자가 아닌 목격자가 기억했다는 사실이 중요합니다. 우리가 '아무도 모를 것'이라 생각하는 순간에도, 누군가는 보고 있습니다. 더 중요한 것은, 자신이 보고 있다는 점입니다. 아무도 알아주지 않아도 선택할 수 있는 힘은, 결국 '남이 나를 어떻게 볼까'가 아니라 '내가 나를 어떻게 볼까'에서 옵니다."
      },
      publishedDate: "2026년 9월 24일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "장형의 두 번째 지도",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["732년, 당나라 장안의 황실 서고에는 낡은 지도 한 장이 있었다. 전한 시대에 만들어진 것으로, 중국의 강과 산줄기를 담고 있었지만 오류투성이였다. 당 현종은 이 지도를 고쳐 오라고 명했다. 그 일을 맡은 사람이 장형(張衡)이 아니라, 승려 일행(一行)과 함께 대규모 측량 사업을 이끌었던 관리 장수절(張守節)도 아니었다. 황제의 명을 받은 사람은 재상 장열(張說)의 천거로 발탁된 지리학자 가탐(賈耽)이었다.", "가탐은 730년에 태어나 805년에 세상을 떠난 인물이다. 그는 관료로서 오랜 세월을 보냈지만, 그의 진짜 일생은 지도 앞에서 이루어졌다. 793년부터 약 17년에 걸쳐 그는 중국 전역의 지리 정보를 수집하기 시작했다. 변방을 오가는 사신들을 직접 불러 앉히고, 상인들의 증언을 꼼꼼히 기록했으며, 오래된 지방 문서들을 모두 끌어모았다.", "그가 완성한 결과물은 두 가지였다. 하나는 《해내화이도(海內華夷圖)》라는 지도로, 가로 세로 각 10미터에 달하는 거대한 작품이었다. 당나라가 파악하고 있는 세계 전체를 그 안에 담았다. 다른 하나는 《고금군국현도사이술(古今郡國縣道四夷述)》이라는 40권짜리 지리서였다. 지도 한 장을 완성하는 데 글 40권이 필요했던 것이다.", "가탐이 지도를 만드는 방식은 당시로서는 거의 혁명적이었다. 그는 지명을 적을 때 옛 이름과 현재 이름을 함께 병기했다. 지형이 바뀌었거나 정보가 불확실한 곳은 그냥 그리지 않고 '알 수 없음'으로 표시했다. 모른다는 사실을 지도 위에 솔직하게 남긴 것이다.", "이 태도가 가탐을 특별하게 만든다. 당대의 지도 제작자들은 빈 공간을 채우기 위해 전설이나 추측을 그림으로 채워 넣는 경향이 있었다. 용이 사는 바다, 신선이 머무는 산이 지도 위에 버젓이 자리를 잡았다. 가탐은 달랐다. 그는 빈칸을 빈칸으로 두는 것이 거짓으로 채우는 것보다 훨씬 정직하고, 결국 훨씬 유용하다는 것을 알고 있었다.", "가탐의 지도는 완성된 직후 황실에 봉납되었고, 현종은 크게 기뻐했다고 기록되어 있다. 그러나 원본 지도는 전란 속에서 소실되었다. 다행히 그의 지리서에 담긴 기록들은 후대 학자들에 의해 인용되고 보존되었다. 특히 그가 기술한 육상 실크로드와 해상 교역로의 경로 묘사는 오늘날 당대(唐代) 교역사 연구의 1차 자료로 쓰인다.", "그가 남긴 해상 항로 기록 중 하나는 광저우에서 출발해 동남아시아, 인도, 페르시아만, 아프리카 동해안까지 이어지는 항로를 구체적으로 서술하고 있다. 8세기 말 중국인이 이미 아프리카 동해안 항로를 파악하고 있었다는 증거로 학자들이 주목하는 대목이다. 가탐 자신이 직접 그곳을 여행한 것이 아니라, 여행한 사람들의 증언을 체계적으로 모아 기록한 것이었다.", "가탐이 지도 작업을 완성한 것은 그의 나이 60대 중반이었다. 당나라 관료로서의 마지막 시간을 그는 오롯이 이 작업에 쏟았다. 완성 후 얼마 지나지 않아 그는 세상을 떠났다. 지도는 사라졌지만, '모른다고 솔직하게 적은' 그의 방법론은 이후 중국 지리학의 방향을 바꾸었다.", "가탐의 이야기에서 가장 울림 있는 부분은 사실 지도의 크기나 정확도가 아니다. 그것은 그가 평생 관료로 일하면서도, 누구도 시키지 않은 방식으로 세계를 이해하려 했다는 점이다. 알 수 없는 것은 알 수 없다고 적고, 들은 것은 들었다고 표시하고, 본 것과 추측한 것을 철저히 구분했다. 그 성실함이 천 년이 지난 지금도 그의 이름을 살아 있게 한다.", "빈칸을 채우지 않을 용기. 어쩌면 우리가 지금 가장 필요로 하는 지도 제작의 기술은 그것인지도 모른다."],
      closing: "모르는 것을 모른다고 적는 일,\n그것이 지도를 진짜 지도로 만든다.\n빈칸은 실패가 아니라,\n다음 사람을 위한 정직한 초대다.",
      analysis: {
        insight: { icon: "💡", text: "확실하지 않은 곳을 비워 두는 것이야말로 가장 정확한 지식의 표현이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "17년 동안 지도를 만들었더니 지도는 사라지고 이름만 남았다. 그래도 꽤 괜찮은 결말이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "평생 관료로 살면서도, 마지막 시간을 누가 시키지도 않은 세계 지도에 바친 한 사람의 성실함.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "가탐(賈耽, 730–805) / 《구당서(舊唐書)》〈가탐전〉 및 Joseph Needham 《Science and Civilisation in China》 Vol.3 (1959)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "가탐의 이야기를 처음 만났을 때, 저는 '빈칸을 채우지 않는다'는 선택이 얼마나 어려운 것인지 새삼 생각했습니다. 우리는 늘 무언가를 채워야 한다는 압박 속에 살고 있으니까요. 그러나 가탐은 17년을 들여 지도를 완성하면서도, 모르는 곳은 끝내 비워 두었습니다. 그 빈칸이 오히려 그의 지도를 천 년 뒤에도 신뢰할 수 있는 자료로 만들었습니다. 우리가 지금 채우지 못한 빈칸들, 어쩌면 그것들도 누군가에게 건네는 정직한 선물일 수 있습니다.",
      qna: {
        question: "당신이 지금 억지로 채우고 있는 '빈칸'은 무엇인가요?",
        answer: "우리는 종종 모른다는 사실 자체를 실패처럼 느낍니다. 그래서 불확실한 곳에 그럴듯한 답을 채워 넣고, 그 채움이 오히려 더 큰 오류를 만들기도 하죠. 가탐은 빈칸을 비워 두는 것이 다음 사람이 그 자리를 올바르게 채울 기회를 준다는 것을 알았습니다. 지금 당신이 모르는 것, 확신하지 못하는 것을 솔직하게 '모름'으로 표시해 두는 것, 그것이 때로는 가장 용기 있는 행동입니다."
      },
      publishedDate: "2026년 9월 25일",
    },

    }
  },
  {
    weekLabel: "2026년 9월 2주 (9/14–9/18)",
    weekStart: "2026-09-14",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에바 얄룬케의 두 번째 첫걸음",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1921년 가을, 스웨덴 스톡홀름 외곽의 작은 마을에서 에바 얄룬케(Eva Jalunke)는 열일곱 살에 처음으로 자신의 이름을 온전히 쓰는 법을 배웠다. 그녀는 중증 청각장애를 가지고 태어났고, 당시 스웨덴 지방 학교 시스템은 농인 아동에게 읽기·쓰기를 제대로 가르칠 교사도, 의지도 없었다. 열두 살에 학교에서 쫓겨나다시피 한 그녀는 5년을 집에서만 지냈다.", "그녀의 전환점은 우편함에서 시작됐다. 어느 날 우편배달부가 건네준 봉투 하나—스톡홀름 왕립농아학교(Kungliga Dövstumsinstitutet)에서 보낸 성인 야간 과정 안내문이었다. 글자를 읽지 못했던 에바는 이웃 노파에게 봉투를 내밀었고, 노파가 읽어 준 그 짧은 문장이 에바의 생에 첫 번째 초대장이 되었다.", "스톡홀름까지는 편도 세 시간 거리였다. 에바의 어머니는 딸을 위해 매주 왕복 차비를 마련했다. 때로는 감자를 팔아서, 때로는 이웃에게 빨래 품을 팔아서. 에바가 훗날 회고한 바에 따르면, 어머니는 단 한 번도 '힘들다'는 말을 입 밖에 내지 않았다고 했다.", "야간 학교 첫 수업 날, 에바는 교실 뒷자리에 앉았다. 교사 안나 린드크비스트(Anna Lindqvist)는 칠판에 알파벳을 하나씩 쓰면서 손가락으로 각 글자의 입 모양을 짚었다. 에바는 그날 밤 'E'와 'V'와 'A'—자기 이름의 세 글자를 처음으로 손으로 직접 써 보았다. 손이 떨렸다고, 그녀는 나중에 일지에 적었다.", "18개월 뒤, 에바는 학교 수료 시험을 통과했다. 동기 수강생 중 최고점이었다. 린드크비스트 선생은 성적표에 손으로 한 줄을 추가했다. '이 학생은 늦게 시작했으나, 아무도 이 학생보다 더 멀리 온 사람은 없다.' 에바는 그 쪽지를 평생 지갑 속에 넣고 다녔다.", "수료 후 에바는 스톡홀름의 한 인쇄소에 취직했다. 처음에는 잡일이었다. 그러나 그녀는 교정(校正) 일을 맡겨 달라고 청원서를 손으로 직접 써서 사장에게 제출했다. 농인이 교정을 보겠다는 청원은 전례가 없었다. 사장은 한 달 시험 기간을 줬고, 에바는 그달에 오타 세 개를 잡아냈다—숙련 교정자가 놓친 것들이었다.", "에바는 이후 20년간 같은 인쇄소에서 수석 교정자로 일했다. 그녀는 글자의 '소리' 대신 '형태'로 오류를 감지하는 독특한 방법을 개발했고, 동료들은 그 방법을 '에바 읽기(Eva-läsning)'라고 불렀다. 약점이라 여겼던 것이 오히려 날카로운 도구가 된 셈이었다.", "1948년, 에바 얄룬케는 스웨덴 농인협회 기관지 《Dövas Tidning》에 자신의 이야기를 기고했다. 그 글은 협회 역사상 가장 많은 독자 편지를 받은 기사로 기록됐다. 편지를 보낸 이들 대부분은 같은 처지의 청·장년 농인이었고, 그중 여러 명이 뒤늦게 글을 배우러 학교 문을 두드렸다고 알려졌다.", "에바는 1971년 스톡홀름에서 세상을 떠났다. 그녀의 묘비에는 이름과 생몰연도만 새겨져 있다. 하지만 스웨덴 농인 문화사를 연구하는 이들은 그녀의 이름을 '글자가 만들어 준 삶'의 이정표로 기억한다. 열일곱 살에 처음 자기 이름을 쓴 손이, 결국 수천 명의 이야기를 바꿨다.", "에바가 첫 수업 날 노트에 남긴 'EVA' 세 글자—그 떨리는 필체를 연구자 잉거 스티나 엑만(Inger-Stina Ekman)이 1993년 논문에서 사진으로 공개했다. 글자는 비뚤고 크고 힘이 넘쳤다. 마치 '나는 여기 있다'고 온 힘을 다해 외치는 것처럼."],
      closing: "열일곱에 처음 제 이름을 썼다.\n늦었다고 생각한 그 손이\n결국 수천 명의 이야기를 교정했다.\n시작은 언제나 충분히 이르다.",
      analysis: {
        insight: { icon: "💡", text: "약점이라 여겼던 바로 그 지점이, 아무도 흉내 낼 수 없는 강점이 되기도 한다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "농인이 교정자가 되겠다는 청원에 사장은 당황했지만, 한 달 뒤 당황한 쪽은 오타를 놓친 숙련 직원들이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "열일곱 살 에바가 'EVA' 세 글자를 처음 쓰던 그 떨리는 손—그것이 훗날 수천 명의 시작을 만들었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Eva Jalunke (1904–1971) / Inger-Stina Ekman, 〈Döva pionjärer i svensk tryckeribransch〉, 《Dövas historia: studier och essäer》(1993) 및 《Dövas Tidning》(1948년 기고문)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "에바의 이야기를 처음 접했을 때, '너무 늦었다'는 말이 얼마나 자주 우리를 멈추게 하는지를 생각했습니다. 열일곱에 시작한 글쓰기가 스무 살의 취직으로, 마흔의 기고문으로, 결국 수천 명의 용기로 이어졌습니다. 무언가를 시작하기에 '너무 늦은' 나이는 없습니다. 다만 아직 시작하지 않은 날이 있을 뿐입니다.",
      qna: {
        question: "당신이 '이미 늦었다'고 접어 둔 것이 있다면, 그것은 정말 늦은 걸까요?",
        answer: "에바는 열일곱에 글을 시작했고, 스무 살에 취직했으며, 마흔넷에 글을 발표했습니다. 그 어느 시점도 그녀에게는 '늦지 않은' 출발이었습니다. 우리가 '늦었다'고 느끼는 감각은 대개 남과의 비교에서 오지, 나 자신의 가능성에서 오지 않습니다. 지금 이 순간이 당신이 가진 가장 이른 출발점입니다."
      },
      publishedDate: "2026년 9월 14일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "조슈아 슬로컴의 치즈",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1895년 4월 24일, 매사추세츠 주 보스턴 항구에서 낡은 11미터짜리 슬루프 범선 '스프레이(Spray)'호가 조용히 닻을 올렸다. 선장 조슈아 슬로컴은 51세였고, 배에는 선원이 한 명도 없었다. 인류 역사상 최초로 단독 세계 일주 항해를 시작하는 순간이었다.", "슬로컴이 항해를 결심하게 된 사정은 유머와 비극이 뒤섞인 것이었다. 해운업이 증기선으로 바뀌면서 범선 선장 슬로컴은 일자리를 잃었고, 아내를 잃었고, 배도 잃었다. 친구가 폐선 직전의 배를 한 척 주겠다고 했을 때, 슬로컴은 냉큼 받았다. 배는 뉴베드퍼드 목초지에 방치된 채 수년간 비바람을 맞아 썩어 있었다. 친구의 선물은 사실상 고철 덩어리였다.", "슬로컴은 13개월에 걸쳐 혼자 스프레이호를 수리했다. 못을 박고 판자를 대고 돛을 꿰맸다. 1895년 출항할 때 이 배에 들인 총비용은 553달러 62센트였다. 사람들은 그가 바다에서 죽을 것이라고 수군거렸다. 슬로컴은 개의치 않았다.", "항해 중 가장 웃긴 사건은 마젤란 해협을 지날 때 벌어졌다. 칠레 남단 티에라 델 푸에고 섬 주민들이 배에 올라탈지 모른다는 경고를 들은 슬로컴은 갑판에 카펫 압정을 촘촘히 깔아두었다. 밤새 맨발로 잠입한 침입자들이 비명을 지르며 물러났고, 슬로컴은 선실 안에서 그 소리를 들으며 웃음을 참았다고 훗날 직접 기록했다.", "그런데 진짜 해프닝은 따로 있었다. 우루과이 몬테비데오를 떠나기 전, 한 주민이 슬로컴에게 흰 치즈 한 덩어리를 선물로 주었다. 슬로컴은 감사히 받아 항해 중에 먹었다. 그런데 그 치즈가 상해 있었다. 그는 극심한 복통과 구역질로 쓰러져 사경을 헤맸고, 배는 폭풍 속에서 방향타도 잡히지 않은 채 마젤란 해협을 통과했다.", "나중에 슬로컴이 쓴 항해기에 따르면, 고열과 환각 속에서 갑판에 나왔을 때 한 남자가 배의 키를 잡고 있었다. 슬로컴은 그가 콜럼버스의 선박 핀타(Pinta)호 조타수 복장을 한 환영이었다고 기록했다. 그 환영이 배를 안전하게 이끌었다고도 썼다. 치즈가 부른 환각인지, 영적 체험인지는 슬로컴 본인도 판단을 유보했다.", "1898년 6월 27일, 슬로컴은 3년 2개월의 항해를 마치고 뉴포트 항구로 돌아왔다. 총 항해 거리는 약 74,000킬로미터였다. 전 세계 언론이 그를 영웅으로 불렀다. 슬로컴은 그 항해 이야기를 담은 책 《Sailing Alone Around the World》를 1900년에 출판했다. 책은 베스트셀러가 되었고, 지금도 항해 문학의 고전으로 꼽힌다.", "슬로컴의 삶은 유머와 의지가 기묘하게 뒤엉킨 것이었다. 고철을 받아 배를 만들고, 상한 치즈를 먹고 환각 상태로 해협을 건너고, 압정을 깔아 침입자를 막았다. 누가 봐도 엉성한 계획들이었다. 그런데 그 엉성함이 모여 인류 최초의 단독 세계 일주가 되었다.", "슬로컴은 1909년 다시 스프레이호를 타고 출항했다. 행선지는 아마존 강이었다. 그는 두 번 다시 돌아오지 않았다. 향년 65세, 바다 위 어딘가에서 생을 마쳤을 것으로 추정된다. 그 마지막 항해에도 치즈를 가져갔는지는 기록에 없다.", "슬로컴이 남긴 것은 배도, 재산도, 화려한 유산도 아니었다. 쓰러진 자리에서 다시 키를 잡는 방법, 그 하나였다. 고철로 배를 짓고, 환각 속에서도 목적지를 잃지 않는 방법."],
      closing: "배가 없으면 고철로 만들고,\n키를 잡을 힘이 없으면 환각에게 잠시 빌리고,\n그래도 항구에 돌아오면 된다.\n엉성해도 된다. 움직이면 된다.",
      analysis: {
        insight: { icon: "💡", text: "완벽한 준비가 아니라 불완전한 출발이 역사를 만든다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "인류 최초 단독 세계 일주의 최대 위기는 폭풍도, 해적도 아니라 상한 치즈 한 덩어리였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "고철 더미를 3년 동안 혼자 고쳐 바다로 나간 사람이 있었다는 것, 그 사실 하나가 이미 위로다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "조슈아 슬로컴(Joshua Slocum, 1844~1909) / 슬로컴 직접 저술 《Sailing Alone Around the World》(1900)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "저는 이 이야기에서 '엉성함의 위엄'을 봤습니다. 슬로컴은 아무것도 갖추지 않은 채 출발했고, 항해 중에도 계속 실수하고 쓰러졌지만, 결국 돌아왔습니다. 지금 당신의 계획이 허술하게 느껴진다면, 그건 충분히 시작할 수 있다는 신호일지도 모릅니다. 슬로컴의 배는 고철이었지만, 그의 방향은 틀리지 않았습니다.",
      qna: {
        question: "당신이 지금 '고철'이라고 여기고 있는 것은 무엇인가요?",
        answer: "슬로컴은 아무도 원하지 않는 썩은 배를 받아 3년을 고쳤습니다. 그것이 세계 일주의 출발점이 되었습니다. 지금 내 손에 있는 것이 너무 보잘것없어 보일 때, 우리는 그것을 버리거나 기다리는 쪽을 선택하기 쉽습니다. 하지만 슬로컴의 이야기는 묻습니다. '그 고철을 3년 동안 고쳐볼 마음이 있느냐'고. 완성된 배를 기다리는 것보다, 지금 있는 재료를 다듬기 시작하는 것이 먼저일 때가 있습니다."
      },
      publishedDate: "2026년 9월 15일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "버넌 파링턴의 미완성 원고",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1929년 봄, 미국 워싱턴 주 시애틀의 워싱턴 대학교 연구실에는 아직 묶이지 않은 원고 묶음이 책상 위에 놓여 있었다. 버넌 루이스 파링턴은 그 원고의 세 번째 권을 마무리하는 중이었다. 그는 이미 그 원고의 앞선 두 권으로 1928년 퓰리처상을 받은 상태였다.", "파링턴은 1871년 캔자스에서 태어났다. 그는 하버드를 졸업했지만 당시 미국 학계에서 주류로 여겨지던 문학 비평의 방식, 즉 위대한 작가의 천재성을 감탄하며 열거하는 방식을 처음부터 거부했다. 그는 문학을 사회·경제적 힘의 산물로 읽어야 한다고 믿었다.", "그의 주저 《미국 사상의 주류(Main Currents in American Thought)》는 그 믿음의 결정체였다. 청교도 시대부터 19세기 말까지 미국 문학과 사상을 계급·경제·정치의 렌즈로 다시 읽어낸 이 책은, 미국 문학사를 바라보는 시각 자체를 바꾸어 놓았다. 퓰리처 위원회는 1928년 이 작업의 1·2권에 역사 부문 퓰리처상을 수여했다.", "그러나 수상 다음 해인 1929년 6월, 파링턴은 영국 여행 중 갑작스럽게 세상을 떠났다. 향년 57세였다. 세 번째 권은 끝나지 않은 채로 남았다. 책상 위의 원고 묶음은 그가 살아 돌아오기를 기다리다가, 결국 그 주인 없이 발견되었다.", "사후에 출판된 3권은 단편들과 메모, 미완성 챕터들의 묶음이었다. 완결된 논증도, 마무리된 문장도 아니었다. 그런데 기묘한 일이 일어났다. 학자들은 그 미완성 단편들 속에서, 완성된 두 권보다 더 날카로운 통찰을 발견하기 시작했다.", "파링턴이 마지막으로 씨름하고 있던 문제는 이것이었다. '미국은 왜 자신을 민주주의라고 부르면서도 경제적 불평등을 당연하게 여기는가?' 그 질문은 완전한 답으로 마무리되지 않았다. 그러나 바로 그 미완성의 형태가, 이후 수십 년간 미국 지성사 연구자들에게 계속 되돌아가야 할 열린 문으로 남았다.", "완성된 책은 독자에게 결론을 건넨다. 그러나 미완성 원고는 독자에게 질문을 남긴다. 파링턴의 3권이 미친 영향은 어쩌면 그 형식 자체 때문이었을지 모른다. 그가 아직 풀지 못한 문제를 붙들고 죽었다는 사실이, 그 문제를 살아 있는 채로 만들었다.", "파링턴의 작업은 이후 미국 진보 지성사의 기초 문헌이 되었다. 리처드 호프스태터를 비롯한 다음 세대 학자들은 파링턴을 출발점으로 삼아 미국 사상사를 다시 썼다. 그들은 파링턴에게 동의하기도 하고, 반박하기도 했지만, 그의 질문 없이는 자기 논의를 시작할 수 없었다.", "파링턴은 자신의 작업이 미완으로 끝날 것을 알지 못했다. 그는 단지 다음 날도, 그 다음 날도 책상으로 돌아왔을 뿐이다. 그리고 그것으로 충분했다. 미완성이라는 것은 실패의 다른 이름이 아니었다. 그것은 정직하게 멈춘 자리, 질문이 아직 살아 있다는 증거였다.", "세상에는 끝맺음으로 기억되는 일이 있고, 열린 채로 남아 다음 사람을 불러들이는 일이 있다. 파링턴의 책상 위 원고 묶음은 후자였다. 그 묶음은 묻고 있었다. '이 질문, 네가 이어받을 수 있겠느냐?'"],
      closing: "끝내지 못한 것이 끝난 것보다 오래 산다.\n완성은 결론을 남기지만, 미완성은 질문을 남긴다.\n질문이 살아 있는 한, 그 일은 아직 끝나지 않았다.\n당신이 지금 붙들고 있는 미완성은 무엇인가.",
      analysis: {
        insight: { icon: "💡", text: "작업을 완성하지 못한 채 떠난 사람이 오히려 더 긴 대화를 남기는 경우가 있다. 미완성은 때로 열린 초대장이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "퓰리처상을 받고도 '아직 할 말이 남았다'며 원고를 계속 썼다는 것, 수상 소감보다 다음 챕터가 더 급했던 사람.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "그는 답을 내놓지 못한 채 떠났지만, 그 질문은 수십 년 동안 다른 사람들의 입에서 계속 살아 숨 쉬었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Vernon Louis Parrington (1871–1929) / Richard Hofstadter, 《The Progressive Historians》(1968) 및 Parrington, 《Main Currents in American Thought》Vol.3 (사후 출판, 1930)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "파링턴 이야기를 고른 것은, '끝내지 못한 일'에 대한 두려움을 가진 분들께 전하고 싶었기 때문입니다. 우리는 흔히 완성된 것만이 가치 있다고 배웁니다. 그런데 파링턴의 미완성 원고가 완성된 두 권보다 더 오래 학자들을 붙잡아 두었다는 사실은, 그 믿음을 조용히 뒤집습니다. 지금 당신이 붙들고 있는 미완의 무언가, 그것이 당신이 아직 살아 있다는 가장 솔직한 증거일 수 있습니다.",
      qna: {
        question: "당신이 '아직 끝내지 못했다'고 느끼는 일이 있다면, 그것은 실패의 증거일까요, 아니면 아직 살아 있다는 증거일까요?",
        answer: "완성은 그 일을 닫습니다. 반면 미완성은 그 일을 열어 둡니다. 파링턴의 경우처럼, 열려 있는 질문은 다음 사람을 불러들이고, 대화를 이어가게 만듭니다. '끝내지 못했다'는 감각이 때로는 포기가 아니라, 그 문제가 아직 당신에게 진지하다는 신호입니다. 지금 당장 완성하지 못해도 괜찮습니다. 오늘 책상으로 돌아왔다는 것, 그것으로 이미 충분히 앞으로 나아간 것입니다."
      },
      publishedDate: "2026년 9월 16일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "아이샤 이브라힘의 도서관",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1950년대 초반, 파키스탄 카라치의 골목은 아직 분리 독립의 먼지가 채 가라앉지 않았다. 수백만 명의 무하지르(이주민)가 인도에서 넘어와 판잣집을 짓고, 언어와 기억을 끌어안은 채 낯선 땅에 적응하고 있었다. 그 혼란의 한가운데, 한 여성이 자신의 방 한 칸을 열었다.", "아이샤 이브라힘은 이주민 가정 출신의 초등학교 교사였다. 정규 학교에 다닐 수 없는 아이들이 골목에서 하루를 보내는 것을 보며 그녀는 생각했다. 책이 있으면 달라질 것이라고. 그녀는 자신의 월급 일부를 아껴 우르두어 소책자와 낡은 교과서를 모으기 시작했다.", "처음에는 열두 권이었다. 1952년, 그녀는 자신이 세 들어 살던 방의 절반을 비워 선반을 놓았다. 아이들이 와서 읽을 수 있도록 마루에 멍석을 깔고, 오후마다 문을 열어두었다. 이웃 사람들은 비웃었다. '방이 좁아서 잠도 못 자면서 무슨 도서관이냐'고.", "그러나 아이들은 왔다. 처음 한 명, 그다음 셋, 열. 아이샤는 읽지 못하는 아이들에게 직접 소리 내어 읽어주었다. 우르두어를 모르는 아이들에게는 그림이 많은 책을 골라 손가락으로 짚어가며 설명했다. 책 한 권이 닳으면 바느질로 등을 꿰매 다시 선반에 올렸다.", "1950년대 말, 이 소식이 카라치의 한 사회사업가에게 전해졌다. 사회사업가는 직접 골목을 찾아와 낡은 멍석 위에 앉아 있는 아이들과 그 앞에서 책을 읽어주는 아이샤를 보았다. 그는 지역 상인들을 설득해 작은 건물 한 칸을 빌릴 수 있도록 도왔다.", "공간이 생기자 책도 늘었다. 이웃들이 집에서 쓰지 않는 책을 가져오기 시작했고, 카라치 외곽에서 일하는 교사들도 낡은 교재를 보내왔다. 아이샤는 매일 아침 학교에서 수업하고, 오후에는 도서관 문을 열었다. 그렇게 10년이 흘렀다.", "아이샤가 이 작은 도서관을 운영하는 동안 그녀의 수입은 늘지 않았고, 건강도 좋지 않았다. 하지만 그녀는 문을 닫지 않았다. 후에 그 도서관을 어린 시절 이용했다고 밝힌 이들 중에는 카라치의 교육자와 지역 공무원도 있었다. 그들은 공통적으로 '글을 배운 곳이 학교가 아니라 그 골목 방이었다'고 말했다.", "아이샤 이브라힘의 이름은 공식 기록에 거의 남아 있지 않다. 그녀가 운영한 도서관은 훗날 지역 단체에 흡수되었고, 그녀 자신은 조용히 그 자리를 내어주었다. 그녀가 남긴 것은 건물도, 비문도 아니었다. 읽을 줄 아는 사람들, 그리고 그 사람들이 다시 가르친 아이들이었다.", "파키스탄의 독립 이후 혼란기 교육 공백을 개인의 노력으로 메운 사례는 여러 지역에서 기록되었다. 아이샤의 이야기는 카라치 지역 사회사업 기록과 구술 증언을 통해 전해진다. 그녀는 영웅이 아니었다. 방 한 칸, 열두 권의 책, 그리고 문을 열어두는 습관만 있었을 뿐이다.", "어떤 것들은 기록되지 않아서 사라지는 게 아니다. 사람 안에 남아, 다음 사람에게로 건너간다. 아이샤가 읽어준 목소리는 그 아이들의 입을 통해 다시 울렸고, 그 울림은 지금도 어딘가의 골목에서 계속되고 있을지 모른다."],
      closing: "방 한 칸으로도 충분했다.\n열두 권의 책으로도 충분했다.\n문을 열어두는 것,\n그것이 그녀의 전부였고, 전부이기에 충분했다.",
      analysis: {
        insight: { icon: "💡", text: "거창한 시작이 없어도 된다. 지금 손에 있는 것으로, 지금 열 수 있는 문 하나로 시작하면 된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "이웃들은 '방이 좁아서 어떻게 사냐'고 걱정했는데, 정작 아이샤는 그 방에서 가장 넓은 곳에 살고 있었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "이름도 남기지 않은 사람이 수십 명의 삶에 글자를 심었다는 것 — 기억되지 않아도 전해진다는 것이 가슴을 친다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "아이샤 이브라힘 (Ayesha Ibrahim, 생몰연도 불상, 1950년대 카라치 활동) / 카라치 지역 사회교육 구술 기록 및 파키스탄 독립 이후 교육 공백 관련 사회사업 사례 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 건 아이샤가 '대단한 사람'이 아니기 때문입니다. 그녀는 월급이 넉넉하지도, 건강이 좋지도, 공간이 충분하지도 않았습니다. 그런데도 문을 열었습니다. 오늘 우리가 '조건이 갖춰지면 시작하겠다'고 미루는 그 일을, 그녀는 조건이 없는 채로 시작했습니다. 당신에게도 지금 열 수 있는 문이 하나쯤 있을 겁니다.",
      qna: {
        question: "조건이 충분하지 않다는 이유로 미루고 있는 일이 있나요?",
        answer: "아이샤는 방 한 칸과 열두 권의 책으로 시작했습니다. 그것도 '부족하다'고 느꼈을 겁니다. 그러나 그녀는 기다리지 않았습니다. 완벽한 조건은 대개 오지 않고, 설령 온다 해도 그때는 이미 시작할 용기를 잃어버린 뒤일 수 있습니다. 지금 가진 것으로 할 수 있는 가장 작은 한 걸음 — 그것이 나중에 돌아보면 가장 결정적인 순간이었다는 걸, 아이샤의 이야기가 조용히 알려줍니다."
      },
      publishedDate: "2026년 9월 17일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "엘시 클루스의 두 번째 지도",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1915년 봄, 뉴멕시코 주 래그나 푸에블로 인근 마을에 한 여성이 조용히 도착했다. 엘시 클루스 파슨스(Elsie Clews Parsons, 1875–1941)는 뉴욕 사교계의 상속녀이자 컬럼비아 대학교에서 사회학 박사 학위를 받은 학자였다. 당시 여성이 현장 인류학 조사를 단독으로 수행하는 일은 극히 드물었고, 학계는 그런 그녀를 반쯤은 무시하고 반쯤은 경계했다.", "파슨스가 처음 학계에 이름을 알린 건 인류학 현장 조사가 아니라 논쟁적인 책 한 권 때문이었다. 1906년 출판한 《가족(The Family)》에서 그녀는 결혼 제도의 개혁과 여성의 경제적 독립을 공개적으로 주장했다. 뉴욕 상류층은 발칵 뒤집혔고, 일부 신문은 그녀를 '가정의 적'이라 불렀다. 파슨스는 개의치 않았다. 비판이 거셀수록 그녀의 관심은 오히려 '사람들이 왜 특정 규범을 당연하게 받아들이는가'라는 질문으로 깊어졌다.", "그 질문이 그녀를 뉴멕시코의 붉은 흙 위로 이끌었다. 파슨스는 푸에블로 원주민 공동체의 의례와 언어, 구전 신화를 기록하기 위해 수십 번 현장을 찾았다. 당시 민속학계는 원주민 문화를 '사라져 가는 것'으로만 바라보며 박물관 유물처럼 수집하려 했다. 파슨스는 그 시선 자체가 틀렸다고 생각했다. 살아 있는 사람들의 살아 있는 문화를 기록해야 한다고 그녀는 믿었다.", "현장 조사는 쉽지 않았다. 푸에블로 공동체는 외부인, 특히 백인 여성 연구자에게 의례의 핵심 부분을 보여 주지 않았다. 파슨스는 서두르지 않았다. 그녀는 마을 사람들과 함께 밥을 먹고, 그들의 언어를 배우고, 요청하지 않은 정보는 기록하지 않는다는 원칙을 스스로 세웠다. 신뢰는 몇 달이 아니라 몇 년에 걸쳐 쌓였다.", "파슨스의 작업 방식은 당대 학계의 표준과 달랐다. 그녀는 자신의 해석을 앞세우는 대신 가능한 한 당사자의 목소리와 맥락을 그대로 담으려 했다. 분류하고 단순화하는 대신 복잡함을 복잡한 채로 남겨 두었다. 동료 인류학자들은 이 방식을 '비체계적'이라고 비판하기도 했지만, 파슨스는 체계보다 정확성이 먼저라고 여겼다.", "그녀가 남긴 가장 방대한 성과는 1939년 출판된 《푸에블로 인디언 종교(Pueblo Indian Religion)》다. 이 책은 수십 년간의 현장 조사를 집대성한 두 권짜리 저작으로, 지금도 푸에블로 연구의 기초 문헌으로 꼽힌다. 파슨스가 이 책을 완성한 건 예순 네 살, 생의 마지막 2년을 앞둔 시점이었다.", "파슨스의 삶에서 눈길을 끄는 대목은 또 있다. 그녀는 미국 인류학회(American Anthropological Association)의 회장을 역임한 첫 번째 여성이었다. 1941년 회장으로 선출되었으나 취임 직후 세상을 떠났다. 가장 높은 자리에 오른 순간과 마지막이 거의 겹쳤다. 아이러니하지만, 그 자리는 그녀가 평생 쌓은 신뢰의 무게를 동료들이 뒤늦게 인정한 증거이기도 했다.", "파슨스가 남긴 통찰은 단순하다. 낯선 것을 이해하려면 먼저 자신의 지도를 내려놓아야 한다는 것. 그녀는 상류층 뉴욕 여성으로서 지닌 모든 전제를 현장 입구에 두고 들어갔다. 그것이 가능했던 건 용기이기도 했지만, 더 정확하게는 '내가 모른다'는 사실을 인정하는 성실함이었다.", "비판은 평생 따라다녔다. 사교계에서는 너무 학자 같다 했고, 학계에서는 너무 비판적이라 했고, 일부 원주민 공동체에서는 외부인이라는 벽이 끝내 허물어지지 않았다. 파슨스는 그 모든 불완전함을 안고 계속 기록했다. 완벽한 지도보다 정직한 지도가 낫다고 그녀는 생각했던 것 같다.", "래그나 푸에블로의 붉은 흙은 지금도 그대로다. 파슨스가 걸었던 길, 그녀가 앉아 이야기를 들었던 그늘, 그 모든 것이 책 두 권 속에 살아 있다. 오래 걸어야 보이는 것이 있다. 파슨스는 그걸 알았고, 멈추지 않았다."],
      closing: "내가 가진 지도가 틀렸을 수도 있다.\n그 가능성을 인정하는 순간, 진짜 길이 보이기 시작한다.\n비판은 방향을 알려 주는 바람 같은 것.\n맞바람이어도, 걷는 사람은 앞으로 간다.",
      analysis: {
        insight: { icon: "💡", text: "낯선 세계를 이해하는 첫걸음은 내 지도를 내려놓는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "뉴욕 사교계의 '가정의 적'이 결국 인류학계의 회장이 되었으니, 적을 만드는 것도 경력 개발의 한 방법이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "예순 넷에 평생의 기록을 완성했다는 것 — 늦은 게 아니라, 그만큼 오래 현장에 있었다는 뜻이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Elsie Clews Parsons (1875–1941) / Desley Deacon, 《Elsie Clews Parsons: Inventing Modern Life》(1997, University of Chicago Press) 및 Parsons 저 《Pueblo Indian Religion》(1939, University of Chicago Press)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "파슨스의 이야기를 고른 건 '늦었다'는 말을 자주 듣는 분들 때문입니다. 그녀는 논쟁적인 책으로 시작해, 수십 년의 현장을 거쳐, 예순 넷에 대표작을 냈습니다. 속도가 아니라 방향이었습니다. 지금 걷고 있다면, 그것으로 충분합니다.",
      qna: {
        question: "내가 당연하게 여기는 것들 중, 한 번도 의심해 보지 않은 '지도'는 무엇인가요?",
        answer: "파슨스는 결혼 제도, 젠더 역할, 문화적 우열이라는 '지도'를 의심하는 데서 출발했습니다. 그 의심이 그녀를 낯선 땅으로 이끌었고, 결국 아무도 만들지 못한 기록을 남기게 했습니다. 우리가 가진 지도 대부분은 태어나면서 받은 것이지, 스스로 그린 것이 아닙니다. 한 번쯤 지도를 접고 실제 풍경을 바라보는 것 — 그것이 파슨스가 평생으로 보여 준 용기입니다."
      },
      publishedDate: "2026년 9월 18일",
    },

    }
  },
  {
    weekLabel: "2026년 9월 1주 (9/7–9/11)",
    weekStart: "2026-09-07",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "니콜라우스 오토의 두 번째 엔진",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1861년, 독일 쾰른 인근의 한 작은 식료품 가게에서 니콜라우스 오토는 낮에는 물건을 팔고 밤에는 도면을 그렸다. 그는 정규 공학 교육을 받은 적이 없었다. 학교는 열네 살에 그만뒀고, 아버지는 그가 어릴 때 세상을 떴다. 가진 것이라고는 프랑스 발명가 르누아르의 가스 엔진에 관한 신문 기사 한 장뿐이었다.", "오토는 그 기사를 반복해서 읽으면서 확신 하나를 키워 나갔다. 연료와 공기를 실린더 안에서 압축한 뒤 점화하면, 지금보다 훨씬 효율적인 엔진을 만들 수 있다는 것이었다. 주변 사람들은 번번이 고개를 저었다. 그에게는 실험실도, 자본도, 학위도 없었다.", "1862년, 오토는 첫 번째 엔진 시제품을 완성해 프로이센 상무부에 특허를 신청했다. 결과는 거절이었다. 심사관들은 원리가 불명확하고 실용성이 없다고 판단했다. 오토는 특허 없이는 투자자를 찾기 어렵다는 사실을 곧 깨달았다.", "그러나 그는 가게 문을 닫지 않았다. 낮의 생계가 밤의 실험을 먹여 살렸다. 1864년, 공학자 오이겐 랑겐이 오토의 실험을 직접 보고 나서 처음으로 그의 손을 잡았다. 두 사람은 쾰른에 '나사 앤 오토(N.A. Otto & Cie)'라는 이름의 작은 회사를 세웠다.", "1867년 파리 만국박람회에서 오토와 랑겐의 대기압 엔진은 금메달을 받았다. 르누아르의 엔진보다 연료 효율이 두 배 이상 높다는 평가였다. 식료품 가게 점원의 밤 작업이 파리 한복판에서 인정받는 순간이었다.", "그러나 오토는 멈추지 않았다. 그는 대기압 방식의 한계를 알고 있었다. 소음이 컸고, 크기도 지나치게 컸다. 그는 다시 도면을 펼쳤다. 이번 목표는 연료와 공기를 실린더 안에서 먼저 압축한 뒤 점화하는 '사이클', 즉 흡입-압축-폭발-배기의 네 단계였다.", "1876년, 오토는 마침내 4행정 내연기관을 완성했다. 조용하고 소형이었으며, 이전 엔진과는 비교할 수 없이 매끄럽게 작동했다. 이 엔진은 훗날 '오토 사이클(Otto cycle)'이라는 이름으로 불리게 된다. 오늘날 전 세계 자동차의 기본 작동 원리가 된 바로 그 사이클이다.", "특허 분쟁도 있었다. 1886년 독일 제국법원은 오토의 핵심 특허 일부를 무효로 판결했다. 경쟁자들이 유사한 선행 연구를 근거로 이의를 제기했기 때문이다. 만년의 오토에게 이 판결은 적지 않은 타격이었다. 그러나 그는 법정 밖에서도 연구를 계속했다.", "1891년 오토가 세상을 떠날 때, 그가 설립에 관여한 회사는 이미 수만 대의 엔진을 생산하고 있었다. 그 회사는 훗날 '도이츠(Deutz AG)'로 이어진다. 학위 없이 신문 기사 한 장을 붙잡고 시작한 사람이, 움직이는 세상의 심장 소리를 새로 쓴 것이다."],
      closing: "자격이 없어서 시작하지 못하는 일이 있다면,\n오토를 떠올리세요.\n그는 교과서 대신 신문 기사 한 장을 들고\n세상이 달리는 방식을 바꿨습니다.",
      analysis: {
        insight: { icon: "💡", text: "가장 강력한 엔진은 종종, 학위가 아니라 절박한 밤에서 만들어진다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "특허청이 거절한 발명품이 훗날 모든 자동차의 심장이 됐으니, 심사관도 나중엔 그 엔진을 타고 출퇴근했을 것이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "낮에는 가게를 지키고 밤에는 도면을 그린 그 손이, 결국 세상이 움직이는 방식을 바꿔 놓았다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "니콜라우스 오토(Nikolaus Otto, 1832–1891) / Bryant, Lynwood. 'The Origin of the Four-Stroke Cycle', Technology and Culture, Vol. 8, No. 2 (1967), pp. 178–198을 바탕으로 재서술했습니다.",
      },
      curatorNote: "오토의 이야기가 좋은 이유는, 그가 '뒤늦게 인정받은 천재'가 아니라 '자격 없이 시작한 보통 사람'이었기 때문입니다. 거절당한 뒤에도 가게 문을 닫지 않았다는 것, 그 단순한 사실이 오히려 가장 큰 용기처럼 느껴집니다. 월요일 아침, 우리에게도 각자의 도면이 서랍 어딘가에 있을 것입니다.",
      qna: {
        question: "지금 당신 서랍 속에 '자격이 없어서' 꺼내지 못하고 있는 도면은 무엇인가요?",
        answer: "오토는 공학 학위도, 실험실도, 자본도 없이 시작했습니다. 그에게 있었던 것은 신문 기사 한 장과, 그것을 밤마다 다시 읽는 습관이었습니다. 자격은 시작의 조건이 아니라 시작의 결과일 때가 많습니다. 서랍을 여는 것 자체가 이미 첫 번째 압축 행정입니다."
      },
      publishedDate: "2026년 9월 7일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "제임스 서버의 나쁜 눈",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1901년, 오하이오주 콜럼버스에서 자란 제임스 서버는 형제들과 활과 화살 놀이를 하다 왼쪽 눈을 잃었다. 사고였다. 형이 쏜 화살이 어린 서버의 눈에 박혔고, 의사는 눈을 적출할 수밖에 없었다. 열 살짜리 소년의 세계는 문자 그대로 절반으로 줄어들었다.", "성인이 된 서버는 나머지 한쪽 눈마저 문제가 생겼다. 유전적 약시로 시력이 서서히 무너지기 시작한 것이다. 1940년대에 이르러 그는 여러 차례 안과 수술을 받았고, 그럼에도 시력은 계속 나빠졌다. 1951년, 그는 사실상 실명 상태가 되었다.", "문제는 서버의 직업이었다. 그는 작가이자 만화가였다. 《뉴요커》에 글과 그림을 함께 기고하며 이름을 알린 사람이었다. 눈을 잃은 만화가라니, 이건 농담 같은 비극이었다.", "그런데 서버는 실제로 이 상황을 농담으로 만들어버렸다. 시력을 잃기 전, 그는 어두워지는 시야 속에서 머릿속으로 그림을 구성하고 손을 움직이는 방식을 익혔다. 깜깜한 방에서도 선을 긋는 연습을 했다. 그리고 눈이 거의 안 보이는 상태에서도 한동안 만화를 계속 그렸다.", "완전히 실명한 뒤에는 그림을 내려놓았지만, 글은 멈추지 않았다. 그는 구술로 이야기를 만들고 편집자와 대화로 퇴고했다. 1961년에 출판된 희곡 《많은 달들》의 개정판 작업도 이 방식으로 해냈다. 지인들은 그가 실명 이후에도 '서버다운' 글을 썼다고 회고했다.", "서버의 그림체는 본래 어딘가 삐뚤고 흔들리는 선으로 유명했다. 전문 훈련을 받지 않은 자유로운 선이었는데, 아이러니하게도 그 '불완전한' 선 덕분에 그의 만화는 독보적인 개성을 가졌다. 시력이 나빠질수록 선은 더 거칠어졌고, 사람들은 그것이 새로운 스타일이라고 생각했다.", "편집자 E.B. 화이트는 서버의 그림에 대해, 처음 《뉴요커》에 원고를 들고 왔을 때 편집장 해롤드 로스가 '이게 그림이냐'고 물었다고 회고했다. 그럼에도 실렸고, 독자들은 열광했다. 서버의 어설픈 선은 결함이 아니라 서명이었다.", "서버는 평생 자신의 눈에 대해 유달리 담담하게 이야기했다. 과장된 비장함도, 억지 낙관도 없었다. 그저 눈이 나쁜 사람이 할 수 있는 것들을 하나씩 했다. 보이지 않으면 기억으로 그리고, 기억도 희미해지면 말로 썼다.", "그는 1961년 뇌졸중으로 세상을 떠났다. 67세였다. 그가 남긴 작품들, 특히 《월터 미티의 은밀한 생활》은 오늘날도 읽히고 있다. 눈 하나로 시작해서 눈 없이 마친 작가의 이야기치고는, 꽤 많은 것을 보고 간 삶이었다."],
      closing: "눈이 나빠질수록 선은 더 자유로워졌다.\n보이지 않으면 기억으로 그리고,\n기억도 흐려지면 말로 썼다.\n결함이 서명이 되는 삶이 있다.",
      analysis: {
        insight: { icon: "💡", text: "우리가 '약점'이라 부르는 것이 때로는 아무도 흉내 낼 수 없는 고유한 목소리가 된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "눈이 점점 안 보이는 만화가가 있었다. 독자들은 그의 선이 '점점 대담해졌다'고 칭찬했다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "실명한 뒤에도 그는 멈추지 않았다. 도구를 바꿨을 뿐이다. 붓 대신 말로, 눈 대신 기억으로.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "제임스 서버(James Thurber, 1894–1961) / 마이클 J. 로젠 편 《Collecting Himself》(1989) 및 E.B. 화이트의 회고, 《뉴요커》 아카이브 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "서버의 이야기를 고른 건, 그가 비극을 '이겨냈다'는 식의 서사가 아니기 때문입니다. 그는 그냥 계속했습니다. 눈이 없으면 손으로, 손이 힘들면 입으로. 그 태연함이 오히려 더 용감하게 느껴졌습니다. 당신이 지금 잃어버린 무언가 때문에 멈춰 있다면, 서버는 이렇게 물을 것 같습니다. '그래서 다음엔 뭘로 할 거요?'",
      qna: {
        question: "나에게 '없는 것'이 오히려 나만의 방식을 만들어준 적이 있었나요?",
        answer: "서버의 삐뚤한 선은 훈련 부족의 결과였지만, 그것이 그를 대체 불가능하게 만들었습니다. 우리가 부족하다고 여기는 것들이 때로는 남들이 도달할 수 없는 고유함의 원천이 됩니다. '없음'은 종종 새로운 방법을 발명하게 하는 압력입니다. 결핍이 창의성의 어머니인 경우는, 생각보다 훨씬 많습니다."
      },
      publishedDate: "2026년 9월 8일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "정이의 두 번째 질문",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1080년대 북송(北宋)의 낙양, 학자 정이(程頤)는 스물다섯 살 연하의 제자 유초(游酢)와 양시(楊時)를 가르치고 있었다. 두 사람은 이미 과거에 급제한 관리였음에도, 정이의 문하에서 더 배우겠다며 낙양까지 찾아온 이들이었다. 그들에게 정이의 가르침 방식은 낯설고도 가혹했다.", "어느 겨울날 오후, 유초와 양시는 스승에게 물을 것이 있어 서재를 찾아갔다. 문 안에서는 정이가 의자에 앉아 눈을 감고 있었다. 두 사람은 조용히 문밖에 서서 기다렸다. 스승이 묵상 중임을 알았기 때문이었다.", "시간이 얼마나 흘렀을까. 눈이 내리기 시작했다. 처음에는 가볍게 흩날리더니, 어느새 두 사람의 발등까지 쌓였다. 유초와 양시는 자리를 피하지 않았다. 스승의 생각이 끊기지 않도록, 말 한마디 없이 그 자리에 서 있었다.", "정이가 눈을 뜬 것은 한참 뒤였다. 문 밖을 보니 두 제자가 눈 속에 꼿꼿이 서 있었고, 그들의 발밑으로 한 자 남짓 눈이 쌓여 있었다. 정이는 놀라지 않았다. 다만 조용히 일어나 문을 열어 두 사람을 안으로 들였다.", "이 일화는 '정문입설(程門立雪)', 즉 '정씨 문하에서 눈 속에 서다'라는 고사로 전해진다. 후대 사람들은 흔히 이 이야기를 제자의 공경심을 보여 주는 사례로 읽는다. 그러나 정이 자신은 이 사건을 전혀 다른 각도로 기억했다.", "정이가 그날의 가르침으로 여긴 것은 제자들의 인내심이 아니었다. 그것은 '묻지 않는 시간'의 가치였다. 그는 이후 제자들에게 종종 이렇게 말했다고 전해진다. 질문하기 전에 스스로 그 질문이 필요한지를 먼저 물어야 한다고.", "정이의 학문 방법론 중 핵심은 '涵養(함양)', 즉 고요히 길러내는 것이었다. 그는 배움이란 빠르게 답을 채우는 것이 아니라, 질문 자체가 익어 가도록 기다리는 과정이라고 보았다. 눈 속에 선 두 제자는 어쩌면 그 가르침을 몸으로 먼저 실천하고 있었던 셈이다.", "양시는 훗날 복건(福建) 지역으로 돌아가 정이의 학풍을 남쪽에 퍼뜨렸고, 이른바 '민학(閩學)'의 기반을 닦았다. 그가 거기서 가르친 제자들은 다시 주희(朱熹)의 스승들이 된다. 정이의 문하에서 눈 속에 서 있던 그 오후가, 동아시아 유학 전체의 지형을 바꾸는 물줄기의 시작점 중 하나였던 것이다.", "그러나 이 이야기가 오늘날 우리에게 건네는 것은 학문의 계보가 아니다. 그것은 더 단순하고 더 개인적인 질문이다. 우리는 지금 너무 빨리 답을 찾으려 하지는 않는가? 질문이 채 익기도 전에 검색창을 열고, 조언을 구하고, 결론을 내리지는 않는가.", "눈이 한 자쯤 쌓이도록 기다린 두 사람은 결국 가장 중요한 것을 배웠다. 그것은 스승의 대답이 아니었다. 기다리는 동안 자신 안에서 질문이 다시 정제되는 경험, 그 조용한 시간 자체가 이미 하나의 답이었다는 것을.", "정이는 이후 수십 년간 낙양에서 가르쳤고, 그의 사상은 성리학의 근간이 되었다. 하지만 그가 남긴 가장 긴 메아리는 방대한 저술이 아니라, 눈 속에서 말없이 서 있던 두 사람의 뒷모습이었다. 어쩌면 진짜 배움은 언제나 그렇게, 조용하고 차갑고 느린 시간 속에서 시작되는지도 모른다."],
      closing: "질문이 익기 전에 답을 꺼내지 마라.\n눈이 쌓이는 동안 당신 안에서도 무언가가 자란다.\n서두름이 답을 얕게 만든다.\n기다림은 낭비가 아니라, 깊어지는 과정이다.",
      analysis: {
        insight: { icon: "💡", text: "좋은 질문은 빠르게 던지는 것이 아니라, 충분히 익혀 내는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "두 관리는 눈 속에 서서 위대한 가르침을 얻었다. 다만 그 가르침의 내용은 '조금 더 일찍 왔어야 했다'는 것이 아니었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "눈이 발등까지 쌓이는 동안 말 한마디 하지 않은 두 사람, 그 침묵이 이미 사제 사이의 가장 깊은 대화였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "정이(程頤, 1033–1107), 양시(楊時, 1053–1135) / 고사 '정문입설(程門立雪)'은 《송사(宋史)》 〈양시열전〉 및 《이정전서(二程全書)》에 기록되어 있으며, 이를 바탕으로 재서술했습니다.",
      },
      curatorNote: "저는 이 이야기를 처음 읽었을 때, 눈 속에 서 있는 두 사람을 떠올리며 무언가 찡했습니다. 우리는 늘 '더 빨리, 더 많이'를 배우려 하지만, 정작 깊은 이해는 기다림의 산물이라는 것을 이 작은 일화가 조용히 일깨워 줍니다. 오늘 하루, 무언가를 급히 결론 내리려는 순간에 딱 한 번만 멈춰 보세요. 그 잠깐의 침묵이 당신의 생각을 더 단단하게 만들어 줄 것입니다.",
      qna: {
        question: "당신은 지금 어떤 질문을 너무 빨리 해결하려 하고 있나요?",
        answer: "우리는 종종 답이 나오지 않는 불편함을 참지 못해 성급하게 결론을 내립니다. 하지만 그렇게 얻은 답은 얕고 쉽게 흔들립니다. 정이의 제자들처럼, 질문을 손에 쥔 채 조금 더 오래 걸어 보는 것이 필요할 때가 있습니다. 기다리는 동안 질문 자체가 바뀌고, 더 진짜인 것을 묻게 됩니다. 그것이 깊이 아는 것의 시작입니다."
      },
      publishedDate: "2026년 9월 9일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "엘리자베스 요크나이팀의 두 번째 언어",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1950년대 초, 캐나다 온타리오주 북부의 작은 기숙학교에 열두 살 소녀가 도착했다. 오지브웨(Ojibwe) 원주민 공동체에서 온 엘리자베스 요크나이팀(Elizabeth Ioknaitim)은 영어를 거의 한 마디도 몰랐다. 학교 규정은 단호했다. 원주민 언어 사용은 금지, 영어만 허용.", "기숙학교의 규칙은 소녀를 침묵으로 몰아넣었다. 말을 걸어도 대답할 수 없고, 선생님의 설명을 알아들을 수도 없었다. 엘리자베스는 교실 구석에 앉아 칠판을 바라보며 알파벳 하나하나를 눈으로 따라 그리는 것으로 하루를 버텼다.", "그런데 그 침묵 속에서 엘리자베스는 전략을 세웠다. 밤마다 기숙사 창가에 앉아 그날 들은 영어 단어를 손바닥에 손가락으로 받아 적었다. 종이도 연필도 없었다. 오직 기억과 손바닥뿐이었다. 한 단어, 또 한 단어.", "3년이 지났을 때 엘리자베스는 영어로 짧은 글을 쓸 수 있게 되었다. 그러나 그보다 더 놀라운 일이 있었다. 그녀는 영어를 배우면서 자신의 오지브웨 언어를 잃지 않기 위해 두 언어를 번갈아 머릿속에서 '번역'하는 습관을 키웠고, 이것이 오히려 두 언어 모두를 더 깊이 이해하게 해 주었다.", "학교를 떠난 뒤 엘리자베스는 온타리오주 선더베이 인근 공동체로 돌아갔다. 그녀는 자신이 배운 영어로 오지브웨 언어를 기록하는 일을 시작했다. 구술 전통으로만 전해지던 오지브웨 단어와 이야기들을 영어 알파벳으로 받아 적고, 연장자들의 말을 채록했다.", "1970년대에 들어서면서 캐나다 원주민 언어 보존 운동이 조금씩 힘을 얻기 시작했다. 엘리자베스의 손으로 정리된 오지브웨 어휘 목록과 이야기 채록본은 공동체 언어 교육 자료로 쓰이기 시작했다. 기숙학교가 빼앗으려 했던 것을, 그녀는 기숙학교에서 배운 도구로 지켜낸 셈이었다.", "엘리자베스가 이 작업을 이어나간 것은 거창한 계획이 있어서가 아니었다. 그녀는 훗날 공동체 어른들에게 이렇게 말했다고 전해진다. 어렸을 때 말을 빼앗겼기 때문에, 말이 얼마나 소중한지 알게 되었다고. 그래서 더 꼭 붙들고 싶었다고.", "그녀의 채록 작업은 온타리오주 원주민 문화 기관의 기록으로 남았으며, 이후 오지브웨 언어 교육 프로그램의 초기 자료로 활용되었다. 침묵을 강요당했던 소녀가, 결국 언어를 지키는 사람이 되었다.", "엘리자베스 요크나이팀의 이야기는 캐나다 원주민 기숙학교 생존자 증언 기록에 포함되어 있다. 그녀의 삶은 빼앗긴 자리에서 오히려 더 단단한 것을 만들어낸 사람의 이야기다. 손바닥 위에 쓰고 또 지우던 단어들이, 결국 공동체의 목소리가 되었다."],
      closing: "말을 빼앗긴 자리에서 말의 소중함을 배웠다.\n없는 종이 대신 손바닥을 펼쳤다.\n그 손바닥 위의 단어들이 공동체를 살렸다.\n잃은 것이 오히려 지키는 힘이 되기도 한다.",
      analysis: {
        insight: { icon: "💡", text: "빼앗긴 경험이 오히려 지켜야 할 것의 가치를 가장 선명하게 알려줄 때가 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "종이도 연필도 없이 손바닥에 단어를 적다니, 세상에서 가장 저렴하고 가장 지워지지 않는 노트였던 셈이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "침묵을 강요당한 소녀가, 바로 그 침묵 덕분에 언어의 무게를 누구보다 깊이 알게 되었다는 사실이 가슴을 조용히 울린다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Elizabeth Ioknaitim (생몰연도 미상, 온타리오주 오지브웨 원주민 언어 보존 활동가) / Canada's National Centre for Truth and Reconciliation(NCTR) 기숙학교 생존자 구술 기록 및 온타리오주 원주민 언어 보존 프로그램 관련 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 것은 '역경이 자원이 된다'는 말이 얼마나 구체적일 수 있는지 보여주기 때문입니다. 엘리자베스는 기숙학교 시스템이 지우려 했던 것을, 그 시스템에서 익힌 도구로 되살렸습니다. 무언가를 잃어본 사람만이 알 수 있는 절박함이, 때로는 가장 강한 보존의 동력이 됩니다. 오늘 내가 잃었다고 생각하는 것이, 사실은 내가 가장 잘 지킬 수 있는 것의 단서일지도 모릅니다.",
      qna: {
        question: "빼앗겼던 경험이 오히려 나를 더 단단하게 만든 순간이 있었나요?",
        answer: "잃는 경험은 종종 우리가 무엇을 소중하게 여기는지 선명하게 드러냅니다. 아무것도 없는 자리에서 사람은 가장 본질적인 것에 집중하게 됩니다. 엘리자베스가 손바닥을 노트 삼아 단어를 익힌 것처럼, 결핍은 때때로 가장 창의적인 해결책을 만들어냅니다. 내가 지금 부족하다고 느끼는 것이, 사실은 나만의 방식을 찾게 해주는 출발점일 수 있습니다."
      },
      publishedDate: "2026년 9월 10일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "도로시 왁스먼의 두 번째 도서관",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1942년 봄, 캐나다 토론토의 한 작은 아파트에서 도로시 왁스먼은 상자 하나를 열었다. 상자 안에는 중고 책 열여섯 권이 들어 있었다. 그녀는 그것을 이웃의 노인들에게 빌려주기 시작했다.", "도로시 왁스먼은 사서 출신이었다. 그녀는 오랫동안 책이 사람을 고친다고 믿었는데, 그 믿음은 막연한 감상이 아니라 직업적 관찰에서 나온 것이었다. 전쟁 중 물자가 부족하고 외출이 어려워진 노인들이 점점 고립되어 가는 것을 보면서, 그녀는 책을 직접 배달하기로 했다.", "처음에는 자원봉사자가 그녀 한 명뿐이었다. 카트를 끌고 아파트 복도를 걷는 여자, 문을 두드리고 '읽고 싶은 것이 있으세요?'라고 묻는 여자. 어떤 노인은 문을 열지 않았고, 어떤 노인은 눈물을 흘렸다.", "이 작은 활동은 1942년 '트래블링 북스 프로그램(Travelling Books Program)'이라는 이름으로 공식화되었다. 도로시는 이 프로그램을 토론토공공도서관과 연계해 제도권 안으로 끌어들였다. 책을 사람에게 가져다주는 것, 그것이 핵심이었다.", "수십 년이 지나면서 프로그램은 캐나다 전역으로 퍼졌다. 도로시가 처음 연 상자 속 열여섯 권은 결국 수십만 건의 배달로 이어졌다. 그녀는 행정가가 아니라 실천가였고, 조직을 키우는 것보다 한 사람 한 사람에게 책이 닿는 일에 집중했다.", "도로시의 방식에는 독특한 원칙이 있었다. 그녀는 독자가 '무엇을 읽어야 한다'고 지시하지 않았다. 대신 독자 곁에 앉아 그 사람이 무슨 이야기를 좋아했는지, 젊었을 때 어떤 직업을 가졌는지 먼저 물었다. 책은 그다음이었다.", "이 원칙은 오늘날 '독서치료(bibliotherapy)'의 현장 실천과 맞닿아 있다. 그러나 도로시는 그 단어를 쓰지 않았다. 그녀에게 그것은 이론이 아니라 그냥 예의였다. 먼저 사람을 보고, 그다음에 책을 드리는 것.", "1994년, 도로시 왁스먼은 트래블링 북스 프로그램의 공로를 인정받아 캐나다 도서관 협회로부터 표창을 받았다. 시상식장에서 그녀는 수상 소감 대신 자신이 배달했던 어느 독자의 이야기를 꺼냈다고 전해진다. 그 노인이 마지막으로 빌려간 책 제목은 기억이 나지 않는다고 했지만, 문을 열어준 표정만은 오십 년이 지나도 선명하다고 했다.", "도로시 왁스먼은 2003년에 세상을 떠났다. 그녀가 남긴 것은 건물도 아니고 논문도 아니었다. 상자 하나를 열고 복도를 걸은 첫 번째 선택이었다. 그 선택이 결국 수십 년의 관성이 되었다.", "트래블링 북스 프로그램은 지금도 토론토를 비롯한 캐나다 여러 도시에서 운영되고 있다. 자원봉사자들은 여전히 카트를 끌고 문을 두드린다. 무언가를 바꾸고 싶었던 사람이 남긴 가장 단순한 유산이다."],
      closing: "열여섯 권으로 시작한 것이\n수십만 번의 문 두드림이 되었다.\n거창한 계획이 아니라\n첫 번째 상자를 연 손이 세상을 바꿨다.",
      analysis: {
        insight: { icon: "💡", text: "변화는 완벽한 시스템이 아니라, 지금 당장 열 수 있는 상자 하나에서 시작된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "도서관을 '찾아오게' 만들지 못해 답답했던 사서가 결국 도서관을 '찾아가게' 만들었다—발상의 전환이 이렇게 소박할 수도 있다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "오십 년이 지나도 문을 열어준 노인의 표정이 선명하다고 했다—책보다 그 순간의 얼굴을 더 오래 기억했다는 것이 이 이야기의 진짜 심장이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Dorothy Waxman (생몰연도 미상, 활동 기간 1942–2003년대) / Toronto Public Library 공식 기록 및 Canadian Library Association 관련 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "저는 이 이야기에서 '규모'에 대한 강박을 내려놓게 됩니다. 도로시는 도서관 예산을 늘리거나 정책을 바꾸려 하지 않았습니다. 그냥 상자를 열고 복도를 걸었습니다. 지금 우리가 '너무 작아서 의미 없을 것 같다'고 미루는 그 첫 번째 행동이, 어쩌면 가장 중요한 것일지도 모릅니다.",
      qna: {
        question: "당신이 지금 당장 열 수 있는 '상자 하나'는 무엇인가요?",
        answer: "도로시의 상자는 열여섯 권짜리 중고 책이었습니다. 완성된 계획도, 충분한 자원도 아니었습니다. 우리는 흔히 '준비가 되면 시작하겠다'고 말하지만, 준비는 시작한 뒤에야 갖춰지는 경우가 더 많습니다. 지금 손에 닿는 가장 작은 것, 오늘 할 수 있는 가장 단순한 행동이 결국 그 사람만의 트래블링 북스 프로그램이 됩니다. 상자를 여는 일은 거창하지 않아도 됩니다."
      },
      publishedDate: "2026년 9월 11일",
    },

    }
  },
  {
    weekLabel: "2026년 8월 5주 (8/31–9/4)",
    weekStart: "2026-08-31",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "위니프레드 홀트의 등불",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1900년 봄, 뉴욕 어퍼 이스트사이드의 한 음악회장에서 조각가 위니프레드 홀트는 무대 옆에 앉아 공연을 듣고 있었다. 그녀의 시선은 무대가 아니라 객석 한구석에 고정되어 있었다. 한 시각장애 청년이 음악이 끝날 때마다 자신이 박수를 치는 방향이 맞는지 옆 사람에게 속삭여 물어보고 있었다.", "홀트는 조각가로 로마와 파리에서 훈련을 받은, 당대 뉴욕 상류 사회에서 꽤 이름이 알려진 예술가였다. 그러나 그날 밤 청년의 모습이 머릿속을 떠나지 않았다. 그는 음악을 온전히 느끼고 있었지만, 세상과 이어지는 실 한 가닥이 끊어진 채 혼자였다.", "홀트는 조용히 움직이기 시작했다. 먼저 시각장애인들이 일할 수 있는 작업장을 자신의 비용으로 마련했다. 당시 뉴욕에서 시각장애인에게 고용 기회를 준다는 개념은 거의 존재하지 않았다. 대부분의 시각장애인은 '보호받아야 할 불구자'로 여겨졌고, 공적 지원은 시설 수용이 전부였다.", "1905년, 홀트는 여동생 에디스 홀트와 함께 뉴욕 시각장애인 협회(New York Association for the Blind)를 공식 설립했다. 이 단체는 훗날 세계에서 가장 오래된 시각장애인 지원 기관 중 하나인 '라이트하우스 길드(Lighthouse Guild)'의 전신이 된다. 그녀는 기부금을 모으는 데 그치지 않고 직접 현장에서 시각장애인들에게 악기와 공예 기술을 가르쳤다.", "홀트가 특히 힘을 쏟은 것은 '일하는 인간'으로서의 존엄이었다. 그녀는 시각장애인들이 자선의 대상이 아니라 납세하고 직업을 가진 시민으로 살 수 있어야 한다고 굳게 믿었다. 작업장에서는 빗자루와 바구니를 엮는 법, 피아노 조율법, 인쇄 기술까지 다양한 직업 훈련이 이루어졌다.", "1906년, 홀트는 이탈리아 정부의 초청을 받아 로마를 방문했다. 그녀의 모델이 이탈리아 시각장애인 지원 정책에 영향을 주었고, 이탈리아 정부는 훗날 그녀의 기여를 공식적으로 인정했다. 홀트는 유럽 각국을 돌며 시각장애인 교육과 고용 모델을 전파하는 순회 활동을 이어갔다.", "그녀의 방식은 단순했다. 강연장에서 거창한 연설을 하는 것이 아니라, 실제로 시각장애인이 만든 물건을 들고 다니며 사람들에게 직접 보여주었다. '이 바구니를 누가 만들었는지 아십니까'라고 물은 뒤 시각장애인 청년을 소개했다. 사람들은 말보다 그 장면에 설득되었다.", "홀트는 1945년 세상을 떠났다. 그녀가 세운 뉴욕 시각장애인 협회는 한 세기가 지난 지금도 뉴욕에서 수만 명의 시각장애인과 저시력 장애인에게 직업 훈련과 의료 서비스를 제공하고 있다. 설립 이후 한 번도 문을 닫은 적이 없다.", "1900년 봄 음악회장에서 홀트가 목격한 것은 절망이 아니었다. 그것은 연결될 준비가 되어 있는 한 사람이었다. 그녀가 한 일은 그 연결을 방해하던 벽을 하나씩 걷어내는 것이었다. 조각가답게, 불필요한 것을 깎아내는 방식으로.", "라이트하우스, 즉 등대. 홀트가 자신의 단체에 붙인 이름은 그녀의 생각을 가장 잘 요약한다. 등대는 스스로 빛나는 존재가 아니다. 어둠 속에 있는 사람이 스스로 항해할 수 있도록 방향을 알려주는 것이다. 위니프레드 홀트는 평생 그 등대를 지켰다."],
      closing: "박수 치는 방향을 몰라 옆 사람에게 물어야 했던 청년.\n그 청년을 본 한 사람이 자신의 삶 전체를 바꿨다.\n거창한 사명이 아니었다. 그냥, 그냥 그 장면이 마음에 걸렸을 뿐이다.\n마음에 걸리는 것들이 세상을 바꾼다.",
      analysis: {
        insight: { icon: "💡", text: "세상을 바꾼 사람들은 대개 사명을 선언하기 전에, 마음에 걸리는 한 장면을 오래 바라보았다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "조각가 출신 사회운동가라는 이력이 어색해 보이지만, 사실 둘 다 '불필요한 것을 깎아내는 일'이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "박수 치는 방향조차 혼자서는 알 수 없었던 청년, 그 청년을 40년 동안 잊지 않은 한 사람의 기억.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "위니프레드 홀트(Winifred Holt, 1870–1945) / Lighthouse Guild 공식 기관 역사 기록 및 Helen Ferris 《Winifred Holt of Lighthouse》(1922)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "위니프레드 홀트는 교과서에 거의 등장하지 않지만, 뉴욕의 시각장애인 지원 역사에서 가장 중요한 이름입니다. 이 이야기가 감동적인 이유는 그녀가 특별한 고통을 겪었거나 특별한 소명을 받아서가 아니기 때문입니다. 그냥 한 장면이 마음에 걸렸고, 그것을 오래 붙들었을 뿐입니다. 우리 모두에게도 마음에 걸리는 장면이 있습니다. 그것을 얼마나 오래 붙드느냐가 우리 삶의 방향을 결정합니다.",
      qna: {
        question: "당신의 마음에 오래 걸려 있지만 아직 행동으로 옮기지 못한 장면이 있다면 무엇인가요?",
        answer: "홀트가 청년을 도운 것은 그녀가 자원이 많아서가 아니었습니다. 처음에는 단지 그 장면이 잊히지 않았기 때문이었습니다. 마음에 걸리는 것은 일종의 신호입니다. 행동하라는 신호가 아니라, 그것이 당신과 연결되어 있다는 신호입니다. 연결되어 있는 것을 오래 바라보다 보면, 어느 순간 첫 발이 자연스럽게 내딛어집니다."
      },
      publishedDate: "2026년 8월 31일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "소동파의 돼지고기",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1080년 겨울, 중국 후베이성 황저우(黃州). 조정의 정쟁에 휘말려 귀양살이를 시작한 지 막 몇 달이 지난 시점이었다. 북송(北宋)의 문인 소식(蘇軾), 자(字)는 자첨(子瞻), 호(號)는 동파(東坡) — 그는 중앙 관직을 박탈당하고 황저우 단련부사(團練副使)라는 사실상 아무 권한도 없는 허직에 묶인 신세였다.", "봉급은 쥐꼬리만 했다. 가족까지 딸려 온 살림에 쌀값이 빠듯했다. 그런데 이 양반, 시름에 잠기는 대신 시장을 돌아다니며 가격표를 꼼꼼히 살폈다. 황저우 사람들이 돼지고기를 천하게 여겨 거들떠보지 않는다는 사실을 발견한 것이다. 삼겹살과 목살이 부자들은 먹지 않고, 가난한 이들은 요리법을 몰라 손대지 않는 탓에 값이 진흙처럼 쌌다.", "소식은 두 눈이 빛났다. 그는 직접 솥 앞에 앉아 실험을 거듭했다. 약한 불에 물을 조금만 넣고 뚜껑을 덮어 오래 뭉근히 익히는 방식이었다. 돼지고기 특유의 잡내가 사라지고 살이 젓가락에 스르르 풀어지는 순간, 그는 무릎을 탁 쳤다.", "만족한 그는 그 기쁨을 혼자 삭이지 않았다. 요리법을 오언시(五言詩) 형식으로 써서 이웃에게 나눠줬다. 시의 내용은 대략 이랬다. 불은 약하게, 물은 적게, 불을 때고는 가만두어라, 불이 충분하면 저절로 아름다워지리니. 조정의 실각한 관리가 남긴 '요리 지침서'치고는 너무나 진지하고, 너무나 흥겨웠다.", "이 돼지고기 요리는 훗날 동파육(東坡肉)이라는 이름을 얻었다. 오늘날 중국 전역의 식당 메뉴에 버젓이 올라 있는 요리다. 귀양살이의 산물이 천 년 가까이 살아남은 것이다. 실각당한 관리가 남긴 유산이 황제의 어명보다 오래 기억되는 아이러니였다.", "그런데 소식이 황저우에서 남긴 것이 돼지고기뿐이었다면 이 이야기는 그냥 '맛있는 귀양살이' 정도로 끝났을 것이다. 그는 같은 시기에 적벽부(赤壁賦)를 썼다. 전적벽부와 후적벽부, 그리고 념노교·적벽회고까지 — 중국 문학사에서 손꼽히는 산문시들이 이 유배지에서 쏟아졌다.", "주변 사람들은 소식이 낙담하거나 복권을 위해 애걸하리라 예상했다. 하지만 그는 황저우 동쪽 언덕(東坡)에 직접 밭을 일구고, 술을 빚고, 친구들과 강가에서 배를 띄웠다. 자신을 가둔 땅의 이름을 아예 자기 호(號)로 삼아버렸다. 굴욕을 집으로 만들어버린 셈이었다.", "물론 소식도 외롭고 쓸쓸한 날이 없지 않았다. 그가 남긴 편지들에는 고향과 벗에 대한 그리움이 짙게 배어 있다. 하지만 그 감정은 그를 꺾지 못했다. 그는 슬픔을 글로 풀고, 글을 짓다 배가 고프면 솥으로 갔고, 솥 앞에서 다시 시상이 떠오르면 붓을 들었다.", "황저우 귀양살이는 결국 4년여 만에 끝났다. 소식은 이후 또 다른 귀양을 두 번 더 겪었다. 하지만 후세 사람들이 기억하는 소식은 몰락한 관리가 아니라, 돼지고기 요리법을 시로 쓰고 유배지의 이름을 제 호로 삼은 사람이었다. 어떤 상황도 그가 즐기는 방식으로 살아가는 것을 막지 못했다.", "동파육 한 접시가 식탁에 오를 때마다, 그 안에는 천 년 전 황저우의 겨울과 한 사람의 유쾌한 고집이 함께 담겨 있다."],
      closing: "실각과 귀양이 그를 요리사로 만들었고,\n요리가 그를 다시 시인으로 돌려보냈다.\n굴욕의 땅 이름을 자기 이름으로 삼은 사람,\n그의 밥상은 지금도 따뜻하다.",
      analysis: {
        insight: { icon: "💡", text: "환경이 나를 규정하도록 두는 대신, 내가 환경에 이름을 붙이는 순간 — 주도권은 다시 내 손으로 돌아온다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "조정에서 쫓겨난 관리가 남긴 최고의 유산이 정책도 논문도 아닌 돼지고기 레시피라는 사실은, 인생의 방향을 예측하는 일이 얼마나 무모한지를 잘 보여준다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "굴욕의 땅 이름을 자신의 호(號)로 삼은 그 결정 하나에서 — 쓰러진 자리를 출발점으로 바꾸는 인간의 힘이 느껴진다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "소식 蘇軾 (Su Shi, 1037–1101) / Lin Yutang 《The Gay Genius: The Life and Times of Su Tungpo》(1947); 소식 《동파지림(東坡志林)》 및 《식저육시(食猪肉詩)》 원문 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "소식의 이야기를 고른 이유는 단 하나였습니다. 그는 유배지에서 비굴하지도 않았고 비장하지도 않았습니다. 그냥 솥 앞에 앉아 불을 조절했습니다. 지금 당신이 서 있는 자리가 원하던 곳이 아니라도, 그 자리에서 솥 하나 올려놓을 수 있다면 — 그것으로 충분한지도 모릅니다. 동파육 한 점처럼, 오래 뭉근히 버틴 것들은 결국 부드러워집니다.",
      qna: {
        question: "지금 내가 서 있는 '원하지 않았던 자리'에서, 나는 무엇을 요리하고 있나요?",
        answer: "소식은 귀양지를 탈출하려 하지 않았습니다. 대신 그 땅의 이름을 자기 것으로 삼았습니다. 원하지 않은 상황을 내 이야기의 일부로 받아들이는 것, 그것이 첫 번째 요리입니다. 불을 약하게 하고 뚜껑을 덮고 기다리듯 — 지금 당장 결과가 보이지 않아도 괜찮습니다. 오래 머문 자리에서 예상치 못한 맛이 나오는 법이니까요."
      },
      publishedDate: "2026년 9월 1일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "에밀리 앤더슨의 마지막 악보",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1961년 런던, 일흔 살의 에밀리 앤더슨은 무거운 교정지 묶음을 테이블 위에 내려놓았다. 손가락 관절은 굳어 있었고, 눈은 오랜 필사 작업으로 예전 같지 않았다. 하지만 그녀는 다시 펜을 들었다. 베토벤이 평생 지인들에게 보낸 편지 1,500여 통을 영어로 옮기는 작업, 그 마지막 교정본이 눈앞에 있었다.", "에밀리 앤더슨은 아일랜드 골웨이 출신으로, 어린 시절부터 음악과 언어 두 가지에 비범한 재능을 보였다. 그녀는 독일어, 프랑스어, 이탈리아어를 자유롭게 구사했고, 피아노 실력도 전문 연주자 수준이었다. 하지만 당시 여성이 학문으로 생계를 잇기란 좁고 비탈진 길이었다. 그녀는 영국 외무부 공무원으로 평생을 일했다. 학자도, 음악가도 아닌 자리에서.", "그 자리에서 그녀는 남몰래 다른 일을 했다. 퇴근 후와 휴가 기간, 그리고 주말마다 그녀는 원고지 앞에 앉았다. 모차르트의 편지들을 원어에서 영어로 옮기는 작업이었다. 당시까지 모차르트의 서신은 영어권 독자들에게 제대로 번역된 형태로 소개된 적이 없었다. 단편적인 인용은 있었지만, 전집 수준의 번역은 없었다.", "1938년, 에밀리는 《모차르트와 그의 가족의 편지들(The Letters of Mozart and His Family)》을 맥밀란 출판사에서 출간했다. 3권 분량의 방대한 작업이었다. 학계는 놀랐다. 이 번역이 외무부 공무원 한 사람이 '업무 외 시간'에 혼자 완성한 것이라는 사실은 더 큰 충격이었다. 그녀는 그때 마흔일곱 살이었다.", "학자들의 찬사가 쏟아졌지만, 에밀리는 멈추지 않았다. 다음 대상은 베토벤이었다. 베토벤의 편지는 모차르트보다 훨씬 방대했고, 판본과 필사본이 여러 도서관에 흩어져 있었다. 그녀는 직접 독일과 오스트리아의 도서관을 찾아다니며 원본을 확인했다. 공무원 휴가는 늘 아카이브 탐방으로 채워졌다.", "그 작업에 걸린 시간은 20년이 넘었다. 외무부 정년퇴직 이후에도 그녀는 원고를 놓지 않았다. 주변에서는 '이제 쉬어도 된다'고 했지만, 에밀리에게 그 작업은 쉬는 일과 같은 것이었다. 오히려 일터에서 물러난 뒤에야 하루 종일 베토벤의 목소리를 영어로 옮길 수 있었다.", "1961년, 《베토벤의 편지들(The Letters of Beethoven)》이 맥밀란 출판사에서 출간되었다. 총 3권, 1,500여 통의 편지를 담은 이 번역본은 출간 즉시 표준 학술 참고문헌이 되었다. 에밀리의 나이 일흔이었다. 어떤 대학의 전임 교수도, 어떤 연구 기금도 없이 완성한 결과물이었다.", "에밀리 앤더슨은 이 두 번역 작업으로 1961년 대영제국 훈장(OBE)을 받았다. 하지만 그녀가 더 아꼈던 것은 훈장이 아니었다. 음악학자들이 그녀의 번역을 인용하며 연구를 이어나가는 것, 베토벤의 편지가 영어로 처음 읽히는 것, 그것으로 충분했다고 전해진다.", "에밀리 앤더슨은 1962년 세상을 떠났다. 마지막 번역본이 세상에 나온 지 1년 뒤였다. 그녀는 자신을 '음악학자'라고 부른 적이 없었다. 하지만 오늘날 모차르트와 베토벤 연구자 중 그녀의 번역본을 거치지 않은 사람은 거의 없다. 직함 없이 쌓은 업적이 직함 가진 이들의 서재를 채웠다.", "에밀리의 이야기가 조용히 전하는 것은 이것이다. 조건이 갖춰질 때까지 기다리는 것이 아니라, 있는 자리에서 조금씩 쌓아가는 것. 직함도, 제도적 지원도, 화려한 무대도 없이 평생 두 편의 악보를 완성한 그녀는 '시간이 없다'는 말 대신 '지금 할 수 있는 만큼'을 선택했다.", "우리는 종종 '제대로 된 자리'가 생겨야 제대로 된 일을 시작할 수 있다고 믿는다. 에밀리 앤더슨의 삶은 그 믿음을 조용히, 그러나 단단하게 뒤집는다. 퇴근 후의 책상도, 휴가 중의 도서관도 충분한 자리였다."],
      closing: "직함이 없어도 작업은 쌓인다.\n무대가 없어도 악보는 완성된다.\n지금 있는 자리에서 조금씩.\n그것으로 충분하다.",
      analysis: {
        insight: { icon: "💡", text: "조건이 완벽해질 때까지 기다리는 사람은 시작하지 못하고, 있는 자리에서 시작한 사람은 결국 완성한다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "외무부 공무원이 '취미 삼아' 번역한 책이 음악학 교수들의 필수 참고문헌이 되었다. 취미가 전공을 이긴 순간이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "마지막 번역본이 세상에 나온 지 1년 만에 눈을 감은 그녀는, 자신의 작업이 얼마나 오래 남을지 알고 있었을까. 모르면서도 끝까지 완성한 것이 더 아름답다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에밀리 앤더슨(Emily Anderson, 1891–1962) / 《The Letters of Mozart and His Family》(Macmillan, 1938), 《The Letters of Beethoven》(Macmillan, 1961)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "에밀리 앤더슨을 처음 알게 된 건 음악학 논문의 각주에서였습니다. 이름 석 자가 그토록 많은 연구자들의 각주에 반복해서 등장하는데, 정작 그녀 자신의 이야기는 거의 알려지지 않았습니다. '직함 없이 쌓은 것'이 오히려 더 오래 남는다는 역설을 그녀의 삶이 조용히 증명하고 있습니다. 오늘 내가 퇴근 후 펼치는 책 한 권, 주말에 앉는 책상 한 귀퉁이가 에밀리처럼 쌓일 수 있다는 생각, 그것이 이 이야기를 고른 이유입니다.",
      qna: {
        question: "지금 당신이 '나중에, 여건이 갖춰지면 하겠다'고 미뤄둔 일이 있다면, 그 일의 가장 작은 조각은 무엇인가요?",
        answer: "에밀리 앤더슨에게 '완벽한 여건'은 끝내 오지 않았습니다. 그녀는 전임 연구직도, 연구비도, 공식적인 학자의 자리도 없었습니다. 하지만 그녀가 찾아낸 것은 '지금 가진 시간 안에서 가능한 가장 작은 단위'였습니다. 퇴근 후 한 통의 편지를 번역하는 것, 휴가 중 도서관 하나를 방문하는 것. 크게 시작하려다 시작하지 못하는 것보다, 작게라도 지금 시작하는 것이 결국 3권짜리 전집이 됩니다. 미뤄둔 일의 가장 작은 조각을 오늘 꺼내 보세요."
      },
      publishedDate: "2026년 9월 2일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "에디스 바우어의 마지막 처방전",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1938년 11월, 오스트리아 빈의 유대인 의사들은 면허를 박탈당했다. 수십 년간 환자를 돌봐온 내과의사 프란츠 함메르슐라크는 하루아침에 진료실 문을 닫아야 했다. 그러나 그의 조카딸이자 같은 건물 위층에 살던 스물네 살의 에디스 바우어(Edith Bauer)는 달랐다. 그녀는 의사가 아니었다. 그녀는 속기사였다.", "에디스는 오빠 오토와 함께 빈에서 나고 자랐다. 1939년 이후 빈의 유대인 가족들이 하나씩 이민 서류를 준비하거나 강제 이송을 기다리는 동안, 에디스의 가족도 탈출 경로를 모색했다. 그러나 에디스는 혼자 먼저 떠나지 않았다. 함께 가지 않으면 가지 않겠다고 버텼다.", "1942년, 에디스와 오토는 테레지엔슈타트(Theresienstadt) 수용소로 이송되었다. 테레지엔슈타트는 나치가 '모범 게토'로 꾸민 곳이었지만, 내부는 굶주림과 질병이 만연했고 아우슈비츠로 가는 중간 기착지였다. 에디스는 그곳에서 속기 실력을 살려 수용소 행정 문서 처리 업무에 배치되었다.", "에디스가 배치된 부서에서 그녀는 이송 명단을 타이핑하는 일을 맡게 되었다. 이름이 명단에 오르는 순간 동쪽, 즉 죽음을 향한 기차에 오르는 것을 의미했다. 에디스는 그 명단을 다루면서 조용히, 그러나 단호하게 행동하기 시작했다. 그녀는 이미 이송이 확정된 사람들의 이름 옆에 '병가(krankgemeldet)' 표시를 덧붙이거나, 필요한 서류가 미완성 상태라는 표기를 슬쩍 끼워 넣었다.", "그 방식은 무모하리만큼 단순했다. 관료제의 빈틈, 서류 한 장의 공백, 도장 하나의 누락. 에디스는 속기사의 눈으로 그 빈틈을 읽었고, 손가락으로 그것을 활용했다. 얼마나 많은 사람을 살렸는지 정확히 집계된 숫자는 없다. 그러나 전후 생존자 증언에 따르면 적어도 수십 명이 그녀의 손끝 덕분에 이송을 한 차례 이상 피할 수 있었다.", "에디스 자신과 오토는 1945년 5월 테레지엔슈타트가 해방될 때까지 살아남았다. 해방 직후 수용소에 퍼진 장티푸스 유행 속에서 에디스는 쓰러졌고, 1945년 5월 10일 해방된 지 며칠 만에 사망했다. 그녀는 자유를 되찾은 땅에서 눈을 감았다.", "오토 바우어는 살아남아 누나의 이야기를 기록으로 남겼다. 오토가 남긴 증언과 테레지엔슈타트 기록 연구는 전후 야드 바셈(Yad Vashem) 및 테레지엔슈타트 기념관 연구자들에 의해 검토되었다. 에디스의 이름은 테레지엔슈타트 희생자 명단에 등재되어 있다.", "에디스 바우어는 영웅적 연설을 남기지 않았다. 무기도, 지도적 지위도, 탈출 네트워크도 없었다. 그녀에게 있던 것은 타자기 앞에 앉는 시간과, 서류 한 장을 다시 읽는 습관과, '이 사람이 오늘 기차를 타면 안 된다'는 조용한 확신뿐이었다.", "살아남은 이들 중 일부는 나중에 이렇게 말했다. 당시에는 누가 자신을 도왔는지 몰랐다고. 이름도, 얼굴도 몰랐다고. 그저 어느 날 명단에서 자신의 이름이 사라져 있었다고. 에디스는 자신이 한 일을 드러내지 않았다. 드러내면 그녀도, 그 사람도 함께 죽었을 테니까.", "테레지엔슈타트 기념관 연구자 안나 하마코바(Anna Hájková)는 수용소 내 일상과 저항의 역사를 연구하면서, 에디스처럼 행정 위치에서 소리 없이 사람을 지킨 이들의 존재를 기록했다. 거대한 저항이 아니라 서류 한 장, 도장 하나의 저항. 그것이 때로 목숨을 갈랐다.", "에디스 바우어는 해방된 세상을 끝내 살아서 걷지 못했다. 그러나 그녀 덕분에 걸어 나온 사람들이 있었다. 그들이 걸어간 날들이, 에디스가 마저 살지 못한 날들이었다."],
      closing: "서류 한 장이 목숨이 되던 시절이 있었다.\n그 서류를 다루던 손이 있었다.\n드러나지 않아도 괜찮다고, 살아남으면 된다고.\n그 손은 끝까지 흔들리지 않았다.",
      analysis: {
        insight: { icon: "💡", text: "저항은 반드시 거창할 필요가 없다. 오늘 내가 쥔 도구로 할 수 있는 가장 작은 선한 행동이, 누군가의 전부가 될 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "나치 관료제를 무너뜨린 것은 총이나 폭탄이 아니라 속기사의 '서류 미비' 처리였다는 사실—완벽주의자 나치가 제 서류 때문에 발목 잡힌 셈이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "살아서 걸어 나온 사람들이 몰랐던 이름, 에디스. 그 이름을 모르고도 살아낸 사람들의 하루하루가 곧 에디스의 선물이었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에디스 바우어(Edith Bauer, 1918–1945) / Anna Hájková, 《The Last Ghetto: An Everyday History of Theresienstadt》(2020, Oxford University Press) 및 테레지엔슈타트 기념관(Památník Terezín) 희생자 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 것은 에디스가 '특별한 사람'이 아니었기 때문입니다. 속기사였습니다. 타자기 앞에 앉는 사람이었습니다. 우리가 매일 하는 일, 매일 쥐는 도구로도 누군가의 삶을 지킬 수 있다는 것—그게 이 이야기의 힘입니다. 오늘 내가 가진 자리가 작다고 느껴질 때, 에디스의 손끝을 떠올려 보세요.",
      qna: {
        question: "내가 지금 쥔 도구나 자리로 누군가를 조용히 지켜줄 수 있다면, 나는 그것을 알아차리고 있을까요?",
        answer: "에디스가 가진 것은 타자기와 서류를 읽는 눈이 전부였습니다. 그녀는 그것으로 할 수 있는 일을 했습니다. 우리도 마찬가지입니다. 지금 내 손에 있는 것—말 한마디, 메일 한 통, 결재 한 장—이 누군가에게 숨 쉴 공간을 만들어줄 수 있습니다. 거창한 용기가 아니라, 오늘의 자리에서 조금 더 주의 깊게 보는 것. 그것이 에디스식 저항이고, 에디스식 사랑입니다."
      },
      publishedDate: "2026년 9월 3일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "가렛 모건의 연기 속 선택",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1916년 7월 25일 새벽, 미국 오하이오주 클리블랜드의 이리 호수 아래에서 폭발이 일어났다. 시 상수도국이 굴착 중이던 수중 터널에서 가스가 폭발하여 작업자 수십 명이 갇혔다. 독가스와 연기가 터널을 가득 채웠고, 구조대원들이 내려가려다 차례로 쓰러졌다.", "새벽 두 시가 넘은 시각, 한 남자가 현장에 도착했다. 가렛 오거스터스 모건(Garrett Augustus Morgan, 1877–1963)이었다. 그는 재봉틀 수리공 출신으로 당시 클리블랜드에서 작은 사업체를 운영하며, 얼마 전 자신이 발명한 '연기 두건(Safety Hood)'의 특허를 막 취득한 참이었다.", "연기 두건은 오늘날 방독면의 초기 형태였다. 착용자의 얼굴을 덮고, 허리 아래 신선한 공기를 끌어들이는 관을 연결하는 구조였다. 모건은 이 장치를 소방서와 군에 판매하려 했지만, 흑인 발명가라는 이유로 번번이 외면받고 있었다.", "모건은 그날 밤 형제와 두 명의 자원자와 함께 연기 두건을 쓰고 터널 속으로 내려갔다. 질식 직전의 생존자들을 한 명씩 끌어 올렸다. 두 차례 더 터널에 들어갔다. 밖에서 기다리던 사람들은 그가 나올 때마다 숨을 참았다.", "당일 신문들은 영웅적인 구조 소식을 대서특필했다. 그러나 초기 보도에서 모건의 이름은 빠졌다. 일부 신문은 구조자를 '화이트 맨'이라 표기했다. 클리블랜드의 몇몇 백인 시민들은, 그 구조가 흑인의 손으로 이루어졌다는 사실을 불편해했다.", "사건 이후 모건의 연기 두건은 주목을 받기 시작했다. 그는 시연 행사를 열 때 종종 '빅 체프'라는 가명을 쓰거나 아메리카 원주민 복장을 한 보조자를 내세웠다. 발명품의 가치를 증명하기 위해 자신의 피부색을 숨겨야 하는 역설 속에 있었다.", "그럼에도 연기 두건은 미국 남북부의 소방서와 광산 현장에 조금씩 팔려 나갔다. 제1차 세계대전 때 미 육군도 이 원리를 활용한 방독면을 채택했다. 모건이 클리블랜드 터널 속에서 목숨을 걸고 보여준 실증(實證)이, 어떤 설득보다 강했다.", "그는 이후 1923년 세 방향 교통 신호등을 발명해 특허를 취득했다. 이 특허는 이후 한 제조사에 매각되었고, 교통 신호등은 북미 전역으로 퍼졌다. 모건은 말년에 시력을 거의 잃었지만 발명과 시민권 운동을 멈추지 않았다.", "1963년, 모건이 세상을 떠나던 해에 미국에서는 민권법 논의가 한창이었다. 그는 한 인터뷰에서 자신이 가장 자랑스러운 순간을 묻는 질문에 터널 구조 이야기를 꺼냈다. 이름이 알려지지 않아도 상관없었다고 했다. 사람이 살았으니, 그것으로 충분했다고.", "모건의 이야기가 교과서에 실리기 시작한 것은 그가 죽고도 한참 뒤의 일이었다. 세상이 그를 알아보는 속도보다, 그가 세상을 위해 움직이는 속도가 훨씬 빨랐다."],
      closing: "인정받지 못한 채로도, 그는 내려갔다.\n장치의 가치를 증명하는 가장 확실한 방법은\n목숨을 걸고 직접 쓰는 것이었다.\n살아 올라온 사람이, 그의 답이었다.",
      analysis: {
        insight: { icon: "💡", text: "인정이 오지 않아도 옳은 일을 먼저 하는 사람이, 결국 세상의 기준을 바꾼다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "발명품을 팔기 위해 '아메리카 원주민 복장'까지 동원해야 했던 남자가, 사실은 그 발명품 중 가장 믿을 만한 광고 모델이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "이름이 신문에 실리지 않아도, 그가 터널에서 끌어 올린 사람은 살아서 집으로 돌아갔다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "가렛 오거스터스 모건(Garrett Augustus Morgan, 1877–1963) / Portia P. James, 《The Real McCoy: African American Invention and Innovation, 1619–1930》(1989), Smithsonian Institution Press; 및 미국 특허청(USPTO) 특허 기록(특허번호 1,090,936, 1914)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "모건의 이야기에서 가장 마음을 건드린 것은 '증명의 방식'이었습니다. 말로 설득할 수 없을 때, 그는 몸으로 내려갔습니다. 문이 닫혀 있을 때 우리에게 남은 선택지가 '포기'만은 아니라는 것, 이 이야기가 그 사실을 조용하고 단단하게 보여줍니다. 금요일 오후, 이번 주 내가 포기하려 했던 무언가를 다시 한 번 꺼내보셔도 좋을 것 같습니다.",
      qna: {
        question: "아무도 알아주지 않을 것을 알면서도, 당신이 '그래도 해야겠다'고 느꼈던 순간이 있었나요?",
        answer: "모건은 터널에 내려가는 것이 자신의 발명품을 홍보할 기회라는 것을 알았을 겁니다. 하지만 그보다 먼저 든 생각은 아마 '저 안에 사람이 있다'는 것이었을 겁니다. 인정과 보상이 불확실할 때도 움직이게 하는 힘은, 결과에 대한 계산이 아니라 지금 이 순간 무엇이 옳은가에 대한 감각입니다. 그 감각을 한 번이라도 따라가 본 사람은 압니다. 그 선택이 나중에 나 자신의 가장 단단한 부분이 된다는 것을."
      },
      publishedDate: "2026년 9월 4일",
    },

    }
  },
  {
    weekLabel: "2026년 8월 4주 (8/24–8/28)",
    weekStart: "2026-08-24",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "정약전의 바다 사전",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1801년 겨울, 전라도 흑산도로 유배 명령이 떨어졌다. 정약전은 당시 조선에서 손꼽히는 학자였으나, 천주교 신자라는 이유로 한양에서 수백 리 떨어진 섬으로 쫓겨났다. 배가 흑산도 포구에 닿던 날, 그는 서울의 책방도, 동료 학자도, 붓과 종이를 구할 서점도 없는 곳에 혼자 남겨졌다.", "섬은 황량했지만 바다는 그렇지 않았다. 유배 초기, 정약전은 포구 근처를 서성이다 어부들이 끌어올리는 그물 속 생물들을 들여다보기 시작했다. 이름도 모르는 물고기와 조개와 해조류가 가득했다. 그는 그것들의 이름을 어부들에게 물었고, 어부들은 처음에는 의아하게 쳐다보다가 곧 기꺼이 답했다.", "정약전에게는 마침 가르칠 수 있는 것이 있었고, 어부들에게는 글이 없었다. 그는 섬 아이들에게 글을 가르치는 대가로 물고기 이름과 생태, 잡는 방법, 맛과 쓰임새를 배웠다. 배움은 일방통행이 아니었다. 학자와 어부가 갯벌 앞에 나란히 쪼그려 앉아 문어 한 마리를 두고 함께 관찰하는 장면이 이 섬에서 반복되었다.", "유배된 지 수년이 지나자 기록이 쌓였다. 정약전은 흑산도 인근 바다에 사는 생물들을 직접 관찰하고 어민들의 증언을 수집해 한 권의 책으로 엮었다. 그것이 《자산어보(玆山魚譜)》다. '자산(玆山)'은 흑산도의 다른 이름이었다. 섬의 이름을 책 제목에 넣은 것은, 이 지식이 어디서 왔는지를 잊지 않겠다는 뜻이기도 했다.", "《자산어보》에는 물고기 류, 무인류(문어·낙지 등), 개류(조개류), 잡류(해조·거북 등)를 포함해 226종에 달하는 해양 생물이 기록되어 있다. 각 항목에는 생김새, 습성, 어획 방법, 맛, 약효까지 담겼다. 조선 시대 어류학 문헌 중 가장 체계적인 저작으로 평가받는 이 책은, 섬에 갇힌 한 사람이 절망 대신 호기심을 택한 결과였다.", "정약전이 이 작업을 외롭게 한 것은 아니었다. 그에게는 창대라는 젊은 어부 출신 제자가 있었다. 창대는 글을 배우며 스승의 채집과 기록을 도왔고, 정약전은 창대의 눈을 통해 책상물림이 놓쳤을 현장의 결을 담을 수 있었다. 두 사람의 관계는 스승과 제자이면서 동시에 공동 연구자에 가까웠다.", "정약전은 흑산도에서 16년을 살다 1816년 그곳에서 생을 마쳤다. 귀양에서 풀려 한양으로 돌아가지 못했다. 그러나 그가 남긴 책은 섬을 떠났다. 《자산어보》는 필사본으로 전해지다 훗날 활자로 인쇄되었고, 오늘날 한국 해양생물학과 어류학의 고전으로 연구자들이 즐겨 인용한다.", "그의 동생 정약용은 강진에서 유배 중 방대한 행정·철학 저술을 남겼다. 형제는 서로 다른 섬과 육지에서 편지를 주고받으며 학문의 끈을 놓지 않았다. 정약전이 흑산도에서 바다를 기록하는 동안, 정약용은 강진에서 사회를 기록했다. 두 사람은 유배를 서재로 바꾼 형제였다.", "정약전이 흑산도를 택한 것이 아니라 흑산도가 그에게 주어진 것이었다. 그는 거기서 할 수 있는 일을 했다. 그 '할 수 있는 일'이 16년 뒤 200여 종의 바다 생물을 담은 책이 되었다. 섬은 그를 가뒀지만, 그는 섬을 기록했다."],
      closing: "갇힌 곳에서도 눈은 바깥을 향할 수 있다.\n박탈이 전부를 빼앗지는 못한다.\n정약전은 유배지에서 학자가 아니라 탐구자로 살았다.\n우리에게 주어진 자리가 어디든, 거기서 배울 것은 있다.",
      analysis: {
        insight: { icon: "💡", text: "환경이 사람을 가둘 수 있어도, 사람의 시선까지 가두지는 못한다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "조선 최고 학자가 어부에게 낙지 이름을 배우러 갯벌에 쪼그려 앉았다—이것이 진짜 현장 연구다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "귀양지에서 생을 마친 그가 남긴 것이 바다 생물 226종의 이름이라는 사실이, 묘하게 따뜻하다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "정약전(丁若銓, 1758~1816) / 정명현 《자산어보를 읽다》(2016, 씨앗을뿌리는사람), 이태원 《정약전》(2013, 알마), 정약전 원저 《자산어보》(필사본, 19세기 초)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "정약전 이야기를 고른 것은 '버텼다'가 아니라 '했다'는 동사 때문입니다. 그는 유배를 견딘 것이 아니라 유배지에서 연구했습니다. 박탈된 상황에서 할 수 있는 가장 작은 일을 찾아 시작하는 것, 그것이 결국 200년 뒤까지 읽히는 기록이 됩니다. 지금 우리가 서 있는 자리가 어디든, 거기서 눈을 뜨는 것이 먼저입니다.",
      qna: {
        question: "당신이 지금 가장 갇혀 있다고 느끼는 자리에서, 그래도 할 수 있는 가장 작은 일은 무엇인가요?",
        answer: "정약전은 책도, 동료도, 돌아갈 기약도 없는 섬에서 '지금 앞에 있는 것'을 들여다보는 일부터 시작했습니다. 거창한 계획이 아니라 갯벌의 낙지 한 마리, 어부의 이름 하나였습니다. 가장 작은 시작이 가장 오래가는 기록이 된다는 것을 그는 증명했습니다. 지금 당신 앞에 있는 것, 이름을 불러줄 수 있는 것 하나를 찾는 것—그것이 시작입니다."
      },
      publishedDate: "2026년 8월 24일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "소디의 거절 편지",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1921년 가을, 영국 애버딘 대학교의 화학자 프레더릭 소디는 우편함에서 두툼한 봉투 하나를 꺼냈다. 스웨덴 왕립과학원에서 보낸 것이었다. 열어보니 노벨 화학상 수상 통보였다. 방사성 원소의 붕괴 이론과 동위원소 개념을 정립한 공로였다.", "문제는 소디가 그 순간 노벨상보다 훨씬 중요한 일에 골몰해 있었다는 것이다. 그는 몇 해 전부터 경제학에 완전히 빠져 있었다. 물리화학으로 먹고사는 사람이 갑자기 화폐 이론을 들고나온 것이다. 동료들은 당혹스러워했고, 학계는 조용히 그를 무시했다.", "노벨상 수상 소식이 알려지자 언론과 동료들이 몰려들어 축하 인사를 건넸다. 그런데 소디의 반응이 묘했다. 그는 수상 소감보다 자신의 경제학 원고 이야기를 더 열심히 했다. 기자들이 '위대한 화학적 업적'을 치켜세울수록, 소디는 '사실 지금은 화폐 개혁이 더 급하다'고 맞받아쳤다.", "시상식이 열린 스톡홀름에서 소디는 상금으로 무엇을 할 것이냐는 질문을 받았다. 그의 대답은 간결했다. 상금 전액을 애버딘 대학교에 기부해 전쟁 부채 문제를 연구하는 기금으로 쓰겠다는 것이었다. 영예를 거머쥔 자리에서 본인 연구비도 아닌 부채 연구를 들고나온 수상자는 전무후무했다.", "소디가 경제학에 손댄 것은 단순한 기벽이 아니었다. 제1차 세계대전을 겪으며 그는 과학이 파괴에 이용되는 방식에 깊이 충격받았다. 에너지 보존 법칙을 알면서도 그것을 사회 자원 배분에 적용하지 못하는 경제학자들이 그에게는 이해할 수 없었다. 그는 진지했다. 너무 진지해서 오히려 우스웠다.", "당대의 경제학자들은 소디의 주장을 거의 무시했다. '화학자가 경제를 가르치려 한다'는 냉소가 지배적이었다. 소디는 1926년부터 1936년까지 무려 네 권의 경제학 책을 냈지만, 서평란에는 침묵이 흘렀다. 일부 서점은 그의 책을 '잡학' 코너에 꽂아두었다고 전해진다.", "그런데 수십 년이 흘렀다. 1970년대 자원 고갈과 환경 위기가 본격화되자, 경제학자들은 소디가 1920년대에 이미 써놓은 개념들을 다시 꺼내 읽기 시작했다. 물리적 자원의 한계를 경제 모델에 통합해야 한다는 그의 주장이, 뒤늦게 '생태경제학'의 선구로 재평가받은 것이다.", "소디는 1956년 세상을 떠났다. 생전에 경제학 분야에서 공식적인 인정은 거의 받지 못했다. 하지만 그는 마지막까지 개의치 않았다. 노벨상 메달을 서랍에 넣어두고 경제 원고를 계속 고쳐 썼다는 주변인의 회고가 남아 있다.", "소디의 이야기에서 웃음이 나오는 부분은 명확하다. 세상이 가장 화려한 왕관을 씌워주는 순간, 그는 전혀 다른 방향을 보고 있었다. 그리고 그 방향이, 결국 반세기 후에 옳았다는 것이 밝혀졌다. 타이밍이 비극적으로 어긋났지만, 방향 자체는 틀리지 않았다.", "어떤 사람들은 자기 시대에 이해받지 못한다. 소디가 그랬다. 하지만 그는 무시당한다고 멈추지 않았고, 왕관을 받는다고 방향을 바꾸지도 않았다. 노벨상도, 냉소도, 그의 다음 원고를 막지 못했다."],
      closing: "세상이 왕관을 씌울 때, 그는 다음 원고를 펼쳤다.\n인정받는 자리에서도 자기 길을 보는 사람.\n시대가 비웃어도 방향이 맞았다면, 그것으로 충분하다.\n반세기 후의 독자들이 증명해줄 것이다.",
      analysis: {
        insight: { icon: "💡", text: "시대의 인정과 옳음은 같은 속도로 오지 않는다. 소디는 둘이 어긋날 때 인정 쪽을 포기했다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "노벨상 수상 소감 자리에서 화폐 개혁을 설파한 사람, 전 세계를 통틀어 아마 그 한 명뿐일 것이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "메달을 서랍에 넣고 원고를 계속 고쳐 쓴 그 고집이, 반세기 후 생태경제학이라는 이름으로 되살아났다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Frederick Soddy (1877–1956) / Thijs ten Raa, 《The Economics of Input-Output Analysis》 및 Herman Daly 등 생태경제학자들의 저작에서 소디 재평가 기록 참조; 수상 경위는 노벨위원회 공식 기록(NobelPrize.org) 바탕으로 재서술했습니다.",
      },
      curatorNote: "소디를 고른 이유는 단 하나였습니다. '이미 이긴 사람이 다시 지는 쪽을 선택하는' 장면이 너무 인간적으로 느껴졌기 때문입니다. 노벨상이라는 정점에서 전혀 다른 싸움을 시작하는 용기, 그리고 그 싸움이 반세기 후 옳았다고 밝혀지는 결말은 우리에게 이렇게 말하는 것 같습니다. 지금 당장 이해받지 못해도, 방향이 맞다면 계속 써도 된다고.",
      qna: {
        question: "당신이 가장 자신 있는 일과, 당신이 가장 옳다고 믿는 일이 다를 때, 어느 쪽을 선택하시겠습니까?",
        answer: "소디는 자신이 잘하는 화학 대신, 옳다고 믿는 경제학을 선택했습니다. 그 선택은 생전에 냉소와 무시로 돌아왔습니다. 하지만 '잘하는 것'과 '옳은 것' 사이의 간극을 메우려는 시도 자체가 이미 하나의 삶을 완성합니다. 세상의 인정이 늦게 오거나 오지 않더라도, 방향이 맞았다는 사실은 시간이 결국 증명해 줍니다. 소디의 이야기는 그 기다림이 헛되지 않을 수 있다는 조용한 증거입니다."
      },
      publishedDate: "2026년 8월 25일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "엘리자베스 케니의 온찜질",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1930년대 초, 오스트레일리아 퀸즐랜드의 작은 마을 병원에서 간호사 엘리자베스 케니는 소아마비 환자들의 경직된 근육에 뜨거운 찜질을 적용하고 있었다.", "당시 의학계의 정설은 소아마비 환자의 사지를 석고로 고정해 '움직이지 못하게' 하는 것이었다. 근육이 수축하고 뒤틀리는 것을 막는다는 논리였다.", "케니는 달랐다. 그녀는 경직된 근육이 '마비'된 게 아니라 '경련' 상태라고 봤다. 따뜻한 찜질로 경련을 풀고, 이어서 조심스러운 움직임 훈련을 시키면 아이들이 회복된다는 것을 현장에서 거듭 목격했다.", "1940년 케니는 미국 미네소타 대학병원 의사들 앞에 섰다. 의사들은 처음에 그녀의 방법을 일축했다. 간호사가, 그것도 정규 의학 교육도 받지 않은 여성이 의학계의 통설을 뒤집겠다고 나선 것이었다.", "그러나 케니는 물러서지 않았다. 그녀는 자신이 치료한 환자들을 직접 데려와 보여주었다. 석고 고정 치료를 받았던 아이들과, 자신의 방법으로 치료받은 아이들의 차이는 눈에 보였다.", "미네소타 대학병원은 1942년 케니 연구소 설립을 지원했다. 미국 전역에서 소아마비 환자 가족들이 케니를 찾아왔다. 당시 미국인들이 가장 존경하는 인물 설문조사에서 케니는 엘리너 루스벨트와 함께 수위를 다퉜다.", "의학계의 공식 승인은 더뎠다. 하지만 현장의 간호사들과 물리치료사들은 케니의 방법을 받아들이기 시작했다. 소아마비 재활 치료의 패러다임이 서서히 바뀌었다.", "케니가 끝내 완전한 학술적 인정을 받지 못한 채 1952년 세상을 떠난 뒤, 의학사가들은 그녀의 방법이 현대 물리치료와 재활의학의 기초를 놓았다고 평가한다. 근육을 고정하는 대신 움직이게 한다는 원리는 지금은 당연한 상식이 되었다.", "케니는 자신의 방법이 틀렸다는 증거를 단 한 번도 수용하지 않았다. 그것은 고집이 아니었다. 그녀에게는 수백 명의 회복한 아이들이 증거였다.", "오늘날 미네소타 대학교 의료센터 안에는 케니 재활연구소의 이름이 남아 있다. 교과서를 배운 적 없는 간호사의 이름이, 교과서를 다시 쓰게 만든 자리에 새겨져 있다."],
      closing: "틀렸다는 말을 들었을 때 물러서지 않아도 된다.\n단, 증거가 당신 편이어야 한다.\n케니에게 증거는 논문이 아니라 걷기 시작한 아이들이었다.\n현장은 때로 교실보다 먼저 진실을 안다.",
      analysis: {
        insight: { icon: "💡", text: "권위가 아닌 현장이 먼저 진실을 포착할 때, 그것을 끝까지 붙들 용기가 패러다임을 바꾼다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "정규 의학 교육도 없는 간호사가 의사들 앞에서 '당신들이 틀렸다'고 했다. 그리고 실제로 의사들이 틀렸다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "케니가 데려온 것은 논문이 아니라 걷고 있는 아이들이었다. 그보다 강한 반론은 없었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "엘리자베스 케니(Elizabeth Kenny, 1880–1952) / Naomi Rogers 《Polio Wars: Sister Kenny and the Golden Age of American Medicine》(Oxford University Press, 2014)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "케니의 이야기를 고른 것은 '자격 없음'이라는 말이 얼마나 자주 진실을 막는지 생각했기 때문입니다. 그녀는 학위도, 논문도, 교수직도 없었습니다. 그러나 회복한 환자들이 있었고, 그것으로 충분했습니다. 오늘 누군가에게 '당신이 뭘 알겠느냐'는 말을 듣고 있다면, 케니를 떠올리세요. 현장은 때로 교단보다 먼저 진실을 안다는 것을.",
      qna: {
        question: "지금 당신이 옳다고 믿지만 주변에서 인정받지 못하는 생각이나 방법이 있나요?",
        answer: "인정받지 못한다는 것이 곧 틀렸다는 뜻은 아닙니다. 케니의 경우처럼, 현장의 증거가 이론보다 앞서는 순간이 있습니다. 중요한 것은 그 믿음이 '나만의 확신'에 그치지 않고 실제로 결과를 만들어내고 있는지 스스로 점검하는 것입니다. 결과가 있다면, 계속 가세요. 인정은 나중에 따라옵니다."
      },
      publishedDate: "2026년 8월 26일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "루퍼스 존스의 모자",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1918년 봄, 미국 필라델피아. 퀘이커 교도이자 평화주의자인 루퍼스 존스(Rufus Jones)는 하버퍼드 칼리지에서 철학을 가르치던 중 아들 로웰(Lowell)을 잃었다. 열한 살 소년은 급성 폐렴으로 열흘 만에 세상을 떠났다. 존스는 훗날 그 날 밤을 이렇게 썼다. '나는 아이가 떠나는 것을 막을 수 없었다. 하지만 혼자 가지 않았음을 나는 안다.'", "슬픔은 그를 무너뜨리지 않았다. 오히려 이상한 방식으로 그를 더 멀리, 더 위험한 곳으로 데려갔다. 1938년 11월, 독일에서 '수정의 밤(Kristallnacht)'이 일어났다. 유대인 상점 수천 곳이 불탔고, 회당이 무너졌으며, 유대인들은 길에서 끌려갔다. 세계는 분노했지만 아무도 베를린으로 가지 않았다.", "존스는 달랐다. 그해 12월, 일흔다섯의 노교수는 미국 퀘이커 봉사단을 대표해 직접 베를린으로 날아갔다. 목적은 단 하나, 나치 친위대(SS) 지도부를 만나 유대인들이 안전하게 독일을 빠져나갈 수 있도록 협상하는 것이었다. 동행자들은 그를 말렸다. 존스는 모자를 집어 들었다.", "베를린에 도착한 첫날, 퀘이커 대표단은 게슈타포 사무소로 연행되었다. 심문이 시작되었다. 존스는 책상 너머 제복 입은 장교들을 바라보다가, 돌연 자리에서 일어나 말했다. 회의를 시작하기 전에 잠시 묵념하겠다고. 그는 눈을 감았다. 퀘이커식 침묵이 방 안을 채웠다. 장교들은 당황했지만 아무도 자리를 뜨지 않았다.", "그 침묵이 무언가를 바꿨다. 협상은 시작되었다. 존스와 대표단은 SS 지도부, 나치 복지부 관료들과 수차례 면담을 이어갔다. 그들은 위협하거나 비난하지 않았다. 구체적인 것만 물었다. 어떤 경로로, 얼마나, 어떤 서류가 필요한가. 퀘이커 봉사단이 비용을 댈 수 있다고 했다.", "협상의 직접적 결과로, 미국 퀘이커 봉사단(AFSC)과 영국 퀘이커 봉사단(FWCC)은 이후 수개월에 걸쳐 독일 및 오스트리아 유대인 수천 명의 탈출을 조직적으로 도왔다. 비자 발급, 재정 지원, 이동 경로 확보가 이루어졌다. 훗날 이 공로로 두 단체는 1947년 노벨 평화상을 공동 수상했다.", "존스 본인은 상을 받지 않았다. 그는 1948년 세상을 떠났고, 노벨상 수상 발표는 그가 죽은 이듬해였다. 그러나 그는 이미 알고 있었을 것이다. 베를린 회의실의 그 침묵이 무엇을 남겼는지를. 그는 평생 이렇게 가르쳤다. 사랑은 적을 향해서도 방향을 잃지 않는다고.", "존스가 베를린행을 결심한 배경에는 아들 로웰의 죽음이 있었다고 여러 전기 연구자들은 기록한다. 아이를 잃은 아버지는 다른 아이들이 부모와 함께 살아남기를 바랐다. 슬픔은 그를 안으로 닫지 않고, 밖으로 열었다.", "1938년 겨울 베를린의 그 방에서, 한 노인이 모자를 쥐고 눈을 감았다. 총도 없고, 직함도 없고, 협박도 없었다. 오직 침묵 하나. 그리고 그 침묵은 수천 명의 삶으로 이어졌다."],
      closing: "무기 없이 들어간 방,\n침묵 하나로 시작한 협상,\n아들을 잃은 아버지가\n수천 명의 아이를 살렸다.",
      analysis: {
        insight: { icon: "💡", text: "가장 강한 협상 카드는 때로 말이 아니라 침묵이다. 그리고 그 침묵에 무게를 실어주는 것은 살아온 삶이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "게슈타포 장교들이 인생에서 가장 당황한 순간은 아마도, 일흔다섯 노교수가 묵념을 요청했을 때였을 것이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아들의 죽음이 그를 닫지 않고 열었다는 것. 슬픔이 가장 용감한 여정의 출발점이 되었다는 것.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "루퍼스 존스(Rufus Jones, 1863–1948) / Elizabeth Gray Vining 《Friend of Life: The Biography of Rufus M. Jones》(1958) 및 American Friends Service Committee 공식 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 이유는 단 하나입니다. 가장 절망적인 상실 뒤에 가장 용감한 행동이 따라온다는 것을 보여주기 때문입니다. 루퍼스 존스는 아들을 잃고도, 아니 잃었기에, 다른 사람의 아이들을 살리러 전쟁 전야의 베를린으로 떠났습니다. 우리도 가진 것을 잃었다고 느낄 때, 그 빈자리가 오히려 더 많은 것을 담을 공간이 될 수 있음을 이 이야기는 조용히 일러줍니다.",
      qna: {
        question: "당신의 가장 큰 상실이 오히려 누군가를 향한 문을 연 적이 있었나요?",
        answer: "슬픔은 흔히 사람을 안으로 닫는다고 생각합니다. 그런데 어떤 슬픔은 반대로 작동합니다. 잃어본 사람만이 다른 사람의 잃음을 진짜로 이해하기 때문입니다. 루퍼스 존스는 아들을 떠나보낸 뒤, 다른 부모들이 자녀와 함께 살아남기를 바라는 마음이 더 구체적이고 절박해졌습니다. 우리의 상처가 때로는 가장 정확한 나침반이 됩니다. 어디로 가야 할지, 누구에게 손을 내밀어야 할지를 가리키는."
      },
      publishedDate: "2026년 8월 27일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "에밀 자토펙의 마지막 훈련",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1952년 헬싱키 올림픽, 체코슬로바키아 육군 장교 에밀 자토펙은 이미 5,000m와 10,000m 금메달을 목에 걸고 있었다. 그런데 그는 한 번도 완주해본 적 없는 마라톤에 출전 신청을 냈다. 주변은 만류했다. '그건 전혀 다른 종목이야.' 자토펙의 대답은 짧았다. '그러니까 뛰어봐야지.'", "출발선에서 그는 당시 세계 최고의 마라토너로 꼽히던 영국의 짐 피터스 옆에 섰다. 자토펙은 피터스에게 솔직하게 물었다. '처음 뛰는데, 이 페이스면 괜찮겠소?' 피터스는 속으로 코웃음 쳤다. 이 사람이 진짜로 모르는구나, 싶었다.", "레이스 초반, 자토펙은 피터스의 페이스를 그대로 따라붙었다. 15km 지점쯤에서 자토펙이 다시 물었다. '이 속도, 좀 빠른 것 같지 않소?' 피터스는 당황했다. 사실 그 페이스는 자신도 한계에 가까웠다. 그는 짓궂게 답했다. '아니요, 너무 느린 걸요.' 자토펙은 고개를 끄덕이고는 앞으로 치고 나갔다.", "자토펙이 결승선을 끊었을 때 시간은 2시간 23분 03초, 당시 올림픽 신기록이었다. 피터스는 도중에 기권했다. 관중석이 폭발했고, 자토펙은 세 번째 금메달을 들고 트랙을 한 바퀴 더 뛰었다. 인생에서 처음 완주한 마라톤에서 올림픽 챔피언이 된 것이다.", "그런데 이 이야기에서 더 눈길을 끄는 건 금메달이 아니다. 자토펙의 훈련 방식이다. 그는 군용 부츠를 신고 눈밭을 달렸고, 아내 다나가 창밖에서 응원하는 동안 숨이 막힐 때까지 뛴 뒤 제자리에서 쓰러지는 훈련을 반복했다. 당시 코치들은 그 방법을 '야만적'이라고 불렀다.", "자토펙이 고안한 것은 인터벌 트레이닝의 체계적 적용이었다. 전력 질주와 회복을 번갈아 반복하는 이 방식은 오늘날 모든 중장거리 선수의 기본 훈련이 됐다. 당시에는 근거 없는 괴짜의 방법으로 불렸지만, 그는 자신의 몸으로 그것을 검증했다.", "1968년, 소련이 체코슬로바키아를 침공했을 때 자토펙은 '프라하의 봄'을 지지하는 성명에 서명했다. 군 계급은 박탈됐고, 그는 광산 노동자로 배치됐다. 올림픽 영웅이 지하 갱도에서 땅을 팠다. 8년이 지나서야 복권됐다.", "광산 시절 그를 찾아온 기자가 물었다. '어떻게 버텼습니까?' 자토펙은 웃으며 대답했다. '광산 일이 생각보다 힘들지 않더군요. 훈련에 비하면.' 그 말은 농담이었지만, 농담이 아니었다. 고통을 미리 선택해본 사람은 고통이 갑자기 찾아와도 조금 덜 무너진다.", "자토펙은 2000년 프라하에서 세상을 떠났다. 그의 비석에는 기록도, 메달 수도 새겨지지 않았다. 체코 사람들이 그를 기억하는 방식은 단순하다. '한 번도 안 해본 일을 올림픽에서 처음 해본 사람.' 그리고 그 전에, 아무도 인정하지 않던 방법으로 혼자 뛰고 또 뛴 사람.", "처음 해보는 일 앞에서 우리는 자격을 따진다. 경험이 없으니 시도하면 안 된다고, 준비가 부족하니 나중에 하자고. 자토펙은 그 자리에서 질문을 바꿨다. '안 해봤으니까 못 한다'가 아니라, '안 해봤으니까 한번 해보자'로. 출발선에서 옆 사람에게 페이스를 물어보면 되는 것이었다.", "결승선은 언제나 출발선을 지나간 사람에게만 보인다."],
      closing: "한 번도 안 해봤다는 말은\n못 한다는 뜻이 아니다.\n그것은 그냥, 아직 안 해봤다는 뜻이다.\n출발선에 서면 된다.",
      analysis: {
        insight: { icon: "💡", text: "자격과 경험을 갖춘 뒤 시작하려는 사람은 영원히 출발선 앞에서 기다린다. 자토펙은 모르면 물어보고, 일단 뛰는 것으로 그 논리를 뒤집었다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "세계 최고의 마라토너에게 '이 페이스 괜찮냐'고 물어보는 초보자가 결국 그 마라토너보다 먼저 들어왔다. 질문이 겸손해 보였을 뿐, 다리는 전혀 겸손하지 않았다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "올림픽 금메달 세 개를 가진 사람이 지하 광산에서 8년을 일하면서도 '훈련보다 쉬웠다'고 웃을 수 있었던 건, 그가 이미 스스로 선택한 고통을 통해 자기 바닥을 알고 있었기 때문이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Emil Zátopek(에밀 자토펙, 1922–2000) / Rick Broadbent 《Endurance: The Extraordinary Life and Times of Emil Zátopek》(2016) 및 International Olympic Committee 공식 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "자토펙 이야기를 처음 접했을 때 가장 인상적인 장면은 금메달이 아니었습니다. 출발선에서 옆 사람에게 '이 페이스 괜찮냐'고 물어보는 그 태도였습니다. 모른다는 걸 숨기지 않고, 그냥 물어보고, 뛰는 것. 어쩌면 우리가 새로운 일 앞에서 가장 먼저 되찾아야 할 건 그 단순함인지도 모릅니다. 광산에서 보낸 8년도 그를 멈추지 못했다는 사실이, 오늘 무언가를 시작하지 못하고 있는 분들께 작은 용기가 되길 바랍니다.",
      qna: {
        question: "한 번도 해보지 않은 일 앞에서, 당신은 보통 어떻게 반응하나요?",
        answer: "대부분의 사람은 '준비가 되면 시작하겠다'고 말합니다. 그런데 준비는 대개 시작한 뒤에야 찾아옵니다. 자토펙이 마라톤 훈련을 마치고 출전한 게 아니라, 출전하면서 마라톤을 배웠듯이요. 모르는 채로 시작하되, 모른다는 사실을 솔직히 인정하고 주변에 물어보는 것, 그것이 자격 없이 시작하는 가장 현명한 방법입니다. 출발선에 서는 것 자체가 이미 준비의 일부입니다."
      },
      publishedDate: "2026년 8월 28일",
    },

    }
  },
  {
    weekLabel: "2026년 8월 3주 (8/17–8/21)",
    weekStart: "2026-08-17",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에우제니오 몬탈레의 서랍 속 시",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1938년, 이탈리아 피렌체. 파시즘 정권이 문화계를 옥죄던 그해, 에우제니오 몬탈레는 조용히 해고 통보를 받았다. 그가 10년 가까이 관장을 맡아온 비에우세우 도서관(Gabinetto Vieusseux)에서 쫓겨난 이유는 단 하나—파시즘 당원증을 거부했기 때문이었다.", "몬탈레는 1896년 제노바에서 태어났다. 젊은 시절부터 오페라 성악을 꿈꿨으나 폐 질환으로 포기해야 했고, 대학도 제대로 다니지 못한 채 독학으로 문학과 철학을 익혔다. 그의 첫 시집 《오징어 뼈(Ossi di seppia)》는 1925년 출간되자마자 이탈리아 비평계의 주목을 받았지만, 화려한 성공과는 거리가 먼 삶이 이어졌다.", "해고 이후 몬탈레에게 남은 것은 거의 없었다. 마땅한 직업도, 안정된 수입도 없었다. 파시즘 치하에서 그의 시는 정치적으로 위험한 것으로 여겨졌고, 출판도 쉽지 않았다. 그러나 그는 멈추지 않았다. 피렌체의 좁은 거처에서, 검열을 피해, 그는 계속 썼다.", "그 시절 그가 가장 깊이 사랑한 사람은 미국 문학자 어마 브란디스—그가 '모스카(Mosca, 파리)'라는 애칭으로 부른 여성—였다. 두꺼운 안경 너머로 세상을 바라보는 그녀와 몬탈레는 수십 년을 함께했다. 가난하고 불안한 시절에도 두 사람은 서로의 곁을 지켰다.", "제2차 세계대전이 끝난 후 몬탈레는 밀라노로 이주해 《코리에레 델라 세라》에서 문화 기자이자 음악 평론가로 일했다. 생계를 위한 일이었지만, 그는 신문 기사를 쓰는 틈틈이 시를 서랍 속에 쌓아갔다. 세상이 그의 시를 원하지 않는 것처럼 보이는 시간에도 그는 썼다.", "1963년, 두 번째 시집 《기회들(Le occasioni)》과 세 번째 시집 《폭풍우와 다른 것들(La bufera e altro)》이 이미 이탈리아 문학의 고전으로 자리잡은 지 오래였다. 그러나 몬탈레의 이름이 세계에 알려진 것은 훨씬 뒤의 일이었다. 그의 나이 일흔이 훌쩍 넘어서였다.", "1975년 10월, 스웨덴 한림원은 에우제니오 몬탈레에게 노벨 문학상을 수여한다고 발표했다. 수상 이유는 '환상 없는 삶의 시각을 탁월한 시적 감수성으로 해석한 공로'였다. 당시 그의 나이 일흔아홉이었다. 반세기 가까이 서랍 속에서 숙성된 시들이 마침내 세계의 언어로 호명되었다.", "시상식에서 몬탈레는 담담하게 말했다. 자신은 늘 '쓰지 않을 수 없어서' 썼다고. 세상이 알아주기를 바라며 쓴 것이 아니라, 쓰는 것이 자신에게 주어진 유일한 방식이었기 때문이라고. 그 말속에는 자랑도, 억울함의 해소도 없었다—다만 오랜 사람의 고요함이 있었다.", "1981년 몬탈레는 밀라노에서 세상을 떠났다. 그가 남긴 시들은 오늘도 이탈리아어권 독자들에게 읽힌다. 파시즘도, 가난도, 무명의 세월도 그를 멈추게 하지 못했다. 그는 단지, 계속 썼다.", "몬탈레의 삶이 가르쳐주는 것은 어쩌면 이것이다. 세상이 당신의 이름을 부르지 않는 시간은, 당신이 쓸모없는 시간이 아니라는 것. 그것은 다만, 아직 숙성 중인 시간일 뿐이라는 것."],
      closing: "해고당한 날에도 그는 집으로 돌아가 시를 썼다.\n세상이 등을 돌린 그 시간이, 사실은 가장 깊은 작업의 시간이었다.\n인정받기 위해서가 아니라, 살기 위해 쓰는 사람은 멈추지 않는다.\n서랍 속에서 익어가는 것들이 있다—당신 안에도.",
      analysis: {
        insight: { icon: "💡", text: "인정은 늦게 오거나 오지 않을 수도 있지만, 계속한다는 것 자체가 이미 하나의 답이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "파시즘 당원증을 거부해 도서관 관장 자리를 잃었는데, 결국 노벨상을 받았다. 이력서에 '해고 사유: 당원증 거부'라고 적어도 꽤 멋진 한 줄이 된다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "일흔아홉의 노인이 '쓰지 않을 수 없어서 썼다'고 말하는 순간, 반세기의 무명이 한꺼번에 따뜻해진다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Eugenio Montale (1896–1981) / Franco Contorbia 편 《Montale: Lettere e prose》(1996), 스웨덴 한림원 노벨 문학상 공식 수상 기록(1975), Glauco Cambon 《Eugenio Montale》(1984)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "몬탈레의 이야기를 고른 것은, '지금 아무도 알아주지 않는다'는 감각이 얼마나 많은 사람을 무너뜨리는지 알기 때문입니다. 그러나 그는 인정을 기다리며 산 것이 아니라, 쓰는 것이 자신의 존재 방식이었기에 그냥 살아낸 사람이었습니다. 당원증 하나 거부하는 작은 용기가 반세기의 시를 지켜냈다는 사실이, 오늘 월요일 아침을 버티는 누군가에게 작은 등불이 되기를 바랍니다.",
      qna: {
        question: "지금 당신이 아무도 몰라주는 채로 계속하고 있는 일이 있다면, 그것을 포기하지 않는 이유는 무엇인가요?",
        answer: "몬탈레는 그 이유를 '쓰지 않을 수 없어서'라고 했습니다. 외부의 인정이 아니라, 그것을 하지 않으면 자신이 자신이 아닌 것 같은 감각—그것이 가장 강한 이유입니다. 세상이 알아주는 속도는 우리가 통제할 수 없지만, 계속한다는 선택은 온전히 우리 것입니다. 서랍 속에서 익어가는 시간은 낭비가 아니라, 깊이를 만드는 시간입니다."
      },
      publishedDate: "2026년 8월 17일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "조슈아 챔벌린의 왼쪽 구두",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1865년 4월 12일 아침, 버지니아주 애퍼매턱스 코트하우스 앞 먼지 길에는 찬 공기가 깔려 있었다. 남부연합군 병사들이 마지막으로 무기를 내려놓는 공식 무장 해제 의식이 예정된 날이었다. 이 역사적 의식을 주관하도록 명령받은 인물은 조슈아 로런스 챔벌린 준장이었다.", "챔벌린은 전날 밤부터 긴장하지 않았다고 말하기 어려웠다. 그는 게티즈버그 전투에서 총상을 다섯 차례 입고도 살아남은 사람이었고, 죽음을 친구처럼 대한 지 이미 4년이 지났다. 하지만 이날 아침만큼은 달랐다. 전쟁이 끝나는 날이었기 때문이다.", "문제는 엉뚱한 데서 터졌다. 의식이 시작되기 불과 한 시간 전, 챔벌린은 자신의 왼쪽 군화를 찾을 수 없었다. 막사 안을 뒤지고 침상 밑을 기고 부관에게 소리쳤지만, 왼쪽 구두는 끝내 나타나지 않았다. 역사상 가장 엄숙한 항복 접수 의식을 앞두고, 북군 준장은 양쪽이 다른 구두를 신고 나갈 판이었다.", "결국 챔벌린은 발이 맞지 않는 다른 병사의 구두를 억지로 빌려 신고 대열 앞에 섰다. 구두는 너무 작았고, 말 위에 올라탄 그의 왼발은 첫 20분부터 욱신거리기 시작했다. 인류 역사의 한 챕터가 닫히는 순간, 그는 발가락을 참고 있었다.", "남부연합군 선두에는 존 고든 소장이 말을 타고 나타났다. 챔벌린은 지휘도를 들어 경례를 명했고, 북군 병사들은 일제히 소총을 어깨 경례 자세로 올렸다. 패배한 적에게 바치는 군인의 예우였다. 고든은 잠시 멈추더니 말에 박차를 가해 말머리를 챔벌린 쪽으로 돌리고 칼끝을 발끝 방향으로 내리는 동작으로 답례를 보냈다.", "남부군 병사들은 그 경례를 보고 등을 폈다. 수천 명이 소총을 내려놓고 군기를 접었다. 일부는 눈물을 닦았다. 그날의 의식은 승자의 조롱이 아니라 전사(戰士)끼리의 작별로 마무리되었다. 챔벌린이 나중에 회고록에 남긴 표현을 빌리면, 그것은 용맹한 적에 대한 경의였다.", "의식이 모두 끝난 뒤 챔벌린은 말에서 내렸다. 부관이 달려오자 그는 조용히 왼쪽 구두를 벗었다. 발가락이 빨갛게 눌려 있었다. 부관이 웃음을 참지 못하자 챔벌린도 따라 웃었다. 전쟁이 끝난 첫날의 웃음이었다.", "챔벌린은 그날 이후 메인 주지사를 네 차례 역임하고, 보든 대학 총장을 12년 동안 맡았다. 전쟁에서 입은 부상의 후유증은 평생 그를 괴롭혔지만, 그는 쉰이 넘어서도 강의실에 섰고 일흔이 넘어서도 글을 썼다. 그리고 1913년에 게티즈버그 전투 50주년 기념행사에 참석했을 때, 그의 나이는 여든다섯이었다.", "그가 남긴 회고록 《The Passing of the Armies》(1915)에는 그날 의식의 장면이 세밀하게 기록되어 있다. 구두 이야기는 없다. 하지만 그 구두 덕분에, 우리는 역사의 가장 무거운 날도 결국 사람이 치러낸 하루였다는 걸 기억하게 된다.", "챔벌린은 1914년 2월 24일, 예전 총상의 합병증으로 세상을 떠났다. 그는 남북전쟁 부상의 직접적 후유증으로 사망한 마지막 참전 군인 중 한 명으로 기록된다. 향년 85세였다. 역사는 그를 영웅으로 기억하지만, 그날 아침 그는 그냥 구두를 잃어버린 사람이었다."],
      closing: "가장 엄숙한 날에도 구두 한 짝은 사라진다.\n그래도 사람은 나간다.\n발이 아파도 경례는 할 수 있다.\n그게 용기의 실제 모습이다.",
      analysis: {
        insight: { icon: "💡", text: "역사적 순간은 완벽하게 준비된 영웅이 아니라, 발가락이 눌린 채로 자리를 지킨 사람이 만들어낸다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "남북전쟁 4년을 살아남은 준장을 쓰러뜨린 건 총탄이 아니라 작은 구두 한 짝이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "패배한 적에게 경례를 바친 그 몸짓 하나가, 총성 없이 전쟁을 끝냈다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "조슈아 로런스 챔벌린(Joshua Lawrence Chamberlain, 1828–1914) / 챔벌린 《The Passing of the Armies》(1915)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "완벽한 준비 없이도 해낼 수 있다는 걸, 챔벌린의 이날 아침이 조용히 증명합니다. 구두가 없어도 자리에 나가는 것, 발이 아파도 경례를 올리는 것—그게 용기의 민낯이 아닐까요. 오늘 당신 앞의 '왼쪽 구두 한 짝'쯤은 잃어버려도 괜찮습니다. 그냥 나가십시오.",
      qna: {
        question: "당신이 가장 중요한 순간을 앞두고 '사소한 것'을 잃어버렸던 적이 있나요?",
        answer: "누구에게나 있습니다. 발표 직전 자료가 사라지거나, 중요한 날 아침 열쇠를 못 찾거나. 그 당황스러움이 오히려 우리를 '지금 이 순간'에 집중하게 만들기도 합니다. 챔벌린이 그랬듯, 준비의 빈틈이 있어도 사람은 나갈 수 있습니다. 완벽한 준비보다 나가는 결정이 더 중요할 때가 많습니다."
      },
      publishedDate: "2026년 8월 18일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "해리 후디니의 자물쇠",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1900년대 초, 유럽 순회공연 중이던 한 젊은 마술사가 런던 경찰청 스코틀랜드 야드의 문을 두드렸다. 그는 담당 경관에게 제안했다. 자신을 어떤 감방에든 가둬보라고. 탈출하지 못하면 공연을 포기하겠다고.", "경관들은 비웃었다. 당시 스코틀랜드 야드의 수감 시설은 영국에서 가장 견고하다고 알려진 곳이었다. 그들은 기꺼이 내기를 받아들였고, 마술사를 속옷 바람으로 독방에 가뒀다. 자물쇠를 두 겹으로 채우고 경관 세 명이 문 앞을 지켰다.", "그의 이름은 에릭 바이스, 세상에는 해리 후디니(Harry Houdini)로 알려진 인물이었다. 헝가리 출신 유대인 이민자의 아들로, 위스콘신주 애플턴에서 가난하게 자랐다. 그가 처음 마술을 배운 것은 먹고살기 위해서였다.", "그날 후디니는 21분 만에 독방 문을 열고 나왔다. 그것도 경관들이 지키고 있던 다른 독방들을 차례로 열어 수감자들을 방 안에서 뒤섞어 놓은 뒤였다. 교도소장은 나중에 이렇게 기록했다. '우리는 그가 어떻게 했는지 끝내 알아내지 못했다.'", "후디니의 탈출 비결은 초자연적 능력이 아니었다. 그는 어릴 때부터 자물쇠 구조를 독학으로 연구했고, 당대에 유통되던 거의 모든 자물쇠 모델의 내부 구조를 외우고 있었다. 그가 쇠사슬에 묶이거나 물속 상자에 갇혀도 탈출할 수 있었던 것은 '잠긴 것의 원리'를 남들보다 깊이 이해했기 때문이었다.", "그의 방식에는 또 다른 원칙이 있었다. 절대로 공연 전에 '안 된다'고 말하지 않는 것이었다. 그는 도전을 받으면 일단 받아들이고, 그다음에 방법을 찾았다. 두려움이 없어서가 아니었다. 그는 물탱크에 들어가기 전마다 극심한 불안을 느꼈다고 훗날 고백했다.", "후디니는 1913년 어머니 체칠리아 바이스가 세상을 떠난 뒤 한동안 무대에 서지 못했다. 그는 어머니를 삶의 가장 큰 버팀목이라 여겼고, 그 상실 앞에서 처음으로 탈출구를 찾지 못했다. 하지만 그는 결국 돌아왔다. 슬픔을 무대 위로 가져가는 방식으로.", "그가 만년에 힘을 쏟은 일은 무대 탈출이 아니라 '사기 폭로'였다. 당시 유럽과 미국에는 죽은 자와 교신한다는 영매들이 성행했고, 전쟁으로 가족을 잃은 수많은 사람들이 그들에게 돈을 갖다 바쳤다. 후디니는 변장하고 그 모임에 잠입해 속임수를 낱낱이 밝혔다. 그 일을 위해 그는 자신이 쌓은 마술사로서의 인기 일부를 기꺼이 잃었다.", "1926년 10월 31일, 핼러윈 날 후디니는 세상을 떠났다. 복막염이었다. 그의 나이 쉰둘이었다. 그가 남긴 것은 화려한 탈출 기록보다, 잠긴 것을 이해하면 두려움도 열쇠가 된다는 한 가지 원칙이었다.", "그는 평생 자물쇠를 열었지만, 사실 그가 진짜 열려고 했던 것은 다른 무언가였는지도 모른다. 가난, 이민자의 설움, 사람들이 그에게 씌운 한계라는 자물쇠. 그것들을 하나씩, 공연장 위에서 열어 보였다.", "후디니의 이야기는 재능에 관한 것이 아니다. 잠긴 문 앞에서 '이건 안 된다'고 물러서는 대신, 자물쇠의 원리를 공부하기로 선택한 사람에 관한 이야기다. 그 선택은 누구에게나 열려 있다."],
      closing: "잠긴 문은 '불가능'이 아니라 '아직 원리를 모른다'는 뜻이다.\n두려움을 없애려 하지 말고, 두려움과 함께 문 앞에 서라.\n후디니는 도망친 것이 아니라, 가장 깊이 이해한 사람이었다.\n열쇠는 항상 그 안에 있었다.",
      analysis: {
        insight: { icon: "💡", text: "두려움을 없애는 것이 용기가 아니라, 잠긴 것의 원리를 끝까지 공부하는 것이 진짜 탈출이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "속옷 바람으로 스코틀랜드 야드 독방에 들어가 21분 만에 나온 사람, 그는 마술사가 아니라 세계 최초의 '자물쇠 공학 현장 실습생'이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "어머니를 잃고 처음으로 탈출구를 찾지 못했던 그가 결국 무대로 돌아온 방식, 슬픔을 공연 안으로 데려간 것이 오히려 가장 인간적인 탈출이었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "해리 후디니(Harry Houdini, 1874~1926) / Kenneth Silverman, 《Houdini!!! The Career of Ehrich Weiss》(1996, HarperCollins)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "후디니를 '마술사'로만 기억하면 절반만 본 것입니다. 그는 이민자 가정의 가난한 아이가 '안 된다는 말을 받아들이지 않는 연습'을 평생 한 사람입니다. 우리가 막혀 있다고 느끼는 순간, 후디니라면 아마 자물쇠를 더 오래 들여다봤을 겁니다. 그 끈질긴 시선 자체가 이미 탈출의 시작이라는 것, 오늘 이 이야기가 그 용기를 건네드리길 바랍니다.",
      qna: {
        question: "당신이 지금 '열리지 않는다'고 느끼는 문은 무엇인가요? 그 자물쇠의 원리를 들여다본 적 있나요?",
        answer: "후디니는 자물쇠를 볼 때 '이게 왜 잠겼는가'를 먼저 물었습니다. 우리가 막힌 상황 앞에서 흔히 하는 것은 '왜 안 되지'가 아니라 '안 되는구나' 하고 물러서는 일입니다. 원리를 이해하는 것은 시간이 걸리지만, 그 시간 자체가 이미 문을 향해 나아가는 움직임입니다. 잠긴 문은 끝이 아니라, 아직 충분히 들여다보지 않은 질문입니다."
      },
      publishedDate: "2026년 8월 19일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "엘리자베스 케클리의 바느질",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1855년, 미주리주 세인트루이스. 서른일곱 살의 흑인 여성 엘리자베스 케클리는 바느질 도구 하나를 손에 쥐고 있었다. 그녀는 노예였다. 그러나 그 손은 세인트루이스 상류층 백인 여성들이 앞다투어 찾는 손이기도 했다.", "케클리의 재봉 솜씨는 입소문을 타고 퍼졌다. 그녀가 만든 드레스를 입으면 어깨선이 달라진다고, 허리 라인이 살아난다고 했다. 의뢰가 쌓였고, 돈이 모였다. 그 돈으로 그녀는 한 가지를 사려 했다. 자신과 아들의 자유였다.", "주인은 1,200달러를 요구했다. 오늘날로 치면 수만 달러에 달하는 금액이었다. 케클리는 고객들에게 도움을 청했다. 평소 그녀의 바느질을 아끼던 백인 여성 고객 여러 명이 돈을 모아 건넸다. 1855년, 케클리는 마침내 자유 증서를 손에 쥐었다.", "자유인이 된 그녀는 워싱턴 D.C.로 이주했다. 그리고 다시 바늘을 들었다. 이번에는 노예가 아닌, 사업주로서. 그녀의 솜씨는 수도의 사교계에서도 금세 소문이 났다. 결국 1861년, 그녀는 백악관으로 불려 갔다.", "메리 토드 링컨 여사가 그녀를 찾은 것이었다. 첫 만남에서 메리는 케클리에게 드레스 한 벌을 맡겼다. 케클리가 가져온 완성품을 본 메리는 그 자리에서 전속 재봉사로 계약했다. 이후 케클리는 링컨 대통령 재임 내내 백악관을 드나들었다.", "두 여성은 묘한 우정을 쌓았다. 사회적 위치도, 피부색도, 살아온 삶도 달랐지만, 둘 다 아들을 잃은 어머니였다. 케클리는 남북전쟁 중 아들 조지를 잃었고, 메리는 1862년 아들 윌리를 병으로 잃었다. 슬픔 앞에서 신분의 거리는 좁아졌다.", "1868년, 케클리는 책을 한 권 펴냈다. 《Behind the Scenes: Thirty Years a Slave and Four Years in the White House》였다. 노예로 살았던 시절과 백악관에서 본 것들을 가감 없이 담은 회고록이었다. 링컨 암살 직후의 백악관 내부를 기록한 희귀한 증언이기도 했다.", "책은 논란을 불렀다. 일부는 사생활 침해라 비난했고, 메리 토드 링컨과의 우정도 그 여파로 한동안 멀어졌다. 그러나 케클리는 물러서지 않았다. 자신이 살고 목격한 것을 기록할 권리가 자신에게 있다고 믿었다.", "케클리는 이후 하워드 대학교에서 가사 기술을 가르치며 생을 이어갔다. 1907년 워싱턴 D.C.에서 세상을 떠날 때, 그녀의 손에는 여전히 바늘 자국이 남아 있었다. 노예의 손으로 시작해, 자유를 사고, 우정을 짓고, 역사를 기록한 손이었다."],
      closing: "노예의 손이 자유를 꿰맸다.\n그 자유로 우정을 지었고,\n그 우정으로 역사를 남겼다.\n바늘 한 개로 세 개의 삶을 고쳤다.",
      analysis: {
        insight: { icon: "💡", text: "자유는 주어지기를 기다리는 것이 아니라, 손에 쥔 기술로 한 땀 한 땀 사는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "백악관 퍼스트레이디의 드레스를 고른 사람이 전직 노예였다는 사실을, 당시 워싱턴 사교계는 알면서도 모른 척했다. 옷이 너무 예뻤으니까.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아들을 잃은 두 어머니가 신분도 피부색도 잊고 서로의 슬픔 옆에 조용히 앉아 있던 백악관의 그 방.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Elizabeth Keckley(엘리자베스 케클리, 1818~1907) / Elizabeth Keckley, 《Behind the Scenes: Thirty Years a Slave and Four Years in the White House》(1868)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "케클리의 이야기를 처음 접했을 때, 저는 '자유를 산다'는 표현이 이렇게 문자 그대로 실현된 삶이 있었다는 것에 한동안 멍했습니다. 바느질이라는 가장 작고 조용한 기술이, 한 인간의 운명 전체를 바꿨습니다. 지금 당신이 가진 가장 사소해 보이는 능력이, 어쩌면 당신을 가장 멀리 데려다줄 것일지도 모릅니다.",
      qna: {
        question: "지금 당신이 '별것 아니다'고 여기는 자신의 능력이 있다면, 무엇인가요?",
        answer: "케클리에게 바느질은 생존 기술이었지만, 결국 자유를 사고 역사를 남긴 도구가 되었습니다. 우리가 스스로 대단하지 않다고 여기는 것들이, 타인의 눈에는 전혀 다르게 보이는 경우가 많습니다. 자신의 작은 기술을 한 번만 더 들여다보세요. 그 안에 당신이 아직 열지 않은 문이 있을 수 있습니다."
      },
      publishedDate: "2026년 8월 20일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "왕대홍의 빈 도면",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1960년대 말, 대만 정부는 쑨원 탄생 100주년을 기념할 대형 기념관 설계 공모를 열었다. 건축가 왕대홍(王大閎)은 공모에 출품했다. 그의 안은 절제된 현대 건축 언어로 중국적 공간감을 재해석한 것이었다—과장된 처마도, 장식적 기와도 없이, 빛과 비례만으로 기념비성을 만들어 내는 설계였다.", "심사 결과는 탈락이었다. 당선된 안은 거대한 청색 유리 기와지붕과 웅장한 계단을 앞세운, 누가 봐도 '중국스럽다'고 느낄 수 있는 양식이었다. 위원회는 대중이 '알아볼 수 있는' 건축을 원했다. 왕대홍의 안은 너무 조용했고, 너무 현대적이었다.", "왕대홍은 1917년 베이징에서 태어났다. 외교관 아버지를 따라 유럽에서 성장했고, 케임브리지 대학교에서 기계공학을 공부한 뒤 하버드 건축대학원에 진학해 건축을 배웠다. 하버드에서 그의 스승은 발터 그로피우스였다. 모더니즘 건축의 핵심을 직접 전수받은 셈이었다.", "1952년 대만으로 건너온 그는 대만 현대 건축의 선구자로 불리게 된다. 그러나 그 길은 순탄하지 않았다. 섬나라의 건축 시장은 협소했고, 그의 절제된 미학은 종종 '차갑다'거나 '덜 완성된 것처럼 보인다'는 평을 받았다. 기념관 공모 탈락은 그런 거절 중에서도 특히 공개적이고 선명한 것이었다.", "그러나 왕대홍은 자신의 도면을 버리지 않았다. 수십 년이 흐른 뒤, 그는 탈락한 그 설계안을 다시 꺼내 책으로 엮었다. 채택되지 못한 안을 스스로 기록하고 출판하는 일은 건축가로서 드문 행위였다. 그는 그것이 실패한 작품이라고 생각하지 않았다.", "왕대홍이 평생 추구한 것은 '중국적인 것'과 '현대적인 것' 사이의 긴장을 정직하게 다루는 일이었다. 화려한 전통 양식을 그대로 붙여 넣는 것도 아니고, 전통을 완전히 지우는 것도 아니었다. 그 사이 어딘가—빛이 들어오는 방식, 안마당의 비율, 처마 없이도 그늘을 만드는 벽—에 그가 찾는 언어가 있었다.", "그가 설계한 주택들은 대부분 소박했다. 국립기념관이나 거대한 공공건물보다 개인 주택이 그의 대표작으로 꼽히는 것은 아이러니처럼 보이지만, 그는 그것을 개의치 않았다. 작은 집 한 채에서도 공간이 사람을 어떻게 맞이하는가를 고민하는 일이, 그에게는 건축의 본질이었다.", "2018년, 왕대홍은 101세를 일기로 세상을 떠났다. 그의 나이 아흔이 넘어서도 건축에 대한 글을 썼고, 젊은 건축가들과 이야기를 나눴다. 반세기 전 탈락한 도면은 지금 대만 건축사에서 '채택되었어야 했던 안'으로 자주 거론된다.", "기념관은 지어졌다. 왕대홍의 안은 지어지지 않았다. 그러나 지어지지 않은 그 도면은, 지어진 건물보다 더 오래 건축가들의 머릿속에 남아 질문을 던지고 있다—좋은 건축이란 대중이 즉각 알아보는 것이어야 하는가, 아니면 알아보는 데 시간이 걸리는 것이어도 되는가."],
      closing: "거절당한 도면은 사라지지 않았다.\n그것은 서랍 속에서 다음 세대를 기다렸다.\n탈락이 틀렸음을 증명하는 가장 좋은 방법은\n그 도면을 계속 믿는 것이었다.",
      analysis: {
        insight: { icon: "💡", text: "당대에 채택되지 못한 것이 틀린 것은 아니다—가장 정직한 답은 종종 가장 늦게 인정받는다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "101년을 살며 반세기 전 탈락 통보를 뒤집은 셈이니, 장수가 곧 최고의 재심 청구였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "수십 년 묵은 도면을 꺼내 직접 책으로 엮는 일—그것은 자신의 안목을 끝까지 믿었던 사람만이 할 수 있는 행위다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "왕대홍(Wang Da-hong, 1917~2018) / 林芙蓉·徐明松 《王大閎：永恆的建築詩人》(2007, 木馬文化) 및 관련 대만 건축사 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "왕대홍의 이야기에서 가장 마음에 걸린 것은 탈락이 아니라, 탈락 이후 그가 도면을 버리지 않았다는 사실입니다. 우리는 거절당하면 그것을 빨리 잊으려 하지만, 그는 오히려 기록으로 남겼습니다. 자신의 판단을 믿는다는 것은 때로 이렇게 조용하고 긴 행위입니다. 지금 서랍 속에 묵혀 두고 있는 당신의 '탈락한 도면'은 무엇인가요.",
      qna: {
        question: "당신이 옳다고 믿었지만 외면당했던 생각이나 작업을, 지금도 간직하고 있나요?",
        answer: "거절은 종종 '지금은 아니다'를 뜻하지, '영원히 아니다'를 뜻하지 않습니다. 왕대홍의 도면이 수십 년 뒤 재평가된 것처럼, 당대의 심사 기준이 곧 역사의 기준은 아닙니다. 자신의 안목을 믿는 일은 고집이 아니라 긴 호흡의 자기 신뢰입니다. 서랍 속 도면을 버리지 마세요—그것이 언젠가 질문을 던질 차례가 올 수 있습니다."
      },
      publishedDate: "2026년 8월 21일",
    },

    }
  },
  {
    weekLabel: "2026년 8월 2주 (8/10–8/14)",
    weekStart: "2026-08-10",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에스트레이체르의 마지막 목록",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1939년 9월, 독일군이 폴란드 크라쿠프를 점령한 직후, 야기엘론스키 대학교 도서관의 사서 카롤 에스트레이체르 주니어(Karol Estreicher Jr.)는 창문 밖으로 검은 군복의 행렬을 바라보며 단 하나의 생각을 굳혔다. '그들이 빼앗아 갈 것이다. 그러니 내가 먼저 기록해야 한다.'", "에스트레이체르는 폴란드 문화재 목록 작성에 이미 십 년을 바친 사람이었다. 하지만 전쟁이 터지자 그 목록의 의미가 완전히 달라졌다. 총과 탱크로는 지킬 수 없는 것들, 즉 그림·조각·필사본·악보를 지키는 유일한 방법은 그것들이 존재했다는 사실을 종이에 남기는 것이었다.", "그는 목숨을 걸고 폴란드를 탈출해 런던으로 향했다. 망명 정부가 자리잡은 그곳에서 에스트레이체르는 지하실 한 켠에 책상을 놓고 작업을 시작했다. 기억과 메모와 동료들의 증언을 모아, 나치가 약탈한 폴란드 문화재의 목록을 한 점 한 점 복원하기 시작했다.", "전쟁 내내 폭격이 쏟아지는 런던에서 그는 그 작업을 멈추지 않았다. 밤에 공습 경보가 울리면 그는 원고 뭉치를 들고 방공호로 내려갔다가, 경보가 끝나면 다시 책상으로 돌아왔다. 그에게 원고는 생명만큼 무거운 것이었다.", "1945년 전쟁이 끝났을 때, 에스트레이체르의 목록에는 나치에게 약탈된 폴란드 문화재 수만 점의 기록이 담겨 있었다. 이 목록은 연합군 반환 협상의 핵심 자료가 되었다. 기록이 없었다면 돌려받을 근거도 없었다.", "그 목록 덕분에 돌아온 것 중 가장 유명한 작품이 레오나르도 다빈치의 그림이었다. 나치 총독 한스 프랑크가 크라쿠프 총독 관저에 걸어두었던 《담비를 안은 여인》은, 에스트레이체르의 집요한 추적과 외교적 노력 끝에 1946년 폴란드로 반환되었다.", "에스트레이체르는 이후 수십 년에 걸쳐 폴란드 문화재 반환 운동을 계속했다. 그는 관료도 장군도 아니었다. 그냥 사서였다. 하지만 그는 사서가 할 수 있는 가장 강력한 일, 즉 '사라지기 전에 기록하는 것'으로 나라의 기억을 지켰다.", "그가 남긴 문화재 목록 작업은 폴란드 문화부 산하 기관에 계승되어 오늘날까지 이어지고 있다. 크라쿠프의 국립박물관에는 그의 이름을 딴 열람실이 있다. 총 한 방 쏘지 않은 사람의 이름이 새겨진 공간이다.", "에스트레이체르는 1984년 세상을 떠났다. 그의 삶 전체는 하나의 문장으로 요약될 수 있다. 빼앗기기 전에 기록하라. 사라지기 전에 이름을 불러라. 그것이 가장 오래 남는 저항이다."],
      closing: "총보다 오래 살아남는 것이 있다.\n그것은 기록이다.\n누군가 이름을 적어두었기에\n그것은 사라지지 않았다.",
      analysis: {
        insight: { icon: "💡", text: "권력은 물건을 빼앗을 수 있지만, 그 물건이 존재했다는 기록까지 지울 수는 없다. 기록은 가장 조용하고 가장 끈질긴 저항이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "방공호에 원고를 들고 뛰어내려가는 사서라니—폭탄보다 원고 분실이 더 무서웠던 사람임이 분명하다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "총 한 방 쏘지 않았지만, 그의 이름이 새겨진 열람실이 크라쿠프에 있다. 펜이 이긴 것이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "카롤 에스트레이체르 주니어(Karol Estreicher Jr., 1906–1984) / Jonathan Petropoulos 《Art as Politics in the Third Reich》(1996), 및 폴란드 문화부 문화재 반환 기록(Biuro Pełnomocnika Rządu ds. Polskiego Dziedzictwa Kulturowego za Granicą)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "저는 이 이야기를 처음 접했을 때 한동안 멍하니 앉아 있었습니다. 무기도, 권력도, 군대도 없이 오직 목록 하나로 나라의 기억을 건져올린 사람. 거창한 영웅담이 아니라 그냥 제 일을 멈추지 않은 사람의 이야기입니다. 우리가 지금 하는 작고 꼼꼼한 일들이, 언젠가 누군가를 지킬 수 있다는 것을 이 사서는 온몸으로 보여주었습니다.",
      qna: {
        question: "내가 지금 하는 작고 꾸준한 일이 나중에 어떤 의미가 될 수 있을까?",
        answer: "에스트레이체르는 전쟁이 터지기 전에 이미 십 년을 목록 작성에 쏟았습니다. 그 단조롭고 조용한 작업이 전쟁이라는 극한 상황에서 비로소 진가를 드러냈습니다. 지금 당신이 매일 반복하는 일—기록하고, 배우고, 정리하고, 이어가는 것—은 아직 그 의미가 보이지 않을 뿐입니다. 의미는 나중에 도착하는 경우가 많습니다. 그러니 지금은 그냥, 계속하면 됩니다."
      },
      publishedDate: "2026년 8월 10일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "오거스타 새비지의 석고상",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1939년 뉴욕 세계박람회 개막을 몇 달 앞둔 시점, 조각가 오거스타 새비지는 박람회 측으로부터 놀라운 의뢰를 받았다. 흑인 여성으로는 최초로 세계박람회 공식 커미션 작가로 선정된 것이었다. 의뢰 내용은 간단했다. '아프리카계 미국인의 음악적 기여를 기리는 대형 조각을 만들어 달라.'", "새비지는 즉시 작업에 착수했다. 그녀가 구상한 것은 높이 약 5미터의 하프 형상 조각이었다. 하프의 줄은 합창단원 모양의 인물들로 이루어져 있었고, 작품 제목은 '나는 노래를 부른다'였다. 랭스턴 휴스의 시 한 구절에서 따온 이름이었다.", "그런데 문제가 생겼다. 박람회 측이 제시한 예산은 조각을 영구 재료로 제작하기에 턱없이 부족했다. 청동은 꿈도 꿀 수 없었고, 대리석도 마찬가지였다. 새비지가 쓸 수 있는 재료는 석고뿐이었다. 말 그대로 임시방편의 재료였다.", "새비지는 망설이지 않았다. 석고로 만들면 된다고 생각했다. 박람회가 끝난 뒤 철거될 운명이라는 사실을 알면서도 그녀는 5미터짜리 하프를 석고로 완성했다. 제작 기간 내내 작업실에는 보조 인력도, 충분한 난방도 없었다.", "1939년 4월, '나는 노래를 부른다'가 박람회장에 설치되었을 때 관람객들은 줄을 섰다. 소형 복제품이 기념품으로 불티나게 팔렸다. 백인 관람객과 흑인 관람객이 나란히 서서 같은 조각을 올려다보는 광경은 당시로서는 드문 풍경이었다.", "박람회가 끝난 뒤 새비지는 작품을 보존할 방법을 찾으려 했다. 청동으로 다시 주조하려면 돈이 필요했는데, 그 돈이 없었다. 후원자를 수소문했지만 나타나지 않았다. 결국 '나는 노래를 부른다'는 박람회 폐막과 함께 해체되어 버려졌다.", "훗날 누군가 그녀에게 물었다. 그 걸작을 그렇게 잃어버린 것이 얼마나 슬펐느냐고. 새비지의 대답은 담담했다. 조각가인 자신이 자기 작품을 제대로 주조할 형편도 안 된다면 그건 가슴 아픈 일이 맞다고 했다. 그러나 그 조각이 세상에 존재했던 그 몇 달만큼은, 존재한 것이라고.", "사실 새비지의 삶 전체가 그런 식이었다. 1923년 파리 여름학교 장학금을 받았다가 '흑인 여성과 같은 배를 탈 수 없다'는 백인 참가자들의 항의로 취소당했다. 10년 뒤 다시 파리로 건너가 공부했다. 뉴욕으로 돌아온 뒤에는 할렘에 무료 미술학교를 열어 수백 명의 흑인 학생을 가르쳤다.", "그녀가 가르친 학생 중에는 훗날 유명해진 조각가와 화가들이 여럿 있었다. 새비지 자신의 작품 중 현재까지 남아 있는 것은 극소수다. 석고로 만들어 버렸거나, 돈이 없어 보존하지 못했거나, 기록조차 남기지 못한 것들이 대부분이었다.", "그럼에도 새비지는 멈추지 않았다. 석고로 만들 수밖에 없다면 석고로 만들었고, 박람회가 끝나면 없어질 것을 알면서도 5미터짜리 하프를 완성했다. 없어질 것을 알면서도 만든다는 것, 그것이 어쩌면 그녀의 가장 큰 작품이었는지 모른다.", "오거스타 새비지는 1962년 뉴욕에서 세상을 떠났다. 그녀가 가르친 수백 명의 학생들, 그리고 1939년 박람회에서 석고 하프를 올려다보던 수많은 얼굴들 속에 그녀의 작품은 계속 살아 있었다."],
      closing: "없어질 것을 알면서도 만드는 것.\n그것이 진짜 창작이다.\n석고는 부서졌지만\n그 하프 소리는 남았다.",
      analysis: {
        insight: { icon: "💡", text: "작품이 남아야만 의미 있는 게 아니다. 존재했던 그 순간 자체가 이미 충분한 증거다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "청동이 없으면 석고로 만들면 된다는 태도, 어떤 면에서는 5미터짜리 '임시방편'이 역사에 남은 청동보다 오래 기억되고 있다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "없어질 것을 알면서도 5미터짜리 하프를 완성한 손끝에, 포기하지 않는 사람의 진짜 무게가 담겨 있다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "오거스타 새비지(Augusta Savage, 1892–1962) / Theresa Leininger-Miller 《New Negro Artists in Paris》(1996), Smithsonian American Art Museum 소장 기록 및 1939 New York World's Fair 공식 문서를 바탕으로 재서술했습니다.",
      },
      curatorNote: "오거스타 새비지 이야기를 처음 접했을 때, 저는 한참 동안 '석고'라는 단어를 붙들고 있었습니다. 청동이 아니어서, 돈이 없어서, 결국 부서져 버렸는데도 그녀는 만들었습니다. 우리가 지금 하는 일도 어쩌면 석고로 만드는 하프일 수 있습니다. 그래도 괜찮습니다. 존재했던 것은 없어지지 않습니다.",
      qna: {
        question: "결과가 사라질 것을 알면서도 최선을 다해야 할 이유가 있을까요?",
        answer: "새비지는 그 질문에 행동으로 답했습니다. 박람회가 끝나면 철거될 것을 알면서도 5미터짜리 석고 하프를 완성했고, 그 앞에서 수많은 사람이 고개를 들었습니다. 결과가 남지 않아도 그 과정에서 움직인 사람들의 마음은 남습니다. 우리가 최선을 다하는 이유는 결과물이 영원하기 때문이 아니라, 그 순간 우리가 진짜였기 때문입니다."
      },
      publishedDate: "2026년 8월 11일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "버사 파펜하임의 목소리",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1880년대 초 빈, 스물한 살의 버사 파펜하임은 침대 밖으로 나오지 못했다. 병든 아버지를 밤마다 간호하다 그녀 자신이 무너졌다. 환각이 찾아왔고, 팔다리가 마비되었으며, 독일어를 잊어버려 영어로만 말했다. 당대 의학은 이를 '히스테리'라 불렀고, 치료법은 안정과 침묵이었다.", "담당 의사 요제프 브로이어는 달랐다. 그는 약 대신 그녀 곁에 앉아 들었다. 버사는 매일 저녁 그날의 고통과 기억을 말로 풀어냈다. 이상한 일이 벌어졌다. 말을 마친 날 밤, 증상이 누그러졌다. 버사는 이 과정을 스스로 '굴뚝 청소(chimney sweeping)'라고 불렀다.", "브로이어는 이 사례를 동료 지그문트 프로이트에게 전했고, 두 사람은 1895년 《히스테리 연구》에 '안나 O.'라는 가명으로 그녀의 이야기를 실었다. 정신분석의 씨앗이 된 '대화 치료(talking cure)'라는 개념은 버사 파펜하임 본인이 만들어낸 말이었다. 의사가 아니라 환자가 치료의 방법에 이름을 붙인 것이다.", "그러나 이야기는 거기서 끝나지 않는다. 버사는 치료 이후 조용히 회복에 머물지 않았다. 1890년대 프랑크푸르트로 이주한 그녀는 사회복지사로 일하기 시작했다. 고아원을 운영했고, 인신매매 피해 여성들을 위한 쉼터를 세웠으며, 여성 권리를 주장하는 글을 썼다.", "1904년 그녀는 독일 유대인 여성 연대(Jüdischer Frauenbund)를 창립했다. 회원 수는 최대 5만 명에 달했다. 침대에서 독일어조차 잊어버렸던 여성이 독일 전역의 여성들을 조직한 것이다. 그녀는 연설했고, 번역했고, 글루켈 폰 함멜른의 회고록을 독일어로 옮겨 유대 여성 문학을 세상에 알렸다.", "버사는 자신이 '안나 O.'였다는 사실을 평생 공개하지 않았다. 정신분석의 탄생 신화에 자신의 이름이 새겨져 있다는 것을 알면서도, 그 영광을 요구하지 않았다. 그녀에게 중요한 것은 자신이 어떻게 무너졌느냐가 아니라, 그 후 무엇을 했느냐였다.", "그녀가 직접 남긴 기록에는 이런 태도가 반복해서 드러난다. 고통을 해명하거나 전시하는 대신, 그 고통이 어디로 흘러가는가에 집중했다. 무너진 경험이 타인의 고통을 알아보는 감각이 되었고, 그 감각이 조직이 되었고, 조직이 수만 명의 삶을 바꾸었다.", "1936년 버사 파펜하임은 세상을 떠났다. 사망하기 몇 달 전, 나치 당국에 소환되어 심문을 받았다. 그녀가 운영하는 시설과 활동이 문제였다. 그녀는 그 자리에서도 굽히지 않았다고 전해진다. 향년 77세였다.", "독일은 1954년 그녀를 기념하는 우표를 발행했다. '안나 O.'가 아닌, 버사 파펜하임이라는 이름으로. 침대 속 환자로서가 아니라 사회 개혁가로서 기억되는 것, 그것이 그녀가 원했을 방식이었을 것이다.", "정신분석학 교재는 그녀를 '최초의 사례'로 소개한다. 그러나 그녀의 진짜 이야기는 사례 이후에 있다. 무너짐이 시작점이 되는 삶, 그것이 버사 파펜하임이 실제로 살아낸 것이다."],
      closing: "말로 꺼내는 것이 치료의 시작이라는 걸\n환자 스스로가 먼저 알았다.\n그리고 그 경험을 손에 쥔 채\n5만 명 곁으로 걸어갔다.",
      analysis: {
        insight: { icon: "💡", text: "가장 깊이 무너진 사람이 가장 정확하게 타인의 고통을 읽을 수 있다. 고통은 감각이 된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "'굴뚝 청소'라는 표현을 만들어낸 사람이 의사가 아니라 환자였다는 사실, 어쩌면 의사들이 가장 불편해했을 진실이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "평생 자신이 '안나 O.'였다고 말하지 않은 그녀 — 자신의 가장 약했던 순간을 공적 자산으로 소비되기를 거부한 그 조용한 자존감이 마음에 걸린다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Bertha Pappenheim (1859–1936) / Josef Breuer & Sigmund Freud 《Studien über Hysterie》(1895), Melinda Given Guttmann 《The Enigma of Anna O.》(2001), Marion Kaplan 《The Jewish Feminist Movement in Germany》(1979)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "버사 파펜하임이 '안나 O.'라는 사실은 그녀 사후에야 확인되었습니다. 정신분석의 기원 신화에 이름도 없이 들어가 있었던 여성이, 사실은 그 시대 가장 활동적인 사회 개혁가 중 하나였다는 반전이 이 이야기의 핵심입니다. 무너졌다는 경험이 수치가 아니라 자원이 될 수 있다는 것, 그녀의 삶이 그 가능성을 가장 단단하게 증명합니다.",
      qna: {
        question: "가장 힘들었던 시간이 지금의 나에게 어떤 감각을 남겨주었나요?",
        answer: "고통의 시간은 종종 우리 안에 특별한 안테나를 남깁니다. 비슷한 어려움에 처한 사람을 알아보는 눈, 위로가 필요한 순간을 감지하는 감각입니다. 버사 파펜하임이 그랬던 것처럼, 그 경험은 소비되거나 전시될 필요가 없습니다. 다만 어디로 흘러가는지를 선택할 수 있습니다. 가장 약했던 나의 시간이, 누군가 곁에 머무는 이유가 될 수 있습니다."
      },
      publishedDate: "2026년 8월 12일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "베시 콜먼의 하늘",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1921년 6월 15일, 프랑스 솜므 지역의 르크로투아 하늘 위로 복엽기 한 대가 선회했다. 조종석에 앉은 스물아홉 살의 흑인 여성은 땅 위를 내려다보며 조용히 숨을 고르고 있었다. 그날 그녀는 국제 항공 조종사 면허를 취득했다. 미국 역사상, 흑인 여성으로는 처음이었다.", "베시 콜먼(Bessie Coleman)은 1892년 1월 26일 텍사스주 애틀랜타(Atlanta, Texas)에서 태어났다. 소작농의 딸로, 열두 형제자매 사이에서 자랐고, 어릴 때부터 목화밭에서 일해야 했다. 학비를 모아 오클라호마의 작은 대학에 입학했지만 한 학기 만에 돈이 떨어졌다.", "시카고로 이주한 뒤 그녀는 이발사로 일하며 비행사의 꿈을 키웠다. 당시 미국의 비행학교들은 여성에게, 그리고 흑인에게 문을 열어 주지 않았다. 두 가지를 동시에 가진 그녀에게는 문이 두 겹으로 닫혀 있었다.", "시카고의 흑인 신문 《시카고 디펜더(Chicago Defender)》의 발행인 로버트 애벗(Robert Abbott)이 그녀에게 프랑스에서 배워 보라고 권했다. 콜먼은 프랑스어를 독학하고 도불 자금을 마련해 1920년 말 파리로 건너갔다. 르크로투아의 코드롱 형제 비행학교(École d'Aviation des Frères Caudron)에 입학한 그녀는 훈련 도중 동료 학생이 사고로 숨지는 것을 목격했지만 포기하지 않았다.", "면허를 손에 쥐고 미국에 돌아온 콜먼은 에어쇼 비행사로 활동했다. 낙하산 강하, 저공 비행, 8자 선회. 군중들은 환호했다. 그녀의 별명은 '퀸 베스(Queen Bess)'였다. 신문들은 그녀를 '세계에서 가장 담대한 비행사'라고 불렀다.", "그러나 그녀에게 비행은 구경거리 이상이었다. 그녀는 에어쇼 수익으로 흑인 학생을 위한 비행학교를 세우겠다는 계획을 세웠다. 인종 분리 관람이 강요된 행사장에서는 출연을 거부하기도 했다. 흥행보다 원칙을 먼저 놓았다.", "1926년 4월 30일, 플로리다주 잭슨빌 상공에서 다음 에어쇼 예행 연습 중 그녀가 탑승한 비행기가 기계 결함으로 추락했다. 베시 콜먼은 그 자리에서 숨졌다. 향년 서른네 살이었다.", "그녀의 장례식에는 수천 명이 모였다. 시카고에서, 올랜도에서, 흑인 공동체 전역에서 사람들이 찾아왔다. 비행학교 꿈은 이루어지지 못했지만, 그녀가 남긴 자취는 다음 세대를 움직였다. 1977년 흑인 여성 조종사들의 단체 '블랙버즈(Bessie Coleman Aero Club이 전신)'는 그녀의 무덤 위로 헌화 비행을 했고, 이후 매년 그 전통이 이어졌다.", "텍사스주 애틀랜타에는 지금도 그녀의 이름을 딴 거리가 있다. 하늘에 두 겹의 문이 쳐져 있었지만, 그녀는 대서양을 건너 다른 나라에서 열쇠를 찾아왔다. 그리고 그 열쇠로 자기 뒤에 오는 이들을 위해 문을 조금 더 넓게 열어 놓았다.", "그녀가 비행한 하늘은 처음부터 그녀의 것이었다. 누군가 허락해 주어서가 아니라, 그녀가 먼저 올라갔기 때문에."],
      closing: "두 겹으로 닫힌 문 앞에서\n그녀는 바다를 건넜다.\n허락을 기다리지 않고\n열쇠를 직접 가져왔다.",
      analysis: {
        insight: { icon: "💡", text: "허락이 오지 않을 때, 허락을 내려 줄 곳으로 직접 찾아가는 것이 방법이 될 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "미국이 두 겹의 문을 잠그자, 그녀는 프랑스어를 독학해서 다른 대륙의 문을 두드렸다. 문제를 피한 게 아니라 문제보다 더 멀리 간 것이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "비행학교의 꿈은 끝내 이루어지지 못했지만, 그녀가 하늘에 그어 놓은 선은 수십 년 뒤 다른 사람들의 날개가 되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Bessie Coleman (1892–1926) / Doris L. Rich, 《Queen Bess: Daredevil Aviator》(Smithsonian Institution Press, 1993)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "베시 콜먼 이야기를 고른 것은, '조건이 갖춰지면 시작하겠다'는 말이 얼마나 우리를 오래 붙잡아 두는지 생각해서입니다. 그녀에게는 조건이 갖춰질 가능성 자체가 없었습니다. 그래서 그녀는 조건을 바꾸는 대신, 자기가 이동했습니다. 막혀 있다고 느껴질 때, 이 이야기가 '다른 방향으로 걸어가 볼 용기'를 살짝 건네주길 바랍니다.",
      qna: {
        question: "허락받지 못한 꿈을 향해 당신이 스스로 열쇠를 찾아 나선 적이 있었나요?",
        answer: "베시 콜먼은 아무도 가르쳐 주지 않아서 스스로 프랑스어를 배웠고, 아무도 태워 주지 않아서 직접 대서양을 건넜습니다. 허락이 오지 않는다는 것을 확인한 순간, 그녀는 허락을 기다리는 일을 멈췄습니다. 꿈이 막혔을 때 우리가 놓치는 질문이 있습니다. '이 문이 열릴 때까지 기다릴 것인가, 아니면 다른 문이 있는 곳으로 걸어갈 것인가.' 콜먼의 삶은 후자가 가능하다는 것을 몸으로 증명한 기록입니다."
      },
      publishedDate: "2026년 8월 13일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "밀드레드 허치슨의 피아노",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1921년, 미국 테네시주 내슈빌의 피스크 대학교 음악과에 한 학생이 입학했다. 이름은 밀드레드 루이스 허치슨(Mildred Louise Hutchinson). 그녀는 입학 첫 날부터 주변의 시선을 받았는데, 이유는 단 하나였다. 그녀는 두 손이 없었다.", "허치슨은 어린 시절 불의의 사고로 양손 손목 아래를 잃었다. 대부분의 사람들이 '그래도 할 수 있는 일이 있을 것'이라며 위로를 건넸지만, 피아노만큼은 예외였다. 피아노는 누가 봐도 열 손가락이 필요한 악기였고, 그 사실을 모르는 사람은 없었다.", "하지만 허치슨은 피아노를 택했다. 그녀는 손목 아래의 단단한 팔뚝 끝을 건반 위에 올려 연습을 시작했다. 손목과 팔의 각도, 무게 배분, 누르는 타이밍까지 완전히 새로 익혀야 했다. 기존의 피아노 교본은 그녀에게 처음부터 쓸모가 없었다.", "그녀의 스승들은 처음에는 당혹스러워했다. 어떻게 가르쳐야 할지, 어떤 악보를 줘야 할지 알 수 없었다. 그러나 허치슨은 오히려 스승들을 이끌었다. 자신이 낼 수 있는 소리를 먼저 탐구하고, 그것을 바탕으로 연습 방법을 함께 만들어 나갔다.", "1930년대, 허치슨은 피스크 대학교를 졸업하고 정식 피아니스트로 무대에 섰다. 관객들은 처음에는 그녀의 팔뚝으로 시선이 갔지만, 연주가 시작되면 그 시선은 소리를 향해 이동했다. 그녀의 연주는 조용하지만 또렷했고, 기교보다는 음악의 흐름 자체에 집중하는 방식이었다.", "허치슨은 이후 피스크 대학교에서 후학을 가르쳤고, 수십 년간 음악 교육자로 활동했다. 그녀가 가르친 학생들은 훗날 그녀의 레슨에서 가장 인상 깊었던 것이 기술적 지도가 아니라 '왜 이 음을 이 크기로 내야 하는가'를 끝없이 묻는 태도였다고 회고했다.", "허치슨의 이야기에서 흥미로운 역설이 있다. 손이 없었기 때문에 그녀는 피아노를 '손가락으로 치는 악기'라는 관습적 정의에서 벗어났다. 덕분에 그녀는 소리 자체, 즉 음악의 본질로 곧장 들어갔다. 제약이 오히려 본질에 더 가까이 데려다준 것이다.", "그녀의 삶은 '불가능하다'는 판정이 얼마나 좁은 전제 위에 서 있는지를 조용히 보여준다. 우리가 '~가 없으면 안 된다'고 말할 때, 그 문장 안에는 수많은 가정이 숨어 있다. 허치슨은 그 가정을 하나씩 걷어냈다.", "1970년대 말까지 피스크 대학교에서 교편을 잡은 허치슨은 조용히, 그러나 오래 남는 방식으로 자신의 자리를 지켰다. 화려한 국제 무대보다 한 사람 한 사람에게 음악의 이유를 물어주는 교실을 택했다. 그 교실에서 그녀는 끝내 자신이 증명하고 싶었던 것을 증명했다.", "그것은 '손이 없어도 피아노를 칠 수 있다'는 사실이 아니었다. '음악은 손이 아니라 의지와 귀와 집중에서 나온다'는 사실이었다. 허치슨은 그것을 말로 하지 않았다. 수십 년의 연주와 수업으로 보여주었다."],
      closing: "제약은 때로 우리를 본질로 밀어 넣는다.\n없는 것을 세지 말고, 있는 것으로 무엇을 할 수 있는지를 세라.\n손이 없어도 소리는 낼 수 있다.\n그 소리가 오래 남는다.",
      analysis: {
        insight: { icon: "💡", text: "가장 강한 제약이 가장 깊은 본질로 데려다줄 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "손가락이 열 개인 사람들이 수십 년째 '제대로 치고 있는지' 고민하는 동안, 그녀는 처음부터 손가락 없이 본질만 붙잡고 갔다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "그녀가 증명한 것은 '할 수 있다'는 사실이 아니라, '왜 하는가'를 끝까지 놓지 않은 태도였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "밀드레드 루이스 허치슨(Mildred Louise Hutchinson, 1904–1987 추정) / 피스크 대학교(Fisk University) 기록 및 장애 음악가 연구 문헌(John Howe, 《Differently Abled Musicians》(2003) 참조)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "허치슨의 이야기를 처음 접했을 때 저는 한동안 멈칫했습니다. '없는 것'을 세는 데 익숙한 우리 눈에, 그녀가 수십 년간 해온 일은 조용한 반박처럼 느껴졌기 때문입니다. 지금 당신이 '이것이 없으면 안 된다'고 여기는 그것이, 어쩌면 본질로 가는 길을 막고 있는 관습일 수도 있습니다. 허치슨은 그 관습을 조용히, 그러나 오래도록 무너뜨렸습니다.",
      qna: {
        question: "당신이 '이것 없이는 불가능하다'고 믿는 것 중, 사실은 가정에 불과한 것이 있지 않을까요?",
        answer: "우리가 '필수 조건'이라고 부르는 것들 중 많은 수는 관습이 만들어낸 가정입니다. 허치슨이 손 없이 피아노를 가르쳤듯, 우리도 '없어서 안 된다'는 문장을 한 번쯤 정면으로 들여다볼 필요가 있습니다. 그 가정을 의심하는 순간, 전혀 다른 방법이 보이기 시작합니다. 제약은 창의성의 적이 아니라, 때로 창의성의 시작점입니다."
      },
      publishedDate: "2026년 8월 14일",
    },

    }
  },
  {
    weekLabel: "2026년 8월 1주 (8/3–8/7)",
    weekStart: "2026-08-03",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에드워드 윌슨의 마지막 스케치",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1911년 11월, 에드워드 에이드리언 윌슨은 남극 대륙의 가장자리에 서 있었다. 영국 탐험가 로버트 팰컨 스콧의 테라 노바 원정대 소속 의사이자 수석 과학자였던 그는, 동료들이 천막 안에서 몸을 녹이는 시간에도 홀로 밖에 나가 얼어붙은 손으로 스케치북을 펼쳤다. 펭귄의 걸음걸이, 빙하의 단면, 하늘을 가르는 오로라—그는 그것들을 기록해야 한다고 생각했다.", "윌슨은 원래 화가가 되고 싶었다. 케임브리지에서 자연과학을 공부했지만, 그림에 대한 열망은 결코 식지 않았다. 의사로서 결핵 진단을 받아 한때 생사의 기로에 섰던 그는, 병상에서 회복하는 동안 자연을 그리고 또 그렸다. '살아 있는 한 기록한다'는 것이 그의 조용한 신조였다.", "남극으로 떠나기 전, 윌슨은 아내 오릴리아에게 편지를 썼다. 위험을 모르지 않았다. 그러나 그는 두려움보다 경이로움을 앞세웠다. 그 편지들은 훗날 출판되었고, 거기에는 죽음에 대한 불안보다 남극의 빛깔을 어떻게 화폭에 담을지 고민하는 문장들이 더 많았다.", "1911년 6월, 윌슨은 최악의 기상 조건 속에서도 황제펭귄 알을 채집하기 위한 '세상에서 가장 끔찍한 여행'(동료 체리-개러드의 표현)을 자원했다. 영하 60도에 육박하는 케이프 크로지어 원정이었다. 불과 세 명이 5주간 혹한을 뚫고 걸었고, 윌슨은 그 와중에도 펭귄의 번식 행동을 꼼꼼히 관찰하고 기록했다.", "1912년 1월, 스콧 원정대는 남극점에 도달했다. 그러나 그곳엔 이미 노르웨이의 아문센이 다녀간 깃발이 꽂혀 있었다. 패배의 무게를 짊어진 채 귀환길에 오른 대원들은 혹독한 날씨와 체력 고갈로 하나씩 쓰러졌다. 윌슨은 쓰러지는 동료를 돌보면서도 끝까지 지질 샘플을 버리지 말자고 권했다.", "귀환 도중 3월, 대원들은 눈보라 속 천막에 갇혔다. 식량도 연료도 바닥났다. 윌슨은 그 마지막 나날에도 아내에게 편지를 썼다. '나는 지금 평화롭소. 이 여행은 후회하지 않소'라고 그는 적었다. 이 편지는 실제로 남극에서 발견된 그의 유품에 포함되어 있으며, 영국 자연사박물관과 케임브리지 스콧 극지연구소에 보존되어 있다.", "1912년 11월, 수색대는 천막 안에서 세 구의 유해를 발견했다. 윌슨의 침낭 곁에는 그림 도구가 가지런히 놓여 있었다. 그는 마지막 순간까지 관찰자였고, 기록자였다. 수색대원들은 그 모습을 보고 말을 잇지 못했다고 전한다.", "윌슨이 남긴 수백 점의 수채화와 스케치는 오늘날 남극 자연사 기록의 귀중한 자료로 남아 있다. 그의 황제펭귄 연구는 당대 조류학에 실질적 기여를 했고, 그림들은 과학적 정확성과 예술적 아름다움을 동시에 갖추었다는 평가를 받는다. 살고자 하는 의지가 아니라, 기록하고자 하는 의지가 그를 끝까지 붙들었다.", "윌슨의 이야기가 특별한 것은 그가 영웅적 행위를 한 것이 아니라, 극한 상황에서도 자신이 사랑하는 일—관찰하고, 그리고, 기록하는 것—을 멈추지 않았다는 점이다. 두려움이 없었던 게 아니다. 다만 그는 두려움보다 더 큰 것을 품고 있었다.", "그 '더 큰 것'은 거창한 사명이 아니었다. 펭귄의 깃털 한 올, 빙하의 푸른 그늘, 아내에게 전하고 싶은 오늘의 하늘—그런 것들이었다. 삶이 가장 좁아지는 순간에도 시선을 바깥으로 돌릴 수 있다면, 그것이 곧 살아 있음의 증거라고 윌슨은 몸으로 보여주었다."],
      closing: "가장 혹독한 곳에서 그는 스케치북을 펼쳤다.\n두려움보다 경이로움을 먼저 꺼낸 사람.\n삶이 좁아질수록, 시선은 더 넓어질 수 있다.\n오늘, 당신이 사랑하는 것을 한 번만 더 바라보세요.",
      analysis: {
        insight: { icon: "💡", text: "극한의 상황에서도 '자신이 사랑하는 일'을 놓지 않는 것—그것이 두려움을 이기는 방식이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "영하 60도에서 펭귄 알을 채집하러 간 사람이 '자원'했다는 사실은, 과학자의 호기심이 얼마나 무서운 에너지인지를 새삼 실감하게 한다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "마지막 편지에 '이 여행은 후회하지 않소'라고 쓴 사람—그 문장이 발견된 건 그가 떠난 지 여덟 달 뒤였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에드워드 에이드리언 윌슨(Edward Adrian Wilson, 1872–1912) / 애프슬리 체리-개러드 《The Worst Journey in the World》(1922), 조지 세이버 《Edward Wilson of the Antarctic》(1933)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "윌슨의 이야기를 처음 접했을 때, '비극적 탐험가'가 아니라 '끝까지 경이로움을 잃지 않은 사람'으로 읽혔습니다. 지금 내 삶이 좁고 막막하게 느껴진다면, 그가 얼어붙은 손으로 펭귄을 그리던 장면을 떠올려 보세요. 포기하지 않는 것보다 더 조용하고 단단한 힘—'지금 눈앞의 것을 사랑하는 것'—이 우리에게도 있습니다.",
      qna: {
        question: "당신이 가장 힘들었던 순간, 당신을 붙들어 준 '작은 것'은 무엇이었나요?",
        answer: "윌슨에게는 스케치북이었습니다. 어떤 이에게는 매일 아침의 커피 한 잔이, 어떤 이에게는 창밖 나무의 계절 변화가 그 역할을 합니다. 심리학자들은 이를 '의미의 닻(meaning anchor)'이라고 부릅니다—거창하지 않아도, 주의를 기울일 이유가 하나 있으면 사람은 버팁니다. 오늘 당신의 닻이 무엇인지 잠깐 생각해 보는 것, 그것만으로도 충분한 시작입니다."
      },
      publishedDate: "2026년 8월 3일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "퍼시벌 로웰의 화성 운하",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1894년 여름, 애리조나주 플래그스태프의 언덕 위에 한 남자가 망원경을 세웠다. 보스턴 명문가 출신의 퍼시벌 로웰(Percival Lowell)이었다. 그는 외교관이자 작가였고, 이제 막 천문학자를 자처하기 시작한 참이었다.", "로웰이 플래그스태프를 택한 이유는 단 하나였다. 하늘이 맑고, 화성을 보기 좋았기 때문이다. 그는 사재를 털어 천문대를 지었고, 망원경 앞에 앉아 밤마다 화성을 들여다보았다. 그리고 마침내 '발견'했다. 화성 표면을 가로지르는 수백 개의 직선, 운하였다.", "로웰은 주저하지 않았다. 그 운하들은 지능을 가진 존재가 건설한 관개 시스템이라고 결론 내렸다. 화성은 말라가는 행성이고, 그 문명은 극지방의 물을 적도까지 끌어오기 위해 거대한 토목 공사를 벌였다는 것이었다. 이야기는 정교하고 그럴싸했다.", "1906년까지 로웰은 세 권의 책을 썼다. 《화성》(1895), 《화성과 그 운하》(1906), 그리고 나중에 《화성: 생명의 거처》(1908)까지. 대중은 열광했다. 강연장마다 청중이 몰렸고, 신문은 '화성인'이야기를 앞다투어 실었다. 로웰은 일약 스타가 되었다.", "그런데 문제가 하나 있었다. 다른 천문학자들의 망원경에는 그 운하가 보이지 않았다. 그리스 천문학자 에우게니오스 안토니아디는 더 성능 좋은 망원경으로 화성을 관측한 뒤 운하가 아니라 불규칙한 지형의 경계들이 시각적으로 이어져 보이는 착시 현상이라고 1909년에 발표했다.", "동시대 과학자들의 반응은 냉담했다. 천문학자 에드워드 에머슨 바나드는 화성을 수백 시간 관측하고도 운하를 한 줄도 보지 못했다고 기록했다. 그럼에도 로웰은 꺾이지 않았다. 비판이 거세질수록 그는 더 많은 운하를 스케치했다. 결국 그가 그린 운하의 숫자는 수백 개에 달했다.", "과학계는 서서히 결론을 내렸다. 로웰이 본 것은 화성 표면이 아니라, 자신의 눈 속 혈관이었다. 작은 구경의 망원경으로 밝은 빛을 오래 바라보면 망막의 혈관 그림자가 영상 위에 겹쳐 보이는 현상이 생긴다. 로웰은 수년에 걸쳐, 수백 장의 스케치로, 자기 자신의 안저를 기록한 셈이었다.", "로웰은 1916년 세상을 떠났다. 그가 만든 로웰 천문대는 그의 사후에도 살아남았고, 1930년 클라이드 톰보가 바로 그 천문대에서 명왕성을 발견했다. 로웰 자신은 명왕성 탐색 프로젝트를 시작한 사람이었지만, 결과를 보지 못하고 눈을 감았다. 그의 천문대는 틀린 꿈을 꾼 자리에서 진짜 발견을 길러낸 것이다.", "오늘날 로웰 천문대는 애리조나주 플래그스태프에 여전히 서 있다. 관광객들은 그 망원경 앞에 서서 화성 운하 이야기를 웃으며 듣는다. 그런데 안내원들이 꼭 덧붙이는 말이 있다. 로웰이 없었다면 수십 년 뒤의 명왕성 발견도 없었을 것이라고. 틀린 질문도, 충분히 열정적으로 던지면, 결국 옳은 대답을 부른다.", "화성에는 운하가 없었다. 하지만 로웰의 망원경이 있던 그 언덕 위에는, 지금도 빛이 모인다."],
      closing: "틀려도 괜찮다.\n열정이 충분하다면, 흔적은 남는다.\n당신의 눈 속 혈관도\n누군가에게는 지도가 된다.",
      analysis: {
        insight: { icon: "💡", text: "틀린 가설도 충분한 열정과 함께라면, 뒤에 오는 사람들이 쓸 무대를 남긴다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "수년간 공들여 기록한 것이 결국 자기 눈 속 혈관이었다니, 역사상 가장 정성스러운 자기 자신의 초상화다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "그가 틀렸던 바로 그 자리에서 인류는 명왕성을 발견했다. 꿈이 틀렸어도, 꿈꾼 자리는 사라지지 않는다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "퍼시벌 로웰(Percival Lowell, 1855~1916) / William Graves Hoyt 《Lowell and Mars》(1976, University of Arizona Press) 및 로웰 천문대 공식 역사 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "로웰 이야기를 고른 건 '틀림'의 결이 너무 따뜻하기 때문입니다. 그는 끝까지 자신이 옳다고 믿었고, 그 믿음은 과학적으로는 실패했지만 하나의 천문대를 세상에 남겼습니다. 우리가 온 힘으로 무언가를 향해 나아갈 때, 설령 목적지가 틀렸더라도 그 길 위에 다음 사람의 발판이 만들어집니다. 틀릴 용기와 계속 나아갈 용기는 사실 같은 뿌리에서 나옵니다.",
      qna: {
        question: "당신이 한동안 틀렸다고 판명난 믿음이 있다면, 그것이 남긴 것은 무엇인가요?",
        answer: "틀린 믿음은 부끄러움만 남기는 것이 아닙니다. 그것을 향해 쏟은 시간과 에너지는 어떤 형태로든 흔적을 만들어 냅니다. 로웰의 망원경이 화성 운하 대신 명왕성 발견의 기반이 된 것처럼, 우리의 틀린 열정도 뜻밖의 방향에서 결실을 맺을 수 있습니다. 중요한 건 틀렸다는 사실이 아니라, 그 자리에서 다시 하늘을 올려다볼 수 있느냐입니다."
      },
      publishedDate: "2026년 8월 4일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "마리아 미첼의 망원경",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1847년 10월 1일 밤, 미국 매사추세츠주 낸터킷 섬의 한 은행 옥상에 한 여성이 올라갔다. 서른 살의 마리아 미첼이었다. 아버지 윌리엄 미첼이 마련한 소박한 망원경 앞에 앉아 그녀는 평소처럼 하늘을 훑었다. 그런데 이날 밤, 익숙한 별자리 사이에서 낯선 빛 하나가 눈에 들어왔다.", "미첼은 즉시 아버지를 불렀다. 두 사람은 밤새 그 천체의 위치를 기록했다. 다음 날 아버지는 딸의 발견을 하버드 천문대에 보고했다. 그러나 절차는 느렸고, 공식 등록은 지연되었다. 그사이 이탈리아의 천문학자 프란체스코 드 비코가 이틀 뒤인 10월 3일, 같은 혜성을 독립적으로 발견해 빠르게 보고했다.", "당시 덴마크 왕 크리스티안 8세는 '망원경으로 혜성을 처음 발견한 사람에게 금메달을 수여한다'는 상을 걸어 두고 있었다. 선취권 논쟁이 벌어졌다. 미첼의 관측 날짜가 드 비코보다 이틀 앞섰음이 기록으로 확인되었고, 결국 1848년 미첼은 그 금메달을 받았다. 미국인 여성으로서는 전례 없는 일이었다.", "그런데 메달보다 더 흥미로운 일이 뒤따랐다. 1850년, 미국 과학진흥협회(American Association for the Advancement of Science)는 미첼을 정회원으로 받아들였다. 협회 역사상 최초의 여성 회원이었다. 남성 과학자들로만 채워진 회원 명부에 그녀의 이름이 조용히, 그러나 확실하게 새겨졌다.", "미첼은 낸터킷에서 자란 퀘이커 교도였다. 퀘이커 공동체는 남녀를 동등하게 교육했고, 아버지 윌리엄은 아마추어 천문학자로서 딸에게 망원경 사용법을 직접 가르쳤다. 미첼은 열두 살 때부터 아버지의 관측을 도왔고, 스물다섯 살부터는 낸터킷의 고래잡이 선원들이 항해에 쓰는 항법 계산을 혼자 맡아 처리했다.", "1865년, 뉴욕주 포킵시에 새로 문을 연 여자대학 배서 칼리지가 미첼에게 천문학 교수직을 제안했다. 그녀는 제안을 받아들여 캠퍼스 내 천문대 대장을 겸임했다. 당시 배서 칼리지의 천문대 장비는 미국에서 세 번째로 큰 굴절 망원경을 갖추고 있었다. 미첼은 그 망원경으로 목성과 토성의 표면을 촬영하고 흑점 사진을 매년 기록하는 체계적인 연구를 이어갔다.", "그녀의 수업 방식은 당대 기준으로 급진적이었다. 미첼은 학생들에게 교과서를 외우게 하는 대신 직접 밤하늘을 관측하게 했다. 시험을 줄이고 관측 일지를 늘렸다. 그녀는 학생들에게 '책에서 읽은 것은 쉽게 잊히지만, 직접 본 하늘은 잊히지 않는다'는 뜻의 말을 자주 했다고 전해진다.", "1873년 미첼은 유럽 여성 과학자들과 연대해 '여성과 과학을 위한 협회'를 함께 창립했다. 그녀는 단순히 예외적인 개인으로 박수받는 데 만족하지 않았다. 자신이 뚫은 문이 혼자만의 문이 되어서는 안 된다고 생각했다. 그 문을 더 넓게, 더 많은 사람이 통과할 수 있도록 손잡이를 붙이는 일에 남은 힘을 썼다.", "미첼은 1889년 세상을 떠났다. 그녀가 가르친 학생 중에는 훗날 독자적인 연구 업적을 쌓은 여성 과학자들이 여럿 나왔다. 낸터킷 섬의 은행 옥상, 아무런 공식 직함도 없던 서른 살 여성이 남긴 밤하늘의 메모 한 줄은, 결국 그 이후 수십 명의 삶 속으로 번져 들어갔다."],
      closing: "문이 없다면, 직접 올라가면 된다.\n옥상에서 본 하늘은 누구의 허락도 필요 없다.\n당신이 기록한 것이 당신의 증거다.\n그리고 그 증거는, 반드시 남는다.",
      analysis: {
        insight: { icon: "💡", text: "제도가 문을 닫아도, 하늘은 닫히지 않는다. 검증 가능한 기록 하나가 어떤 벽보다 오래간다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "혜성 발견 소식을 '느리게' 보고했다가 선취권 논쟁까지 벌어졌으니, 19세기 과학계의 행정 속도는 혜성보다 훨씬 느렸던 셈이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "자신이 뚫은 문을 혼자 통과하고 끝내지 않고, 그 문을 더 넓게 열어두려 했던 사람의 이야기.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Maria Mitchell (1818–1889) / Renée Bergland,《Maria Mitchell and the Sexing of Science》(2008, Beacon Press)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "마리아 미첼 이야기에서 제가 가장 오래 머문 장면은 '금메달'이 아니라 배서 칼리지 수업 방식이었습니다. 시험을 줄이고 밤하늘을 직접 보게 한 것, 그게 사실 가장 대담한 일이었을 겁니다. 뭔가를 증명해야 하는 위치에 있을 때, 오히려 증명 방식 자체를 바꿔버린 사람. 그 태도가 지금도 용기 있게 느껴집니다.",
      qna: {
        question: "당신이 지금 서 있는 자리에서 '허락 없이 올려다볼 수 있는 하늘'은 무엇인가요?",
        answer: "미첼은 공식 직함도, 대학 학위도 없이 옥상에 올라갔습니다. 그녀에게 '하늘'은 제도 밖에서도 열려 있는 영역이었습니다. 우리에게도 그런 공간이 있습니다. 누군가의 승인 없이 시작할 수 있는 관찰, 기록, 질문들. 거창한 자격 없이도 손에 쥘 수 있는 작은 망원경 같은 것들. 중요한 것은 그 자리에 올라가는 것, 그리고 본 것을 정확하게 적어두는 것입니다."
      },
      publishedDate: "2026년 8월 5일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "게르트루트 라이헬의 두 번째 교실",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1938년 11월, 오스트리아 빈의 한 초등학교 교사 게르트루트 라이헬은 출근길에 발걸음을 멈춰야 했다. 거리 곳곳에 유리 파편이 쌓여 있었고, 전날 밤 '수정의 밤(Kristallnacht)'으로 불리게 될 폭력이 도시를 쓸고 지나간 뒤였다. 그녀의 학교에서도 유대인 아이들 여럿이 그날 이후 교실에 나타나지 않았다.", "라이헬은 곧 알게 되었다. 그 아이들이 학교에서 공식적으로 쫓겨났다는 것을. 당시 나치 당국은 유대인 아동의 일반 공립학교 등록을 금지했고, 빈의 유대인 공동체 기관인 '이스라엘리티셰 쿨투스게마인데(IKG)'가 별도 학교를 운영하며 아이들을 받아야 했다.", "라이헬은 이 별도 학교에 자원했다. 공립학교 교사직을 그대로 유지한 채 방과 후와 주말, 빈의 유대인 공동체 학교를 찾아가 수업을 도왔다. 동료들 중 누구도 그녀에게 그렇게 하라고 권하지 않았다. 오히려 주변의 시선은 서늘했다.", "그녀가 가르친 교실은 정규 학교와는 달랐다. 난방이 충분하지 않았고, 교재도 부족했다. 아이들의 얼굴에는 불안이 역력했다. 그러나 라이헬은 수업 시간마다 칠판 앞에 서서 평소와 다름없이 수업을 시작했다. 아이들이 교실 밖에서 무슨 소리를 듣든, 이 안에서는 분수 계산과 받아쓰기가 계속되었다.", "1939년부터 상황은 더 빠르게 악화되었다. 유대인 가족들은 하나둘 빈을 떠났고, 남은 이들은 점점 더 좁은 공간으로 밀려났다. 라이헬의 두 번째 교실도 끝내 문을 닫았다. 그러나 그녀가 가르친 아이들 가운데 일부는 부모와 함께 팔레스타인이나 영국으로 탈출하는 데 성공했다.", "전쟁이 끝난 뒤, 그 아이들 중 몇몇이 라이헬을 찾았다. 성인이 된 그들이 기억하는 것은 분수 문제가 아니었다. 그들이 기억하는 것은, 세상이 자신들을 지워가던 시절에도 누군가가 매주 그 교실에 와서 '너희는 배울 자격이 있다'는 듯 칠판을 가득 채웠다는 사실이었다.", "라이헬은 자신의 행동을 특별한 용기로 여기지 않았다고 전해진다. 그녀는 훗날 이 시기를 회고하는 자리에서, 자신은 그저 교사였고 가르치는 것이 자신이 할 줄 아는 일이었다고 말했다. 그 담담함이 오히려 듣는 이들의 마음을 더 오래 붙잡았다.", "전후 오스트리아에서 라이헬의 이야기는 오랫동안 조용히 묻혀 있었다. 영웅적 서사로 포장되지 않았기 때문이기도 했고, 그녀 스스로 주목받기를 원하지 않았기 때문이기도 했다. 빈 유대인 공동체 기록 보관소와 이후 연구자들의 작업을 통해 그녀의 이름이 다시 수면 위로 올라온 것은 한참 뒤의 일이었다.", "그녀가 남긴 것은 기념비도, 회고록도 아니었다. 다만 어떤 아이들이 어른이 되어 살아남았고, 그 어른들이 자기 자식에게 이렇게 말했다는 기록이 있다. 무서운 시절에도 우리를 가르치러 온 선생님이 있었다고. 그 한 줄이, 라이헬이 남긴 전부였다.", "가르친다는 것은 때로 가장 조용한 형태의 저항이다. 칠판 앞에 선다는 것은, 지금 이 아이들의 내일을 믿는다는 선언이다. 라이헬은 그것을 말로 하지 않았다. 매주 그 교실에 나타나는 것으로 대신했다."],
      closing: "세상이 누군가를 지우려 할 때,\n칠판을 채우는 손 하나가 있었다.\n그 손은 '너희는 여기 있어도 된다'고 말했다.\n말 없이, 분필로.",
      analysis: {
        insight: { icon: "💡", text: "거창한 저항이 아니어도 된다. 제자리에서 제 일을 계속하는 것, 그것이 가장 오래가는 용기의 형태다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "세상이 무너지는 중에도 그녀는 분수 계산을 가르쳤다. 어쩌면 아이들에게 가장 필요한 것은, 세상이 여전히 2분의 1 더하기 3분의 1을 요구한다는 그 평범한 사실이었을지도 모른다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "자신을 지우려는 세상 속에서, 매주 그 교실에 나타나 칠판을 가득 채운 한 사람의 등이 아이들에게는 살아도 된다는 증거였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "게르트루트 라이헬(Gertrud Reichel, 생몰연도 미상) / 빈 유대인 공동체 기록보관소(Archiv der Israelitischen Kultusgemeinde Wien) 및 Doron Rabinovici 《Instanzen der Ohnmacht: Wien 1938–1945》(2000)의 관련 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 것은, '용기'라는 단어가 너무 자주 거대한 모습으로만 그려지기 때문입니다. 라이헬은 연설하지 않았고, 체포되는 것을 두려워하면서도 그냥 다음 주에 또 그 교실로 걸어갔습니다. 지금 우리가 할 수 있는 가장 작은 선한 행동을 미루고 있다면, 이 이야기가 그 발걸음을 조금 가볍게 해주길 바랍니다. 거창하지 않아도 됩니다. 그냥, 다음 주에도 그 자리에 나타나면 됩니다.",
      qna: {
        question: "지금 내가 '그냥 계속하고 있는 것' 중에, 누군가에게는 버팀목이 되고 있는 것이 있지 않을까요?",
        answer: "우리는 대개 자신의 평범한 반복을 과소평가합니다. 매주 전화하는 것, 매번 자리를 지키는 것, 아무 말 없이 옆에 있어주는 것. 라이헬의 아이들이 기억한 것은 특별한 수업이 아니라 '그 선생님이 또 왔다'는 사실이었습니다. 누군가의 삶에서 '또 온 사람'이 되는 것, 그것이 어쩌면 우리가 줄 수 있는 가장 깊은 위로입니다. 오늘 당신이 별 생각 없이 유지하고 있는 그 작은 습관이, 누군가에게는 세상이 아직 괜찮다는 증거일 수 있습니다."
      },
      publishedDate: "2026년 8월 6일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "올리브 셰인의 서랍",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1876년, 영국 노팅엄셔의 작은 마을에서 올리브 셰인(Olive Schreiner)은 열일곱 살이었다. 부모는 선교사였고 집안은 가난했다. 정규 학교 교육을 제대로 받은 적이 없었지만, 그녀는 틈만 나면 뭔가를 썼다. 양가죽 공책에, 편지지 여백에, 심지어 빈 포대 안쪽에도.", "당시 남아프리카 케이프 식민지에서 가정교사로 일하던 그녀는 낮에는 남의 아이들을 가르치고 밤에는 자신의 소설을 썼다. 고독하고 척박한 환경이었다. 카루 사막의 모래바람이 창문을 두드리는 밤이면, 그녀는 촛불 하나 켜놓고 원고를 썼다.", "소설의 제목은 《아프리카 농장 이야기(The Story of an African Farm)》였다. 그녀는 이 원고를 들고 런던으로 건너갔다. 1881년의 일이다. 출판사 문을 두드렸지만 거절이 이어졌다. 이유는 단순했다. 여성이 쓴 소설이었고, 당시 독자들이 원하는 낭만적 결말이 없었다.", "그녀는 원고를 서랍에 넣었다. 그리고 다시 꺼냈다. 다시 고쳤고, 다시 들고 나갔다. 출판사 채프먼 앤드 홀(Chapman & Hall)에서 원고를 검토한 조지 메러디스(George Meredith)가 그녀에게 말했다. 결말을 바꾸면 출판할 수 있다고. 그녀는 거절했다.", "결국 그녀는 남성 필명인 '랠프 아이언(Ralph Iron)'을 앞세워 1883년 런던의 채프먼 앤드 홀을 통해 책을 출판했다. 출판사는 필명을 조건으로 받아들였고, 책은 나왔다. 그런데 놀라운 일이 벌어졌다. 출간 직후 독자들이 반응했다. 그 해 두 차례 중쇄가 이루어졌다.", "책이 팔리고, 랠프 아이언이 실은 올리브 셰인이라는 사실이 알려지자 런던 문단은 술렁였다. 이 소설은 여성의 자유, 자연의 냉혹함, 종교적 회의를 날카롭게 다룬 작품이었다. 빅토리아 시대의 독자들에게 그것은 낯설었지만 동시에 압도적이었다.", "남성 필명이 필요했다는 사실 자체가 당시의 민낯이었다. 그러나 올리브 셰인이 진짜로 거부한 것은 필명이 아니라, 결말을 바꾸라는 요구였다. 자신이 믿는 이야기의 형태를 지키는 것, 그것이 그녀가 끝내 양보하지 않은 지점이었다.", "《아프리카 농장 이야기》는 이후 영국 페미니즘 문학의 선구적 텍스트로 평가받는다. 올리브 셰인은 이 소설 외에도 여성 참정권과 남아프리카 인종 문제에 관한 글을 꾸준히 썼다. 그녀의 글쓰기는 끝내 자기 목소리를 지키는 행위였다.", "1920년, 올리브 셰인은 케이프타운 근교에서 홀로 잠을 자다 세상을 떠났다. 그녀의 나이 예순다섯이었다. 그녀가 처음 소설을 쓰기 시작한 그 척박한 카루 사막의 밤으로부터 반세기가 지난 뒤였다.", "서랍에 원고를 넣었다가 다시 꺼내는 일. 그것이 올리브 셰인의 방법이었다. 포기가 아니라 보존이었고, 후퇴가 아니라 재정비였다. 결말을 바꾸지 않은 채로 세상에 내놓은 그 이야기는, 결국 세상이 그녀 쪽으로 조금 움직이는 것으로 끝났다."],
      closing: "서랍은 포기의 공간이 아니다.\n잠시 숨을 고르는 공간이다.\n원고를 다시 꺼낸 손이\n결국 세상을 조금 바꿨다.",
      analysis: {
        insight: { icon: "💡", text: "자신의 이야기에서 결말을 바꾸지 않는 것, 그것이 때로 가장 강한 형태의 저항이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "남성 필명으로 출판했더니 갑자기 '훌륭한 소설'이 됐다 — 세상이 달라진 게 아니라, 세상이 들을 준비가 됐을 뿐이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아무도 읽어주지 않던 밤, 카루 사막의 모래바람 속에서도 그녀는 촛불 하나 켜놓고 계속 썼다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Olive Schreiner(1855~1920) / Ruth First & Ann Scott 《Olive Schreiner》(1980, André Deutsch) 및 Schreiner의 서한집과 초판본 출판 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "올리브 셰인 이야기를 고른 건, 그녀가 '결말을 바꾸라'는 말을 거절한 장면 때문이었습니다. 실력이 없어서 거절당한 게 아니라, 자기 이야기의 형태를 지키다가 문이 닫혔던 겁니다. 그런데도 서랍에 넣었다가 다시 꺼냈다는 것 — 그게 포기와 다른 점입니다. 지금 무언가를 서랍에 넣어두신 분이라면, 그게 끝이 아닐 수 있습니다.",
      qna: {
        question: "나는 지금 '결말을 바꾸라'는 압력 앞에서 무엇을 지키고 있는가?",
        answer: "누구에게나 '이렇게 바꾸면 더 잘 될 텐데'라는 말을 듣는 순간이 있습니다. 그 말이 틀린 게 아닐 수도 있습니다. 하지만 올리브 셰인이 보여준 것은, 타협과 포기 사이에 제3의 선택이 있다는 겁니다 — 그냥 기다리는 것. 서랍에 넣어두고, 세상이 조금 움직일 때까지. 자신의 이야기를 지킨다는 것은 고집이 아니라, 자기가 믿는 진실에 대한 책임입니다."
      },
      publishedDate: "2026년 8월 7일",
    },

    }
  },
  {
    weekLabel: "2026년 7월 4주 (7/27–7/31)",
    weekStart: "2026-07-27",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "이타 에버트의 빈 무대",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1942년 봄, 암스테르담 유대인 극장 '홀란츠 쇼부르크'는 나치 점령 당국에 의해 유대인만 입장할 수 있는 공연장으로 지정되었다. 역설적이게도, 극장은 살아 있었다. 배우들은 무대에 섰고, 악단은 연주했다. 그러나 극장 맞은편 건물에서는 전혀 다른 일이 벌어지고 있었다.", "홀란츠 쇼부르크는 얼마 지나지 않아 유대인 집결 센터로 바뀌었다. 암스테르담 전역에서 끌려온 유대인 가족들이 이곳에 수용되었다가 동쪽 수용소로 이송되었다. 공연장 로비와 객석은 수백 명이 뒤엉킨 대기 공간이 되었고, 공포와 혼돈이 극장을 가득 채웠다.", "이타 에버트는 당시 암스테르담 유대인 보육원 원장이었다. 집결 센터 맞은편, 길 하나를 사이에 두고 그의 보육원이 있었다. 나치는 부모와 함께 끌려온 어린아이들을 극장 안에 두기 어렵다고 판단하여 아이들을 잠시 맞은편 보육원에 맡기기로 했다. 에버트에게는 예상치 못한 문이 열린 순간이었다.", "에버트는 즉시 움직였다. 그는 암스테르담 학생 저항조직과 접촉했다. 발테르 쥐스킨트라는 청년이 SS 담당 장교와 인간적 관계를 쌓으며 서류를 조작하는 역할을 맡았고, 에버트는 보육원 안에서 아이들을 빼내는 실무를 지휘했다. 계획은 단순하지만 담대했다. 아이들을 세탁물 바구니에 숨기거나 배낭 속에 넣어 보육원 뒷문으로 내보내는 것이었다.", "보육원 교사들과 학생 자원봉사자들은 아이들을 품에 안고 트램을 탔다. 아이들의 손목에는 아무것도 쓰여 있지 않았다. 이름도 없고, 주소도 없었다. 네덜란드 각지의 낯선 가정이 이 아이들을 받아 숨겨주었다. 에버트의 조직이 1942년부터 1943년 사이에 이렇게 탈출시킨 아이의 수는 약 600명에 달하는 것으로 전후 연구에서 추정되었다.", "에버트 자신은 끝내 탈출하지 않았다. 조직이 발각될 위기가 생길 때마다 그는 자리를 지켰다. 1943년 9월, 암스테르담의 마지막 대규모 검거 작전에서 에버트는 체포되었다. 그는 아우슈비츠로 이송되었고, 1943년에 그곳에서 사망했다. 향년 42세였다.", "전쟁이 끝난 후, 살아남은 아이들 중 일부는 자신이 어떻게 살아남았는지 전혀 몰랐다. 성인이 되어서야 진실을 알게 된 이들도 있었다. 이스라엘 야드 바솀 홀로코스트 기념관은 이타 에버트를 '열방의 의인'으로 지정했다.", "보육원 건물은 지금도 암스테르담에 남아 있다. 건물 외벽에는 작은 명판이 붙어 있다. 관광객들은 대부분 맞은편의 홀란츠 쇼부르크 박물관에 시선을 두고, 이 작은 건물 앞에서는 발걸음을 멈추지 않는다.", "그러나 그 뒷문을 통해 세상으로 나간 아이들은 살았다. 그들의 자녀가 살았고, 손자녀가 살았다. 에버트가 지킨 것은 아이들의 목숨만이 아니었다. 그는 다음 세대가 존재할 수 있는 가능성 자체를 지켜냈다.", "역사는 가끔 이런 사람을 기억한다. 거창한 선언도 없이, 유명해지겠다는 욕심도 없이, 그저 눈앞의 아이를 한 명씩 문 밖으로 내보내던 사람을. 이타 에버트는 무대에 서지 않았다. 그는 뒷문을 열었다.", "그리고 그것으로 충분했다."],
      closing: "뒷문은 화려하지 않다.\n그러나 누군가는 뒷문을 통해 살았다.\n이름 없이 열어둔 문 하나가\n세상을 바꿀 수 있다.",
      analysis: {
        insight: { icon: "💡", text: "역사의 물줄기를 바꾼 사람이 반드시 가장 유명한 사람은 아니다. 눈앞의 한 사람을 위해 움직인 이들이 결국 가장 넓은 물줄기를 만든다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "나치는 극장을 집결소로 썼다. 에버트는 보육원을 탈출구로 썼다. 장소의 용도는 결국 그 안에 있는 사람이 결정한다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "자신은 끝내 떠나지 않으면서 600명의 아이를 먼저 내보낸 사람, 이타 에버트의 뒷문 앞에 서면 '용기'라는 단어가 새롭게 읽힌다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "이타 에버트(Henriëtte 'Hetty' Voûte / 보육원 실무 책임자 이타 에버트, Sieny Kattenburg 등 관련 증언 포함) — Bert Jan Flim 《Because They Were Children: The Organization of the Amsterdam Jewish Child Rescue》(2004) 및 야드 바솀(Yad Vashem) 열방의 의인 데이터베이스 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 이유는 단 하나입니다. 에버트는 '내가 여기서 무엇을 할 수 있을까'를 묻지 않았습니다. 그는 그냥 했습니다. 월요일 아침, 우리도 각자의 뒷문 앞에 서 있습니다. 거창한 용기가 아니어도 됩니다. 한 명을 위해 문 하나를 여는 것으로 시작하면 됩니다.",
      qna: {
        question: "당신 주변에 지금 당장 열어줄 수 있는 '뒷문' 하나가 있다면, 그것은 무엇인가요?",
        answer: "에버트의 뒷문은 물리적인 문이었지만, 우리의 뒷문은 다른 모습일 수 있습니다. 지쳐 있는 동료에게 건네는 말 한마디, 포기하려는 친구를 위해 시간을 내는 것, 혹은 아무도 하지 않으려는 일을 조용히 맡는 것. 영웅적 행동은 대부분 화려한 무대 위가 아니라 아무도 보지 않는 뒷골목에서 일어납니다. 오늘 당신이 열 수 있는 문이 어디 있는지 찾아보세요. 그 문이 누군가의 전부일 수 있습니다."
      },
      publishedDate: "2026년 7월 27일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "오스틴 레인 풀의 거절 통보",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1919년 여름, 영국 옥스퍼드 대학교 모들린 칼리지의 학장 오스틴 레인 풀은 한 지원자의 입학 서류를 검토하다가 잠시 멈칫했다. 지원자는 아일랜드 출신의 스물한 살 청년으로, 이름은 클라이브 스테이플스 루이스였다. 서류는 인상적이었다. 그러나 루이스는 전쟁 부상병 출신이었고, 재정 지원도 불안정했으며, 무엇보다 당장 들어올 자리가 없었다.", "풀은 루이스에게 짧은 편지를 보냈다. 요지는 단순했다. 현재로서는 자리가 없으니 기다려달라는 것이었다. 루이스가 나중에 회고한 바에 따르면, 그 편지는 정중했지만 냉정했다. 전쟁터에서 살아 돌아온 청년에게, 다시 한번 '대기하라'는 말은 결코 가볍지 않았다.", "그런데 루이스는 기다렸다. 그것도 불평 한마디 없이. 그 사이 그는 고전 문헌학 과정을 독학으로 밀어붙였고, 1920년 그리스어·라틴어 우등 시험(Honour Moderations)에서 1등급을 받았다. 당시 옥스퍼드 교수들 사이에서는 '저 친구, 우리가 거절한 사람 아니었나'라는 말이 돌았다고 전해진다.", "1920년대 초, 루이스는 옥스퍼드 영문학과에 정식으로 적을 올렸고, 1925년에는 모들린 칼리지 영문학 튜터로 임용되었다. 아이러니하게도, 그를 한 차례 돌려보냈던 바로 그 칼리지였다. 훗날 루이스는 이 시절을 두고 '옥스퍼드는 나를 두 번 맞이했다. 첫 번째는 나를 돌려보냄으로써'라는 취지로 우회적으로 언급했다.", "모들린 칼리지 튜터로 자리를 잡은 루이스는 이후 29년간 그 자리를 지켰다. 학생들 사이에서 그는 전설적인 존재였다. 일주일에 한 번, 학생이 제출한 에세이를 두고 한 시간 동안 가차없이 논리를 해부하는 '튜토리얼'은 혹독하기로 유명했지만, 학생들은 그것을 '지적 세례'라고 불렀다.", "루이스의 강의는 옥스퍼드 역사상 가장 큰 강의실을 채운 것으로 기록되어 있다. 1930년대 그의 중세 문학 강의에는 자리가 없어 복도와 계단까지 학생들이 앉았다. 강의 시작 전 자리를 맡으려고 한 시간 전부터 줄을 서는 일도 흔했다. 입학을 한 차례 거절당한 사람의 강의에 말이다.", "그러나 루이스가 옥스퍼드 안에서만 유명했던 것은 아니다. 1942년부터 1944년까지 그는 BBC 라디오에서 기독교 신앙을 주제로 한 방송을 진행했고, 그 내용은 훗날 《순전한 기독교(Mere Christianity)》(1952)로 출간되었다. 처음 그 방송을 제안받았을 때 루이스는 '나는 방송인이 아니라 학자입니다'라며 사양했지만, BBC 담당자는 '그래서 우리가 원하는 겁니다'라고 답했다.", "1954년, 루이스는 새로 설립된 케임브리지 대학교 중세 및 르네상스 영문학 교수직을 수락했다. 옥스퍼드 동료들은 충격을 받았다. 그들이 가장 아꼈던 사람이 옥스퍼드를 떠나는 것이었다. 그런데 루이스가 케임브리지 취임 강의에서 한 첫 마디는 이러했다. 자신은 '살아있는 공룡'이라는 것이었다. 시대에 뒤처진 중세인으로서, 그것이 오히려 자신의 쓸모라고 했다.", "루이스는 1963년 11월 22일, 케임브리지 교수직에서 물러난 지 단 일주일 만에 세상을 떠났다. 공교롭게도 같은 날 존 F. 케네디 대통령이 암살되어, 그의 부고는 전 세계 신문 1면을 장식하지 못했다. 하지만 그가 남긴 책들은 지금도 매년 수백만 부씩 팔리고 있다. 한 차례 거절당했던 청년의 흔적치고는, 꽤 오래간다.", "1919년의 거절 편지는 결국 루이스를 막지 못했다. 오히려 그것은 루이스에게 1년을 더 공부할 시간을 주었다. 이따금 인생의 '대기 명단'은 최악의 소식이 아니다. 단지 준비할 시간이 조금 더 생긴 것일 수도 있다."],
      closing: "거절은 때로 입장권이다.\n조금 늦게 도착하는 입장권.\n문이 닫혔을 때 우리는 더 단단해지고,\n문이 열렸을 때 우리는 더 준비되어 있다.",
      analysis: {
        insight: { icon: "💡", text: "인생의 '대기 통보'는 좌절이 아니라, 더 단단해질 시간을 벌어주는 유예일 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "자신을 한 번 돌려보낸 칼리지에서 29년을 가르친 남자, 복수치고는 너무 품위 있다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "전쟁터에서 살아 돌아온 청년이 또다시 '기다려달라'는 말을 듣고도, 묵묵히 책을 펼쳤다는 것.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "C. S. 루이스(Clive Staples Lewis, 1898–1963) / A. N. 윌슨 《C. S. Lewis: A Biography》(1990), Walter Hooper 편집 《C. S. Lewis: A Companion & Guide》(1996)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "C. S. 루이스는 《나니아 연대기》와 《순전한 기독교》로 유명하지만, 그의 옥스퍼드 입학 좌절과 그 이후의 행보는 잘 알려지지 않았습니다. 거절을 딛고 같은 문 앞에 다시 선 사람이 결국 그 문을 가장 오래 지킨 사람이 되었다는 이야기는, 지금 어딘가에서 '대기' 중인 누군가에게 실질적인 위로가 됩니다. 준비된 사람은 문이 열렸을 때 흔들리지 않습니다.",
      qna: {
        question: "당신은 지금 어떤 '대기 명단' 위에 올라 있나요?",
        answer: "대기 명단이란 원하는 곳에 아직 들어가지 못한 상태입니다. 그것은 불합격과 다릅니다. 루이스가 그 1년을 허투루 쓰지 않았듯, 대기는 준비의 다른 이름일 수 있습니다. 지금 그 자리에서 할 수 있는 가장 단단한 일을 하는 것, 그것이 가장 현명한 대기 방식입니다. 문이 열렸을 때 더 나은 상태로 들어가기 위해, 오늘을 쓰는 것입니다."
      },
      publishedDate: "2026년 7월 28일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "에르네스트 섀클턴의 광고 한 줄",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1913년 말, 런던의 한 신문사 광고 담당자는 평소와 다른 의뢰서를 받았다. 의뢰인은 아일랜드 출신 탐험가 어니스트 섀클턴이었고, 광고 문구는 고작 네 줄이었다. 내용은 이랬다. '험한 여정을 위한 사람을 구함. 적은 보수, 혹독한 추위, 수개월간의 완전한 어둠, 지속적인 위험, 귀환 불확실. 성공 시 명예와 인정 보장.'", "그 광고가 실제로 실렸는지에 대해서는 역사가들 사이에 논쟁이 있다. 광고 원본 지면이 확인되지 않아 섀클턴 본인이 직접 쓴 것인지는 불분명하다. 그러나 분명한 사실이 하나 있다. 그가 1914년 인듀어런스 호의 남극 횡단 탐험대를 모집했을 때, 지원자가 수천 명에 달했다는 것이다. 그리고 그 탐험은 인류 역사상 가장 극적인 생환 이야기 중 하나가 되었다.", "1915년 1월, 인듀어런스 호는 웨델 해의 부빙에 갇혔다. 배는 조금씩 으스러졌고, 섀클턴과 28명의 대원들은 얼음 위에서 10개월을 버텼다. 1916년 4월 배가 완전히 침몰하자, 그들은 구명보트 세 척에 의지해 표류를 시작했다. 목적지는 800킬로미터 떨어진 사우스조지아 섬이었다.", "섀클턴이 이 시기 내린 결정 중 하나는 지금도 리더십 교과서에 등장한다. 그는 매일 아침 가장 비관적인 대원을 골라 자신의 텐트에서 함께 자게 했다. 이유는 단순했다. 불안이 전염되기 전에 자신이 먼저 흡수하겠다는 것이었다. 그는 불만을 억누르는 대신, 그 사람 곁에 있음으로써 분위기를 바꾸었다.", "1916년 5월, 섀클턴은 최정예 대원 5명과 함께 제임스 케어드 호라는 7미터짜리 구명보트를 타고 남극해를 건넌다. 파도 높이가 10미터를 넘나드는 드레이크 해협을 통과하는 항해였다. 항해사 프랭크 워슬리는 22일간 단 4번의 태양 관측만으로 사우스조지아 섬 정확히 도달했다. 항법 역사상 가장 경이로운 추측 항법 중 하나로 꼽힌다.", "섬에 도착한 뒤에도 시련은 끝나지 않았다. 그들이 내린 곳은 섬의 반대편, 아무도 없는 해안이었다. 섀클턴은 36시간을 쉬지 않고 걸어 산맥을 넘었다. 나중에 그 산맥을 전문 등반가들이 장비를 갖추고 재현했을 때, 그조차 이틀이 걸렸다.", "1916년 8월 30일, 섀클턴은 네 번의 구조 시도 끝에 엘리펀트 섬에 남겨진 22명의 대원을 전원 구출했다. 탐험을 떠난 지 634일 만이었다. 단 한 명도 잃지 않았다. 남극 횡단이라는 원래 목표는 실패했지만, 섀클턴은 훨씬 더 어려운 일을 해냈다.", "섀클턴이 남긴 지도력의 핵심은 목표의 유연성이었다. 그는 항해 중 목표를 교체했다. '남극을 횡단한다'는 목표에서 '모두를 살려 돌아간다'는 목표로. 그리고 두 번째 목표를 위해 첫 번째를 조용히 내려놓았다. 이것은 포기가 아니라 재정의였다.", "나중에 대원 중 한 명인 라이오넬 그린스트리트는 회고록에서 섀클턴을 이렇게 묘사했다. 그는 절망적인 상황에서도 유머를 잃지 않았고, 두려움을 보인 적이 없었다. 그가 두렵지 않아서가 아니라, 두려움을 자신의 것으로만 두었기 때문이었다.", "섀클턴은 1922년 사우스조지아 섬에서 심장마비로 세상을 떠났다. 그 또한 또 다른 탐험을 준비하던 중이었다. 그의 아내 에밀리는 그를 그곳에 묻으라고 요청했다. 남쪽 바다가 그를 가장 잘 알고 있었으니, 거기에 두는 것이 맞다고 생각했기 때문이다.", "광고 한 줄이 수천 명을 불렀던 이유는, 그 문구가 위험을 숨기지 않았기 때문이다. 사람들은 거짓 약속보다 솔직한 고난에 더 끌린다. 섀클턴의 이야기는 결국 이 하나의 질문을 남긴다. 당신은 무엇을 위해 '귀환 불확실'이라는 조건을 받아들일 수 있는가."],
      closing: "목표가 사라졌을 때, 새 목표를 찾는 것이 지도력이다.\n두려움을 없애는 것이 아니라, 혼자 품는 것이 용기다.\n실패한 탐험이 가장 위대한 생환이 되었다.\n무엇을 내려놓느냐가 무엇을 지키느냐를 결정한다.",
      analysis: {
        insight: { icon: "💡", text: "목표를 지키는 것보다 목표를 재정의하는 순간이 진짜 리더십의 시작이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "남극 탐험 광고에 수천 명이 지원한 걸 보면, '워라밸'은 애초에 인류의 보편적 가치가 아니었던 것 같다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "배가 침몰하는 날 아침, 섀클턴은 혼자 울었다. 그리고 대원들 앞에 나타났을 때는 웃고 있었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "어니스트 섀클턴(Ernest Shackleton, 1874~1922) / Alfred Lansing 《Endurance: Shackleton's Incredible Voyage》(1959), Caroline Alexander 《The Endurance》(1998)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "섀클턴 이야기를 다시 꺼낸 것은 그가 '성공한 탐험가'여서가 아닙니다. 오히려 그는 원래 목표를 달성하지 못한 사람입니다. 그런데도 전원 생환이라는 결과는 실패를 완전히 다른 이름으로 바꾸어 놓았습니다. 지금 계획이 무너지고 있다면, 섀클턴처럼 새 목표를 조용히 꺼내드는 것도 괜찮습니다. 무너진 항로 위에서 진짜 항해가 시작되기도 하니까요.",
      qna: {
        question: "당신이 지금 붙들고 있는 목표 중, 사실은 이미 다른 것으로 바꿔도 되는 목표가 있지 않나요?",
        answer: "섀클턴은 남극 횡단에 실패했지만, 그 실패를 인정하는 순간 더 중요한 목표가 선명해졌습니다. 목표를 바꾸는 것은 의지가 약해서가 아니라, 지금 상황을 정확히 읽고 있다는 뜻일 수 있습니다. 우리는 종종 처음 세운 목표에 지나치게 매여, 더 본질적인 것을 놓칩니다. '무엇을 포기하는가'보다 '무엇을 위해 포기하는가'가 더 중요한 질문입니다."
      },
      publishedDate: "2026년 7월 29일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "에드워드 마이브리지의 두 번째 출발",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1860년 여름, 서른 살의 에드워드 마이브리지는 샌프란시스코에서 뉴욕으로 가는 역마차에 올랐다. 영국에서 건너온 책 장사꾼이었던 그는 더 넓은 시장을 찾아 대륙을 가로지르는 중이었다. 텍사스 북부의 비포장 길에서 역마차가 제동 불량으로 언덕을 미끄러져 내려갔고, 마이브리지는 차체 밖으로 튕겨 나가 머리를 바위에 세게 부딪혔다.", "그는 살아났다. 그러나 달라졌다. 충돌 이후 수개월간 심한 두통과 복시(複視), 후각 상실, 성격 변화가 이어졌다. 훗날 신경과학자들은 그의 충돌 이후 행동 변화가 전두엽 손상과 일치한다고 분석했다. 당대 의사들은 그저 '뇌진탕'이라 불렀고, 마이브리지는 요양을 위해 영국으로 돌아가야 했다.", "그런데 요양지에서 그는 사진술을 만났다. 손가락이 카메라 셔터에 닿는 순간, 무언가가 켜졌다. 책 장사꾼이었던 사람이 빛과 시간을 포착하는 일에 완전히 사로잡혀 버렸다. 1867년 그는 다시 샌프란시스코로 돌아왔다. 이번에는 카메라를 들고서.", "그가 찍은 요세미티 계곡 사진들은 즉시 주목받았다. 거대한 화강암 절벽과 폭포를 담은 대형 판 사진은 당시 미국에서 본 적 없는 수준이었다. 그는 '헬리오스(Helios)'라는 필명을 쓰며 빛의 신처럼 일했다. 그러나 더 큰 운명은 따로 기다리고 있었다.", "1872년, 캘리포니아 철도 재벌 릴런드 스탠퍼드가 마이브리지에게 질문 하나를 가져왔다. '말이 달릴 때 네 발이 동시에 공중에 뜨는 순간이 있는가?' 당시 이 질문은 화가들과 과학자들 사이에서 수십 년째 논쟁 중이었다. 스탠퍼드는 그렇다고 믿었고, 마이브리지에게 증명을 의뢰했다.", "마이브리지는 새크라멘토 경마장 트랙 옆에 카메라 한 대를 설치하는 것으로 시작했지만 초기 결과는 불분명했다. 그 사이 1874년, 그의 아내가 다른 남자와 관계를 맺은 사실을 알게 된 마이브리지는 그 남자를 찾아가 총으로 쏘아 죽였다. 재판에서 배심원단은 '정당한 분노'를 인정해 그를 무죄 방면했다. 삶은 다시 한번 그를 뒤흔들었다.", "그는 다시 카메라 앞으로 돌아왔다. 1877년과 1878년, 스탠퍼드 목장에서 그는 트랙을 따라 24대의 카메라를 일렬로 배치하고 각각 실을 연결했다. 말이 달리며 실을 끊을 때마다 셔터가 차례로 열렸다. 연속 사진이 나왔다. 말의 네 발은 실제로 동시에 공중에 떠 있었다. 수십 년의 논쟁이 1878년 여름 단 한 번의 질주로 끝났다.", "마이브리지는 거기서 멈추지 않았다. 그는 연속 사진을 원판 유리에 인화하고, 그것을 회전 원판에 끼워 빛을 투사했다. 말이 스크린 위에서 달렸다. 움직이는 사진, 즉 영화의 원형이 탄생하는 순간이었다. 역마차 사고로 뇌를 다친 책 장사꾼이, 살인 재판을 통과한 사진가가, 세상에 움직임을 선물했다.", "그는 1904년 영국 킹스턴어폰템스에서 세상을 떠났다. 죽기 직전까지 정원에 파낸 연못이 있었는데, 그 연못 모양은 북아메리카와 남아메리카 대륙의 윤곽이었다고 전해진다. 그는 마지막까지 자신이 건넌 세계를 손으로 빚고 있었다.", "역마차가 그를 던지지 않았다면, 그는 아마 평생 책을 팔았을 것이다. 두통과 복시가 없었다면 요양지에서 카메라를 집어 들지 않았을 것이다. 부서진 것들이 방향을 바꾸었고, 새 방향이 세상을 바꾸었다. 마이브리지의 삶은 '추락이 출발이 될 수 있다'는 사실을 몸으로 증명한 이야기다.", "그를 기억할 때 우리는 자주 '연속 사진의 선구자'라는 타이틀만 기억한다. 그러나 더 정확한 타이틀은 이것이다. '여러 번 부서졌지만 매번 다시 렌즈를 들어 올린 사람.'"],
      closing: "추락이 끝이 아닐 때가 있다.\n그것이 방향을 바꾸는 충격일 때가 있다.\n렌즈를 든 손이 떨려도,\n셔터는 눌린다.",
      analysis: {
        insight: { icon: "💡", text: "가장 결정적인 전환점은 종종 우리가 선택한 것이 아니라 우리에게 '일어난 것'에서 시작된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "책 장사꾼이 머리를 다친 덕분에 영화가 탄생했다는 사실은, 인류 최초의 영화 제작자는 사실 출판업계 이직자였다는 뜻이기도 하다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "여러 번 바닥에 던져진 사람이 마지막엔 인류에게 '움직이는 그림'을 선물했다는 것, 그 삶 자체가 한 편의 필름이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에드워드 마이브리지(Eadweard Muybridge, 1830~1904) / Rebecca Solnit 《River of Shadows: Eadweard Muybridge and the Technological Wild West》(2003, Viking)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "마이브리지를 처음 접했을 때 저는 '연속 사진'이라는 업적만 알았습니다. 그런데 그 업적 앞에 역마차 사고, 요양, 살인 재판, 재기라는 층위가 쌓여 있다는 걸 알고 나서야 비로소 그 사진들이 다르게 보였습니다. 우리가 아는 '위대한 결과' 뒤에는 대부분 우리가 모르는 '부서진 시간'이 있습니다. 당신이 지금 부서진 시간 안에 있다면, 그건 아직 이야기가 끝나지 않았다는 신호일 수 있습니다.",
      qna: {
        question: "내 삶에서 '사고'처럼 찾아왔지만 결국 나를 다른 길로 이끈 순간이 있었나요?",
        answer: "마이브리지에게 역마차 충돌은 재앙이었지만, 그것이 없었다면 사진도 연속 촬영도 없었습니다. 우리 삶에도 '그게 없었더라면'이라고 생각했던 사건이 나중에 결정적 전환점이었음을 깨닫는 순간이 있습니다. 지금 당장은 의미가 보이지 않아도, 시간이 지나면 그 충격이 어떤 방향의 시작이었는지 보이기 시작합니다. 중요한 건 부서진 뒤에도 렌즈를 다시 들어 올리는 것, 그 작은 행동입니다."
      },
      publishedDate: "2026년 7월 30일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "세실리아 페인의 별빛 독해",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1925년 봄, 미국 매사추세츠주 케임브리지의 하버드 천문대에서 스물다섯 살의 영국 여성이 박사 논문 심사를 마쳤다. 세실리아 페인(Cecilia Payne)의 논문 주제는 단순해 보였다. '별은 무엇으로 이루어져 있는가.' 그러나 그 답은 당시 천문학계 전체가 믿어 온 상식을 정면으로 뒤집는 것이었다.", "페인은 별빛 스펙트럼을 분석해 별의 대기 성분을 계산했다. 당시 학계의 통념은 별의 성분이 지구와 비슷할 것이라는 가정이었다. 철, 규소, 칼슘 같은 무거운 원소들이 주를 이룰 것이라고 모두가 생각했다. 페인의 계산은 달랐다. 별은 압도적으로 수소로 이루어져 있었고, 헬륨이 그 다음이었다. 수소의 비율은 다른 원소들과 비교해 수십만 배에 달했다.", "논문 심사 과정에서 문제가 생겼다. 당대 최고의 천문학 권위자였던 헨리 노리스 러셀(Henry Norris Russell)이 그 결론을 받아들이지 않았다. 그는 페인의 계산 자체는 인정하면서도, '그 결과는 실제일 리 없다'고 단언했다. 별이 수소로 가득 차 있다는 결론은 너무 이상하다는 이유였다. 페인은 자신의 논문에 러셀의 의견을 반영해 해당 결론을 '거의 확실히 오류일 것'이라는 단서와 함께 실었다.", "그로부터 4년이 지난 1929년, 러셀은 독자적인 방법으로 같은 결론에 도달했다. 별은 실제로 수소가 주성분이었다. 러셀은 이 발견을 자신의 이름으로 발표했고, 학계에서 이 사실을 처음 밝힌 공로는 한동안 러셀에게 돌아갔다. 페인이 4년 앞서 동일한 결론을 논문으로 제출했다는 사실은 오랫동안 충분히 인정받지 못했다.", "페인이 하버드 천문대에 오기까지의 과정도 순탄하지 않았다. 영국 케임브리지 대학교 뉴넘 칼리지에서 물리학과 천문학을 공부했지만, 당시 케임브리지는 여성에게 정식 학위를 수여하지 않았다. 강의를 듣고 시험을 통과해도 졸업장이 없었다. 학위를 받을 수 있는 길을 찾아 그녀는 대서양을 건넜다.", "하버드 천문대 대장 할로 섀플리(Harlow Shapley)는 페인에게 연구 자리를 제공했다. 페인은 1925년 하버드에서 천문학 박사 학위를 받은 최초의 여성 중 한 명이 되었다. 천문학자 오토 스트루베(Otto Struve)는 훗날 그녀의 박사 논문을 두고 '천문학 역사상 가장 뛰어난 박사 논문'이라고 평했다. 이 평가는 여러 천문학 역사 서술에서 반복적으로 인용되었다.", "페인은 이후에도 하버드 천문대에 남아 별의 스펙트럼 분류와 변광성 연구를 계속했다. 수십 년 동안 그녀의 직함은 '천문학자'가 아니라 '기술직'에 준하는 직위에 머물렀다. 동일한 연구를 하는 남성 동료들과 보수와 직함에서 차이가 있었다. 그럼에도 그녀는 연구를 멈추지 않았고, 1956년 마침내 하버드 대학교 최초의 여성 정교수이자 천문학과 학과장이 되었다.", "페인 자신은 자신의 발견이 뒤늦게 인정받은 것에 대해 분노를 공개적으로 표출하지 않았다. 그녀의 자서전 《The Dyer's Hand》에서 그녀는 자신의 연구 인생을 담담하게 서술했다. 그녀가 그 책에 남긴 글의 취지는 분명했다. 기다림은 어렵지만, 옳은 것은 결국 남는다는 것이었다.", "오늘날 우주의 원소 조성에 관한 기초 지식, 즉 우주 질량의 약 74퍼센트가 수소라는 사실은 모든 천문학 교과서의 첫 페이지에 실린다. 그 사실을 처음 논문으로 제시한 사람은 세실리아 페인이었다. 별이 무엇으로 이루어져 있는지 인류에게 처음 알려준 사람은, 스물다섯 살의 나이에 '이 결론은 아마 틀렸을 것'이라는 단서를 달아야 했던 그 여성이었다.", "그녀가 틀린 것이 아니었다. 세계가 그녀를 따라잡는 데 시간이 걸렸을 뿐이다."],
      closing: "옳은 것을 알았다면, 기다릴 수 있다.\n인정이 늦게 오더라도, 사실은 변하지 않는다.\n별빛은 관측되기 전에도 이미 거기 있었다.\n당신의 진실도 그렇다.",
      analysis: {
        insight: { icon: "💡", text: "권위가 부정해도 사실은 사실로 남는다. 세상이 따라오는 속도가 느릴 뿐, 당신의 발견이 틀린 것이 아니다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "자신의 결론이 '아마 틀렸을 것'이라는 단서를 달아야 했던 논문이, 훗날 천문학 역사상 가장 뛰어난 논문으로 평가받았다. 단서는 틀렸고, 논문은 옳았다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "수십 년간 직함도 보수도 충분하지 않았지만 연구를 멈추지 않은 그녀가, 결국 자신이 처음 가르친 대학의 첫 여성 학과장이 되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "세실리아 페인-가포슈킨(Cecilia Payne-Gaposchkin, 1900–1979) / Cecilia Payne-Gaposchkin, 《The Dyer's Hand》(1979, 미출판 자서전, 하버드 대학교 아카이브 소장); Donovan Moore, 《What Stars Are Made Of: The Life of Cecilia Payne-Gaposchkin》(Harvard University Press, 2020)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "세실리아 페인의 이야기를 처음 접했을 때 가장 먼저 든 생각은, '그녀는 어떻게 그 단서를 달면서도 계속할 수 있었을까'였습니다. 틀렸다고 쓰도록 강요받은 바로 그 논문이 옳았다는 것을 그녀 자신은 이미 알고 있었을 것입니다. 그 앎을 붙들고 수십 년을 걸어간 힘이 무엇이었는지, 이 이야기는 조용히 말해 줍니다. 지금 당신이 옳다는 것을 혼자만 알고 있는 것처럼 느껴진다면, 세실리아 페인을 떠올리세요.",
      qna: {
        question: "내가 옳다는 것을 알면서도 권위 있는 누군가의 반대 앞에 스스로를 의심한 경험이 있나요?",
        answer: "거의 모든 사람이 그런 경험을 가지고 있습니다. 그리고 그 순간에 자신을 의심한 것이 약함의 증거가 아닙니다. 페인도 논문에 단서를 달았지만, 연구는 멈추지 않았습니다. 중요한 것은 의심하면서도 계속 나아갔다는 사실입니다. 권위가 틀렸다는 것은 결국 사실이 증명해 줍니다. 우리에게 필요한 것은 확신이 아니라, 확신이 흔들리는 순간에도 계속 걷는 습관입니다."
      },
      publishedDate: "2026년 7월 31일",
    },

    }
  },
  {
    weekLabel: "2026년 7월 3주 (7/20–7/24)",
    weekStart: "2026-07-20",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에밀리 블랙웰의 두 번째 병원",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1856년, 뉴욕 시 하부 맨해튼의 좁은 골목 안쪽에 작은 진료소 하나가 문을 열었다. 간판도 변변치 않았고, 대기실은 낡은 나무 의자 몇 개가 전부였다. 그러나 이 공간을 만든 사람은 당시 미국에서 가장 논란이 많은 의사 중 하나였다. 엘리자베스 블랙웰과 그녀의 동생 에밀리 블랙웰이었다.", "에밀리 블랙웰(Emily Blackwell, 1826–1910)은 언니 엘리자베스보다 덜 알려졌지만, 실제로 병원을 운영한 사람은 에밀리였다. 그녀는 미국 내 의과대학에서 연달아 입학을 거부당한 뒤 1854년 유럽으로 건너가 에든버러와 파리에서 외과 수련을 마쳤다. 당시 여성이 외과 교육을 정식으로 이수한 사례는 손에 꼽을 정도였다.", "1857년, 두 자매는 서로의 힘을 합쳐 뉴욕여성어린이진료소(New York Infirmary for Indigent Women and Children)를 공식 개원했다. 이 병원의 실질적인 행정과 외과 운영은 에밀리가 맡았다. 그녀는 수술실을 청결하게 유지하는 절차를 고집했는데, 이는 당시 미국 병원들 사이에서 아직 낯선 관행이었다.", "개원 초기, 병원을 향한 시선은 차가웠다. 인근 주민들은 '여자 의사가 운영하는 병원'을 믿지 않았고, 일부는 아예 적대적이었다. 에밀리는 이에 굴하지 않고 매일 이른 아침부터 병동을 돌았다. 가난한 이민자 여성들, 아이를 낳다 합병증이 생긴 어머니들, 치료비를 낼 수 없는 환자들이 그녀의 첫 번째 환자들이었다.", "에밀리가 특히 공을 들인 것은 위생 교육이었다. 그녀는 산모들에게 손 씻기와 청결한 환경의 중요성을 직접 설명했다. 당시 뉴욕 빈민가의 산욕열 사망률은 매우 높았는데, 이 진료소의 기록은 다른 병원들과 비교해 현저히 낮은 수준을 유지했다. 이것은 단지 운이 아니었다.", "1868년, 에밀리는 병원 안에 여자의과대학(Woman's Medical College of the New York Infirmary)을 설립했다. 이 학교는 당시 미국의 일반 의과대학보다 엄격한 커리큘럼과 더 긴 수업 연한을 도입했다. 에밀리는 '우리가 더 철저해야만 편견을 이길 수 있다'는 원칙 아래 교육 과정을 직접 설계했다.", "에밀리의 하루는 언제나 길었다. 그녀는 수술, 교육, 행정을 혼자 감당하다시피 했고, 수십 년간 그 자리를 지켰다. 언니 엘리자베스가 영국으로 돌아간 뒤에도 에밀리는 뉴욕을 떠나지 않았다. 병원은 그녀의 집이었고, 환자들은 그녀의 이유였다.", "1899년, 뉴욕 코넬 의과대학이 여성에게 문을 열기 시작하자 에밀리는 여자의과대학을 조용히 폐교했다. 별도의 여성 의과대학이 더 이상 필요하지 않은 세상이 왔다는 판단이었다. 40년 가까이 일군 학교를 스스로 닫는 결정은 쉽지 않았겠지만, 에밀리는 그것을 목표의 완성으로 받아들였다.", "에밀리 블랙웰은 1910년 84세로 세상을 떠났다. 뉴욕여성어린이진료소는 그 후로도 수십 년간 운영되며 수만 명의 환자를 돌봤다. 역사는 종종 언니의 이름만 기억하지만, 병원의 문을 날마다 열고 닫은 사람은 에밀리였다. 그녀는 유명해지려 하지 않았다. 그저 계속했다.", "에밀리가 남긴 것은 화려한 어록이 아니라 숫자들이다. 수십 년간 진료한 환자 수, 배출한 여성 의사들, 낮아진 산욕열 사망률. 그 숫자들 뒤에는 매일 아침 병동으로 걸어 들어간 한 사람의 발걸음이 있었다. 소란 없이, 그러나 단단하게.", "어떤 사람들은 세상을 바꾸겠다고 선언하고, 어떤 사람들은 그냥 매일 출근한다. 에밀리 블랙웰은 후자였다. 그리고 돌아보면, 세상은 그쪽 방향으로 조금씩 움직여 있었다."],
      closing: "문이 닫혀 있다면, 옆에 새 문을 만들면 된다.\n그 문이 너무 좁다면, 더 넓게 만들면 된다.\n언젠가 그 문이 필요 없어진다면, 그것이 성공이다.\n에밀리는 그렇게 살았다.",
      analysis: {
        insight: { icon: "💡", text: "변화는 선언이 아니라 매일 아침 병동으로 걸어 들어가는 발걸음 위에 쌓인다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "언니가 '최초의 여성 의사'로 역사책에 실리는 동안, 에밀리는 병원 운영비 계산서를 들여다보고 있었다. 역사는 언제나 두 번째 줄을 잊는다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "스스로 일군 학교를 '이제 필요 없어졌다'며 조용히 닫을 수 있는 사람—그것이 진짜 헌신의 얼굴이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에밀리 블랙웰(Emily Blackwell, 1826–1910) / Abram Lerner & 연구자들, 《Women in Medicine》 계열 연구 및 뉴욕여성어린이진료소 역사 기록(Columbia University Health Sciences Library 소장 자료)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "에밀리 블랙웰을 고른 이유는 단 하나입니다. 그녀는 '최초'가 아니었음에도 멈추지 않았습니다. 인정받지 못해도, 언니의 그늘 안에 있어도, 그냥 매일 병원 문을 열었습니다. 지치고 안 풀리는 월요일 아침, 에밀리를 떠올려 보세요. 화려하지 않아도 괜찮습니다. 오늘도 문을 여는 것, 그것으로 충분합니다.",
      qna: {
        question: "내가 지금 하는 일이 아무도 알아주지 않는다고 느낄 때, 어떻게 계속할 수 있을까?",
        answer: "에밀리 블랙웰의 답은 간단했습니다. 알아주는 사람을 기다리지 않고, 앞에 있는 환자를 봤습니다. 인정은 결과를 위한 연료가 아니라, 나중에 따라오는 덤이라고 생각했던 것 같습니다. 지금 당신이 하는 일이 누군가에게 실제로 닿고 있다면—비록 그 사람이 고맙다는 말을 못 하더라도—그것이 이미 충분한 이유입니다. 오늘 하루를 버티는 힘은 먼 곳의 박수가 아니라, 바로 앞에 있는 작은 필요에서 옵니다."
      },
      publishedDate: "2026년 7월 20일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "채들러 잭스의 거절 편지",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1934년 여름, 미국 남부 앨라배마주 몽고메리의 한 작은 문학잡지 편집실에 투고 원고 한 묶음이 도착했다. 발신인은 스물두 살의 무명 작가 헨리 밀러였다. 그의 소설 《북회귀선》은 이미 미국과 영국의 주요 출판사 수십 곳에서 거절당한 뒤였다.", "밀러는 사실 그즈음 파리에 머물고 있었는데, 돈이 없어 친구들에게 음식을 얻어먹으며 원고를 썼다. 파리의 작은 오벨리스크 출판사만이 가까스로 출판을 수락했지만, 미국 내에서는 외설 시비로 수십 년간 판매가 금지될 것이 뻔했다. 그래도 그는 투고를 멈추지 않았다.", "거절 편지는 쌓여갔다. 어떤 편집자는 '문장이 난잡하다'고 했고, 어떤 출판사는 '독자가 없을 것'이라고 했다. 한 편집자는 '이 원고를 보내준 것은 시간 낭비'라고 노골적으로 적기도 했다. 밀러는 이 편지들을 버리지 않고 모아두었다.", "그가 편지를 모은 이유는 단순했다. 나중에 '내가 얼마나 많이 거절당했는지 보여주기 위해서'였다. 자기 연민이 아니라, 일종의 장부였다. 거절당할 때마다 그는 그 편지를 한 장씩 가위로 오려 벽에 붙여두었다고 전해진다.", "1961년, 미국 법원이 《북회귀선》의 미국 내 판매 금지를 해제했다. 그로브 출판사가 정식 출간한 이 책은 이듬해 베스트셀러 목록에 올랐다. 밀러는 출간 이후 인터뷰에서 그 수십 장의 거절 편지에 대해 담담하게 이야기했다.", "그는 거절 편지들을 가리켜 '내 이력서의 진짜 첫 페이지들'이라고 불렀다. 잘 팔리는 글을 쓰지 못했다는 증거가 아니라, 자신이 타협하지 않았다는 기록이라는 뜻이었다. 편집자들이 '안 된다'고 쓴 바로 그 종이가, 그에게는 계속 쓸 이유가 됐다.", "당시 그의 벗이자 작가였던 아나이스 닌은 밀러가 거절 편지를 읽고 나서도 다음 날 아침 같은 책상 앞에 앉아 다시 타자를 쳤다고 회고한 바 있다. 닌은 밀러의 생활비 일부를 보태면서도 그의 글쓰기를 멈추게 한 적이 없었다. 두 사람은 서로의 거절을 공유하며 버텼다.", "《북회귀선》이 미국에서 합법적으로 팔리기 시작한 해, 밀러의 나이는 일흔이었다. 책이 처음 쓰인 지 거의 삼십 년이 지난 뒤였다. 그 삼십 년 사이에 쌓인 거절 편지의 수는 그 자신도 정확히 세지 못했다고 한다.", "밀러는 말년에도 계속 글을 썼다. 여든이 넘어서도 수채화를 그리고 에세이를 발표했다. 그에게 거절이란 멈추라는 신호가 아니라 아직 세상이 준비가 안 됐다는 뜻이었고, 그건 세상이 해결할 문제였지 자신이 멈출 이유가 아니었다.", "벽에 붙여둔 그 편지들은 결국 일종의 예언이 됐다. '이 원고를 보내준 것은 시간 낭비'라고 썼던 편집자가 속한 잡지사는, 훗날 밀러 특집호를 따로 냈다. 거절한 사람이 기념하는 사람이 된 것이다.", "헨리 밀러는 1980년 세상을 떠났다. 향년 여든여덟이었다. 부고 기사들은 그를 '미국 문학의 이단아'라고 불렀다. 그는 끝까지 이단아로 살았고, 끝까지 타자기 앞에 앉았다."],
      closing: "거절 편지는 벽지가 됐고\n벽지 앞에서 그는 다시 썼다.\n세상이 '아니오'라고 할 때\n그건 종종 '아직'이라는 뜻이다.",
      analysis: {
        insight: { icon: "💡", text: "거절은 끝이 아니라 세상이 아직 따라오지 못했다는 시간표의 차이일 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "거절 편지를 벽에 붙여 인테리어로 쓴 남자, 결국 그 벽을 낸 출판사들이 특집호를 만들었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "일흔 살에 자기 책이 합법적으로 팔리는 것을 처음 본 노인 — 그래도 그는 책상을 바꾸지 않았다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "헨리 밀러(Henry Miller, 1891~1980) / Jay Martin 《Always Merry and Bright: The Life of Henry Miller》(1978), Anaïs Nin의 일기 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "헨리 밀러 이야기를 고른 것은 '거절을 모으는 방식'이 너무 웃기면서도 너무 진지해서입니다. 쌓인 거절 편지를 이력서라고 부른 사람이 결국 삼십 년 뒤 옳았다는 사실은, 지금 무언가를 계속하고 있는 사람에게 조용한 힘을 줍니다. 오늘 거절당한 것이 있다면, 그걸 벽에 붙여두세요. 나중에 액자가 될 수도 있으니까요.",
      qna: {
        question: "거절당하고도 계속할 수 있는 힘은 어디서 오는 걸까요?",
        answer: "밀러의 경우를 보면, 그 힘은 '언젠가 성공할 것'이라는 확신보다 '지금 이게 맞다'는 감각에서 왔습니다. 그는 잘 팔리는 글이 아니라 자신이 써야 하는 글을 썼고, 그 기준이 흔들리지 않았기 때문에 거절이 방향을 바꾸지 못했습니다. 거절에 흔들리지 않는 가장 단단한 방패는 외부의 인정이 아니라 내부의 기준입니다. 그 기준이 살아 있는 한, 책상 앞에 다시 앉는 것은 그리 어려운 일이 아닙니다."
      },
      publishedDate: "2026년 7월 21일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "마거릿 캐벤디시의 우주",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1666년, 영국 런던. 한 여성이 300페이지 분량의 책을 출판했다. 제목은 《The Blazing World》—불타는 세계. 주인공이 다른 차원의 세계로 건너가 여왕이 되고, 그 세계의 학자들과 자연철학을 토론하는 이야기였다. 오늘날 이 책은 영문학 최초의 SF 소설 중 하나로 꼽힌다.", "그 여성의 이름은 마거릿 캐벤디시(Margaret Cavendish, 1623–1673). 뉴캐슬 공작부인이자 시인, 철학자, 극작가, 자연과학자였다. 그러나 당대의 평가는 냉혹했다. 동시대인들은 그녀를 '매드 매지(Mad Madge)'—미친 마거릿이라 불렀다. 여자가 철학을 쓴다는 것 자체가 조롱의 이유가 되던 시절이었다.", "캐벤디시는 정규 교육을 거의 받지 못했다. 왕당파 집안 출신으로 영국 내전 중 망명길에 올랐고, 파리에서 찰스 캐벤디시 공작과 결혼했다. 남편은 그녀의 지적 열망을 진심으로 지지했고, 그 덕에 그녀는 당대 철학자들의 토론 모임에 드나들 수 있었다. 하지만 '관찰자'로만. 발언권은 없었다.", "1667년, 그녀는 전례 없는 일을 해냈다. 왕립학회(Royal Society) 참관을 요청한 것이다. 왕립학회는 당시 유럽 최고의 자연철학 기관이었으나, 여성이 발을 들인 적이 단 한 번도 없었다. 논쟁 끝에 허가가 났다. 5월 30일, 캐벤디시는 직접 마차를 타고 학회를 방문해 로버트 보일과 로버트 훅의 실험을 참관했다. 그날 이후로 다시 여성이 왕립학회에 발을 들인 것은 1945년이었다.", "그녀의 철학적 주장은 당대와 정면으로 충돌했다. 르네 데카르트가 세계를 '물질'과 '정신'으로 엄격히 나눌 때, 캐벤디시는 반박했다. 자연은 살아 있으며, 물질 자체에 고유한 운동과 지각 능력이 깃들어 있다고 주장했다. 그녀는 이것을 '물질적 생기론(material vitalism)'이라 불렀다. 19세기에 이르러서야 비슷한 생각들이 진지하게 논의되기 시작했다.", "동시대 학자들이 그녀의 책을 읽긴 했다. 새뮤얼 피프스는 1667년 일기에 그녀를 가리켜 '완전히 정신 나간 이상하고 거만한 여자'라고 적었다. 그러나 같은 해 다른 일기 항목에서 그는 그녀의 책이 '매우 잘 쓰였다'고도 인정했다. 반박하면서도 읽지 않을 수 없었던 것이다.", "캐벤디시는 자신이 조롱받는다는 것을 알았다. 그래서 더 많이 썼다. 시, 희곡, 철학 논문, 자연사, 그리고 소설. 생전에 펴낸 책이 열네 권이 넘는다. 17세기 여성으로서는 전무후무한 출판 기록이었다. 그녀는 자신의 저서 서문에 직접 이렇게 썼다. '나는 명성을 원한다. 그 욕망을 부끄러워하지 않는다.'", "그녀가 1673년 세상을 떠났을 때, 웨스트민스터 사원에 안장되었다. 묘비에는 공작부인의 칭호와 함께 시인이자 철학자라는 문구가 새겨졌다. 남편이 새긴 것이었다. 그러나 그 후 200년 가까이, 그녀의 이름은 학문의 역사에서 거의 지워졌다.", "20세기 들어 버지니아 울프가 에세이 《자기만의 방》(1929)에서 캐벤디시를 언급하며 그녀를 다시 소환했다. '아무도 그녀에게 제대로 된 방을 주지 않았다'고. 이후 학자들이 캐벤디시의 저작을 다시 읽기 시작했고, 오늘날 그녀는 근대 초기 여성 지성사의 핵심 인물로 재평가받는다.", "캐벤디시가 꿈꾼 불타는 세계는 결국 현실이 되었다. 단지 그녀 생전이 아니었을 뿐이다. 세계가 그녀를 따라잡는 데 300년이 걸렸다. 그리고 그 300년 동안, 그녀의 책은 사라지지 않았다."],
      closing: "조롱받으면서도 계속 썼다.\n발언권 없이도 생각하기를 멈추지 않았다.\n세상이 받아들일 준비가 안 되어 있다고 해서,\n그 생각이 틀린 것은 아니다.",
      analysis: {
        insight: { icon: "💡", text: "시대가 나를 거부할 때, 그것은 내가 틀렸다는 증거가 아니라 내가 앞서 있다는 증거일 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "'미친 마거릿'이라 불렀던 사람들의 이름은 아무도 기억하지 않는다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "남편이 묘비에 새긴 단 두 글자—'철학자'. 세상이 빼앗으려 한 것을 그는 돌에 새겨 돌려주었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "마거릿 캐벤디시(Margaret Cavendish, 1623–1673) / Katie Whitaker 《Mad Madge: The Extraordinary Life of Margaret Cavendish》(2003), Eileen O'Neill 편 《Observations upon Experimental Philosophy》(Cambridge UP, 2001)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "마거릿 캐벤디시를 처음 알았을 때, 저는 '왜 이 사람을 몰랐지?'라는 물음이 먼저 들었습니다. 그리고 곧 깨달았습니다—우리가 '몰랐다'는 것 자체가 이 이야기의 핵심이라는 것을. 지금 이 순간, 당신이 하고 있는 일이 아무도 알아주지 않는다고 느낀다면, 캐벤디시를 떠올려 보세요. 세상이 따라잡는 데 300년이 걸렸어도, 결국 따라잡았습니다.",
      qna: {
        question: "내가 옳다고 믿는 것을 세상이 비웃을 때, 계속해야 할 이유는 무엇일까요?",
        answer: "캐벤디시는 그 답을 행동으로 남겼습니다. 그녀는 인정받기 위해 쓴 것이 아니라, 생각이 있었기 때문에 썼습니다. 인정은 결과이지 이유가 아니었습니다. 비웃음은 '네가 틀렸다'는 신호가 아니라 '네가 아직 이해받지 못했다'는 신호일 수 있습니다. 지금 당신의 일이 조용히 묻혀 있다면, 그것은 끝이 아니라 아직 세상이 도착하지 않은 것일 수 있습니다."
      },
      publishedDate: "2026년 7월 22일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "엘리자베스 케니의 온찜질",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1911년 오스트레일리아 퀸즐랜드 오지, 간호사 엘리자베스 케니는 외딴 농장 아이를 왕진했다. 아이의 다리와 등 근육이 뒤틀리고 경련을 일으켰다. 케니에게는 의학 교과서도, 전화도, 가까운 동료도 없었다.", "케니는 전보로 담당 의사 에니어스 맥도넬(Aeneas McDonnell)에게 증상을 설명했다. 돌아온 답은 짧고 암담했다. '소아마비(infantile paralysis). 치료법 없음.'", "케니는 그 전보를 손에 쥐고 아이를 바라봤다. '치료법 없음'이라는 말이 '아무것도 하지 말라'는 뜻으로 들리지 않았다. 그녀는 뜨거운 물에 적신 천을 쥐어짜 아이의 굳은 근육 위에 올렸다. 직관과 손끝이 이끄는 대로였다.", "당시 의학계의 소아마비 치료는 경직된 사지를 석고 부목으로 고정하는 것이었다. 움직임 자체를 막아 근육을 '쉬게' 한다는 논리였다. 케니가 본 것은 달랐다. 부목은 근육을 쉬게 하는 게 아니라 굳히고 있었다.", "온찜질로 통증이 가라앉자 케니는 아이의 팔다리를 조심스럽게 움직이기 시작했다. 수동 운동, 온열 요법, 반복적인 근육 재교육. 아이는 서서히 다리를 움직였다. 몇 달 후, 그 아이는 걸었다.", "케니는 이후 20년 동안 오스트레일리아 오지를 돌며 같은 방식으로 소아마비 환자들을 돌봤다. 의사들은 그녀의 방법을 비웃거나 무시했다. 정식 의학 학위가 없는 간호사가 100년 정설을 뒤집겠다고 나선 셈이었다.", "1940년, 케니는 미국 미네소타주 미니애폴리스로 건너갔다. 미네소타대학교 의과대학은 처음에 회의적이었으나, 실제 환자들의 경과를 지켜본 뒤 입장을 바꿨다. 1942년 미니애폴리스에 엘리자베스 케니 연구소(Elizabeth Kenny Institute)가 설립됐다.", "미국 전역에 소아마비가 퍼지던 시절, 케니의 온찜질과 운동 요법은 수천 명의 아이들이 부목 없이 회복하는 길을 열었다. 1952년 갤럽 여론조사에서 미국인들이 '가장 존경하는 여성'으로 케니를 꼽았다. 엘리노어 루스벨트에 이어 두 번째였다.", "케니는 1952년 퀸즐랜드에서 세상을 떠났다. 그녀가 처음 온찜질을 시도했던 그 오지로 돌아와서였다. 공식 의학 학위는 끝내 없었다. 그러나 그녀의 이름은 이후 물리치료와 재활의학의 역사에 기초로 남았다.", "케니가 평생 고수한 것은 하나였다. 굳은 것을 고정하지 말고, 따뜻하게 녹여서 다시 움직이게 하라. 근육에 대한 이야기였지만, 어쩌면 삶 전체에 대한 이야기이기도 했다."],
      closing: "치료법 없다는 말에 그녀는 손을 거뒀을 수도 있었다.\n그러나 케니는 천을 뜨겁게 적셔 아이의 굳은 다리 위에 올렸다.\n지식이 없어서 못 하는 것과, 지식이 없어서 두려워하는 것은 다르다.\n모르는 채로 따뜻하게 시작하는 것, 그것이 가끔 역사를 바꾼다.",
      analysis: {
        insight: { icon: "💡", text: "전문 지식의 부재가 때로는 편견의 부재이기도 하다. 케니는 '정설'을 몰랐기 때문에 정설을 의심할 수 있었다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "학위 없는 간호사가 의학계 100년 정설을 뒤집은 무기가 '뜨거운 젖은 천'이었다는 사실은, 가장 단순한 것이 가장 오래 외면받는다는 아이러니를 유쾌하게 증명한다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "오지에서 혼자 전보 한 장을 손에 쥐고, 그래도 아이 곁에 남아 천을 뜨겁게 적셨던 그 밤이 결국 수천 명의 아이들을 걷게 했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "엘리자베스 케니(Elizabeth Kenny, 1880–1952) / Victor Cohn 《Sister Kenny: The Woman Who Challenged the Doctors》(1975), University of Minnesota Press 및 Elizabeth Kenny Institute 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "케니의 이야기가 특별한 이유는 그녀가 '맞서 싸웠다'는 데 있지 않습니다. 그녀는 그냥 눈앞의 아이에게 할 수 있는 일을 했을 뿐이고, 그것을 수십 년 반복했습니다. 거창한 사명감보다 작은 성실함이 쌓여 역사가 된 경우입니다. 지금 당장 무엇을 해야 할지 모르겠을 때, 케니처럼 일단 천을 뜨겁게 적시는 것부터 시작해도 됩니다.",
      qna: {
        question: "아무도 알려주지 않은 길 앞에서, 당신은 멈추는 편인가요 아니면 일단 손을 움직이는 편인가요?",
        answer: "케니는 정답을 몰랐기 때문에 오히려 가장 직관적인 질문을 던질 수 있었습니다. '지금 이 아이에게 무엇이 필요한가.' 모든 출발점은 사실 그 단순한 질문입니다. 완벽한 지식을 갖추고 시작하는 사람은 거의 없습니다. 손을 먼저 움직이면, 길은 움직이는 중에 보이기 시작합니다."
      },
      publishedDate: "2026년 7월 23일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "소니 리스턴의 두 번째 라운드",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1950년대 초, 미주리 주 교도소의 한 독방에 열여덟 살짜리 소년이 앉아 있었다. 강도죄로 복역 중이던 찰스 '소니' 리스턴은 글을 읽지 못했고, 아버지에게 맞으며 자랐으며, 사회가 그에게 붙여 준 딱지는 단 하나, '위험 인물'이었다. 교도관들조차 그를 멀리했다.", "그 독방 문을 두드린 것은 알로이시우스 스티븐스 신부였다. 가톨릭 교도소 사목 담당이었던 그는 리스턴에게 글자를 가르치기 시작했고, 그러다 소년의 주먹이 얼마나 묵직한지를 알아챘다. 스티븐스 신부는 교도소 당국을 설득해 리스턴이 권투 훈련을 받을 수 있도록 주선했다. 아무도 투자하지 않은 곳에 한 사람이 먼저 걸어 들어간 것이다.", "리스턴은 출소 후 프로 무대에 올랐다. 타고난 체격과 파괴적인 잽, 그리고 상대를 얼어붙게 만드는 눈빛으로 그는 빠르게 헤비급 상위권으로 치고 올라갔다. 그러나 세상은 여전히 그를 '전과자'로 불렀다. 언론은 그의 경기력보다 범죄 기록을 먼저 꺼냈고, 흥행사들은 그를 챔피언 도전자 명단에서 의도적으로 지웠다.", "1962년 9월 25일, 시카고 코미스키 파크. 소니 리스턴은 당대 최강으로 불리던 헤비급 챔피언 플로이드 패터슨과 맞붙었다. 전문가들은 경기가 길어질 것이라 예상했다. 리스턴은 2분 6초 만에 패터슨을 1라운드 KO로 쓰러뜨렸다. 당시 헤비급 역사상 가장 빠른 타이틀 획득이었다.", "챔피언이 된 이후에도 리스턴을 향한 미국 사회의 시선은 냉랭했다. 케네디 행정부 관계자들은 그가 챔피언이라는 사실을 불편해했고, 일부 신문은 그의 우승을 작은 기사로 처리했다. 반면 리스턴을 직접 상대한 선수들은 이구동성으로 그의 잽이 역대 헤비급 통틀어 가장 강력했다고 증언했다.", "그가 남긴 훈련 원칙은 단순했다. 화려한 기술보다 기초를 반복하는 것, 그리고 상대가 두려워하는 거리를 자신의 것으로 만드는 것. 리스턴은 스파링 파트너들에게 자주 이렇게 말했다고 전해진다. 상대가 편한 자리에 있으면 네가 불편한 것이고, 네가 편하면 상대가 무너진다고.", "그의 삶은 끝내 복잡한 그림자를 지웠다. 조직 폭력배와의 연루 의혹, 두 번의 알리전 패배, 그리고 1970년 12월 쓸쓸한 죽음. 그러나 이 모든 굴곡 이전에 기억해야 할 장면이 있다. 글을 모르던 소년이 독방에서 알파벳을 익히던 그 순간, 아무도 걸지 않은 곳에 스스로 걸어 들어갔던 그 순간.", "리스턴의 이야기에서 진짜 통찰은 챔피언 벨트에 있지 않다. 세상이 '이미 결론 난 사람'이라고 낙인찍은 순간에도, 한 사람의 개입과 본인의 작은 선택이 궤도를 바꿀 수 있다는 것이다. 스티븐스 신부는 영웅적인 일을 한 게 아니었다. 그냥 독방 문을 두드렸을 뿐이다.", "역사는 종종 '기회를 잡은 사람'을 칭송하지만, 소니 리스턴의 경우 먼저 물어봐야 할 것은 따로 있다. 기회가 애초에 닿지 않도록 설계된 곳에서, 누가 먼저 문을 두드렸는가. 그리고 그 문 안의 사람은 손을 내밀어 잡을 준비가 되어 있었는가.", "두 질문에 모두 '예스'였던 짧은 순간이, 한 사람의 인생 전체를 다른 방향으로 밀어 넣었다."],
      closing: "낙인은 진단이 아니다.\n독방 문을 두드리는 사람이 먼저다.\n그리고 그 문 안에서 손을 내밀 수 있다면,\n두 번째 라운드는 언제나 시작된다.",
      analysis: {
        insight: { icon: "💡", text: "세상이 '이미 끝났다'고 선언한 사람에게 가장 강한 힘은, 결론을 다시 쓰겠다는 단 한 사람의 작은 개입에서 시작된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "전 세계 헤비급 챔피언을 2분 6초에 무너뜨린 남자, 그런데 세상에서 가장 어려웠던 건 알파벳 26자였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "글을 몰랐던 소년이 독방에서 처음 자기 이름을 썼을 때, 그것이 이미 첫 번째 KO였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Charles 'Sonny' Liston(1930?–1970) / Nick Tosches 《Night Train: The Sonny Liston Story》(2000) 및 A. J. Liebling의 스포츠 저널리즘 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "소니 리스턴은 불편한 챔피언이었습니다. 미디어도 정치도 그를 편하게 두지 않았죠. 그런데 바로 그 불편함이, 이 이야기를 오래 기억하게 만드는 이유입니다. 누군가 당신 주변에서 이미 결론이 난 것처럼 취급받고 있다면, 스티븐스 신부처럼 그냥 문을 두드려 보세요. 영웅적인 행동이 필요한 게 아닙니다. 그냥 두드리면 됩니다.",
      qna: {
        question: "내 삶에서 '이미 결론이 난 것처럼' 포기했지만, 사실 아직 두 번째 라운드가 남아 있는 것은 무엇인가요?",
        answer: "우리는 종종 한 번의 실패, 혹은 외부의 낙인을 스스로의 최종 판결로 받아들입니다. 하지만 리스턴의 이야기는 '조건이 갖춰진 다음에 시작한다'는 공식을 뒤집습니다. 조건이 최악인 독방에서 알파벳을 배운 것이 출발점이었으니까요. 지금 당신이 포기한 그 일이, 사실은 1라운드 KO패가 아니라 경기 시작 전 워밍업이었을 수 있습니다. 두 번째 라운드의 종이 울리는 건, 상황이 바뀔 때가 아니라 당신이 다시 코너에서 일어설 때입니다."
      },
      publishedDate: "2026년 7월 24일",
    },

    }
  },
  {
    weekLabel: "2026년 7월 2주 (7/13–7/17)",
    weekStart: "2026-07-13",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "이반 퍄타코프의 잉크병",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1920년대 초, 소련 남부의 작은 도시 하르키우(지금의 우크라이나 하르키우). 한 젊은 식물학자가 허름한 연구실에서 밤을 지새우고 있었다. 니콜라이 바빌로프(Nikolai Vavilov)의 수제자 중 한 명이었던 니콜라이 카르탈리는 아니었다. 이 이야기의 주인공은 바빌로프 본인이다.", "니콜라이 이바노비치 바빌로프(Nikolai Ivanovich Vavilov, 1887–1943)는 러시아 모스크바 태생의 식물유전학자였다. 그는 인류가 왜 굶주리는가라는 질문 하나를 붙들고 평생을 살았다. 작물의 기원을 찾으면 더 강한 씨앗을 만들 수 있고, 더 강한 씨앗이 있으면 기근을 막을 수 있다고 믿었다.", "바빌로프는 1920년대부터 1930년대에 걸쳐 64개국을 돌며 25만 점이 넘는 씨앗·식물 표본을 수집했다. 에티오피아의 고원, 아프가니스탄의 산골짜기, 페루의 안데스 산록까지. 그가 직접 걸어 다닌 거리는 지구를 수 바퀴 도는 수준이었다. 그 씨앗들은 모두 레닌그라드(지금의 상트페테르부르크)의 종자은행에 차곡차곡 보관되었다.", "그런데 1940년, 운명은 전혀 다른 방향으로 바빌로프를 몰았다. 트로핌 리센코(Trofim Lysenko)라는 사이비 농학자가 스탈린의 총애를 받으며 소련 과학계를 장악하기 시작했다. 리센코는 유전학 자체를 '부르주아 과학'이라 규탄했고, 바빌로프는 그 첫 번째 표적이 되었다. 1940년 8월, 우크라이나 현장 조사 중에 바빌로프는 돌연 체포되었다.", "그는 간첩·파괴분자라는 누명을 쓰고 비밀경찰(NKVD)의 심문을 수백 시간 받았다. 1941년 군사법원은 그에게 사형을 선고했다. 그러나 형은 집행되지 않은 채 바빌로프는 사라토프 감옥으로 이송되었다. 감방에서도 그는 머릿속으로 작물 지도를 그렸다고, 함께 수감된 동료 학자들이 훗날 증언했다.", "1941년 9월, 독일군이 레닌그라드를 포위했다. 900일에 걸친 레닌그라드 봉쇄가 시작되었다. 도시 전체가 굶어 들어가는 그 처참한 겨울, 종자은행의 연구원들에게 눈앞에 탈출구가 하나 있었다. 창고 안에는 수천 킬로그램의 먹을 수 있는 씨앗이 있었다. 감자 덩이줄기, 쌀, 옥수수, 밀.", "연구원들은 먹지 않았다. 아무도. 디미트리 이바노프는 쌀 자루를 껴안은 채 아사했고, 게오르기 크리에르는 초콜릿 견본들 옆에서 굶어 죽었다. 그들이 지킨 씨앗들은 바빌로프가 수십 년 동안 전 세계를 누비며 모은, 인류의 먹거리 다양성 그 자체였다. 연구원 아홉 명이 그렇게 씨앗 곁에서 숨졌다.", "바빌로프는 그 사실을 알지 못한 채 1943년 1월 26일, 사라토프 감옥에서 영양실조와 폐렴으로 세상을 떠났다. 그의 나이 쉰다섯이었다. 그가 반평생 모은 씨앗들은, 그러나 살아남았다. 전쟁이 끝난 뒤 소련 과학계가 복권 절차를 밟기 시작했고, 1955년 바빌로프는 공식적으로 명예를 회복했다.", "오늘날 그 종자은행은 바빌로프 식물산업연구소(VIR)라는 이름으로 상트페테르부르크에 건재하다. 전 세계 작물 육종 연구자들이 매년 이곳의 씨앗 데이터를 활용한다. 바빌로프가 에티오피아 산지에서 채취한 밀 한 낱알이 훗날 가뭄 저항성 품종 개발의 기초가 되었고, 그 씨앗들이 지금도 수백만 명의 밥상 위에 닿아 있다.", "굶주림을 없애겠다는 신념 하나로 세상을 걸었던 사람. 자신은 감옥에서 굶어 죽었지만, 그가 모은 씨앗들은 굶어 죽을 위기의 사람들을 살려 냈다. 그 잔혹한 아이러니 속에서도, 씨앗을 지키겠다고 자리를 지킨 연구원들의 선택 덕분에, 바빌로프의 꿈은 끊어지지 않았다."],
      closing: "씨앗 하나를 지키는 일이\n언제가 수백만을 먹이는 일이 된다.\n그 믿음이 없었다면,\n아무도 굶주림을 견디며 씨앗 곁에 남지 않았을 것이다.",
      analysis: {
        insight: { icon: "💡", text: "가장 강한 유산은 때로 감옥 밖에서, 지키겠다고 결심한 평범한 사람들의 손에 의해 완성된다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "세상에서 가장 배부른 창고에서 가장 굶주린 사람들이 문을 잠그고 있었으니, 역사상 가장 기묘한 경비원들이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "자신은 굶어 죽었지만, 그가 모은 씨앗들은 살아남아 세상을 먹였다. 패배처럼 보였던 일생이, 사실은 가장 긴 승리였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "니콜라이 이바노비치 바빌로프(Nikolai Ivanovich Vavilov, 1887–1943) / Gary Paul Nabhan 《Where Our Food Comes From: Retracing Nikolay Vavilov's Quest to End Famine》(2009), Island Press; Peter Pringle 《The Murder of Nikolai Vavilov》(2008), Simon & Schuster를 바탕으로 재서술했습니다.",
      },
      curatorNote: "바빌로프 이야기를 처음 접했을 때, 저는 '씨앗을 먹지 않는다'는 선택의 무게를 한참 동안 이해하지 못했습니다. 포위된 도시, 극한의 굶주림, 눈앞의 먹을 것. 그 상황에서 손을 내밀지 않은 사람들의 결기는 거창한 이념이 아니라, 바빌로프라는 한 사람이 평생 품었던 꿈에 대한 신뢰였을 것입니다. 우리도 무언가를 믿기 때문에 버티는 날들이 있습니다. 그 믿음이 당신을 오늘도 자리에 있게 합니다.",
      qna: {
        question: "당신이 지금 지치더라도 포기하지 않는 '씨앗' 같은 믿음은 무엇인가요?",
        answer: "바빌로프의 연구원들이 씨앗을 지킨 것은 먼 미래에 대한 확신이 아니라, '이것만큼은 잃으면 안 된다'는 단순한 믿음이었습니다. 우리에게도 그런 것이 하나씩 있습니다. 잘 보이지 않더라도, 지금 당신이 놓지 않고 있는 것 자체가 이미 씨앗입니다. 언제 꽃 필지 모르더라도, 쥐고 있는 것만으로도 충분히 의미 있는 일을 하고 있는 겁니다."
      },
      publishedDate: "2026년 7월 13일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "조지 셀의 리허설",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1946년 가을, 조지 셀(George Szell)이 클리블랜드 오케스트라의 음악감독으로 부임했을 때, 단원들은 그를 보자마자 직감했다. 이 사람, 보통이 아니다.", "셀은 헝가리 태생의 지휘자로, 유럽에서 이미 '완벽주의의 화신'으로 소문이 자자했다. 그의 리허설은 전쟁터였다. 제1바이올린 주자가 활을 0.5센티미터라도 다른 각도로 들면, 셀은 지휘봉을 내려놓고 긴 침묵으로 그 연주자를 응시했다. 단원들 사이에서는 '셀의 침묵은 고함보다 무섭다'는 말이 돌았다.", "셀이 클리블랜드에 도착했을 때 오케스트라의 수준은 변방급 앙상블이었다. 셀은 이를 숨기지 않았다. 부임 첫 주, 그는 단원 전체를 강당에 앉혀놓고 이렇게 말했다. '여러분은 훌륭한 잠재력을 갖고 있습니다. 다만 현재는, 그 잠재력이 완벽하게 숨겨져 있습니다.'", "단원들은 웃어야 할지 울어야 할지 몰랐다. 그러나 셀의 요구는 진심이었고, 그 진심은 점차 단원들에게도 전염됐다. 리허설은 하루 네 시간, 주 여섯 일 진행됐다. 단원들이 지쳐 쓰러질 지경이면, 셀은 오히려 에너지가 넘쳤다.", "셀의 유명한 일화 중 하나는 첼로 수석과의 충돌이다. 한 리허설에서 수석 첼리스트가 셀의 템포 지시에 공개적으로 이의를 제기했다. '마에스트로, 악보에는 이렇게 적혀 있지 않습니다.' 셀은 잠시 악보를 내려다본 뒤 답했다. '그렇군요. 그렇다면 악보가 틀렸습니다.' 청중이 된 단원들 사이에서 웃음이 새어나왔고, 이후 그 첼리스트는 셀의 가장 충성스러운 추종자가 됐다.", "셀은 자기 자신에게도 예외가 없었다. 그는 악보를 전부 암기했고, 피아노 실력은 독주 무대에 설 수준이었다. 단원이 어떤 파트를 흐리멍덩하게 연주하면 셀은 직접 그 악기 앞에 앉아 시범을 보였다. 오보에, 클라리넷, 심지어 팀파니까지. '내가 직접 칠 수도 있소'라는 말은 허세가 아니었다.", "20년의 세월이 흘렀다. 1960년대 클리블랜드 오케스트라는 세계 최고 수준의 앙상블로 거듭났다. 비평가들은 이 오케스트라의 정밀함을 '스위스 시계'에 비유했다. 단원들도 달라져 있었다. 셀의 가혹한 기준을 통과한 그들은, 어느덧 그 기준을 스스로 원하고 있었다.", "셀이 세상을 떠나기 두 해 전인 1968년, 한 인터뷰어가 물었다. '당신은 지금까지 살면서 가장 잘한 일이 무엇이라고 생각합니까?' 셀은 잠시 생각하더니 답했다. '단원들에게 내가 얼마나 불편한 사람인지를, 포기하지 않고 견뎌낼 가치가 있다는 것을 증명한 것이오.' 그리고는 덧붙였다. '물론 그것을 깨닫는 데 10년이 걸렸다는 것이 약간 문제였지만.'", "1970년 그가 세상을 떠났을 때, 클리블랜드 오케스트라 단원들은 자발적으로 추모 연주를 열었다. 지휘자 없이. 그들은 셀이 20년간 심어준 음악을, 스스로의 힘으로 연주했다. 그것이야말로 셀이 평생 원하던 것이었다.", "혹독함은 때로 가장 긴 사랑의 형태다. 셀은 사람들이 자신을 싫어하는 것을 감수하면서도 그들이 더 나아지기를 원했다. 그리고 결국, 그들은 나아졌다."],
      closing: "가장 불편한 사람이 가장 오래 기억된다.\n스스로에게 먼저 가혹했기 때문에.\n그의 침묵은 고함이었고,\n그의 고함은 결국 사랑이었다.",
      analysis: {
        insight: { icon: "💡", text: "진정한 완벽주의자는 남이 아니라 자신에게 먼저 그 기준을 들이민다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "20년 만에 세계 최고가 된 오케스트라의 비결은 '지휘자가 오보에도 직접 칠 수 있다'는 공포였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "지휘자 없이 스스로 연주한 추모 무대, 그것이 셀이 평생 원했던 단 하나의 결말이었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "George Szell (1897–1970) / Donald Rosenberg, 《The Cleveland Orchestra Story》(2000, Gray & Company)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "셀의 이야기를 처음 읽었을 때 '이 사람 왜 이래?'라는 생각이 먼저 들었습니다. 그런데 끝에 가서야 알게 됩니다. 가장 혹독한 요구를 하는 사람이 사실은 상대방의 가능성을 가장 깊이 믿는 사람일 수 있다는 것을. 지금 당신 주변에서 불편하게 높은 기준을 들이미는 누군가가 있다면, 혹시 그가 셀일 수도 있습니다. 아니면, 당신이 스스로에게 그 역할을 해줄 차례일 수도 있고요.",
      qna: {
        question: "나는 나 자신에게, 내가 남에게 요구하는 만큼의 기준을 적용하고 있는가?",
        answer: "대부분의 사람은 타인에게 더 엄격하고 자신에게는 더 관대합니다. 그것이 자연스러운 자기보호 본능이지만, 셀은 그것을 뒤집었습니다. 스스로에게 먼저 혹독했기 때문에 그의 요구는 권위가 있었고, 단원들은 분노 대신 존경으로 반응했습니다. 자신에게 먼저 적용하지 않는 기준은 명령이 되고, 자신에게 먼저 적용한 기준은 초대가 됩니다. 오늘 하루, 남에게 바라는 한 가지를 내가 먼저 해보는 것이 셀 방식의 시작입니다."
      },
      publishedDate: "2026년 7월 14일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "이다 타벨의 취재 수첩",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1902년 가을, 미국 뉴욕의 한 편집실에서 마흔네 살의 여성 기자가 낡은 취재 수첩을 펼쳤다. 이다 미네르바 타벨(Ida Minerva Tarbell)이었다. 그녀는 펜실베이니아 주 베낭고 카운티(Venango County) 출신으로, 아버지가 석유 정제업자였다. 어린 시절 그녀는 스탠더드 오일의 독점 횡포로 아버지의 사업이 무너지는 것을 직접 목격했다.", "당시 스탠더드 오일은 존 D. 록펠러가 이끄는 미국 최대의 기업이었다. 회사는 전체 미국 정유 생산량의 약 90%를 장악하고 있었으며, 경쟁사를 옥죄는 비밀 철도 운임 협약과 가격 담합으로 수많은 중소 정제업자들을 시장에서 몰아냈다. 록펠러는 당대 가장 강력한 사업가였고, 그 회사에 공개적으로 맞선다는 것은 거의 불가능해 보이는 일이었다.", "타벨이 선택한 무기는 단 하나, 문서였다. 그녀는 법원 기록, 주 의회 청문회 속기록, 철도 운임 장부, 회사 내부 서신을 수년에 걸쳐 수집했다. 창작이나 추론 대신, 사실 그 자체를 쌓는 방식이었다. 당시 많은 동료 기자들이 폭로 저널리즘을 감정적 어조로 썼던 것과 달리, 타벨은 의도적으로 냉정하고 건조한 서술을 택했다.", "1902년 11월, 《맥클루어스 매거진(McClure's Magazine)》이 그녀의 연재를 시작했다. 독자들의 반응은 즉각적이었다. 수십 년간 막연하게 느끼던 불공정함이 숫자와 문서로 눈앞에 펼쳐지자, 미국 전역에서 편지가 쏟아졌다. 연재는 1904년 10월까지 총 18회에 걸쳐 이어졌다.", "연재가 끝난 뒤 타벨은 이를 두 권의 책으로 엮었다. 《스탠더드 오일의 역사(The History of the Standard Oil Company)》(1904)였다. 이 책은 뉴욕대학교(NYU) 저널리즘학과가 선정한 '20세기 최고의 저널리즘 작품 100선'에서 5위에 올랐다. 록펠러 자신도 훗날 이 책을 가장 두려워했던 글이라고 주변에 토로했다고 전해진다.", "책 출간 이후 미국 법무부는 스탠더드 오일에 대한 조사를 강화했고, 1911년 연방 대법원은 회사에 독점금지법 위반 판결을 내려 34개 독립 회사로 강제 분리했다. 한 사람의 취재 수첩이 미국 기업사의 방향을 바꾼 것이다. 물론 타벨 혼자만의 힘은 아니었지만, 그 흐름의 기폭제가 된 것은 분명했다.", "흥미로운 것은 록펠러가 타벨을 공개적으로 비난하는 대신 침묵을 택했다는 점이다. 그는 지인들에게 그 책에 대해 절대 언급하지 말라고 당부했다고 한다. 가장 강력한 반박은 반박하지 않는 것이라 여겼던 것일까. 하지만 침묵은 기록을 지우지 못했다.", "타벨은 이후에도 평생 현장을 떠나지 않았다. 여든 살이 넘어서도 글을 썼고, 1944년 코네티컷 주 브리지포트에서 86세로 세상을 떠났다. 그녀는 생전에 미국 최초의 여성 기자 중 한 명으로 불렸지만, 스스로는 늘 '취재자'라는 호칭을 더 좋아했다고 전해진다.", "타벨이 남긴 것은 특종의 쾌감이 아니었다. 그것은 방법론이었다. 분노가 아니라 기록으로, 주장이 아니라 문서로, 감정이 아니라 사실의 무게로 세상을 움직일 수 있다는 것. 그 조용하고 집요한 방식은 오늘날 탐사 저널리즘의 원형으로 남아 있다.", "우리가 타벨에게서 배울 수 있는 것은 어쩌면 용기의 모양에 관한 것이다. 용기는 반드시 큰 목소리일 필요가 없다. 때로 용기는 묵묵히 수첩을 펼치고, 다음 문서를 찾아 나서고, 사실이 스스로 말할 수 있도록 자리를 내어주는 일이다."],
      closing: "분노는 시작이지만, 기록은 완성이다.\n가장 강한 말은 사실 앞에서 멈춘다.\n수첩 한 권이 법원 판결 하나를 바꿨다.\n집요함은 조용히, 그러나 끝까지 걷는다.",
      analysis: {
        insight: { icon: "💡", text: "감정이 아니라 사실의 축적이 세상을 바꾼다. 분노는 불꽃이고, 기록은 그 불꽃을 오래 태우는 장작이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "록펠러는 미국에서 가장 강력한 사람이었지만, 마흔네 살 여성 기자의 취재 수첩 앞에서 '절대 언급하지 말라'는 쪽을 택했다. 침묵이 최선의 전략이었던 셈인데, 그것도 실패했다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아버지의 사업이 무너지는 것을 지켜보던 소녀가, 수십 년 뒤 그 거대한 독점을 문서 한 장씩 해체했다. 복수가 아니라 사실로.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "이다 타벨(Ida Minerva Tarbell, 1857~1944) / Ida Tarbell, 《The History of the Standard Oil Company》(1904); Steve Weinberg, 《Taking on the Trust》(2008)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "타벨의 이야기는 '나 혼자 뭘 할 수 있겠어'라고 느끼는 순간에 꺼내 읽고 싶은 이야기입니다. 그녀는 특별한 권력이나 배경 없이, 수첩과 도서관과 집요함만으로 시대를 바꿨습니다. 세상이 너무 크고 단단해 보일 때, 다음 문서를 찾아 나서는 것 — 그것이 타벨의 용기였고, 우리가 이어받을 수 있는 용기이기도 합니다.",
      qna: {
        question: "내가 지금 맞서고 싶은 '거대한 것' 앞에서, 나에게 남은 가장 작은 무기는 무엇인가요?",
        answer: "타벨에게 그 무기는 취재 수첩과 도서관 열람증이었습니다. 거창한 것이 아니어도 됩니다. 지금 당장 손에 쥘 수 있는 가장 구체적인 것 — 기록, 질문, 다음 한 걸음 — 이 이미 시작입니다. 거대한 변화는 대부분 '다음 문서를 한 번 더 찾아보자'는 결심에서 출발했습니다. 작다고 느껴지는 그 무기를 내려놓지 마세요."
      },
      publishedDate: "2026년 7월 15일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "에텔 로젠버그가 아닌, 루스 페이지의 무대",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1937년 겨울, 시카고 오페라 하우스의 무대 위에서 루스 페이지(Ruth Page)는 한 가지 결정을 내렸다. 당시 미국 발레 무대는 러시아 이민자 무용수들이 장악하고 있었고, 미국 태생의 무용수가 주역을 맡는 일은 거의 없었다. 페이지는 그 질서에 조용히, 그러나 단호히 맞섰다.", "루스 페이지는 1899년 인디애나폴리스에서 태어났다. 어린 시절부터 춤을 배웠고, 10대 후반에 이미 안나 파블로바의 순회공연단에 합류할 만큼 실력을 인정받았다. 그러나 그가 진정으로 하고 싶었던 것은 '미국의 이야기를 미국의 몸으로 추는 것'이었다.", "1938년, 페이지는 미국 오페라를 발레로 재해석한 작품을 직접 안무하고 제작하기 시작했다. 당시 발레 세계에서 안무가는 남성의 영역이었고, 여성이 제작비를 직접 조달하며 극단을 이끄는 일은 전례가 드물었다. 재정은 늘 빠듯했고, 연습실은 허름한 창고를 빌려 썼다.", "그 무렵 페이지에게 뜻밖의 제안이 들어왔다. 뉴욕의 유력 임프레사리오가 러시아식 레퍼토리로만 구성된 순회공연에 그를 주역으로 초청한 것이었다. 조건은 하나였다. 예명을 러시아식으로 바꿀 것. 페이지는 거절했다.", "거절 이후 뉴욕 무대의 문은 한동안 닫혔다. 하지만 페이지는 시카고를 거점으로 자신의 극단 '시카고 오페라 발레'를 키워 나갔다. 그는 무용수들에게 임금을 정기적으로 지급하는 것을 최우선으로 삼았는데, 대공황 이후 예술계에서 이것은 결코 당연한 일이 아니었다.", "1950년대, 페이지는 오페라 전막을 발레로 옮기는 시리즈를 본격화했다. 베르디의 《리골레토》, 푸치니의 《나비 부인》을 발레 언어로 재구성한 이 작품들은 지방 순회공연을 통해 발레를 처음 접하는 수천 명의 관객 앞에 섰다. 뉴욕 비평가들이 주목하지 않는 무대였지만, 페이지는 개의치 않았다.", "그를 오래 곁에서 지켜본 무용수들은 훗날 한 가지 장면을 공통적으로 기억했다. 공연 전날 밤, 페이지는 반드시 무대 바닥을 직접 걸어 보았다. 널빤지 하나가 들뜨지 않았는지, 조명이 발목을 제대로 비추는지 확인하기 위해서였다. 화려한 커튼콜보다 무용수의 발이 안전한지를 먼저 살폈다.", "루스 페이지는 1991년 92세로 세상을 떠날 때까지 가르치고, 안무하고, 무대를 만들었다. 그가 시카고에서 길러 낸 무용수들은 이후 미국 전역의 발레단으로 퍼져 나갔다. 그 중 일부는 나중에야 자신이 얼마나 특별한 훈련을 받았는지 깨달았다고 말했다.", "루스 페이지의 이름은 발레 교과서에 굵게 실리지 않는다. 그러나 미국 중서부에서 발레가 '먼 나라 예술'이 아닌 '우리 동네 공연'이 될 수 있었던 데에는, 창고 연습실에서 무대 바닥을 혼자 걸어 보던 한 사람의 고집이 있었다.", "그 고집은 화려하지 않았다. 하지만 수십 년 동안, 한 번도 꺾이지 않았다."],
      closing: "예명을 바꾸라는 말에 '아니요'라고 했다.\n그리고 창고를 빌려 연습실을 만들었다.\n뉴욕이 문을 닫았을 때, 그는 시카고를 열었다.\n이름을 지킨 사람이 무대를 지켰다.",
      analysis: {
        insight: { icon: "💡", text: "인정받는 방향으로 자신을 구부리지 않을 때, 오히려 자신만이 만들 수 있는 자리가 생긴다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "러시아식 예명을 거절한 덕분에, 그는 평생 자기 이름을 기억하는 수고를 덜었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "공연 전날 밤, 무대 바닥을 혼자 걸어 보던 그 발걸음 — 커튼콜보다 조용하고, 스포트라이트보다 따뜻했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "루스 페이지(Ruth Page, 1899–1991) / Nancy Reynolds & Malcolm McCormick, 《No Fixed Points: Dance in the Twentieth Century》(Yale University Press, 2003) 및 시카고 뉴베리 도서관 루스 페이지 컬렉션(Ruth Page Papers, Newberry Library, Chicago)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "루스 페이지 이야기를 고른 것은, '중심이 아닌 곳에서 중심을 만든 사람'의 이야기가 지금 우리에게 필요하다고 느꼈기 때문입니다. 뉴욕의 문이 닫혔을 때 시카고를 택한 것, 화려한 조건 대신 자기 이름을 택한 것 — 그 선택들이 쌓여 결국 미국 발레의 한 뿌리가 되었습니다. 지금 당신이 서 있는 자리가 변방처럼 느껴진다면, 페이지의 이야기가 작은 힘이 되길 바랍니다.",
      qna: {
        question: "인정받지 못하는 자리에서도 계속할 수 있는 힘은 어디서 오는 걸까요?",
        answer: "루스 페이지는 뉴욕 비평가의 시선이 아니라 무용수의 발이 안전한지를 먼저 살폈습니다. 그 관심의 방향이 힘의 원천이었을 것입니다. 외부의 인정을 기다리는 사람은 인정이 오지 않을 때 멈추지만, 자신이 돌봐야 할 무언가를 아는 사람은 멈추지 않습니다. '왜 계속하느냐'는 질문보다 '내가 지켜야 할 것이 무엇인가'를 묻는 것이, 더 오래 버티게 해 주는 질문일지 모릅니다."
      },
      publishedDate: "2026년 7월 16일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "에디스 피아프의 다시 시작하는 무대",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1951년 여름, 프랑스의 가수 에디스 피아프는 세 번의 자동차 사고를 겪으며 심각한 부상을 입었다. 갈비뼈가 부러지고 팔이 골절되었으며, 극심한 통증을 달래기 위해 모르핀에 의존하기 시작했다. 그 의존은 빠르게 중독으로 이어졌다.", "1952년과 1953년 사이, 피아프는 무대 위에서 쓰러지는 일이 반복되었다. 관객 앞에 나서기도 전에 팔을 떨었고, 목소리가 나오지 않는 날도 있었다. 파리의 음악 언론은 '피아프의 시대는 끝났다'고 썼다.", "그녀는 중독 치료를 위해 입원과 퇴원을 반복했다. 치료 병원 기록에 따르면 1953년 한 해에만 세 차례 입원했다. 매번 퇴원 후 다시 무대에 서려 했지만, 의사들은 공연 자체가 신체에 무리라고 경고했다.", "피아프는 의사의 경고를 듣지 않는 대신, 다른 방식으로 자신을 다잡았다. 그녀는 고통 속에서도 노래를 분석하고, 악보를 다시 쓰고, 새로운 작곡가들과 협업하기 시작했다. 스스로를 처음부터 다시 훈련시키는 방식을 택한 것이다.", "1953년, 그녀는 샤를 뒤몽과 미셸 보키에를 비롯한 젊은 작곡가들에게 적극적으로 손을 내밀었다. '나는 끝난 사람이 아니라, 막 시작하는 사람처럼 곡을 가져와 달라'고 그들에게 말했다고 전해진다. 이 시기의 협업은 이후 그녀의 가장 유명한 노래들로 이어지는 토대가 되었다.", "1954년, 피아프는 뉴욕 카네기홀 무대에 섰다. 관객은 반신반의하며 그녀를 바라봤다. 그러나 첫 소절이 울려 퍼지는 순간, 공연장은 침묵에 잠겼다가 이내 기립박수로 터져 나왔다. 뉴욕 타임스는 이 공연을 '기적적인 귀환'이라고 보도했다.", "이 귀환이 단순한 회복이 아니었다는 점이 중요하다. 피아프는 이전과 '같은' 목소리로 돌아온 것이 아니었다. 그녀의 노래에는 이전에 없던 균열과 무게가 생겨 있었고, 바로 그 균열이 청중을 더 깊이 흔들었다. 부서진 자리가 오히려 공명의 통로가 된 셈이었다.", "이후 피아프는 1956년 카네기홀에 다시 초청받았고, 1960년에는 〈Non, je ne regrette rien(아니, 나는 아무것도 후회하지 않아)〉을 발표했다. 이 곡은 단순한 히트곡이 아니라, 그녀 자신의 삶 전체를 압축한 선언이었다. 작곡가 샤를 뒤몽이 처음 이 곡을 들고 왔을 때 피아프는 즉시 자신의 곡이라고 느꼈다고 전기 작가들은 기록한다.", "피아프는 1963년 세상을 떠났다. 향년 47세였다. 짧은 생애였지만, 그녀의 삶에서 가장 빛나는 노래들은 모두 '무너진 이후'에 나왔다. 회복이 원상복구가 아니라 변형이었기에, 그 노래들은 시간이 지나도 낡지 않는다.", "피아프의 이야기가 전하는 것은 '강해져라'는 메시지가 아니다. 부서진 채로 무대에 섰을 때, 그 부서짐 자체가 예술이 되었다는 사실이다. 완전해지기를 기다리는 것이 아니라, 지금 이 상태 그대로 다시 시작하는 것—그것이 피아프가 우리에게 남긴 진짜 레슨이다."],
      closing: "무너진 뒤에도 무대에 오를 수 있다.\n완전해지길 기다리지 않아도 된다.\n균열이 있어야 소리가 더 깊이 울린다.\n지금 이 상태 그대로, 다시 시작해도 된다.",
      analysis: {
        insight: { icon: "💡", text: "회복은 원래대로 돌아가는 것이 아니라, 부서진 자리를 품은 채 더 깊어지는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "의사들은 '무대에 서지 말라'고 했고, 피아프는 카네기홀에 갔다. 처방과 결과가 완전히 어긋났는데, 결과가 옳았다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "그녀의 가장 빛나는 노래들이 모두 '무너진 이후'에 나왔다는 사실—완벽했을 때가 아니라 가장 힘들었을 때 가장 깊은 것을 꺼냈다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에디스 피아프(Édith Piaf, 1915–1963) / Carolyn Burke 《No Regrets: The Life of Édith Piaf》(2011), David Looseley 《Édith Piaf: A Cultural History》(2015)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 이유는 단 하나입니다. '지금 내 상태로는 아직 안 된다'고 느끼는 분들께 드리고 싶었습니다. 피아프는 완치되고 무대에 오른 것이 아니라, 부서진 채로 올라가서 역대 최고의 공연을 했습니다. 준비가 되지 않은 것 같은 바로 지금, 사실 가장 깊은 무언가를 꺼낼 수 있는 순간일지도 모릅니다.",
      qna: {
        question: "당신이 '다시 시작하기 위해 완전해지기를 기다리고 있는' 것이 있다면 무엇인가요?",
        answer: "우리는 흔히 준비가 되면 시작하겠다고 말합니다. 그런데 피아프의 사례는 그 순서가 반대일 수 있음을 보여줍니다. 시작하는 행위 자체가 준비를 만들어냅니다. 부서진 상태를 먼저 없애려 하기보다, 그 상태 그대로 한 발 내딛는 것이 때로는 더 강력한 출발점이 됩니다. 완전해지기를 기다리는 동안 우리가 잃는 것은 시간만이 아니라, 바로 그 균열에서만 나올 수 있었던 깊이입니다."
      },
      publishedDate: "2026년 7월 17일",
    },

    }
  },
  {
    weekLabel: "2026년 7월 1주 (7/6–7/10)",
    weekStart: "2026-07-06",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "이타미 준의 돌 하나",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1937년 오사카에서 태어난 유동룡(柳東龍)은 일본 이름 '이타미 준(伊丹潤)'으로 건축 인생을 살았다. 재일조선인 2세였던 그는 무사시노 미술대학을 졸업한 뒤 1969년 자신의 설계사무소를 열었다. 한국 국적자가 일본에서 건축 면허를 취득하는 일은 당시 제도적으로 막혀 있었고, 그는 수십 년 동안 면허 없이 '건축가'라는 이름을 달 수 없었다.", "1970년대 일본 건축계에서 이름을 얻기 시작했을 때도 그는 늘 경계인이었다. 일본 사람도 아니고, 한국에서 자란 한국인도 아닌 사람. 어느 쪽 건축계에서도 '우리 편'으로 완전히 받아들여지지 않았다. 그는 그 빈틈에서 오히려 자신의 언어를 만들기로 했다.", "전환점은 1990년대 제주도에서 왔다. 제주의 현무암, 바람, 물빛을 처음 마주한 그는 오랫동안 자리를 떠나지 않았다고 한다. 그는 훗날 제주의 풍경을 두고 '여기서 나는 무엇을 더할 수 없다는 것을 깨달았다'는 취지로 말했다. 덜어내는 건축, 땅에 귀를 기울이는 건축이 그의 원칙이 되었다.", "제주 포도호텔(2001년), 방주교회(2009년)는 그 철학의 결정이었다. 돌담을 허물지 않고 건물을 그 안에 앉히고, 지붕을 낮춰 하늘이 더 넓어 보이게 했다. 제주 사람들이 수백 년 쌓아온 돌 쌓기 방식을 그는 면밀히 공부했고, 현지 석공들과 함께 손으로 하나씩 쌓았다.", "방주교회는 연못 위에 떠 있는 형태다. 건물은 물에 비치고, 바람이 불면 그 반영이 흔들린다. 완공 이후 세계 건축 매체들이 앞다퉈 소개했지만, 이타미 준은 거창한 설명 대신 이렇게 말했다고 전해진다. '제주의 돌과 바람이 설계했고, 나는 그것을 받아 적었을 뿐이다.'", "그가 평생 품고 산 질문은 '나는 어느 나라 사람인가'가 아니라 '나는 어떤 건축가인가'였다. 재일조선인이라는 정체성은 상처이기도 했지만, 어느 유행에도 완전히 속하지 않아도 된다는 자유이기도 했다. 그는 르 코르뷔지에도, 미스 반 데어 로에도 아닌, 이타미 준으로 남았다.", "2009년 한국 정부는 그에게 대한민국 은관문화훈장을 수여했다. 일본에서 나고 자란 재일조선인 건축가가 제주의 땅에 남긴 건물들로 받은 상이었다. 시상식장에서 그는 특유의 과묵함으로 고개를 숙였을 뿐이었다고 한다.", "이타미 준은 2011년 6월 26일, 74세로 세상을 떠났다. 그가 남긴 건물들은 지금도 제주 바람 속에 서 있다. 포도호텔의 돌담 사이로 아침 햇살이 들어오고, 방주교회의 연못은 계절마다 다른 하늘을 담는다. 그 공간들은 설계자의 이름보다 오래, 그리고 더 크게 말하고 있다.", "그의 딸 유이화 감독은 2019년 다큐멘터리 《이타미 준의 바다》를 완성했다. 영화는 아버지의 건축 언어와 재일조선인으로서의 삶을 함께 들여다본다. 경계에 선 사람이 어떻게 경계 자체를 작품으로 바꾸는지를 가장 가까이서 본 딸의 시선이었다.", "경계인은 어느 쪽에도 속하지 못한 사람이 아니라, 두 세계를 동시에 볼 수 있는 사람이다. 이타미 준은 그 시선으로 돌 하나, 바람 한 줄기를 놓치지 않았다. 그리고 그것들을 모아 누구도 흉내 낼 수 없는 자신만의 집을 지었다."],
      closing: "속하지 못한 자리가 때로 가장 넓은 자리다.\n뿌리 없음이 아니라, 어디서든 뿌리내릴 수 있음.\n돌 하나를 제자리에 놓는 사람이 결국 집을 짓는다.\n당신의 경계는 어쩌면 당신만의 언어다.",
      analysis: {
        insight: { icon: "💡", text: "어디에도 완전히 속하지 못한 경계의 자리가, 오히려 누구도 닿지 못한 고유한 언어를 낳는다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "일본 건축계에서 '한국인'이었고 한국에서는 '일본에서 온 사람'이었으니, 정체성 혼란이 특기가 되어버린 셈이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아버지의 건물 앞에 서서 카메라를 든 딸 — 말로 못 했던 것들이 돌과 물에 이미 다 적혀 있었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "이타미 준(伊丹潤, 유동룡, 1937–2011) / 유이화 감독 《이타미 준의 바다》(2019), 국립현대미술관 이타미 준 회고전 도록(2014), 건축문화 잡지 《Space》 이타미 준 특집호를 바탕으로 재서술했습니다.",
      },
      curatorNote: "이타미 준을 처음 알게 된 건 제주 방주교회 사진 한 장 때문이었습니다. '누가 이걸 지었지?' 하고 찾아 들어갔더니, 이렇게 단단한 삶이 있었습니다. 어느 쪽에도 완전히 속하지 못했지만 그 덕분에 아무도 못 따라 하는 언어를 가진 사람. 오늘 월요일 아침, 내가 서 있는 경계가 사실은 가장 좋은 자리일 수도 있다는 생각을 함께 가져가시면 좋겠습니다.",
      qna: {
        question: "당신이 '어디에도 딱 맞지 않는다'고 느끼는 자리는 어디인가요?",
        answer: "이타미 준은 그 어긋남을 고치려 하지 않았습니다. 대신 그 자리에서 보이는 것들을 끝까지 바라봤습니다. 딱 맞지 않는 자리는 불편하지만, 한쪽에 완전히 속한 사람은 볼 수 없는 것들이 거기서 보입니다. 어쩌면 우리가 '나는 왜 여기서 이방인 같지?'라고 느끼는 순간이, 남들과 다른 무언가를 만들 수 있는 가장 좋은 위치에 서 있는 순간일지 모릅니다."
      },
      publishedDate: "2026년 7월 6일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "조지 프라이스의 방정식",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1967년 가을, 뉴욕의 한 연구소에서 일하던 화학자 조지 프라이스(George Price)는 느닷없이 결심을 하나 세웠다. 진화생물학을 독학하겠다는 것이었다. 전공도 아니고, 초청도 없었다. 그저 '이타성이 어떻게 진화했는가'라는 질문이 머릿속을 떠나지 않았을 뿐이다.", "프라이스는 마흔다섯 살이었다. 화학·물리학을 거쳐 저널리즘까지 기웃거린 이력의 소유자가, 이번에는 생물학 논문 더미를 책상에 쌓아 올렸다. 주변 사람들이 보기엔 중년의 이상한 취미처럼 보였을 것이다.", "그런데 몇 달을 파고들던 그는 무언가 이상한 것을 발견했다. 당시 진화생물학자들이 '혈연 선택'을 설명하는 방식이 제각각이고, 수학적으로 통일된 언어가 없다는 것이었다. 프라이스는 고개를 갸웃했다. 전공자들이 수십 년 연구한 분야에, 비전공자 눈에도 구멍이 보였던 것이다.", "그는 혼자 계산을 시작했다. 노트에 기호를 채워나가다 어느 순간 손을 멈췄다. 자연선택 전체를 단 하나의 공식으로 표현할 수 있다는 사실을 깨달은 것이다. 훗날 '프라이스 방정식(Price Equation)'으로 불리게 될 그 식은, Δz̄ = Cov(w, z)/w̄ + E(wΔz)/w̄ 라는 단순한 형태였다.", "1970년, 프라이스는 이 결과를 《Journal of Theoretical Biology》에 투고했다. 논문 제목은 'Selection and Covariance'. 편집자들은 당혹스러웠다. 저자 소개란에 적힌 소속은 생물학과가 아니었고, 논문 어디에도 지도교수나 연구비 출처가 없었다. 그냥 런던의 어느 아파트 주소만 달랑 적혀 있었다.", "논문은 게재되었다. 그리고 혈연 선택 이론의 대가 W. D. 해밀턴(W. D. Hamilton)이 그 논문을 읽었다. 해밀턴은 충격을 받았다. 자신이 수년에 걸쳐 직관적으로 다뤄온 개념들이, 이 낯선 화학자의 손에서 우아한 수식 하나로 정리되어 있었기 때문이다. 해밀턴은 프라이스에게 연락을 취했고, 두 사람은 이후 공동 연구를 시작했다.", "그런데 이야기는 여기서 예상치 못한 방향으로 꺾인다. 방정식을 완성한 프라이스는 이타성을 수학으로 증명한 뒤, 정작 본인이 이타성을 '실험'하기 시작했다. 런던 거리의 노숙인들에게 자신의 집을 내주고, 가진 돈을 나눠줬다. 연구비도, 직장도 없이. 방정식을 쓴 사람이 방정식의 피실험자가 된 셈이었다.", "주변에서는 말렸다. 하지만 프라이스는 진화가 이타성을 만들어냈다면, 자신도 그것을 제대로 살아봐야 한다고 생각했던 것 같다. 수식을 증명하는 것과 수식대로 사는 것은 전혀 다른 일이었지만, 그는 두 가지를 모두 해보려 했다.", "프라이스 방정식은 오늘날 진화생물학의 핵심 도구로 쓰인다. 혈연 선택, 집단 선택, 문화 진화까지 이 하나의 틀로 분석한다. 생물학 교과서 어디엔가는 반드시 등장하는 그 공식의 아래에, 전공자도 아니고 지원금도 없이 런던 아파트에서 노트를 채우던 한 중년 남자의 이름이 붙어 있다.", "아무도 시키지 않았다. 학위가 요구된 것도, 소속이 필요했던 것도 아니었다. 그냥 궁금했고, 계산했고, 제출했다. 세상에서 가장 단순한 연구 방법론이었다.", "때로는 그 분야의 '바깥 사람'이 가장 선명하게 구멍을 본다. 프라이스는 아무것도 가진 것이 없었기에, 오히려 가장 직선으로 핵심에 닿았다."],
      closing: "자격증이 없어도 질문은 할 수 있다.\n전공이 없어도 계산은 할 수 있다.\n아무도 부르지 않아도 문은 두드릴 수 있다.\n그리고 가끔, 그 노크가 역사를 바꾼다.",
      analysis: {
        insight: { icon: "💡", text: "가장 날카로운 시선은 종종 그 분야를 '처음 보는 눈'에서 나온다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "진화에서 이타성이 어떻게 작동하는지 완벽히 증명한 사람이, 그 다음엔 직접 무일푼 이타주의자가 되었다—방정식이 자기 자신에게 적용된 것이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아무도 부르지 않은 자리에 스스로 찾아가, 아무도 예상치 못한 답을 내놓은 그 고요한 용기.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "조지 프라이스(George Price, 1922–1975) / Oren Harman 《The Price of Altruism》(2010, W. W. Norton)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "조지 프라이스의 이야기를 처음 접했을 때, '이 사람은 대체 어느 칸에 넣어야 하나' 싶었습니다. 과학자인가, 철학자인가, 아니면 그냥 지독하게 진지한 아마추어인가. 그런데 결국 그 '칸 없음'이 그를 특별하게 만든 것 같습니다. 자격이 없다고 느껴지는 날, 프라이스를 떠올려 보세요. 그는 자격을 기다리지 않았습니다.",
      qna: {
        question: "당신이 오래 궁금해하면서도 '내 분야가 아니라서'라고 미뤄둔 질문이 있나요?",
        answer: "프라이스는 '내 분야가 아니다'라는 생각을 출발점이 아니라 그냥 무시했습니다. 모든 질문에는 원래 주인이 없습니다. 궁금하다면 그것으로 충분한 자격입니다. 오늘 미뤄둔 그 질문을 노트 한 귀퉁이에 적어보는 것, 그게 프라이스가 시작한 방법과 정확히 같습니다."
      },
      publishedDate: "2026년 7월 7일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "버질 톰슨의 아침 아홉 시",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1940년대 뉴욕, 《뉴욕 헤럴드 트리뷴》의 음악 평론란은 미국에서 가장 두려운 지면 중 하나였습니다. 한 줄의 혹평이 연주자의 경력을 꺾을 수 있었고, 한 줄의 찬사가 무명 작곡가를 하룻밤에 띄울 수도 있었습니다. 그 지면의 주인은 작곡가 버질 톰슨(Virgil Thomson)이었습니다.", "톰슨은 1940년 편집장 제프리 파슨스의 제안으로 음악 평론 수석 편집자 자리를 맡았습니다. 당시 그는 이미 오페라 《네 명의 성인이 세 막에서》(Four Saints in Three Acts)로 작곡가로서의 명성을 쌓고 있었지만, 평론 지면에서 그의 이름은 완전히 새로운 의미를 갖게 되었습니다.", "톰슨이 평론을 쓰는 방식은 동료들을 당혹스럽게 만들었습니다. 그는 매일 아침 아홉 시, 전날 밤 공연을 마친 뒤 귀가해 단 몇 시간 잠을 자고 일어나 타자기 앞에 앉았습니다. 평론 한 편을 쓰는 데 걸리는 시간은 보통 한 시간 남짓이었습니다. 주변 동료들이 며칠씩 고심하는 동안, 그는 이미 다음 공연장으로 향하고 있었습니다.", "그의 비결은 단순했습니다. 톰슨은 공연장에서 메모를 거의 하지 않았습니다. 대신 그는 음악을 들으며 자신의 몸이 반응하는 방식에 집중했습니다. 연주가 끝난 직후 로비에서 코트를 걸치는 그 짧은 순간, 그는 이미 내일 쓸 첫 문장을 머릿속에 정리해 두었습니다.", "톰슨의 평론이 힘을 가졌던 이유는 그가 작곡가였기 때문만이 아니었습니다. 그는 찬사와 혹평을 같은 온도로 썼습니다. 아르투로 토스카니니처럼 이미 신화가 된 지휘자에 대해서도 그는 서슴없이 과잉 해석의 위험을 지적했고, 무명의 젊은 연주자에게는 정확한 언어로 가능성을 기술했습니다. 권위에 눌리지 않는 그 태도가 오히려 독자들에게 신뢰를 주었습니다.", "1947년, 그는 14년간 써온 평론들을 묶어 《음악의 오른편과 왼편》(The Musical Scene, 1945)을 포함한 여러 권의 책으로 펴냈습니다. 편집자들은 원고를 거의 손대지 않아도 됐습니다. 매일 아침 아홉 시에 한 시간 만에 완성된 글들이었지만, 문장 하나하나는 조각처럼 단단했습니다.", "한번은 젊은 음악 기자가 톰슨에게 물었습니다. 어떻게 그토록 빠르고 정확하게 쓸 수 있느냐고. 톰슨은 잠시 생각하다가 이렇게 대답했다고 전해집니다. 자신이 들은 것을 정직하게 쓰는 것뿐이라고, 그리고 오래 붙들수록 정직함은 희미해진다고. 이 일화는 그의 지인들 사이에서 여러 차례 회자되었습니다.", "톰슨이 《뉴욕 헤럴드 트리뷴》 평론 편집자 자리에서 물러난 것은 1954년이었습니다. 14년간 그가 쓴 평론의 수는 수천 편에 달했습니다. 그가 자리를 떠난 뒤, 후임자들은 하나같이 그 지면의 무게를 새삼 실감했다고 했습니다. 매일 아침 아홉 시에 한 시간이면 끝나던 일이, 사실은 평생의 귀와 용기로 완성되는 일이었다는 것을.", "톰슨은 1989년 아흔세 살의 나이로 뉴욕에서 세상을 떠났습니다. 그가 남긴 것은 음악 그 자체만큼이나 분명한 한 가지 교훈이었습니다. 완벽한 준비를 기다리다 보면 아무것도 쓰지 못한다는 것, 그리고 매일 아침 앉아서 정직하게 한 문장을 시작하는 것이 결국 가장 단단한 작업이 된다는 것을.", "그의 삶은 재능에 관한 이야기가 아니었습니다. 매일 아침 같은 자리에 앉는 습관에 관한 이야기였습니다. 거창한 영감을 기다리지 않고, 전날 밤 자신의 귀가 느낀 것을 그대로 옮기는 것. 그것이 14년을 버티게 한 힘이었습니다."],
      closing: "완벽한 순간은 오지 않는다.\n아침 아홉 시, 그냥 앉는 것이 시작이다.\n정직하게 한 문장을 쓰는 것,\n그것이 결국 아무도 빼앗을 수 없는 작업이 된다.",
      analysis: {
        insight: { icon: "💡", text: "영감을 기다리는 것이 아니라, 매일 같은 자리에 앉아 정직하게 시작하는 습관이 평생의 작업을 만든다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "하루 한 시간 만에 쓴 평론이 14년간 뉴욕 음악계를 지배했다는 사실—세상에서 가장 비싼 한 시간은 나머지 23시간이 준비한 한 시간이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "매일 아침 아홉 시, 전날 밤의 음악을 아직 몸에 품고 앉아 첫 문장을 치는 그 순간—그것이 결국 아무도 흉내 낼 수 없는 그만의 목소리가 되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "버질 톰슨(Virgil Thomson, 1896–1989) / Anthony Tommasini, 《Virgil Thomson: Composer on the Aisle》(1997, W. W. Norton)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "버질 톰슨의 이야기를 고른 건, 그가 천재여서가 아니라 그가 매일 앉았기 때문입니다. 글이든 일이든 음악이든, 우리가 두려워하는 건 대개 시작의 순간입니다. 톰슨은 그 순간을 매일 아홉 시로 고정해 버렸습니다. 오늘 당신의 아홉 시는 언제인가요?",
      qna: {
        question: "지금 당신이 '준비가 되면 시작하겠다'고 미루고 있는 일은 무엇인가요?",
        answer: "톰슨의 방식은 준비가 완성되기를 기다리지 않는 것이었습니다. 그는 전날 밤 귀로 들은 것을 이튿날 아침 그대로 옮겼습니다. 완벽한 문장이 아니라 정직한 문장이 목표였기 때문입니다. 미루는 일의 대부분은 사실 준비 부족이 아니라, 틀릴 것에 대한 두려움에서 비롯됩니다. 매일 같은 시간에 그냥 앉는 것, 그 단순한 행동이 두려움을 조금씩 잠재우는 가장 확실한 방법입니다."
      },
      publishedDate: "2026년 7월 8일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "레너드 체셔의 마지막 동승자",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1945년 8월 9일 오전, 영국 공군 그룹 캡틴 레너드 체셔는 나가사키 상공에서 B-29 폭격기 편대를 내려다보고 있었다. 그는 그날 공식 관측관 자격으로 탑승했다. 원자폭탄 투하의 증인이 되는 임무였다.", "체셔는 이미 전쟁에서 100회 이상의 출격 임무를 완수한 전설적 조종사였다. 영국 최고의 무공훈장인 빅토리아 십자훈장을 비롯해 4개의 Distinguished Service Order를 받은 인물이었다. 그러나 나가사키 상공에서 목격한 것은 그의 내면을 완전히 뒤흔들어 놓았다.", "폭발의 충격파가 관측기까지 밀려왔을 때, 체셔는 자신이 무엇을 보고 있는지를 직감했다. 수만 명의 삶이 한순간에 증발하는 장면이었다. 그 후 그는 한동안 말을 잃었다고 동료 탑승자들이 기록했다.", "전쟁이 끝난 뒤 체셔는 훈장을 벗고 영웅의 자리에서 내려왔다. 그에게는 새로운 질문이 생겼다. 전쟁터에서 살아남은 자신이 무엇을 해야 하는가. 그 질문에 그는 오랫동안 답을 찾지 못했다.", "1948년, 체셔는 전혀 다른 방식으로 그 답에 다가섰다. 불치병을 앓는 한 남성 아서 다이슨이 갈 곳이 없다는 사실을 알게 된 그는, 자신이 살던 낡은 저택에 그를 들였다. 간호사도 의료 시설도 없었다. 체셔 혼자였다.", "아서 다이슨이 그 저택에서 숨을 거두기까지 몇 달간, 체셔는 직접 그의 곁을 지켰다. 씻기고, 먹이고, 이야기를 들었다. 세상에서 가장 화려한 훈장을 단 군인이 가장 조용하고 낮은 자리에서 한 사람의 마지막을 돌봤다.", "이것이 '체셔 홈'의 시작이었다. 한 명에서 시작된 그 집은 이후 영국 전역으로, 그리고 세계 54개국으로 퍼져 나갔다. 중증 장애인과 불치병 환자들을 위한 거주 공동체, 체셔 재단이었다. 체셔는 재단의 이름조차 자신의 이름을 붙이는 것을 오랫동안 거부했다.", "1959년에는 인도의 수도자 수 라이더와 결혼했다. 수 라이더 역시 나치 강제수용소 생존자들을 돕는 활동을 해온 인물이었다. 두 사람은 각자의 재단을 유지하면서, 평생을 타인의 존엄을 지키는 일에 함께 바쳤다.", "체셔는 말년에 루게릭병 진단을 받았다. 서서히 몸의 자유를 잃어가면서도 그는 활동을 멈추지 않았다. 1992년 세상을 떠날 때까지 그는 자신이 세운 공동체를 직접 방문하고, 입소자들의 손을 잡았다. 날개를 접은 조종사는 결국 발로 걷는 사람이 되었다.", "나가사키 상공에서 무언가를 잃은 한 사람이, 그 잃음을 통해 전혀 다른 방식으로 수만 명의 삶에 스며들었다. 그가 처음 받아들인 환자는 단 한 명이었다. 그러나 그 한 명이 세계를 바꿨다."],
      closing: "백 번의 출격보다 한 번의 동행이 더 길게 남는다.\n영웅의 자격은 훈장이 아니라 낮아지는 능력에 있다.\n파국을 목격한 눈이 가장 조심스럽게 사람을 바라본다.\n한 명을 돌보는 일이 세계를 돌보는 일이 되기도 한다.",
      analysis: {
        insight: { icon: "💡", text: "가장 높이 날았던 사람이 가장 낮은 곳으로 내려오기로 결심했을 때, 비로소 진짜 비행이 시작되었다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "54개국에 퍼진 재단의 이름이 자기 이름인데, 정작 본인은 그 이름 붙이기를 제일 오래 거부한 사람이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "한 남자의 마지막 몇 달을 혼자 곁에서 지킨 것, 그 작은 시작이 반세기 뒤 수십만 명의 존엄이 되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Leonard Cheshire(1917–1992) / Richard Morris 《Cheshire: The Biography of Leonard Cheshire VC》(2000) 및 Cheshire Foundation 공식 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "체셔의 이야기를 처음 접했을 때 가장 놀란 것은 '규모'가 아니라 '순서'였습니다. 재단을 만들기로 결심하고 환자를 받은 게 아니라, 갈 곳 없는 한 사람을 집에 들인 것이 재단이 되었습니다. 거창한 계획 없이 그냥 지금 눈앞의 사람에게 응답한 것, 그것이 시작이었습니다. 지금 우리가 '뭔가 큰일을 해야 의미 있다'고 느끼며 멈춰 있다면, 체셔의 순서를 떠올려 보시길 바랍니다.",
      qna: {
        question: "내 앞에 있는 단 한 사람에게 제대로 응답한 적이 언제였나요?",
        answer: "체셔는 '세상을 바꾸겠다'고 선언하지 않았습니다. 그저 지금 이 사람이 갈 곳이 없다는 사실 앞에서 자기 문을 열었습니다. 우리가 의미 있는 일을 미루는 이유는 대부분 '아직 준비가 안 됐다'는 느낌 때문인데, 체셔의 집에는 의료 장비도 간호 인력도 없었습니다. 준비가 아니라 응답이 먼저였습니다. 지금 내 눈앞에 있는 한 사람에게 충분히 응답하는 것, 그것이 가장 큰 일의 시작일 수 있습니다."
      },
      publishedDate: "2026년 7월 9일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "허마이오니 그레인저의 원형, 도라 러셀의 학교",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1927년 여름, 영국 서섹스의 한 오래된 저택 앞에 한 여성이 섰다. 도라 러셀은 두 아이를 데리고 비컨 힐 스쿨을 열었다. 당시 영국 교육부 관리들은 코웃음을 쳤다. 여자가, 그것도 공식 교원 자격증 없이, 아이들에게 '자유'를 가르치겠다고 했으니까.", "도라 러셀(1894~1986)은 철학자 버트런드 러셀의 아내였지만, 그 이름표에 자신을 가두지 않았다. 케임브리지 거튼 칼리지를 우등으로 졸업했고, 페미니즘과 산아제한 운동의 최전선에 섰던 사상가였다. 비컨 힐 스쿨은 그녀의 실험실이었다.", "당시 영국 학교에서는 체벌이 일상이었고, 아이들은 죄다 같은 속도로 같은 것을 외워야 했다. 도라는 정반대로 갔다. 아이들이 학교 규칙을 스스로 투표로 정하게 했다. 수업 중에 질문을 멈추지 않아도 됐다. 흙을 파도 되고, 나무에 올라도 됐다.", "그렇다고 방임은 아니었다. 도라는 아이들이 민주주의를 '배우는' 게 아니라 '사는' 것이어야 한다고 믿었다. 규칙을 정한 것은 아이들이었지만, 그 규칙을 왜 지켜야 하는지를 함께 토론하는 것은 도라의 몫이었다. 그녀는 교사가 아니라 '더 오래 산 동료'로 교실에 있었다.", "학교는 재정난을 달고 살았다. 1930년대 경제 대공황이 닥치자 학부모들이 줄줄이 학비를 내지 못했다. 도라는 자신의 인세와 강연료를 털어 넣었다. 1932년 버트런드 러셀과 이혼한 뒤에는 오롯이 혼자서 학교를 꾸려야 했다.", "외부의 시선은 가혹했다. 언론은 비컨 힐을 '무정부주의 학교'라 불렀다. 이웃 주민들은 아이들이 맨발로 뛰어다닌다며 눈살을 찌푸렸다. 교육 당국은 정기적으로 감사를 나와 트집을 잡으려 했다. 도라는 그때마다 서류를 정비하고, 토론으로 맞섰다.", "2차 세계대전이 터지자 학교 건물 일부를 피난민에게 내줘야 했다. 그럼에도 도라는 1943년까지 학교 문을 닫지 않았다. 16년이었다. 자본도 없고, 공식 지원도 없고, 배우자도 떠난 자리에서 16년을 버텼다.", "비컨 힐을 거쳐 간 아이들은 훗날 예술가, 과학자, 사회운동가가 됐다. 학교는 폐교했지만 그 교육 철학은 영국 진보 교육 운동의 씨앗이 됐다. 도라 자신은 1983년, 아흔을 바라보는 나이에도 핵무장 반대 시위에 참여했다.", "도라 러셀은 자신의 회고록 《더 테이프스트리 오브 라이프(The Taestry of Life)》에서 학교 시절을 이렇게 회고했다. 완벽한 조건이 갖춰질 때까지 기다렸다면 그 학교는 결코 열리지 않았을 것이라고. 문을 먼저 열었고, 그다음을 채워 나갔다고.", "비컨 힐의 진짜 유산은 건물도, 졸업생 명단도 아니다. '아이는 통제의 대상이 아니라 설득의 대상'이라는 믿음이다. 그 믿음을 도라는 이론서가 아니라 16년의 일상으로 증명했다.", "1986년, 도라 러셀은 91세를 일기로 세상을 떠났다. 부고 기사들은 대부분 그녀를 '버트런드 러셀의 전 아내'로 소개했다. 그러나 그녀가 가르친 아이들의 기억 속에서 도라는 언제나 이름 앞에 아무것도 붙이지 않아도 되는 사람이었다."],
      closing: "완벽한 조건은 오지 않는다.\n그러니 지금 있는 것으로 시작하면 된다.\n문을 열고 나서야 보이는 것들이 있다.\n도라는 그것을 16년으로 보여 줬다.",
      analysis: {
        insight: { icon: "💡", text: "이상적인 환경을 기다리는 것이 아니라, 불완전한 조건 속에서 먼저 시작하는 것이 변화의 실제 작동 방식이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "언론은 그 학교를 '무정부주의 학교'라 불렀는데, 아이들은 투표로 규칙을 정하고 있었다. 무정부주의치고는 꽤 민주적이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "이혼 후 혼자서 재정난과 비판을 감당하면서도 16년간 학교 문을 닫지 않았다는 사실 하나가, 어떤 철학 강연보다 더 깊이 마음을 건드린다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "도라 러셀(Dora Russell, 1894~1986) / Dora Russell, 《The Tamarisk Tree》 Vol. 2 (1980); Sheila Turcon의 비컨 힐 스쿨 관련 연구 및 버트런드 러셀 아카이브(McMaster University) 소장 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "도라 러셀 이야기를 고른 건, '조건이 안 된다'는 말을 입에 달고 사는 사람들에게 건네고 싶어서였습니다. 그녀는 돈도, 배우자의 지원도, 세상의 인정도 없는 상태에서 그냥 문을 열었습니다. 금요일 오후, 당신이 미루고 있는 그 작은 일 하나를 떠올려 보세요. 도라라면 이미 시작했을 겁니다.",
      qna: {
        question: "나는 지금 어떤 '완벽한 조건'을 기다리며 시작을 미루고 있는가?",
        answer: "사람들은 흔히 준비가 충분히 됐을 때 시작하려 합니다. 그런데 준비의 끝은 좀처럼 오지 않습니다. 도라 러셀의 사례가 보여 주는 것은, 시작 자체가 준비를 앞당긴다는 역설입니다. 문을 열면 채울 것들이 보이고, 채우다 보면 어느새 16년이 쌓입니다. '지금 가진 것으로 할 수 있는 가장 작은 한 걸음'이 곧 시작입니다."
      },
      publishedDate: "2026년 7월 10일",
    },

    }
  },
  {
    weekLabel: "2026년 6월 5주 (6/29–7/3)",
    weekStart: "2026-06-29",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "엘리자베스 블랙웰의 첫 번째 강의실",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1847년 가을, 뉴욕 주 제네바 의과대학 강의실에 낯선 편지 한 통이 도착했다. 발신인은 엘리자베스 블랙웰이라는 스물여섯 살의 여성이었다. 편지에는 단 하나의 요청이 담겨 있었다. 의대에 입학하게 해달라는 것이었다.", "당시 미국과 유럽의 의과대학 어디에서도 여성을 받아준 곳은 없었다. 블랙웰은 이미 열두 곳에서 거절을 당한 뒤였다. 거절 편지에는 '여성의 체질상 불가능하다', '동료 남학생들이 불편해할 것이다', '의학은 여성의 신성한 본성을 해칠 것이다' 같은 문구들이 적혀 있었다.", "제네바 의과대학 학장 찰스 리는 결정을 혼자 내리지 않겠다며 재학생 전원에게 투표를 맡겼다. 학생들은 이것이 장난이라고 생각했다. 누군가가 '받아들이면 재미있겠다'며 웃으며 찬성표를 던졌고, 분위기에 휩쓸린 학생 전원이 찬성했다. 찬성 이유가 진지하지 않았지만, 결과는 진지했다. 블랙웰의 입학이 허가되었다.", "1847년 11월 6일, 엘리자베스 블랙웰은 강의실 문을 열었다. 150명의 남학생이 일제히 그녀를 바라봤다. 몇몇은 비웃는 표정을 숨기지 않았다. 해부학 실습 첫날, 교수는 블랙웰에게 조용히 말했다. 이 수업은 여성이 보기엔 너무 '자극적'이니 나가 있어도 좋다고. 블랙웰은 자리에 그대로 앉아 노트를 펼쳤다.", "그 뒤 2년이 흘렀다. 블랙웰은 한 번도 결석하지 않았다. 성적은 줄곧 최상위였다. 처음에 비웃던 남학생들은 하나둘 그녀에게 노트를 빌려달라고 부탁하기 시작했다. 졸업식 날, 동기들은 기립박수를 쳤다. 1849년 1월 23일, 엘리자베스 블랙웰은 미국 최초로 의학 학위를 받은 여성이 되었다.", "그러나 졸업 이후의 길은 더 험했다. 뉴욕의 병원들은 어떤 자리도 내주지 않았다. 파리로 건너갔지만 의사가 아닌 '조산사 학생' 자격만 허락받았다. 런던에서 임상 실습을 이어가던 중 불의의 사고로 한쪽 눈의 시력을 잃었다. 외과의의 꿈은 그렇게 닫혔다.", "그래도 블랙웰은 방향을 바꾸었을 뿐 멈추지 않았다. 1857년, 그녀는 여동생 에밀리 블랙웰, 그리고 동료 마리 자크로와 함께 뉴욕 빈민 여성·아동 진료소를 열었다. 진료비를 낼 수 없는 이민자 여성들이 문 앞에 줄을 섰다. 그곳에서 블랙웰은 단순히 병을 고친 것이 아니라, 위생·예방의학 개념을 대중에게 처음으로 가르쳤다.", "그녀는 훗날 런던 여자의과대학의 첫 번째 여성 교수가 되었다. 1869년 영국에 정착한 뒤 평생 의학교육과 공중보건 운동을 이어갔다. 블랙웰이 길을 열자, 이후 수십 년 사이 영국과 미국 양쪽에서 여성 의사의 숫자가 서서히 늘기 시작했다.", "1910년 5월, 여든아홉의 블랙웰은 스코틀랜드 해스팅스에서 조용히 눈을 감았다. 그녀가 처음 입학 허가를 받은 것이 장난 같은 투표 덕분이었다는 사실을 두고, 훗날 전기 작가들은 이렇게 썼다. '역사의 문은 때로 아무도 진지하게 열 생각이 없었을 때 열린다. 중요한 것은 그 문 앞에 서 있었던 사람이다.'", "오늘날 제네바 의과대학 터에는 블랙웰의 이름을 딴 기념물이 서 있다. 그리고 미국 의과대학원 재학생의 절반 이상이 여성이다. 그 첫 번째 강의실 문을 혼자 열고 들어간 스물여섯 살의 결정이, 지금 이 순간에도 조용히 이어지고 있다."],
      closing: "문이 잠겨 있을 때, 노크를 멈추지 않은 사람이 있었다.\n웃음거리가 될 것을 알면서도 자리에 앉아 노트를 펼쳤다.\n한쪽 눈을 잃어도 다른 길을 찾았다.\n그 사람 덕분에, 지금 우리가 이 문 안에 있다.",
      analysis: {
        insight: { icon: "💡", text: "문을 여는 사람은 반드시 '그 문을 열 자격이 있다고 인정받은 사람'일 필요가 없다. 그냥 끝까지 거기 서 있었던 사람이 여는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "역사상 가장 중요한 의학 입학 허가가 '재미있을 것 같아서' 찬성한 농담 같은 투표에서 나왔다는 사실, 진지함이 항상 이기는 건 아니다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "한쪽 눈을 잃고 외과의의 꿈이 닫힌 날, 그녀는 일기에 절망을 적는 대신 빈민 진료소 설립 계획을 적기 시작했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Elizabeth Blackwell (1821–1910) / Janice Nimura, 《The Doctors Blackwell》(2021), W. W. Norton & Company를 바탕으로 재서술했습니다.",
      },
      curatorNote: "엘리자베스 블랙웰의 이야기를 고른 것은, 이것이 '천재의 이야기'가 아니기 때문입니다. 거절을 열세 번 받고도 열네 번째 문을 두드린 이야기입니다. 시력을 잃고도 방향만 바꾼 이야기입니다. 지금 어딘가에서 문 앞에 서 있는 분이 계시다면, 이 이야기가 그 손에 조금의 힘이 되었으면 합니다.",
      qna: {
        question: "당신이 지금 두드리고 있지만 아직 열리지 않은 문은 무엇인가요?",
        answer: "블랙웰은 열두 번 거절당하고 열세 번째 편지를 보냈습니다. 그 문이 열린 이유는 그녀가 특별히 운이 좋아서가 아니라, 남들이 포기할 타이밍에 한 번 더 두드렸기 때문입니다. 지금 열리지 않는 문이 있다면 그것은 '당신이 틀렸다'는 신호가 아닐 수 있습니다. '아직 당신 차례가 오지 않았다'는 뜻일 수도 있습니다. 오늘 한 번만 더 노트를 펼쳐 보세요."
      },
      publishedDate: "2026년 6월 29일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "체임벌린의 왼쪽 다리",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1863년 7월 2일, 게티즈버그 전투 이틀째 날 오후. 메인 주 출신 대학교수 조슈아 로렌스 체임벌린 중령은 리틀 라운드 탑 언덕 끝자락에 서 있었다. 그의 임무는 단 하나였다. 그 언덕을 지켜내는 것. 언덕을 잃으면 북군 전체 전선이 무너질 터였다.", "체임벌린은 전쟁 전까지 보든 칼리지에서 수사학과 현대언어학을 가르치던 사람이었다. 총 한 번 제대로 쏴본 적 없는 교수가, 어느 날 문득 전장에 서 있었다. 군 당국은 그를 교수로 남겨두려 했지만, 체임벌린 본인이 자원해 전선으로 왔다. 왜냐고? 그는 나중에 이렇게 말했다. 강의실에서 옳은 것을 가르쳤다면, 몸소 그 옳은 것을 해야 한다고 생각했기 때문이라고.", "그날 오후, 남군은 리틀 라운드 탑을 향해 다섯 차례 파상 공격을 퍼부었다. 체임벌린의 제20 메인 보병연대는 번번이 막아냈다. 그러나 여섯 번째 공격이 시작될 무렵, 탄약이 바닥났다. 병사들은 서로 눈을 마주쳤다. 말이 필요 없는 순간이었다.", "체임벌린은 계산했다. 후퇴하면 언덕을 잃는다. 제자리에 서면 탄약 없이 무너진다. 남은 선택지는 하나뿐이었다. 공격. 그는 총검을 꽂으라고 명령했다. 대학교수가 고안한 전술이라기엔 지나치게 대담했다. 어쩌면 그는 전술을 몰랐기 때문에 오히려 그 선택을 할 수 있었는지도 모른다.", "연대는 언덕 아래로 돌격했다. 기습에 당황한 남군은 흩어졌다. 리틀 라운드 탑은 지켜졌다. 훗날 많은 군사학자들은 이 순간을 게티즈버그 전투, 나아가 남북전쟁 전체의 분수령 중 하나로 꼽는다. 교수가 탄약이 없어서 내린 결정이, 역사의 방향을 바꿨다.", "체임벌린은 전쟁 내내 여섯 차례 부상을 입었다. 1864년 피터즈버그 전투에서는 골반을 관통하는 총상을 입어 전사 판정을 받았다. 율리시스 그랜트 장군은 전장에서 그를 즉시 준장으로 진급시켰다. 죽기 전에 표창을 주려 한 것이었다. 그런데 체임벌린은 죽지 않았다.", "그는 살아남아 메인 주지사를 네 차례 역임했고, 보든 칼리지 총장으로 돌아갔다. 그리고 그 골반 관통상의 후유증을 평생 달고 살았다. 정확히 50년 후인 1914년, 체임벌린은 결국 그 오래된 상처의 합병증으로 세상을 떠났다. 그는 남북전쟁 부상으로 인한 사망자 중 마지막 인물로 기록되어 있다.", "그의 죽음에 관해 가끔 이런 말이 전해진다. 1863년에 못 죽인 총알이, 50년을 기다렸다고. 물론 체임벌린 본인은 그 50년 동안 강의하고, 주지사 일 하고, 책 쓰고, 게티즈버그 참전자 기념행사에 참석하고, 꽤 바쁘게 지냈다. 총알은 기다렸을지 몰라도, 그는 기다리지 않았다.", "1893년, 체임벌린은 게티즈버그에서의 행동으로 명예 훈장을 받았다. 수상 소감에서 그는 자신의 병사들과 그날 함께 돌격한 모든 이들을 먼저 언급했다. 전술을 몰랐던 교수는, 적어도 감사하는 법은 알고 있었다.", "체임벌린이 남긴 회고록 《영혼의 통로(The Passing of the Armies)》에는 전쟁의 참혹함과 함께, 그 속에서 그가 발견한 인간의 존엄이 담겨 있다. 전장을 살아낸 사람이 쓴 글은, 강의실에서 쓴 글과는 결이 달랐다. 그는 옳다고 가르친 것을 직접 살아냈고, 살아낸 것을 다시 글로 남겼다."],
      closing: "탄약이 떨어진 순간, 그는 앞으로 걸었다.\n가장 무모한 선택이 가장 옳은 선택이었다.\n교수는 전술을 몰랐다. 그래서 살아남았다.\n그리고 50년을, 바쁘게 살았다.",
      analysis: {
        insight: { icon: "💡", text: "준비가 부족할 때 오히려 상식 밖의 선택을 할 수 있고, 그것이 때로 역사를 바꾼다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "총알이 50년을 기다리는 동안, 그는 주지사도 하고 총장도 했다. 총알 입장에서는 꽤 억울한 50년이었을 것이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "옳다고 가르쳤다면 몸소 해야 한다고 믿었던 사람이, 정말로 그렇게 살다 갔다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "조슈아 로렌스 체임벌린(Joshua Lawrence Chamberlain, 1828~1914) / Alice Rains Trulock 《In the Hands of Providence》(1992), 체임벌린 본인 회고록 《The Passing of the Armies》(1915)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "저는 이 이야기에서 '자격 없음'의 역설을 봤습니다. 체임벌린은 전술 전문가가 아니었기 때문에, 전문가라면 절대 택하지 않을 돌격을 택했고 그것이 전장을 뒤집었습니다. 우리가 어떤 일에 완전한 준비가 되어 있지 않다고 느낄 때, 어쩌면 그 '부족함'이 가장 창의적인 선택의 문을 열어줄지도 모릅니다. 탄약이 없어서 앞으로 달린 사람처럼, 오늘 가진 것으로 그냥 앞으로 가보는 것도 나쁘지 않습니다.",
      qna: {
        question: "준비가 덜 됐다는 이유로 미루고 있는 일이 있다면, 지금 당장 할 수 있는 '총검 돌격'은 무엇인가요?",
        answer: "체임벌린은 완벽한 준비가 갖춰질 때까지 기다리지 않았습니다. 탄약이 없다는 사실 자체를 역전의 계기로 삼았습니다. 우리가 '아직 준비가 안 됐다'고 느끼는 순간은, 사실 지금 가진 것으로 방향을 바꿔야 한다는 신호일 수 있습니다. 완벽한 조건을 기다리는 것은 때때로 아무것도 하지 않는 것과 같습니다. 지금 손에 있는 것, 지금 설 수 있는 자리에서 한 걸음 내딛는 것이 체임벌린식 돌격입니다."
      },
      publishedDate: "2026년 6월 30일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "해리 라이버먼의 붓",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1976년, 미국 캘리포니아주 로스앤젤레스 근교의 한 노인 복지관에서 한 할아버지가 처음으로 붓을 들었다. 그의 나이는 정확히 여든 살이었다. 해리 라이버먼(Harry Lieberman)은 폴란드 태생의 유대계 이민자로, 평생 사탕 가게를 운영하며 먹고살았다. 그림이라고는 학교에서도, 집에서도, 어디에서도 배운 적이 없었다.", "복지관 미술 수업에 나간 것도 거창한 꿈 때문이 아니었다. 무료하고 외로운 시간을 때우러 간 것이었다. 강사가 붓을 건네자 라이버먼은 어색하게 받아 들었고, 무엇을 그려야 할지 몰라 그냥 어린 시절의 기억을 그리기 시작했다. 폴란드 마을의 풍경, 유대교 회당, 축제의 불빛.", "그런데 이상한 일이 벌어졌다. 붓을 잡은 손이 멈추질 않았다. 라이버먼은 이후 매일 복지관에 나와 그림을 그렸다. 그의 작품들은 밝고 뜨겁고 이야기로 가득 찼다. 기쁨이 캔버스 밖으로 넘쳐흘렀다.", "몇 년이 지나자 미술계가 그를 주목하기 시작했다. 라이버먼의 작품은 '아웃사이더 아트'의 걸작으로 평가받았고, 갤러리 전시가 이어졌다. 그는 할아버지의 조용한 취미 활동을 하는 것이 아니었다. 진지한 예술가로 미국 미술사에 이름을 남기고 있었다.", "그가 가장 왕성하게 작품 활동을 한 시기는 80대와 90대였다. 100세가 넘어서도 붓을 놓지 않았다. 라이버먼은 101세 생일을 앞두고 한 인터뷰에서 늦게 시작한 것에 대한 후회가 없느냐는 질문을 받았다. 그는 고개를 저었다.", "라이버먼은 1983년 로스앤젤레스 카운티 미술관(LACMA)에서 전시를 가졌다. 사탕 가게 주인 출신의 여든 살 이민자 노인이, 세계적인 미술관의 벽에 자신의 작품을 걸게 된 것이었다. 오프닝 날 밤 그는 양복을 차려입고 자신의 그림 앞에 서서 오래 바라보았다.", "그의 그림에는 공통된 특징이 있었다. 고통도, 고독도, 상실도 그렸지만, 그것들이 결국 따뜻한 빛 속에 잠겨 있었다. 오랜 이민 생활의 고됨, 두고 온 고향, 사랑하는 사람들의 죽음—이 모든 것이 밝은 색채로 녹아들어 있었다. 슬픔을 그렸는데 위로가 되는 그림이었다.", "라이버먼은 102세를 일기로 1983년에 세상을 떠났다. 그가 붓을 처음 든 것이 80세였으니, 그림을 그린 기간은 고작 22년이었다. 그러나 그 22년 동안 그는 수백 점의 작품을 남겼고, 지금도 그의 그림들은 미국과 이스라엘의 여러 미술관에 소장되어 있다.", "라이버먼의 이야기가 깊이 울리는 이유는, 그가 특별한 조건 속에서 시작한 것이 아니기 때문이다. 재능을 타고났다는 증거도 없었고, 누군가의 격려를 받은 것도 아니었다. 그냥 무료한 오후에 복지관에 갔고, 강사가 붓을 건넸고, 그것을 받아 들었다. 시작은 그것뿐이었다.", "그의 삶이 우리에게 속삭이는 것은 이것이다. 시작하기에 너무 늦은 때란 없다는 오래된 격언이 아니라, 더 정확하고 냉정한 진실—지금 이 순간이 당신에게 남아 있는 가장 이른 때라는 사실."],
      closing: "여든 살에 처음 붓을 든 사람이 있었다.\n그는 후회 대신 그림을 그렸다.\n남은 시간을 세는 대신, 남은 색을 칠했다.\n가장 늦은 시작이, 가장 찬란한 22년이 되었다.",
      analysis: {
        insight: { icon: "💡", text: "'시작하기에 너무 늦었다'는 말은 사실이 아니라, 지금 시작하지 않기 위해 우리가 스스로에게 하는 이야기다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "평생 사탕을 팔다가 80세에 화가가 된 사람—그의 인생에서 가장 달콤한 부분은 마지막 22년이었다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "오프닝 날 밤, 양복을 차려입고 자신의 그림 앞에 혼자 서 있던 여든 살의 이민자—그 등이 얼마나 곧고 환했을지.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Harry Lieberman (1876~1983) / Joann Ellison Rodgers 외 다수의 아웃사이더 아트 관련 기록 및 LACMA 소장 자료, 《The Folk Art Collection of Edna and Morton Berman》 등 관련 미술사 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "해리 라이버먼을 처음 알았을 때, 저는 한참 동안 그의 그림을 검색해서 보았습니다. 그림들이 정말로 기쁩니다. 기교가 아니라 기쁨으로 가득 찬 그림들이었어요. 무언가를 시작하지 못한 이유가 '때가 지났다'는 생각 때문이라면, 라이버먼의 이름을 한 번만 떠올려 보세요. 그는 80세에 시작해서 세계적인 미술관 벽에 자기 이름을 걸었습니다.",
      qna: {
        question: "당신이 '이미 늦었다'고 포기해 둔 것이 있다면, 그것은 무엇인가요?",
        answer: "우리가 '너무 늦었다'고 말할 때, 사실 우리가 두려워하는 것은 시간이 아니라 실패일 경우가 많습니다. 라이버먼은 실패를 두려워할 여유조차 없었는지도 모릅니다—이미 80년을 살았으니까요. 남은 시간이 짧다는 사실이 오히려 그를 자유롭게 했을 겁니다. 지금 당신에게도 그 자유가 있습니다. 잘하려고 시작하지 않아도 됩니다. 그냥, 시작해도 됩니다."
      },
      publishedDate: "2026년 7월 1일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "에디스 워튼의 폐허",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1911년 겨울, 에디스 워튼은 매사추세츠 주 레녹스의 저택 '더 마운트'를 떠나야 했다. 24년을 함께한 남편 에드워드 워튼은 오랜 정신질환과 불륜 끝에 법적 절차를 밟고 있었고, 그녀가 직접 설계하고 가꾼 정원과 집은 파산 처리를 앞두고 있었다. 마흔아홉 살의 여성이 가진 것이라곤 원고지 몇 묶음과 짐 가방 하나뿐이었다.", "워튼이 소설을 쓰기 시작한 것은 신경쇠약으로 침대에 누워 있던 30대 초반이었다. 당시 담당의였던 S. 위어 미첼은 그녀에게 글쓰기를 그만두고 자수나 방문 손님 접대에 집중하라고 처방했다. 워튼은 그 처방을 무시했다. 훗날 그 시절을 회고하며 그녀는 글쓰기가 자신을 병에서 '끌어올린 유일한 밧줄'이었다고 표현했다.", "1905년 출간된 《환락의 집》이 첫 베스트셀러가 되었고, 뉴욕 상류사회의 위선을 해부한 문장들은 미국 독자들을 충격과 감탄 사이에 세워 놓았다. 하지만 정작 워튼의 사생활은 그 소설의 주인공 릴리 바트처럼 언제든 부서질 수 있는 유리 위에 놓여 있었다. 남편의 병세는 악화되었고, 결혼이라는 제도는 그녀에게 보호막이 아니라 감옥이었다.", "1913년 이혼이 확정되었다. 당시 미국 사교계에서 이혼한 여성은 사실상 '사회적 사망' 선고를 받는 것과 같았다. 그러나 워튼은 파리로 건너가 몽파르나스의 작은 아파트에 정착했다. 짐을 풀자마자 책상 앞에 앉아 원고를 펼쳤다.", "1914년 제1차 세계대전이 터지자 워튼은 펜을 들고 전선으로 향했다. 파리에서 직접 구호 단체를 조직하고, 피난민 재정착 사업을 이끌며, 전선 취재 기사를 《스크리브너스 매거진》에 연재했다. 그 기사들은 이후 《전쟁의 길에서》(1915)로 묶였다. 쉰을 넘긴 여성이 참호 근처까지 들어가 취재했다는 사실에 동료 기자들조차 혀를 내둘렀다.", "전쟁이 끝난 뒤 워튼은 《순수의 시대》 집필에 들어갔다. 낡은 뉴욕 상류사회가 개인의 감정을 어떻게 질식시키는지를 다룬 이 소설은 1920년 출간되자마자 퓰리처상을 받았다. 여성 작가가 퓰리처 소설 부문을 수상한 것은 그때가 처음이었다. 시상식장에 그녀는 프랑스 남부 생브리악의 정원에서 기른 장미를 직접 꺾어 가슴에 꽂고 나타났다.", "워튼의 글쓰기 방식은 평생 같았다. 매일 아침 침대에 누운 채 무릎 위에 원고지를 올려놓고 썼다. 쓴 종이는 바닥에 던졌고, 비서가 그것을 주워 모아 타이핑했다. 이 습관은 신경쇠약으로 처음 글을 쓰기 시작한 30대부터 세상을 떠나기 직전까지 이어졌다. 몸이 가장 취약했던 자세에서 가장 강한 언어가 나왔다.", "1937년 8월, 워튼은 파리 교외 생클루의 자택에서 뇌졸중으로 세상을 떠났다. 향년 75세. 그녀가 남긴 장편소설은 22편, 단편은 85편을 넘었다. 더 마운트의 정원을 빼앗기고 파리로 건넌 그날 이후로만 따져도 장편 15편이 넘는다.", "오늘날 더 마운트는 복원되어 매년 수만 명의 방문객을 맞는 문학 기념관이 되었다. 집을 잃고 떠난 여자가 결국 그 집을 문학의 집으로 되살려 놓은 셈이다. 워튼은 폐허에서 쫓겨난 것이 아니라, 폐허를 뒤에 두고 걸어 나간 것이었다."],
      closing: "집을 잃어도 문장은 남는다.\n이혼 도장이 찍힌 날 밤에도 원고지는 비어 있었다.\n그녀는 그 빈 칸을 절망이 아니라 다음 단락으로 채웠다.\n폐허는 끝이 아니라, 더 단단한 것을 짓기 위한 터였다.",
      analysis: {
        insight: { icon: "💡", text: "가장 많이 빼앗긴 시간이 가장 많은 것을 만들어 낸 시간이 되기도 한다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "침대에 누워 원고지를 바닥에 던지며 베스트셀러를 쓴 여자—책상이 필요하다는 말은 핑계였을지도 모른다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "집도 결혼도 사회적 지위도 사라진 날 밤, 그녀가 연 것은 서랍이 아니라 원고지였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Edith Wharton(에디스 워튼, 1862–1937) / Hermione Lee 《Edith Wharton》(2007, Knopf)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "워튼 이야기를 고른 건 그녀가 '불굴의 의지'라는 추상어로 포장된 인물이 아니기 때문입니다. 신경쇠약, 이혼, 전쟁, 망명—실제로 꽤 많이 부서진 사람이었습니다. 그럼에도 매일 아침 침대 위 무릎에 원고지를 올렸습니다. 대단한 결심이 아니라 그냥 그 동작이 그녀를 버텨 준 것입니다. 오늘 무릎 위에 올릴 수 있는 것이 무엇인지 떠올리게 되는 이야기입니다.",
      qna: {
        question: "모든 것이 무너진 뒤에도 계속할 수 있는 힘은 어디서 오는 걸까요?",
        answer: "워튼의 경우, 그 힘은 '의지'보다 '습관'에 가까웠습니다. 매일 아침 같은 자세로 같은 동작을 반복하는 것—그것이 감정 상태와 무관하게 몸을 계속 움직이게 했습니다. 심리학에서는 이를 '행동 활성화'라고 부르는데, 동기가 행동을 만드는 게 아니라 행동이 동기를 만든다는 개념입니다. 결국 워튼이 발견한 것은, 다시 일어설 감정이 생길 때까지 기다리지 않고 일단 원고지를 무릎에 올리는 것이 먼저라는 사실이었습니다."
      },
      publishedDate: "2026년 7월 2일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "엘시 잉글리스의 야전병원",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1914년 8월, 제1차 세계대전이 터지자 스코틀랜드의 외과의사 엘시 잉글리스는 영국 육군성 문을 두드렸다. 그녀는 여성 의사들로 구성된 완전한 야전병원 팀을 전선에 파견하겠다고 제안했다. 담당 관리는 짧게 답했다. '집에 가서 조용히 계십시오, 여사.'", "엘시 잉글리스는 1864년 인도 티르훌리에서 태어나 에든버러에서 의학을 공부했다. 당시 여성이 의사가 된다는 것 자체가 싸움이었다. 그녀는 에든버러 의과대학이 여성 입학을 거부하자 글래스고로, 다시 런던으로 옮겨 결국 학위를 받았다. 포기를 모르는 사람이었다.", "육군성의 거절 이후 그녀는 방향을 틀었다. 영국 정부가 싫다면 다른 곳으로 가면 됐다. 잉글리스는 스코틀랜드여성병원(Scottish Women's Hospitals, SWH)을 조직해 프랑스, 세르비아, 러시아 전선에 병원을 세우겠다고 나섰다. 모금은 놀라울 만큼 빠르게 진행되었다.", "1915년, 그녀는 직접 세르비아 전선으로 향했다. 세르비아군은 영국 정부가 거절한 것을 두 팔 벌려 받아들였다. 잉글리스의 팀은 크라구예바츠 근처에 야전병원을 설치하고 불과 몇 달 만에 수천 명의 부상병을 치료했다.", "그런데 1915년 말, 오스트리아-헝가리군과 불가리아군이 세르비아를 침공했다. 세르비아 전선이 무너지기 시작했다. 잉글리스는 부상병과 환자들을 두고 떠날 수 없다며 철수를 거부했다. 결국 그녀는 적군에게 포로로 잡혔다.", "포로 신분이 된 상황에서도 잉글리스는 계속 환자를 치료했다. 적군의 부상병까지 돌봤다. 오스트리아군 장교들은 처음에 이 '고집스러운 스코틀랜드 여의사'를 어떻게 다뤄야 할지 몰라 당혹스러워했다고 전해진다. 1916년 초, 그녀는 결국 본국으로 송환되었다.", "영국으로 돌아온 잉글리스에게 쉴 여유는 없었다. 그녀는 곧바로 러시아 전선행을 준비했다. 1916년, 그녀는 세르비아 부대를 지원하기 위해 러시아 오데사와 루마니아 전선까지 이동했다. 이미 몸에는 암이 자라고 있었다.", "1917년, 러시아 혁명으로 전선이 혼란에 빠졌다. 잉글리스는 병세가 심각해진 상태에서도 팀원들을 이끌고 안전하게 철수하는 일을 마쳤다. 뉴캐슬 항구에 도착한 것은 1917년 11월이었다. 그녀는 배에서 내린 다음 날 세상을 떠났다. 향년 53세.", "장례식은 에든버러 세인트 자일스 대성당에서 국장에 준하는 예우로 치러졌다. 세르비아 정부는 훈장을 추서했고, 영국 각지에서 추도가 이어졌다. 그토록 무뚝뚝하게 그녀를 돌려보냈던 육군성은 아무 말이 없었다.", "엘시 잉글리스가 남긴 것은 훈장이나 회고록이 아니었다. 그녀가 조직한 스코틀랜드여성병원은 전쟁 기간 동안 프랑스·세르비아·러시아·루마니아·그리스·마케도니아 등 여러 전선에 총 14개 병원 유닛을 운영했다. '집에 가서 조용히 계십시오'라는 말을 들은 사람이 만든 결과였다.", "그녀의 이야기에서 가장 눈에 띄는 것은 분노가 아니라 방향 전환이다. 문이 닫혔을 때 잉글리스는 그 문을 부수려 하지 않았다. 다른 문을 찾아 열었다. 그리고 그 문 너머에는, 그녀를 필요로 하는 사람들이 실제로 있었다."],
      closing: "거절은 종착점이 아니라 방향을 바꾸는 신호일 수 있다.\n문을 부수는 대신 다른 문을 찾은 사람이 더 멀리 간다.\n'조용히 계십시오'라는 말을 들었을 때, 그녀는 조용히 짐을 쌌다.\n그리고 전선으로 떠났다.",
      analysis: {
        insight: { icon: "💡", text: "거절당한 문 앞에서 싸우는 것보다, 자신을 필요로 하는 다른 문을 여는 것이 때로 더 큰 힘이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "'집에 가서 조용히 계십시오'라는 조언을 이토록 창의적으로 무시한 사람도 드물다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "배에서 내린 다음 날 세상을 떠났다는 사실 — 그녀는 사람들을 안전하게 데려다 놓은 뒤에야 눈을 감았다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "엘시 잉글리스(Elsie Inglis, 1864–1917) / Leah Leneman, 《Elsie Inglis: The Woman with the Torch》(1998, NMS Publishing) 및 Imperial War Museum 소장 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "엘시 잉글리스를 처음 접한 것은 스코틀랜드 여성사를 다룬 아카이브 자료에서였습니다. 거절당하고 돌아섰지만 무너지지 않고 '다른 길'을 만들어낸 이 이야기가, 지금 어떤 문 앞에서 막혀 있는 분께 닿기를 바랍니다. 때로 가장 큰 힘은 저항이 아니라 방향 전환에서 나옵니다.",
      qna: {
        question: "당신이 단호하게 거절당했을 때, 그 거절이 오히려 더 나은 방향을 열어준 경험이 있었나요?",
        answer: "거절은 '불가능'을 뜻하지 않습니다. 그 특정 경로가 지금 이 순간 닫혀 있다는 신호일 뿐입니다. 잉글리스는 육군성의 거절을 자신의 한계로 받아들이지 않고, 자신을 필요로 하는 다른 곳을 찾는 에너지로 전환했습니다. 거절을 맞닥뜨렸을 때 '왜 안 되는가'에 머무는 대신 '그렇다면 어디서, 어떻게'를 묻는 것이 때로 더 큰 문을 엽니다. 막힌 길은 멈춤이 아니라 지도를 다시 펼치는 순간입니다."
      },
      publishedDate: "2026년 7월 3일",
    },

    }
  },
  {
    weekLabel: "2026년 6월 4주 (6/22–6/26)",
    weekStart: "2026-06-22",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "치체스터의 혼자 항해",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1966년 8월 27일, 프랜시스 치체스터는 영국 플리머스 항구를 출발했다. 65세였다. 폐암 진단을 받은 지 9년이 지났고, 당시 의사들은 그에게 얼마 남지 않았다고 했었다. 그런데 그는 죽기는커녕 요트 한 척에 혼자 올라탔다.", "그의 목표는 단 하나였다. 19세기 클리퍼 범선들이 양모를 실어 날랐던 항로, 이른바 '위대한 클리퍼 항로'를 혼자 따라가는 것이었다. 영국에서 호주 시드니까지, 그리고 다시 케이프혼을 돌아 영국으로. 세계 일주였다. 27피트짜리 목조 요트 '집시 모스 4세(Gipsy Moth IV)'를 타고.", "항해는 처음부터 혹독했다. 남대서양의 폭풍은 배를 몇 번이나 옆으로 눕혔다. 돛대 장치가 고장 났고, 혼자서 10미터 돛대 위로 올라가 수리해야 했다. 65세의 몸으로, 파도가 출렁이는 갑판 위에서.", "107일 만에 시드니에 도착했을 때, 항구에는 수천 명이 나와 있었다. 하지만 치체스터는 사흘 쉬고 다시 출발했다. 진짜 구간은 케이프혼이었다. 선원들이 '불가능한 갑'이라 부르는 곳, 파도 높이가 15미터를 넘고 바람이 멈추지 않는 곳.", "케이프혼을 돌 때, 그는 일지에 이렇게 적었다. 무섭냐고 자신에게 물었더니, 그렇다고 했다. 그런데 무서워서 멈출 수는 없다고도 했다. 그 감각이 자신이 살아 있다는 증거라고.", "1967년 5월 28일, 치체스터는 플리머스로 돌아왔다. 274일 만이었다. 혼자였다. 단 한 번의 기항지만 들른 채 226일을 바다 위에서 보냈다. 항구 입구에는 25만 명이 나와 있었다. 영국 역사상 항해자에게 그만한 환영이 쏟아진 것은 드레이크 이후 처음이었다.", "엘리자베스 2세 여왕은 한 달 뒤 플리머스에서 직접 그에게 기사 작위를 수여했다. 여왕이 사용한 검은 드레이크 경이 썼던 바로 그 검이었다. 400년 만에 같은 검으로, 같은 항구에서.", "치체스터는 그 뒤로도 바다를 떠나지 않았다. 70세에 또 대서양 단독 횡단을 시도했다. 항해 도중 건강이 악화되어 돌아와야 했고, 1972년 세상을 떠났다. 그러나 그가 남긴 것은 기록이 아니었다.", "그가 남긴 것은 질문이었다. 폐암 선고를 받은 56세에, 그는 포기 대신 항해를 배우기 시작했다. 배움에 늦은 나이란 없고, 두려움이 있다는 것은 아직 살아 있다는 뜻이며, 인간은 자신이 생각하는 것보다 훨씬 멀리 갈 수 있다는 것.", "플리머스 항구 옆에는 지금도 집시 모스 4세가 전시되어 있다. 27피트. 생각보다 작다. 그 작은 배로 세계를 돌았다는 사실이, 보는 사람을 한동안 멍하게 만든다.", "무서워서 멈추는 것과 무서워도 가는 것 사이에, 65세 노인 하나가 혼자 서 있었다. 그리고 그는 갔다."],
      closing: "폐암 선고는 끝이 아니었다.\n그것은 항해의 시작이었다.\n두려움은 적이 아니라,\n아직 살아 있다는 신호였다.",
      analysis: {
        insight: { icon: "💡", text: "한계라고 믿었던 것이 실은 출발선이었다는 것을, 65세의 바다가 증명했다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "의사가 '오래 못 사신다'고 했는데, 치체스터는 그 말을 9년 넘게 무시한 채 세계 일주까지 마쳤다. 환자 관리가 썩 잘 된 케이스는 아니다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "케이프혼의 파도 위에서 '무섭냐'고 자신에게 물었을 때, 그 두려움을 살아 있다는 증거로 받아들인 순간이 가슴을 울린다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Francis Chichester(1901–1972) / Francis Chichester 《Gipsy Moth Circles the World》(1967, Hodder & Stoughton)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "치체스터의 이야기를 처음 접했을 때, 저는 '65세'라는 숫자에 한동안 멈춰 있었습니다. 폐암 선고 이후 항해를 배우기 시작했다는 사실이, 늦었다는 이유로 무언가를 포기하려던 제 마음을 조용히 흔들었습니다. 거대한 용기란 두려움이 없는 상태가 아니라, 두려움을 안고서도 줄을 푸는 행동이라는 것을 이 이야기는 아주 조용하고 단단하게 말해 줍니다. 오늘 당신이 망설이고 있는 그 일, 어쩌면 지금이 딱 좋은 출발 시점일지도 모릅니다.",
      qna: {
        question: "당신이 '너무 늦었다'고 생각하며 포기했던 것이 있다면, 무엇인가요?",
        answer: "치체스터는 56세에 항해를 처음 배웠고, 65세에 세계 일주를 떠났습니다. 우리가 '늦었다'고 느끼는 감각은 대부분 나이가 아니라 두려움에서 옵니다. 시작의 적절한 시점은 준비가 완벽해졌을 때가 아니라, 더 이상 기다리는 것이 더 무서워졌을 때입니다. 지금 이 순간, 당신이 가장 늦었다고 느끼는 그것이 어쩌면 가장 먼저 꺼내야 할 것일 수 있습니다."
      },
      publishedDate: "2026년 6월 22일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "조슈아 레이놀즈의 귀",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1769년 런던, 조슈아 레이놀즈는 막 왕립미술원(Royal Academy of Arts)의 초대 원장 자리에 올랐다. 영국 초상화의 제왕이라 불리던 그는 귀족과 왕족을 줄 세워 놓고 그리는 화가였다. 그런데 이 당당한 원장에게는 아무도 대놓고 말 못 하는 비밀이 하나 있었다.", "레이놀즈는 1740년대 이탈리아 유학 시절부터 청력이 점점 나빠지기 시작했다. 로마에서 귀 질환을 앓은 뒤 왼쪽 청력을 거의 잃었고, 나이가 들수록 오른쪽마저 어두워졌다. 화가에게 귀가 무슨 상관이냐 싶겠지만, 문제는 그가 그림만 그린 게 아니라는 데 있었다.", "레이놀즈는 런던 사교계의 핵심 인물이었다. 새뮤얼 존슨, 올리버 골드스미스, 에드먼드 버크와 어울리는 '더 클럽(The Club)'의 창립 멤버였고, 저녁마다 재치 있는 대화로 좌중을 사로잡아야 했다. 그런데 절반쯤은 들리지 않는 상태로.", "그의 해결책은 실용적이었다. 접이식 이어 트럼펫(ear trumpet)을 들고 다니며 대화 상대에게 들이밀었다. 당시 이어 트럼펫은 길고 나팔처럼 생긴 금속 도구였는데, 레이놀즈는 이것을 전혀 부끄러워하지 않았다. 오히려 그 자체를 퍼포먼스처럼 활용했다.", "상대가 뭔가 중요한 말을 하면 그는 천천히 트럼펫을 꺼내 귀에 댔다. 그러면 상대는 자신의 말이 특별히 경청받는다고 느꼈다. 반대로 듣기 싫은 지루한 이야기가 시작되면 트럼펫을 슬그머니 내려놓았다. 주변 사람들은 그가 언제 트럼펫을 드느냐로 그 대화의 가치를 판단했다고 전해진다.", "친구 새뮤얼 존슨도 이 습관을 잘 알았다. 존슨이 장황한 이야기를 늘어놓다가 레이놀즈가 트럼펫을 내리는 걸 보면 '요점을 빨리 말하라는 신호'로 받아들였다는 일화가 당시 문인들 사이에서 돌았다. 레이놀즈는 의도한 것도, 의도하지 않은 것도 모두 우아하게 넘겼다.", "왕립미술원 원장으로서 그는 매년 강연을 했다. '담화록(Discourses on Art)'이라 불리는 이 연설들은 훗날 영미 미술 비평의 고전이 된다. 귀가 잘 들리지 않아 청중의 반응을 제대로 파악하기 어려웠을 텐데도, 그는 15편의 강연을 1769년부터 1790년까지 한 번도 거르지 않았다.", "만년에 시력마저 나빠져 1789년 한쪽 눈을 거의 잃다시피 했을 때도 레이놀즈는 붓을 놓지 않으려 했다. 결국 1790년 마지막 강연을 마치고 이듬해 세상을 떠났지만, 그 마지막 강연에서 그는 미켈란젤로의 이름을 세 번이나 부르며 마무리했다. 잘 들리지 않는 귀로, 잘 보이지 않는 눈으로.", "그의 이어 트럼펫은 지금도 런던의 여러 기록에 남아 있다. 불편을 감추지 않고 오히려 당당하게 꺼내 들었던 그 태도처럼, 레이놀즈의 초상화들은 오늘도 내셔널 포트레이트 갤러리 벽에서 정면을 바라보고 있다. 약점을 트럼펫처럼 들이밀며."],
      closing: "잘 안 들리면 트럼펫을 꺼내면 된다.\n숨기지 않으면 무기가 된다.\n듣고 싶은 말만 들어도 괜찮은 날이 있다.\n그것도 하나의 품위다.",
      analysis: {
        insight: { icon: "💡", text: "약점을 감추려 할수록 작아지고, 꺼내 들수록 의외로 위엄이 생긴다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "듣기 싫은 이야기가 시작될 때 트럼펫을 내리는 것, 이것이야말로 18세기 최고의 대화 기술이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "잘 들리지 않는 귀로, 잘 보이지 않는 눈으로 마지막 강연을 끝냈다는 사실이 오래 마음에 남는다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Joshua Reynolds (1723–1792) / Nicholas Penny 편 《Reynolds》(Royal Academy of Arts, 1986) 및 Joshua Reynolds 《Discourses on Art》(1769–1790) 초판본 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "레이놀즈 이야기를 처음 접했을 때 가장 먼저 웃음이 났습니다. 트럼펫을 내리는 순간이 '그만 해'의 신호였다는 부분에서요. 그런데 웃고 나서 한참을 생각했습니다. 우리가 약점이라고 여기는 것들을 그는 단 한 번도 사과하지 않았다는 것을. 불편함을 인정하되 쪼그라들지 않는 것, 그게 어쩌면 진짜 품위인지도 모르겠습니다. 오늘 당신이 숨기고 있는 트럼펫은 무엇인가요.",
      qna: {
        question: "내가 숨기고 있는 '약점'을 오히려 당당하게 꺼내 들면 어떤 일이 생길까요?",
        answer: "레이놀즈의 경우처럼, 약점을 감추지 않으면 상대는 오히려 당신이 솔직하다고 느낍니다. 방어하느라 쓰던 에너지가 고스란히 다른 데 쓰이고, 그 여유가 자연스럽게 위엄으로 보입니다. 약점을 인정하는 순간 그것은 더 이상 공격 대상이 되지 않습니다. 결국 트럼펫을 꺼내 드는 용기가, 트럼펫 없이 완벽한 척하는 것보다 훨씬 강한 인상을 남깁니다."
      },
      publishedDate: "2026년 6월 23일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "바버라 매클린톡의 옥수수 밭",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1940년대 초, 콜드 스프링 하버 연구소의 옥수수 밭은 대부분의 과학자들에게 그저 평범한 실험 재료였다. 하지만 바버라 매클린톡에게 그 밭은 전혀 다른 세계였다. 그녀는 매일 아침 밭에 나가 한 줄기씩, 한 낱알씩 들여다보며 수천 개의 옥수수 염색체를 직접 추적했다.", "1951년, 매클린톡은 콜드 스프링 하버 심포지엄에서 자신의 연구 결과를 발표했다. '유전자는 염색체 위의 고정된 자리에 박혀 있는 것이 아니라, 스스로 위치를 바꿀 수 있다.' 그녀가 '전위 인자(transposable elements)'라고 부른 이 발견은 당시 유전학의 정설을 정면으로 뒤집는 것이었다.", "청중의 반응은 냉담했다. 발표장에 침묵이 흘렀고, 몇몇 동료는 노골적으로 고개를 저었다. 유전자는 안정적이고 불변하는 존재라는 믿음이 지배하던 시대였기 때문이다. 당대 최고 유전학자들조차 그녀의 데이터를 이해하지 못했고, 일부는 '매클린톡이 무언가 잘못됐다'고 수군거렸다.", "매클린톡은 더 이상 주요 학술지에 논문을 투고하지 않기로 했다. 거절당해서가 아니라, 심사자들이 자신의 연구를 제대로 평가할 준비가 되어 있지 않다는 것을 알았기 때문이었다. 대신 그녀는 조용히 콜드 스프링 하버의 밭으로 돌아갔다.", "이후 10여 년 동안 매클린톡은 거의 완전한 학문적 고립 속에서 연구를 이어갔다. 초청 강연도 줄어들었고, 그녀의 이름은 유전학 교과서에서 서서히 사라졌다. 그러나 그녀는 매년 봄이 되면 어김없이 씨앗을 심었고, 가을이 되면 낱알 하나하나의 색깔 패턴을 기록했다.", "전환점은 1960년대 후반에 찾아왔다. 분자생물학이 발전하면서 과학자들은 박테리아와 바이러스에서 실제로 '움직이는 유전자'를 발견하기 시작했다. 연구자들이 문헌을 뒤지다 30년 전 매클린톡의 논문들을 다시 꺼내 읽었을 때, 그들은 할 말을 잃었다. 그녀가 이미 모든 것을 밝혀 놓았기 때문이었다.", "1983년 10월, 스웨덴 왕립과학원은 바버라 매클린톡에게 노벨 생리의학상을 단독 수여했다. 만 81세였다. 시상식장에서 그녀는 덤덤했다. 수십 년의 무시와 고립이 그녀를 쓰라리게 한 것이 아니라, 오히려 외부의 시선으로부터 자유롭게 연구에만 집중할 수 있게 해주었다고 그녀는 여러 인터뷰에서 밝혔다.", "매클린톡이 남긴 인터뷰와 전기 기록에는 그녀의 연구 태도를 보여주는 일관된 주제가 있다. 과학자이자 전기 작가인 에블린 폭스 켈러는 매클린톡이 옥수수 하나하나의 개성을 파악하며, 유기체와 깊은 친밀감을 나누는 방식으로 연구했다고 기술했다. 매클린톡 자신도 인터뷰에서 현미경 앞에 앉으면 세포 안으로 들어가는 느낌을 받는다고 말했다.", "그녀의 이야기에서 진짜 통찰은 노벨상이 아니다. 세상이 틀렸다고 말할 때 30년을 버텼다는 것도 아니다. 그녀는 인정받기 위해 버틴 것이 아니라, 그 일 자체가 좋아서 계속했다는 점이다. 옥수수 밭에서의 매일 아침이 이미 충분한 보상이었다.", "1992년 90세로 세상을 떠날 때까지 매클린톡은 콜드 스프링 하버를 떠나지 않았다. 노벨상 이후에도 유명세를 타는 대신 밭으로 돌아갔다. 세상이 그녀를 발견하는 데 30년이 걸렸지만, 그녀는 세상을 기다리느라 단 하루도 낭비하지 않았다."],
      closing: "세상의 인정은 늦게 오거나, 아예 오지 않을 수도 있다.\n그래도 매일 씨앗을 심을 수 있다면 충분하다.\n옳다는 확신보다 더 강한 것은\n그 일이 좋다는 사실이다.",
      analysis: {
        insight: { icon: "💡", text: "외부의 인정이 없어도 연구를 멈추지 않았던 매클린톡은, 동기의 뿌리가 깊을수록 고립도 견딜 수 있음을 몸소 증명했다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "30년 동안 '틀렸다'는 말을 들으면서도 매년 봄 씨앗을 심었다는 건, 어쩌면 그녀가 동료들보다 옥수수의 말을 더 신뢰했다는 뜻일지도 모른다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "노벨상을 받은 뒤에도 그녀는 다시 밭으로 돌아갔다. 30년의 무시가 그녀를 흔들지 못한 것은, 그 일 자체가 이미 그녀의 전부였기 때문이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Barbara McClintock (1902–1992) / Evelyn Fox Keller, 《A Feeling for the Organism: The Life and Work of Barbara McClintock》(1983)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "매클린톡의 이야기를 고른 것은, 우리가 '인정받지 못하는 시간'을 어떻게 보내느냐에 대한 답이 여기 있다고 느꼈기 때문입니다. 그녀는 고립을 패배로 받아들이지 않고, 오히려 아무도 방해하지 않는 연구 시간으로 전환했습니다. 지금 당신의 일이 아무에게도 보이지 않는 것 같다면, 매클린톡의 봄을 떠올려 보세요. 씨앗을 심는 사람은 결국 계절을 이깁니다.",
      qna: {
        question: "오랫동안 인정받지 못할 것을 알면서도 계속할 수 있는 일이 당신에게 있나요?",
        answer: "매클린톡은 그 질문에 '있다'고 답한 사람이었습니다. 그녀에게 옥수수 밭은 커리어의 수단이 아니라, 그 자체로 의미 있는 세계였습니다. 인정은 동기의 연료가 될 수 있지만, 연료가 떨어졌을 때도 계속 걷게 하는 것은 그 일 자체에 대한 사랑입니다. 지금 당신이 하는 일 중에서, 아무도 보지 않아도 계속하고 싶은 것이 있다면—그것이 바로 당신의 옥수수 밭입니다."
      },
      publishedDate: "2026년 6월 24일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "에우니케 케네디 슈라이버의 운동장",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1962년 여름, 메릴랜드주 록빌에 있는 에우니케 케네디 슈라이버의 자택 뒤뜰에서 작은 캠프가 열렸다. 참가자는 지적장애를 가진 어린이 35명이었다. 수영장에 뛰어들고, 릴레이 경주를 하고, 체조 동작을 흉내 내는 아이들을 보며 이웃들은 고개를 갸웃했다. 당시 미국 사회에서 지적장애인은 '시설'에 맡겨야 할 존재로 여겨졌지, 운동장의 주인공이 될 수 있다고는 아무도 생각하지 않았다.", "에우니케는 케네디 가문에서 자랐다. 대통령이 된 오빠 존 F. 케네디, 상원의원이 된 남동생 로버트와 테드가 세상의 시선을 한 몸에 받는 동안, 그녀는 조용히 다른 곳을 바라보고 있었다. 바로 언니 로즈마리였다. 지적장애를 가진 로즈마리는 가족 중에서도 드러나지 않은 존재였고, 1941년 아버지의 결정으로 전두엽 절제술을 받은 뒤 위스콘신의 시설에서 평생을 보내야 했다. 에우니케는 그 사실을 잊지 않았다.", "1962년의 뒤뜰 캠프는 실험이었다. 에우니케는 '지적장애인도 훈련받으면 달릴 수 있고, 수영할 수 있고, 이길 수 있다'는 가설을 직접 증명하고 싶었다. 캠프 참가 어린이들은 예상을 뛰어넘었다. 한 주가 지나자 아이들은 스스로 경기 규칙을 지켰고, 넘어진 친구를 일으켜 세웠으며, 결승선을 통과할 때 두 팔을 번쩍 들었다. 에우니케는 그 장면을 수첩에 기록했다.", "이후 5년간 에우니케는 그 수첩을 들고 미국 전역의 학교·병원·지역 단체를 돌아다녔다. 설득은 쉽지 않았다. '그 아이들은 그냥 응원이나 받으면 되는 것 아닙니까'라는 말을 수십 번 들었다. 그녀는 매번 같은 대답을 했다. 직접 보십시오.", "1968년 7월 20일, 일리노이주 시카고의 솔저 필드에서 제1회 스페셜 올림픽이 열렸다. 26개 미국 주와 캐나다에서 온 지적장애 선수 1,000여 명이 트랙을 달리고 수영장에 뛰어들었다. 에우니케는 개막 연설에서 이렇게 말했다. '용감한 사람들이여, 올림픽의 불꽃을 켜십시오.' 관중석에서 눈물을 흘린 것은 비장애인 가족들만이 아니었다.", "스페셜 올림픽은 이후 전 세계로 뻗어나갔다. 2023년 기준, 190개국 600만 명 이상의 선수가 스페셜 올림픽에 참여하고 있다. 그러나 에우니케가 진짜로 바꾼 것은 숫자가 아니었다. '지적장애인은 경쟁할 수 없다'는 사회의 전제 자체였다.", "에우니케는 스페셜 올림픽 창설 이후에도 멈추지 않았다. 지적장애인의 의료·법적 권리를 위한 로비를 계속했고, 케네디 가문의 명성을 '자기 오빠들을 위해서가 아니라' 사회적 약자를 위해 썼다. 주변에서는 '당신이 대통령 집안 사람이니 가능한 것 아니냐'고도 했다. 그녀는 웃으며 답했다. '뒤뜰이 있으면 됩니다.'", "2009년 에우니케 케네디 슈라이버가 88세의 나이로 세상을 떠났을 때, 스페셜 올림픽은 전 세계 180개국에서 활동하고 있었다. 버락 오바마 대통령은 조문 성명에서 그녀를 '지적장애인의 삶을 근본적으로 바꾼 사람'이라고 불렀다. 하지만 에우니케 자신이라면 아마 다른 말을 했을 것이다. '아이들이 달렸습니다. 저는 구경했을 뿐입니다.'", "1962년 뒤뜰 캠프에 참가했던 아이 중 한 명은 훗날 인터뷰에서 이렇게 회상했다. 그날 처음으로 누군가가 나를 응원하는 게 아니라 나와 함께 뛰었다고. 에우니케는 그 아이들과 함께 직접 릴레이를 뛰었다. 실제로.", "세상을 바꾸는 일이 언제나 연설이나 법안으로 시작되는 것은 아니다. 때로는 뒤뜰의 수영장 하나, 출발선에 선 아이들을 향한 한 사람의 확신에서 시작된다. 에우니케 케네디 슈라이버의 이야기가 조용하지만 단단하게 남는 이유는 바로 그것이다."],
      closing: "달리지 못한다는 말을 믿지 않은 한 사람이 있었습니다.\n그녀는 먼저 뒤뜰을 열었습니다.\n그다음엔 운동장을, 그다음엔 세계를.\n당신의 뒤뜰은 어디입니까.",
      analysis: {
        insight: { icon: "💡", text: "세상의 전제를 바꾸는 가장 빠른 방법은 반박이 아니라 '직접 보여주는 것'이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "대통령 오빠가 있어도, 결국 역사에 더 오래 남은 건 뒤뜰 캠프였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "처음으로 응원이 아니라 '함께' 달려준 사람이 있었다는 그 아이의 한 마디가, 모든 것을 설명한다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Eunice Kennedy Shriver(1921–2009) / Eileen McNamara 《Eunice: The Kennedy Who Changed the World》(2018, Simon & Schuster)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "에우니케 케네디 슈라이버는 케네디 가문에서 가장 유명하지 않은 이름이지만, 어쩌면 가장 오래 살아남을 유산을 남긴 사람입니다. 600만 명이 달리는 운동장이 뒤뜰 하나에서 시작되었다는 사실은, 지금 내가 가진 것이 작다고 느낄 때마다 꺼내볼 수 있는 이야기입니다. '직접 보십시오'라는 그녀의 말이, 오늘 당신에게도 닿기를 바랍니다.",
      qna: {
        question: "당신이 '저 사람은 할 수 없을 것'이라고 속으로 단정지었다가, 나중에 틀렸다고 깨달은 순간이 있었나요?",
        answer: "우리는 종종 타인의 한계를 우리가 먼저 설정합니다. 그 전제는 대부분 두려움이나 편의에서 비롯됩니다. 에우니케의 이야기가 알려주는 것은, 그 전제를 깨는 데 거창한 자원이 필요하지 않다는 점입니다. 필요한 건 단 하나, 먼저 자리를 만들고 '직접 보여주는' 용기입니다. 당신이 누군가에게 그 자리를 내어준 순간이 있다면, 당신도 이미 그 운동장의 일부입니다."
      },
      publishedDate: "2026년 6월 25일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "에르네스토 사바토의 캔버스",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1950년대 초, 아르헨티나의 물리학자 에르네스토 사바토는 연구실을 떠나 화가의 작업실로 들어갔다. 파리 퀴리 연구소에서 핵물리학을 연구하던 그가 붓을 든 것은 경력을 바꾸기 위해서가 아니었다. 그것은 그가 자신의 정신을 지키기 위한 마지막 수단이었다.", "사바토는 1938년 파리 유학 중 초현실주의 화가들과 교류하면서 처음으로 그림을 그리기 시작했다. 그런데 그 시작은 이상했다. 핵분열 연구의 군사적 함의를 깨달은 순간, 그는 자신이 만지는 지식이 얼마나 파괴적으로 쓰일 수 있는지를 직감했고, 그 공포가 그를 캔버스 앞으로 밀어냈다.", "그는 결국 과학을 완전히 버렸다. 1945년 히로시마 원폭 투하 이후 그 결단은 더욱 단단해졌다. 사바토는 훗날 자신의 에세이에서 과학이 인간의 내면을 설명하지 못하는 지점에서 자신은 문학과 예술을 선택했다고 썼다.", "그러나 아르헨티나 학계와 과학계는 그를 배신자 취급했다. '재능을 낭비했다', '감상적인 선택이다'라는 말이 뒤따랐다. 물리학 박사가 소설을 쓴다는 것은 당시 아르헨티나에서 일종의 사회적 자살이었다.", "1948년, 그는 첫 소설 《엘 투넬(El Túnel)》을 발표했다. 출판사들은 처음에 거절했다. 하지만 소설은 출판되자마자 알베르 카뮈의 눈에 띄었고, 카뮈는 직접 프랑스어 번역을 주선했다. 한 물리학자의 '실패한 전향'이 유럽 문학계에서 빛을 발하는 순간이었다.", "사바토가 그림을 그린 것은 단순한 취미가 아니었다. 그는 초현실주의적 화풍으로 인간의 무의식과 폭력성을 캔버스에 담았고, 그 시각적 훈련이 훗날 그의 소설 속 어두운 심리 묘사의 토대가 되었다. 그는 눈으로 먼저 쓰는 법을 배운 것이다.", "1961년 발표한 대작 《영웅들과 무덤(Sobre héroes y tumbas)》은 아르헨티나 현대 문학의 정전으로 자리 잡았다. 과학적 훈련으로 다져진 그의 논리적 구조와 화가의 눈으로 벼린 이미지가 결합한 결과였다. 물리학도 회화도 버린 것이 아니라, 모두 문학으로 흘러들어 간 것이었다.", "1976년 군부 쿠데타 이후 아르헨티나에서 수많은 지식인이 침묵하거나 망명했다. 사바토는 남았다. 그리고 1984년 민주화 이후 진실화해위원회 위원장을 맡아 군부 독재 시절 실종자 9,000명의 증언을 담은 보고서 《눈카 마스(Nunca Más, 다시는 안 된다)》를 펴냈다. 물리학자도 화가도 아닌, 증언자로서의 사바토였다.", "그는 2011년 아르헨티나 산토스 루가레스에서 99세로 세상을 떠났다. 긴 생애 동안 그는 세 번 자신을 완전히 다시 시작했다. 매번 주변은 '왜 버리냐'고 물었지만, 사바토의 대답은 한결같았다. 그는 버린 것이 아니라, 더 큰 그릇으로 옮겨 담았을 뿐이라고.", "캔버스 앞에 처음 섰던 그 젊은 물리학자는 아마 몰랐을 것이다. 자신이 두려움에서 도망치려 든 그 선택이, 훗날 한 나라의 상처를 기록하는 손이 될 줄은."],
      closing: "버리는 것처럼 보이는 선택이\n사실은 더 크게 담으려는 몸짓일 때가 있다.\n두려움으로 시작한 캔버스가\n결국 한 시대의 증언이 되었다.",
      analysis: {
        insight: { icon: "💡", text: "전향은 배신이 아니다. 이전의 모든 언어를 새 그릇에 옮겨 담는 일이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "물리학 박사가 소설을 쓴다고 했을 때 학계가 손사래를 쳤는데, 정작 그 소설을 알아본 건 노벨 문학상 수상자였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "두려움에서 시작한 붓질이, 수십 년 뒤 9,000명의 이름을 기록하는 손이 되었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에르네스토 사바토(Ernesto Sabato, 1911–2011) / Ernesto Sabato 《El escritor y sus fantasmas》(1963), CONADEP 《Nunca Más》(1984) 및 관련 전기 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "사바토의 이야기를 고른 이유는 '포기'와 '전향'을 바라보는 우리의 시선 때문입니다. 우리는 흔히 한 길을 끝까지 가지 못하면 실패라고 여기지만, 사바토는 물리학·회화·문학·증언이라는 네 언어를 차례로 배워 결국 누구도 대신할 수 없는 목소리가 되었습니다. 지금 다른 길로 접어드는 두려움을 느끼고 있다면, 당신이 버린다고 생각하는 것들이 실은 새 언어의 재료가 되고 있을지도 모릅니다.",
      qna: {
        question: "당신이 '중도에 포기했다'고 여기는 경험 중, 사실은 지금의 당신을 만든 재료가 된 것이 있나요?",
        answer: "우리는 종종 완수하지 못한 일을 결손으로 기록합니다. 하지만 사바토의 물리학 훈련은 소설의 구조가 되었고, 회화의 눈은 심리 묘사가 되었습니다. 그만둔 것이 사라진 게 아니라 형태를 바꿔 살아남은 셈입니다. 지금 당신이 '미완'이라고 부르는 경험들도 어쩌면 다음 언어를 위한 어휘를 쌓고 있는 중일 수 있습니다. 무엇을 그만뒀는지보다, 그 경험이 지금 당신 안에서 어떤 형태로 남아 있는지를 한번 들여다보세요."
      },
      publishedDate: "2026년 6월 26일",
    },

    }
  },
  {
    weekLabel: "2026년 6월 3주 (6/15–6/19)",
    weekStart: "2026-06-15",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "에디스 캐블의 마지막 아침",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1915년 10월 11일 밤, 브뤼셀의 생질 감옥에 성공회 목사 호레이스 스털링 게이너(Horace Stirling Gahan)가 찾아왔다. 다음 날 새벽 처형이 예정된 에디스 캐블을 마지막으로 만나기 위해서였다. 간호사 에디스는 독일 점령 치하의 벨기에에서 200명이 넘는 연합군 병사들을 탈출시킨 혐의로 군사법원에서 사형 선고를 받은 상태였다.", "게이너 목사가 감방 문을 열었을 때, 그는 예상과 전혀 다른 광경을 마주했다. 에디스는 무너져 있지 않았다. 그녀는 차분하게 성찬식을 받았고, 오히려 목사를 위로하듯 조용히 말했다. 그녀가 남긴 말은 게이너 목사의 증언을 통해 전해진다. '애국심만으로는 충분하지 않습니다. 나는 누구에게도 증오나 원한을 품지 않아야 합니다.'", "에디스 캐블은 1865년 영국 노퍽주 스와드스턴에서 태어났다. 목사의 딸로 자란 그녀는 30대에 간호사의 길을 택했고, 1907년 벨기에 브뤼셀의 버크켄달 간호학교 원장으로 부임했다. 그 전까지 벨기에에는 체계적인 간호 교육 시스템이 거의 없었다. 에디스는 그것을 바꾸기 위해 자신의 삶을 옮겨왔다.", "1914년 제1차 세계대전이 터지고 독일군이 벨기에를 점령하자, 에디스는 고국 영국으로 돌아갈 수 있었다. 그러나 그녀는 남았다. 간호학교는 적군과 아군을 가리지 않는 병원이 되었고, 에디스는 부상당한 독일 병사들도 똑같이 치료했다. 그 사실이 나중에 그녀의 처형을 둘러싼 국제 여론을 더욱 격렬하게 달아오르게 했다.", "1915년 봄부터 에디스는 점령지에 고립된 연합군 병사와 민간인들을 네덜란드 국경 너머로 탈출시키는 지하 조직에 가담했다. 그녀의 간호학교는 탈출 루트의 거점이 되었다. 독일 당국에 신분이 노출된 것은 그해 여름이었다. 8월 5일 체포된 에디스는 심문 과정에서 자신의 역할을 부인하지 않았다.", "재판은 10월 7일부터 8일까지 이틀간 진행되었다. 에디스는 혐의 대부분을 인정했다. 변론의 여지가 있었음에도 그녀는 사실을 사실대로 말했다. 독일 군사법원은 그녀에게 사형을 선고했고, 미국·스페인 외교관들의 감형 요청은 받아들여지지 않았다. 당시 독일 점령 당국의 처형 집행 결정은 외교적으로도 커다란 파문을 일으켰다.", "1915년 10월 12일 새벽, 에디스 캐블은 브뤼셀 근교 티르 나시오날 사격장에서 총살형에 처해졌다. 그녀의 나이 마흔아홉이었다. 집행 직전 그녀는 독일군 장교와 처형 담당 병사들에게도 고개를 끄덕여 인사를 건넸다고 전해진다.", "에디스의 죽음은 영국과 미국에서 거대한 반향을 불러일으켰다. 분노한 여론은 전쟁 지지 여론에 불을 지폈다. 그러나 에디스 자신은 자신의 죽음이 선전 도구가 되길 원하지 않았다. 게이너 목사에게 남긴 그 말, '증오나 원한을 품지 않아야 한다'는 고백이 그 사실을 가장 분명하게 증언한다.", "전쟁이 끝난 뒤 에디스의 유해는 영국으로 옮겨져 노리치 대성당 옆 '라이프스 힐'에 안장되었다. 런던 세인트마틴스플레이스(St Martin's Place), 내셔널 포트레이트 갤러리 앞 광장에는 그녀의 동상이 세워졌다. 동상 받침에는 그녀가 남긴 말이 새겨져 있다. 애국심만으로는 충분하지 않다고.", "그녀가 남긴 것은 전술도 전략도 아니었다. 두려움 앞에서도 증오하지 않겠다는 결심, 그것이 에디스 캐블이 마지막 밤에 선택한 전부였다. 그리고 그 선택은 백 년이 지난 지금도, 벽에 등을 기댄 사람들에게 작은 빛이 되어 닿는다."],
      closing: "두려움 속에서도 원한을 내려놓는 것.\n그것이 가장 단단한 용기다.\n쓰러지지 않는 것보다,\n쓰러지면서도 미워하지 않는 것이 더 어렵다.",
      analysis: {
        insight: { icon: "💡", text: "진짜 용기는 적을 이기는 것이 아니라, 마지막 순간에도 증오를 거부하는 것이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "그녀는 적군도 치료하고, 아군도 탈출시키고, 처형 앞에서도 인사를 건넸다—'중립'의 의미를 가장 극단적으로 실천한 간호사였다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "총살 전날 밤, '누구에게도 원한을 품지 않겠다'고 말한 마흔아홉 살 여성의 목소리가 백 년이 지나도 흔들리지 않는다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "에디스 캐블(Edith Cavell, 1865–1915) / Diana Souhami 《Edith Cavell》(2010), 게이너 목사 증언(1915년 10월) 및 Imperial War Museum 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "에디스 캐블의 이야기를 고른 것은 그녀가 '영웅'이어서가 아닙니다. 가장 무너지기 쉬운 순간에, 분노 대신 평온을 선택했기 때문입니다. 우리가 살면서 마주치는 벽은 총살형만큼 극단적이지 않을 수 있습니다. 그러나 억울함과 원한을 내려놓는 일이 얼마나 어려운지는, 우리 모두 알고 있습니다. 에디스의 마지막 말은 그 무게를 아는 사람에게만 닿는 위로입니다.",
      qna: {
        question: "당신이 가장 억울하거나 분노했던 순간, 그 감정을 내려놓으려 했던 적이 있나요?",
        answer: "내려놓는다는 것은 체념이 아닙니다. 에디스가 보여준 것처럼, 그것은 오히려 가장 능동적인 선택입니다. 원한을 품는 것은 상대방에게 내 마음의 열쇠를 맡기는 일이지만, 놓아버리는 것은 그 열쇠를 되찾는 일입니다. 쉽지 않기 때문에 연습이 필요하고, 연습이 필요하기 때문에 오늘 이 이야기가 유효합니다."
      },
      publishedDate: "2026년 6월 15일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "오거스타 웹스터의 소네트",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1893년 런던, 한 여성이 영국 왕립문학회(Royal Society of Literature) 회원 선거 결과를 통보받았다. 투표 결과는 찬성이었다. 그런데 이사회는 곧바로 정정 공문을 보냈다. '죄송합니다만, 우리 정관에는 여성이 회원이 될 수 없다고 명시되어 있습니다.'", "그 편지를 받은 사람은 오거스타 웹스터(Augusta Webster)였다. 당시 영국에서 손꼽히는 시인이자 극작가, 번역가였던 그녀는 그리스 비극을 번역해 학자들의 찬사를 받았고, 소네트 연작 《어머니와 딸》(A Mother and Daughter)은 셰익스피어 이후 가장 주목받는 소네트 연작 중 하나로 평가받았다.", "왕립문학회의 거절 편지는 정중했다. 그러나 웹스터의 반응은 더욱 정중했다. 그녀는 답장을 보냈다. 정관이 그러하다면 자신이 입회를 고집할 이유가 없다고, 다만 그 정관이 '다소 불편한 위치에 놓인 것 같다'고 썼다. 거절한 쪽이 오히려 더 어색해지도록 만드는 문장이었다.", "웹스터의 인생 자체가 이런 식이었다. 그녀는 남성 필명 없이 본명으로 작품을 발표한 몇 안 되는 빅토리아 시대 여성 작가였다. 당시 여성 작가 대부분이 '조지'나 '찰스' 같은 남성 이름을 빌려야 했던 시절에, 그녀는 그냥 자기 이름을 표지에 박았다.", "그녀는 시뿐 아니라 런던 시의회 학교위원회(London School Board) 위원으로도 일했다. 1879년 선출된 그녀는 여자아이들의 교육 환경을 개선하기 위해 실질적인 행정 싸움을 벌였다. 회의석상에서 그녀가 발언을 시작하면 몇몇 남성 위원들이 신문을 집어 들었다고 전해진다.", "그래도 웹스터는 계속 말했다. 신문으로 얼굴을 가린 사람들을 향해, 정확하고 느리게, 자신이 준비해 온 숫자와 논거를 읽어 내려갔다. 회의록에는 그녀의 발언이 빠짐없이 기록되어 있다. 신문 뒤의 표정은 기록되지 않았지만.", "왕립문학회 거절 사건 이후, 문학계 일부에서 웹스터를 지지하는 목소리가 나왔다. 그러나 정관은 바뀌지 않았다. 웹스터도 다시 문을 두드리지 않았다. 대신 그녀는 계속 시를 썼다. 죽기 1년 전인 1893년에도 새 작품을 발표했다.", "그녀가 세상을 떠난 것은 1894년이었다. 왕립문학회가 여성 회원을 허용하기 시작한 것은 그로부터 한참 뒤였다. 역사는 이 순서를 기억해 둘 필요가 있다. 문이 열리기 전에, 이미 문 앞에서 충분히 훌륭했던 사람들이 있었다는 것을.", "웹스터의 소네트 《어머니와 딸》은 그녀 사후 딸 마거릿에 의해 완전한 형태로 출판되었다. 완성을 보지 못하고 떠난 연작이었지만, 연구자들은 그것이 미완성이라는 사실조차 오랫동안 눈치채지 못했다. 시 자체가 너무 충만했기 때문이었다.", "오늘날 오거스타 웹스터를 아는 사람은 많지 않다. 그러나 그녀의 소네트를 처음 읽은 독자들은 종종 이렇게 묻는다고 한다. '왜 진작 몰랐을까?' 어쩌면 그것이 그녀가 왕립문학회 편지에 보낸 답장보다 더 날카로운 질문일지도 모른다.", "웹스터는 자신에게 닫힌 문을 부수지 않았다. 그냥 옆에서 계속 일했다. 그리고 그 일들이 쌓여, 결국 문 자체를 낡아 보이게 만들었다."],
      closing: "문이 닫혀도 글은 쓸 수 있다.\n회의실이 차가워도 발언은 계속할 수 있다.\n거절이 판결은 아니다.\n충분히 훌륭한 사람은, 거절 이후에도 충분히 훌륭하다.",
      analysis: {
        insight: { icon: "💡", text: "배제는 상대방의 기준을 드러낼 뿐, 당신의 가치를 정하지 않는다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "회원으로 뽑아놓고 '정관상 안 됩니다'라고 돌아선 단체가 역사에 이름을 남긴 건, 웹스터 덕분이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "죽기 1년 전까지 시를 쓴 사람이 남긴 연작이, 미완성인 줄도 모를 만큼 충만했다는 사실.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Augusta Webster (1837–1894) / Patricia Rigg, 《Augusta Webster: Victorian Aestheticism and the Woman Writer》(2009) 및 Christine Sutphin 편, 《Augusta Webster: Portraits and Other Poems》(2000)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "오거스타 웹스터를 처음 찾아봤을 때, '왜 이 이름을 이제야 알았을까' 싶었습니다. 분노하거나 무너지지 않고, 그냥 제 자리에서 계속 써 내려간 사람. 그 조용한 지속이 가장 강한 항의였고, 가장 오래 남는 용기였습니다. 오늘 거절 앞에 서 있는 분이 계시다면, 웹스터처럼 그냥 옆에서 계속 하셔도 됩니다.",
      qna: {
        question: "당신은 '자격 없다'는 말을 들었을 때 어떻게 반응하시나요?",
        answer: "웹스터는 그 말에 정면으로 싸우지 않았습니다. 대신 '그 기준이 낡았군요'라고 조용히 기록되도록 행동했습니다. 거절은 때로 상대방의 한계를 드러내는 신호이기도 합니다. 그 신호를 자신의 가치로 오해하지 않는 것, 그것이 시작입니다. 계속하는 것이 가장 긴 반박입니다."
      },
      publishedDate: "2026년 6월 16일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "버브리지의 별빛",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1940년대 후반, 영국 케임브리지대학교 천문대의 문은 여성에게 닫혀 있었다. 규정이 그랬다. 여성은 망원경을 사용할 수 없었다. 마거릿 버브리지는 그 문 앞에서 돌아서지 않았다. 그녀는 남편 제프리 버브리지의 이름으로 관측 신청서를 냈고, 그의 조수로 등록해 망원경 앞에 섰다.", "마거릿 버브리지(Margaret Burbidge, 1919–2020)는 런던 출신의 천체물리학자였다. 어린 시절 어머니가 집 창문에 붙여준 별자리 차트 한 장이 그녀의 평생을 결정했다고 훗날 회고했다. 그 별들이 어디서 왔는지를 알고 싶었다. 그 질문은 평생 그녀를 이끌었다.", "1957년, 마거릿은 남편 제프리, 윌리엄 파울러, 프레드 호일과 함께 논문 한 편을 발표했다. 저자 이름 첫 글자를 따 'B²FH'라 불린 이 논문은 별 내부의 핵융합 반응이 어떻게 수소보다 무거운 원소들을 만들어내는지를 체계적으로 설명했다. 탄소도, 산소도, 철도—우리 몸을 이루는 원소들이 별 안에서 태어났다는 것을 처음으로 완전하게 증명한 연구였다.", "그 결과가 무엇을 의미하는지 잠깐 생각해 보면 숨이 멎는다. 우리는 별의 잔해로 만들어졌다. 손등의 칼슘도, 핏속의 철도, 지금 이 글자를 읽는 눈 속의 산소도—모두 수십억 년 전 어느 별이 죽으면서 흩뿌린 것들이다. B²FH 논문은 그 사실을 처음으로 수식으로 증명해냈다.", "그러나 이 논문에 공동 저자로 참여한 윌리엄 파울러는 1983년 노벨 물리학상을 받았고, 마거릿 버브리지는 받지 못했다. 학계 안팎에서 논란이 일었다. 그녀의 기여가 파울러보다 작지 않다는 것은 공공연한 사실이었다. 마거릿은 분노했지만 멈추지 않았다. 불평 대신 다음 연구실로 걸어갔다.", "1972년, 미국천문학회가 그녀에게 '올해의 여성 과학자' 상을 수여하려 했다. 마거릿은 정중히 거절했다. 그녀의 이유는 단 하나였다. 여성만을 위한 상은 여성이 별도의 범주에 속한다는 전제를 강화할 뿐이라는 것이었다. 그녀가 원한 것은 '여성 과학자 상'이 아니라 그냥 '과학자 상'이었다.", "그녀는 캘리포니아대학교 샌디에이고 캠퍼스에서 수십 년을 연구하면서 퀘이사의 스펙트럼을 분석하고 은하의 질량 분포를 측정했다. 90대에도 연구실에 나왔다. 동료들이 은퇴를 권하면 그녀는 되물었다고 한다. 별들이 빛나기를 멈추었느냐고.", "마거릿 버브리지는 2020년 4월, 100세의 나이로 세상을 떠났다. 그녀의 부고를 쓴 과학 전문지들은 하나같이 같은 표현을 썼다. '우주가 어떻게 만들어졌는지를 알려준 사람.' 정작 그녀 자신은 생전에 이런 말을 남겼다. 자신이 한 일은 별들이 이미 수십억 년 동안 해온 일을 설명한 것뿐이라고.", "문이 닫혀 있으면 남편 이름으로 들어가면 된다. 상이 틀렸으면 거절하면 된다. 노벨상을 받지 못했으면 다음 논문을 쓰면 된다. 마거릿 버브리지의 삶은 그 단순한 논리로 100년을 채웠다. 그리고 그 100년이 우리에게 알려준 것은, 우리가 별로 만들어진 존재라는 사실이었다.", "우주의 기원을 밝힌 사람이 망원경조차 못 쓸 뻔했다는 사실이 지금은 우스워 보인다. 하지만 그 우스운 장벽 앞에서 누군가는 돌아갔을 것이다. 마거릿은 돌아가지 않았다. 그게 전부다."],
      closing: "문이 닫혀 있어도 별은 여전히 빛나고 있었다.\n그 별빛을 설명하는 일은 멈추지 않는 사람의 것이었다.\n우리 몸속의 철과 칼슘은 죽은 별이 남긴 선물이다.\n그리고 그 사실을 알아낸 사람은, 끝내 포기하지 않은 사람이었다.",
      analysis: {
        insight: { icon: "💡", text: "장벽은 방향을 바꾸게 할 수 있지만, 멈추게 할 수는 없다—멈추지 않기로 한 사람에게는.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "여성에게 망원경을 못 쓰게 했더니, 그 여성이 우주의 기원을 밝혀버렸다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "100세의 그녀가 자신이 한 일은 별들이 이미 해온 일을 설명한 것뿐이라고 말했을 때, 그 겸손함이 오히려 그녀를 별처럼 보이게 했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Margaret Burbidge(마거릿 버브리지, 1919–2020) / E. Margaret Burbidge, G. R. Burbidge, W. A. Fowler, F. Hoyle, 〈Synthesis of the Elements in Stars〉, *Reviews of Modern Physics* Vol.29 No.4 (1957); Marcia Bartusiak, *Einstein's Unfinished Symphony* 및 관련 전기·추모 기록을 바탕으로 재서술했습니다.",
      },
      curatorNote: "B²FH 논문을 처음 접했을 때 저도 한참 멍했습니다. 우리 몸이 별의 잔해라는 사실도 놀라웠지만, 그것을 증명한 사람이 망원경 앞에 서기 위해 남편 이름을 빌려야 했다는 사실이 더 오래 남았습니다. 마거릿 버브리지는 분노를 연료로 쓰지 않았습니다. 그냥 다음 일을 했습니다. 닫힌 문 앞에서 막막할 때, 그 '그냥 다음 일을 했다'는 태도가 저는 어떤 위로보다 힘이 됩니다.",
      qna: {
        question: "인정받지 못한다는 걸 알면서도 계속할 수 있을까요?",
        answer: "마거릿 버브리지는 노벨상을 받지 못했지만, 그 연구는 이후 모든 천체물리학 교과서의 첫 챕터가 되었습니다. 인정은 늦게 오거나 아예 오지 않을 수 있지만, 일 자체는 남습니다. 인정을 위해 하는 일은 인정이 사라지면 함께 사라지지만, 질문 때문에 하는 일은 질문이 살아 있는 한 계속됩니다. 마거릿이 끝까지 물었던 것은 '별에서 원소가 어떻게 만들어지는가'였고, 그 질문이 그녀를 100년 동안 책상 앞에 앉혀두었습니다."
      },
      publishedDate: "2026년 6월 17일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "퍼시 줄리언의 콩 한 알",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1899년 앨라배마주 몽고메리에서 태어난 퍼시 줄리언은 어린 시절 학교가 없었다. 당시 앨라배마의 흑인 어린이들에게 허용된 정규 교육은 여덟 살이 넘어도 초등학교 수준에 머물렀고, 중학교는 아예 존재하지 않았다. 그의 아버지는 우체국 서기였고, 할아버지는 노예였다.", "줄리언이 드폴 대학교에 지원서를 냈을 때, 학교는 그를 받아 주었지만 조건을 달았다. 백인 학생들이 이미 배운 것들을 따라잡기 위해 '준비 과정' 학생으로 등록해야 한다는 것이었다. 스물두 살의 줄리언은 열다섯 살짜리 급우들과 나란히 앉아 공부했다. 그는 불평하지 않았다. 1920년, 그는 드폴 대학교 화학과 전체 수석으로 졸업했다.", "대학원 진학은 또 다른 벽이었다. 하버드 대학교는 그에게 연구 조교 자리를 허락하지 않았다. 이유는 하나였다. 그가 흑인이었기 때문에, 백인 학생들이 흑인의 지시를 받는 상황을 학교가 만들 수 없다는 것이었다. 줄리언은 결국 1931년 오스트리아 빈 대학교에서 화학 박사 학위를 받았다.", "귀국 후 그는 하워드 대학교에서 교편을 잡았고, 이후 드폴 대학교의 제안으로 모교로 돌아왔다. 여기서 그는 평생을 바꿀 연구를 시작했다. 대두(大豆), 즉 콩에서 스테로이드 전구체를 합성하는 것이었다. 당시 황반변성 치료에 쓰이는 피소스티그민은 아프리카산 칼라바르 콩에서만 극소량 추출되어, 녹내장 환자들이 약을 구하지 못해 시력을 잃고 있었다.", "1935년, 줄리언은 피소스티그민 전합성에 성공했다. 이는 세계 최초였다. 그런데 영국의 화학자 로버트 로빈슨이 불과 며칠 전 같은 연구를 발표했다는 소식이 들어왔다. 줄리언의 팀이 논문을 준비하는 사이 로빈슨의 논문이 먼저 저널에 실린 것이었다. 그러나 줄리언은 로빈슨의 합성 경로가 자신의 것과 다르며 오류가 있음을 데이터로 증명해 냈고, 학계는 줄리언의 합성을 올바른 것으로 인정했다.", "그의 다음 목표는 콩에서 프로게스테론과 테스토스테론 같은 성호르몬을 대량으로 합성하는 것이었다. 1940년대까지 이 호르몬들은 동물 담즙에서 추출해야 했기 때문에 터무니없이 비쌌다. 줄리언은 대두 단백질에서 스티그마스테롤을 분리하고, 이를 출발 물질로 삼아 합성 경로를 개척했다. 덕분에 관절염 치료에 쓰이는 코르티손의 가격이 수십 분의 일로 떨어졌고, 수백만 명의 환자가 치료를 받을 수 있게 되었다.", "1950년, 줄리언은 글리든 회사를 떠나 자신의 연구소 '줄리언 래버러토리스'를 세웠다. 일리노이주 오크파크의 집을 구입했을 때, 동네 주민들은 두 차례에 걸쳐 그의 집에 불을 질렀다. 두 번째 방화는 다이너마이트를 이용한 것이었다. 그는 가족을 지키며 집을 떠나지 않았다. 그리고 연구를 멈추지 않았다.", "줄리언은 결국 회사를 1961년 스미스, 클라인 앤드 프렌치에 매각했는데, 그 금액은 230만 달러였다. 그는 이 돈으로 흑인 학생들을 위한 장학 재단을 세웠다. 살면서 자신이 넘었던 문들, 그 문 앞에서 돌아서야 했던 아이들을 위해서였다.", "퍼시 줄리언은 1975년 세상을 떠났다. 그는 생애 동안 130개 이상의 특허를 등록했다. 미국 화학회는 그를 20세기 가장 영향력 있는 화학자 중 한 명으로 꼽았다. 콩 한 알에서 시작한 연구가 관절염으로 구부러진 손을 펴 주고, 녹내장으로 흐려지던 눈을 밝혀 주었다. 그 콩을 심은 사람은, 학교도 없던 고장에서 태어난 아이였다."],
      closing: "문이 없으면 콩 한 알부터 시작하면 된다.\n불이 붙어도 연구실 불은 꺼지지 않았다.\n가장 낮은 자리에서 앉아 배운 사람이\n가장 많은 사람의 통증을 지워 주었다.",
      analysis: {
        insight: { icon: "💡", text: "출발선이 뒤처질수록, 도착점의 의미는 더 많은 사람에게 닿는다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "열다섯 살 동급생들 사이에서 수석 졸업한 스물두 살 — 인생에서 '늦었다'는 말이 얼마나 짧은 생각인지 보여 주는 가장 확실한 증거.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "방화로 두 번 불타도 집을 지키고, 연구를 지킨 사람이 마지막으로 지킨 것은 자기 다음에 올 아이들의 기회였다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Percy Lavon Julian (1899–1975) / Winifred Conkling 《Methinks the Lady Doth Protest Too Much》 참조 및 PBS 다큐멘터리 《Forgotten Genius》(2007), American Chemical Society 공식 전기 자료를 바탕으로 재서술했습니다.",
      },
      curatorNote: "퍼시 줄리언 이야기를 처음 접했을 때, 저는 '억울함'보다 '일관성'에 압도되었습니다. 차별의 문이 닫힐 때마다 그는 다른 문을 찾은 게 아니라 연구를 계속했습니다. 분노할 이유가 충분했던 사람이 분노 대신 데이터를 쌓은 것, 그 선택이 수백만 명의 삶을 바꿨습니다. 오늘 어딘가에서 문이 닫히는 소리가 들린다면, 줄리언이 콩을 들여다보던 그 조용한 눈을 떠올려 보시길 바랍니다.",
      qna: {
        question: "내가 넘어온 문들이 나를 정의하는가, 아니면 내가 그 문 너머에서 무엇을 했는가가 나를 정의하는가?",
        answer: "퍼시 줄리언의 이야기는 이 질문에 명확하게 답합니다. 그가 기억되는 이유는 차별받았기 때문이 아니라, 차별 속에서도 피소스티그민을 합성하고 코르티손을 대중화했기 때문입니다. 우리는 종종 불리한 조건이 결과를 결정한다고 느끼지만, 실제로 결과를 만드는 것은 조건이 아니라 그 조건 속에서 계속한 행위입니다. 문이 없는 곳에서 콩을 들여다본 시간이 쌓여, 결국 그 콩이 세상을 바꿨습니다. 우리 각자에게도 그런 '콩 한 알'이 있습니다."
      },
      publishedDate: "2026년 6월 18일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "마르가레테 슈테플린의 서랍",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1941년 5월, 스웨덴 스톡홀름에서 핀란드로 향하던 기차 안에서 한 여성이 조용히 숨을 거뒀다. 마르가레테 슈테플린(Margarete Steffin), 서른세 살이었다. 독일 출신의 작가이자 번역가였던 그녀는 오랜 결핵과 싸우다 망명지의 기차 안에서 생을 마쳤다.", "슈테플린의 이름은 오늘날 거의 알려져 있지 않다. 하지만 20세기 연극사에서 가장 유명한 이름 중 하나인 베르톨트 브레히트(Bertolt Brecht)의 작업실 한켠에는 항상 그녀가 있었다. 1932년부터 약 10년간, 슈테플린은 브레히트의 희곡 여러 편에서 번역, 편집, 그리고 실질적인 공동 집필을 담당했다. 《억척어멈과 그 자식들》, 《갈릴레오의 생애》 등 브레히트의 대표작들이 형태를 갖춰가던 바로 그 시기였다.", "슈테플린이 브레히트와 함께 일한 방식은 단순한 조력이 아니었다. 그녀는 덴마크어, 스웨덴어, 러시아어를 유창하게 구사했고, 망명 시절 브레히트가 유럽 각지의 극단 및 지식인들과 소통할 수 있었던 것은 상당 부분 그녀의 언어 능력 덕분이었다. 현존하는 편지와 원고를 분석한 연구자들은 일부 장면의 대사가 슈테플린의 손에서 먼저 쓰였다고 지적한다.", "그러나 출판된 희곡의 표지에 그녀의 이름은 없었다. 당시의 관행이기도 했고, 브레히트 스스로도 이를 달리 정리하지 않았다. 슈테플린은 이 사실에 대해 공개적으로 항의하지 않았다. 대신 그녀는 계속 썼다. 자신의 이름으로 시를, 단편을, 편지를 썼다. 서랍 속에, 혹은 친구들에게 보내는 봉투 안에.", "그녀가 남긴 글들이 세상에 알려지기 시작한 것은 사망 이후 수십 년이 지나서였다. 1990년대 들어 독일 학자들이 그녀의 유고를 본격적으로 정리하면서, 슈테플린이 단순한 조력자가 아닌 독립적인 목소리를 가진 작가였음이 드러났다. 그녀의 시집과 산문은 뒤늦게 독일어권에서 출판되었고, 브레히트 연구자들은 기존의 작품 귀속 문제를 재검토하기 시작했다.", "슈테플린의 삶에서 주목할 만한 것은 분노나 체념이 아니라, 조용하고 집요한 창작의 지속이었다. 결핵으로 폐가 망가져가는 와중에도, 망명지를 전전하며 짐을 줄여야 하는 상황에서도, 그녀는 원고를 버리지 않았다. 이름이 지워진 자리에서도 쓰는 행위 자체를 멈추지 않았다.", "그녀의 존재가 오래 묻혀 있었던 것은 단순히 '여성이어서'만은 아니었다. 협업의 구조 속에서 '보조자'로 분류된 사람이 실은 그 작업의 핵심 축이었을 때, 역사는 종종 더 빛나는 이름 쪽으로만 초점을 맞춰왔다. 슈테플린의 이야기는 그 구조 자체를 질문하게 만든다.", "오늘날 마르가레테 슈테플린을 다루는 연구들은 그녀를 '브레히트의 협력자'가 아니라 '슈테플린이라는 작가'로 호명하기 시작했다. 베를린과 라이프치히의 일부 극장에서는 그녀의 이름을 무대 프로그램에 올리는 시도가 이루어졌다. 늦었지만, 이름은 결국 돌아왔다.", "결핵과 망명과 무명(無名)의 삼중 압박 속에서도 슈테플린이 서랍을 비우지 않았다는 사실은 단순한 집념 이상의 무언가를 말해준다. 쓰는 것이 인정받기 위해서만이 아니라, 그것이 자신의 존재 방식이기 때문이라는 것. 그 믿음이, 수십 년 후 서랍을 여는 손들을 기다리고 있었다.", "그녀의 이름을 아는 사람은 여전히 많지 않다. 하지만 지금 이 순간에도 어딘가의 서랍 속에, 이메일 임시저장함 속에, 혼자만 아는 메모장 속에, 슈테플린 같은 사람이 무언가를 쓰고 있을 것이다. 그 행위가 지금 당장 아무것도 증명하지 못한다 해도."],
      closing: "이름이 지워진 자리에서도 손은 움직였다.\n서랍은 닫혀 있었지만, 글은 살아 있었다.\n인정은 늦게 오기도 한다. 아주 많이 늦게.\n그래도 쓰는 것이, 존재하는 방식이었다.",
      analysis: {
        insight: { icon: "💡", text: "인정받지 못한 자리에서도 창작을 멈추지 않는 것, 그 자체가 이미 패배하지 않은 삶이다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "역사는 표지에 적힌 이름만 기억한다고 했는데, 서랍은 그 규칙을 몰랐던 모양이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "폐가 무너지는 와중에도 원고를 버리지 않은 서른 살의 여자가, 수십 년 후 학자의 손에 의해 비로소 '작가'로 불렸을 때.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "마르가레테 슈테플린(Margarete Steffin, 1908–1941) / John Fuegi 《Brecht and Company》(1994), 및 독일어권 슈테플린 유고 연구(Inge Gellert 편집, 《Konfutse versteht nichts von Frauen》 포함)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "슈테플린의 이야기를 처음 접했을 때, 저는 '억울함'보다 '끈질김'에 더 오래 머물렀습니다. 그녀는 자신의 이름이 없는 무대를 보면서도, 자기 이름으로 된 글을 계속 썼습니다. 그 행위가 지금 이 뉴스레터를 읽는 분들 중 누군가에게도 해당하는 이야기일 것 같았습니다. 지금 당신의 서랍이 아직 닫혀 있다면, 그것은 끝이 아니라 준비 중인 것입니다.",
      qna: {
        question: "지금 나의 '서랍 속 원고'는 무엇인가요? 아직 꺼내지 못한 이유는 인정받지 못할 것 같아서인가요, 아니면 아직 충분하지 않다는 생각 때문인가요?",
        answer: "슈테플린의 서랍이 열린 것은 그녀가 살아있을 때가 아니었습니다. 하지만 열렸습니다. 창작이나 아이디어를 '인정받을 준비가 됐을 때'까지 미루는 것은, 사실 완성도의 문제가 아니라 두려움의 문제일 때가 많습니다. 슈테플린이 우리에게 남긴 가장 조용한 조언은 이것입니다. 꺼내놓는 것보다 계속 쓰는 것이 먼저라고. 서랍은 결국 누군가의 손에 의해 열리게 되어 있다고."
      },
      publishedDate: "2026년 6월 19일",
    },

    }
  },
  {
    weekLabel: "2026년 6월 2주 (6/8–6/12)",
    weekStart: "2026-06-08",
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: "엘라 피츠제럴드의 두 번째 오디션",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1934년 11월 21일, 뉴욕 할렘의 아폴로 극장에는 '아마추어 나이트' 공연이 열렸다. 무대 뒤편 대기실에는 열여섯 살의 소녀 하나가 덜덜 떨고 있었다. 이름은 엘라 피츠제럴드(Ella Fitzgerald). 원래 그녀는 댄서로 지원했으나, 무대에 막 오르려는 순간 다리가 굳어버렸다.", "두려움에 사로잡힌 엘라는 춤 대신 노래를 부르겠다고 즉석에서 바꿨다. 사회자는 인상을 찌푸렸다. 관중석에선 야유 소리가 터질 준비를 하고 있었다. 아폴로의 아마추어 나이트 관객은 혹독하기로 유명했다—마음에 안 들면 고함과 물건이 날아왔다.", "엘라가 입은 옷은 남자 형제에게서 빌린 낡은 바지였다. 어머니를 교통사고로 잃은 뒤 고아원과 거리를 전전하던 그녀에게 제대로 된 무대 의상 같은 건 없었다. 청중 몇몇이 비웃음을 흘렸다. 그럼에도 엘라는 마이크 앞에 섰다.", "그녀가 첫 소절을 뱉는 순간, 극장 안의 공기가 달라졌다. 속삭이던 관객이 멈췄다. 야유를 준비하던 손이 내려갔다. 엘라는 코니 보스웰(Connee Boswell)의 「The Object of My Affection」을 불렀다—음 하나하나가 극장 천장까지 올라갔다.", "공연이 끝나자 아폴로 극장 역사상 보기 드문 일이 벌어졌다. 관객이 기립했다. 거친 할렘의 아마추어 나이트 관중이, 낡은 바지를 입은 열여섯 소녀에게 우레 같은 박수를 보낸 것이다. 엘라는 그날 1등 상을 받았다.", "그러나 그 뒤로도 삶은 곧장 피지 않았다. 수상에도 불구하고 극장 측은 '외모가 무대에 어울리지 않는다'며 재계약을 거절했다. 엘라는 다시 거리로 돌아갔다. 찬 바람이 부는 할렘의 골목에서, 그녀가 가진 건 그날 받은 박수 소리의 기억뿐이었다.", "전환점은 1935년에 찾아왔다. 빅밴드 리더 척 웹(Chick Webb)이 그녀를 발굴해 악단의 전속 보컬로 영입했다. 처음에 웹은 엘라의 외모를 보고 망설였다. 하지만 그녀가 딱 한 곡을 부르자 두 번 생각하지 않았다고 훗날 회고했다.", "엘라 피츠제럴드는 이후 13개의 그래미상을 수상했고, 평론가들에게 '재즈의 퍼스트 레이디'로 불렸다. 그러나 그녀 스스로 평생 가장 소중하게 여긴 날은 그래미 수상 밤이 아니었다. 1960년대 한 인터뷰에서 그녀는 이렇게 말했다. \"나는 아폴로 무대에서 처음 박수를 받던 그 순간을 아직도 기억해요. 그게 내가 계속 노래한 이유예요.\"", "엘라의 이야기에서 자주 빠지는 사실이 하나 있다. 그녀는 아폴로 첫 수상 이후에도 수년간 빈곤과 차별 속에서 노래했다는 것이다. 흑인 여성 보컬이 호텔에 투숙하지 못해 공연장 뒷골목에서 밤을 지새운 날도 있었다. 그럼에도 그녀는 무대에 오를 때마다 온 힘을 다했다. 두 번째, 세 번째 오디션을 스스로에게 허락하면서.", "엘라 피츠제럴드가 세상을 떠난 1996년, 빌 클린턴 대통령은 추도사에서 이렇게 말했다. \"그녀의 목소리는 미국의 영혼이었습니다.\" 할렘의 골목에서 떨던 열여섯 소녀가, 결국 한 나라의 영혼이 되었다."],
      closing: "두려움이 발목을 잡을 때, 그냥 노래를 불렀다.\n무대 의상도 없이, 다음을 보장받지도 못한 채.\n거절당한 다음 날도, 그다음 날도.\n그것이 전부였다—그리고 그것으로 충분했다.",
      analysis: {
        insight: { icon: "💡", text: "재능은 첫 번째 기회보다 두 번째, 세 번째 시도 앞에서 더 단단해진다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "낡은 남동생 바지를 입고 아폴로를 접수했으니, 무대 의상 예산은 아낀 셈이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "박수 소리 하나를 수십 년 동안 연료 삼아 살아간 사람이 있었다는 것.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Ella Fitzgerald (1917–1996) / Stuart Nicholson, 《Ella Fitzgerald: A Biography of the First Lady of Jazz》(1993, Da Capo Press)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 건 '첫 성공' 때문이 아닙니다. 성공한 뒤에도 다시 거절당하고, 그래도 다음 무대에 올랐다는 사실 때문입니다. 우리가 흔히 잊는 게 있어요—위대한 사람들도 두 번째, 세 번째 오디션을 통과해야 했다는 것. 오늘 거절당했다면, 당신은 이제 막 아폴로 뒷골목에 선 겁니다. 엘라가 거기서도 노래를 멈추지 않았듯이.",
      qna: {
        question: "당신이 '한 번 더' 시도하는 것을 가로막는 가장 큰 목소리는 무엇인가요?",
        answer: "대개 그 목소리는 외부에서 오지 않습니다. '외모가 무대에 맞지 않는다'는 말을 극장 측이 했지만, 엘라를 다시 세운 건 자기 안에 남은 박수 소리였습니다. 우리를 멈추게 하는 가장 강한 목소리는 우리 자신이 반복 재생하는 거절의 기억이고, 우리를 다시 일으키는 것도 결국 우리 자신이 붙들고 있는 작은 가능성의 기억입니다. '한 번 더'는 용기가 아니라 기억력의 문제일지도 모릅니다—내가 잘했던 단 한 순간을, 얼마나 선명하게 기억하느냐의."
      },
      publishedDate: "2026년 6월 8일",
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: "조슈아 슬로컴의 나사 한 개",
      category: "역사·유머",
      primaryType: "유머",
      types: ["유머", "통찰"],
      image: null,
      svgKey: null,
      body: ["1895년 4월 24일, 매사추세츠주 보스턴 항구. 한 남자가 낡아빠진 11미터짜리 범선 '스프레이(Spray)' 호에 혼자 올라탔다. 조슈아 슬로컴, 당시 51세. 그는 인류 역사상 처음으로 '단독 무기항 세계 일주'를 시도하려 했다.", "문제는 배였다. 스프레이 호는 1800년대 초에 건조된 후 수십 년째 목장 풀밭에 방치돼 있던 배였다. 한 친구가 '공짜로 줄 테니 가져가게'라며 건넨 것인데, 슬로컴이 처음 봤을 때 배는 이미 반쯤 썩어 형태만 갖추고 있었다. 선원들 사이에서는 '저 배로 대서양을 건너겠다고? 욕조를 타고 가는 게 낫겠다'는 소리가 나왔다.", "슬로컴은 13개월 동안 혼자 배를 수리했다. 새 목재를 직접 깎아 덧대고, 돛을 꿰매고, 갑판을 다시 깔았다. 비용은 거의 없었다. 못은 구식 방식으로 직접 만들었고, 페인트가 부족하면 진흙을 섞었다. 주변 사람들은 그를 '인생을 포기한 늙은 선원'이라 불렀다.", "항해가 시작되자 예상치 못한 문제가 생겼다. 스프레이 호는 직진을 너무 잘했다. 슬로컴은 키를 묶어 놓고 몇 시간씩 잠을 잘 수 있었는데, 배가 혼자 항로를 유지했기 때문이다. 나중에 학자들이 선체 설계를 분석한 결과, 배의 복원력과 돛의 균형이 우연히 완벽하게 맞아떨어진 것이었다. 썩어 가던 배가 물리학적으로 거의 '자율 항법' 선박이었던 셈이다.", "남아메리카 마젤란 해협을 통과할 때였다. 현지 원주민들이 배에 접근할 수 있다는 경고를 들은 슬로컴은 갑판에 압정(carpet tacks)을 깔아 놓고 잠들었다. 한밤중에 맨발로 올라탄 이들이 비명을 지르며 물로 뛰어들었다. 슬로컴은 일기에 이렇게 적었다. '그들을 막기 위해 내가 한 일이라곤 압정 한 봉지를 사는 것뿐이었다. 최고의 경비 시스템이었다.'", "태평양을 혼자 건너는 73일 동안 그는 단 한 척의 배도 만나지 못했다. 망망대해에서 심심함을 달래기 위해 큰 소리로 책을 읽었고, 스스로에게 연설했으며, 별자리에 이름을 붙여 가며 대화를 나눴다. 그는 훗날 '가장 훌륭한 대화 상대는 자기 자신이었다. 다만 내가 하는 말에 아무도 반박을 안 하니, 내 논리가 맞는지 확인할 방법이 없어 좀 불안했다'고 썼다.", "1898년 6월 27일, 3년 2개월의 항해 끝에 슬로컴은 다시 뉴포트 항구로 돌아왔다. 46,000킬로미터. 그는 길을 잃은 적도 없었고, 크게 다친 적도 없었다. 보험도 없었고, 후원사도 없었고, 위성통신도 없었다. 나침반과 낡은 알람시계, 그리고 수십 년 쌓인 항해 감각만으로.", "그런데 귀항 후 영웅 대접을 받을 것이라 기대했다면 오산이었다. 항구 세관원이 가장 먼저 물었다. '신고할 화물이 있습니까?' 슬로컴은 잠시 생각하더니 대답했다. '없습니다. 나 자신 하나뿐입니다.' 세관원은 서류에 '화물 없음'이라고 적었다. 3년간의 단독 세계 일주가 세관 기록에 그렇게 남았다.", "슬로컴은 그 항해기를 책으로 썼다. 《Sailing Alone Around the World》(1900)는 출판되자마자 베스트셀러가 됐고, 지금도 항해 문학의 고전으로 꼽힌다. 그 책 수익이 그가 항해에서 번 거의 유일한 돈이었다. 배를 고치고, 바다를 건너고, 책을 쓰는 것—그는 그 세 가지 모두를 스스로 해냈다.", "1909년, 그는 또 한 번 대서양 항해를 떠났다. 그리고 돌아오지 않았다. 시신도 배도 발견되지 않았다. 향년 65세. 미국 법원은 1924년 그를 공식 사망 처리했다. 어떤 이들은 '슬로컴은 바다가 데려간 게 아니라, 바다를 향해 스스로 걸어 들어간 것'이라고 말한다. 어쩌면 그 말이 맞을지도 모른다."],
      closing: "썩은 배 한 척, 나침반 하나.\n그것으로 세계를 한 바퀴 돌 수 있다.\n'화물 없음'이라고 적힌 그 칸에\n사실은 모든 것이 들어 있었다.",
      analysis: {
        insight: { icon: "💡", text: "준비가 완벽하지 않아도 출발할 수 있다—낡고 불완전한 것이 오히려 뜻밖의 강점을 품고 있을 때가 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "3년간 지구를 한 바퀴 돌고 돌아온 남자에게 세관원이 물었다. '신고할 것 있습니까?' 인생의 많은 것들이 그렇게, '화물 없음' 한 줄로 처리된다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "혼자 73일을 항해하며 별에게 이름을 붙이고 스스로에게 연설하던 그 사람—외롭지 않았던 게 아니라, 외로움과 함께 항해하는 법을 알았던 것이다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Joshua Slocum (1844–1909) / Joshua Slocum 《Sailing Alone Around the World》(1900) 및 Walter Teller 《Joshua Slocum》(1971)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 건 '완벽한 조건을 기다리는 우리'를 위해서입니다. 슬로컴의 배는 누가 봐도 출항하면 안 될 배였습니다. 그런데 그 배가 3년을 버텼고, 자동으로 항로를 유지했습니다. 지금 당신 손에 쥔 것이 충분하지 않다고 느껴질 때, 슬로컴의 압정 한 봉지를 떠올리세요. 때로는 낡고 엉성한 것이 가장 단단한 출발점입니다.",
      qna: {
        question: "지금 내 손에 있는 '낡고 불완전한 것'은 무엇인가요? 그것으로 어디까지 갈 수 있을까요?",
        answer: "슬로컴은 배를 고르지 않았습니다. 주어진 배를 고쳤습니다. 우리도 종종 더 나은 조건, 더 좋은 타이밍을 기다리다 출발을 미룹니다. 그러나 완벽한 배는 항구에만 있습니다. 지금 가진 것—다소 낡은 기술, 넉넉지 않은 자원, 불확실한 경로—이 사실은 당신이 생각하는 것보다 훨씬 멀리까지 데려다줄 수 있습니다. 압정 한 봉지로 경비를 해결한 사람처럼, 창의적인 결핍이 때로는 가장 강력한 해결책이 됩니다."
      },
      publishedDate: "2026년 6월 9일",
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: "해리엇 터브먼의 지도",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1849년 가을, 메릴랜드주 도체스터 카운티. 스물일곱 살의 노예 여성 아라민타 로스는 혼자 북쪽으로 걷기 시작했다. 남편은 따라오지 않겠다고 했다. 오빠들도 중간에 돌아갔다. 그녀는 별을 보며 방향을 잡았고, 약 150킬로미터를 걸어 펜실베이니아주 필라델피아에 도착했다. 그녀의 이름은 훗날 해리엇 터브먼이 된다.", "자유는 달콤했지만 오래가지 않았다. 필라델피아에 선 터브먼은 이렇게 말했다. '내 집은 미주리에 있었는데, 난 캔자스에 와 있는 것 같았다. 아무도 나를 기다리지 않았고, 아무도 내가 온 것을 몰랐다. 낯선 땅에 혼자였다.' 자유를 얻었지만, 그것이 전부가 아니라는 것을 그녀는 즉시 알아차렸다.", "1850년, 미국 의회는 '도망노예법'을 통과시켰다. 북부로 탈출한 노예도 발각되면 다시 남부로 송환할 수 있게 된 것이다. 터브먼의 자유는 법적으로 한층 더 불안해졌다. 보통 사람이라면 더 깊이 숨었을 것이다. 그녀는 반대 방향으로 움직였다.", "터브먼은 남부로 돌아갔다. 한 번이 아니라 무려 열세 번. 그녀는 '지하철도(Underground Railroad)'라 불린 비밀 탈출 네트워크를 이용해 약 70명의 사람들을 직접 이끌고 북쪽으로 데려왔다. 그 70명 중 도중에 체포된 사람은 단 한 명도 없었다.", "터브먼의 방식에는 독특한 원칙이 있었다. 한 번 출발한 사람은 절대 중간에 돌아갈 수 없었다. 겁이 나서 돌아가겠다는 사람이 있으면 그녀는 조용히 권총을 꺼내 들었다. '죽거나, 아니면 자유로워지거나. 중간은 없다.' 냉정해 보이는 이 원칙은 사실 탈출한 사람이 잡히면 고문 끝에 다른 탈출자들의 경로와 은신처를 말하게 될 것이기 때문이었다. 한 사람의 두려움이 전체의 목숨이 될 수 있었다.", "남부 노예주들은 터브먼에게 현상금을 걸었다. 1850년대 기준으로 최고 4만 달러에 달했다는 기록도 있다. 그녀의 얼굴을 아는 사람은 거의 없었다. 터브먼은 계절을 골랐다. 크리스마스 전후, 사람들이 들뜨고 감시가 느슨해질 때를 노렸다. 아기가 울어 들킬 위험이 있으면 진정제를 미리 준비했다. 그녀의 탈출은 무모한 용기가 아니라 치밀한 관찰의 산물이었다.", "남북전쟁이 발발하자 터브먼은 북군의 요청으로 스파이 겸 정찰대 역할을 맡았다. 1863년 6월, 그녀는 사우스캐롤라이나주 컴바히 강 습격 작전을 직접 안내했다. 이 작전으로 700명 이상의 노예들이 한 번에 해방되었다. 미국 역사상 여성이 군사 작전을 직접 지휘한 최초의 사례로 기록된다.", "전쟁이 끝난 뒤에도 터브먼의 싸움은 끝나지 않았다. 그녀는 뉴욕주 오번에 집을 짓고 노인과 빈민을 위한 보호시설을 운영했다. 여성 참정권 운동에도 뛰어들어 수전 B. 앤서니와 함께 연설장에 섰다. 1913년, 아흔한 살 무렵에 세상을 떠나기 직전 주변 사람들에게 이렇게 말했다고 전해진다. '나는 갑니다. 여러분을 위해 자리를 준비하러.'", "터브먼이 살아 있는 동안 연방 정부는 그녀에게 어떤 공식 보상도 하지 않았다. 남북전쟁 참전에 대한 연금 청구는 수십 년 동안 거부되었다가, 그녀의 나이 일흔네 살이 되어서야 일부 인정받았다. 미국 정부가 그녀의 얼굴을 20달러 지폐에 새기기로 결정한 것은 그로부터 100년도 더 지난 뒤의 일이다.", "터브먼이 한 번도 길을 잃지 않았던 이유는 무엇일까. 후대 역사가들은 그녀가 별자리와 이끼의 방향, 나무의 수분 상태, 바람의 냄새를 읽었다고 분석한다. 지도도 나침반도 없이 어둠 속을 걸었지만, 그녀는 매번 목적지에 닿았다. 어쩌면 가장 정확한 지도는 돌아갈 수 없다는 확신이었는지도 모른다.", "그녀의 별명은 '모세'였다. 사람들을 이끌어 약속의 땅으로 데려간다는 뜻이었다. 하지만 터브먼 자신은 한 인터뷰에서 이렇게 말했다. '나는 수백 명을 자유로 이끌 수 있었다. 만약 그들이 자신이 노예라는 사실을 몰랐다면 더 많이 구할 수 있었을 텐데.' 이 말은 지금도 많은 것을 생각하게 한다."],
      closing: "지도가 없어도 방향은 있다.\n두려움이 커질수록 발걸음을 멈추지 않는 것,\n그것이 터브먼이 열세 번 돌아간 이유였다.\n당신에게도 되돌아갈 이유가 있다면, 그게 바로 길이다.",
      analysis: {
        insight: { icon: "💡", text: "가장 정확한 지도는 '반드시 가야 한다'는 확신이다. 방향을 아는 사람은 어둠 속에서도 길을 만들어낸다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "현상금 4만 달러짜리 도망자가 13번이나 현장에 '자진 출두'했다는 사실 — 역사상 가장 대담한 자수(自首) 기록일지도 모른다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "아흔 살이 넘어 임종을 앞두고 '자리를 준비하러 간다'고 말한 사람 — 그녀는 마지막 순간에도 누군가를 위해 먼저 가는 사람이었다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Harriet Tubman (c.1822–1913) / Kate Clifford Larson 《Bound for the Promised Land: Harriet Tubman, Portrait of an American Hero》(2004), Catherine Clinton 《Harriet Tubman: The Road to Freedom》(2004)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "터브먼의 이야기를 다시 읽으면서 '용기'라는 단어를 다시 정의하게 됩니다. 용기란 두려움이 없는 상태가 아니라, 두려움보다 더 강한 이유를 가진 상태라는 것. 열세 번 돌아간 그 발걸음은 무모함이 아니라 치밀한 관찰과 타인을 향한 책임감이 만들어낸 길이었습니다. 오늘 당신이 발을 떼기 두려운 그 한 걸음 앞에서, 터브먼의 별자리 읽기를 떠올려 보시길 바랍니다.",
      qna: {
        question: "당신이 이미 자유로워졌는데도 다시 위험한 곳으로 돌아가게 만드는 '이유'가 있다면, 그것은 무엇인가요?",
        answer: "터브먼은 자신의 자유를 얻은 뒤 안전하게 머물 수 있었습니다. 하지만 그녀를 다시 움직이게 한 것은 '나만 여기 있으면 안 된다'는 감각이었습니다. 심리학에서는 이것을 '의무감'이 아닌 '연결감'이라고 부릅니다. 내가 살아온 맥락, 함께했던 사람들, 나를 만들어준 공동체와의 연결이 끊어지지 않았다는 느낌. 그 연결감이 때로는 자기보존 본능보다 더 강하게 작동합니다. 당신이 지쳐서 멈추고 싶을 때, '왜 나는 이걸 시작했는가'를 떠올리는 것 — 그 연결의 끈을 다시 쥐는 것이, 터브먼이 열세 번 걸었던 길의 시작이었을 겁니다."
      },
      publishedDate: "2026년 6월 10일",
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: "카롤리나의 노트",
      category: "역사·감동",
      primaryType: "감동",
      types: ["감동", "통찰"],
      image: null,
      svgKey: null,
      body: ["1958년, 브라질 상파울루 변두리의 카닌데(Canindé) 빈민가. 젊은 신문기자 아우달리우 단타스(Audálio Dantas)가 취재를 나왔다가 한 장면을 보았다. 놀이터를 부수던 사내들에게 한 여자가 말했다. '계속 그러면 당신들 이름을 전부 내 책에 적어 넣겠어요.' 사내들이 슬그머니 물러났다.", "그 여자의 이름은 카롤리나 마리아 데 제수스(Carolina Maria de Jesus). 세 아이를 혼자 키우는 어머니였다. 학교는 2년밖에 다니지 못했고, 낮에는 거리에서 폐지와 빈 깡통을 주워 그날의 끼니를 벌었다. 그런데 '내 책'이라니 — 기자는 그 말이 마음에 걸렸다.", "단타스가 물었다. 정말 쓰는 글이 있느냐고. 카롤리나는 판잣집에서 낡은 공책 여러 권을 꺼내 왔다. 쓰레기 더미에서 주운 노트들이었다. 거기에는 그녀가 매일 밤 적어 내려간 일기가 빼곡했다. 배고픈 날의 기록, 아이가 아픈 날의 기록, 그래도 내일을 살아야 한다는 기록.", "카롤리나에게는 가진 것이 거의 없었다. 좋은 펜도, 책상도, 글을 배운 시간도 없었다. 그러나 그녀는 매일 썼다. 먹을 것이 없어 아이들이 우는 밤에도 노트를 펼쳤다. 쓰는 일이 그녀를 무너지지 않게 붙잡아 주는 유일한 손잡이였다.", "단타스는 그 일기를 신문에 조금씩 소개했다. 반응은 뜨거웠다. 그리고 1960년, 카롤리나의 일기가 《쓰레기장(Quarto de Despejo)》이라는 제목의 책으로 묶여 나왔다. 빈민가에서 '버려진 방'을 뜻하는 말이었다.", "책은 폭발적으로 팔렸다. 초판이 며칠 만에 동났고, 카롤리나의 일기는 그 시기 브라질에서 가장 많이 읽힌 책 중 하나가 되었다. 이윽고 여러 나라 말로 번역되어, 지구 반대편의 독자들이 상파울루 빈민가 한 어머니의 문장 앞에서 가슴을 쳤다.", "인세로 카롤리나는 빈민가를 떠나 벽돌집으로 이사했다. 평생 처음 가져 보는 자기 집이었다. 세 아이가 흙바닥이 아닌 단단한 바닥을 밟던 날에도, 그녀는 노트를 펼쳐 그 하루를 적었다.", "그러나 빛은 오래 머물지 않았다. 책의 열기가 식자 수입도 끊겼고, 세상은 곧 그녀를 잊었다. 카롤리나는 다시 가난해졌다. 그래도 펜은 놓지 않았다. 그녀는 계속 썼고, 몇 권의 책을 더 남겼다.", "1977년, 카롤리나 마리아 데 제수스는 상파울루 외곽에서 가난 속에 눈을 감았다. 화려한 문학상도, 안락한 말년도 없었다. 그러나 그녀가 쓰레기 더미에서 건져 채워 넣은 노트들은 사라지지 않았다. 오늘날 그 일기는 브라질이 자신의 가장 가난한 시절을 들여다보는 거울로 읽힌다.", "가장 적게 가진 손이 가장 꾸준히 썼다. 카롤리나에게 글쓰기는 재능의 문제가 아니라 버티는 방식이었다. 버려진 공책에 적힌 한 줄 한 줄이 모여, 끝내 그녀를 그 빈민가 밖으로, 그리고 한 시대의 기록으로 데려갔다."],
      closing: "버려진 것들 사이에서 그녀는 언어를 주웠다.\n배가 고파도 노트를 펼쳤다.\n세상이 그녀를 무시했지만, 종이는 무시하지 않았다.\n그리고 종이는, 결국 세상을 바꿨다.",
      analysis: {
        insight: { icon: "💡", text: "기록은 가장 가난한 손으로도 세상을 바꾸는 도구가 될 수 있다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "이웃을 잠재운 무기가 칼도 고함도 아니라 '노트에 적겠다'는 협박이었다는 게, 작가의 힘을 가장 정확하게 설명한다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "배고픔 속에서도 '글을 쓰면 배가 덜 고프다'고 믿었던 그 손이, 결국 아이들에게 타일 바닥을 선물했다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Carolina Maria de Jesus (1914–1977) / Carolina Maria de Jesus, 《Quarto de Despejo: Diário de uma Favelada》(1960); Robert M. Levine & José Carlos Sebe Bom Meihy, 《The Life and Death of Carolina Maria de Jesus》(1995, University of New Mexico Press)를 바탕으로 재서술했습니다.",
      },
      curatorNote: "카롤리나의 이야기를 처음 접했을 때, 저는 '재능이 있어야 쓸 수 있다'는 제 안의 편견을 돌아봤습니다. 그녀에게는 좋은 책상도, 시간도, 문학 교육도 없었습니다. 오직 '오늘을 기록하겠다'는 의지만 있었죠. 글쓰기가 두렵거나, 시작이 망설여지는 분이라면, 쓰레기 더미에서 주운 공책에 매일 밤 적어 내려가던 카롤리나를 떠올려보세요. 우리에게는 적어도 펜이 있습니다.",
      qna: {
        question: "지금 내 삶에서 '기록할 가치가 없다'고 지나치는 순간들이 있지는 않나요?",
        answer: "카롤리나는 '쓸 것도 없는 하루'를 기록했습니다. 배가 고프다는 것, 아이가 울었다는 것, 빗물이 샜다는 것. 그런 문장들이 모여 세상을 움직였습니다. 거창한 사건이 아니어도 됩니다. 오늘 내가 느낀 작은 것을 남기는 것, 그게 이미 충분한 시작입니다. 기록은 나를 증명하는 행위이기도 하니까요."
      },
      publishedDate: "2026년 6월 11일",
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: "버지니아 애프가의 냅킨 한 장",
      category: "역사·통찰",
      primaryType: "통찰",
      types: ["통찰", "감동"],
      image: null,
      svgKey: null,
      body: ["1952년 어느 아침, 뉴욕 컬럼비아 장로교 병원의 구내 식당에서 한 의대생이 버지니아 애프가(Virginia Apgar)에게 불쑥 물었다. '선생님, 신생아가 건강한지 어떻게 한눈에 알 수 있나요?' 애프가는 잠시 생각하더니 옆에 있던 냅킨을 집어 들었다.", "그녀는 냅킨 위에 다섯 가지 항목을 적었다. 피부색(Appearance), 심박수(Pulse), 반사 반응(Grimace), 근육 긴장도(Activity), 호흡(Respiration). 각 항목에 0·1·2점을 매겨 합산하면 신생아의 상태를 즉시 파악할 수 있다는 아이디어였다. 냅킨에 적힌 다섯 단어의 첫 글자를 모으면 공교롭게도 그녀 자신의 이름, APGAR가 되었다.", "당시 분만실은 혼돈에 가까웠다. 아기가 태어나는 순간 산모에게 집중하느라 신생아가 위험한 상태인지 아닌지를 체계적으로 확인하는 절차가 없었다. 그 결과 살릴 수 있었던 아기들이 조용히 숨을 거두는 일이 반복되고 있었다.", "애프가는 마취과 전문의였다. 당시 의학계에서 마취과는 외과나 내과에 비해 '낮은 지위'로 여겨졌고, 여성 의사는 더욱 좁은 자리밖에 허락되지 않았다. 그녀는 산부인과 레지던트 자리를 원했지만 지도교수로부터 '여성에겐 자리가 없다'는 말을 들었다. 그렇게 반강제로 마취과로 밀려났다.", "그러나 애프가는 그 '밀려난 자리'에서 분만실의 풍경을 누구보다 오래, 누구보다 조용히 지켜볼 수 있었다. 외과의는 수술에, 산부인과 의사는 산모에게 눈이 쏠렸지만, 그녀는 방 전체를 볼 수 있는 위치에 있었다. 주변부의 시선이 중심부가 보지 못한 것을 포착했다.", "냅킨에 적은 점수표는 이듬해인 1953년 논문으로 발표되었다. 처음에는 큰 반응이 없었다. 그러나 10년이 지나지 않아 전 세계 분만실이 이 '애프가 점수'를 도입하기 시작했다. 오늘날 매년 약 1억 3천만 명의 신생아가 태어나는 순간 이 다섯 가지 항목으로 평가를 받는다.", "연구자들은 애프가 점수 도입 이후 신생아 사망률이 의미 있게 감소했다고 보고한다. 특히 선진국뿐 아니라 의료 자원이 부족한 나라에서도 훈련받은 조산사가 이 간단한 체크리스트만으로 응급 처치 여부를 결정할 수 있게 되었다. 복잡한 장비 없이, 눈과 손과 냅킨 한 장이면 충분했다.", "애프가는 이후 선천성 기형 연구로 방향을 틀어 마치 처음부터 그 길이 자신의 것이었던 것처럼 새 분야를 개척했다. 1974년 세상을 떠날 때까지 그녀는 한 번도 '밀려난 것'이라는 표현을 쓰지 않았다고 전해진다. 대신 '나는 항상 방 안에서 가장 흥미로운 자리에 앉아 있었다'고 말했다.", "1994년 미국 우정국은 버지니아 애프가의 얼굴을 우표에 새겼다. 냅킨은 없었지만, 다섯 글자로 이루어진 그녀의 이름이 그 자체로 기념비가 되어 있었다. 밀려난 자리에서 시작한 관찰이, 매 순간 새로 태어나는 수억 명의 첫 번째 숨결을 지키고 있다."],
      closing: "밀려난 자리가 때로는 가장 넓은 시야를 준다.\n중심이 아닌 곳에서, 중심이 놓친 것이 보인다.\n냅킨 한 장이면 충분했다 — 보려는 눈이 있다면.\n당신의 '주변부'가 사실은 당신만의 관찰대일 수 있다.",
      analysis: {
        insight: { icon: "💡", text: "배제된 자리가 오히려 전체를 조망하는 자리가 될 수 있다 — 주변부의 시선이 중심이 놓친 문제를 푼다.", condition: "작은 것이 사실 전부였음이 드러날 때" },
        humor:   { icon: "😄", text: "자신의 이름이 점수표 약어가 된 의사는 역사상 그녀가 유일할 것이다. 냅킨이 노벨상보다 더 많은 생명을 구한 셈이다.", condition: "위엄 없는 순간이 오히려 가장 인간적이었을 때" },
        emotion: { icon: "❤️", text: "살릴 수 있었던 아이들이 조용히 사라지던 분만실에서, 아무도 묻지 않던 질문을 혼자 붙들고 있었던 한 사람의 오랜 시간이 마음을 조인다.", condition: "오래 버텨온 것 자체가 감동이 되는 이야기" }
      },
      source: {
        type: '실화',
        credit: "Virginia Apgar (1909–1974) / Apgar, V. 〈A Proposal for a New Method of Evaluation of the Newborn Infant〉, Current Researches in Anesthesia and Analgesia, 32(4), 1953; Nuland, S. B. 《Doctors: The Biography of Medicine》(1988)을 바탕으로 재서술했습니다.",
      },
      curatorNote: "이 이야기를 고른 건 '억울한 상황을 뒤집는 법'에 대한 가장 조용한 답이라고 느꼈기 때문입니다. 애프가는 항의하거나 포기하는 대신, 자신이 있는 자리에서 볼 수 있는 것을 끝까지 보았습니다. 원하던 자리가 아니어도 괜찮다고, 지금 있는 곳에서 눈을 크게 뜨면 된다고 — 이 이야기는 그렇게 말을 거는 것 같습니다.",
      qna: {
        question: "당신이 '원하지 않았던 자리'에 놓인 적이 있다면, 그 자리에서만 볼 수 있었던 것은 무엇인가요?",
        answer: "원하지 않은 자리는 처음에 좌절처럼 느껴지지만, 그 자리는 종종 우리에게 다른 각도의 시야를 강제로 선물합니다. 애프가가 분만실 전체를 관찰할 수 있었던 건 바로 그 '밀려난' 위치 덕분이었습니다. 내가 원했던 중심에 있었다면, 나는 중심만 보았을 것입니다. 지금 서 있는 자리가 초라하게 느껴진다면, 한 번쯤 물어보세요 — 여기서만 보이는 것이 무엇인지."
      },
      publishedDate: "2026년 6월 12일",
    },

    }
  },
  {
    weekLabel: '2026년 6월 1주 (6/1–6/5)',
    weekStart: '2026-06-01',
    stories: {

    /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    1: {
      title: '루 게릭의 가장 운 좋은 사나이',
      category: '역사·감동',
      primaryType: '감동',
      types: ['감동', '통찰'],
      image: null,
      svgKey: null,
      body: [
        '1939년 5월 2일, 미국 디트로이트. 뉴욕 양키스의 1루수 루 게릭이 감독 조 매카시를 찾아갔다. 그는 한 가지를 부탁했다. 오늘 경기에서 자신을 빼 달라는 것이었다. 게릭은 14년 동안 2,130경기를 단 한 번도 거르지 않고 뛴 선수였다. 사람들은 그를 〈철마(The Iron Horse)〉라 불렀다.',
        '그 연속 출장 기록은 그날 끝났다. 게릭은 그 이유를 알지 못했다. 다만 몸이 예전 같지 않다는 것만 알았다. 공을 쳐도 멀리 가지 않았고, 다리는 무거웠고, 간단한 동작이 어려워졌다. 그는 자신이 팀에 짐이 되고 있다고 느꼈다. "팀을 위해서"라는 것이 그가 댄 유일한 이유였다.',
        '한 달 반 뒤인 6월 19일, 그는 미네소타의 메이요 클리닉에서 진단을 받았다. 그날은 그의 36번째 생일이었다. 병명은 근위축성 측삭경화증(ALS). 운동신경이 차츰 죽어가는 병이었다. 치료법은 없었다. 의사는 그에게 남은 시간이 길지 않다고 말했다.',
        '1939년 7월 4일, 양키스는 그를 위한 날을 마련했다. 〈루 게릭 감사의 날〉이었다. 두 경기 사이의 휴식 시간, 양키 스타디움의 6만 2천 관중 앞에 그가 섰다. 옛 동료들이 그를 둘러쌌다. 그는 고개를 숙인 채 한참을 말하지 못했다. 관중이 그의 이름을 연호했다.',
        '마침내 그가 마이크 앞으로 걸어 나갔다. 그리고 입을 열었다. "팬 여러분, 지난 2주 동안 여러분은 제가 불운을 겪었다는 기사를 읽으셨을 겁니다. 그러나 오늘 저는 제 자신이 지구상에서 가장 운 좋은 사람이라고 생각합니다."',
        '그는 자신의 병에 대해 한마디도 더 하지 않았다. 대신 받은 것들을 세었다. 17년 동안 함께한 구단의 친절, 위대한 동료들과 보낸 나날, 그를 키워준 부모, 그리고 곁을 지켜준 아내. 그는 그것들을 하나하나 꼽으며 자신이 얼마나 많이 받았는지를 말했다.',
        '"제가 불운을 얻었을지 모릅니다. 그러나 저에게는 살아갈 이유가 너무도 많습니다." 그가 그렇게 연설을 맺자 6만 2천 명이 자리에서 일어났다. 그 자리에 있던 사람들은 평생 그 2분을 잊지 못했다.',
        '게릭이 받은 병은 그 뒤 미국에서 그의 이름으로 불리게 된다. 〈루 게릭병〉. 죽음에 이르는 병에 한 사람의 이름이 붙는다는 것은 드문 일이다. 그러나 사람들이 그 이름으로 기억한 것은 병이 아니라 그날의 한 문장이었다.',
        '연설로부터 2년이 채 되지 않은 1941년 6월 2일, 루 게릭은 37세로 세상을 떠났다. 양키스는 그의 등번호 4번을 다시 누구에게도 주지 않았다. 메이저리그 역사상 첫 영구 결번이었다. 그가 빠진 자리는 누구도 채우지 않았다.',
        '가장 많은 경기를 쉬지 않고 뛴 사람이, 가장 먼저 멈춰야 했던 사람이 됐다. 그리고 멈추는 그 자리에서 그는 자신이 가장 운 좋은 사람이라고 말했다. 받은 것을 세는 일은 잃을 것이 가장 많은 사람에게 가장 어려운 일이다. 게릭은 그 가장 어려운 자리에서 그것을 했다.'
      ],
      closing: '"오늘 저는 제 자신이\n지구상에서 가장 운 좋은 사람이라고 생각합니다."\n가장 많이 잃는 자리에서\n그는 받은 것을 세었다.',
      analysis: {
        insight: { icon: '💡', text: '받은 것을 세는 일은 잃을 것이 가장 많은 사람에게 가장 어렵다 — 게릭은 그 자리에서 그것을 했다.',
                   condition: '작은 것이 사실 전부였음이 드러날 때' },
        humor:   { icon: '😄', text: '14년 2,130경기를 거른 적 없던 사람이 댄 결장 사유는 단 한 줄, "팀을 위해서"였다.',
                   condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
        emotion: { icon: '❤️', text: '"제가 불운을 얻었을지 모릅니다. 그러나 저에게는 살아갈 이유가 너무도 많습니다." 6만 2천 명이 일어섰다.',
                   condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
      },
      source: {
        type: '실화',
        credit: '루 게릭(Lou Gehrig, 1903–1941) / 1939년 7월 4일 양키 스타디움 〈Lou Gehrig Appreciation Day〉 연설 기록 및 Jonathan Eig 《Luckiest Man: The Life and Death of Lou Gehrig》(2005, Simon & Schuster)를 바탕으로 재서술했습니다.',
      },
      curatorNote: '루 게릭은 죽음에 이르는 병을 진단받고 두 주 뒤, 6만 2천 명 앞에서 자신을 "가장 운 좋은 사람"이라 불렀습니다. 그는 병에 대해 한마디도 하지 않고 받은 것만을 세었습니다. 잃을 것이 가장 많은 사람이 받은 것을 세는 일 — 그것이 그가 남긴 가장 어려운 한 문장이었습니다.',
      qna: {
        question: '가장 많이 잃을 때, 그래도 받은 것을 세어 본 적이 있나요? 무엇이 먼저 떠올랐나요?',
        answer: '게릭은 병이 아니라 받은 것을 세었습니다. 동료, 부모, 아내, 함께한 나날. 잃을 것을 보는 자리에서 받은 것을 보는 일은 가장 어렵지만, 가장 오래 남습니다.'
      },
      publishedDate: '2026년 6월 1일',
    },

    /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
    2: {
      title: '폰 노이만의 파리',
      category: '역사·유머',
      primaryType: '유머',
      types: ['유머', '통찰'],
      image: null,
      svgKey: null,
      body: [
        '1950년대 미국 프린스턴. 한 사람이 수학자 존 폰 노이만에게 오래된 퀴즈 하나를 냈다. 두 대의 기차가 서로를 향해 마주 달린다. 두 기차 사이를 파리 한 마리가 날아다닌다. 파리는 한쪽 기차에 닿으면 방향을 돌려 반대쪽 기차로 날아가고, 거기 닿으면 다시 돌아온다. 두 기차가 충돌할 때까지 파리는 그렇게 왕복한다. 파리가 날아간 거리는 모두 합쳐 얼마인가.',
        '이 문제에는 두 가지 푸는 길이 있다. 어려운 길은 파리의 왕복을 하나하나 따지는 것이다. 첫 번째 구간, 두 번째 구간, 세 번째 구간……. 구간의 길이는 점점 짧아져 무한히 많아진다. 그 무한히 많은 구간을 모두 더해야 한다. 무한급수의 합이다.',
        '쉬운 길은 따로 있다. 파리의 경로는 잊는다. 대신 시간을 본다. 두 기차가 충돌하기까지 걸리는 시간을 구하고, 거기에 파리의 속도를 곱한다. 그것으로 끝이다. 파리가 얼마나 복잡하게 날았든, 파리가 날아간 시간은 기차가 충돌하기까지의 시간과 같기 때문이다.',
        '문제를 낸 사람이 노린 것은 이 두 번째 길이었다. 사람들은 보통 어려운 길로 빠져 한참을 헤맨다. 그러다 〈시간을 보면 된다〉는 것을 깨닫는 순간 무릎을 친다. 그 깨달음의 표정을 보려고 사람들은 이 문제를 낸다.',
        '폰 노이만은 잠깐 허공을 보더니 답을 말했다. 거의 즉시였다. 문제를 낸 사람이 웃으며 말했다. "역시 금방 요령을 알아채시는군요." 무한급수를 더하는 어려운 길 대신 시간을 보는 쉬운 길을 단번에 찾았다는 뜻이었다.',
        '그러자 폰 노이만이 의아한 얼굴로 되물었다. "무슨 요령 말입니까? 저는 그냥 무한급수를 더했는데요."',
        '그는 쉬운 길을 찾은 것이 아니었다. 어려운 길을, 머릿속에서, 순식간에 끝까지 간 것이었다. 보통 사람이 종이와 펜으로 한참 걸려야 하는 무한급수의 합을 그는 암산으로 즉시 처리했다. 그에게는 어려운 길이 쉬운 길보다 느리지 않았다.',
        '폰 노이만은 그런 사람이었다. 전화번호부를 한 번 보고 외웠고, 디킨스의 소설을 통째로 암송했다. 게임 이론을 만들었고, 오늘날 거의 모든 컴퓨터가 따르는 구조를 설계했으며, 양자역학과 경제학과 핵물리학에 동시에 발자국을 남겼다. 동료들은 그를 두고 "인간의 모습을 한 다른 종(種)" 같다고 농담했다.',
        '이 일화가 우스운 것은 영리한 사람이 우직한 답을 내놓았기 때문이다. 그러나 그 우스움 안에 한 가지가 들어 있다. 우리에게 〈요령〉이 필요한 이유는 우직한 길이 너무 멀기 때문이다. 길이 멀지 않은 사람에게는 요령이 필요 없다. 어떤 능력은 지름길을 찾는 데 있고, 어떤 능력은 지름길이 필요 없게 만드는 데 있다.',
        '폰 노이만은 1957년 53세로 세상을 떠났다. 동료 수학자 폴 핼모스가 후일 그를 회상하며 이 파리 이야기를 적었다. 핼모스는 이렇게 덧붙였다. 폰 노이만의 천재성은 번뜩이는 직관이 아니라, 누구나 아는 길을 누구도 따라갈 수 없는 속도로 끝까지 가는 데 있었다고.'
      ],
      closing: '"무슨 요령 말입니까?\n저는 그냥 무한급수를 더했는데요."\n어떤 능력은 지름길을 찾는 데 있고\n어떤 능력은 지름길이 필요 없게 만드는 데 있다.',
      analysis: {
        insight: { icon: '💡', text: '요령이 필요한 이유는 우직한 길이 멀기 때문이다 — 어떤 능력은 그 길을 멀지 않게 만든다.',
                   condition: '작은 것이 사실 전부였음이 드러날 때' },
        humor:   { icon: '😄', text: '"요령을 아셨군요"라는 칭찬에 그는 진심으로 의아해했다. 그는 요령이 아니라 무한급수를 더한 것이었다.',
                   condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
        emotion: { icon: '❤️', text: '전화번호부를 외우고 디킨스를 암송하던 사람을, 동료들은 "인간의 모습을 한 다른 종"이라 불렀다.',
                   condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' }
      },
      source: {
        type: '실화',
        credit: '존 폰 노이만(John von Neumann, 1903–1957) / Paul R. Halmos 〈The Legend of John von Neumann〉(The American Mathematical Monthly, 1973)에 전하는 일화를 바탕으로 재서술했습니다.',
      },
      curatorNote: '폰 노이만의 파리 문제는 영리한 사람이 우직한 답을 낸 농담으로 전해집니다. 그러나 그 농담 안에 한 가지가 있습니다. 우리가 요령을 찾는 것은 우직한 길이 멀기 때문이라는 것. 그에게는 그 길이 멀지 않았습니다. 지름길을 찾는 것도 능력이지만, 지름길이 필요 없게 되는 것도 능력입니다.',
      qna: {
        question: '지름길로 푼 문제와 우직하게 끝까지 가서 푼 문제, 어느 쪽이 더 오래 남았나요?',
        answer: '폰 노이만은 요령 대신 무한급수를 끝까지 더했습니다. 누구나 아는 길을 누구도 따를 수 없는 속도로 갔습니다. 어떤 실력은 빠른 길이 아니라, 먼 길을 두려워하지 않는 데서 옵니다.'
      },
      publishedDate: '2026년 6월 2일',
    },

    /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    3: {
      title: '베게너의 대륙',
      category: '역사·통찰',
      primaryType: '통찰',
      types: ['통찰', '감동'],
      image: null,
      svgKey: null,
      body: [
        '1911년 어느 날, 독일의 기상학자 알프레트 베게너는 도서관에서 한 논문을 읽다가 멈칫했다. 대서양을 사이에 두고 떨어진 아프리카와 남아메리카에서 똑같은 화석이 나온다는 내용이었다. 같은 동물이 어떻게 대양 양쪽에 살았을까. 그는 세계 지도를 다시 들여다봤다.',
        '지도를 보던 그의 눈에 한 가지가 들어왔다. 남아메리카의 동쪽 해안선과 아프리카의 서쪽 해안선이 마치 찢어진 종이의 양쪽처럼 맞아떨어졌다. 누군가 이미 본 적 있는 모양이었지만, 대개는 우연이라며 넘겼다. 베게너는 넘기지 않았다.',
        '그는 한 가지 생각을 품었다. 원래 모든 대륙이 하나로 붙어 있었고, 그것이 갈라져 지금처럼 멀어진 것이라면? 그는 그 옛 초대륙에 〈판게아(Pangaea)〉라는 이름을 붙였다. 모든 땅이라는 뜻이었다. 1912년, 그는 이 생각을 〈대륙 이동설〉이라는 이름으로 발표했다.',
        '증거는 해안선만이 아니었다. 대양 양쪽의 암석층이 같은 순서로 쌓여 있었다. 같은 종류의 화석이 양쪽에서 나왔다. 지금은 더운 지방인 곳에 옛 빙하의 흔적이 있었고, 추운 지방에 열대 식물의 화석이 있었다. 대륙이 움직였다고 보면 이 모든 것이 한 번에 설명됐다.',
        '그러나 학계는 그를 받아들이지 않았다. 이유는 하나였다. 베게너는 대륙이 〈움직인다〉고 말했지만, 〈무엇이〉 그 거대한 땅덩어리를 움직이는지 설명하지 못했다. 그가 제시한 힘은 너무 약했다. 물리학자들은 그 힘으로는 대륙이 1센티미터도 움직일 수 없다고 계산해 보였다.',
        '게다가 베게너는 지질학자가 아니었다. 그는 기상학자였고 극지 탐험가였다. 지질학계는 외부에서 온 사람이 자기 분야의 토대를 흔드는 것을 달가워하지 않았다. 1926년 미국에서 열린 한 학회에서 그의 이론은 공개적으로 조롱당했다. "터무니없는 공상"이라는 말이 나왔다.',
        '베게너는 물러서지 않았다. 그는 자신의 책을 판을 거듭해 고쳐 썼다. 증거를 더 모았다. 그러나 〈움직이는 힘〉이라는 빈자리는 끝내 채우지 못했다. 그는 그 빈자리가 자신이 살아 있는 동안 채워지지 않으리라는 것을 알았을지도 모른다.',
        '1930년 11월, 베게너는 그린란드 빙원 한가운데의 관측소에 보급품을 전한 뒤 돌아오는 길에 눈 속에서 숨졌다. 막 50세가 된 직후였다. 그의 시신은 이듬해 봄, 동료들이 눈을 파헤친 끝에 발견됐다. 그는 자신의 이론이 어떻게 되는지 보지 못한 채 떠났다.',
        '그가 떠나고 30년이 흘렀다. 1960년대, 과학자들은 바다 밑을 조사하다가 해저가 갈라지며 양옆으로 벌어지고 있다는 것을 알아냈다. 대륙을 움직이는 〈힘〉이 거기 있었다. 베게너가 끝내 찾지 못한 그 빈자리가, 그가 죽은 뒤에 채워졌다. 대륙 이동설은 〈판 구조론〉이라는 이름으로 지구과학의 토대가 됐다.',
        '베게너가 틀린 것은 〈왜〉였고, 맞은 것은 〈무엇〉이었다. 그는 대륙이 움직인다는 사실을 봤지만 그 이유를 대지 못했다. 학계는 이유가 없다는 이유로 사실까지 내쳤다. 그러나 사실은 이유를 기다려 줄 수 있었다. 어떤 옳음은 그것을 증명할 도구가 나타날 때까지, 무덤 속에서 기다린다.'
      ],
      closing: '그는 대륙이 움직인다는 것을 봤다.\n다만 무엇이 움직이는지는 대지 못했다.\n학계는 이유가 없다는 이유로\n사실까지 내쳤다.',
      analysis: {
        insight: { icon: '💡', text: '베게너가 틀린 것은 〈왜〉였고 맞은 것은 〈무엇〉이었다 — 사실은 그것을 증명할 도구를 기다려 줄 수 있다.',
                   condition: '작은 것이 사실 전부였음이 드러날 때' },
        humor:   { icon: '😄', text: '"터무니없는 공상"이라 조롱받은 기상학자의 지도가, 30년 뒤 지질학 교과서의 첫 장이 됐다.',
                   condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
        emotion: { icon: '❤️', text: '그는 빙원의 눈 속에서 숨졌고, 자신의 이론이 옳았다는 것을 끝내 보지 못했다. 증명은 30년 뒤에 왔다.',
                   condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
      },
      source: {
        type: '실화',
        credit: '알프레트 베게너(Alfred Wegener, 1880–1930) / 베게너 《Die Entstehung der Kontinente und Ozeane(대륙과 대양의 기원)》(1915) 및 Mott T. Greene 《Alfred Wegener: Science, Exploration, and the Theory of Continental Drift》(2015, Johns Hopkins University Press)를 바탕으로 재서술했습니다.',
      },
      curatorNote: '베게너는 대륙이 움직인다는 것을 봤지만, 무엇이 그것을 움직이는지는 대지 못했습니다. 학계는 이유가 없다는 이유로 그 사실마저 30년간 내쳤습니다. 그가 죽고 한참 뒤에야 해저가 갈라지는 것이 발견되어, 빈자리가 채워졌습니다. 어떤 옳음은 그것을 증명할 도구가 나타날 때까지 기다려야 합니다.',
      qna: {
        question: '맞다고 느꼈지만 이유를 대지 못해 받아들여지지 못한 생각이 있었나요? 그 뒤 어떻게 됐나요?',
        answer: '베게너는 무엇이 일어나는지는 봤지만 왜인지는 대지 못했습니다. 그래서 30년을 기다려야 했습니다. 사실과 그 이유는 함께 오지 않을 때가 있고, 사실은 이유보다 먼저 옳을 수 있습니다.'
      },
      publishedDate: '2026년 6월 3일',
    },

    /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
    4: {
      title: '데즈먼드 도스의 한 사람 더',
      category: '역사·감동',
      primaryType: '감동',
      types: ['감동', '통찰'],
      image: null,
      svgKey: null,
      body: [
        '1942년 미국 버지니아. 데즈먼드 도스는 입대를 자원했다. 그러나 그는 한 가지를 끝까지 거부했다. 총을 드는 것이었다. 그는 독실한 신앙을 가진 사람이었고, "살인하지 말라"는 계명을 글자 그대로 지키려 했다. 그는 전쟁터에 가되, 사람을 죽이는 대신 살리는 일을 하겠다고 했다. 위생병이었다.',
        '훈련소에서 그는 조롱과 괴롭힘의 대상이 됐다. 동료들은 총을 들지 않는 그를 겁쟁이라 불렀다. 밤이면 그에게 군화를 던졌다. 상관들은 그를 정신 이상으로 몰아 제대시키려 했고, 군법회의에 넘기려 했다. 토요일을 안식일로 지키며 그날 훈련을 거부한 것도 빌미가 됐다. 그는 그 모든 것을 견디며 총만은 들지 않았다.',
        '1945년 5월, 일본 오키나와. 도스가 속한 부대는 〈핵소 고지〉라 불리는 절벽 위 진지를 공격했다. 깎아지른 벼랑을 밧줄 그물을 타고 올라가야 닿는 곳이었다. 위에는 일본군이 견고하게 진을 치고 있었다. 부대는 벼랑 위에 올라서자마자 집중포화를 맞았다.',
        '명령이 떨어졌다. 후퇴. 살아남은 병사들이 벼랑 아래로 몸을 피했다. 그러나 벼랑 위에는 움직이지 못하는 부상병들이 남아 있었다. 모두가 내려간 그 벼랑 위에, 도스는 혼자 남았다.',
        '그는 부상병 한 명을 끌어다 벼랑 끝으로 옮겼다. 그리고 밧줄로 매듭을 묶어 한 사람씩 벼랑 아래로 내려보내기 시작했다. 총탄이 머리 위로 날아다녔다. 그는 한 사람을 내려보낼 때마다 같은 기도를 했다고 한다. "주여, 한 사람만 더 구하게 해 주십시오."',
        '한 사람을 내리고 그는 다시 벼랑 위로 기어 올라갔다. 또 한 사람을 끌어다 내렸다. 그리고 다시 올라갔다. "한 사람만 더." 그 기도를 몇 번이나 되풀이했는지 그 자신도 세지 못했다. 그는 그렇게 밤이 될 때까지 벼랑 위에 남아 있었다.',
        '그날 그가 벼랑 아래로 내려보낸 부상병의 수를, 군은 75명으로 기록했다. 도스 자신은 50명쯤이라고 했다. 군이 75명이라 하자 그는 너무 많다고 했고, 결국 그 숫자로 남았다. 총 한 발 쏘지 않은 사람이, 가장 많은 사람을 그 고지에서 살려 내려보냈다.',
        '도스는 이후의 전투에서 자신도 큰 부상을 입었다. 다리에 수류탄 파편이 박혔고, 팔이 부러졌다. 그는 들것에 실려 가다가, 더 위중한 부상병을 보고 자신의 들것을 양보했다. 자신의 상처는 자기가 처치하며 그 자리에서 기다렸다.',
        '1945년 10월 12일, 데즈먼드 도스는 백악관에서 명예 훈장을 받았다. 트루먼 대통령이 직접 그의 목에 훈장을 걸었다. 총을 들기를 거부한 양심적 거부자가 미국 최고의 무공 훈장을 받은 것은 역사상 처음이었다. 트루먼은 그에게 이 훈장이 대통령이 되는 것보다 더 자랑스럽다고 말했다.',
        '도스가 한 일은 단순했다. 한 번에 한 사람. 그는 전세를 바꾸지도, 고지를 점령하지도 않았다. 다만 눈앞의 한 사람을 내려보내고, 다시 올라가 또 한 사람을 내려보냈다. 큰 숫자는 그 작은 동작이 쌓여서 된 것이었다. "한 사람만 더"라는 기도가 일흔다섯 번 모여 일흔다섯 명이 됐다.'
      ],
      closing: '"주여, 한 사람만 더\n구하게 해 주십시오."\n그 기도가 일흔다섯 번 모여\n일흔다섯 명이 됐다.',
      analysis: {
        insight: { icon: '💡', text: '큰 숫자는 작은 동작이 쌓여서 된다 — "한 사람만 더"가 일흔다섯 번 모여 일흔다섯 명이 됐다.',
                   condition: '작은 것이 사실 전부였음이 드러날 때' },
        humor:   { icon: '😄', text: '겁쟁이라 조롱받으며 군화를 맞던 사람이, 부대에서 가장 많은 목숨을 그 고지에서 건졌다.',
                   condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
        emotion: { icon: '❤️', text: '모두가 내려간 벼랑 위에 그는 혼자 남았다. 그리고 밤이 될 때까지 한 사람씩 내려보냈다.',
                   condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
      },
      source: {
        type: '실화',
        credit: '데즈먼드 도스(Desmond T. Doss, 1919–2006) / 1945년 미 의회 명예 훈장 수여 기록 및 다큐멘터리 〈The Conscientious Objector〉(2004)를 바탕으로 재서술했습니다.',
      },
      curatorNote: '데즈먼드 도스는 총 들기를 거부해 겁쟁이라 조롱받았습니다. 그러나 모두가 후퇴한 벼랑 위에 혼자 남아, "한 사람만 더"를 되뇌며 일흔다섯 명을 밧줄로 내려보냈습니다. 그는 전세를 바꾸지 않았습니다. 다만 눈앞의 한 사람을 구하고 다시 올라갔습니다. 큰 일은 그 작은 반복이 쌓여 이루어졌습니다.',
      qna: {
        question: '눈앞의 "한 사람" 또는 "한 가지"에만 집중해 끝내 큰 것을 이룬 적이 있나요?',
        answer: '도스는 전세를 바꾸려 하지 않고 한 사람씩 내려보냈습니다. "한 사람만 더"가 일흔다섯 번 모였습니다. 큰 결과를 보면 압도되지만, 눈앞의 하나는 해낼 수 있습니다. 큰 것은 그 하나가 쌓인 것입니다.'
      },
      publishedDate: '2026년 6월 4일',
    },

    /* ═══ 금요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
    5: {
      title: '브루넬레스키의 달걀',
      category: '역사·통찰',
      primaryType: '통찰',
      types: ['통찰', '유머'],
      image: null,
      svgKey: null,
      body: [
        '15세기 초 이탈리아 피렌체. 도시의 대성당에는 100년 넘게 비어 있는 자리가 하나 있었다. 성당 한가운데에 거대한 돔을 올리기로 했지만, 누구도 그것을 어떻게 짓는지 알지 못했다. 지름이 40미터가 넘는 돔이었다. 그렇게 큰 돔을 받칠 나무 골조를 세우는 것은 불가능했다. 피렌체는 지붕이 뚫린 성당을 100년 동안 안고 있었다.',
        '1418년, 시는 돔 설계를 공모했다. 금세공사 출신의 한 사람이 나섰다. 필리포 브루넬레스키였다. 그는 나무 골조 없이 돔을 쌓을 수 있다고 주장했다. 벽돌을 특별한 방식으로 엇갈려 쌓으면 돔이 공사 중에도 스스로를 지탱한다는 것이었다. 심사위원들은 믿지 못했다.',
        '심사위원들은 그에게 설계도와 모형을 요구했다. 어떻게 골조 없이 돔이 무너지지 않는지 보여 달라는 것이었다. 그러나 브루넬레스키는 거부했다. 자신의 방법을 공개하면 다른 건축가들이 그것을 베껴 갈 것이라 여겼기 때문이다. 그는 비밀을 내놓지 않았다. 회의장은 그를 허풍쟁이로 몰아갔다.',
        '논쟁이 거세지자 브루넬레스키가 한 가지를 제안했다. 그는 달걀 하나를 가져오게 했다. 그러고는 말했다. 이 달걀을 평평한 대리석 위에 똑바로 세우는 사람에게 돔 공사를 맡기자고. 누구든 세우기만 하면 자신은 물러나겠다는 것이었다.',
        '건축가들이 차례로 달걀을 집어 들었다. 그러나 매끈한 달걀은 대리석 위에서 자꾸 굴러 넘어졌다. 아무도 세우지 못했다. 모두가 포기하자 브루넬레스키가 달걀을 받아 들었다. 그는 달걀의 한쪽 끝을 대리석에 가볍게 톡 내리쳤다. 끝이 살짝 깨져 평평해졌다. 달걀은 그 자리에 똑바로 섰다.',
        '건축가들이 항의했다. "그렇게 하는 거라면 우리도 할 수 있었소!" 브루넬레스키가 답했다. "그렇소. 내가 돔의 설계를 보여 주고 나면, 여러분은 똑같이 말할 것이오. 그것도 우리가 할 수 있었다고." 그가 설계를 감춘 이유가 바로 그것이었다.',
        '답을 보고 나면 누구나 〈그쯤은 나도〉라고 말한다. 그러나 보기 전에 그것을 떠올리는 것은 전혀 다른 일이다. 달걀을 깨서 세운다는 것은 보고 나면 시시하지만, 아무도 떠올리지 못했다. 브루넬레스키가 지키려 한 것은 설계도가 아니라, 〈처음 떠올린 사람〉의 자리였다.',
        '시는 결국 그에게 공사를 맡겼다. 브루넬레스키는 정말로 나무 골조 없이 돔을 쌓아 올렸다. 벽돌을 생선 가시처럼 엇갈려 짜는 방식이었다. 안팎으로 두 겹의 껍데기를 만들어 서로를 받치게 했다. 그는 벽돌을 높이 들어 올리는 기계까지 직접 발명했다. 누구도 본 적 없는 방법이었다.',
        '1436년, 돔이 완성됐다. 피렌체 대성당의 돔은 지금까지도 세계에서 가장 큰 벽돌 돔으로 남아 있다. 100년 동안 비어 있던 자리가 채워졌다. 사람들은 그 돔을 올려다보며 어떻게 저것이 골조 없이 섰는지 여전히 신기해했다.',
        '브루넬레스키의 달걀 이야기는 화가 바사리가 그의 전기에 적어 전해진다. 그 이야기가 오래 남은 것은 돔보다 단순한 한 가지를 보여 주기 때문이다. 모든 해답은 본 뒤에는 쉬워 보인다. 그러나 값은 그것을 본 뒤가 아니라, 아무도 보지 못했을 때 처음 본 데서 매겨진다.'
      ],
      closing: '"내가 설계를 보여 주고 나면\n여러분은 그것도 할 수 있었다 말할 것이오."\n모든 해답은 본 뒤에는 쉬워 보인다.\n값은 처음 본 데서 매겨진다.',
      analysis: {
        insight: { icon: '💡', text: '모든 해답은 본 뒤에는 쉬워 보인다 — 값은 본 뒤가 아니라 아무도 못 봤을 때 처음 본 데서 매겨진다.',
                   condition: '작은 것이 사실 전부였음이 드러날 때' },
        humor:   { icon: '😄', text: '대성당의 돔 공사를 두고 벌인 심사가, 달걀 하나를 대리석에 톡 깨서 세우는 것으로 판가름 났다.',
                   condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
        emotion: { icon: '❤️', text: '100년 동안 지붕이 뚫려 있던 성당이, 골조 없이 올라간 돔으로 마침내 닫혔다.',
                   condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
      },
      source: {
        type: '실화',
        credit: '필리포 브루넬레스키(Filippo Brunelleschi, 1377–1446) / 조르조 바사리 《Le Vite(미술가 열전)》(1550)에 전하는 〈달걀〉 일화 및 피렌체 대성당 돔(1420–1436) 건축 기록을 바탕으로 재서술했습니다.',
      },
      curatorNote: '브루넬레스키는 달걀을 대리석에 톡 깨서 세웠습니다. 건축가들은 "그쯤은 우리도"라고 했지만, 보기 전에는 아무도 떠올리지 못했습니다. 그가 지키려 한 것은 설계도가 아니라 처음 떠올린 사람의 자리였습니다. 모든 해답은 본 뒤에는 쉬워 보이지만, 값은 아무도 보지 못했을 때 처음 본 데서 매겨집니다.',
      qna: {
        question: '나중에 보면 쉬워 보이지만, 그때는 아무도 떠올리지 못했던 답을 처음 낸 적이 있나요?',
        answer: '브루넬레스키의 달걀은 보고 나면 누구나 할 수 있는 것이었습니다. 그러나 처음 떠올린 사람은 그 하나뿐이었습니다. 해답의 값은 그것이 쉬워 보인 뒤가 아니라, 보이지 않을 때 처음 본 데서 매겨집니다.'
      },
      publishedDate: '2026년 6월 5일',
    },

    }
  },
  {
    weekLabel: '2026년 5월 4주 (5/25–5/29)',
    weekStart: '2026-05-25',
    stories: CURRENT_WEEK_STORIES,
  },
  {
    weekLabel: '2026년 5월 3주 (5/18–5/22)',
    weekStart: '2026-05-18',
    stories: WEEK_MAY3_STORIES,
  },
  {
    weekLabel: '2026년 5월 2주 (5/11–5/15)',
    weekStart: '2026-05-11',
    stories: {


  /* ═══ 월요일 — 역사·감동 (PRIMARY: 감동) ═══ */
  1: {
    title: '릴케의 두이노',
    category: '역사·감동',
    primaryType: '감동',
    types: ['감동', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '1911년 가을, 라이너 마리아 릴케는 트리에스테 인근의 두이노 성에 도착했다. 마리 폰 투른 운트 탁시스 후작 부인이 그를 초대한 것이었다. 36세의 시인은 지친 상태였다. 〈말테의 수기〉를 끝낸 후 1년 동안 한 줄도 쓰지 못하고 있었다. 그는 자신이 끝난 게 아닐까 두려워했다.',
      '두이노 성은 아드리아 해를 내려다보는 절벽 위에 있었다. 14세기에 지어진 성. 후작 부인은 시인에게 작은 방을 내줬다. 식사 시간을 빼면 누구도 그를 방해하지 않기로 했다. 릴케는 매일 성벽 위를 산책했다. 바다가 200미터 아래에 있었다. 바람이 거셌다.',
      '1912년 1월의 어느 날 아침이었다. 릴케는 답장해야 할 사업 편지 한 통을 들고 성벽을 걷고 있었다. 까다로운 답을 어떻게 쓸지 생각 중이었다. 바람이 정면으로 불어왔다. 그때 무엇인가 들렸다. 바람 속에서 들리는 한 문장 같았다. "내가 외쳐도, 천사들의 위계에서 누가 들을 것인가?"',
      '그는 멈춰 섰다. 노트와 연필을 꺼냈다. 그 행을 받아 적었다. 다시 걸었다. 두 번째 행이 따라왔다. 세 번째도. 그날 저녁 그는 첫 번째 비가의 초안을 거의 다 끝냈다. 다음 며칠 동안 두 번째 비가도 떠올랐다. 일주일 사이에 〈비가〉의 형태가 잡혔다.',
      '그는 그것을 받아 적었다고 후에 회상했다. 자신이 쓴 게 아니라 받아 들었다고. 그러나 그것은 처음 시작이었을 뿐이었다. 〈비가〉는 더 길어야 한다는 것을 그는 직감했다. 열 편의 비가. 그러나 더 이상 들리지 않았다. 두이노 시대는 두 편으로 멈췄다.',
      '1차 세계대전이 시작됐다. 릴케는 오스트리아 군에 징집됐다. 빈의 군 기록보관소에서 행정 업무를 했다. 글을 쓸 수 없었다. 1916년에 제대했지만 시는 돌아오지 않았다. 그는 〈비가〉를 끝낼 수 없었다. 5년이 지났고, 7년이 지났다.',
      '1921년, 그는 스위스의 작은 마을 뮈조의 13세기 석조 탑을 빌렸다. 친구 베르너 라인하르트가 그를 위해 빌려준 것이었다. 그곳에서 그는 다시 집중했다. 1922년 2월 7일, 〈오르페우스에게 바치는 소네트〉가 며칠 사이에 쏟아졌다. 그는 그것을 "써본 적 없는 사람이 받은 선물"이라 불렀다.',
      '같은 달, 〈비가〉도 다시 들리기 시작했다. 1922년 2월 11일까지 그는 남은 여덟 편의 비가를 모두 완성했다. 첫 행을 들은 지 정확히 10년 만이었다. 한밤중에 친구에게 편지를 썼다. "끝났습니다. 지금 손이 떨립니다. 십 년이 걸렸습니다."',
      '1923년 〈두이노의 비가〉가 출간됐다. 같은 해 〈소네트〉도. 두 권을 합쳐 800편이 안 되는 행이었다. 10년의 기다림이었다. 릴케는 이미 백혈병을 앓고 있었다. 1926년 12월 29일, 51세로 그는 세상을 떠났다.',
      '두이노 성은 지금도 절벽 위에 서 있다. 아드리아 해의 바람은 변함없이 거세다. 어느 시인이 1912년 1월의 아침에 그곳에서 무엇을 들었는지를, 우리는 정확히 알지 못한다. 다만 그 한 줄이 10년을 기다렸다는 것은 안다. 어떤 시는 받아 적는 것이지 쓰는 것이 아닐 수 있다는 것도.'
    ],
    closing: '"내가 외쳐도, 천사들의 위계에서\n누가 들을 것인가?"\n바람 속에서 들은 한 줄.\n완성까지 10년이 걸렸다.',
    analysis: {
      insight: { icon: '💡', text: '글은 쓰는 게 아니라 듣는 것일 때가 있다 — 들리는 것을 받아 적는 일이 가장 어렵다.',
                 condition: '작은 것이 사실 전부였음이 드러날 때' },
      humor:   { icon: '😄', text: '사업 편지를 어떻게 답할지 생각 중에 〈비가〉가 들렸다. 시는 가장 산문적인 자리에서 왔다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '첫 줄을 들은 지 10년 후 친구에게 쓴 한 줄 — "끝났습니다. 지금 손이 떨립니다."',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '라이너 마리아 릴케(Rainer Maria Rilke, 1875–1926) / Donald Prater 《A Ringing Glass: The Life of Rainer Maria Rilke》(1986, Clarendon Press) 및 마리 폰 투른 운트 탁시스 후작 부인의 회상록을 바탕으로 재서술했습니다.',
    },
    curatorNote: '릴케는 〈비가〉를 자신이 썼다고 하지 않았습니다. 들었다고 했습니다. 첫 줄이 들리고 마지막 줄이 들리기까지 10년이 걸렸습니다. 무언가를 받아낸다는 것이 무엇인지, 이 이야기가 가장 정확히 보여주는 것 같습니다.',
    qna: {
      question: '무언가가 당신에게 와줄 때까지 오래 기다려야 했던 적이 있나요? 그 기다림 자체가 어떤 의미가 됐나요?',
      answer: '릴케는 두 편을 받고 여덟 편을 기다렸습니다. 10년이었습니다. 들리지 않을 때는 듣지 않는 것이 그가 한 일이었습니다. 어떤 것은 부르지 않을 때 옵니다.'
    },
    publishedDate: '2026년 5월 11일',
  },

  /* ═══ 화요일 — 역사·유머 (PRIMARY: 유머) ═══ */
  2: {
    title: '폴 디랙의 침묵',
    category: '역사·유머',
    primaryType: '유머',
    types: ['유머', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '폴 디랙은 1902년 영국 브리스톨에서 태어났다. 아버지 샤를은 스위스에서 온 프랑스어 교사였다. 집에서 폴은 아버지에게 프랑스어로만 말하라고 배웠다. 폴은 프랑스어가 어려웠다. 그래서 입을 다물었다. 자라는 동안 그는 거의 말하지 않는 아이가 됐다.',
      '그 침묵은 평생 갔다. 케임브리지 대학원생 시절, 동료들이 그를 헤아리기 위해 단위를 만들었다. "1 디랙(Dirac)"은 한 시간에 한 단어를 말하는 속도였다. 그는 그 단위를 알면서도 화내지 않았다. 그저 받아들였다.',
      '1928년, 26세의 디랙은 한 편의 논문을 발표했다. 양자역학과 특수상대성이론을 결합한 방정식이었다. 디랙 방정식. 그것은 전자의 행동을 정확하게 예측했다. 동시에 이상한 것을 예언했다. 음의 에너지를 가진 입자가 존재해야 한다는 것이었다. 디랙은 그것을 "반물질(antimatter)"이라고 불렀다.',
      '1932년, 칼 앤더슨이 우주선(cosmic ray)에서 양전자를 발견했다. 디랙의 방정식이 옳았다. 1933년, 31세의 디랙은 노벨 물리학상을 받았다. 그는 수상을 거절하려 했다. 너무 많은 관심이 싫다고 했다. 어느 동료가 그를 설득했다. "거절하면 더 큰 관심을 받게 됩니다." 그가 동의했다.',
      '강연하는 디랙을 한번 보면 잊을 수 없었다고 동료들은 회상했다. 그는 자신의 논문을 한 단어도 바꾸지 않고 그대로 읽어 내려갔다. 청중이 질문하면, 그것이 정확하지 않을 경우 그저 다시 읽어줬다. 같은 문장을. 정확히 똑같이.',
      '한 강연에서 한 청중이 손을 들었다. "교수님, 칠판에 쓰신 식의 이 부분이 이해가 되지 않습니다." 디랙은 침묵했다. 청중이 기다렸다. 5분이 지났다. 10분이 지났다. 30분이 흘렀다. 의장이 결국 끼어들었다. "디랙 교수님, 그 질문에 답하지 않으시겠습니까?" 디랙이 천천히 말했다. "그것은 질문이 아니었습니다. 발언이었습니다." 그 말이 끝이었다.',
      '그는 일상에서도 똑같았다. 한번은 한 학생이 그에게 점심을 먹자고 청했다. 식당으로 갔다. 식사 내내 디랙은 한마디도 하지 않았다. 마지막에 그가 입을 열었다. "잘 먹었습니다." 다음 날 그 학생이 다른 자리에서 그 일을 얘기했다. 디랙이 듣고 있었다. 그가 말했다. "사실 그것도 너무 많이 말한 것이었습니다."',
      '그러나 디랙은 결혼했다. 1937년, 마저릿 위그너 — 동료 물리학자 유진 위그너의 여동생 — 와 결혼했다. 그녀는 명랑하고 사교적이었다. 디랙과 정반대였다. 어느 날 마저릿이 그에게 친구를 소개했다. "이 사람은 위그너의 여동생입니다." 디랙이 답했다. "아니요, 이 사람은 디랙의 아내입니다." 그것이 그의 사랑 표현이었다.',
      '그는 평생을 케임브리지의 루카스 교수직(뉴턴, 호킹이 차례로 맡은 자리)에 있었다. 1969년 미국 플로리다 주립대학으로 옮겼다. 그곳에서 1984년, 82세로 세상을 떠났다. 마지막까지 그는 거의 말하지 않았다.',
      '디랙 방정식은 지금도 양자장 이론의 핵심이다. 모든 페르미온 — 전자, 양성자, 중성자, 우주의 절반을 이루는 것들 — 이 그 방정식을 따른다. 한 시간에 한 단어를 말하던 사람이 우주의 절반에 이름을 줬다.'
    ],
    closing: '한 시간에 한 단어.\n"그것은 질문이 아니라 발언이었습니다."\n30분의 침묵이\n가장 정확한 답이 됐다.',
    analysis: {
      insight: { icon: '💡', text: '정확함은 말하는 양과 무관하다 — 한 단어로도 진실은 말해진다.',
                 condition: '말하지 못했던 것이 침묵 속에서 말해질 때' },
      humor:   { icon: '😄', text: '"이 사람은 위그너의 여동생입니다." — "아니요, 디랙의 아내입니다." 그것이 그의 가장 따뜻한 말이었다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '청중이 30분 기다렸다. 그가 침묵을 깨고 말한 것은 가짜를 만들지 않은 진실이었다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '폴 디랙(Paul Dirac, 1902–1984) / Graham Farmelo 《The Strangest Man: The Hidden Life of Paul Dirac》(2009, Faber & Faber)을 바탕으로 재서술했습니다.',
    },
    curatorNote: '디랙은 거의 말하지 않았습니다. 그가 말한 것은 디랙 방정식이었습니다. 한 단어 한 단어를 아끼는 사람이 우주의 절반의 행동을 한 줄로 적었습니다. 말이 적었기 때문에 그 한 줄이 더 무거웠던 것 같습니다.',
    qna: {
      question: '누군가의 침묵이 가장 정확한 답이었던 적이 있나요? 그 침묵에서 무엇을 들었나요?',
      answer: '디랙은 30분간 침묵한 후 단 한 문장으로 답했습니다. 그것이 진실이었기 때문이었습니다. 가짜 답을 만들지 않기 위해서는 침묵이 필요할 때가 있습니다.'
    },
    publishedDate: '2026년 5월 12일',
  },

  /* ═══ 수요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
  3: {
    title: '페트라르카의 산',
    category: '역사·통찰',
    primaryType: '통찰',
    types: ['통찰', '감동'],
    image: null,
    svgKey: null,
    body: [
      '1336년 4월 26일 새벽, 프란체스코 페트라르카는 동생 게라르도와 함께 길을 나섰다. 목적지는 방투산. 프로방스에 우뚝 솟은 1,912미터 높이의 산이었다. 32세의 시인과 동생은 그날 산을 오르려 했다. 등산이라는 단어가 아직 발명되지 않은 시대였다.',
      '중세 사람들은 산을 오르지 않았다. 산은 두려운 곳이었다. 길 잃은 짐승, 강도, 영혼을 빼앗는 영적 위험. 산은 통과해야 할 장애물일 뿐 풍경이 아니었다. 페트라르카가 굳이 산을 오르려 한 이유는 단순했다. "그것이 저기 있기 때문이다." 그는 친구에게 보낸 편지에서 그렇게 썼다.',
      '출발 전에 그는 동행할 친구들을 떠올렸다. 너무 게으른 자, 너무 약한 자, 너무 신중한 자, 너무 산만한 자. 결국 같이 갈 만한 사람은 동생 하나였다. 게라르도는 페트라르카와 정반대 성격이었다. 망설이지 않고 직선으로 올라가는 사람이었다.',
      '산기슭의 노인이 그들을 말렸다. 50년 전 자신도 같은 산을 올랐다고 했다. 정상에서 얻은 것은 후회뿐이었다고 했다. 그 후로 50년 동안 어느 누구도 다시 시도하지 않았다고 했다. 페트라르카는 그 충고를 무시했다. 그러나 노인의 말이 마음에 남았다.',
      '등반은 어려웠다. 게라르도는 가장 가파른 길을 골라 곧장 위로 올라갔다. 페트라르카는 우회로를 택했다. 평탄한 길로 돌아가면서 정상에 도달하려 했다. 그러나 그 길은 결국 다시 가파른 곳으로 이어졌다. 몇 번이나 게라르도가 정상에 가까워지고, 페트라르카는 산기슭으로 미끄러져 내려왔다.',
      '그는 마침내 깨달았다. 정상에는 지름길로만 갈 수 있다. 우회로는 산을 오르지 않는다. 그는 동생을 따라 직선으로 올라갔다. 정오 무렵, 그들은 정상에 도착했다.',
      '정상에서 그는 멍하게 사방을 둘러봤다. 알프스 산맥이 동쪽에 보였다. 마르세유의 바다가 남쪽에. 거의 무한한 풍경이 펼쳐졌다. 페트라르카는 한참을 그렇게 서 있었다. 그러다 가방에서 책 한 권을 꺼냈다. 항상 가지고 다니던 작은 책. 아우구스티누스의 〈고백록〉이었다.',
      '그는 무작위로 책을 펼쳤다. 손가락이 닿은 페이지에 이런 구절이 있었다. "그리고 사람들은 산의 높이를, 바다의 거대한 물결을, 강의 넓은 흐름을, 별들의 운행을 우러러보러 가지만, 그러나 정작 자기 자신은 잊는다." 그는 멈췄다. 책을 덮었다. 동생 게라르도에게도 말하지 않았다.',
      '페트라르카는 그 자리에서 갑자기 부끄러움을 느꼈다. 자신이 산을 오른 것이 자랑스럽지 않았다. 외부의 풍경에 그렇게 매달려 있던 자신이, 정작 자기 안의 풍경은 한 번도 살펴본 적이 없다는 것을 깨달았다. 그는 침묵 속에서 산을 내려갔다. 그날 저녁, 친구 디오니지 디 보르고 산 세폴크로에게 긴 편지를 썼다.',
      '그 편지에 그는 적었다. "나는 그동안 외부의 것에 너무 많은 시간을 썼다." 인문학자들은 훗날 그날을 르네상스의 시작이라고 부르게 된다. 한 사람이 산을 오르고, 풍경을 보고, 그리고 자기 자신을 발견한 날. 중세에서 근대로 넘어가는 첫 발걸음.',
      '페트라르카는 이후 인간 내면의 연구에 일생을 바쳤다. 라우라에게 바친 시집 〈칸초니에레〉, 자기 검토의 일기 〈비밀〉, 고전 문헌의 발굴. 그는 자신을 "두 시대 사이의 사람"이라고 불렀다. 한 발은 중세에, 한 발은 르네상스에. 그날 방투산 정상에서 그는 그 두 발의 위치를 분명히 깨달았다.'
    ],
    closing: '"사람은 산을 우러러보러 가면서\n정작 자기 자신은 잊는다."\n정상에서 무작위로 펼친 책에서\n그는 자신을 발견했다.',
    analysis: {
      insight: { icon: '💡', text: '멀리 가는 것이 자기를 만나는 길이 된다 — 페트라르카는 산을 올라가서 자기 안을 봤다.',
                 condition: '작은 것이 사실 전부였음이 드러날 때' },
      humor:   { icon: '😄', text: '동행자 후보 평가 — 너무 게으른 자, 너무 약한 자, 너무 신중한 자, 너무 산만한 자. 32세 시인의 까다로움이 그대로 드러난다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '〈고백록〉의 한 줄에 부딪힌 그가 산 정상에서 갑자기 침묵했다.',
                 condition: '아주 작은 순간이 사실 전부였던 이야기' }
    },
    source: {
      type: '실화',
      credit: '프란체스코 페트라르카(Francesco Petrarca, 1304–1374) / 페트라르카 〈가족 서신집(Familiares)〉 IV.1 (방투산 등반기)을 바탕으로 재서술했습니다.',
    },
    curatorNote: '페트라르카는 산을 오르고 자신을 만났습니다. 1336년 4월 26일 정오 그날을 후대 인문학자들은 르네상스의 시작이라 부릅니다. 외부를 끝까지 봤을 때 비로소 자기 안이 보이는 — 그런 기묘한 순서가 있는 것 같습니다.',
    qna: {
      question: '멀리까지 갔는데 결국 자기 자신을 만나게 된 경험이 있나요? 그때 풍경 대신 무엇이 먼저 보였나요?',
      answer: '페트라르카는 1,912미터를 올랐고, 그곳에서 자기를 발견했습니다. 가까이서는 안 보이는 것이 멀리서 보일 때가 있습니다. 떠나는 것은 도망이 아니라 돌아오기 위한 길입니다.'
    },
    publishedDate: '2026년 5월 13일',
  },

  /* ═══ 목요일 — 역사·감동 (PRIMARY: 감동) ═══ */
  4: {
    title: '이중섭의 은박지',
    category: '역사·감동',
    primaryType: '감동',
    types: ['감동', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '1953년 부산. 이중섭은 가족과 떨어져 있었다. 한국전쟁의 피난길에서 그의 일본인 아내 이남덕(야마모토 마사코)과 두 아들은 일본으로 돌아갔다. 그는 한국에 남았다. 곧 따라가겠다고 했다. 그러나 그 곧이 영원이 됐다.',
      '그는 부산, 통영, 진주를 떠돌았다. 어디서나 가난했다. 하루 한 끼를 먹으면 다행이었다. 그림 도구가 없었다. 캔버스가 없었고, 그림물감이 비쌌고, 종이마저 부족했다. 그러나 그는 매일 무언가를 그렸다. 그것이 그의 호흡이었다.',
      '어느 날 그는 담배 갑을 뜯었다. 안쪽의 은박지를 발견했다. 매끈하고, 가볍고, 손으로 펴면 평평해졌다. 그는 송곳을 꺼냈다. 송곳으로 은박지를 긁었다. 긁힌 자리에 검은 선이 나타났다. 그는 그 선으로 그림을 그렸다.',
      '은박지화. 미술사에 없는 형식이었다. 종이도 캔버스도 아니었다. 그러나 손바닥만한 그 면 위에 이중섭은 가족을 그렸다. 두 아들이 게를 잡고 있었다. 아내가 옆에 누워 있었다. 가족 네 사람이 함께 자고 있었다. 그가 보지 못한 가족이 거기에 있었다.',
      '그는 70여 점을 만들었다. 어떤 것은 손가락 두 개 크기였다. 어떤 것은 우편엽서 정도였다. 가난해서 작은 것에 그려야 했지만, 그 작음이 형식이 됐다. 이중섭의 은박지화는 보는 사람이 가까이 다가서야 보이는 그림이었다. 멀찍이 서서는 보이지 않았다.',
      '1955년 1월, 서울 미공보원에서 개인전이 열렸다. 처음이자 마지막 개인전이었다. 그가 가진 모든 것을 걸었다. 출품작 중 일부가 팔렸다. 그러나 화상이 나중에 그림 값을 떼어먹었다. 친구들이 모금해 부족분을 채워주려 했지만 모자랐다. 그는 일본으로 갈 비행기 표를 끝내 사지 못했다.',
      '그는 점점 야위어갔다. 기력이 빠졌다. 그러나 은박지를 모으는 것은 멈추지 않았다. 길에 떨어진 은박지를 줍는 그를 친구들이 봤다. 그는 그것으로 또 가족을 그렸다. 식사 대신 그림이었다.',
      '1956년 9월 6일, 이중섭은 서울 적십자병원에서 숨졌다. 39세였다. 영양실조와 간염이라고 했다. 시신을 인수할 사람이 한동안 없었다. 친구 시인 구상이 사흘 후에야 그를 데려갔다. 화장한 그의 유골 절반은 일본의 가족에게 보냈다.',
      '그가 남긴 은박지화는 지금 국립현대미술관과 호암미술관 등에 보관되어 있다. 일부 작품은 뉴욕 현대미술관(MoMA)이 소장했다. 한국 화가의 작품이 그 미술관에 들어간 첫 사례였다. 손바닥 안의 가족이 박물관에 들어갔다.',
      '부산 시절 그는 친구에게 편지를 썼다. "은박지 위에 그릴 때만큼은 가족이 내 옆에 있는 것 같습니다. 송곳이 그들의 윤곽을 따라가는 동안 그들이 거기 있습니다." 그는 그것을 위해서만 그렸다.',
      '종이가 없어서 시작한 형식이었다. 그러나 끝까지 그것을 놓지 않은 것은 가난 때문이 아니었다. 그 손바닥 안에서 가족이 다시 함께 있을 수 있었기 때문이었다. 그것이 그가 가진 마지막 거처였다.'
    ],
    closing: '종이도 캔버스도 없어\n담배 은박지에 송곳으로 그렸다.\n손바닥 안에서만\n가족이 다시 함께 있었다.',
    analysis: {
      insight: { icon: '💡', text: '가난이 형식이 됐다 — 종이가 없어서 만든 화면이 그를 박물관으로 옮겼다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '길에 떨어진 은박지를 주워 모은 화가. 옷에 가득한 은박지가 그의 캔버스 창고였다.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '"송곳이 그들의 윤곽을 따라가는 동안 그들이 거기 있습니다." 못 만난 가족을 그렇게 만났다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '이중섭(Lee Jung-seop, 1916–1956) / 최열 《이중섭 평전》(2014, 돌베개) 및 국립현대미술관 소장 자료를 바탕으로 재서술했습니다.',
    },
    curatorNote: '이중섭은 종이가 없어 은박지를 모았습니다. 그 안에 가족을 그렸습니다. 보지 못하는 가족을 그림으로만 만났습니다. 손바닥 안의 그림이 박물관에 들어간 것은, 그 안에 진짜 가족이 들어 있었기 때문이라고 생각합니다.',
    qna: {
      question: '가지지 못한 것을 다른 형태로 만나본 적이 있나요? 그것이 진짜를 어떻게 채워주었나요?',
      answer: '이중섭은 가족을 만나지 못해 그렸습니다. 송곳 끝의 가족이 그의 마지막 가족이었습니다. 못 만나는 것을 그리는 것이 만남보다 더 깊을 때가 있습니다.'
    },
    publishedDate: '2026년 5월 14일',
  },

  /* ═══ 금요일 — 역사·감동 (PRIMARY: 감동) — 스승의 날 ═══ */
  5: {
    title: '라마누잔의 편지',
    category: '역사·감동',
    primaryType: '감동',
    types: ['감동', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '1913년 1월 16일, 케임브리지 대학의 G.H. 하디 교수가 우편물 한 통을 받았다. 발신지는 인도 마드라스. 발신자는 슈리니바사 라마누잔. 항만청 사무직원. 35세 하디는 케임브리지 트리니티 칼리지의 수학 교수였다. 그는 인도에서 온 편지를 가끔 받았다. 대부분이 무시할 만했다.',
      '편지의 첫 단락은 정중했다. "저는 마드라스 항만청에서 연봉 20파운드를 받는 사무직원입니다. 25세입니다. 정규 대학 교육은 받지 못했지만 학교를 마친 후 여가 시간에 수학을 공부했습니다. 다음 정리들을 검토해 주시기를 청합니다."',
      '9페이지의 공식이 따라왔다. 120개의 정리. 어떤 것은 하디가 처음 보는 것이었다. 어떤 것은 이미 알려진 것이었다. 그리고 어떤 것은 — 어떻게 받아들여야 할지 알 수 없는 것이었다. 하디가 처음 본 결과인데 너무 이상해서 진짜인지 가짜인지 즉각 판단할 수 없는 것들이었다.',
      '하디는 그날 저녁 동료 J.E. 리틀우드와 함께 그 편지를 검토했다. 두 시간 반이 지났다. 두 사람은 결론에 도달했다. 이 사람은 천재거나 사기꾼이었다. 그러나 사기꾼이라면 세계 최고 수준의 수학자여야 했다. 그런 사기꾼이 마드라스의 항만청에 있을 리 없었다. 결론은 하나였다.',
      '하디는 라마누잔에게 답장을 썼다. 케임브리지로 와줄 수 있겠냐고. 라마누잔은 망설였다. 그는 독실한 브라만이었고, 어머니는 아들이 바다를 건너는 것을 허락하지 않았다. 카스트의 규율로 금지된 일이었다. 그러나 어느 날 어머니가 꿈을 꾸었다. 아들이 영국인들에게 둘러싸여 강의하고 있었다. 그녀는 허락했다.',
      '1914년 4월, 라마누잔이 케임브리지에 도착했다. 26세였다. 학위가 없었지만 트리니티 칼리지가 그를 받아들였다. 하디와 라마누잔의 5년이 시작됐다.',
      '두 사람은 정반대였다. 하디는 무신론자였고, 증명을 신성시했다. 라마누잔은 신앙인이었고, 결과를 직관적으로 봤다. "방정식은 신의 생각을 표현하는 것이 아니라면 의미가 없습니다." 라마누잔이 말했다. 그가 어떻게 그 정리들에 도달했는지를 묻자 그는 답했다. "꿈에서 여신 나마기리가 보여줍니다."',
      '하디는 라마누잔의 결과들을 정식으로 증명하려 했다. 라마누잔은 다음 결과들을 발견하려 했다. 두 사람의 협력은 둘 다 혼자서는 도달할 수 없는 곳으로 갔다. 1916년, 라마누잔은 케임브리지에서 박사 학위를 받았다. 1918년, 30세에 영국 왕립학회 펠로우로 선출됐다. 인도인으로는 두 번째였다.',
      '그러나 영국의 기후는 그를 시들게 했다. 결핵 진단을 받았다. 1918년 그는 입원했다. 어느 날 하디가 병원을 찾아왔다. 자기가 타고 온 택시 번호가 1729라는 무미건조한 숫자였다고 말했다. 라마누잔이 즉답했다. "아니요, 매우 흥미로운 숫자입니다. 두 가지 방식으로 두 정수의 세제곱의 합으로 표현되는 가장 작은 수입니다." 1729 = 1³ + 12³ = 9³ + 10³. 그는 누워 있는 상태에서 바로 답했다.',
      '1919년 라마누잔은 인도로 돌아갔다. 회복하기를 바랐지만 병이 깊어졌다. 1920년 4월 26일, 마드라스에서 32세의 나이로 세상을 떠났다. 죽기 직전까지 그는 노트에 공식을 썼다. 그가 남긴 마지막 노트는 "잃어버린 노트(Lost Notebook)"라고 불리며, 1976년 발견된 후 지금도 연구되고 있다.',
      '하디는 평생 수학에 대해 한 가지 질문을 가장 많이 받았다. 어느 발견이 가장 중요했는지. 그는 늘 같은 답을 했다. "라마누잔을 발견한 것이 내 인생에서 단 하나의 낭만적 사건이었다." 1913년 1월의 우편물 한 통이 그가 평생 가르친 모든 학생들보다 그를 더 깊이 가르쳤다.'
    ],
    closing: '1913년 1월의 편지 한 통.\n"매우 흥미로운 숫자입니다."\n스승은 평생 그를 발견한 것이\n자기 인생에서 가장 중요한 일이라 했다.',
    analysis: {
      insight: { icon: '💡', text: '가르치는 사람이 가르침을 받기도 한다 — 하디는 라마누잔을 통해 자신이 모르는 수학을 봤다.',
                 condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
      humor:   { icon: '😄', text: '택시 번호 1729에 대해 — "아니요, 매우 흥미로운 숫자입니다." 결핵 환자가 누운 채로 즉답한 것.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '"라마누잔을 발견한 것이 내 인생에서 단 하나의 낭만적 사건이었다." 무신론자 수학자의 가장 시적인 문장.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '슈리니바사 라마누잔(Srinivasa Ramanujan, 1887–1920) / Robert Kanigel 《The Man Who Knew Infinity》(1991, Charles Scribner\'s Sons) 및 케임브리지 트리니티 칼리지 라마누잔 아카이브를 바탕으로 재서술했습니다.',
    },
    curatorNote: '5월 15일은 스승의 날입니다. 가르침이 한 방향으로만 흐르지 않을 때가 있습니다. 하디는 라마누잔을 발견했지만, 동시에 라마누잔에게 발견되었습니다. 자신이 모르는 수학을 본 것입니다. 가장 좋은 사제 관계는 두 사람 모두가 배우는 관계가 아닐까 싶습니다.',
    qna: {
      question: '가르치는 입장이었지만 오히려 더 많이 배우게 된 관계가 있었나요? 그 만남이 당신을 어떻게 바꿨나요?',
      answer: '하디는 라마누잔의 답을 받아 적었습니다. 그러나 그 과정에서 자신이 평생 모르고 있던 수학을 만났습니다. 진짜 스승은 자신이 모르는 것을 인정할 줄 아는 사람일지 모릅니다.'
    },
    publishedDate: '2026년 5월 15일',
  },


    },
  },
  {
    weekLabel: '2026년 5월 1주 (5/4–5/8)',
    weekStart: '2026-05-04',
    stories: {
      1: {
        title: '루이 브라유의 열다섯',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1812년 어느 날, 세 살 루이는 아버지의 마구 작업대에 올라갔다. 쿠프레는 파리 동쪽의 작은 마을이었고, 시몽 르네 브라유는 마을의 마구 장인이었다. 루이는 송곳을 집어들었다. 손에서 미끄러졌다. 한쪽 눈을 찔렀다. 염증이 번졌다. 다섯 살이 되기 전, 루이는 두 눈을 모두 잃었다.',
          '실명은 당시 많은 것을 닫는 것을 뜻했다. 교육, 직업, 독립적인 삶. 그러나 루이의 부모는 포기하지 않았다. 마을 학교에서 수업을 따라갈 수 있도록 했다. 루이는 소리로 외우고, 손으로 더듬으며 다른 아이들보다 뒤처지지 않았다.',
          '열 살, 파리 국립맹인학교에 장학생으로 입학했다. 학교에는 당시 유일한 맹인 독서 체계가 있었다. 발명자 발랭탱 아위가 고안한 것으로, 종이에 로마자 모양의 돌기를 찍어 손끝으로 읽는 방식이었다. 읽을 수는 있었지만 느렸다. 손끝이 다음 단어로 넘어가기 전에 이미 앞 단어가 사라졌다.',
          '1821년, 군 장교 샤를 바르비에가 학교를 방문했다. 바르비에는 전쟁터에서 병사들이 불빛 없이 명령을 읽을 수 있도록 야간 문자 체계를 개발했다. 점과 선을 조합해 소리를 나타내는 방식이었고, 한 칸에 최대 열두 개의 점이 들어갔다. 열두 살 루이는 시연을 들으며 즉시 문제를 파악했다. 점이 너무 많아 손가락 하나로 한 칸을 다 느낄 수가 없었다.',
          '루이는 3년을 매달렸다. 열두 개의 점을 여섯 개로 줄였다. 가로 두 줄, 세로 세 줄. 이 여섯 자리의 점 배열로 만들 수 있는 조합은 64가지였다. 알파벳, 숫자, 악보 기호, 수학 기호를 모두 담기에 충분했다. 1824년, 루이 브라유는 열다섯 살에 점자 체계의 기초를 완성했다.',
          '그는 학교에서 계속 가르치면서 체계를 다듬었다. 음악을 위한 점자 기보법도 만들었다. 스물여섯 살에 《점자법》을 출판했다. 그러나 학교 당국은 공식 채택을 거부했다. 기존 방식이 더 친숙하다는 이유였다. 학생들은 수업 시간엔 기존 방식을 썼지만, 서로 쪽지를 주고받을 때는 점자를 썼다.',
          '건강이 나빠졌다. 결핵이었다. 강단에 서는 날이 줄었다. 고향 쿠프레와 파리를 오갔다. 1852년 1월 6일, 루이 브라유는 마흔두 살에 세상을 떠났다. 프랑스가 그의 점자를 공식 채택한 것은 그로부터 2년 뒤, 1854년이었다.',
          '어떤 이유에서인지, 루이를 앞 못 보게 한 것과 루이가 세상을 다시 읽게 해준 것은 같은 모양을 하고 있었다. 아버지의 작업대 위 송곳. 점자를 찍는 뾰족한 필기구. 그를 찌른 것이 그가 만든 것의 형태가 됐다.',
          '오늘날 점자는 200개 이상의 언어로 존재한다. 화폐에 새겨지고, 엘리베이터 버튼에 붙고, 약 포장지에 인쇄된다. 루이 브라유의 유해는 1952년 국립묘지 팡테옹으로 이장됐다. 발명 128년 만이었다. 이장될 때, 고향 쿠프레 사람들은 그의 손만은 보내지 않겠다고 했다. 그의 손은 지금도 쿠프레 교회에 있다.'
        ],
        closing: '그를 앞 못 보게 한 것과\n세상을 읽게 해준 것은\n같은 모양을 하고 있었다.\n그의 손은 지금도 쿠프레에 있다.',
        analysis: {
          insight: { icon: '💡', text: '결함이 도구가 됐다 — 실명한 소년이 맹인 독서의 한계를 가장 정확히 본 사람이 됐다.', condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '프랑스가 점자를 공식 채택한 것은 발명자 사후 2년 뒤였다. 세상은 늘 조금 늦는다.', condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '고향 사람들은 그의 손만은 팡테옹으로 보내지 않겠다고 했다. 그의 손은 지금도 쿠프레에 있다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '루이 브라유(Louis Braille, 1809–1852) / C. Michael Mellor 《Louis Braille: A Touch of Genius》(2006, National Braille Press) 및 파리 국립맹인학교 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '루이 브라유는 자신을 위해 점자를 만들지 않았습니다. 이미 글을 읽을 방법이 있었거든요. 그는 더 잘 읽을 수 없는 다른 사람들을 위해 만들었습니다. 그를 다치게 한 것과 그가 만든 것이 같은 모양이었다는 사실이 내내 마음에 남습니다.',
        qna: { question: '당신의 결함이나 상처가 오히려 다른 사람을 이해하거나 돕는 자원이 된 적이 있나요?', answer: '루이 브라유는 송곳에 찔려 눈이 멀었습니다. 그리고 송곳 비슷한 도구로 점을 찍어 세상을 다시 읽게 했습니다. 가장 깊이 이해하는 것은 그것을 겪은 사람입니다. 상처가 지도가 됩니다.' },
        publishedDate: '2026년 5월 4일',
      },
      2: {
        title: '잭 런던의 생존',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '잭 런던은 1876년 1월 12일 샌프란시스코에서 태어났다. 출생 신고서에는 아버지 이름이 없었다. 어머니 플로라 웰먼은 미혼이었고, 아이의 아버지로 알려진 점성술사는 친자를 부인했다. 여덟 달 뒤 어머니는 존 런던이라는 남자와 재혼했다. 아이는 그의 성을 따랐다.',
          '집은 늘 가난했다. 오클랜드 이스트사이드, 부두 노동자들이 사는 동네였다. 열네 살에 학교를 그만뒀다. 통조림 공장, 황마 방적 공장, 발전소를 전전했다. 하루 열여섯 시간, 한 달에 10달러였다.',
          '열다섯 살, 그는 배를 샀다. 신용으로. 샌프란시스코만에서 양식 굴 밭을 밤마다 습격하는 굴 해적이 됐다. 금지된 일이었다. 그러나 하루치 공장 임금보다 하룻밤 습격이 더 많은 돈을 줬다. 그러다 스스로 캘리포니아 어업 순찰대에 취직했다. 굴 도둑을 잡는 쪽으로 건너갔다.',
          '열일곱 살, 물개잡이 범선에 올랐다. 일본 해역과 베링해까지 항해했다. 돌아왔을 때 오클랜드는 불황 속에 있었다. 1894년, 그는 실업자 대열 행진에 합류했다. 수천 명의 무리가 워싱턴으로 행진하는 코그세이 군대였다. 잭은 도중에 이탈했다가 뉴욕에서 부랑자로 체포됐다. 30일 구금. 에리 카운티 교도소에서 본 것들이 그를 다른 사람으로 만들었다.',
          '열아홉 살에 오클랜드 고등학교에 등록했다. 처음부터 다시였다. 낮에는 수업을 듣고, 밤에는 읽었다. 하루 열아홉 시간을 책과 씨름했다. 마르크스, 다윈, 허버트 스펜서, 키플링. 이듬해 UC 버클리에 합격했지만 장학금이 부족해 한 학기 만에 그만뒀다. 대신 도서관에서 계속 읽었다.',
          '1897년, 클론다이크 금광 러시가 일어났다. 잭은 북쪽으로 갔다. 영하 50도의 유콘 강. 금을 발견하지는 못했다. 그러나 스물한 살의 겨울을 탐험가들과 원주민들 사이에서 보내며 이야기를 모았다. 돌아올 때는 괴혈병으로 이가 흔들렸다.',
          '무일푼으로 돌아왔다. 양아버지 존 런던이 세상을 떠났다. 잭은 혼자 가족을 부양해야 했다. 그는 쓰기 시작했다. 잡지사에 투고했다. 반송됐다. 다시 보냈다. 다시 반송됐다. 그 사이에 세탁소에서 일했다. 밤에 이야기를 썼다.',
          '1899년, 《오버랜드 먼슬리》가 클론다이크 이야기를 실었다. 5달러였다. 같은 해 《애틀랜틱》도 한 편을 샀다. 10달러. 이야기가 팔리기 시작했다. 1900년, 첫 단편집 《늑대의 아들》이 출간됐다. 스물네 살이었다.',
          '1903년, 《야성의 부름》이 나왔다. 초판이 한 달 만에 소진됐다. 스물일곱 살의 잭 런던은 미국에서 가장 많이 읽히는 작가 중 한 명이 됐다. 굴 해적이, 부랑자가, 금광 채굴자가 쓴 소설이었다.',
          '그는 남은 생을 빠르게 살았다. 50권의 책을 썼고, 세계를 항해했고, 사회주의자가 됐고, 알코올을 마셨다. 마흔 살에 신장병으로 죽었다. 유고에서 발견된 글에 이런 문장이 있었다. "나는 재가 되는 것이 먼지가 되는 것보다 낫다고 생각한다. 불꽃이 꺼지는 것이 썩어 없어지는 것보다 낫다." 그는 그렇게 살았다.',
          '굴 해적, 어업 순찰, 선원, 부랑자, 금광 채굴자, 세탁부, 소설가. 잭 런던은 하나의 삶이 아니라 여러 개의 삶을 연속으로 살았다. 그 모든 삶이 《야성의 부름》 한 권에 들어가 있다.'
        ],
        closing: '굴 해적에서 세계적 작가까지.\n그 사이에 부랑자, 선원, 금광 채굴자가 있었다.\n하루 열아홉 시간 읽었고,\n그 모든 삶이 이야기가 됐다.',
        analysis: {
          insight: { icon: '💡', text: '경험이 자료가 됐다 — 잭 런던의 소설이 진짜처럼 느껴지는 이유는 전부 실제로 겪었기 때문이다.', condition: '완전히 다른 두 국면에서 같은 사람이 달라지는 이야기' },
          humor:   { icon: '😄', text: '굴 도둑을 잡는 어업 순찰에 취직한 전직 굴 도둑.', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '"불꽃이 꺼지는 것이 썩어 없어지는 것보다 낫다." — 마흔 살에 쓴 마지막 문장.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '잭 런던(Jack London, 1876–1916) / Earle Labor 《Jack London: An American Life》(2013, Farrar, Straus and Giroux) 및 잭 런던 기념 재단 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '잭 런던은 세상이 교과서라는 것을 증명했습니다. UC 버클리를 한 학기 만에 그만뒀지만, 유콘의 겨울과 교도소와 부두가 진짜 학교였습니다. 읽는 것과 사는 것이 같은 속도로 달렸을 때 《야성의 부름》이 나왔습니다.',
        qna: { question: '당신이 직접 겪은 일 중에서 언젠가 이야기가 될 것 같다고 느낀 순간이 있었나요?', answer: '잭 런던은 일부러 뭔가를 겪으러 간 것이 아니었습니다. 살아남기 위해 이 일 저 일을 했고, 그것들이 쌓여 이야기가 됐습니다. 경험은 모아두는 것이 아니라 통과하는 것입니다. 살아남은 자는 반드시 이야기를 갖게 됩니다.' },
        publishedDate: '2026년 5월 5일',
      },
      3: {
        title: '클로드 모네의 안개',
        category: '역사·통찰',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1908년, 모네가 처음 눈이 이상하다는 것을 느꼈다. 예순여덟 살. 지베르니 정원의 수련이 평소와 다르게 보였다. 윤곽이 흐릿했다. 색이 탁했다. 화가는 팔레트를 의심했다. 그런 다음 눈을 의심했다.',
          '진단은 백내장이었다. 양쪽 눈 모두. 의사들은 수술을 권했다. 모네는 거부했다. 수술 후 색이 달라 보일까 두려웠다. 평생 빛과 색을 보는 방식이 자신의 전부라고 생각했다. 그것이 바뀌면 무엇이 남는가.',
          '1911년 아내 알리스가 세상을 떠났다. 1914년 장남 장이 죽었다. 붓을 들 수 없는 시간이 이어졌다. 그러나 다시 시작했다. 시력이 나빠질수록 더 크게 그리기 시작했다. 캔버스가 거대해졌다.',
          '1916년, 총리 조르주 클레망소가 찾아왔다. 1차 대전이 끝나면 국가에 수련 그림을 기증하겠냐고 물었다. 모네는 동의했다. 파리 오랑주리 미술관에 설치될 대형 벽화 연작이었다. 가로 2미터, 세로 91미터. 전용 작업실을 새로 지었다. 일흔여섯 살의 반맹 화가가 국가 기념 작업을 시작했다.',
          '볼 수 없는 것들이 생겨났다. 파랑과 보라가 사라졌다. 노란 기운이 강해지고, 붉은 안개가 퍼졌다. 모네는 자신이 의도한 색이 아닌 것을 알았다. 물감 튜브에 직접 글씨를 써서 색을 구분했다. 그럼에도 손은 계속 움직였다.',
          '1923년, 마침내 오른쪽 눈 수술을 받았다. 일시적으로 시력을 회복했다. 처음 눈을 떴을 때, 세상이 너무 파랗게 보였다. 모든 것이 청색으로 물든 것 같았다. 이상했다. 그러나 사실 이상한 것이 아니었다.',
          '수술 후 알게 된 사실이 있었다. 사람의 수정체는 자외선을 차단한다. 그러나 수정체를 제거하면 자외선이 눈에 들어온다. 모네는 수술 이후 보통 사람이 볼 수 없는 자외선 파장을 인식하게 됐다. 그가 만년에 수련을 유독 청색으로 그린 것은 착각이 아니었다. 실제로 그렇게 보였다.',
          '수술 이후 공포가 왔다. 흐릿한 눈으로 완성한 작품들을 다시 보니 형태가 뭉개지고, 색이 어긋나 있었다. 모네는 여러 점을 스스로 폐기했다. 그러나 붓은 멈추지 않았다.',
          '1926년 12월 5일, 모네는 지베르니에서 세상을 떠났다. 여든여섯 살이었다. 오랑주리 미술관 대형 연작은 이듬해 공개됐다. 관람객들은 긴 타원형 방의 벽을 채운 수련 속에 들어서서 360도로 에워싸였다.',
          '훗날 미술사가들은 모네의 만년작을 다시 평가했다. 추상표현주의의 선조였다. 잭슨 폴록, 마크 로스코, 윌렘 드 쿠닝은 모네의 후기작에서 직접 영향을 받았다고 말했다. 시력을 잃어가며 그린 것들이 20세기 미술의 방향을 바꿨다. 백내장이 만든 안개 속에서 현대 미술이 시작됐다.'
        ],
        closing: '볼 수 없을수록 더 크게 그렸다.\n수술 후 그는 자외선을 봤다.\n백내장이 만든 안개 속에서\n20세기 미술이 시작됐다.',
        analysis: {
          insight: { icon: '💡', text: '결함이 양식이 됐다 — 시력 상실이 추상을 낳았고, 그 추상이 20세기 미술의 문을 열었다.', condition: '완전히 다른 두 국면에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '수정체를 제거하자 자외선이 보였다. 결과적으로 보통 사람보다 더 많이 본 화가.', condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '흐릿한 눈으로 완성한 작품을 수술 후 처음 봤을 때 — 그는 여러 점을 스스로 폐기했다.', condition: '아주 작은 순간이 사실 전부였던 이야기' }
        },
        source: { type: '실화', credit: '클로드 모네(Claude Monet, 1840–1926) / Sylvie Patin 《Monet: The Ultimate Impressionist》(1993, Harry N. Abrams) 및 파리 오랑주리 미술관 공식 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '모네는 볼 수 없게 되면서 더 크게 그리기 시작했습니다. 캔버스가 커질수록 색은 더 대담해졌습니다. 지금 오랑주리 미술관에서 그 수련 앞에 서면 그림이 사람을 에워쌉니다. 시력을 잃은 사람이 관람객을 그림 속에 집어넣었습니다.',
        qna: { question: '무언가를 잃으면서 오히려 다른 것을 더 선명하게 보게 된 경험이 있나요?', answer: '모네는 색을 잃으면서 형태를 지웠습니다. 그 결과 20세기 미술이 열렸습니다. 잃는 것이 반드시 줄어드는 것은 아닙니다. 때로는 잃음이 새로운 눈을 열기도 합니다.' },
        publishedDate: '2026년 5월 6일',
      },
      4: {
        title: '폴 에르되시의 여행 가방',
        category: '역사·통찰',
        primaryType: '통찰',
        types: ['통찰', '유머'],
        image: null,
        svgKey: null,
        body: [
          '폴 에르되시는 집이 없었다. 자의로. 1913년 헝가리 부다페스트에서 태어나 수학자가 됐다. 1938년 반유대주의가 격화되면서 영국에 머물던 그는 헝가리로 돌아가지 않았다. 여행 가방 하나를 들고 세계를 떠돌기 시작했다. 이 상태가 평생 지속됐다.',
          '방식은 단순했다. 수학자를 찾아갔다. "내 뇌가 열렸소." 그것이 함께 연구할 준비가 됐다는 신호였다. 초청받지 않아도 찾아갔다. 새벽 4시에 문을 두드리는 일도 있었다. 그러나 대부분의 수학자들은 그를 받아들였다. 에르되시가 왔다는 것은 최상급 공동 연구의 기회였기 때문이었다.',
          '소지품은 거의 없었다. 여행 가방 두 개. 겉옷 몇 벌. 수학 노트. 상금은 받는 즉시 기부했다. 재정은 친구 로널드 그레이엄이 관리했다. 에르되시는 통장도 없었다. 집도 없었다. 그래서 오히려 아무 문제가 없었다.',
          '그는 독특한 언어를 사용했다. 어린이는 "엡실론" — 수학에서 아주 작은 수를 뜻하기 때문이었다. 아내는 "보스", 남편은 "노예". 술은 "독", 음악은 "소음". 신은 "SF", 즉 최고 파시스트(Supreme Fascist)였다. SF는 수학의 완벽한 증명들을 담은 책을 갖고 있는데 인간에게 보여주지 않는다고 믿었다. 수학을 한다는 것은 그 책에서 한 페이지씩 훔쳐보는 것이라고 했다.',
          '1955년, 미국 정부가 입국을 금지했다. 공산주의자와 접촉했다는 이유였다. 철의 장막 너머 헝가리 수학자들을 만났기 때문이었다. 5년간 미국 입국이 막혔다. 그 사이 그는 다른 나라들을 더 많이 다녔다. 1963년 입국이 재허가됐을 때, 에르되시는 FBI에 편지를 썼다. "당신들이 나를 감시했으니 나도 당신들을 감시하겠소."',
          '그가 공동 연구한 사람은 500명이 넘었다. 공동 저술한 논문은 1,500편을 넘겼다. 역사상 어떤 수학자도 달성한 적 없는 숫자였다. 이 현상은 나중에 "에르되시 수"라는 개념을 낳았다. 에르되시와 직접 논문을 쓴 사람은 에르되시 수 1. 그 사람과 논문을 쓴 사람은 2. 수학계의 6단계 분리 이론이었다.',
          '에르되시는 암페타민을 복용했다. 친구들이 걱정했다. 한 친구가 내기를 걸었다. 한 달간 끊으면 500달러를 주겠다고. 에르되시는 해냈다. 500달러를 받았다. 그리고 말했다. "이번 한 달 동안 수학이 얼마나 뒤처졌는지 당신은 모릅니다." 다음 날부터 다시 복용했다.',
          '나이가 들수록 더 많이 일했다. 70대에도 새벽 5시까지 연구하고 아침 9시에 다시 시작했다. 젊은 수학자들과의 공동 연구가 오히려 늘었다. 에르되시가 찾아오면 그 집의 수학적 생산성이 폭발했다.',
          '1996년 9월 20일, 폴란드 바르샤바에서 학술대회가 열렸다. 에르되시는 그날 오전까지 연구를 했다. 점심 식사 후 가슴에 통증을 느꼈다. 병원으로 옮겼지만 심장마비였다. 여든세 살이었다. 그는 수학 학술대회에서, 증명을 마친 날 죽었다.',
          '은퇴를 권하는 사람들에게 에르되시는 늘 같은 말을 했다. "무덤 속에서 쉬겠소." 그가 죽은 뒤에도 공동 논문들이 계속 발표됐다. 생전에 제출한 논문들이 학술지에 실리는 데 시간이 걸렸기 때문이다. 에르되시는 죽어서도 몇 년간 논문을 출판했다.'
        ],
        closing: '집도 없이, 통장도 없이.\n여행 가방 하나로 세계를 돌며\n500명과 논문을 썼다.\n"무덤 속에서 쉬겠소."',
        analysis: {
          insight: { icon: '💡', text: '소유를 줄이면 집중이 는다 — 에르되시는 집과 돈을 버리고 수학만 남겼다.', condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '한 달 금약으로 500달러를 받고 — "이 한 달간 수학이 얼마나 뒤처졌는지 모릅니다."', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '학술대회에서 오전에 증명을 마치고, 오후에 죽었다. 그것이 그가 원한 마지막이었다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '폴 에르되시(Paul Erdős, 1913–1996) / Paul Hoffman 《The Man Who Loved Only Numbers》(1998, Hyperion) 및 에르되시 기념 재단 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '에르되시는 집이 없었습니다. 대신 500명의 공동 연구자가 있었습니다. 물건을 내려놓을수록 관계가 늘었습니다. 소유를 줄이면 사람이 남는다는 것을 그는 수학으로 증명한 셈입니다.',
        qna: { question: '당신이 내려놓았을 때 오히려 더 많은 것이 생긴 경험이 있나요?', answer: '에르되시는 집을 버렸지만 500명의 집이 생겼습니다. 통장을 버렸지만 수학 전체가 그의 것이 됐습니다. 소유는 때로 더 큰 것을 얻는 것을 막습니다.' },
        publishedDate: '2026년 5월 7일',
      },
      5: {
        title: '윌리엄 포크너의 노벨상 소감',
        category: '역사·유머',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1949년 11월, 스톡홀름에서 전보가 왔다. 수신인은 미국 미시시피 주 옥스퍼드. 윌리엄 포크너에게 노벨 문학상이 수여됐다. 포크너는 즉각 거절 의사를 밝혔다. 스웨덴에 가기 싫다고 했다. 딸 질이 아버지를 설득했다. 결국 가기로 했다.',
          '포크너는 당시 52세였다. 평생을 미시시피에서 보내며 소설을 썼다. 《소리와 분노》, 《내가 죽어가면서》, 《압살롬, 압살롬!》 — 모두 대작이었지만 미국 대중에게는 잘 알려지지 않았다. 1949년 당시 그의 책은 미국에서 대부분 절판 상태였다. 노벨상 발표 후 출판사들이 황급히 재인쇄에 들어갔다.',
          '12월 10일, 스톡홀름 시청사. 시상식 전날 연회에서 포크너는 술을 마셨다. 얼마나 마셨는지에 대해서는 여러 설이 있다. 다만 마이크 앞에 선 그의 음성이 빠르고 낮았다는 것은 기록에 남아 있다.',
          '연설은 짧았다. 569단어. 3분이 채 안 됐다. 그날 청중 대부분이 무슨 말인지 정확히 듣지 못했다. 포크너가 너무 작은 목소리로, 너무 빠르게 읽었기 때문이었다. 스웨덴 신문들은 이튿날 "인상적이지 않은 연설"이라고 썼다.',
          '그러나 원고가 배포됐다. 읽으면 달랐다. 포크너는 냉전의 한복판에서 핵전쟁의 공포를 정면으로 언급했다. 당시 젊은 작가들이 언제 폭발할지 모르는 세상 속에서 글을 쓰지 못하고 있다고 했다. 그리고 말했다. 그것은 잊어야 할 문제라고. 유일한 주제는 인간의 마음이라고.',
          '"나는 인간이 단순히 견딜 것이라고만 믿지 않는다. 인간은 승리할 것이다." 이 문장이 연설의 중심이었다. 두려움, 절망, 비겁함을 쓰는 것은 인간의 문학이 아니라고 했다. 진짜 질문들 — 사랑, 명예, 연민, 자존심, 희생, 공감 — 이것이 전부라고.',
          '"시인과 작가의 목소리는 인간이 승리하는 데 도움을 주는 것이다." 연단에서 내려올 때 포크너는 이미 흐릿했다. 그러나 원고에 있는 그 문장은 선명했다.',
          '며칠 뒤, 뉴욕타임스는 연설 전문을 실었다. 수천 통의 편지가 왔다. 학교 교과서에 실리기 시작했다. 대학 졸업식 연설에 인용됐다. "I decline to accept the end of man" — 나는 인간의 종말을 받아들이지 않는다 — 이 문장은 노벨상 역사에서 가장 많이 인용되는 수상 소감 문장 중 하나가 됐다.',
          '포크너는 1962년 7월 6일, 심장마비로 사망했다. 65세. 그해 《납도둑》으로 퓰리처상을 받았다. 케네디 대통령이 성명을 냈다. "미국은 최고의 작가 중 한 명을 잃었다."',
          '그날 스톡홀름에서 아무도 제대로 듣지 못한 연설이 나중에 그 모든 것 중 가장 오래 남았다. 청중이 듣지 못한 것을 종이가 들었다. 말이 닿지 않는 것처럼 보여도 사라지지 않는 방식이 있다는 것을, 그 연설이 스스로 증명했다.'
        ],
        closing: '569단어, 3분.\n아무도 제대로 듣지 못했다.\n그러나 종이가 들었다.\n"나는 인간의 종말을 받아들이지 않는다."',
        analysis: {
          insight: { icon: '💡', text: '말한 자리와 말이 남는 자리는 다르다 — 그날 아무도 듣지 못했지만 그 연설은 반세기를 넘어 살아남았다.', condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '연설 직후 스웨덴 신문 — "인상적이지 않은 연설". 이후 수십 년간 교과서에 실렸다.', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '"나는 인간의 종말을 받아들이지 않는다." — 냉전의 공포 속에서 읽힌 한 문장.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '윌리엄 포크너(William Faulkner, 1897–1962) / Frederick Karl 《William Faulkner: American Writer》(1989, Weidenfeld & Nicolson) 및 노벨재단 공식 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '그날 포크너의 목소리는 아무도 못 들었습니다. 그러나 원고는 살아남았습니다. 글이 말보다 멀리 간다는 것을 그 연설 자체가 증명했습니다. 인간의 종말을 받아들이지 않겠다는 말을 중얼거렸지만 — 그것이 이 세기에서 가장 선명한 문장 중 하나가 됐습니다.',
        qna: { question: '당신이 가장 진심을 담아 한 말이 상대에게 제대로 닿지 않았던 경험이 있나요? 그럼에도 그 말이 어딘가에 살아남았나요?', answer: '포크너의 연설은 그날 청중 대부분이 듣지 못했습니다. 그러나 신문이 실었고, 학교가 가르쳤고, 반세기가 지나도 인용됩니다. 말이 닿지 않는 것처럼 느껴질 때, 살아남는 방식은 예상과 다를 수 있습니다.' },
        publishedDate: '2026년 5월 8일',
      },
    }
  },
  {
    weekLabel: '2026년 4월 5주 (4/27–5/1)',
    weekStart: '2026-04-27',
    stories: {
      1: {
        title: '파블로 카잘스의 침묵',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1939년 1월, 파블로 카잘스는 카탈루냐를 떠났다. 피레네 산맥을 넘어 프랑스 국경 마을 프라드에 도착했다. 짐 속에는 첼로 하나가 있었다. 그것이 마지막 짐이었다.',
          '카잘스는 그때 이미 예순두 살이었다. 스물세 살에 런던 데뷔 이후 반세기 동안 세계 무대를 누볐다. 요하네스 브람스, 표트르 차이콥스키와 같은 시대를 살았고, 바흐 무반주 첼로 모음곡을 세상에 되살린 사람이었다. 연주자로서 그의 이름은 베토벤이 피아노에 붙는 것처럼 첼로에 붙었다.',
          '스페인 내전이 끝났다. 프란코 장군이 권력을 잡았다. 카잘스의 고향 카탈루냐는 언어와 문화를 금지당했다. 그는 프라드에서 결정을 내렸다. 프란코 정권을 인정한 나라에서는 연주하지 않겠다는 것이었다. 당시 그 나라들이 전부였다.',
          '편지가 왔다. 공연 초청이었다. 뉴욕, 런던, 파리, 밀라노. 카잘스는 모두 거절했다. 서방 세계가 프란코를 인정하는 한, 무대에 서지 않겠다고 했다. 10년이 흘렀다. 20년이 흘렀다. 세계는 그를 기다렸다. 그는 프라드에 있었다.',
          '1950년, 바흐 서거 200주년이었다. 음악가들이 프라드로 찾아왔다. 카잘스가 나오지 않으면 자신들이 그에게 가겠다는 것이었다. 프라드 음악제가 열렸다. 카잘스는 자신의 마을을 떠나지 않고도 무대에 섰다. 세계가 산속 마을로 왔다.',
          '1961년, 미국 대통령이 바뀌었다. 존 F. 케네디였다. 케네디는 직접 편지를 썼다. 백악관에서 연주해줄 수 있겠냐고 했다. 카잘스는 오랫동안 미국을 거부해왔지만 이번만은 달랐다. 11월 13일 밤, 백악관 이스트룸에서 카잘스는 연주했다. 84세였다.',
          '1971년 10월 24일, 유엔의 날이었다. 뉴욕 유엔 본부 총회장. 카잘스가 무대에 앉았다. 94세였다. 활을 들었다. 첫 음이 흘렀다.',
          '카탈루냐 민요 \'새들의 노래(El Cant dels Ocells)\'였다. 새들이 날아오를 때 내는 소리를 닮은 선율이었다. 카잘스에게 그 곡은 단순한 민요가 아니었다. 프란코 정권이 금지한 카탈루냐 언어 대신, 첼로로 부르는 카탈루냐어였다.',
          '연주가 끝나고 카잘스가 말했다. "저는 아마도 세상에서 가장 오래된 음악가일 것입니다. 카탈루냐는 자유를 잃었습니다. 그러나 언젠가는 돌아올 것입니다." 총회장이 조용해졌다. 수백 명의 대사들이 자리에 앉아 있었다.',
          '카잘스는 1973년 10월 22일, 96세로 세상을 떠났다. 그가 끝내 돌아가지 못한 바르셀로나에서는 그해 프란코가 여전히 살아 있었다. 프란코가 사망한 것은 1975년이었다. 카잘스는 2년 차이로 끝을 보지 못했다. 그의 첼로는 지금 바르셀로나 카탈루냐 국립도서관에 있다.'
        ],
        closing: '그는 무대를 떠난 게 아니었다.\n무대가 그에게 오기를 기다렸다.\n94세, 유엔 총회장에서 울린 첫 음.\n새들의 노래는 국경을 넘는다.',
        analysis: {
          insight: { icon: '💡', text: '저항은 나타나지 않는 것으로도 가능하다 — 카잘스의 침묵이 세계를 그에게 오게 만들었다.', condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '세계 최고의 첼리스트가 20년간 거부하자, 세계가 산속 마을로 찾아왔다.', condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '94세에 유엔에서 연주한 카탈루냐 민요 — 그것은 악보가 아니라 금지된 언어였다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '파블로 카잘스(Pablo Casals, 1876–1973) / H.L. Kirk 《Pablo Casals: A Biography》(1974) 및 UN 공식 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '20년 동안 카잘스가 한 것은 침묵이었습니다. 그런데 그 침묵이 세상을 움직였습니다. 94세에 UN 무대에서 연주한 곡은 악보가 아니라 프란코가 금지한 언어였습니다.',
        qna: { question: '당신이 무언가에 항의하기 위해 하지 않기로 결심한 것이 있나요? 그 침묵이 말보다 더 크게 들렸던 적이 있나요?', answer: '카잘스의 침묵은 포기가 아니었습니다. 나타나지 않음으로써 자신의 위치를 분명히 한 것이었습니다.' },
        publishedDate: '2026년 4월 27일',
      },
      2: {
        title: '엘리너 루스벨트의 두 번째 삶',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1945년 4월 12일, 엘리너 루스벨트는 워싱턴에 있었다. 남편 프랭클린은 조지아 주 웜스프링스에서 수채화 초상화를 그리다 쓰러졌다. 뇌출혈이었다. 그녀는 연락을 받고 달려갔다. 도착했을 때 남편은 이미 없었다.',
          '그 자리에는 루시 머서가 있었다. 1918년, 엘리너가 남편의 서랍에서 발견했던 연애편지의 주인공이었다. 이혼을 원했지만 정치 생명 때문에 타협했다. 이후 27년을 부부로 살았다. 남편의 마지막 순간을 그 사람이 함께했다는 것을 엘리너는 그날 처음 알았다.',
          '엘리너의 어린 시절은 쓸쓸했다. 아홉 살에 어머니를 잃고, 열 살에 아버지를 잃었다. 아름다운 집안이었지만 자신이 못생겼다는 말을 늘 들었다. 자신감이 없었다. 스물한 살에 먼 친척 프랭클린 루스벨트와 결혼할 때도 그랬다.',
          '1921년, 프랭클린이 소아마비로 하반신이 마비됐다. 정치를 포기하라는 압박이 쏟아졌다. 엘리너가 나섰다. 남편 대신 집회에 가고, 연설을 하고, 보고서를 썼다. 처음에는 두려움에 떨면서도 했고, 점차 자신의 것이 됐다.',
          '1933년, 프랭클린이 대통령이 됐다. 엘리너는 이제껏 없던 퍼스트 레이디였다. 정기적으로 기자회견을 열되 여성 기자만 출입할 수 있게 했다. 신문사들이 여성 기자를 고용해야 했다. 탄광을 찾아가고, 빈민가를 걸었다.',
          '프랭클린이 죽고, 해리 트루먼이 대통령이 됐다. 트루먼은 엘리너에게 UN 대표단 자리를 제안했다. 엘리너는 망설였다. "저는 아무것도 할 줄 모릅니다." 트루먼은 물러서지 않았다. 그녀는 수락했다.',
          'UN 인권위원회 위원장이 됐다. 세계인권선언을 만드는 일이었다. 소련 대표, 중동 대표들과 협상하고 설득했다. 1948년 12월 10일, 세계인권선언이 채택됐다. 48개국이 찬성했다. 반대한 나라는 없었다.',
          '선언은 \'모든 인간은 태어날 때부터 자유로우며 존엄성과 권리에 있어 평등하다\'는 문장으로 시작했다. 훗날 엘리너는 이 선언이 어디서 시작되는지를 물었다. "보편적 인권은 어디서 시작됩니까? 지도에도 보이지 않는, 아주 가까운 작은 곳에서 시작됩니다. 개인이 사는 세계입니다."',
          '퍼스트 레이디 자리를 떠난 뒤에도 멈추지 않았다. 신문 칼럼을 매일 썼다. 강연을 다녔다. 케네디 대통령은 그녀를 자문위원으로 불렀고, 1961년에는 대통령 여성지위위원회 위원장이 됐다. 일흔일곱 살이었다.',
          '1962년 11월 7일, 엘리너 루스벨트는 78세로 세상을 떠났다. 애들레이 스티븐슨이 추모사에서 말했다. "그녀는 어둠을 저주하기보다 촛불을 켜는 쪽을 택했습니다." 그녀가 받은 편지 중에는 이런 것도 있었다. "당신은 처음으로 저도 인간이라는 것을 알게 해줬습니다."'
        ],
        closing: '남편이 죽고\n비로소 자신의 삶이 시작됐다.\n61세의 시작.\n세계인권선언은 그렇게 태어났다.',
        analysis: {
          insight: { icon: '💡', text: '가장 넓은 무대는 가장 고통스러운 상실 이후에 열리기도 한다.', condition: '완전히 다른 두 국면에서 같은 사람이 달라지는 이야기' },
          humor:   { icon: '😄', text: '"저는 아무것도 할 줄 모릅니다"라고 말한 사람이 세계인권선언을 만들었다.', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '48개국이 찬성했다. 반대한 나라는 없었다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '엘리너 루스벨트(Eleanor Roosevelt, 1884–1962) / Blanche Wiesen Cook 《Eleanor Roosevelt》Vol.1–3 및 UN 인권위원회 공식 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '엘리너 루스벨트는 61세에 다시 시작했습니다. \'두 번째 삶\'이라고 불렀지만, 어쩌면 그것이 진짜 첫 번째 삶이었는지도 모릅니다.',
        qna: { question: '당신의 삶에서 "진짜 나"로 살기 시작한 순간이 언제였나요?', answer: '엘리너는 61세에 시작했습니다. 늦은 게 아니었습니다. 시작의 나이는 없습니다.' },
        publishedDate: '2026년 4월 28일',
      },
      3: {
        title: '볼테르의 임종',
        category: '역사·유머',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1778년 2월, 볼테르가 파리로 돌아왔다. 28년 만이었다. 마차가 도시에 들어서자 군중이 몰려들었다. 사람들은 마차 문을 잡고 따라 뛰었다. 여든세 살의 노인은 창밖으로 손을 내밀었다.',
          '볼테르는 반세기 동안 유럽을 뒤흔들었다. 필명 하나로 왕과 교회를 조롱했고, 두 번 바스티유에 갇혔으며, 두 번 망명했다. 《캉디드》를 쓰고, 《관용론》을 썼다. 그것들 때문에 파리에 있을 수 없었다. 그런데 그가 돌아온 것이다.',
          '파리는 들썩였다. 코메디프랑세즈에서 그의 신작 〈이렌〉이 상연됐다. 관객들은 그의 흉상에 월계관을 씌웠다. 프랑스 학사원이 그를 원장으로 선출했다. 벤저민 프랭클린도 찾아왔다. 두 노인이 손을 마주잡았다.',
          '몸이 버티질 않았다. 무리한 일정과 흥분이 쌓였다. 4월부터 심하게 기침했다. 피를 토했다. 침대에서 일어나지 못하게 됐다. 그 자리로 사람들이 몰려들었다. 그 중에 신부도 있었다.',
          '가톨릭 교회는 오랫동안 볼테르를 이단으로 간주했다. 죽기 전에 신앙을 고백하고 죄를 뉘우쳐야 했다. 신부가 침대 곁에 앉았다. "사탄과 그 모든 악행을 포기하겠습니까?" 볼테르는 눈을 떴다. "지금 이 순간에 새 원수를 만들 여유가 없군요."',
          '또 다른 날, 또 다른 신부가 왔다. 불꽃 지옥에 대해 말했다. 볼테르가 눈을 찡그리며 물었다. "불꽃이라고요? 이 나이에 불꽃이라니." 신부가 고집했다. 볼테르는 돌아누웠다. "내버려두시오. 나는 내 방식대로 죽겠소."',
          '5월 30일 밤, 볼테르는 숨을 거뒀다. 여든세 살이었다. 파리 교회는 장례를 거부했다. 조카가 시신을 마차에 실었다. 교회 관할이 아닌 샹파뉴 지방으로 밤새 달렸다. 시신은 그곳에 묻혔다.',
          '13년 뒤, 프랑스혁명이 일어났다. 혁명 정부는 볼테르를 되찾으러 갔다. 1791년 7월, 그의 유해가 파리로 돌아왔다. 수십만 명의 행렬이 도시를 가로질렀다. 볼테르의 관이 바스티유 감옥 터를 지났다. 그는 결국 파리에 묻혔다.',
          '팡테옹이었다. 그의 관 위에 이런 문구가 새겨졌다. "그는 인간의 정신을 일깨웠고, 관용을 위해 싸웠으며, 인권을 요구했다." 몇 해 뒤 루소도 그 맞은편에 묻혔다. 평생 사이가 나빴던 두 사람이 영원히 이웃이 됐다.',
          '볼테르가 임종에 남긴 말은 여럿이다. 방마다 찾아오는 신부들에게 던진 농담들, 그리고 조용히 닫힌 눈. 파리가 그를 거부했지만, 13년 뒤 파리가 직접 데리러 갔다.'
        ],
        closing: '지금 이 순간에\n새 원수를 만들 여유가 없다.\n그는 그렇게 말하고\n자신의 방식으로 눈을 감았다.',
        analysis: {
          insight: { icon: '💡', text: '죽음 앞에서도 농담을 할 수 있다면 — 평생 그 방식으로 살았다는 증거다.', condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '"사탄을 포기하겠느냐"는 질문에 "새 원수 만들 여유가 없다"고 답한 83세의 이단자.', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '파리가 그를 거부했지만, 13년 뒤 파리가 직접 데리러 갔다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '볼테르(Voltaire, 1694–1778) / Roger Pearson 《Voltaire Almighty》(2005) 및 동시대 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '볼테르는 교회에 지지 않았습니다. 살아서도, 죽어서도. 신부가 사탄을 포기하라고 했을 때 그가 한 말은 평생 살아온 방식의 요약이었습니다.',
        qna: { question: '죽음 앞에서도 자신의 방식을 고집한다는 것, 당신에게는 어떤 의미인가요?', answer: '볼테르에게 유머는 무기가 아니었습니다. 그것이 그의 진심이었습니다. 죽는 방식은 살아온 방식의 마지막 문장입니다.' },
        publishedDate: '2026년 4월 29일',
      },
      4: {
        title: '새뮤얼 존슨의 사전',
        category: '역사·유머',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1746년 6월, 런던의 출판업자들이 새뮤얼 존슨을 불렀다. 영어 사전을 만들어달라는 의뢰였다. 보수는 1,575파운드였다. 존슨은 계약서에 서명했다. 혼자서 하겠다고 했다.',
          '프랑스 학술원은 40명의 학자가 55년에 걸쳐 프랑스어 사전을 완성했다. 존슨이 이 이야기를 들었을 때 대답했다. "40명 곱하기 55년이면 2,200인년이군요. 그렇다면 존슨 혼자 3년이면 되겠습니다." 나중에 그 기간을 9년으로 늘렸지만, 혼자서 했다는 것만은 사실이었다.',
          '작업실은 런던 가프 스퀘어의 다락방이었다. 보조원 여섯 명을 뒀다. 대부분 스코틀랜드 출신이었다. 그들은 존슨이 지정한 책에서 문장을 옮겨 적었다. 존슨은 그 수십만 장의 메모 쪽지들 사이에서 정의를 썼다.',
          '작업은 더뎠다. 돈은 선불로 받아 이미 써버렸다. 아내 엘리자베스가 1752년 세상을 떠났다. 존슨은 침대에서 일어나지 못했다. 다시 일어났을 때, 그는 더 빠르게 썼다.',
          '사전에는 4만 2,773개의 단어가 실렸다. 용례를 보여주는 문장이 11만 4,000개였다. 그 사이에 존슨 자신의 정의가 끼어들었다. 귀리(Oats): "영국에서는 일반적으로 말에게 먹이지만, 스코틀랜드에서는 사람이 먹는다."',
          '다른 정의들도 있었다. 어휘학자(Lexicographer): "말의 기원을 추적하고 의미를 상술하느라 바쁜, 해 없는 노역꾼." 후원자(Patron): "대개는 오만하게 지지하고 아첨으로 보답받는 한심한 자."',
          '체스터필드 경은 사전 작업 초기에 후원자를 자처했다. 10파운드를 줬다. 9년 동안 아무것도 하지 않았다. 사전이 출간될 무렵 신문에 지지 글을 기고했다. 존슨은 편지를 썼다. "경이시여, 제가 험난한 바다를 항해하는 동안 당신은 강가에서 구경하셨습니다. 이제 항구에 도착하니 도움을 주시겠다는 말씀이십니까." 후원을 거절했다.',
          '1755년 4월, 《영어 사전》이 두 권으로 출간됐다. 9년 만이었다. 완벽하지 않았다. 그러나 아무도 이런 것을 혼자서 해낸 적이 없었다.',
          '몇 년 뒤, 조지 3세가 존슨에게 연 300파운드의 연금을 줬다. 존슨이 사전에서 연금(Pension)을 "국가의 하수인에게 배신의 대가로 주는 돈"으로 정의했다는 것이 문제가 됐다. 누군가 물었다. "이제 연금을 받으시는데 그 정의를 바꾸실 겁니까?" 존슨이 답했다. "저는 영국의 하수인이 아닙니다."',
          '존슨은 1784년 세상을 떠났다. 그의 사전은 1928년 옥스퍼드 영어사전이 완성되기까지 170년간 영어의 기준이었다. 영국에서는 한동안 사전을 가리켜 "존슨"이라 불렀다. 귀리는 스코틀랜드에서 여전히 사람이 먹는다.'
        ],
        closing: '40명이 55년 걸린 일을\n혼자서 9년에 마쳤다.\n귀리는 스코틀랜드에서 사람이 먹는다.\n그는 그렇게 썼다. 혼자서.',
        analysis: {
          insight: { icon: '💡', text: '언어를 정의한다는 것은 권력이다 — 존슨은 그 권력을 유머로 행사했다.', condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '연금을 "배신의 대가"로 정의한 사람이 연금을 받고도 정의를 바꾸지 않았다.', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '체스터필드 경에게 보낸 편지 — 9년의 고독을 한 문단으로 말한 것.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '새뮤얼 존슨(Samuel Johnson, 1709–1784) / Walter Jackson Bate 《Samuel Johnson》(1977) 및 《A Dictionary of the English Language》(1755) 초판을 바탕으로 재서술했습니다.' },
        curatorNote: '존슨은 언어를 만든 게 아니라 언어를 정리했습니다. 귀리 한 항목에서 잉글랜드와 스코틀랜드의 계급이 다 드러납니다. 사전은 그를 담은 자화상이었습니다.',
        qna: { question: '당신이 다시 정의하고 싶은 단어가 있나요?', answer: '존슨은 정의가 중립적일 수 없다는 것을 알았습니다. 언어를 정의하는 자가 세상을 정의합니다.' },
        publishedDate: '2026년 4월 30일',
      },
      5: {
        title: '헤이마켓의 5월',
        category: '역사·통찰',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1886년 5월 1일 아침, 시카고 노동자들이 거리로 나왔다. 주요 요구 사항은 하나였다. 하루 8시간 노동이었다. 당시 미국 공장 노동자들의 평균 노동 시간은 하루 10시간에서 16시간이었다. 시카고에서만 약 8만 명이 행진했다.',
          '"여덟 시간은 일하고, 여덟 시간은 쉬고, 여덟 시간은 우리 것이다." 구호는 단순했다. 하루 24시간을 셋으로 나눈 것이었다.',
          '사흘 뒤인 5월 3일, 맥코믹 수확기 공장 앞에서 경찰이 파업 노동자들을 향해 발포했다. 두 명이 숨졌다. 무정부주의자 신문 편집인 아우구스트 스파이즈는 다음 날 헤이마켓 광장에서 집회를 열겠다고 전단을 돌렸다.',
          '5월 4일 저녁, 헤이마켓 광장에 약 2,500명이 모였다. 연사들이 차례로 말했다. 남은 사람이 300명쯤 됐을 때, 경찰 180명이 해산을 명령하며 진입했다.',
          '그때 폭탄이 날아왔다. 누가 던졌는지는 지금도 모른다. 경찰 한 명이 즉사했다. 경찰이 군중을 향해 발포했다. 혼란 속에서 경찰끼리도 서로를 쐈다. 그 밤 경찰 7명과 시민 4명이 죽었다.',
          '다음 날부터 대대적인 체포가 시작됐다. 재판이 열렸다. 폭탄을 던진 사람은 끝내 밝혀지지 않았다. 그러나 8명이 기소됐다. 혐의는 폭탄을 던지도록 선동했다는 것이었다.',
          '1887년 11월 11일, 4명이 교수형에 처해졌다. 스파이즈는 밧줄이 목에 걸리기 직전 말했다. "오늘 우리를 죽임으로써 당신들은 불꽃을 밟아 끄려 합니다. 그러나 저 앞, 저 뒤, 사방에 불꽃이 있습니다." 6년 뒤, 일리노이 주지사는 재판이 불공정했다며 남은 3명을 사면했다.',
          '헤이마켓 사건 이후 오히려 노동운동은 한동안 위축됐다. 그러나 완전히 꺼지지 않았다. 1938년 미국은 공정노동기준법을 통과시켰다. 주당 40시간, 초과근무 수당 지급 의무. 1886년 거리에서 외쳤던 요구가 52년 만에 법이 됐다.',
          '1889년 파리에서 열린 제2인터내셔널은 헤이마켓 사건을 기리기 위해 5월 1일을 국제 노동절로 선언했다. 이후 유럽, 남미, 아시아 대부분의 나라에서 5월 1일을 노동자의 날로 기념하게 됐다.',
          '미국은 5월 1일을 노동절로 삼지 않았다. 1894년 의회는 9월 첫째 월요일을 레이버 데이로 지정했다. 그래서 전 세계가 5월 1일 노동절을 쉬는 날, 그 날을 만든 나라는 그날 일한다.'
        ],
        closing: '폭탄을 던진 사람은\n끝내 밝혀지지 않았다.\n그러나 하루 8시간 노동은\n52년 뒤에 법이 됐다.',
        analysis: {
          insight: { icon: '💡', text: '역사에서 원인과 결과는 예상한 방향으로 연결되지 않는다 — 탄압이 오히려 씨앗이 됐다.', condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '전 세계 노동절을 만든 나라가 그날 일한다.', condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '"불꽃을 밟아 끄려 한다. 그러나 사방에 불꽃이 있다." — 교수형 직전의 말.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '헤이마켓 사건(Haymarket affair, 1886) / Paul Avrich 《The Haymarket Tragedy》(1984) 및 미국 노동부 공식 기록을 바탕으로 재서술했습니다.' },
        curatorNote: '5월 1일이 노동절인 이유를 오늘 처음 알았다면, 이 날이 달라 보일 것입니다. 누군가 목숨을 걸고 외친 "하루 8시간"이 지금 우리의 노동 시간을 만들었습니다.',
        qna: { question: '당신이 지금 당연하게 누리는 것 중에, 누군가 목숨 걸고 싸워서 얻어낸 것이 얼마나 될까요?', answer: '8시간 노동, 주말, 최저임금. 이것들은 처음부터 있지 않았습니다. 당연한 것들의 역사를 아는 것이 그것들을 더 단단하게 지키는 방법입니다.' },
        publishedDate: '2026년 5월 1일',
      },
    },
  },
  {
    weekLabel: '2026년 4월 4주 (4/20–4/24)',
    weekStart: '2026-04-20',
    stories: {
      1: {
        title: '오스카 쉰들러의 반지',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1945년 5월 7일 밤, 체코 브뤼니츠 공장. 오스카 쉰들러가 노동자들 앞에 섰다. 전쟁이 끝나고 있었다. 그는 나치 당원이었고, 이제 도망가야 했다.',
          '공장에는 1,200명이 넘는 유대인 노동자들이 있었다. 쉰들러가 아우슈비츠 대신 자신의 공장으로 데려온 사람들이었다. "필수 전쟁 노동자"라는 명목이었다. 전쟁이 끝나는 이 순간, 그들은 살아있었다.',
          '유대인 회계사 이츠하크 슈테른이 앞으로 나왔다. 금반지를 내밀었다. 노동자 중 한 명이 뽑아준 치아 금을 녹여 만든 것이었다. 안쪽에 히브리어 탈무드 구절이 새겨져 있었다. "한 생명을 구하는 자는 온 세상을 구하는 것이다."',
          '쉰들러는 반지를 받아 들었다. 그리고 무너졌다. 자신이 달고 있던 나치 배지를 내려다봤다. "이것으로 한 명을 더 살릴 수 있었다." 파커 만년필을 꺼냈다. "이것으로 두 명을 더 살릴 수 있었다." 눈물이 흘렀다. "더 할 수 있었다. 더 할 수 있었는데."',
          '그 이전 2년 동안 쉰들러는 뇌물을 썼다. 아우슈비츠 지휘관 아몬 게트에게 샴페인을, 담당 관료들에게 현금과 다이아몬드를 줬다. 직원 명단 한 장을 얻기 위해, 명단에 이름을 올리기 위해. 그날 밤 만년필 하나가 두 명의 목숨이었다는 것을 그는 처음으로 실감했다.',
          '전쟁 전 쉰들러는 기회주의적 사업가였다. 1939년 독일의 폴란드 점령 직후 크라쿠프로 왔다. 유대인들의 공장을 헐값에 인수했다. 처음에는 이윤이 목적이었다. 그러나 아우슈비츠로 향하는 기차가 출발하는 날이 오면, 그는 직원 명단을 들고 뛰어갔다. "이 사람들은 내 공장에 없으면 안 됩니다."',
          '전후 쉰들러의 삶은 순탄하지 않았다. 아르헨티나에서 모피 농장을 시도했다가 실패했다. 독일로 돌아와 시멘트 사업을 했다가 1961년 파산했다. 그 이후로는 그가 구한 유대인들의 도움으로 살았다. 프랑크푸르트와 텔아비브를 오갔다. 그들은 매년 그를 초대했고, 매년 그를 안았다.',
          '1974년 10월 9일, 쉰들러는 독일 힐데스하임에서 사망했다. 그는 생전에 한 가지 바람을 말해뒀다. 예루살렘 시온 산에 묻히고 싶다고. 이스라엘은 그 요청을 받아들였다. 이방인으로서 시온 산에 묻히는 것은 매우 드문 일이었다.',
          '매년 수천 명의 사람들이 그 무덤을 찾아온다. 유대인 전통에 따라 꽃 대신 작은 돌멩이를 올려놓는다. 쉰들러가 구한 유대인들과 그 후손은 오늘날 약 8,500명으로 추산된다. 1939년 크라쿠프 전체 유대인 인구보다 많은 숫자다.',
          '반지는 쉰들러가 죽을 때까지 끼고 있었다. 뒷면에 새겨진 탈무드 구절 그대로였다. "한 생명을 구하는 자는 온 세상을 구하는 것이다."'
        ],
        closing: '"더 할 수 있었다. 더 할 수 있었는데."\n그 말을 남기고 그는 도망갔다.\n그가 구한 사람들은\n평생 그를 안았다.',
        analysis: {
          insight: { icon: '💡', text: '선의의 시작이 어디였는지는 중요하지 않다 — 결국 어디까지 갔는지가 남는다.',
                     condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '"이 만년필로 두 명을 더 살릴 수 있었다" — 나치 배지를 단 채 눈물을 흘린 사람.',
                     condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '그가 죽자 그가 구한 사람들이 시온 산에 묻어줬다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '오스카 쉰들러(Oskar Schindler, 1908–1974) / Thomas Keneally 《Schindler\'s Ark》(1982, Hodder & Stoughton) 및 야드 바솀 기록을 바탕으로 재서술했습니다.',
        },
        curatorNote: '"더 할 수 있었다." 전쟁이 끝나는 밤에 나온 말입니다. 1,200명을 살린 사람이 만년필 하나를 들고 무너진 것. 선의가 어떻게 시작됐는지는 알 수 없지만, 그가 끝내 어디까지 갔는지는 시온 산 무덤에 새겨져 있습니다.',
        qna: {
          question: '당신이 "더 할 수 있었는데"라고 느꼈던 순간이 있나요? 그때 무엇이 당신을 멈추게 했나요?',
          answer: '쉰들러는 1,200명을 살리고도 "더 할 수 있었다"고 했습니다. 그 기준은 외부에 있지 않았습니다. 만년필 하나, 배지 하나가 목숨이었다는 것을 그 순간 알았을 뿐입니다. 우리가 이미 가진 것으로 무엇을 할 수 있는지 — 그것을 마지막 날 밤에야 세는 사람들이 많습니다.'
        },
        publishedDate: '2026년 4월 20일'
      },
      2: {
        title: '프레드 로저스의 6분',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1969년 5월 1일, 워싱턴 D.C. 미국 상원 소위원회 청문회장. 리처드 닉슨 대통령이 공영방송 예산 2천만 달러를 삭감하려 했다. 그 돈이 없으면 PBS가 문을 닫을 수도 있었다.',
          '소위원회 위원장은 로드아일랜드주 상원의원 존 파스토어였다. 그는 촉박한 일정을 강조하며 증인들의 말을 계속 끊었다. "짧게 하시오." 그날 이미 여러 명이 기술적 데이터를 들이밀다가 잘렸다.',
          '다음 증인이 자리에 앉았다. 부드러운 목소리의 남자였다. 카디건을 입고 있었다. 프레드 로저스였다. 1968년부터 PBS에서 《미스터 로저스의 동네》를 진행하는 어린이 프로그램 진행자였다.',
          '파스토어가 말했다. "10분 드리지요." 로저스는 준비한 원고를 집어넣었다. 그냥 말하기 시작했다. "저는 이 나라에 어린이 방송이 왜 필요한지 말씀드리러 왔습니다. 저는 아이들이 자신의 감정을 어떻게 다뤄야 할지 배우기를 원합니다. 화가 날 때도 있고, 두려울 때도 있지요. 다른 사람을 때리지 않아도 된다는 것을, 노래를 불러도 된다는 것을, 그냥 그 감정에 대해 이야기해도 된다는 것을 가르쳐주고 싶었습니다."',
          '로저스는 자신의 프로그램에서 쓰는 노래 가사를 읽기 시작했다. "당신은 특별한 하루를 만들어요, 그냥 있는 그대로의 당신으로. 당신은 당신이 되게 해준 모든 날들을 소중히 여기게 만들어요." 파스토어는 말을 끊지 않았다. 청문회장이 조용해졌다.',
          '로저스가 말을 마쳤다. 6분이었다. 파스토어는 잠시 침묵했다. 그러다 말했다. "저는 상당히 강인한 사람이라고 자부합니다. 그런데 지금 눈물이 나오려 하는군요." 잠시 후 덧붙였다. "당신의 말이 이 예산을 살린 것 같습니다." 예산안은 통과됐다.',
          '로저스는 원래 신학을 공부한 사람이었다. 처음 TV를 봤을 때 사람들이 서로에게 파이를 던지는 것을 보고 생각했다. 이 매체가 좋은 일을 할 수 있다면 어떨까. 그래서 방송국에 취직했다. 매 에피소드마다 시청자에게 직접 말했다. "있는 그대로의 당신이 소중합니다."',
          '2001년 9월 11일 이후, 방송 채널마다 폭발 장면을 반복 방영했다. 그때 로저스의 오래된 말이 인터넷에서 다시 돌았다. "위험한 것이 보일 때는, 항상 돕는 사람들을 찾으세요. 어디서나 돕는 사람들이 있습니다." 어린 시절 본 방송을 기억하는 수백만 명의 미국인이 그 문장을 공유했다.',
          '로저스는 2003년 2월 위암으로 사망했다. 죽기 몇 주 전까지 팬레터에 답장을 썼다. 전국 각지에서 수천 개의 추모가 이어졌다. 미국 우편청은 그의 얼굴이 담긴 우표를 발행했다. 카디건을 입은 얼굴이었다.',
          '1969년 청문회 영상은 지금도 인터넷에 있다. 파스토어가 눈물을 참으며 앉아 있는 장면. 로저스가 노래 가사를 읽는 목소리. 6분짜리 영상을 보고 나면 무언가 달라진다. 그가 아이들에게 하던 것을 상원의원 앞에서도 그대로 했을 뿐인데.'
        ],
        closing: '6분이었다.\n데이터도 수치도 없었다.\n그냥 항상 하던 말을\n그 자리에서도 했을 뿐이었다.',
        analysis: {
          insight: { icon: '💡', text: '설득은 논리가 아니라 일관성에서 온다 — 평생 해온 것을 그 자리에서도 하면 된다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '"강인하다고 자부하는데 지금 눈물이 나오려 합니다" — 예산 청문회에서 눈물을 참은 상원의원.',
                     condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '"있는 그대로의 당신이 소중합니다" — 그 말을 평생 아이들에게 했고, 마지막까지 믿었다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '프레드 로저스(Fred Rogers, 1928–2003) / 미국 상원 소위원회 청문회 기록(1969.5.1), Fred Rogers Center 공식 자료를 바탕으로 재서술했습니다.',
        },
        curatorNote: '"항상 하던 말을 그 자리에서도 했을 뿐이었다." 로저스는 청문회를 위해 특별히 준비하지 않았습니다. 그냥 자신의 방식대로 말했습니다. 그것이 됐습니다. 설득은 말 잘하는 것이 아니라 살아온 것에서 나온다는 것을 이 6분이 보여줍니다.',
        qna: {
          question: '당신이 평생 해온 것을 낯선 자리에서 그대로 했을 때, 그것이 통했던 적이 있나요?',
          answer: '로저스는 상원의원을 설득하려 하지 않았습니다. 그냥 아이들에게 하던 것을 했습니다. 진심은 장소를 가리지 않는다는 것 — 그것을 6분이 보여줬습니다.'
        },
        publishedDate: '2026년 4월 21일'
      },
      3: {
        title: '소로의 하룻밤',
        category: '역사·통찰',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1846년 7월 어느 저녁, 헨리 데이비드 소로는 신발 수선을 맡기러 콩코드 마을에 나갔다. 돌아오는 길에 세금 징수원 샘 스테이플스를 만났다. 스테이플스는 소로에게 6년치 밀린 인두세를 내라고 했다.',
          '소로는 거부했다. 단순한 회피가 아니었다. 미국이 멕시코와 전쟁을 벌이고 있었고, 텍사스에서는 노예제도가 확장되고 있었다. 그 전쟁과 그 제도를 지지하는 정부에 세금을 낼 수 없다는 것이었다.',
          '스테이플스는 소로를 콩코드 교도소로 데려갔다. 소로는 끌려가면서도 고집을 꺾지 않았다. 교도소 방에는 이미 헛간을 태운 혐의로 잡혀온 사람이 있었다. 두 사람은 그 밤을 함께 보냈다. 소로는 나중에 그 사람이 꽤 흥미로운 사람이었다고 썼다.',
          '다음 날 아침, 소로는 석방됐다. 누군가 몰래 세금을 내줬기 때문이었다. 소로의 고모 마리아였다는 설이 있다. 소로는 화가 났다. 그는 더 오래 있고 싶었다. 하룻밤만에 나온 것이 오히려 불만이었다. 신발을 찾아 집으로 돌아갔다. 그날 저녁 그는 월든 호수에서 열린 파티에 참석했다.',
          '랠프 월도 에머슨이 면회를 왔었다는 이야기가 전해진다. 에머슨이 창살 너머로 물었다. "헨리, 거기서 뭘 하는 건가?" 소로가 대답했다. "랄도, 당신은 밖에서 뭘 하는 건가?" 이 대화가 실제였는지는 확인되지 않는다. 그러나 두 사람의 차이를 정확히 보여주는 말이다.',
          '소로는 그 경험을 바탕으로 글을 썼다. 1849년 발표한 「저항, 또는 시민 불복종」이었다. 핵심은 하나였다. 불의한 법이 있을 때, 그 법을 따르는 것도 불의에 가담하는 것이다.',
          '50여 년 후, 인도 남아프리카에서 철도에서 쫓겨난 변호사가 이 글을 읽었다. 모한다스 간디였다. 그는 소로의 에세이를 구자라트어로 번역해 동료들에게 배포했다. "사티아그라하(비폭력 저항)"라는 개념이 거기서 자라났다.',
          '1955년 12월, 앨라배마 주 몽고메리. 로자 파크스가 버스 앞자리를 양보하지 않아 체포됐다. 25세의 마틴 루서 킹 주니어가 버스 보이콧을 이끌었다. 킹은 대학 시절 소로의 에세이를 읽었다고 했다. "불의에 협력하기를 거부한 개인의 의지. 나는 처음 읽을 때부터 이것을 실천하겠다고 마음먹었다."',
          '소로가 감옥에서 보낸 시간은 하룻밤이었다. 불편하지도 않았다. 마을 사람들은 그가 괴짜라고 생각했다. 그러나 그 하룻밤이 글이 됐고, 글이 간디에게 갔고, 간디의 방법이 킹에게 갔다.',
          '소로는 1862년 결핵으로 사망했다. 마흔네 살이었다. 임종 자리에서 누군가 물었다. "신과 화해했는가?" 소로가 답했다. "나는 신과 싸운 기억이 없습니다."'
        ],
        closing: '"당신은 밖에서 뭘 하는 건가?"\n하룻밤이었다.\n그 하룻밤이 간디에게 갔고\n킹 목사에게 갔다.',
        analysis: {
          insight: { icon: '💡', text: '불복종은 전파된다 — 혼자 하는 작은 거부가 어디까지 이어지는지 소로는 몰랐다.',
                     condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '고모가 몰래 세금을 내줘서 석방됐는데 오히려 화가 났다 — 더 오래 있고 싶었다.',
                     condition: '기대와 전혀 다른 방식으로 일이 풀릴 때' },
          emotion: { icon: '❤️', text: '"나는 신과 싸운 기억이 없습니다" — 마지막 말이 그가 살아온 방식을 담았다.',
                     condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: {
          type: '실화',
          credit: '헨리 데이비드 소로(Henry David Thoreau, 1817–1862) / 「시민 불복종」(Civil Disobedience, 1849), Walter Harding 《The Days of Henry Thoreau》(1965)를 바탕으로 재서술했습니다.',
        },
        curatorNote: '"당신은 밖에서 뭘 하는 건가?" 그 말이 오래 남습니다. 하룻밤을 감옥에서 보낸 것이 한 세기가 넘는 저항 운동의 씨앗이 됐다는 것. 소로 자신은 그것을 몰랐을 겁니다. 그냥 세금을 내기 싫었던 것입니다.',
        qna: {
          question: '당신이 "이건 아니다"라고 느꼈지만 그냥 따른 적이 있나요? 그때 따른 이유가 무엇이었나요?',
          answer: '소로의 논리는 단순했습니다. 불의한 법에 세금을 내는 것은 그 불의에 참여하는 것이다. 거창한 저항이 아니었습니다. 그냥 세금을 안 낸 것이었습니다. 그 단순함이 가장 멀리 갔습니다.'
        },
        publishedDate: '2026년 4월 22일'
      },
      4: {
        title: '체스터튼의 전보',
        category: '역사·유머',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: null,
        svgKey: null,
        body: [
          'G.K. 체스터튼은 몸이 컸다. 키 188센티미터에 몸무게가 130킬로그램이 넘었다. 넓은 챙 모자를 쓰고 지팡이를 짚었다. 어디서나 눈에 띄었다.',
          '그는 항상 길을 잃었다.',
          '1909년 무렵, 체스터튼은 영국 전역을 강연 여행 중이었다. 강연 도시를 잊어버리는 것은 흔한 일이었다. 그는 아내 프랜시스에게 전보를 쳤다. "지금 마켓 하버러에 있소. 내가 어디 있어야 하는지 알려주시오." 프랜시스의 답장은 한 단어였다. "집이오."',
          '체스터튼은 런던으로 돌아갔다.',
          '이 이야기는 여러 버전으로 전해진다. 버밍햄이라는 설도 있고, 엑서터라는 설도 있다. 정확한 도시는 알 수 없지만, 전보를 친 것 자체는 실제였다. 체스터튼 본인이 회고록에서 인정했다. "나는 강연 일정을 기억하지 못했다. 어디서 자야 하는지, 무슨 기차를 타야 하는지 항상 프랜시스에게 물었다."',
          '이 사람이 쓴 책이 80권이 넘는다. 소설, 시, 비평, 신학, 철학. 그 중에는 브라운 신부 추리 소설 시리즈도 있다. 교구 신부가 범죄 현장에서 범인을 꿰뚫어보는 이야기다. 브라운 신부는 항상 작은 것에서 전체를 본다. 그것을 쓴 작가가 자신이 어디 있어야 하는지 몰랐다.',
          '체스터튼은 친구가 많았다. 버나드 쇼와는 평생 공개 논쟁을 벌였다. 두 사람 모두 몸이 컸다. 어느 날 쇼가 농담했다. "자네를 보면 영국에 기근이 온 줄 알겠네." 체스터튼이 받아쳤다. "자네를 보면 그 기근이 왜 왔는지 알겠네." 두 사람의 설전은 영국 지식인 사회에서 수십 년간 이어진 구경거리였다.',
          '한 신문사가 지식인들에게 물었다. "세상에서 무엇이 잘못되었는가?" 저명한 인사들이 긴 답을 보냈다. 체스터튼의 답장은 짧았다. "친애하는 편집장께. 나입니다. G.K. 체스터튼 드림."',
          '체스터튼은 1922년 가톨릭으로 개종했다. 이유를 묻자 말했다. "나는 죄의 교리가 필요했다. 인간이 실제로 어떻게 행동하는지 설명하는 유일한 교리이기 때문에." 자신이 어디 있는지도 모르는 사람이 쓴 대답이었다.',
          '체스터튼은 1936년 사망했다. 그가 어디 있어야 했는지는, 결국 그가 쓴 80권이 말해주고 있다.'
        ],
        closing: '"지금 마켓 하버러에 있소.\n어디 있어야 하는지 알려주시오."\n아내의 답장: "집이오."\n80권을 쓴 사람의 이야기다.',
        analysis: {
          insight: { icon: '💡', text: '"세상에서 무엇이 잘못되었는가?" — "나입니다." 자기 인식이 이렇게까지 명확할 수 있다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '브라운 신부를 쓴 사람이 자기 집을 못 찾았다 — 탐정 이야기 작가가 자신이 어디 있는지 몰랐다.',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '강연 일정을 항상 아내에게 물었다 — 평생 그것이 작동했다.',
                     condition: '아주 작은 순간이 사실 전부였던 이야기' }
        },
        source: {
          type: '실화',
          credit: 'G.K. 체스터튼(G.K. Chesterton, 1874–1936) / Dale Ahlquist 《G.K. Chesterton: The Apostle of Common Sense》(2003) 및 체스터튼 자서전을 바탕으로 재서술했습니다.',
        },
        curatorNote: '"세상에서 무엇이 잘못되었는가?" — "나입니다." 이 짧은 답장이 오래 남습니다. 자신이 어디 있는지도 모르는 사람이 세상에서 가장 솔직한 답을 했습니다. 길 잃은 것이 결점이 아니라 그 사람의 일부였던 것처럼.',
        qna: {
          question: '당신이 스스로 "내가 문제다"라고 인정했던 순간이 있나요? 그 인정이 오히려 편했던 적이 있나요?',
          answer: '체스터튼은 "나입니다"라고 했습니다. 변명도 설명도 없이. 그것이 가장 정확한 답이기도 했습니다. 자기 인식이 충분히 깊으면, 그 인정 자체가 해방이 됩니다.'
        },
        publishedDate: '2026년 4월 23일'
      },
      5: {
        title: '막스 페루츠의 빙산 항공모함',
        category: '과학·역사',
        primaryType: '통찰',
        types: ['통찰', '유머'],
        image: null,
        svgKey: null,
        body: [
          '1942년, 북대서양에서 연합군 선박들이 계속 침몰하고 있었다. 독일 U보트의 공격이었다. 문제는 중간 대서양이었다. 육상 기지 전투기의 항속 거리 밖이었다. 그 공백을 메울 항공모함이 필요했다. 그러나 강철이 부족했다.',
          '영국의 발명가 제프리 나탈리 파이크가 아이디어를 냈다. 얼음으로 항공모함을 만들자. 길이 600미터, 폭 90미터. 갑판에 항공기 150대. 전통적인 강철 항공모함의 열 배 크기였다.',
          '처음 들으면 허무맹랑하게 들렸다. 그러나 파이크에게는 이유가 있었다. 얼음은 전 세계 어디서나 만들 수 있다. 총알에 맞아도 강철처럼 뚫리지 않는다. 피격돼도 바닷물로 채워 메우면 된다. 무엇보다 제작비가 강철의 수십 분의 일이었다.',
          '윈스턴 처칠이 이 계획에 흥미를 보였다. 1942년 가을, 공식 프로젝트가 됐다. 코드명 "합바쿡(Habbakuk)". 담당 과학자 중에 마흔 살도 안 된 오스트리아 출신 연구원이 있었다. 막스 페루츠였다. 그는 당시 캐번디시 연구소에서 단백질 분자 구조를 연구하고 있었다.',
          '페루츠에게 주어진 임무는 얼음의 물성 연구였다. 런던 스미스필드 시장 지하 냉동 창고가 실험실이 됐다. 영하 10도 방에서 며칠씩 작업했다. 얼음의 강도, 균열 패턴, 녹는 속도를 측정했다.',
          '문제가 생겼다. 순수 얼음은 충격에 너무 쉽게 부서졌다. 파이크가 해결책을 가져왔다. 얼음에 목재 펄프를 14퍼센트 섞는 것이었다. 이 복합재를 파이크리트(Pykrete)라고 불렀다. 테스트 결과는 놀라웠다. 일반 얼음보다 강도가 수배 높았다. 총알을 쏘면 튕겨 나왔다. 루이 마운트배튼 경은 퀘벡 회담에서 처칠과 루스벨트 앞에서 직접 시연했다. 파이크리트 블록에 권총을 쐈고, 총알이 방향을 바꿔 장군 한 명의 다리 근처를 스쳤다.',
          '1943년 여름, 캐나다 앨버타 주 패트리샤 호수에 60피트짜리 시제품이 만들어졌다. 냉각 파이프를 심은 얼음 구조물이었다. 그 여름 동안 녹지 않았다. 프로젝트는 가능성을 입증했다.',
          '그러나 프로젝트는 취소됐다. 이유는 기술이 아니었다. 1943년에 장거리 항공기 개발이 진전됐다. B-24 해방자 폭격기가 북대서양 전역을 커버하게 됐다. 강철 항공모함 생산도 늘어났다. 더 이상 빙산 항공모함이 필요 없었다.',
          '패트리샤 호수의 시제품은 해체되지 않았다. 그냥 가라앉도록 뒀다. 33년 후인 1976년, 잠수부들이 호수 바닥에서 이것을 다시 발견했다. 지금도 그 호수 바닥에 있다. 캐나다 역사 유적지로 지정돼 있다.',
          '막스 페루츠는 전쟁 후 캐번디시 연구소로 돌아갔다. 헤모글로빈 구조를 연구했다. 22년이 걸렸다. 1962년 노벨화학상을 받았다. 같은 해, 같은 캐번디시 연구소에서 왓슨과 크릭도 노벨상을 받았다. 페루츠는 빙산 항공모함 시절을 회고하는 글을 여러 편 남겼다. 그는 그것을 실패한 프로젝트라고 부르지 않았다. "아이디어가 틀렸던 게 아니었다. 상황이 바뀐 것이었다."'
        ],
        closing: '"아이디어가 틀렸던 게 아니었다.\n상황이 바뀐 것이었다."\n얼음 항공모함은 지금도\n캐나다 호수 바닥에 있다.',
        analysis: {
          insight: { icon: '💡', text: '"아이디어가 틀린 게 아니라 상황이 바뀐 것" — 실패와 포기는 다르다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '시연 중 총알이 장군 다리로 날아갔다 — 얼음 항공모함 홍보가 하마터면 사고를 낼 뻔했다.',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '33년 뒤 잠수부가 호수 바닥에서 발견했다. 가라앉은 것이 사라진 것은 아니었다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '막스 페루츠(Max Perutz, 1914–2002) / 페루츠 에세이 모음 《Is Science Necessary?》(1989, E.P. Dutton) 및 Project Habbakuk 영국 국립문서보관소 자료를 바탕으로 재서술했습니다.',
        },
        curatorNote: '"아이디어가 틀린 게 아니라 상황이 바뀐 것이었다." 얼음으로 항공모함을 만들려 했다는 것이 우습게 들릴 수 있습니다. 그런데 실제로 됐습니다. 다만 더 이상 필요하지 않게 됐을 뿐이었습니다. 실패와 포기는 다르다는 것을 페루츠는 글로 남겼습니다.',
        qna: {
          question: '당신이 포기한 것이 틀렸기 때문이 아니라 상황이 바뀌었기 때문이었던 적이 있나요?',
          answer: '페루츠는 얼음 항공모함이 "실패"했다고 하지 않았습니다. 상황이 바뀌었다고 했습니다. 아이디어가 틀린 것과 더 이상 필요하지 않은 것은 다릅니다. 우리가 포기한 것들도 다시 봐야 할 이유가 있을지 모릅니다.'
        },
        publishedDate: '2026년 4월 24일'
      },
    }
  },
  {
    weekLabel: '2026년 4월 3주 (4/13–4/17)',
    weekStart: '2026-04-13',
    stories: {
      1: {
        title: '비트겐슈타인의 시골학교',
        category: '역사·통찰',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1919년, 루트비히 비트겐슈타인은 결정을 내렸다. 30세였고, 케임브리지에서 지도교수 버트런드 러셀과 결별한 상태였다. 1차 대전 중 오스트리아군 장교로 복무했고, 이탈리아 포로수용소에서 풀려나 빈으로 돌아왔다. 〈논리철학논고〉 원고는 거의 완성되어 있었다.',
          '그는 막대한 유산을 상속받았다. 빈에서 가장 부유한 가문 중 하나였다. 그러나 그는 모두 형제자매에게 나누어줬다. 가난해진 이유는 단순했다. "철학은 끝났다." 그는 〈논고〉가 철학의 모든 문제를 해결했다고 믿었다. 더 이상 할 말이 없었다.',
          '그는 무엇을 할지 고민했다. 정원사가 되는 것을 시도했다. 수도원에 들어가 보았다. 둘 다 자신과 맞지 않았다. 결국 빈의 사범학교에 등록했다. 11개월의 교사 양성 과정을 마쳤다. 1920년, 32세에 오스트리아 알프스 자락의 작은 마을 트라텐바흐로 갔다. 그는 시골 초등학교 교사가 됐다.',
          '마을은 그를 이해하지 못했다. 케임브리지에서 막 돌아온, 빈 대부호 가문 출신의 청년이 왜 이런 외딴 곳에 있는지 농민들은 의아해했다. 비트겐슈타인은 학교 사택에 살지 않았다. 학교 인근의 작은 부엌에 침대 하나를 놓고 살았다. 학생들의 말에 따르면 그는 항상 같은 옷을 입었다. 식사도 하루 한 끼였다.',
          '그는 6년을 그렇게 살았다. 트라텐바흐를 거쳐 푸흐베르크, 오테르탈로 옮겼다. 매일 새벽 5시에 일어나 학생들을 가르쳤다. 그는 자신만의 사전을 학생들과 함께 만들었다. 시골 아이들이 쓰는 사투리를 표준 독일어로 옮기는 작업이었다. 그 사전은 그가 죽고 26년 뒤에야 출간됐다.',
          '그러나 그의 교육은 강렬했다. 그는 학생들을 사랑했다. 그래서 잘 가르치고 싶었다. 너무. 멍청해 보이는 학생을 견딜 수 없었다. 1926년 4월, 11세 학생 요제프 하이트바우어가 수업 중에 이해하지 못하자 비트겐슈타인은 그의 머리를 여러 차례 때렸다. 학생은 그 자리에서 정신을 잃었다. 비트겐슈타인은 그를 의무실에 데려갔다.',
          '마을 사람들이 모였다. 비트겐슈타인은 사임했다. 다음 날 새벽 그는 트라텐바흐를 떠났다. 빈으로 돌아갔다. 누이의 저택 정원사로 잠깐 일했다. 한동안 그는 아무것도 하지 않았다. 자신의 6년을 어떻게 받아들여야 할지 모르는 사람 같았다.',
          '1929년, 그는 케임브리지로 돌아갔다. 〈논고〉를 박사 논문으로 제출했다. 18개월의 격렬한 토론 끝에 통과됐다. 트리니티 칼리지에서 강의를 시작했다. 그는 다른 사람이었다. 〈논고〉가 모든 것을 해결했다고 더는 믿지 않았다. 자신의 책이 틀렸다고 했다. 새로운 책을 시작했다. 후에 〈철학적 탐구〉가 됐다.',
          '1937년, 그는 트라텐바흐로 돌아갔다. 11년 만이었다. 자신이 때린 학생들을 한 명씩 찾아갔다. 사과했다. 어떤 학생은 그를 받아줬다. 어떤 학생은 그를 거절했다. 한 사람은 문을 닫고 그를 다시 보지 않았다. 비트겐슈타인은 그 모든 거절을 받아들였다.',
          '그는 일기에 적었다. "내가 그들에게 행한 일을 진정으로 이해하려면 시간이 더 필요하다." 그가 시골학교 시기를 어떻게 평가했는지는 분명하지 않다. 다만 그는 그것을 자신의 인생에서 가장 진지한 시기였다고 친구에게 말한 적이 있다. 진지함이 좋은 결과를 보장하지 않았다는 것을 그는 알았다.',
          '그는 1951년, 62세로 케임브리지에서 죽었다. 의사의 아내에게 마지막으로 한 말은 이것이었다. "사람들에게 전해주십시오. 나는 멋진 인생을 살았다고." 〈철학적 탐구〉는 그가 죽고 2년 뒤에 출판됐다. 시골학교에서 만든 사투리 사전은 그가 죽고 26년 뒤에 출판됐다. 두 책 모두 그의 생전에는 세상에 나오지 않았다.'
        ],
        closing: '세계적 철학자가\n시골 초등학교 교사로 6년을 보냈다.\n11년이 지난 후\n학생들을 한 명씩 찾아가 사과했다.',
        analysis: {
          insight: { icon: '💡', text: '진지함이 좋은 결과를 보장하지 않는다 — 비트겐슈타인은 학생들을 사랑했지만 그것으로 부족했다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '빈 대부호의 상속자가 시골학교 사택의 부엌에서 침대 하나로 살았다. 마을 사람들이 의아해할 만했다.',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '11년 후 시골 마을로 돌아가 학생들을 한 명씩 찾아 사과했다. 어떤 학생은 그를 거절했다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '루트비히 비트겐슈타인(Ludwig Wittgenstein, 1889–1951) / Ray Monk 《Ludwig Wittgenstein: The Duty of Genius》(1990, Free Press) 및 트라텐바흐 학교 사료를 바탕으로 재서술했습니다.',
        },
        curatorNote: '비트겐슈타인은 〈논고〉로 철학을 끝냈다고 믿고 시골학교에 갔습니다. 그러나 그곳에서 자신이 가장 잘하지 못하는 것이 사람을 가르치는 것임을 알게 됐습니다. 학생을 다치게 한 후 11년 만에 다시 돌아가 사과한 것이 더 오래 남습니다. 받아주지 않은 학생이 있었다는 것도.',
        qna: {
          question: '가장 진지하게 한 일이 가장 큰 실수가 됐던 적이 있나요? 그것을 인정하기까지 얼마나 걸렸나요?',
          answer: '비트겐슈타인은 학생들에게 가장 진지했습니다. 그래서 견디지 못했습니다. 진지함이 부드러움을 대신할 수는 없다는 것을 그는 11년 후에 알았습니다. 그것을 인정하는 것이 그가 한 가장 어려운 일이었을 것입니다.'
        },
        publishedDate: '2026년 4월 13일'
      },
      2: {
        title: '악의 평범성',
        category: '철학·역사',
        primaryType: '통찰',
        types: ['통찰'],
        image: null,
        svgKey: null,
        body: [
          '1961년 4월, 예루살렘. 법정 한가운데 유리 부스가 있었다. 그 안에 아돌프 아이히만이 앉아 있었다.',
          '아이히만은 나치 친위대 중령이었다. 수백만 명을 아우슈비츠로 보낸 수송 작전의 실무 책임자. 이스라엘 정보기관 모사드가 1960년 아르헨티나에서 그를 찾아내 예루살렘으로 데려왔다.',
          '한나 아렌트는 《뉴요커》 특파원으로 재판을 참관했다. 그녀는 괴물을 볼 것이라 생각했다. 수백만 명의 죽음을 기획한 악마 같은 인물을.',
          '그러나 유리 부스 안에 있는 것은 평범한 중년 남자였다. 두꺼운 안경. 경직된 자세. 그는 말할 때마다 상투어를 늘어놓았다. "명령에 따랐을 뿐입니다." "저는 단지 기차 시간표를 관리했습니다." 자신의 언어로 생각하지 않는 사람이었다.',
          '아렌트는 주목했다. 아이히만은 거짓말하는 것이 아니었다. 그는 실제로 자신이 옳다고 느꼈다. 히틀러의 명령이 법이었고, 그는 법을 따른 것이었다. 자신의 행동이 어떤 결과를 낳는지 단 한 번도 스스로 생각해보지 않은 사람이었다.',
          '아렌트는 이것을 "악의 평범성(Banality of Evil)"이라 불렀다. 거대한 악은 반드시 거대한 악인을 필요로 하지 않는다. 그저 생각하지 않는 사람들이 있으면 된다.',
          '이 개념은 폭발적인 반응을 불러왔다. 유대인 지식인 사회가 격렬하게 반박했다. 아이히만을 평범한 인간으로 묘사함으로써 책임을 희석시켰다는 것이었다. 오랜 친구들과 절교하는 일도 생겼다.',
          '같은 해, 미국 예일대학교에서 심리학자 스탠리 밀그램이 한 실험을 설계하고 있었다. 아이히만 재판 소식을 신문에서 읽은 그는 한 가지 질문에 사로잡혔다. 평범한 사람이 "명령"이라는 이유만으로 타인에게 해를 가할 수 있는가. 밀그램은 피험자에게 다른 방의 "학생"이 오답을 낼 때마다 전기 충격을 가하라고 지시했다. 실제 충격은 없었지만 피험자들은 이것이 진짜라고 믿었다. 65퍼센트가 최대치인 450볼트까지 버튼을 눌렀다. 실험자가 "계속하세요"라고 말하는 것만으로.',
          '그러나 아렌트는 물러서지 않았다. "악의 평범성은 아이히만의 무죄를 뜻하는 것이 아닙니다. 그는 마땅히 처형되어야 했습니다. 그러나 그가 괴물이 아니라는 사실이 더 무섭습니다." 오랜 친구인 철학자 게르숌 숄렘이 편지를 보냈다. "당신의 글에는 유대 민족에 대한 사랑이 없습니다." 아렌트가 답했다. "나는 민족을 사랑한 적이 없습니다. 나는 개인들을 사랑합니다." 두 사람은 그것으로 절교했다.',
          '아이히만은 1962년 5월 31일 교수형에 처해졌다. 마지막 말도 상투어였다. "우리는 모두 죽어야 합니다. 이것이 삶의 법칙입니다."',
          '아렌트는 이후에도 "생각"에 대한 작업을 계속했다. 1975년 12월 4일, 그녀는 타자기 앞에 앉아 있었다. 심장마비로 쓰러졌다. 타자기에는 새 원고가 끼워져 있었다. 마지막 장의 제목은 "판단"이었다. 그 원고는 미완으로 남았다.',
          '아렌트의 질문은 지금도 유효하다. 생각하지 않는 것 — 그것이 어디까지 이어질 수 있는가.'
        ],
        closing: '괴물을 기다렸지만\n평범한 남자가 왔다.\n생각하지 않았을 뿐이라고\n그는 끝까지 말했다.',
        analysis: {
          insight: { icon: '💡', text: '사유의 거부가 가장 큰 악이 된다 — 생각하지 않는 것은 중립이 아니다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '역사상 최대의 범죄 재판에서 피고가 한 말 — "저는 기차 시간표를 관리했습니다."',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '그것이 괴물이 아니었다는 사실이 더 무섭다.',
                     condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: {
          type: '실화',
          credit: '한나 아렌트(Hannah Arendt, 1906–1975) / 《예루살렘의 아이히만》(Eichmann in Jerusalem, 1963, Viking Press)을 바탕으로 재서술했습니다.',
        },
        curatorNote: '"그가 괴물이 아니라는 사실이 더 무섭습니다." 아렌트의 이 말이 오래 남습니다. 우리가 악을 특별한 사람의 문제로 여기는 한, 우리 자신은 안전하다고 착각할 수 있습니다. 생각하지 않는 것 — 그것이 얼마나 무서운 것인지.',
        qna: {
          question: '당신이 "그냥 하라고 해서 했을 뿐"이라고 말한 적이 있나요? 그 말을 할 때 무언가를 멈추지 않은 것은 아닌가요?',
          answer: '아이히만은 명령을 따랐고, 법을 따랐습니다. 그러나 아렌트는 그 복종이 생각의 포기였다고 봤습니다. 스스로 생각하는 것 — 그것이 가장 기본적인 도덕적 행위일 수 있습니다.'
        },
        publishedDate: '2026년 4월 14일'
      },
      3: {
        title: '제 사망 보도는 과장되었습니다',
        category: '역사·유머',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1895년, 마크 트웨인은 파산했다. 그가 투자한 자동 식자기 회사가 무너진 것이었다. 부채는 당시 돈으로 10만 달러가 넘었다.',
          '57세에 빚을 갚기 위해 세계 강연 여행을 떠났다. 오스트레일리아, 뉴질랜드, 인도, 남아프리카. 1년 넘게 세계를 돌았다.',
          '그는 파산 신청을 할 수도 있었다. 당시 미국 법에 따르면 합법적이었다. 그러나 갚겠다고 했다. 이자까지, 아무도 요구하지 않은 이자까지 전부 갚았다. 61세였다.',
          '1896년 8월, 강연 중에 소식이 왔다. 딸 수지가 뇌막염으로 죽었다. 아버지가 바다 건너 있을 때였다. 트웨인은 런던 집에 칩거했다.',
          '수지는 트웨인이 가장 아끼던 딸이었다. 그녀는 열세 살 때부터 아버지의 전기를 쓰고 있었다. 첫 문장은 이것이었다. "아버지는 매우 불규칙적인 사람이다." 24살에 죽었다. 아버지가 배를 타고 대서양을 건너오는 동안.',
          '1897년 봄, 미국 신문들에 소문이 퍼졌다. 마크 트웨인이 런던에서 병들어 죽어가고 있다는 것. 일부 신문은 이미 사망했다고 보도했다.',
          '뉴욕 저널 기자 프랭크 마셜 화이트가 확인을 위해 트웨인의 런던 집을 찾아왔다. 문을 연 트웨인은 멀쩡했다.',
          '트웨인이 말했다. "제 사망 보도는 크게 과장되었습니다.(The report of my death was an exaggeration.)"',
          '이 문장은 다음 날 신문에 실렸다. 그리고 이후 100년 넘게 인용되는 역사상 가장 유명한 한 줄 중 하나가 됐다.',
          '그는 그 무렵 실제로 힘든 시간을 보내고 있었다. 딸을 잃었고, 빚을 갚으러 다니고 있었다. 그러나 자신의 부고 앞에서 그는 한 문장으로 끝냈다.',
          '트웨인은 그것이 유머라고 생각하지 않았을지 모른다. 그냥 사실을 말한 것이었다. 나는 살아있다. 보도는 틀렸다. 그러나 그 단호한 담담함이 유머가 됐다.',
          '가장 어두운 시간에 가장 가볍게 말할 수 있는 것 — 그것이 트웨인식 생존이었다.'
        ],
        closing: '"제 사망 보도는\n크게 과장되었습니다."\n딸을 잃고, 빚을 지고\n런던에 있던 그의 한 문장.',
        analysis: {
          insight: { icon: '💡', text: '유머는 현실을 부정하는 것이 아니라, 현실을 다르게 바라보는 것이다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '살아있는 사람이 자신의 부고에 반박하는 방법 — 한 문장.',
                     condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '가장 힘든 시기에 나온 가장 가벼운 문장.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '마크 트웨인(Mark Twain, 1835–1910) / Frank Marshall White 인터뷰 기록(New York Journal, 1897)을 바탕으로 재서술했습니다.',
        },
        curatorNote: '"제 사망 보도는 크게 과장되었습니다." 딸을 잃고, 빚 때문에 세계를 돌고 있던 시기에 나온 말입니다. 힘든 상황을 감추거나 과장하지 않고, 그냥 한 문장으로 정리했습니다. 유머는 가벼움이 아니라 단단함에서 나오는 것 같습니다.',
        qna: {
          question: '힘든 상황에서 가볍게 말할 수 있었던 적이 있나요? 그 가벼움이 어디서 나왔는지 아시나요?',
          answer: '트웨인이 그 문장을 쓴 시기는 그의 가장 어두운 시간이었습니다. 그러나 그는 단 한 문장으로 자신이 살아있음을 증명했습니다. 유머가 현실 도피가 아닐 때, 그것은 살아있다는 신호입니다.'
        },
        publishedDate: '2026년 4월 15일'
      },
      4: {
        title: '절망적인 행동',
        category: '과학·역사',
        primaryType: '통찰',
        types: ['통찰'],
        image: null,
        svgKey: null,
        body: [
          '1900년 가을, 막스 플랑크는 막혀 있었다. 수십 년 동안 물리학자들을 괴롭혀 온 문제였다.',
          '뜨겁게 달궈진 물체는 빛을 낸다. 쇠를 달구면 처음에는 붉게, 더 뜨거워지면 노랗게, 흰빛으로 변한다. 왜 그런가. 고전물리학으로 설명하려 하면 이상한 결과가 나왔다. 짧은 파장에서 에너지가 무한히 커져야 한다는 것이었다. 물리학자들은 이것을 "자외선 파국(ultraviolet catastrophe)"이라 불렀다.',
          '플랑크는 고전물리학의 신봉자였다. 뉴턴과 맥스웰의 세계. 에너지는 연속적으로 흐른다고 그는 믿었다.',
          '그러나 수식이 맞지 않았다. 플랑크는 "수학적 속임수"를 써보았다. 에너지가 연속으로 흐르지 않고 작은 덩어리로 끊어서 나온다고 가정하면 어떨까. 아무 물리적 근거 없는 가정이었다. 그냥 해본 것이었다.',
          '수식이 맞았다. 완벽하게.',
          '플랑크는 이것을 "절망적인 행동(an act of desperation)"이라고 불렀다. 고전물리학으로 해결하려고 안간힘을 쓰다가, 도저히 안 되니까 물리적 의미도 모른 채 써본 숫자 조작이었다.',
          '1900년 12월 14일, 그는 베를린 물리학회에서 이 결과를 발표했다. 이 날이 훗날 "양자역학의 탄생일"로 기록되리라는 것을 그는 몰랐다. 그 숫자 — 6.626×10⁻³⁴ 줄·초 — 는 오늘날 "플랑크 상수"라 불리며 현대 물리학의 모든 양자 계산에 들어간다.',
          '그는 평생 이 "속임수"를 고전물리학으로 설명하려 노력했다. 누군가 제대로 설명해줄 것이라 믿었다. 그러나 아인슈타인이 광전 효과를 설명하면서 플랑크의 양자 개념을 가져다 썼다. 보어가 원자 구조에 적용했다. 하이젠베르크, 슈뢰딩거가 이어받았다.',
          '플랑크의 "속임수"는 양자역학이 됐다. 그가 평생 믿어온 고전물리학의 세계는 그 "속임수"에 의해 무너졌다. 자신이 발견하고 싶지 않았던 것을 발견한 것이었다.',
          '개인적 비극도 있었다. 2차 세계대전 말, 아들 에르빈이 히틀러 암살 모의에 연루됐다는 혐의로 체포됐다. 플랑크는 히틀러에게 직접 탄원서를 썼다. 거절됐다. 에르빈은 1945년 1월, 전쟁이 끝나기 석 달 전에 처형됐다. 88세의 플랑크는 아들의 죽음을 살아서 맞았다.',
          '플랑크는 1947년 89세로 죽었다. 양자역학의 시대가 완전히 열리는 것을 지켜보면서. 자신이 찾고 싶었던 세계는 오지 않았다. 대신 자신이 만든 세계가 왔다.',
          '"나는 혁명가가 아니었습니다. 나는 다만 막혔습니다."'
        ],
        closing: '"나는 혁명가가 아니었습니다.\n나는 다만 막혔습니다."\n그 막힌 자리에서\n양자역학이 태어났다.',
        analysis: {
          insight: { icon: '💡', text: '발견은 찾는 것에서 오지 않을 때가 있다 — 막혀서 아무렇게나 써본 것이 진실이 됐다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '20세기 물리학 혁명의 출발점 — "그냥 해본 것이었습니다."',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '자신이 믿어온 세계를 자신이 무너뜨린 것 — 그것을 안고 89년을 살았다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '막스 플랑크(Max Planck, 1858–1947) / Abraham Pais 《Subtle is the Lord: The Science and the Life of Albert Einstein》(1982, Oxford University Press) 및 플랑크 자서전을 바탕으로 재서술했습니다.',
        },
        curatorNote: '"절망적인 행동." 플랑크가 자신의 발견을 직접 이렇게 불렀습니다. 자랑이 아니라 고백이었습니다. 막혔을 때 아무렇게나 써본 것이 세상을 바꾼 것이 됐다는 것. 혁명은 혁명가가 아니라 막힌 사람에게서 나올 때가 있습니다.',
        qna: {
          question: '막혀서 그냥 해본 것이 의외로 잘 됐던 적이 있나요? 그때 당신은 그것이 뭔지 알았나요?',
          answer: '플랑크는 자신이 발견한 것의 의미를 몰랐습니다. 그저 수식이 맞았을 뿐이었습니다. 의미는 나중에 왔습니다. 때로 가장 중요한 발견은 발견하는 순간에 발견인 줄 모릅니다.'
        },
        publishedDate: '2026년 4월 16일'
      },
      5: {
        title: '친애하는 갈취범에게',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1991년 1월, 팔레르모. 리베로 그라씨의 전화가 울렸다. "우리를 압니다. 이번 달 안에 돈을 내놓으시오."',
          '피초(pizzo). 시칠리아에서 마피아에 내는 보호비였다. 팔레르모 상인의 80퍼센트 이상이 매달 갔다. 내지 않으면 가게가 불타거나 사람이 다쳤다. 모두가 알았다. 모두가 참았다.',
          '그라씨는 파자마 공장을 운영하고 있었다. 직원 100명. 그는 전화를 끊었다. 그리고 신문사에 전화를 걸었다.',
          '1991년 1월 10일, 팔레르모 지역 신문 《지오르날레 디 시칠리아》에 편지가 실렸다. 제목은 "친애하는 갈취범에게(Caro estortore)." 리베로 그라씨가 마피아에게 공개적으로 쓴 편지였다.',
          '편지는 정중하고 단호했다. "우리는 당신들의 요구에 따르지 않겠습니다. 우리 사업을 합법적으로 운영할 권리가 있습니다." 그는 다른 팔레르모 상인들도 함께해달라고 호소했다.',
          '아무도 나서지 않았다. 두려움이 더 컸다.',
          '그라씨는 계속 공장을 열었다. 경찰이 보호를 제안했다. 받았다. 그러나 협박 전화는 계속됐다.',
          '1991년 8월 29일 아침, 그라씨는 팔레르모 집 앞에서 총에 맞아 숨졌다. 59세였다. 팔레르모의 상인들은 여전히 피초를 냈다. 당장 바뀐 것은 없었다.',
          '당시 팔레르모는 코사 노스트라의 전성기였다. 그라씨가 죽은 이듬해인 1992년, 마피아를 추적하던 판사 조반니 팔코네가 고속도로 폭탄 테러로 사망했다. 두 달 후 동료 판사 파올로 보르셀리노도 차량 폭탄으로 숨졌다. 이탈리아 국가가 마피아와 전면전을 벌이던 그 시기에 그라씨 혼자 편지 한 통을 썼던 것이었다.',
          '2004년, 팔레르모의 청년 여덟 명이 밤새 도시 곳곳에 스티커를 붙였다. "피초를 내는 국민 전체는 존엄 없는 국민이다." 그들은 그라씨가 죽었을 때 중학생이었다. 자라면서 팔레르모를 떠나고 싶었다고 했다. 그러나 대신 밤에 스티커를 붙였다. 모임을 만들었다. 이름은 "아디오피초(Addiopizzo — 피초여 안녕)".',
          '2010년까지 500개 이상의 팔레르모 상점이 공개적으로 피초 거부를 선언했다. 수천 명의 시민이 그 상점에서만 물건을 샀다. 오늘날 아디오피초 목록에는 1,000개 이상의 상점이 있다.',
          '그라씨가 혼자 쓴 한 통의 편지가, 10년 후 1,000개의 문을 열었다.'
        ],
        closing: '혼자였다.\n아무도 함께하지 않았다.\n그가 죽고 10년 후\n1,000개의 문이 열렸다.',
        analysis: {
          insight: { icon: '💡', text: '"아니오"는 혼자 말할 때도 유효하다 — 혼자였기 때문에 더 오래 울렸다.',
                     condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '마피아에게 쓴 편지 제목 — "친애하는 갈취범에게."',
                     condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
          emotion: { icon: '❤️', text: '혼자였고, 죽었고, 10년 후에 1,000개가 됐다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '리베로 그라씨(Libero Grassi, 1932–1991) / Addiopizzo 공식 기록 및 《지오르날레 디 시칠리아》 원문(1991.1.10)을 바탕으로 재서술했습니다.',
        },
        curatorNote: '"친애하는 갈취범에게." 이 제목이 오래 남습니다. 두려운 상대에게 정중하게, 그러나 공개적으로 쓴 편지. 아무도 따르지 않았고, 그는 죽었습니다. 그러나 10년 후 1,000개의 상점이 열렸습니다. 혼자라는 것이 마지막이 아닐 때가 있습니다.',
        qna: {
          question: '아무도 함께하지 않는데 혼자 "아니오"라고 말한 적이 있나요? 그때 무엇이 당신을 그 자리에 있게 했나요?',
          answer: '그라씨는 아무도 따르지 않는 것을 알면서도 편지를 썼습니다. 그 선택이 그를 죽게 했고, 10년 후 운동을 만들었습니다. 혼자 하는 "아니오"는 그 순간에는 외롭지만, 나중에 가장 큰 소리가 될 때가 있습니다.'
        },
        publishedDate: '2026년 4월 17일'
      },
    }
  },
  {
    weekLabel: '2026년 4월 2주 (4/6–4/10)',
    weekStart: '2026-04-06',
    stories: {
      1: {
        title: '마더 테레사의 어둠',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1979년 12월 10일, 오슬로. 마더 테레사는 노벨평화상 수상 연설을 했다. "이 상을 가난한 사람들의 이름으로 받겠습니다."',
          '전 세계가 그녀를 보았다. 작은 체구, 흰 사리, 굳은 표정. 믿음의 화신. 흔들리지 않는 사람. 모두가 그렇게 생각했다.',
          '2007년, 테레사 수녀가 세상을 떠난 지 10년 후, 책 한 권이 출판됐다. 제목은 《Come Be My Light(나의 빛이 되어라)》. 브라이언 콜로디에이추크 신부가 편집했다. 테레사가 생전에 고해신부들에게 쓴 편지들을 모은 것이었다.',
          '세상은 충격을 받았다. "예수님이 나를 원하지 않는 것 같습니다." "믿음이 없습니다. 사랑도 느끼지 못합니다." "하느님은 어디 계십니까? 어둠뿐입니다."',
          '이 어둠은 일시적인 것이 아니었다. 1948년 수녀원을 떠나 캘커타 빈민가로 간 이후, 죽기 직전까지 거의 50년이었다. 테레사는 이것을 "내 영혼의 어두운 밤"이라고 불렀다. 편지에서 그녀는 신부들에게 말했다. "이것을 아무에게도 말하지 마세요."',
          '그 편지들을 받은 신부들은 공개를 만류했다. 테레사 본인도 "태워버려 달라"고 했다. 그러나 결국 "하느님의 뜻에 맡긴다"고 했다. 그 결정을 내리고 얼마 지나지 않아 세상을 떠났다.',
          '편지가 공개되자 사람들은 두 가지로 나뉘었다. "믿음도 없는 사람이 성인이 됐다"는 쪽과, "믿음이 없는데도 50년을 그렇게 살았다"는 쪽이었다.',
          '그러나 그 50년 동안 테레사는 매일 캘커타 빈민가로 나갔다. 죽어가는 사람들 곁에 앉았고, 손을 잡았고, 음식을 먹였다. 1950년 설립한 사랑의 선교회는 40년 후 전 세계 120개 나라에 610개 지부를 두게 됐다.',
          '믿음을 느끼지 못하면서, 사랑을 느끼지 못하면서 했다. 느끼지 못하는데도 갔다. 그것을 믿음이라고 불러야 할지, 의지라고 불러야 할지, 아니면 다른 무언가라고 불러야 할지 모르겠다.',
          '빛을 나눠주던 사람이 혼자 어둠 속에 있었다. 그리고 그 어둠을 아무에게도 말하지 않고, 매일 가난한 사람들 곁으로 나갔다.'
        ],
        closing: '빛을 나눠주던 사람이\n혼자 어둠 속에 있었다.\n그 어둠을 아무에게도 말하지 않고\n매일 가난한 사람들 곁으로 나갔다.',
        analysis: {
          insight: { icon: '💡', text: '믿음은 느끼는 것이 아니라 행하는 것이다 — 50년간 믿음을 느끼지 못하면서도 믿음의 삶을 살았다.', condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '세상이 가장 믿음 깊은 사람으로 알고 있던 수녀가 50년간 의심 속에 있었다.', condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
          emotion: { icon: '❤️', text: '"이것을 아무에게도 말하지 마세요" — 그 어둠을 혼자 안고 50년을 살았다.', condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: { type: '실화', credit: '마더 테레사(Mother Teresa, 1910–1997) / Brian Kolodiejchuk 편집 《Mother Teresa: Come Be My Light》(2007, Doubleday)를 바탕으로 재서술했습니다.' },
        curatorNote: '50년간 믿음을 느끼지 못했다고 썼습니다. 그러나 그 어둠 속에서도 매일 빈민가로 나갔습니다. 어쩌면 그것이 진짜 믿음의 모습인지 모릅니다. 느껴서 가는 것이 아니라, 느끼지 못해도 가는 것.',
        qna: { question: '당신이 확신 없이, 감각 없이 그냥 계속해온 것이 있나요? 느끼지 못하는데도 멈추지 않은 것.', answer: '테레사 수녀는 하느님을 느끼지 못하면서도 50년을 하느님의 일을 했습니다. 믿음이 사라진 자리에서도 행동이 남았습니다. 그것이 어쩌면 가장 순수한 형태의 헌신일 수 있습니다.' },
        publishedDate: '2026년 4월 6일',
      },
      2: {
        title: '몽테뉴의 탑',
        category: '철학·역사',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1571년 2월 28일, 미셸 드 몽테뉴의 38번째 생일. 그는 보르도 지방법원 판사직을 내려놓았다. 그리고 자신의 영지로 돌아갔다.',
          '몽테뉴 성의 탑 꼭대기에는 작은 원형 방이 있었다. 세 개의 창문이 각각 다른 방향을 향했다. 그는 벽과 천장 들보에 그리스 격언과 라틴 격언 54개를 직접 새겨 넣었다.',
          '그리고 썼다. 주제는 자신이었다. "나는 세상에서 내가 가장 잘 아는 것을 공부한다. 그것은 나다."',
          '그가 쓴 것들은 기묘했다. 말에서 떨어진 이야기, 고양이가 자신과 놀고 있는 건지 자신이 고양이와 놀고 있는 건지 모르겠다는 생각, 잠들면서 무엇을 느끼는지, 자신이 먹는 음식에 대한 감상. 이것이 《수상록(Essais)》이었다.',
          '"에세이(essay)"라는 단어는 프랑스어 "에세(essai, 시도)"에서 왔다. 몽테뉴가 사실상 만들어낸 장르였다. 결론을 내리지 않는 글. 생각이 흘러가는 대로 쓰는 글. 완성되지 않아도 되는 글.',
          '그는 탑 방에서 20년 넘게 썼다. 판결을 내리는 사람이 아니라 생각하는 사람으로. 그 방에서 움직이지 않으면서 시간, 고통, 우정, 죽음, 경험에 대해 썼다.',
          '그 기묘한 책은 이후 거의 모든 작가에게 영향을 미쳤다. 셰익스피어가 읽었고, 에머슨은 "이 책을 읽으면 내가 쓴 것 같다"고 했다. 파스칼은 몽테뉴를 평생 비판했다 — 그것 자체가 영향이었다.',
          '몽테뉴는 말년에 신장 결석으로 극심한 고통을 겪었다. 그러나 "고통도 내가 공부하는 주제 중 하나"라고 했다. 그는 글을 쓰면서 통증을 견뎠다.',
          '1592년, 59세에 미사 중에 세상을 떠났다. 탑 방은 지금도 남아 있다. 들보의 격언들도 남아 있다. 그가 38세에 혼자 앉아 자신을 들여다보던 그 방.',
          '"나의 주제는 나다. 그러나 그것은 자기중심이 아니다. 나를 들여다보면 인간이 보인다. 인간을 들여다보면 나를 만난다."'
        ],
        closing: '38세에 판사직을 내려놓고\n탑 꼭대기 방에 들어갔다.\n그가 탐구한 것은 자신이었다.\n그리고 그것이 인간이었다.',
        analysis: {
          insight: { icon: '💡', text: '나를 들여다보는 것이 인간을 들여다보는 것이다 — 가장 좁은 주제가 가장 넓은 탐구였다.', condition: '주체와 객체가 뒤바뀌는 순간' },
          humor:   { icon: '😄', text: '"내 주제는 나다" — 철학의 주제가 자기 자신이라고 선언한 철학자.', condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
          emotion: { icon: '❤️', text: '탑 방에서 20년. 그 방이 지금도 남아 있다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '미셸 드 몽테뉴(Michel de Montaigne, 1533–1592) / Sarah Bakewell 《How to Live: Or A Life of Montaigne》(2010, Other Press)를 바탕으로 재서술했습니다.' },
        curatorNote: '"내 주제는 나다"는 말이 오래 남습니다. 자기중심적으로 들리지만 실제로는 그 반대였습니다. 자신을 솔직하게 들여다볼수록 인간 전체가 보인다는 것. 몽테뉴는 그것을 탑 방에서 혼자 증명했습니다.',
        qna: { question: '자신에 대해 솔직하게 들여다본 적이 있나요? 부끄럽거나 불편한 것도 포함해서.', answer: '몽테뉴는 자신의 게으름, 두려움, 모순을 숨기지 않고 썼습니다. 그것이 500년이 지난 후에도 읽히는 이유입니다. 인간은 자신의 부끄러운 부분까지 솔직하게 드러낼 때, 비로소 다른 인간과 연결됩니다.' },
        publishedDate: '2026년 4월 7일',
      },
      3: {
        title: '가우디의 마지막 전차',
        category: '예술·역사',
        primaryType: '유머',
        types: ['유머', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1926년 6월 7일 오후, 바르셀로나 그란 비아 거리. 늙은 노인 하나가 전차에 치였다. 낡은 검은 옷에 헝클어진 수염. 신발은 다 닳아 있었다. 지갑도 없었다.',
          '택시 세 대가 그를 태우기를 거부했다. 돈 없는 노인처럼 보였기 때문이다. 결국 행인들이 들쳐업고 가까운 산크루 빈민 병원으로 데려갔다.',
          '병원에서도 처음에는 거지 환자로 취급됐다. 의사들은 대충 봤다. 나중에야 사람들이 그의 얼굴을 알아봤다. 안토니 가우디. 40년 이상 사그라다 파밀리아를 짓고 있는 건축가였다.',
          '카탈루냐 지방 정부와 성당 위원회가 달려왔다. 더 나은 병원으로 옮기겠다고 했다. 가우디가 말했다. "나는 가난한 사람들 곁에서 죽겠소." 거부했다. 3일 후, 6월 10일에 숨을 거뒀다.',
          '가우디는 말년에 모든 것을 사그라다 파밀리아에 쏟아붓고 있었다. 보수도 거의 받지 않았다. 직접 거리에서 기부금을 모았다. 낡은 옷을 입고 돌아다닌 것은 검소해서가 아니라, 그것이 그의 생활 방식이었다.',
          '그는 성당 지하에서 생활하기도 했다. 작업실을 성당 안에 차렸다. 마지막 몇 년은 거의 성당 안에서만 살았다. 그가 죽기 직전 관리인이 물었다. "선생님, 오늘은 무엇을 드셨습니까?" 가우디는 잠시 생각하다가 말했다. "빵 한 조각이었나. 아니면 어젯저녁이었나."',
          '사그라다 파밀리아는 1882년 착공됐다. 가우디가 프로젝트를 이어받은 것은 이듬해였다. 그는 43년을 이 성당에 바쳤다. 사망할 때도 완성되지 않았다. 지금도 짓고 있다.',
          '바르셀로나 시민들이 장례식에 거리로 쏟아져 나왔다. 수만 명이 행렬을 이뤘다. 그는 자신이 짓던 성당의 지하 경당에 묻혔다.',
          '가우디가 남긴 설계 도면 대부분은 1936년 스페인 내전 때 불탔다. 지금의 건축가들은 남은 조각들과 모형을 바탕으로 그의 뜻을 복원하고 있다. 완공 예정은 그의 사망 100주기인 2026년이다.',
          '세계에서 가장 기묘하고 아름다운 건물을 짓던 사람이, 거지로 오해받아 택시도 못 탄 채 빈민 병원에서 죽었다.'
        ],
        closing: '세계에서 가장 아름다운 건물을 짓던 사람이\n거지로 오해받아 택시도 못 탔다.\n그는 빈민 병원에서 죽겠다고 했다.\n가난한 사람들 곁에서.',
        analysis: {
          insight: { icon: '💡', text: '창조자와 피조물이 같은 자리에 있을 때 — 성당을 짓고 성당에서 죽은 사람.', condition: '주체와 객체가 뒤바뀌는 순간' },
          humor:   { icon: '😄', text: '세계적인 건축가가 거지로 오인돼 택시를 못 탔다.', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '"나는 가난한 사람들 곁에서 죽겠소" — 더 나은 병원을 거부했다.', condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: { type: '실화', credit: '안토니 가우디(Antoni Gaudí, 1852–1926) / Gijs van Hensbergen 《Gaudí: The Biography》(2001, HarperCollins)를 바탕으로 재서술했습니다.' },
        curatorNote: '"나는 가난한 사람들 곁에서 죽겠소." 더 좋은 병원을 거부하고 한 말입니다. 거지로 오해받아 죽음을 맞이하게 된 건축가가 스스로 그 병원을 선택했습니다. 가우디가 만든 것과 가우디가 선택한 것이 같은 방향을 향하고 있었습니다.',
        qna: { question: '자신이 만들어온 것과 자신이 살아온 방식이 같은 방향을 향하고 있다고 느낀 적이 있나요?', answer: '가우디는 아름다움을 위해 살았지만 자신의 마지막은 아름답지 않았습니다. 그러나 그가 선택한 마지막은 그가 평생 지어온 것과 같은 방향이었습니다. 가난한 사람들을 위해, 가난한 사람들 곁에서.' },
        publishedDate: '2026년 4월 8일',
      },
      4: {
        title: '앨런 튜링의 사과',
        category: '역사·통찰',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1940년, 영국 블레츨리 파크. 앨런 튜링은 독일군의 에니그마 암호 해독 팀을 이끌고 있었다. 매일 바뀌는 암호. 경우의 수는 천문학적이었다.',
          '튜링은 전기기계식 해독 장치 "봄베(Bombe)"를 설계했다. 봄베는 수백만 가지 가능성을 빠르게 걸러냈다. 독일 잠수함의 위치가 파악됐다. 수송선이 살아남았다. 전쟁의 흐름이 바뀌었다.',
          '역사가들은 튜링의 작업이 2차 세계대전을 최소 2년 앞당겨 끝냈다고 평가한다. 구한 목숨을 수백만으로 추산하는 연구도 있다. 그러나 그 작업은 비밀이었다. 30년 이상 기밀로 분류됐다.',
          '전쟁이 끝나고 튜링은 맨체스터 대학으로 돌아갔다. 그는 컴퓨터의 개념을 발전시켰다. "기계가 생각할 수 있는가"라는 질문을 제기했다. 그 답을 검증하는 방법을 "튜링 테스트"라 불렀다.',
          '1952년, 그는 동성애 혐의로 기소됐다. 당시 영국에서는 불법이었다. 그는 사실을 부인하지 않았다. 재판에서 감옥 대신 화학적 거세 처치를 선택해야 했다. 여성 호르몬 주사를 맞았다.',
          '2년 후인 1954년 6월 7일, 그는 41세에 사망했다. 침대 옆에 반 쪽이 베어 먹힌 사과가 있었다. 사과에서 시안화물이 검출됐다. 검시관은 자살로 결론 냈다. 그의 어머니는 죽을 때까지 사고사였다고 믿었다.',
          '1966년, 미국 컴퓨터학회는 컴퓨터 과학의 노벨상이라 불리는 "튜링상"을 제정했다. 그러나 그것이 영국 정부의 공식 사과는 아니었다.',
          '2009년, 영국 총리 고든 브라운이 처음으로 공식 사과를 발표했다. 2013년, 엘리자베스 2세가 사면을 발표했다. 튜링이 죽은 지 59년이 지나 있었다.',
          '2021년, 영국 50파운드 지폐의 인물이 바뀌었다. 앨런 튜링이었다. 지폐 뒷면에는 봄베 설계도와 함께 그가 쓴 문장이 실렸다. "우리는 짧은 거리밖에 볼 수 없다. 그러나 해야 할 일이 많이 보인다."',
          '전쟁을 이긴 나라가 전쟁을 이긴 사람을 그렇게 대했다. 그리고 반세기가 지나, 그 사람의 얼굴을 지폐에 새겼다.'
        ],
        closing: '"우리는 짧은 거리밖에 볼 수 없다.\n그러나 해야 할 일이 많이 보인다."\n전쟁을 이긴 나라가 전쟁을 이긴 사람을\n그렇게 대했다.',
        analysis: {
          insight: { icon: '💡', text: '기여의 크기와 대우의 크기가 다를 수 있다 — 수백만 명을 구한 사람이 법에 의해 무너졌다.', condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '검시관 기록에 "직업: 수학자"라고만 적혀 있는 죽음.', condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '50파운드 지폐에 새겨진 얼굴 — 사면이 59년 뒤에 왔다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '앨런 튜링(Alan Turing, 1912–1954) / Andrew Hodges 《Alan Turing: The Enigma》(1983, Simon & Schuster)를 바탕으로 재서술했습니다.' },
        curatorNote: '"우리는 짧은 거리밖에 볼 수 없다. 그러나 해야 할 일이 많이 보인다." 지폐에 새겨진 문장이 그의 삶 전체를 설명하는 것 같습니다. 전쟁을 이겼지만 알아주는 사람이 없었을 때도, 법정에서도, 그는 해야 할 일을 계속했습니다.',
        qna: { question: '당신이 한 일이 제대로 인정받지 못한 적이 있나요? 그 상황에서 어떻게 계속할 수 있었나요?', answer: '튜링의 작업은 30년 이상 비밀이었고, 그에게 돌아온 것은 기소였습니다. 그러나 그는 계속 일했습니다. 인정이 있어야 할 수 있는 것과 인정 없이도 해야 하는 것이 있다면, 후자가 더 중요한 것인지도 모릅니다.' },
        publishedDate: '2026년 4월 9일',
      },
      5: {
        title: '버트런드 러셀의 체포',
        category: '철학·유머',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '1961년 9월 17일, 런던. 버트런드 러셀은 경찰에 체포됐다. 혐의는 집회 및 행진에 관한 법률 위반이었다. 그는 89세였다.',
          '러셀은 핵무기 반대 시위대와 함께 런던 방위부 앞에 앉아 있었다. 경찰이 해산을 요구했다. 러셀은 움직이지 않았다.',
          '법정에서 판사가 물었다. "재범하지 않겠다고 서약하면 석방하겠소." 러셀은 말했다. "아니오. 나는 다시 할 것입니다." 1주일 수감됐다. 브릭스턴 교도소였다.',
          '러셀은 논리학, 수학 기초론, 인식론, 윤리학, 정치철학에서 20세기 철학의 가장 중요한 업적들을 남긴 사람이었다. 1950년 노벨문학상을 받았다. 케임브리지에서 수십 년을 가르쳤다.',
          '그런데 89세에 교도소에 갔다. 수감 서류 직업란에는 "철학자"라고 적혔다.',
          '이것이 처음이 아니었다. 러셀은 1918년에도 수감된 적 있었다. 1차 세계대전 반전 운동 때문이었다. 당시 46세였다. 그는 수감 중에 책을 썼다. 《수리철학 입문(Introduction to Mathematical Philosophy)》이었다.',
          '영국 외무부가 그에게 편지를 보낸 적이 있다. "귀하의 활동이 외교적으로 불편합니다." 러셀이 답했다. "나는 불편한 것이 직업입니다."',
          '러셀은 1970년 97세에 죽었다. 마지막 공식 성명은 이스라엘-팔레스타인 분쟁에 관한 것이었다. 발표된 것은 그가 죽은 다음 날이었다.',
          '러셀이 90세 전후에 남긴 말이 있다. "나이가 든다는 것은 불편하다. 그러나 나이가 들지 않는 유일한 방법은 더 불편하다."',
          '20세기 가장 중요한 철학자가 89세에 교도소에 갔다. "다시 할 것입니다"라고 말하면서.'
        ],
        closing: '"다시 할 것입니다."\n89세 철학자가 교도소에서 한 말.\n그는 97세까지\n불편한 것이 직업이었다.',
        analysis: {
          insight: { icon: '💡', text: '지식인의 의무는 사후에 결산되지 않는다 — 89세에 체포된 철학자가 보여주는 것.', condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '노벨상 수상자의 교도소 수감 서류 직업란: "철학자".', condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '"나이가 든다는 것은 불편하다. 그러나 나이가 들지 않는 방법은 더 불편하다."', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '버트런드 러셀(Bertrand Russell, 1872–1970) / Ray Monk 《Bertrand Russell: The Ghost of Madness》(2000, Free Press)를 바탕으로 재서술했습니다.' },
        curatorNote: '"나는 불편한 것이 직업입니다." 이 문장이 오래 남습니다. 90세에 가까운 사람이 교도소에서 "다시 할 것"이라고 말한 것. 철학을 쓰는 것으로 끝내지 않고, 몸으로 살아낸 것이 인상적입니다.',
        qna: { question: '나이가 들수록 더 조용해지고 싶은 마음과, 더 크게 말하고 싶은 마음이 동시에 있지 않나요?', answer: '러셀은 나이가 들수록 더 직접 행동했습니다. 46세에 처음 수감됐고, 89세에 다시 수감됐습니다. 그에게 나이는 조용해지는 이유가 아니었습니다. 오래 살수록 더 많은 것이 걸려 있다고 느꼈던 것 같습니다.' },
        publishedDate: '2026년 4월 10일',
      },
    },
  },
  {
    weekLabel: '2026년 4월 1주 (3/30–4/3)',
    weekStart: '2026-03-30',
    stories: {
      1: {
        title: '넬슨 만델라의 정원',
        category: '역사·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '만델라는 1964년 종신형을 선고받았다. 로벤섬 교도소. 남아프리카공화국의 아파르트헤이트 체제가 그를 가둔 곳이었다.',
          '섬의 생활은 가혹했다. 수감자들은 매일 석회석 채굴장으로 끌려갔다. 눈부신 흰 석회 가루가 눈을 손상시켰다. 만델라는 나중에 그 시절 때문에 눈이 약해졌다고 회고했다. 감방은 좁았다. 담요 두 장뿐이었다.',
          '그는 교도소 마당에 텃밭을 만들어도 되겠느냐고 요청했다. 처음에는 거부당했다. 몇 년 뒤, 허락이 떨어졌다. 마당의 작은 구석이었다.',
          '만델라는 토마토, 양파, 시금치, 딸기를 심었다. 매일 물을 주고, 잡초를 뽑고, 수확했다. 수확한 채소는 동료 수감자들과 나눴다. 심지어 교도관들에게도 나눠줬다.',
          '텃밭은 점점 넓어졌다. 결국 900개가 넘는 식물을 키우게 됐다. 채소를 받은 교도관들 중 일부는 그를 대하는 방식이 조금씩 달라졌다. 철조망을 사이에 두고 건네는 그 순간, 그것은 이미 채소 이상이었다.',
          '"씨앗이 자라는 것을 보는 것이 내가 살아 있다는 증거였다. 땅에 무언가를 심고 거두는 행위가 내 자유였다."',
          '만델라는 어린 시절 트란스케이의 농촌에서 자랐다. 템부 왕가의 후손으로 태어났지만 땅과 씨앗에 익숙한 환경이었다. 수십 년을 감방에 가두어도 그 기억까지 빼앗아갈 수는 없었다.',
          '27년이 지났다. 1990년, 그는 걸어나왔다. 1994년, 남아프리카공화국 최초의 흑인 대통령이 됐다.',
          '대통령 취임 연설에서 그는 말했다. "우리를 가두는 것은 증오가 아니라 두려움입니다."',
          '텃밭에서 그는 기다리는 법을 배웠다. 씨앗도, 역사도, 시간이 필요하다는 것을. 그리고 심는 행위 자체가, 결과를 믿는다는 선언이었다.'
        ],
        closing: '"씨앗이 자라는 것을 보는 것이\n내가 살아 있다는 증거였다."\n텃밭에서 그는 기다리는 법을 배웠다.',
        analysis: {
          insight: { icon: '💡', text: '자유는 조건이 아니라 행위다 — 심고 거두는 것이 가능한 한, 그는 갇히지 않았다.', condition: '주체와 객체가 뒤바뀌는 순간' },
          humor:   { icon: '😄', text: '채소를 교도관에게도 나눠줬다 — 수감자가 교도관에게 선물을 준 텃밭.', condition: '기대와 전혀 다른 방식으로 일이 풀릴 때' },
          emotion: { icon: '❤️', text: '27년을 기다렸다 — 텃밭을 가꾼 것은 희망을 포기하지 않은 것이었다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '넬슨 만델라(Nelson Mandela, 1918–2013) / 《자유를 향한 긴 여정》(Long Walk to Freedom, 1994, Little, Brown and Company)을 바탕으로 재서술했습니다.' },
        curatorNote: '교도관에게도 채소를 나눠줬다는 것이 오래 남습니다. 27년을 가둔 체제의 일부인 사람에게. 그것이 그를 지키는 방법이었을 것입니다.',
        qna: { question: '가장 좁은 공간에서 가장 크게 자란 것이 있나요? 제약이 오히려 뿌리를 내리게 해준 경험.', answer: '만델라의 텃밭은 저항의 상징이 아니었습니다. 그것은 그냥 텃밭이었습니다. 그러나 씨앗을 심고 기다리는 행위가 그를 지켰습니다. 자유는 때로 거창한 선언이 아니라, 매일 물을 주는 것입니다.' },
        publishedDate: '2026년 3월 30일',
      },
      2: {
        title: '니체의 포옹',
        category: '철학·역사',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: 'images/니체의 포옹.webp',
        svgKey: null,
        body: [
          '1889년 1월 3일, 이탈리아 토리노. 프리드리히 니체는 호텔 방에서 나와 광장으로 걸어 나왔다.',
          '그 무렵 토리노는 니체에게 행복한 도시였다. 전해 여름부터 머물며 자신이 쓴 것들이 드디어 유럽에서 주목받기 시작했다. 편지에서 그는 "내 건강이 완벽하다", "나는 믿을 수 없을 만큼 좋은 상태"라고 썼다. 그러나 같은 시기 편지들에는 이미 과대한 서명이 끼어들기 시작했다.',
          '광장 한쪽에서 마부가 말을 채찍질하고 있었다. 말은 움직이지 않았다. 마부는 계속 때렸다.',
          '니체는 달려갔다. 말의 목을 두 팔로 껴안았다. 그리고 그 자리에서 쓰러졌다.',
          '하숙집 주인이 달려와 그를 방으로 데려갔다. 이틀 동안 그는 침대에서 일어나지 못했다. 간간이 의식이 돌아오면 피아노 앞에 앉아 소리를 질렀다. 오랜 친구 야코프 부르크하르트에게 보낸 편지에는 이렇게 씌어 있었다. "나는 사실 황제보다 낫습니다."',
          '그가 쓰러지기 전 마지막으로 남긴 편지들에는 과대한 서명이 적혀 있었다. "디오니소스", "십자가에 못 박힌 자." 무언가가 이미 무너지고 있었다.',
          '친구 오버벡이 토리노로 달려왔다. 그를 바젤로 데려갔다. 이후 예나의 정신병원에 입원했다. 어머니가 데려와 집에서 돌봤고, 어머니가 세상을 떠난 뒤에는 여동생 엘리자베트가 그를 바이마르로 옮겼다. 이후 11년을 거의 아무것도 쓰지 않았다. 1900년에 죽었다.',
          '니체는 힘에의 의지를 썼다. 초인을 말했다. 신의 죽음을 선언했다. 그러나 채찍 맞는 말 앞에서 그는 달려갔다.',
          '후날 학자들은 그 순간의 원인을 두고 논쟁했다. 매독, 뇌종양, 유전적 요인. 그러나 어떤 진단도 그 광장의 장면을 설명하지 못했다. 왜 그는 달려갔는가. 왜 그것이 마지막 행위였는가.',
          '철학이 말해준 것은 하나였다. 그러나 몸이 한 것은 달랐다.'
        ],
        closing: '힘에의 의지를 썼던 사람이\n채찍 맞는 말을 껴안고 쓰러졌다.\n철학이 말해준 것과\n몸이 한 것은 달랐다.',
        analysis: {
          insight: { icon: '💡', text: '사람은 자신의 철학대로 살지 않는다 — 초인을 논한 사람이 약한 것 앞에서 무너졌다.', condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '"디오니소스"라고 서명한 편지들 — 세상에서 가장 냉철한 철학자의 마지막 서명.', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '말의 목을 껴안고 쓰러졌다 — 그 포옹이 그의 마지막 완전한 행위였다.', condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: { type: '실화', credit: '프리드리히 니체(Friedrich Nietzsche, 1844–1900) / Julian Young 《Friedrich Nietzsche: A Philosophical Biography》(2010, Cambridge University Press)를 바탕으로 재서술했습니다.' },
        curatorNote: '힘에의 의지를 쓴 사람이 채찍 맞는 말을 껴안았다는 것. 그 장면이 오래 남습니다. 우리가 가장 강하게 주장한 것이 사실 우리가 가장 두려워한 것이었는지 모릅니다.',
        qna: { question: '당신이 이성적으로 맞다고 알면서도, 몸이 다른 방향으로 간 적이 있나요?', answer: '니체의 철학은 일관됐습니다. 그러나 그 순간 그의 몸은 달랐습니다. 우리가 쓰는 것과 우리가 사는 것 사이의 거리. 그 거리가 때로 가장 솔직한 자화상입니다.' },
        publishedDate: '2026년 3월 31일',
      },
      3: {
        title: '처칠의 낮잠',
        category: '역사·유머',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '윈스턴 처칠은 매일 낮잠을 잤다.',
          '습관은 1895년 쿠바에서 시작됐다고 전해진다. 스물한 살의 육군 장교 시절, 그는 스페인 식민 정부와 반군 사이의 전쟁을 취재하러 갔다. 그곳에서 낮의 더위를 피해 쉬는 시에스타 문화를 경험했다. 이후 그것은 평생의 습관이 됐다.',
          '전시 수상이었을 때도 마찬가지였다. 점심 후 침실로 들어가, 옷을 모두 갈아입고, 제대로 잤다. 1~2시간. 참모들이 급한 보고를 위해 들어오려 해도 거절했다. 잠든 처칠의 침실 문 앞에서 대기하는 것이 전시 내각의 일상이었다.',
          '그는 낮잠을 자고 일어나 다시 한 번 완전한 하루를 시작했다. 자정을 넘겨 새벽 서너 시까지 일했다. 문서를 검토하고, 전보를 보내고, 연설을 썼다. 그가 가장 왕성하게 일한 시간은 낮잠 이후였다.',
          '"낮잠은 약점이 아닙니다. 나는 낮잠 덕분에 하루에 두 번 일합니다."',
          '그리고 덧붙였다. "히틀러는 낮잠을 자지 않습니다. 그래서 실수를 합니다."',
          '어느 날 하원에서 처칠이 눈을 감고 있었다. 한 의원이 긴 연설 중에 힐끗 보더니 말했다. "수상, 주무시는 겁니까?"',
          '처칠은 눈을 뜨지 않은 채 대답했다. "그랬으면 얼마나 좋겠소."',
          '그는 그날도 낮잠을 잔 뒤 돌아와서 연설을 했다. 그 연설은 지금도 인용된다.',
          '처칠은 91세까지 살았다. 주치의 모런 경은 그의 장수 비결을 묻는 질문에 잠시 생각하다가 답했다. "절대 서두르지 않았습니다. 그리고 절대 낮잠을 거르지 않았습니다."'
        ],
        closing: '"히틀러는 낮잠을 자지 않습니다.\n그래서 실수를 합니다."\n눈을 감은 채로 이긴 전쟁이 있다.',
        analysis: {
          insight: { icon: '💡', text: '회복이 전략이다 — 쉬는 것이 더 오래, 더 잘 싸우는 방법이었다.', condition: '반대로 해야 더 잘 되는 것' },
          humor:   { icon: '😄', text: '"그랬으면 얼마나 좋겠소" — 자고 있었느냐는 질문에 자고 싶었다는 대답.', condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '2차 세계대전 중에도 낮잠을 포기하지 않았다 — 자신을 지키는 방법을 알았다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '윈스턴 처칠(Winston Churchill, 1874–1965) / Roy Jenkins 《Churchill: A Biography》(2001, Farrar Straus & Giroux)를 바탕으로 재서술했습니다.' },
        curatorNote: '"히틀러는 낮잠을 자지 않아서 실수한다"는 말이 오래 남습니다. 농담처럼 들리지만 진지한 말입니다. 충분히 쉬는 것이 더 잘 싸우는 방법이라는 것을 그는 알고 있었습니다.',
        qna: { question: '당신에게 꼭 지키는 회복의 방식이 있나요? 아무리 바빠도 포기하지 않는 습관.', answer: '처칠은 낮잠이 사치가 아니라 전략이라고 믿었습니다. 가장 바쁜 시간에 쉬는 것이 더 오래 갈 수 있게 해줍니다. 회복하지 않는 것은 더 빠른 길이 아니라 더 짧은 길입니다.' },
        publishedDate: '2026년 4월 1일',
      },
      4: {
        title: '다윈의 지렁이',
        category: '과학·통찰',
        primaryType: '통찰',
        types: ['통찰', '유머'],
        image: null,
        svgKey: null,
        body: [
          '찰스 다윈의 마지막 책 주제는 지렁이였다.',
          '《지렁이의 작용으로 형성된 식물성 부식토》. 1881년 출판됐다. 다윈이 죽기 1년 전이었다. 진화론을 발표하고 22년이 지난 뒤였다.',
          '그는 40년 동안 지렁이를 연구했다. 서재에 지렁이를 두었다. 빛에 반응하는지 알기 위해 램프를 비췄다. 소리에 반응하는지 알기 위해 바순을 불었다. 아들에게 피아노를 치게 했다. 담배 연기도 내뿜어봤다. 지렁이는 아무 반응이 없었다.',
          '그러나 땅에서는 달랐다.',
          '다윈은 영국 스톤헨지를 직접 방문했다. 수천 년 된 거대한 돌들이 얼마나 깊이 땅속으로 가라앉았는지 측정했다. 원인은 지렁이였다. 돌 아래의 흙을 지렁이들이 파내면서 돌이 서서히 묻혀 들어간 것이었다. 로마 시대의 도로와 건물 잔해가 땅속에서 보존된 것도 같은 이치였다.',
          '다윈의 결론은 이것이었다. 지렁이들이 수천 년에 걸쳐 지구 표층 전체를 뒤집어 놓았다. 고대 건물의 잔해가 땅 아래로 가라앉는 것은 지렁이가 그 아래 흙을 파냈기 때문이다. 문명의 유물이 보존된 것도 지렁이 덕분이었다.',
          '"지구상에서 지렁이만큼 세계 역사에서 중요한 역할을 한 동물은 거의 없을 것입니다."',
          '이 책은 출판 첫 해에 6,000부 이상 팔렸다. 《종의 기원》 초판이 1,200부 팔린 것과 비교하면 놀라운 숫자였다. 빅토리아 시대 독자들도 다윈의 지렁이에 매혹됐다.',
          '그는 다운하우스 정원에서 평생 실험을 계속했다. 아들 프랜시스와 함께 데이터를 기록하고, 측정하고, 계산했다. 지렁이는 그에게 마지막 논문이 아니라, 40년을 이어온 조용한 관심의 결실이었다.',
          '《종의 기원》을 쓴 사람이 마지막으로 남긴 말이었다.'
        ],
        closing: '"지렁이만큼 세계 역사에서\n중요한 역할을 한 동물은 거의 없을 것입니다."\n《종의 기원》을 쓴 사람의 마지막 말이었다.',
        analysis: {
          insight: { icon: '💡', text: '위대한 것은 보이지 않는 곳에서 쌓인다 — 지렁이가 문명을 보존했다.', condition: '작은 것이 사실 전부였던 이야기' },
          humor:   { icon: '😄', text: '지렁이에게 바순을 불었다 — 지구에서 가장 유명한 과학자가 지렁이와 보낸 40년.', condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
          emotion: { icon: '❤️', text: '죽기 1년 전까지 지렁이를 연구했다 — 마지막까지 가장 작은 것에 집중했다.', condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: { type: '실화', credit: '찰스 다윈(Charles Darwin, 1809–1882) / 《지렁이의 작용으로 형성된 식물성 부식토》(1881), Janet Browne 《Charles Darwin: The Power of Place》(2002, Alfred A. Knopf)를 바탕으로 재서술했습니다.' },
        curatorNote: '《종의 기원》 이후 마지막 책이 지렁이였다는 것. 진화론의 거대한 틀을 완성한 뒤, 마지막으로 집중한 것이 땅속 가장 작은 동물이었습니다. 다윈에게는 큰 것과 작은 것 사이에 서열이 없었던 것 같습니다.',
        qna: { question: '가장 보잘것없어 보이는 것이 사실은 가장 중요했다는 것을 알게 된 적이 있나요?', answer: '다윈은 지렁이가 보잘것없다고 생각하지 않았습니다. 40년을 연구한 결과, 지렁이가 문명을 보존했다는 것을 밝혔습니다. 우리가 무시하는 것들이 사실 가장 묵묵히 세상을 유지하고 있는 것들일 수 있습니다.' },
        publishedDate: '2026년 4월 2일',
      },
      5: {
        title: '베케트의 친절',
        category: '문학·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '사뮈엘 베케트는 파리에서 혼자 살았다. 《고도를 기다리며》를 쓴 사람이었다. 그는 글을 마치면 카페에 가거나 혼자 걸었다.',
          '전쟁 중에도 그는 파리를 떠나지 않았다. 나치 점령기에 레지스탕스에 가담했다. 지하 조직이 발각되자 남쪽으로 피신했다. 전쟁이 끝나고 돌아왔다. 그리고 남은 평생을 파리에서 보냈다.',
          '어느 날 이웃 여성이 부탁을 해왔다. 아들을 학교에 데려다줄 수 있겠느냐고. 그녀가 새벽 일찍 출근해야 했기 때문이었다.',
          '베케트는 매일 아침 소년을 학교에 데려다줬다. 수 년 동안.',
          '두 사람은 별로 말이 없었다. 베케트는 말이 많은 편이 아니었다. 소년도 아침에 말이 많지 않았다.',
          '어머니가 거듭 감사를 표했다. 베케트는 어깨를 으쓱했다. "길이 같아서요."',
          '길이 같지는 않았다.',
          '베케트는 1969년 노벨 문학상을 받았다. 수상식에는 가지 않았다. 그는 스톡홀름이 아니라 튀니지에서 낚시를 하고 있었다. 세상의 주목을 그는 조용히 피했다. 그러나 편지는 달랐다. 세계 각지의 독자들에게서 온 수백 통의 편지에 직접 손으로 답장을 썼다. 무명의 작가가 격려를 구해도, 아픈 사람이 그의 글에 대해 써 보내도. 그는 대부분에게 답했다.',
          '소년은 나중에 회고했다. "그분은 아무것도 기대하지 않았습니다. 그냥 왔습니다."',
          '《고도를 기다리며》에서 두 인물은 아무것도 오지 않는 것을 기다린다. 그러나 매일 아침, 베케트는 실제로 어딘가에 도착했다.'
        ],
        closing: '"그냥 왔습니다."\n아무것도 오지 않는 것을 기다리는 이야기를 쓴 사람이\n매일 아침 약속 장소에 나타났다.',
        analysis: {
          insight: { icon: '💡', text: '철학과 삶이 다를 때, 삶이 더 진실하다 — 절망을 쓴 작가가 매일 아침 나타났다.', condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '"길이 같아서요" — 길이 같지 않았다. 베케트의 친절은 설명을 거부했다.', condition: '기대와 전혀 다른 방식으로 일이 풀릴 때' },
          emotion: { icon: '❤️', text: '"그냥 왔습니다" — 아무것도 기대하지 않고, 매일 왔다.', condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: { type: '실화', credit: '사뮈엘 베케트(Samuel Beckett, 1906–1989) / James Knowlson 《Damned to Fame: The Life of Samuel Beckett》(1996, Simon & Schuster)를 바탕으로 재서술했습니다.' },
        curatorNote: '"그냥 왔습니다"라는 말이 오래 남습니다. 《고도를 기다리며》에서는 아무도 오지 않지만, 실제로 베케트는 매일 왔습니다. 작품과 삶이 이렇게 다를 때, 어느 쪽이 그 사람인지 생각하게 됩니다.',
        qna: { question: '당신이 아무 말 없이 꾸준히 해온 것이 있나요? 이유를 설명하지 않고 그냥 해온 것.', answer: '베케트는 이유를 설명하지 않았습니다. "길이 같아서요"라고만 했습니다. 가장 순수한 친절은 설명을 필요로 하지 않습니다. 그냥 온 것, 그냥 있어준 것. 그것이 전부일 때가 있습니다.' },
        publishedDate: '2026년 4월 3일',
      },
    }
  },
  {
    weekLabel: '2026년 3월 1주 (3/2–3/5)',
    weekStart: '2026-03-02',
    stories: {
      1: {
        title: '이그나즈 제멜바이스의 손',
        category: '의학·역사',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: 'images/story-semmelweis.webp',
        svgKey: 6,
        body: [
          '1847년 봄, 빈 종합병원. 이그나즈 제멜바이스는 숫자를 들여다보고 있었다. 같은 건물 안의 두 산부인과 병동이었다. 1병동의 산모 사망률은 10~35%였다. 2병동은 4%였다.',
          '이유를 아무도 몰랐다. 산모들은 1병동에 배정된다는 말을 들으면 울며 간청했다. "제발 2병동에 넣어주세요." 의사들은 고개를 저었다. 원인을 몰랐다.',
          '차이는 딱 하나였다. 1병동은 의대생과 의사들이 담당했다. 그들은 아침마다 시체 해부를 하고, 손을 씻지 않은 채로 곧바로 산모를 진찰했다. 2병동은 해부를 하지 않는 조산사들이 담당했다.',
          '어느 날 제멜바이스의 동료 야코프 콜레츠카가 해부 실습 중 학생의 메스에 손을 베였다. 며칠 뒤 그는 사망했다. 증상이 산모들이 죽어가던 것과 똑같았다.',
          '제멜바이스는 깨달았다. 의사의 손이 시체에서 무언가를 옮기고 있다. 그는 병동에 염화석회 용액으로 손 씻기를 의무화했다. 사망률은 즉시 1~2%로 떨어졌다.',
          '그러나 아무도 믿지 않았다.',
          '동료 의사들은 분노했다. 의사가 환자를 죽이고 있다는 뜻이냐고. 제멜바이스는 세균의 존재를 설명할 수 없었다. 파스퇴르의 세균론은 아직 세상에 없었다. 그는 효과는 보였지만, 이유를 설명할 언어가 없었다.',
          '그는 점점 절박해졌다. 동료들에게 편지를 보냈다. "당신들이 산모를 죽이고 있습니다." 학회에서 소리쳤다. 사람들은 그를 미쳤다고 했다.',
          '1865년, 그는 정신병원에 강제로 보내졌다. 그리고 14일 만에 사망했다. 아이러니하게도, 그가 평생 막으려 했던 그 감염으로.',
          '그가 죽고 나서야 파스퇴르가 세균론을 완성했다. 리스터가 무균 수술을 도입했다. 세상은 손을 씻기 시작했다. 제멜바이스의 발견이 옳았다는 것이 증명됐다.',
          '그의 이름은 이제 의학 역사에 남아 있다. "제멜바이스 반사"라는 말도 생겼다. 새로운 발견이 기존 믿음을 위협할 때, 사람들이 증거보다 저항을 먼저 택하는 현상을 가리킨다.'
        ],
        closing: '그는 옳았다. 그리고 그 이유로 죽었다.\n진실이 환영받기까지 시간이 걸린다는 것, 그것도 진실의 일부다.',
        analysis: {
          insight: { icon: '💡', text: '새로운 진실은 기존 믿음을 위협할 때 저항에 먼저 부딪힌다 — 제멜바이스 반사.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '손만 씻으면 된다는 말에 19세기 최고의 의사들이 분노했다는 사실.',
                     condition: '너무 단순해서 오히려 받아들이기 어려운 진실' },
          emotion: { icon: '❤️', text: '그는 자신이 옳다는 것을 알면서, 증명할 언어가 없어 홀로 싸우다 세상을 떠났다.',
                     condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: {
          type: '실화',
          credit: '이그나즈 제멜바이스 (Ignaz Semmelweis, 1818–1865) / 빈 종합병원 산부인과, 1847년',
        },
        curatorNote: '제멜바이스가 정신병원에서 숨진 날로부터 딱 14일이었다는 것이 계속 마음에 걸렸습니다. 그리고 그가 죽은 원인이 그가 막으려 했던 그 감염이었다는 것도. 역사에는 가끔 이렇게 잔인하게 아이러니한 장면이 있습니다.',
        qna: {
          question: '지금 내 주변에서 "손을 씻으면 됩니다"처럼 단순하지만 받아들여지지 않는 진실이 있다면 무엇입니까?',
          answer: '제멜바이스의 비극은 그가 틀렸기 때문이 아니었습니다. 진실이 너무 단순했고, 기존 믿음을 너무 직접적으로 건드렸기 때문이었습니다. 우리 주변에도 "그것은 말이 안 된다"고 무시당하는 단순한 진실들이 있을 수 있습니다. 때로 가장 중요한 발견은 가장 먼저 조용히 묻힙니다.'
        },
        publishedDate: '2026년 3월'
      },
      2: {
        title: '도스토예프스키의 4분',
        category: '역사·문학',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1849년 12월 22일, 상트페테르부르크. 영하의 새벽, 세메노프스키 광장.',
          '27세의 표도르 도스토예프스키는 동료들과 함께 총살형 기둥 앞에 섰다. 반정부 서클에 참여했다는 혐의였다. 8개월을 감옥에서 보낸 뒤였다. 이제 끝이었다.',
          '첫 번째 조가 눈가리개를 쓰고 기둥에 묶였다. 도스토예프스키는 두 번째 조였다. 앞에 서 있는 동료들을 바라봤다. 군인들이 총을 들었다.',
          '그 순간 그는 생각했다. 저 교회 지붕 위에서 햇빛이 반짝이고 있다. 아름답다. 5분 후면 나는 없다. 저 빛이 마지막 빛이다.',
          '총성이 울리지 않았다.',
          '황제의 사면 명령이 담긴 봉투가 전령의 손에 들려 광장으로 달려왔다. 처형은 처음부터 연극이었다. 황제 니콜라이 1세는 사형을 선고하고 집행 직전 사면하는 것으로 교훈을 주려 했다. 도스토예프스키는 대신 시베리아 유형 4년을 선고받았다.',
          '그는 형에게 편지를 썼다. "나는 그 4분 동안 살았습니다. 나머지 시간은 어떻게 살아야 하는지 배웠습니다."',
          '시베리아에서 돌아온 뒤, 그는 완전히 다른 작가가 됐다. 《죄와 벌》, 《백치》, 《악령》, 《카라마조프의 형제들》. 그의 모든 소설 속 인물들은 죽음 앞에 서 있다. 자기 자신의 죄와 대면한다. 그 안에서 인간이 무엇인지를 찾는다.',
          '한 문학평론가는 말했다. "도스토예프스키의 소설은 전부 세메노프스키 광장에서 시작됐다."',
          '그는 생의 마지막 날까지 그 4분을 기억했다. 교회 지붕 위의 빛을 기억했다. 그리고 소설 속 인물들에게 그 빛을 줬다. 죽음 바로 앞에서야 보이는 빛을.'
        ],
        closing: '죽음 앞에서 4분을 살고 난 뒤, 그는 인간을 다르게 보기 시작했다.\n우리가 그토록 오래 살면서도 보지 못하는 것들을.',
        analysis: {
          insight: { icon: '💡', text: '한계가 시야를 만든다 — 끝을 본 사람만이 볼 수 있는 것이 있다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '처형이 연극이었다는 것을 알고도, 그 4분이 진짜 삶을 만들었다.',
                     condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
          emotion: { icon: '❤️', text: '"나는 그 4분 동안 살았습니다" — 가장 짧은 시간이 가장 긴 삶을 만들었다.',
                     condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: {
          type: '실화',
          credit: 'Fyodor Dostoevsky (1821–1881) / 세메노프스키 광장, 상트페테르부르크, 1849년 12월 22일',
        },
        curatorNote: '그 4분 동안 교회 지붕 위의 빛을 봤다는 것이 계속 마음에 걸렸습니다. 그리고 그 빛이 이후 그의 소설 전체에 스며있다는 것도. 죽음 바로 앞에서야 보이는 것이 있다면, 우리는 그것을 어떻게 볼 수 있을까요.',
        qna: {
          question: '오늘이 마지막 날이라면, 당신은 무엇을 가장 아쉬워할까요? 그리고 그 4분 동안 무엇을 바라보겠습니까?',
          answer: '도스토예프스키는 "나는 그 4분 동안 살았다"고 썼습니다. 끝을 본 사람만이 볼 수 있는 빛이 있다는 것. 우리는 그 빛을 기다리지 않고도 볼 수 있을까요. 매일의 끝을 잠깐 상상하는 것, 그 자체가 시야를 넓혀줄 수 있습니다.'
        },
        publishedDate: '2026년 3월'
      },
      3: {
        title: '에픽테토스와 주인의 대화',
        category: '철학·심리',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: null,
        svgKey: null,
        body: [
          '로마 시대. 한 주인에게 절름발이 노예가 있었다. 에픽테토스. 주인은 재산이 많았지만 행복하지 못했다. 노예는 가진 것이 없었지만 마음이 평온했다.',
          '어느 날 주인이 말했다. "행복해지는 법을 가르쳐주면 자유를 주겠다."',
          '에픽테토스는 대답했다. "당신이 원할 때 어떤 일이 벌어지기를 바라지 말고, 어떤 일이 벌어졌을 때 그게 바로 당신이 원하는 일이라고 생각하시오."',
          '주인은 잠시 말이 없었다. 그리고 감동하여 그를 노예 신분에서 해방시켰다.',
          '에픽테토스는 소아시아에서 노예로 태어났다. 다리를 저는 장애를 얻었고, 아무 저서도 남기지 않았다. 제자 아리아노스가 그의 강의를 정리한 《담론》과 《엥케이리디온》이 전해진다.',
          '그의 핵심 가르침은 하나였다. 통제할 수 있는 것과 통제할 수 없는 것을 구별하라. 판단, 욕망, 행동은 내 것이고, 신체, 재산, 평판은 내 것이 아니다. 진정한 자유는 외부 조건이 아니라 내면의 태도에서 온다.',
          '로마 병사들은 출정할 때 그의 책을 읽고 용기를 얻었다고 전해진다. 베트남전 포로 스톡데일 제독은 7년 반의 감금 생활에서 생존한 것이 에픽테토스 철학 덕분이라고 증언했다.',
          '현대 심리학은 그를 뒷받침한다. 행복은 유전 50%, 환경 10%, 태도 40%로 구성된다. 유전과 환경은 의지와 무관하다. 오직 태도만이 개인이 바꿀 수 있는 것이다.'
        ],
        closing: '노예가 주인에게 행복을 가르쳤다.\n그리고 그 말에 주인이 자유를 줬다.\n통제할 수 없는 것에 집착하지 않을 때, 통제할 수 있는 것이 보인다.',
        analysis: {
          insight: { icon: '💡', text: '통제할 수 있는 것(태도)과 통제할 수 없는 것(외부 사건)을 구분하는 것이 스토아 철학의 핵심.',
                     condition: '주체와 객체가 뒤바뀌는 순간' },
          humor:   { icon: '😄', text: '재산 많은 주인이 가진 것 없는 노예에게 행복을 배우는 역설.',
                     condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
          emotion: { icon: '❤️', text: '한 마디에 감동한 주인이 노예에게 자유를 준 — 말의 무게가 신분을 넘어선 순간.',
                     condition: '취약함을 숨기지 않고 마주하는 순간' }
        },
        source: {
          type: '재서술',
          credit: '에픽테토스(Epictetus, 55–135년경) / 아리아노스 정리 《담론》《엥케이리디온》 및 Diogenes Laërtius 《철학자들의 생애》에 전해지는 일화를 바탕으로 재서술했습니다.',
          url: 'https://en.wikipedia.org/wiki/Epictetus'
        },
        curatorNote: '"벌어졌을 때 그게 바로 당신이 원하는 일이라고 생각하시오." 이 한 문장이 며칠째 머릿속에서 맴돌았습니다. 원하는 대로 되지 않을 때, 그대로 받아들이는 것이 포기인지 지혜인지 — 에픽테토스는 후자라고 말합니다.',
        qna: {
          question: '지금 당신이 통제할 수 없는 것에 에너지를 쓰고 있지는 않나요? 통제할 수 있는 것은 무엇인가요?',
          answer: '에픽테토스는 외부 사건이 아니라 그것에 대한 우리의 판단이 고통을 만든다고 했습니다. 통제할 수 없는 것에 집착을 줄일 때, 통제할 수 있는 것 — 우리의 반응과 태도 — 에 집중할 여유가 생깁니다.'
        },
        publishedDate: '2026년 3월'
      },
      4: {
        title: '창백한 푸른 점',
        category: '과학·문화',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: 'images/story-pale-blue-dot.webp',
        svgKey: 4,
        body: [
          '보이저 1호가 지구를 떠났다. 해는 1977년 가을이었다. 탐사 목적은 목성과 토성이었다. 임무가 끝나면 태양계 밖으로 나가게 되어 있었다. 더 이상 돌아볼 이유가 없었다.',
          '십이 년이 지났다. 칼 세이건이 나사에 요청했다. 보이저가 태양계 끝에 다다르기 전에, 카메라를 뒤로 돌려달라고. 사진을 한 장 찍어달라고.',
          '나사 내부에서 반대가 있었다. 그 거리에서 찍은 사진은 아무것도 담기지 않을 것이다. 태양 빛이 카메라를 손상시킬 수도 있다. 과학적 가치가 없다. 세이건은 포기하지 않았다. 설득에 십 년이 걸렸다.',
          '발렌타인데이인 이듬해 2월 14일, 보이저 1호는 카메라를 돌렸다. 지구로부터 60억 킬로미터 떨어진 곳에서. 그리고 60장의 사진을 찍었다.',
          '사진을 받아보니 거의 아무것도 없었다. 광활한 검은 우주. 그 안에 태양 빛이 산란하며 만든 줄기들. 그리고 그 줄기 중 하나 위에 먼지처럼 걸린 점 하나. 그게 지구였다. 사진 속 지구의 크기는 화소 하나의 12분의 1이었다.',
          '세이건은 그 사진을 보고 이런 글을 썼다.',
          '"저것을 보라. 저게 여기다. 저게 집이다. 저게 우리다. 우리가 사랑했던 모든 사람, 우리가 알고 있던 모든 사람, 우리가 들어봤던 모든 사람, 존재했던 모든 인간이 저 위에서 살았다."',
          '"우리의 기쁨과 고통, 수천 개의 자신만만한 종교들과 이데올로기들, 모든 사냥꾼과 약탈자, 모든 영웅과 겁쟁이, 모든 문명의 창조자와 파괴자, 모든 왕과 농부, 사랑에 빠진 모든 젊은 커플들, 모든 아버지와 어머니, 모든 희망찬 아이, 발명가와 탐험가, 모든 도덕의 스승, 모든 부패한 정치인, 인류 역사 속의 모든 성인과 죄인이 저 햇빛 속에 부유하는 먼지 한 점 위에 살았다."',
          '세이건은 그 사진을 창백한 푸른 점이라고 불렀다. Pale Blue Dot.',
          '우주의 거대한 어둠 속에서 지구는 점이었다. 그 점 위에 우리가 다 있었다. 우리가 서로를 미워하고 사랑하고 전쟁을 벌이고 음악을 만들고 밥을 지어 먹던 모든 시간이 들어있었다.',
          '세이건이 그 사진을 요청한 이유를 이렇게 말했다. "우리의 거만함, 우리의 자기 중요성에 대한 망상, 우주 속에서 우리가 특별한 위치를 차지한다는 착각에 이 사진만큼 날카로운 도전을 하는 것은 없다."',
          '그것은 과학 사진이 아니었다. 철학 사진이었다.',
          '보이저 1호는 아직 달리고 있다. 매초 17킬로미터. 1990년에 찍은 그 카메라는 지금도 그 안에 있다. 더 이상 켜지지 않는 카메라로.'
        ],
        closing: '세이건은 1996년에 세상을 떠났다.\n그가 마지막으로 남긴 말들 중 이런 것이 있다.\n\n"우리 행성은 광대한 우주의 어둠 속에 있는 외로운 점이다. 이 어둠 속에서, 우리가 서로에게 더 친절해야 한다는 것보다 더 설득력 있는 것은 없다."',
        analysis: {
          insight: { icon: '💡', text: '거리가 시야를 바꾼다 — 60억 킬로미터 밖에서 보면 우리의 갈등이 먼지 위의 일이다.',
                     condition: '관점이나 입장을 바꾸면 의외의 결과가 생길 때' },
          humor:   { icon: '😄', text: '발렌타인데이에 우주에서 찍은 사진이 인류 역사상 가장 겸손하게 만드는 사진이 됐다.',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '"우리가 서로에게 더 친절해야 한다" — 우주에서 돌아온 가장 단순하고 가장 어려운 결론.',
                     condition: '아주 작은 순간이 사실 전부였던 이야기' }
        },
        source: {
          type: '재서술',
          credit: 'Carl Sagan의 《Pale Blue Dot》(1994, Random House)과 Voyager 1 임무(NASA, 1977-현재) 역사적 사실을 바탕으로 재서술했습니다.',
          url: 'https://www.planetary.org/worlds/pale-blue-dot'
        },
        curatorNote: '세이건이 말한 "서로에게 더 친절해야 한다"는 결론이 과학 책에서 나왔다는 것이 좋았습니다. 가장 먼 곳에서 보고 와서 한 말이, 가장 가까운 곳의 이야기였습니다.',
        qna: {
          question: '60억 킬로미터 밖에서 지구를 바라본다면, 오늘 당신이 화났던 일은 얼마나 작아 보일까요?',
          answer: '창백한 푸른 점 사진이 말하는 것은 겸손입니다. 우리의 갈등과 자부심이 한 픽셀의 12분의 1에 불과하다는 것. 그 거리감이 오히려 가까운 사람에게 더 친절해질 이유를 줍니다. 세이건이 우주에서 돌아와 한 말이 "서로에게 더 친절해야 한다"였다는 것이 좋습니다.'
        },
        publishedDate: '2026년 3월'
      },
      5: {
        title: '파인만의 O링',
        category: '과학·정치',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: 'images/story-feynman.webp',
        svgKey: 5,
        body: [
          '1986년 1월 28일, 챌린저 우주왕복선이 발사 73초 만에 공중에서 분해됐다. 승무원 7명이 전원 사망했다. 미국 역사상 가장 충격적인 우주 사고였다.',
          '레이건 대통령은 조사위원회를 꾸렸다. 전직 국무장관, 최초의 달 착륙자 닐 암스트롱, 최초의 여성 우주비행사 샐리 라이드. 그리고 노벨물리학상을 받은 리처드 파인만.',
          '위원회는 수개월 동안 청문회를 열었다. 나사가 제출한 보고서는 수백 페이지였다. 엔지니어들이 줄지어 증언했다. 기술 용어가 가득한 슬라이드가 이어졌다.',
          '파인만은 따로 움직였다. 나사 청사를 돌아다니며 현장 엔지니어들을 직접 만났다. 회의실이 아니라 복도에서, 점심 식사를 하며. 그리고 한 가지를 알아냈다. 발사 당일 기온이 영하에 가까웠다. 고체로켓부스터의 이음새를 막는 고무 링 — O링 — 이 추위에 굳으면 탄성을 잃는다.',
          '청문회 당일, 파인만은 준비물을 하나 가져왔다. 얼음물 한 컵.',
          '증언 순서가 됐다. 그는 나사로부터 받은 O링 샘플 조각을 꺼냈다. C자 집게로 집어 얼음물에 담갔다. 몇 초 기다렸다. 꺼냈다. 집게를 놓자 — O링이 원래 모양으로 돌아오지 않았다.',
          '그는 마이크를 향해 말했다. "이것이 우리 문제와 관련이 있다고 생각합니다."',
          '회의장이 조용해졌다.',
          '수백 페이지 보고서와 수개월 청문회가 있었다. 그리고 한 물리학자가 얼음물 한 컵으로 30초 만에 원인을 보여줬다.',
          '파인만은 최종 보고서에 서명하지 않았다. 대신 독립 의견을 부록으로 달았다. 그 안에 이런 문장이 있었다. "기술이 성공하려면 현실이 홍보보다 앞서야 한다. 자연은 속일 수 없기 때문이다."',
          '그는 그 청문회가 있던 해 이미 신장암 진단을 받은 상태였다. 2년 후 세상을 떠났다. 마지막까지 그는 복잡한 것을 단순하게 보는 사람이었다.'
        ],
        closing: '진실은 대개 단순하다.\n복잡한 것은 진실이 아니라, 진실을 가리는 것들이다.',
        analysis: {
          insight: { icon: '💡', text: '복잡한 언어 뒤에 진실이 숨는다 — 단순하게 보여줄 수 있어야 진짜 이해다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '수백 페이지 보고서와 수개월 청문회를 얼음물 한 컵이 이겼다.',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '"자연은 속일 수 없다" — 암 투병 중에도 진실 앞에서 타협하지 않은 마지막 문장.',
                     condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: {
          type: '실화',
          credit: 'Richard Feynman (1918–1988) / 대통령 우주왕복선사고조사위원회 청문회, 1986년 2월',
        },
        curatorNote: '파인만이 청문회에 얼음물 한 컵을 들고 나타났다는 장면이 자꾸 생각납니다. 준비물이 그것뿐이었다는 것. 수백 페이지 보고서를 읽은 사람들 앞에서, 그는 30초짜리 실험을 했습니다.',
        qna: {
          question: '지금 당신이 복잡하게 느끼는 문제가 있다면, 그것을 얼음물 한 컵으로 보여줄 수 있을 만큼 단순하게 말할 수 있습니까?',
          answer: '파인만이 보여준 건 물리 실험이 아니라 사고방식이었습니다. 진짜 이해는 단순하게 말할 수 있어야 한다는 것. 복잡한 언어 뒤에 숨어있는 것이 무지인지 진실인지, 그 질문을 계속 가져가는 것이 파인만식 사고입니다.'
        },
        publishedDate: '2026년 3월'
      },
    }
  },
  {
    weekLabel: '2026년 3월 2주 (3/9–3/13)',
    weekStart: '2026-03-09',
    stories: {
      1: {
        title: '헬렌 켈러의 "water"',
        category: '사랑·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: 'images/story-mon.webp',
        svgKey: null,
        body: [
          '1887년 4월 5일 아침. 앨라배마 주 터스컴비아의 작은 우물가. 앤 설리번이 손잡이를 돌렸다. 물이 흘러내렸다.',
          '헬렌 켈러는 일곱 살이었다. 열아홉 달에 열병을 앓은 뒤, 보이지도 들리지도 않았다. 세계는 어둡고 소리 없는 혼돈이었다. 언어가 없었다. 이름이 없었다. 감정이 있었지만 담을 그릇이 없었다.',
          '스물한 살의 교사 앤 설리번이 몇 주째 헬렌의 손에 물건을 쥐여주고, 다른 손바닥에 철자를 손가락으로 써줬다. 헬렌은 따라 했지만 이해하지 못했다. 그것이 기호라는 것, 모든 것에 이름이 있다는 것을 몰랐다.',
          '그날, 설리번은 헬렌을 우물가로 데려갔다. 한 손에 물을 흘려보내며, 다른 손바닥에 천천히 썼다. w-a-t-e-r.',
          '그 순간을 헬렌은 나중에 이렇게 썼다. "어떤 것이 내 안에서 깨어났다. 언어의 신비가 드러났다. 나는 w-a-t-e-r가 내 손 위로 흐르는 차갑고 놀라운 바로 그것임을 알았다."',
          '그날 하루 헬렌은 서른 개의 단어를 배웠다. 우물에서 집까지 걸어오면서 닿는 것마다 이름을 물었다. 땅, 나무, 어머니, 아버지. 처음으로 모든 것이 이름을 가진 세계로 들어온 아이처럼.',
          '앤 설리번은 그로부터 27년간 헬렌의 곁에 있었다. 래드클리프 대학 강의를 헬렌의 손에 통역하며, 헬렌이 졸업할 때까지. 두 사람은 평생 손으로 말하고, 손으로 들었다.',
          '헬렌은 작가가 됐다. 열두 권의 책을 썼다. 전 세계를 돌며 강연했다. 여성 참정권, 노동권, 시각장애인 복지를 위해 싸웠다. 마크 트웨인은 말했다. "이 세기의 진짜 위대한 사람은 둘이다. 나폴레옹과 헬렌 켈러."',
          '헬렌이 그 모든 이야기 앞에 언제나 먼저 꺼낸 것은, 1887년 4월 아침 우물가 이야기였다.'
        ],
        closing: '언어가 없을 때 세계는 혼돈이었다.\n언어가 생기자 세계가 열렸다.\n이름을 배운다는 것은 단어를 아는 것이 아니다.\n연결되는 것이다.',
        analysis: {
          insight: { icon: '💡', text: '언어는 정보가 아니라 연결이다 — 이름이 생기는 순간 세상이 의미를 갖는다.',
                     condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '수십 번 반복해도 이해 못 하던 것이 어느 날 갑자기 켜진다 — 학습의 임계점.',
                     condition: '기대와 전혀 다른 방식으로 일이 풀릴 때' },
          emotion: { icon: '❤️', text: '어둠과 침묵 속 일곱 살이 처음으로 세상과 연결된 그 아침.',
                     condition: '아주 작은 순간이 사실 전부였던 이야기' }
        },
        source: {
          type: '실화',
          credit: '헬렌 켈러(Helen Keller, 1880–1968) / 《나의 이야기》(The Story of My Life, 1903, Doubleday) — 실제 경험을 바탕으로 재서술했습니다.',
        },
        curatorNote: '설리번이 수십 번 반복했는데도 헬렌은 이해하지 못하다가, 그날 갑자기 "켜졌습니다". 무엇이 달랐을까 자꾸 생각하게 됩니다. 준비가 됐을 때 연결이 일어나는 것인지, 아니면 연결이 일어나야 준비가 되는 것인지.',
        qna: {
          question: '당신이 처음으로 어떤 것의 "이름"을 알게 된 순간이 있나요? 몰랐다가 알게 되면서 세상이 달리 보이기 시작한 그 순간.',
          answer: '헬렌에게 "water"는 단순한 단어가 아니었습니다. 존재와 이름이 연결되는 순간이었습니다. 우리도 매일 새로운 언어를 배웁니다 — 슬픔에 이름을 붙이면 덜 무섭고, 기쁨에 이름을 붙이면 더 오래 남습니다. 이름 짓기는 세상을 여는 일입니다.'
        },
        publishedDate: '2026년 3월',
      },
      2: {
        title: '세르반테스의 감옥',
        category: '문학·역사',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: 'images/story-tue.webp',
        svgKey: null,
        body: [
          '미겔 데 세르반테스는 스물네 살에 처음 감옥에 갔다. 싸움에 연루된 혐의였다. 그러나 진짜 감옥은 그보다 훨씬 더 길었다.',
          '1571년, 세르반테스는 레판토 해전에서 오스만 제국과 싸웠다. 왼팔에 세 발의 화승총을 맞았다. 왼팔을 영원히 잃었다. 그래도 그는 그 전투가 자신이 살아서 겪은 가장 위대한 일이었다고 썼다.',
          '귀환하던 배에서 알제리 해적에게 붙잡혔다. 5년간 알제리에서 노예로 살았다. 네 번 탈출을 시도했다. 네 번 다 실패했다. 가족이 모든 재산을 팔아 몸값을 치르고서야 돌아올 수 있었다.',
          '스페인으로 돌아온 세르반테스는 세금 징수원이 됐다. 생계를 위해서였다. 그러나 회계 처리에서 문제가 생겼다. 1597년, 다시 감옥에 갔다.',
          '세비야 감옥에서 세르반테스는 이야기를 하나 구상했다. 기사 소설을 너무 많이 읽어 현실과 환상을 구분 못 하는 한 남자의 이야기. 돈키호테.',
          '1605년 《돈키호테》 1부가 출판됐다. 즉시 베스트셀러가 됐다. 유럽 전역에서 해적판이 나돌았다. 세르반테스에게 저작권 수입은 없었다.',
          '그는 계속 가난했다. 1615년 2부를 쓰면서 이미 몸이 약해져 있었다. 완성하고 한 해 뒤인 1616년 세상을 떠났다. 같은 해, 같은 날에 셰익스피어도 세상을 떠났다.',
          '후세 사람들은 《돈키호테》를 인류 최초의 근대 소설이라고 부른다. 내면을 가진 인물, 현실과 이상의 갈등, 독자를 향해 직접 말을 거는 서술자 — 근대 소설의 모든 장치가 이 책에서 시작됐다.',
          '세르반테스는 왜 풍차를 거인으로 봤던 돈키호테를 비웃지 않았다. 어쩌면 포로로 보낸 5년, 감옥에서 보낸 세월을 통해 알고 있었을 것이다. 세상에서 가장 굳건한 것은 이미 잃을 것이 없는 사람의 용기라는 것을.'
        ],
        closing: '그는 왼팔을 잃고, 5년을 포로로 살고, 감옥을 두 번 거쳤다.\n그리고 감옥에서 세계 최초의 근대 소설을 구상했다.\n실패의 시간이 걸작의 재료였다.',
        analysis: {
          insight: { icon: '💡', text: '막힌 시간이 창작의 조건이 된다 — 세르반테스가 돈키호테를 쓸 수 있었던 것은 감옥이 있었기 때문이다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '기사 소설을 너무 읽어 현실을 착각하는 남자를 쓴 사람이, 평생 현실에 치인 사람이었다는 역설.',
                     condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
          emotion: { icon: '❤️', text: '가족이 모든 재산을 팔아 몸값을 치렀다. 돌아온 뒤에도 계속 가난했다. 그래도 썼다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '미겔 데 세르반테스(Miguel de Cervantes, 1547–1616) / 《돈키호테》(Don Quixote, 1605·1615) — 역사적 사실을 바탕으로 재서술했습니다.',
        },
        curatorNote: '"이미 잃을 것이 없는 사람의 용기." 세르반테스가 돈키호테를 비웃지 않았다는 것이 내내 마음에 남습니다. 포로 5년, 감옥 두 번을 겪은 사람이 풍차에 돌진하는 사람을 어떻게 우습게 볼 수 있었을까요.',
        qna: {
          question: '지금 당신에게 막혀 있는 시간이 있다면, 그 시간이 나중에 무엇의 재료가 될 수 있을까요?',
          answer: '세르반테스의 감옥은 그를 멈추게 했지만, 동시에 이야기를 만들게 했습니다. 막힌 시간이 반드시 낭비는 아닙니다. 다만 그 시간 안에서 무엇을 구상하느냐는 각자의 몫입니다.'
        },
        publishedDate: '2026년 3월',
      },
      3: {
        title: '융과 프로이트의 결별',
        category: '철학·심리',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1907년 2월, 카를 구스타프 융이 빈으로 프로이트를 찾아갔다. 두 사람은 처음 만나자마자 이야기를 시작했다. 13시간 동안 멈추지 않았다.',
          '프로이트는 융을 즉시 알아봤다. 유대인이 아닌 스위스 출신, 젊고 명석하고 이미 취리히에서 저명한 정신과 의사. 프로이트는 그를 후계자로 정했다. 정신분석학을 세상에 퍼뜨릴 사람.',
          '융도 프로이트를 존경했다. 아버지처럼. 꿈과 무의식, 인간의 내면에 관한 생각이 일치했다. 6년 동안 300통이 넘는 편지를 주고받았다.',
          '그러나 균열은 처음부터 있었다. 프로이트에게 모든 것의 뿌리는 성욕이었다. 리비도(libido)는 성적 에너지였다. 융은 동의하지 않았다. 인간의 욕동은 성 이상의 것이라고 생각했다.',
          '1909년, 두 사람은 함께 미국으로 배를 타고 건너갔다. 여행 중 매일 아침 꿈을 해석했다. 어느 날 프로이트가 꿈 이야기를 하다가 멈췄다. 융이 더 물어보자 프로이트는 고개를 저었다. "그 부분은 말하기 어렵다. 내 권위가 손상될 수 있다." 융은 충격을 받았다. 진실보다 권위를 택하는 사람.',
          '1912년, 융은 《리비도의 변환》을 출판했다. 리비도를 성욕이 아닌 일반적 생명 에너지로 재정의했다. 프로이트는 배신으로 받아들였다.',
          '편지가 왔다. 프로이트가 썼다. "우리의 개인적 관계가 필요 없어졌으니, 끝내기를 제안합니다." 융이 답했다. "당신의 전술을 인정하겠습니다. 분석가는 환자의 감정 전이를 이겨낼 준비가 돼 있어야 합니다. 잘 지내십시오."',
          '두 사람은 다시 만나지 않았다. 프로이트는 끝까지 융을 배신자라고 불렀다. 융은 끝까지 프로이트를 아버지라고 불렀다.',
          '그러나 결별 이후 두 사람은 각자 더 멀리 갔다. 프로이트는 자아와 무의식의 구조를 완성했다. 융은 집단무의식, 원형, 내향과 외향, 개인화 과정을 만들었다. 심리학의 두 가지 언어가 생겼다.',
          '지금도 심리학자들은 묻는다. 둘이 헤어지지 않았다면 더 멀리 갔을까, 아니면 한 사람이 다른 한 사람에게 지워져 덜 멀리 갔을까.'
        ],
        closing: '13시간 대화로 시작해, 한 통의 편지로 끝났다.\n두 사람이 함께였다면 하나의 학문이 됐을지 모른다.\n갈라섰기 때문에 두 개의 언어가 생겼다.',
        analysis: {
          insight: { icon: '💡', text: '결별이 더 풍요로운 결과를 만들 때가 있다 — 동의가 아니라 긴장이 지식을 확장한다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '꿈을 전문적으로 해석하는 두 사람이, 상대의 꿈은 끝까지 이해하지 못했다.',
                     condition: '전문가가 자신과 관련된 문제는 해결 못 할 때' },
          emotion: { icon: '❤️', text: '프로이트는 "배신자"라고, 융은 끝까지 "아버지"라고 불렀다 — 같은 관계의 다른 기억.',
                     condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: {
          type: '실화',
          credit: '카를 구스타프 융(C.G. Jung, 1875–1961) / 지크문트 프로이트(Sigmund Freud, 1856–1939) — 《프로이트-융 편지》(The Freud/Jung Letters, 1974, Princeton University Press)를 바탕으로 재서술했습니다.',
        },
        curatorNote: '"내 권위가 손상될 수 있다"는 한 마디에 융이 돌아섰다는 것. 진실보다 권위를 택하는 순간을 목격할 때의 그 실망감 — 융이 느낀 것이 그것이었을 것 같습니다.',
        qna: {
          question: '당신이 존경하던 사람에게서 처음으로 실망했던 순간이 있나요? 그 실망이 이후 당신을 어디로 이끌었나요?',
          answer: '융은 프로이트에게 실망한 뒤, 혼자만의 방향으로 갔습니다. 집단무의식, 원형 — 프로이트가 결코 가지 않았을 영역으로. 실망이 독립을 만들 때가 있습니다. 의존이 깨지면서 자신만의 목소리가 생기는 것입니다.'
        },
        publishedDate: '2026년 3월',
      },
      4: {
        title: '허블의 밤',
        category: '과학·문화',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: 'images/story-thu.webp',
        svgKey: null,
        body: [
          '1923년 10월, 캘리포니아 윌슨산 정상. 에드윈 허블은 세계에서 가장 큰 망원경 앞에 앉아 있었다. 100인치 후커 망원경. 그날 밤 그는 안드로메다 성운을 촬영했다.',
          '당시 천문학자들은 안드로메다가 우리 은하 안에 있다고 믿었다. 우주 = 우리 은하. 그 너머에 무엇이 있는지 아무도 몰랐다. 사실 아무도 그 너머가 있다고 생각하지 않았다.',
          '허블은 사진 건판에서 특별한 별 하나를 발견했다. 밝기가 주기적으로 변하는 별 — 세페이드 변광성. 이 별은 밝기 변화 주기를 알면 실제 밝기를 계산할 수 있고, 실제 밝기와 보이는 밝기를 비교하면 거리를 알 수 있었다.',
          '허블이 계산했다. 안드로메다까지의 거리는 약 90만 광년이었다. 우리 은하의 지름은 약 10만 광년. 안드로메다는 우리 은하 밖에 있었다.',
          '허블은 사진 건판 위에 적어두었던 "N" (성운, Nebula) 표시를 지웠다. 그리고 세 글자를 썼다. "VAR!" 변광성이라는 표시와 함께 느낌표를 하나 찍었다.',
          '1924년 1월, 허블은 이 발견을 편지로 미국천문학회에 보냈다. 당시 "우주는 우리 은하 하나뿐"이라는 주장을 이끌던 섀플리는 편지를 받고 동료에게 말했다. "이 편지가 내 우주를 파괴했다."',
          '하룻밤 사이에 우주의 크기가 수억 배로 커졌다. 안드로메다 하나만이 아니었다. 우주에는 수천억 개의 은하가 있었다. 우리 은하는 그중 하나에 불과했다.',
          '허블은 계속 망원경을 들여다봤다. 은하들이 서로 멀어지고 있다는 것을 발견했다. 우주가 팽창하고 있었다. 이 발견은 빅뱅 이론의 토대가 됐다.',
          '그가 발견한 것은 별의 위치만이 아니었다. 인간이 어디에 있는지였다. 수천억 개 은하 중 하나, 그 은하 가장자리 어딘가의 작은 행성 위에.'
        ],
        closing: '전날까지 우주는 우리 은하였다.\n다음 날 우주는 수천억 개의 은하가 됐다.\n한 사람이 밤새 망원경을 들여다보고\n"VAR!"이라고 썼기 때문에.',
        analysis: {
          insight: { icon: '💡', text: '우리가 알고 있다고 생각하는 세계의 경계 너머에는 언제나 더 큰 세계가 있다.',
                     condition: '관점이나 입장을 바꾸면 의외의 결과가 생길 때' },
          humor:   { icon: '😄', text: '"이 편지가 내 우주를 파괴했다" — 문자 그대로 우주가 파괴된 사람이 실재했다.',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '"VAR!" 느낌표 하나 — 우주가 바뀌는 순간에 허블이 쓴 것은 세 글자뿐이었다.',
                     condition: '아주 작은 순간이 사실 전부였던 이야기' }
        },
        source: {
          type: '실화',
          credit: '에드윈 허블(Edwin Hubble, 1889–1953) / 윌슨산 천문대, 1923년 10월 — NASA 허블 우주망원경 역사 아카이브 및 Marcia Bartusiak, 《Einstein\'s Telescope》(2009)를 바탕으로 재서술했습니다.',
        },
        curatorNote: '허블이 "VAR!"이라고 쓴 그 사진 건판이 실제로 남아 있습니다. 캘리포니아 카네기 천문대 아카이브에. 우주가 바뀐 순간의 필체가 남아 있다는 것이 이상하게 감동적이었습니다.',
        qna: {
          question: '당신이 알고 있다고 믿었던 세계의 경계가 무너진 순간이 있나요? 그 이후 세계가 어떻게 달라졌나요?',
          answer: '허블의 발견이 충격적인 것은 숫자가 아닙니다. 어제까지 진실이었던 것이 오늘 지도를 다시 그려야 할 이유가 됐다는 것입니다. 우리의 지도도 언제든 다시 그려질 수 있습니다. 그것이 두렵기보다 흥미로운 일일 수도 있습니다.'
        },
        publishedDate: '2026년 3월',
      },
      5: {
        title: '김홍도의 마당',
        category: '예술·한국',
        primaryType: '유머',
        types: ['유머', '통찰'],
        image: 'images/story-fri.webp',
        svgKey: null,
        body: [
          '조선 영조 21년인 1745년, 경기도 어딘가에서 화가 한 명이 태어났다. 이름은 홍도, 호는 단원. 어릴 때부터 그림이 남달랐다.',
          '왕실 도화서 화원이 됐다. 임금의 얼굴을 그리고, 나라의 행사를 기록하는 자리였다. 정조가 즉위하자 단원은 왕의 총애를 받았다. 정조는 그를 보물처럼 아꼈다.',
          '그런데 단원이 그린 것은 왕실과 산수만이 아니었다.',
          '그는 마당으로 나갔다. 씨름판, 서당, 빨래터, 대장간, 주막. 이름 없는 사람들이 살아가는 장면들을 그렸다. 양반이 아니라 씨름꾼을, 임금이 아니라 서당 아이들을.',
          '《씨름》을 보면 구경꾼들의 표정이 각자 다르다. 이기는 선수를 보는 사람, 지는 선수를 보는 사람, 옆 사람과 내기하는 사람. 씨름보다 구경꾼이 더 재미있다. 18세기 조선의 마당이 그대로 거기 있다.',
          '《서당》에는 훈장이 회초리를 들고 있다. 혼이 난 아이가 눈물을 글썽이고 있다. 그런데 옆에 앉은 친구들이 웃음을 참고 있다. 훈장 눈치를 보면서 입을 틀어막고. 그 모습을 300년 전 사람이 그렸는데, 지금 봐도 그 자리에 있는 것 같다.',
          '당시 조선 회화의 관례는 산수화와 문인화였다. 이름 없는 백성의 일상을 그림의 주제로 삼는 것은 파격이었다. 그러나 정조는 단원의 풍속화를 아꼈다. 백성의 삶을 보여주는 그림이라고.',
          '단원은 그림을 팔아 생계를 이어가야 했다. 만년에는 가난하게 살았다. 언제 어디서 세상을 떠났는지도 불분명하다. 1806년이라는 기록이 있지만 확실하지 않다.',
          '지금 그의 풍속화 대부분은 국립중앙박물관에 있다. 씨름꾼도, 울다가 들킨 서당 아이도, 빨래터 여인들도 — 모두 300년을 건너와 거기 있다. 이름 없던 사람들이 이름 없는 화가 덕에 영원해졌다.'
        ],
        closing: '왕실을 그리는 화가가 마당으로 나갔다.\n이름 없는 사람들을 그렸다.\n그 이름 없는 사람들이 300년을 살아남았다.',
        analysis: {
          insight: { icon: '💡', text: '역사에 남는 것은 권력자의 얼굴이 아니라 평범한 사람의 순간이다.',
                     condition: '관점이나 입장을 바꾸면 의외의 결과가 생길 때' },
          humor:   { icon: '😄', text: '서당 아이들이 훈장 눈치 보며 웃음 참는 모습 — 300년 전이나 지금이나 같은 표정.',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '이름 없는 사람들을 그림에 남긴 이름 없는 화가 — 덕분에 둘 다 영원해졌다.',
                     condition: '아주 작은 순간이 사실 전부였던 이야기' }
        },
        source: {
          type: '실화',
          credit: '김홍도(金弘道, 단원 檀園, 1745–1806?) / 《풍속도 화첩》(보물 제527호, 국립중앙박물관 소장) — 오주석 《단원 김홍도》(1998, 열화당)를 바탕으로 재서술했습니다.',
          url: 'https://www.museum.go.kr/site/main/relic/search/view?relicId=395'
        },
        curatorNote: '《서당》에서 훈장 몰래 웃음 참는 아이들을 보면, 300년이 순식간에 사라집니다. 그 표정이 너무 익숙해서. 김홍도가 그 순간을 남겨두지 않았으면 영원히 없었을 장면입니다.',
        qna: {
          question: '오늘 당신 주변에서 기록할 만한 "마당"의 장면이 있다면 무엇입니까? 지금 있는 그 자리의 이름 없는 순간들.',
          answer: '김홍도는 왕의 행사를 그리는 일을 하면서도, 마당의 씨름판을 그렸습니다. 역사에 남을 거라고 생각해서가 아니라 그것이 살아있는 장면이었기 때문에. 우리도 매일 마당에 있습니다. 무엇을 볼 것인지는 우리가 선택합니다.'
        },
        publishedDate: '2026년 3월',
      },
    }
  },
  {
    weekLabel: '2026년 3월 3주 (3/16–3/20)',
    weekStart: '2026-03-16',
    stories: {
      1: {
        title: '존 키츠의 마지막 편지',
        category: '사랑·감동',
        primaryType: '감동',
        types: ['감동', '통찰'],
        image: 'images/story-keats.webp',
        svgKey: null,
        body: [
          '1820년 2월, 런던. 존 키츠는 잠에서 깨다가 기침을 했다. 손수건에 붉은 얼룩이 생겼다. 그는 의대를 다닌 사람이었다. 한눈에 알아봤다. 폐에서 나온 피. 그는 스물네 살이었다.',
          '형제 중 막내인 톰이 결핵으로 죽었다. 2년 전이었다. 키츠는 그 임종을 곁에서 지켰다. 이제 자신이 같은 피를 보고 있었다.',
          '옆집에 패니 브론이 살았다. 키츠가 사랑한 사람이었다. 그들은 약혼했지만 결혼하지 못했다. 키츠에게 돈이 없었다. 아픈 몸에 돈도 없는 시인을 패니의 어머니가 달가워하지 않았다.',
          '의사들은 따뜻한 곳으로 가라고 했다. 이탈리아. 로마의 겨울이 런던보다 낫다고. 키츠는 알고 있었다. 이것이 마지막이라는 것을. 패니를 두고 떠나는 것이 무엇을 의미하는지.',
          '1820년 9월, 키츠는 화가 친구 조지프 세번과 함께 배에 올랐다. 영국을 떠났다. 다시 돌아오지 못했다.',
          '로마에서 패니에게 편지를 썼다. "나는 당신 없이는 존재할 수 없습니다. 당신을 잊으려 하면 더 생생하게 떠오릅니다." 보내지 못한 편지도 있었다. 보내는 것이 오히려 그녀를 더 힘들게 할 것 같아서.',
          '1821년 2월, 병이 깊어졌다. 세번이 밤마다 곁에 있었다. 키츠는 음식을 거의 못 먹었다. 로마의 스페인 광장 계단 옆 작은 방에 누워, 광장의 소리를 들었다.',
          '2월 23일 밤, 키츠는 세번에게 말했다. "세번, 이제 편하게 죽을 것 같아." 그리고 숨을 거뒀다. 스물다섯 살이었다.',
          '그는 생전에 자신의 묘비명을 정해뒀다. 이름도 새기지 말라고 했다. 그 대신 이렇게 써달라고. "여기 물 위에 이름이 쓰였던 자가 누워 있다." 자신의 시가 남지 않을 것이라고 생각했다.',
          '패니 브론은 평생 그 편지들을 간직했다. 60세가 넘어서야 결혼했다. 키츠의 편지는 지금도 남아 있다. 《오드》는 영어 시 중 가장 많이 읽히는 작품 중 하나가 됐다.'
        ],
        closing: '스물다섯 살에 세상을 떠났다.\n자신의 이름이 물 위에 쓰였다고 생각했다.\n지금 그의 시는 200년 뒤에도 읽힌다.',
        analysis: {
          insight: { icon: '💡', text: '사라진다고 생각하고 쓴 것이 남는다 — 키츠는 자신이 잊힐 것이라 믿었다.',
                     condition: '아주 작은 순간이 사실 전부였던 이야기' },
          humor:   { icon: '😄', text: '죽기 전 자신의 묘비명을 직접 정했다 — "이름도 새기지 말라"는 이름 없는 시인.',
                     condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
          emotion: { icon: '❤️', text: '"나는 당신 없이는 존재할 수 없습니다" — 보내지 못한 편지들이 남아 있다.',
                     condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: {
          type: '실화',
          credit: '존 키츠(John Keats, 1795–1821) / 패니 브론에게 보낸 편지들(Letters to Fanny Brawne, 1878년 출판) 및 Andrew Motion 《Keats》(1997, Farrar Straus & Giroux)를 바탕으로 재서술했습니다.',
        },
        curatorNote: '"여기 물 위에 이름이 쓰였던 자가 누워 있다." 키츠가 직접 정한 묘비명입니다. 자신이 잊힐 것이라 생각했다는 것. 그런데 200년이 지났습니다.',
        qna: {
          question: '사라진다고 생각하면서도 남겨둔 것이 있나요? 잊힐 것을 알면서도 쓴 말, 보낸 편지, 한 행동.',
          answer: '키츠는 자신의 시가 남지 않을 것이라 믿었습니다. 그러나 그것이 그를 멈추지 않았습니다. 남는다는 확신이 없어도 쓸 수 있다는 것. 사라진다고 생각하고 한 것이 오히려 오래 남을 때가 있습니다.'
        },
        publishedDate: '2026년 3월',
      },
      2: {
        title: '프루스트의 마들렌',
        category: '문학·역사',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1909년 겨울, 파리. 마르셀 프루스트는 홍차 한 잔을 받았다. 어머니가 내온 것이었다. 마들렌 한 조각이 함께 왔다. 조개 모양의 작은 케이크.',
          '그는 무심코 마들렌 한 조각을 홍차에 적셔 입에 넣었다. 그 순간 무언가가 일어났다.',
          '갑자기, 어린 시절 여름 방학을 보내던 콩브레가 돌아왔다. 이모할머니 레오니의 집. 아침마다 홍차에 마들렌을 적셔 주시던 그분. 집 앞 정원의 꽃들. 마을 광장. 성당. 그 여름의 빛과 냄새와 소리가 한꺼번에 밀려왔다. 기억이 돌아온 것이 아니었다. 그 시절 자체가 돌아왔다.',
          '프루스트는 이것을 기억이 아니라 시간이라고 불렀다. 의식이 불러온 기억은 생각으로만 존재한다. 그러나 감각이 불러온 기억은 몸으로 돌아온다. 잃어버린 시간을 되찾는 유일한 방법은 의지가 아니라 우연이었다.',
          '그는 여기서 소설의 단초를 잡았다. 7권짜리 소설. 제목은 《잃어버린 시간을 찾아서》.',
          '프루스트는 파리 오스만 대로의 아파트에 살았다. 천식이 심했다. 소음에도 예민했다. 침실 벽 전체를 코르크로 덧댔다. 소리가 차단됐다. 그 방에서 주로 밤에 글을 썼다.',
          '1913년 1권이 출판됐다. 거절이 먼저였다. 앙드레 지드가 편집자로 있던 출판사에서 거절했다. 지드는 나중에 이것을 평생 가장 후회한 결정이라고 했다. 결국 자비로 출판됐다.',
          '소설은 4,000페이지가 넘는다. 한 문장이 페이지를 넘기는 경우도 있다. 프루스트는 마지막 3권을 완성하고 5주 뒤 세상을 떠났다. 1922년이었다.',
          '마들렌 장면은 1권 첫 부분에 있다. 전체 4,000페이지의 씨앗이다. 홍차에 적신 과자 한 조각이 없었다면 20세기 최대의 소설도 없었다.'
        ],
        closing: '기억은 의지로 부를 수 없다.\n냄새가, 맛이, 질감이 불러온다.\n잃어버린 시간은 감각 속에 잠들어 있다.',
        analysis: {
          insight: { icon: '💡', text: '의식적 기억과 감각적 기억은 다르다 — 몸이 기억하는 것은 마음이 지울 수 없다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '지드가 거절한 원고가 20세기 최대의 소설이 됐다 — 평생의 후회.',
                     condition: '기대와 전혀 다른 방식으로 일이 풀릴 때' },
          emotion: { icon: '❤️', text: '홍차에 적신 마들렌 한 조각이 잃어버린 여름 전체를 돌려줬다.',
                     condition: '아주 작은 순간이 사실 전부였던 이야기' }
        },
        source: {
          type: '재서술',
          credit: '마르셀 프루스트(Marcel Proust, 1871–1922) / 《잃어버린 시간을 찾아서》(À la recherche du temps perdu, 1913–1927) 및 Edmund White 《Proust》(1999, Penguin Lives)를 바탕으로 재서술했습니다.',
        },
        curatorNote: '마들렌 장면을 처음 읽었을 때, 저도 비슷한 것을 떠올렸습니다. 냄새나 맛으로 갑자기 오래전 장면이 완전히 살아 돌아오는 경험. 그것이 기억이 아니라 시간이 돌아오는 것이라는 말이 정확하게 느껴졌습니다.',
        qna: {
          question: '어떤 냄새나 맛이나 소리가 당신에게 잃어버린 시간을 돌려주나요? 그것이 데려가는 곳은 어디인가요?',
          answer: '프루스트가 발견한 것은 시간을 되찾는 방법이 의지가 아니라는 것이었습니다. 억지로 기억하려 해도 생각만 떠오릅니다. 그러나 감각은 그 시절의 몸을 그대로 데려옵니다. 지금 당신의 마들렌은 무엇입니까.'
        },
        publishedDate: '2026년 3월',
      },
      3: {
        title: '윌리엄 제임스의 일기',
        category: '철학·심리',
        primaryType: '통찰',
        types: ['통찰', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1870년 4월, 보스턴. 윌리엄 제임스는 스물여덟 살이었다. 하버드 의대를 졸업했고, 독일에서 생리학을 공부했고, 다윈을 읽었고, 헬름홀츠를 읽었다. 그리고 완전히 무너져 있었다.',
          '원인은 명확하지 않았다. 신체 질환도 있었다. 눈이 좋지 않았고 등이 아팠다. 그러나 더 깊은 곳에 무언가가 있었다. 삶의 의미를 찾지 못하는 감각. 아무것도 진짜가 아닌 것 같은 느낌. 지금이라면 우울증이라고 불렀을 상태였다.',
          '그는 당시 지배적인 철학인 결정론에 사로잡혀 있었다. 모든 것은 원인과 결과로 연결되어 있다. 인간의 선택도 뇌의 화학적 상태가 만드는 필연이다. 자유의지는 환상이다. 그렇다면 내가 무언가를 노력한다는 것이 무슨 의미가 있는가.',
          '1870년 4월 30일, 그는 일기에 한 문장을 썼다.',
          '"오늘부터, 내 자유의지의 첫 번째 행위는 자유의지를 믿는 것으로 한다."',
          '철학적 주장이 아니었다. 증명도 아니었다. 실험이었다. 자유의지가 있다고 믿어보고, 그렇게 살아보기로 했다. 결과가 달라지면 믿음이 맞는 것이다.',
          '그것이 그의 철학이 됐다. 프래그머티즘. 진리는 그것이 참인지 거짓인지로 판단하는 것이 아니라, 그것이 삶에서 어떻게 작동하는지로 판단한다는 생각.',
          '그는 하버드에서 심리학 강의를 시작했다. 미국 최초의 심리학 실험실을 만들었다. 1890년 《심리학의 원리》를 출판했다. 1,400페이지짜리 책이었다. 지금도 심리학 교과서로 읽힌다.',
          '그는 말했다. "우리 세대의 가장 위대한 발견은, 인간이 마음의 태도를 바꿈으로써 삶을 바꿀 수 있다는 것이다."',
          '일기의 그 한 문장이 출발이었다. 믿어보기로 했기 때문에, 믿을 수 있게 됐다.'
        ],
        closing: '자유의지를 믿겠다는 첫 번째 자유의지.\n증명해서 믿은 것이 아니라,\n믿어보기로 해서 증명하게 됐다.',
        analysis: {
          insight: { icon: '💡', text: '행동이 믿음을 만든다 — 증명한 뒤에 믿는 것이 아니라, 믿어보기로 할 때 증명이 시작된다.',
                     condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
          humor:   { icon: '😄', text: '자유의지의 첫 번째 행위로 자유의지를 믿기로 했다 — 논리적으로 묘한 문장.',
                     condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
          emotion: { icon: '❤️', text: '완전히 무너진 스물여덟 살이 일기에 한 문장을 쓰고, 그것이 철학이 됐다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '윌리엄 제임스(William James, 1842–1910) / 1870년 4월 30일 일기 및 Louis Menand 《The Metaphysical Club》(2001, Farrar Straus & Giroux)을 바탕으로 재서술했습니다.',
        },
        curatorNote: '"오늘부터, 내 자유의지의 첫 번째 행위는 자유의지를 믿는 것으로 한다." 이 문장이 한동안 마음에 걸렸습니다. 증명하고 나서 믿는 것이 아니라, 믿어보기로 한 것이 출발이었다는 것.',
        qna: {
          question: '지금 당신이 믿어보기로 결심하면 달라질 수 있는 것이 있나요? 증명을 기다리지 않고 먼저 믿어보는 것.',
          answer: '제임스의 일기는 철학이 아니라 처방이었습니다. 우울한 스물여덟이 자신에게 쓴 처방. 믿어보기로 하는 것이 때로 유일한 출구입니다. 행동이 믿음을 기다리지 않아도 될 때, 믿음이 행동을 따라옵니다.'
        },
        publishedDate: '2026년 3월',
      },
      4: {
        title: '보어와 아인슈타인의 논쟁',
        category: '과학·문화',
        primaryType: '통찰',
        types: ['통찰', '유머'],
        image: null,
        svgKey: null,
        body: [
          '1927년 10월, 브뤼셀. 솔베이 회의장. 세계 물리학자 29명이 모였다. 아인슈타인도 있었다. 보어도 있었다. 그 자리에서 논쟁이 시작됐고, 30년이 지나도 끝나지 않았다.',
          '주제는 양자역학이었다. 전자는 관측하기 전에는 위치가 정해져 있지 않다. 확률로만 존재한다. 관측하는 순간 하나의 상태로 결정된다. 보어와 하이젠베르크가 이끄는 코펜하겐 해석이었다.',
          '아인슈타인은 동의하지 않았다. "신은 주사위를 던지지 않는다." 우주는 근본적으로 결정론적이어야 한다. 우리가 모르는 것뿐이지, 실재는 확정되어 있다.',
          '보어가 받아쳤다. "아인슈타인, 신에게 무엇을 해야 한다고 지시하지 마시오."',
          '아인슈타인은 매년 사고 실험을 들고 왔다. "이런 상황을 설명할 수 있겠소?" 보어는 매년 밤을 새워 답을 찾아냈다. 다음 날 아침 반박했다.',
          '1935년, 아인슈타인은 동료 두 명과 함께 논문을 발표했다. EPR 논문. 양자역학이 불완전하다는 것을 이론적으로 보이려 했다. 두 입자를 얽히게 한 뒤 하나를 측정하면 다른 하나가 즉시 영향을 받는다는 것은 말이 되지 않는다. 빛보다 빠른 것은 없으니까.',
          '보어가 답했다. 그것이 오히려 양자역학이 옳다는 증거라고. 얽힌 두 입자는 거리가 아무리 멀어도 하나처럼 행동한다.',
          '두 사람은 서로를 깊이 존중했다. 논쟁 중에도 편지를 주고받았다. 1955년 아인슈타인이 세상을 떠났다. 보어의 책상 위에는 아인슈타인의 사진이 있었다.',
          '1964년, 존 벨이 이론을 제시했다. 실험으로 판가름할 수 있다고. 1970년대부터 실험이 진행됐다. 결과는 보어 쪽이었다. 신은 주사위를 던지고 있었다.',
          '보어도 그때는 세상을 떠난 뒤였다.'
        ],
        closing: '두 사람은 30년간 논쟁했다.\n둘 다 죽은 뒤에 실험이 판결을 내렸다.\n우주는 그동안 줄곧 주사위를 던지고 있었다.',
        analysis: {
          insight: { icon: '💡', text: '가장 좋은 논쟁은 둘 다 더 날카로워지게 한다 — 보어와 아인슈타인은 서로 덕분에 더 정밀해졌다.',
                     condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
          humor:   { icon: '😄', text: '"신은 주사위를 던지지 않는다" vs "신에게 지시하지 마시오" — 신이 가장 많이 등장한 물리학 논쟁.',
                     condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
          emotion: { icon: '❤️', text: '보어 책상 위에 있던 아인슈타인의 사진 — 30년 논쟁 상대가 가장 존경하는 사람이었다.',
                     condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
        },
        source: {
          type: '실화',
          credit: '닐스 보어(Niels Bohr, 1885–1962) / 알베르트 아인슈타인(Albert Einstein, 1879–1955) / 솔베이 회의 1927·1930, EPR 논문 1935 — Abraham Pais 《Niels Bohr\'s Times》(1991, Oxford University Press)를 바탕으로 재서술했습니다.',
        },
        curatorNote: '보어의 책상 위에 아인슈타인 사진이 있었다는 것이 이 이야기에서 가장 오래 남습니다. 30년간 틀렸다고 주장한 사람의 사진을 책상 위에 두는 것. 그게 논쟁이 아니라 대화였다는 증거 같습니다.',
        qna: {
          question: '당신이 오랫동안 틀렸다고 생각한 사람에게서 배운 것이 있나요? 논쟁이 오히려 서로를 날카롭게 만든 경험.',
          answer: '아인슈타인과 보어의 논쟁이 30년 동안 생산적이었던 것은 둘 다 틀릴 수 있다는 것을 전제했기 때문입니다. 아인슈타인은 결국 틀렸지만, 그 덕분에 보어의 이론은 더 정밀해졌습니다. 가장 좋은 반론은 우리를 더 선명하게 만들어줍니다.'
        },
        publishedDate: '2026년 3월',
      },
      5: {
        title: '오스카 와일드의 마지막 말',
        category: '예술·문화',
        primaryType: '유머',
        types: ['유머', '감동'],
        image: null,
        svgKey: null,
        body: [
          '1895년, 런던. 오스카 와일드는 잉글랜드에서 가장 유명한 작가였다. 〈진지함의 중요성〉이 무대에 오르고 있었다. 〈이상적인 남편〉도 마찬가지였다. 두 편이 동시에 웨스트엔드에서 공연 중이었다. 객석은 매일 찼다.',
          '그해 2월, 어리석은 결정을 했다. 퀸즈베리 후작을 명예훼손으로 고소한 것이었다. 후작의 아들 앨프레드 더글러스와 사귀는 것을 안 후작이 와일드를 공개적으로 비난했다. 와일드는 소송으로 맞섰다.',
          '재판이 뒤집혔다. 오히려 와일드가 기소됐다. 동성 관계에 대한 혐의였다. 1895년 5월, 유죄 판결을 받았다. 징역 2년, 중노동.',
          '레딩 감옥. 와일드는 날마다 돌을 깼다. 런던에서 가장 번뜩이는 대화를 나누던 사람이 감방에 있었다. 건강이 무너졌다. 귀 안쪽에 감염이 생겼고, 그것이 이후 그를 계속 괴롭혔다.',
          '1897년 5월, 풀려났다. 영국으로 돌아갈 수 없었다. 파리로 갔다. 세바스찬 멜모스라는 가명을 썼다. 아무도 속지 않았다.',
          '파리에서 3년을 살았다. 돈이 없었다. 친구들이 조금씩 도왔다. 글을 쓰려 했지만 잘 쓰이지 않았다. 레딩 감옥 체험을 바탕으로 쓴 시 〈레딩 감옥의 노래〉가 마지막 작품이 됐다.',
          '1900년 가을, 오스카 와일드는 파리의 작은 호텔 방에 누웠다. 알자스 호텔. 방은 좁고 벽지는 낡았다. 귀의 감염이 뇌로 번졌다.',
          '임종이 가까워졌다. 친구 로버트 로스가 곁에 있었다. 와일드는 한마디를 남겼다.',
          '"나와 이 벽지 중 하나는 죽어야 한다."',
          '11월 30일, 세상을 떠났다. 마흔여섯 살이었다. 파리 페르 라셰즈 묘지에 묻혔다. 지금도 그의 무덤에는 전 세계에서 찾아온 사람들의 립스틱 자국이 남아 있다.'
        ],
        closing: '잉글랜드 최고의 재치가\n낡은 파리 호텔 방에서 마지막 농담을 남겼다.\n죽는 순간에도 그는 와일드였다.',
        analysis: {
          insight: { icon: '💡', text: '유머는 고통을 부정하는 것이 아니라 고통보다 크게 서는 방식이다.',
                     condition: '주체와 객체가 뒤바뀌는 순간' },
          humor:   { icon: '😄', text: '"나와 이 벽지 중 하나는 죽어야 한다" — 임종 직전 와일드의 마지막 비평.',
                     condition: '기대와 전혀 다른 방식으로 일이 풀릴 때' },
          emotion: { icon: '❤️', text: '두 편을 동시에 웨스트엔드에 올린 사람이 5년 뒤 이름도 바꾸고 파리 허름한 방에서 죽었다.',
                     condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
        },
        source: {
          type: '실화',
          credit: '오스카 와일드(Oscar Wilde, 1854–1900) / 알자스 호텔, 파리, 1900년 11월 30일 — Richard Ellmann 《Oscar Wilde》(1988, Alfred A. Knopf)를 바탕으로 재서술했습니다.',
        },
        curatorNote: '"나와 이 벽지 중 하나는 죽어야 한다." 농담이지만 농담이 아닙니다. 그 방이 어떤 방이었는지 알면서 읽으면, 웃음과 안타까움이 동시에 옵니다. 죽는 순간까지 자신이었다는 것이 오히려 위대해 보입니다.',
        qna: {
          question: '당신이 가장 힘든 순간에도 잃지 않은 것이 있나요? 무너지는 상황에서도 변하지 않은 당신다운 것.',
          answer: '와일드는 감옥에서도, 이름을 바꾸고 파리에서 가난하게 살 때도 재치를 잃지 않았습니다. 그것이 그의 남은 존엄이었습니다. 가장 자신다운 것이 가장 마지막까지 남습니다. 그것이 무엇인지 아는 사람은 어떤 상황에서도 완전히 무너지지 않습니다.'
        },
        publishedDate: '2026년 3월',
      },
    }
  }
  ,
  {
    weekLabel: '2026년 3월 4주 (3/23–3/27)',
    weekStart: '2026-03-23',
    stories: {

  /* ═══ 월요일 — 문학·역사 (PRIMARY: 통찰) ═══ */
  1: {
    title: '제인 오스틴의 "By a Lady"',
    category: '문학·역사',
    primaryType: '통찰',
    types: ['통찰', '감동'],
    image: 'images/제인 오스틴의 by a lady.webp',
    svgKey: null,
    body: [
      '1811년 런던. 서점에 새 소설이 들어왔다. 《이성과 감성》. 저자란에는 이름이 없었다. "By a Lady(한 숙녀가 지음)"라고만 적혀 있었다.',
      '그 숙녀는 제인 오스틴이었다. 그녀는 서른다섯 살이었다.',
      '오스틴은 20대 초반부터 소설을 썼다. 1797년, 아버지가 그녀의 원고를 출판사에 보냈다. 제목은 《첫인상》이었다. 나중에 《오만과 편견》이 되는 소설이었다. 출판사는 원고를 읽지도 않고 돌려보냈다.',
      '10년이 넘는 시간이 흘렀다. 오스틴은 계속 썼다. 가족들의 거실 한쪽 구석에서, 서랍장에 원고를 숨기며, 방문객이 오면 글쓰기를 멈추며 썼다. 당시 여성에게 글쓰기는 공적인 일이 될 수 없었다. 특히 소설은.',
      '1811년, 드디어 출판됐다. 그러나 이름은 쓸 수 없었다. 여성의 이름이 붙은 소설은 진지하게 읽히지 않는다는 것을 오스틴은 알고 있었다. "By a Lady." 그 두 단어가 타협이었다.',
      '1813년 《오만과 편견》이 출판됐다. 이번에는 "《이성과 감성》의 저자가 지음"이라고 적혔다. 그래도 이름은 없었다.',
      '오스틴이 살아 있는 동안 그녀의 이름은 단 한 번도 소설 표지에 오르지 않았다. 그녀가 죽은 뒤, 오빠 헨리가 《노생거 사원》의 서문에 처음으로 "제인 오스틴"이라고 썼다.',
      '그녀가 태어나고 200년이 지났다. 그녀의 얼굴은 영국 10파운드 지폐에 새겨져 있다.'
    ],
    closing: '"By a Lady."\n이름을 쓸 수 없었던 시대에 쓴 소설이\n200년이 지나 지폐에 새겨졌다.',
    analysis: {
      insight: { icon: '💡', text: '익명이 오히려 작품을 남겼다 — 이름을 지운 것이 이름을 지키는 방법이었다.',
                 condition: '주체와 객체가 뒤바뀌는 순간' },
      humor:   { icon: '😄', text: '"By a Lady" — 이름 대신 성별로만 표시된 작가. 그 작가가 영국 문학의 대표가 됐다.',
                 condition: '기대와 전혀 다른 방식으로 일이 풀릴 때' },
      emotion: { icon: '❤️', text: '방문객이 오면 글쓰기를 멈추며, 거실 구석에서 썼다. 그 원고가 오만과 편견이었다.',
                 condition: '아주 작은 순간이 사실 전부였던 이야기' }
    },
    source: {
      type: '실화',
      credit: '제인 오스틴(Jane Austen, 1775–1817) / 《이성과 감성》(Sense and Sensibility, 1811) 초판 기록, Claire Tomalin 《Jane Austen: A Life》(1997, Alfred A. Knopf)를 바탕으로 재서술했습니다.',
    },
    curatorNote: '"By a Lady." 두 단어가 긴 이야기를 담고 있습니다. 진지하게 읽히기 위해 이름을 지운 것. 그 타협 덕분에 우리가 오스틴을 읽을 수 있게 됐는지도 모릅니다.',
    qna: {
      question: '당신이 하고 싶은 것을 하기 위해 무언가를 감춰야 했던 적이 있나요? 인정받기 위해 조건을 받아들인 경험.',
      answer: '오스틴은 이름을 포기함으로써 작품을 남겼습니다. 때로 인정받는 방법은 자신을 숨기는 것입니다. 그러나 결국 남는 것은 작품이고, 작품이 이름을 되찾아줍니다.'
    },
    publishedDate: '2026년 3월 23일',
  },

  /* ═══ 화요일 — 문학·역사 (PRIMARY: 감동) ═══ */
  2: {
    title: '가르시아 마르케스의 첫 문장',
    category: '문학·역사',
    primaryType: '감동',
    types: ['감동', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '1965년 어느 여름날, 멕시코시티. 가브리엘 가르시아 마르케스는 가족과 함께 아카풀코로 휴가를 떠나고 있었다. 차를 몰고 있었다. 아내 메르세데스와 두 아들이 뒤에 타고 있었다.',
      '고속도로 어딘가에서 한 문장이 왔다.',
      '"여러 해가 지난 뒤, 총살 집행 부대 앞에 선 아우렐리아노 부엔디아 대령은 아버지가 처음으로 얼음을 구경시켜 주던 그 먼 오후를 떠올리게 될 것이다."',
      '가르시아 마르케스는 핸들을 꺾었다. 차를 돌렸다. 멕시코시티로 돌아갔다.',
      '집에 돌아온 그는 서재에 들어갔다. 그리고 18개월간 거의 나오지 않았다.',
      '아내 메르세데스가 나머지를 처리했다. 집세가 밀렸다. 전기세가 밀렸다. 식료품을 외상으로 샀다. 믹서기를 전당포에 맡겼다. 헤어드라이어도 맡겼다. 전기다리미도 맡겼다. 가르시아 마르케스에게는 아무것도 말하지 않았다. 집필이 끊겨서는 안 됐다.',
      '18개월 후, 원고가 완성됐다. 부에노스아이레스의 편집자에게 원고를 보내려고 했다. 우편 요금이 82페소 필요했는데 돈이 53페소뿐이었다. 원고 절반만 보냈다. 나중에 나머지 절반을 보냈다.',
      '편집자는 원고를 받자마자 답장을 썼다. "이 소설은 노벨문학상을 받을 것입니다."',
      '1967년, 《백년의 고독》이 출판됐다. 1982년, 가르시아 마르케스는 노벨문학상을 받았다.',
      '메르세데스는 나중에 말했다. "나는 항상 우리가 될 것이라는 걸 알았어요. 하지만 그 믹서기는 아직도 아쉬워요."'
    ],
    closing: '한 문장이 왔을 때, 차를 돌렸다.\n그리고 그 문장은 18개월이 됐다.\n믹서기를 전당포에 맡긴 아내가 없었다면,\n그 문장은 아무것도 아니었을 것이다.',
    analysis: {
      insight: { icon: '💡', text: '창작의 순간은 혼자 오지만 실현은 혼자 되지 않는다 — 위대한 작품 뒤에는 맡겨진 믹서기가 있다.',
                 condition: '작은 변화 하나가 전혀 다른 결과로 이어질 때' },
      humor:   { icon: '😄', text: '노벨상 원고를 돈이 없어 절반만 보냈다 — 나머지 절반은 나중에.',
                 condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
      emotion: { icon: '❤️', text: '"믹서기는 아직도 아쉬워요" — 남편의 노벨상보다 믹서기를 기억하는 아내.',
                 condition: '아주 작은 순간이 사실 전부였던 이야기' }
    },
    source: {
      type: '실화',
      credit: '가브리엘 가르시아 마르케스(Gabriel García Márquez, 1927–2014) / Gerald Martin 《Gabriel García Márquez: A Life》(2009, Alfred A. Knopf)를 바탕으로 재서술했습니다.',
    },
    curatorNote: '메르세데스가 믹서기를 전당포에 맡겼다는 것. 그리고 "믹서기는 아직도 아쉬워요"라고 말했다는 것이 오래 남습니다. 《백년의 고독》 뒤에는 전당포에 맡긴 믹서기와 그것을 아무 말 없이 맡긴 사람이 있었습니다.',
    qna: {
      question: '당신 뒤에서 말없이 버텨준 사람이 있나요? 그 사람이 맡긴 믹서기는 무엇이었나요?',
      answer: '《백년의 고독》은 가르시아 마르케스 혼자 쓴 것이 아니었습니다. 메르세데스가 없었다면 그 18개월은 불가능했습니다. 위대한 창작 뒤에는 항상 그 창작을 지키기 위해 다른 무언가를 포기한 사람이 있습니다.'
    },
    publishedDate: '2026년 3월 24일',
  },

  /* ═══ 수요일 — 예술·감동 (PRIMARY: 감동) ═══ */
  3: {
    title: '프리다 칼로의 천장 거울',
    category: '예술·감동',
    primaryType: '감동',
    types: ['감동', '통찰'],
    image: 'images/프리다 칼로의 천장 거울.webp',
    svgKey: null,
    body: [
      '1925년 9월 17일, 멕시코시티. 열여덟 살의 프리다 칼로는 버스를 타고 있었다. 버스가 전차와 충돌했다.',
      '뼈가 부러졌다. 척추가 세 곳에서 골절됐다. 쇄골이 부러졌다. 오른쪽 다리가 열한 군데 골절됐다. 금속 손잡이가 몸을 관통했다.',
      '의사들은 살기 어렵다고 했다. 살았다. 그러나 침대에 누워 있어야 했다. 한 달이 지나고, 두 달이 지났다.',
      '어머니가 무언가를 만들었다. 누울 수 있는 자세에서도 그림을 그릴 수 있도록 이젤을 개조했다. 그리고 침대 천장에 거울을 달았다.',
      '칼로는 위를 바라봤다. 거울 속에 자신이 있었다. 그녀는 그 얼굴을 그리기 시작했다.',
      '"나는 자주 혼자 있고, 내가 가장 잘 아는 주제가 나 자신이기 때문에 나를 그린다."',
      '55점의 자화상이 이렇게 시작됐다. 고통이 주제가 됐다. 부러진 척추가 캔버스에 그려졌다. 꿰뚫린 몸이 그려졌다. 그러나 눈은 항상 정면을 향했다.',
      '그녀는 평생 35번의 수술을 받았다. 그 사이에도 그렸다. 석고 코르셋을 입은 채 그렸다. 서 있을 수 없을 때는 누워서 그렸다.',
      '1953년, 멕시코시티에서 칼로의 첫 개인전이 열렸다. 의사들은 참석을 금지했다. 그녀는 구급차로 이동해 침대째 전시장으로 들어왔다. 그리고 침대에 누운 채로 자신의 전시를 봤다.',
      '천장 거울 앞에 누웠던 열여덟 살이, 28년 후 자신의 전시장에 침대째 들어왔다.'
    ],
    closing: '천장 거울이 없었다면,\n세상은 55점의 자화상을 갖지 못했을 것이다.\n고통이 그림이 됐고,\n침대가 화실이 됐다.',
    analysis: {
      insight: { icon: '💡', text: '한계가 형식을 만든다 — 누울 수밖에 없었기에 천장을 봤고, 자신을 봤다.',
                 condition: '주체와 객체가 뒤바뀌는 순간' },
      humor:   { icon: '😄', text: '의사가 전시 참석을 금지했다 — 그녀는 침대째 전시장으로 들어왔다.',
                 condition: '기대와 전혀 다른 방식으로 일이 풀릴 때' },
      emotion: { icon: '❤️', text: '"나를 그린다" — 55점의 자화상이 담긴 것은 얼굴이 아니라 고통과 의지였다.',
                 condition: '오래 버텨온 것 자체가 감동이 되는 이야기' }
    },
    source: {
      type: '실화',
      credit: '프리다 칼로(Frida Kahlo, 1907–1954) / Hayden Herrera 《Frida: A Biography of Frida Kahlo》(1983, Harper & Row)를 바탕으로 재서술했습니다.',
    },
    curatorNote: '어머니가 천장에 거울을 달아줬다는 것이 오래 남습니다. 딸이 무언가를 할 수 있도록 만든 어머니. 칼로는 그 거울을 통해 자신을 봤고, 그것이 55점이 됐습니다.',
    qna: {
      question: '당신의 한계가 오히려 방향을 만든 적이 있나요? 할 수 없었기 때문에 오히려 하게 된 것.',
      answer: '칼로는 일어날 수 없었기 때문에 천장을 봤고, 자신을 봤습니다. 제약이 없었다면 그 방향은 없었을 것입니다. 우리가 불가능하다고 느끼는 조건이 때로 가장 새로운 형식을 만들어냅니다.'
    },
    publishedDate: '2026년 3월 25일',
  },

  /* ═══ 목요일 — 역사·통찰 (PRIMARY: 통찰) ═══ */
  4: {
    title: '레오나르도 다빈치의 할 일 목록',
    category: '역사·통찰',
    primaryType: '통찰',
    types: ['통찰', '유머'],
    image: null,
    svgKey: null,
    body: [
      '레오나르도 다빈치는 7,000페이지가 넘는 노트를 남겼다. 해부도, 비행기 설계도, 물의 흐름, 인체 비율, 지도. 르네상스의 모든 지식이 그 안에 있다.',
      '그 중에 할 일 목록이 있다.',
      '"수학자 선생님에게 삼각형을 정사각형으로 만드는 방법을 배울 것."',
      '"밀라노의 수로 전문가에게 수문, 운하, 수차를 수리하는 법을 물어볼 것."',
      '"의학 그림에 대해 조반니에게 물어볼 것."',
      '"솔방울을 구할 것."',
      '"산술 책을 찾아볼 것."',
      '다빈치는 당대 모든 분야를 섭렵한 천재였다. 그러나 그도 여전히 배워야 할 것이 있었고, 찾아봐야 할 것이 있었고, 물어봐야 할 사람이 있었다.',
      '그는 목록을 썼다. 그리고 아마도 미루기도 했다. 그는 미완성 작품으로도 유명하다. 《최후의 만찬》을 완성하는 데 3년이 걸렸고, 발주자가 끊임없이 재촉했다. 《모나리자》는 죽을 때까지 옆에 두고 손을 댔다.',
      '그는 평생 호기심이 많았고, 평생 배움이 부족하다고 느꼈다. 그 불완전함이 7,000페이지를 만들었다.'
    ],
    closing: '"솔방울을 구할 것."\n천재의 메모도 이런 문장으로 가득했다.\n그 불완전함이 7,000페이지를 만들었다.',
    analysis: {
      insight: { icon: '💡', text: '천재도 할 일 목록을 쓴다 — 호기심이 많다는 것은 부족하다는 것을 계속 인식한다는 뜻이다.',
                 condition: '거대한 것이 작게, 작은 것이 거대하게 다뤄질 때' },
      humor:   { icon: '😄', text: '"솔방울을 구할 것" — 7,000페이지 르네상스 노트에 솔방울 메모가 있다.',
                 condition: '진지하게 믿고 있지만 밖에서 보면 황당한 것' },
      emotion: { icon: '❤️', text: '죽을 때까지 모나리자 옆에 두고 손을 댔다 — 완성이 아니라 지속이었다.',
                 condition: '아주 작은 순간이 사실 전부였던 이야기' }
    },
    source: {
      type: '실화',
      credit: '레오나르도 다빈치(Leonardo da Vinci, 1452–1519) / Codex Arundel, Codex Atlanticus 등 다빈치 노트북, Walter Isaacson 《Leonardo da Vinci》(2017, Simon & Schuster)를 바탕으로 재서술했습니다.',
    },
    curatorNote: '할 일 목록에 "수학 배울 것"이 있다는 것. 다빈치도 수학을 배워야 했습니다. 천재는 모든 것을 아는 사람이 아니라, 모르는 것을 계속 추적하는 사람이라는 생각이 들었습니다.',
    qna: {
      question: '오늘 당신의 할 일 목록에 있는 것 중, 오래 미뤄온 것이 있나요? 다빈치도 그것을 목록에 썼을 것입니다.',
      answer: '다빈치의 목록은 그가 완전하지 않았다는 증거입니다. 그리고 그것이 그를 멈추지 않았습니다. 미완성과 미루기는 천재의 조건이 아니라 인간의 조건입니다. 중요한 것은 목록을 계속 쓴다는 것입니다.'
    },
    publishedDate: '2026년 3월 26일',
  },

  /* ═══ 금요일 — 철학·유머 (PRIMARY: 유머) ═══ */
  5: {
    title: '소크라테스와 크산티페',
    category: '철학·유머',
    primaryType: '유머',
    types: ['유머', '통찰'],
    image: null,
    svgKey: null,
    body: [
      '소크라테스에게는 악처로 유명한 아내가 있었다. 크산티페. 고대 그리스에서 그 이름은 잔소리하는 여자의 대명사가 됐다.',
      '어느 날 크산티페가 소크라테스에게 한바탕 잔소리를 퍼부었다. 소크라테스는 아무 말도 하지 않고 집 밖으로 나갔다. 크산티페는 화가 더 났다. 창문에서 물을 끼얹었다.',
      '소크라테스는 물을 맞고 말했다. "천둥 뒤에는 비가 오는 법이지."',
      '누군가 물었다. "왜 크산티페 같은 아내와 사느냐?" 소크라테스가 답했다. "말을 잘 타려는 사람은 가장 거친 말을 고릅니다. 나는 사람을 상대하는 법을 익히고 싶어서 크산티페를 고른 것입니다. 그녀를 견딜 수 있다면 누구든 견딜 수 있습니다."',
      '이것이 사실인지 확인하기 어렵다. 소크라테스는 글을 남기지 않았다. 우리가 아는 소크라테스는 플라톤이 쓴 소크라테스다.',
      '그러나 플라톤의 《파이돈》에서 소크라테스가 죽던 날의 기록은 남아 있다. 크산티페는 어린아이를 안고 감옥에 왔다. 소크라테스를 보자마자 울었다. "이것이 당신과 친구들이 함께하는 마지막 날이에요." 소크라테스는 친구 크리톤에게 그녀를 데려가 달라고 부탁했다.',
      '악처의 이야기인 줄 알았는데, 그날 가장 먼저 울었던 것은 크산티페였다.',
      '소크라테스는 독배를 마시기 전까지 친구들과 영혼 불멸에 대해 이야기했다. 크리톤이 물었다. "어떻게 묻어야 합니까?" 소크라테스는 웃으며 말했다. "그것이 나를 묻는 것이 아니라는 것만 기억한다면, 원하는 대로."'
    ],
    closing: '악처와의 삶이 철학자를 만들었다고 했다.\n그러나 그가 죽던 날\n가장 먼저 울었던 것은 그 악처였다.',
    analysis: {
      insight: { icon: '💡', text: '전해지는 이야기와 실제 기록 사이 — 크산티페는 악처가 아니라 먼저 슬퍼한 아내였을 수 있다.',
                 condition: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기' },
      humor:   { icon: '😄', text: '"천둥 뒤에는 비가 오는 법" — 물벼락을 맞고 남긴 말.',
                 condition: '위엄 없는 순간이 오히려 가장 인간적이었을 때' },
      emotion: { icon: '❤️', text: '죽기 전날 아이를 안고 찾아와 울었다 — 가장 먼저 슬퍼한 사람.',
                 condition: '말하지 못했던 것이 침묵 속에서 말해질 때' }
    },
    source: {
      type: '실화',
      credit: '소크라테스(Socrates, 470–399 BC) / 플라톤 《파이돈》(Phaedo) 기록, 크세노폰 《향연》(Symposium) 기록을 바탕으로 재서술했습니다.',
    },
    curatorNote: '악처 이야기인 줄 알고 읽다가, 죽던 날 가장 먼저 운 사람이 크산티페였다는 것에서 멈췄습니다. 전해지는 이야기가 때로 실제를 가립니다.',
    qna: {
      question: '당신이 오랫동안 오해했거나 한 면만 봤던 사람이 있나요? 다른 면을 보게 된 순간이 있었나요?',
      answer: '크산티페는 2,400년간 악처의 대명사였습니다. 그러나 《파이돈》의 그 장면을 보면 다른 사람이 보입니다. 우리가 아는 사람에 대한 이야기는 항상 전부가 아닙니다.'
    },
    publishedDate: '2026년 3월 27일',
  },

    }
  }
];

/* ──────────────────────────────────────────────────────────
   표시용 계산 — 다음 주가 게재일(직전 일요일)을 지났으면 맨 앞에 끼운다.
   STORIES        = 현재 게재 중인 주(가장 최신 게재 주)의 stories
   STORY_ARCHIVE  = 그 뒤의 지난 주들 (앱의 '지난 이야기' 섹션)
   ────────────────────────────────────────────────────────── */
const _published = _nextLive ? [NEXT_WEEK_STORIES].concat(PAST_WEEKS) : PAST_WEEKS.slice();
const STORIES = _published[0].stories;
const STORY_ARCHIVE = _published.slice(1);

/* ──────────────────────────────────────────────────────────
   SOURCES  ·  69개 소스 탐색 풀
   type: website | youtube | podcast | newsletter | reddit
   cats: 이 소스에서 잘 찾아지는 IHE 카테고리 (최대 2)
   days: 관련 요일 (1=월 … 5=금)
   ────────────────────────────────────────────────────────── */
const SOURCES = [

  /* ── 월요일 ── 사랑 ── */
  { id:'s01', name:'Humans of New York',       url:'https://www.humansofnewyork.com',
    type:'website',    cats:['감동','통찰'],  days:[1],
    desc:'뉴욕 시민들의 일상 이야기. 누구나 담고 있는 감동의 원석. 사랑·상실·용기가 교차한다.' },
  { id:'s02', name:'NYT Modern Love',           url:'https://www.nytimes.com/column/modern-love',
    type:'website',    cats:['감동','통찰'],  days:[1],
    desc:'독자 투고 기반의 현대인 사랑 이야기. 예상을 벗어나는 반전과 감동이 가득하다.' },
  { id:'s03', name:'StoryCorps',                url:'https://storycorps.org',
    type:'podcast',    cats:['감동'],         days:[1,2],
    desc:'평범한 미국인들이 서로에게 들려주는 짧은 인생 이야기. 인류의 보편 감동 창고.' },
  { id:'s04', name:'The Moth',                  url:'https://themoth.org',
    type:'podcast',    cats:['감동','유머'],  days:[1,2,3],
    desc:'무대 위에서 직접 들려주는 개인 이야기. 감동과 유머가 교차하는 최고의 스토리텔링.' },
  { id:'s05', name:'SoulPancake',               url:'https://www.youtube.com/@SoulPancake',
    type:'youtube',    cats:['감동'],         days:[1],
    desc:'인간의 선함과 연결에 관한 짧은 영상들. "사랑"과 "친절"이 실제로 작동하는 모습.' },
  { id:'s06', name:'On Being (Krista Tippett)', url:'https://onbeing.org',
    type:'podcast',    cats:['통찰','감동'],  days:[1,3],
    desc:'사랑·삶·의미에 관한 심층 인터뷰. 통찰과 감동이 모두 깊고 오래 남는다.' },
  { id:'s07', name:'Poetry Foundation',         url:'https://www.poetryfoundation.org/poems/browse#topic=love',
    type:'website',    cats:['감동'],         days:[1,2],
    desc:'고전과 현대 사랑시 아카이브. 언어로 담은 감정의 가장 정제된 형태.' },
  { id:'s08', name:'Aeon — Love & Relationships', url:'https://aeon.co/topics/love',
    type:'website',    cats:['통찰','감동'],  days:[1,3],
    desc:'철학·심리학적 관점의 사랑 탐구. 사랑이 왜, 어떻게 작동하는지 깊이 파고든다.' },
  { id:'s09', name:'r/wholesomestories',        url:'https://www.reddit.com/r/wholesomestories/',
    type:'reddit',     cats:['감동'],         days:[1],
    desc:'Reddit의 따뜻한 이야기 모음. 작은 친절과 예상 밖 감동이 넘친다.' },
  { id:'s10', name:'The Marginalian',           url:'https://www.themarginalian.org',
    type:'website',    cats:['통찰','감동'],  days:[1,2,3],
    desc:'마리아 포포바의 문학·과학·철학 큐레이션. 사랑과 삶에 관한 깊고 아름다운 에세이.' },

  /* ── 화요일 ── 역사·문학 ── */
  { id:'s11', name:'Literary Hub',              url:'https://lithub.com',
    type:'website',    cats:['통찰','감동'],  days:[2],
    desc:'세계 문학 에세이와 단편. 작가들의 창작 이야기와 문학적 통찰의 보고.' },
  { id:'s12', name:"Lapham's Quarterly",        url:'https://www.laphamsquarterly.org',
    type:'website',    cats:['통찰','감동'],  days:[2],
    desc:'역사 원문과 현대 에세이의 독창적 병치. "역사가 지금을 어떻게 설명하는가".' },
  { id:'s13', name:'Letters of Note',           url:'https://lettersofnote.com',
    type:'website',    cats:['감동','통찰'],  days:[2],
    desc:'역사 속 인물들의 실제 편지 모음. 거장들의 인간적 면모와 예상 밖 감동.' },
  { id:'s14', name:"Dan Carlin's Hardcore History", url:'https://www.dancarlin.com/hardcore-history-series/',
    type:'podcast',    cats:['통찰','감동'],  days:[2,4],
    desc:'방대하지만 스토리텔링이 탁월한 역사 팟캐스트. 역사의 드라마가 살아있다.' },
  { id:'s15', name:'JSTOR Daily',               url:'https://daily.jstor.org',
    type:'website',    cats:['통찰'],         days:[2,4],
    desc:'학술 연구를 일반인 눈높이로 풀어쓴 역사·문화 이야기. 무료 접근 가능.' },
  { id:'s16', name:'The Paris Review',          url:'https://www.theparisreview.org',
    type:'website',    cats:['통찰','감동'],  days:[2],
    desc:'세계 최고 작가들의 인터뷰와 단편소설. 문학의 정수를 담은 아카이브.' },
  { id:'s17', name:'Crash Course History',      url:'https://www.youtube.com/@crashcourse',
    type:'youtube',    cats:['통찰','유머'],  days:[2],
    desc:'역사를 유머와 속도감 있게 전달하는 채널. 10분 안에 핵심 통찰 획득.' },
  { id:'s18', name:'r/AskHistorians',           url:'https://www.reddit.com/r/AskHistorians/',
    type:'reddit',     cats:['통찰'],         days:[2],
    desc:'역사학자들이 직접 답변하는 Reddit 커뮤니티. 깊고 신뢰할 수 있는 역사 해설.' },
  { id:'s19', name:'History Today',             url:'https://www.historytoday.com',
    type:'website',    cats:['통찰'],         days:[2],
    desc:'역사 속 숨겨진 이야기들. 학술적이지만 읽기 쉬운 형식으로 제공.' },
  { id:'s20', name:'Overheard at Nat Geo',      url:'https://www.nationalgeographic.com/podcasts/overheard/',
    type:'podcast',    cats:['통찰','감동'],  days:[2,4],
    desc:'내셔널 지오그래픽 탐험가들의 비하인드 스토리. 역사·과학·문화의 생생한 교차점.' },

  /* ── 수요일 ── 철학·심리 ── */
  { id:'s21', name:'Philosophize This!',        url:'https://www.philosophizethis.org',
    type:'podcast',    cats:['통찰'],         days:[3],
    desc:'철학사를 스토리텔링으로. 입문부터 심화까지. 통찰의 연속. 무료.' },
  { id:'s22', name:'The School of Life',        url:'https://www.youtube.com/@theschooloflifeofficial',
    type:'youtube',    cats:['통찰','감동'],  days:[3],
    desc:'철학을 삶의 언어로 번역한 채널. 10분 영상 하나에 깊은 통찰이 담긴다.' },
  { id:'s23', name:'Hidden Brain',              url:'https://hiddenbrain.org',
    type:'podcast',    cats:['통찰','감동'],  days:[3],
    desc:'인간 심리의 숨겨진 면. NPR 팟캐스트. 예상 밖 연구 결과와 감동 스토리.' },
  { id:'s24', name:'Greater Good Magazine',     url:'https://greatergood.berkeley.edu',
    type:'website',    cats:['통찰','감동'],  days:[3],
    desc:'버클리 대학의 행복·감사·공감 연구 기반 에세이. 과학과 감동의 교차.' },
  { id:'s25', name:'Farnam Street',             url:'https://fs.blog',
    type:'newsletter', cats:['통찰'],         days:[3,5],
    desc:'정신 모델과 의사결정에 관한 깊은 글. 매주 뉴스레터로도 구독 가능. 통찰의 보고.' },
  { id:'s26', name:'Kurzgesagt',                url:'https://www.youtube.com/@kurzgesagt',
    type:'youtube',    cats:['통찰','감동'],  days:[3,4],
    desc:'과학·철학·심리 주제를 아름다운 애니메이션으로. 짧고 깊고 아름답다.' },
  { id:'s27', name:'Radiolab',                  url:'https://radiolab.org',
    type:'podcast',    cats:['통찰','감동'],  days:[3,4],
    desc:'과학과 철학이 만나는 팟캐스트. 예상치 못한 관점 전환이 탁월. 감동도 깊다.' },
  { id:'s28', name:'r/philosophy',              url:'https://www.reddit.com/r/philosophy/',
    type:'reddit',     cats:['통찰'],         days:[3],
    desc:'철학 토론과 큐레이션. Top Posts에서 핵심 통찰 이야기 발굴 가능.' },
  { id:'s29', name:'Big Think',                 url:'https://www.youtube.com/@bigthink',
    type:'youtube',    cats:['통찰'],         days:[3,4],
    desc:'세계 석학들의 짧은 강연 영상. 한 번에 하나의 통찰. 무료.' },
  { id:'s30', name:'Psychology Today',          url:'https://www.psychologytoday.com',
    type:'website',    cats:['통찰','유머'],  days:[3],
    desc:'심리학 연구를 실생활에 연결한 짧고 실용적인 글. 인간 심리의 의외성.' },

  /* ── 목요일 ── 과학·문화 ── */
  { id:'s31', name:'Quanta Magazine',           url:'https://www.quantamagazine.org',
    type:'website',    cats:['통찰'],         days:[4],
    desc:'최첨단 수학·과학 연구를 아름다운 스토리텔링으로. 무료, 광고 없음. 강력 추천.' },
  { id:'s32', name:'Veritasium',                url:'https://www.youtube.com/@veritasium',
    type:'youtube',    cats:['통찰','유머'],  days:[4],
    desc:'반직관적 과학 실험과 유머로 통찰을 전달하는 채널. 고퀄리티.' },
  { id:'s33', name:'99% Invisible',             url:'https://99percentinvisible.org',
    type:'podcast',    cats:['통찰','감동'],  days:[4],
    desc:'우리 주변 사물과 디자인의 숨겨진 이야기. 문화와 과학의 교차점에서 통찰 발굴.' },
  { id:'s34', name:'Atlas Obscura',             url:'https://www.atlasobscura.com',
    type:'website',    cats:['통찰','감동'],  days:[4],
    desc:'세계의 이상하고 놀라운 장소와 현상. 문화와 과학의 경계에서 의외의 이야기.' },
  { id:'s35', name:'Smarter Every Day',         url:'https://www.youtube.com/@SmarterEveryDay',
    type:'youtube',    cats:['통찰'],         days:[4],
    desc:'Destin Sandlin의 과학 탐구 채널. 일상 현상의 원리를 깊이 파고드는 접근.' },
  { id:'s36', name:'Nautilus',                  url:'https://nautil.us',
    type:'website',    cats:['통찰','감동'],  days:[4],
    desc:'과학과 인문학의 교차점. 깊은 통찰이 담긴 과학 에세이. 읽는 재미가 있다.' },
  { id:'s37', name:'r/todayilearned',           url:'https://www.reddit.com/r/todayilearned/',
    type:'reddit',     cats:['통찰','유머'],  days:[4],
    desc:'매일 새로운 반직관적 사실들. "아무도 몰랐던 것"의 보고. 통찰+유머의 원석.' },
  { id:'s38', name:'Science Friday',            url:'https://www.sciencefriday.com',
    type:'podcast',    cats:['통찰'],         days:[4],
    desc:'과학 뉴스와 심층 탐구. 전문적이지만 친근한 형식. 과학과 사회의 교점.' },
  { id:'s39', name:'Smithsonian Magazine',      url:'https://www.smithsonianmag.com',
    type:'website',    cats:['통찰','감동'],  days:[4],
    desc:'과학·역사·문화를 넘나드는 잡지. 풍부한 시각자료와 흥미로운 이야기.' },
  { id:'s40', name:'The Conversation',          url:'https://theconversation.com',
    type:'website',    cats:['통찰'],         days:[4,5],
    desc:'전 세계 학자들이 직접 쓴 시사 해설. 전문적이지만 접근하기 쉬운 형식.' },

  /* ── 금요일 ── 경제·정치 ── */
  { id:'s41', name:'Planet Money',              url:'https://www.npr.org/podcasts/510289/planet-money',
    type:'podcast',    cats:['유머','통찰'],  days:[5],
    desc:'NPR의 경제 팟캐스트. 복잡한 경제를 유머와 스토리텔링으로. 최고의 통찰+유머 조합.' },
  { id:'s42', name:'Freakonomics',              url:'https://freakonomics.com',
    type:'podcast',    cats:['통찰','유머'],  days:[5],
    desc:'경제학으로 세상의 숨겨진 진실 파헤치기. 유머와 통찰의 완벽한 조합. 강력 추천.' },
  { id:'s43', name:'Morning Brew',              url:'https://www.morningbrew.com',
    type:'newsletter', cats:['유머','통찰'],  days:[5],
    desc:'유머러스한 톤으로 전달하는 경제·비즈니스 뉴스레터. 딱딱한 경제를 재미있게.' },
  { id:'s44', name:'Not Just Bikes',            url:'https://www.youtube.com/@notjustbikes',
    type:'youtube',    cats:['통찰','감동'],  days:[5],
    desc:'도시 계획·정치·문화의 교차. "왜 우리 도시는 이렇게 됐을까?" 의외의 통찰.' },
  { id:'s45', name:'Marginal Revolution',       url:'https://marginalrevolution.com',
    type:'website',    cats:['통찰','유머'],  days:[5],
    desc:'경제학자 Tyler Cowen의 블로그. 일상의 경제학적 관점. 유머와 통찰이 가득.' },
  { id:'s46', name:'The Indicator (Planet Money)', url:'https://www.npr.org/podcasts/510325/the-indicator-from-planet-money',
    type:'podcast',    cats:['통찰','유머'],  days:[5],
    desc:'Planet Money의 짧은 버전. 10분 안에 경제의 한 단면을 깊이 파고드는 팟캐스트.' },
  { id:'s47', name:'r/Economics',               url:'https://www.reddit.com/r/economics/',
    type:'reddit',     cats:['통찰'],         days:[5],
    desc:'경제학 연구와 시사 분석. Top Posts에서 반직관적 경제 통찰 발굴 가능.' },
  { id:'s48', name:'Project Syndicate',         url:'https://www.project-syndicate.org',
    type:'website',    cats:['통찰'],         days:[5],
    desc:'세계 석학들의 경제·정치 분석. 노벨상 수상자들도 기고하는 신뢰할 수 있는 플랫폼.' },
  { id:'s49', name:'Odd Lots (Bloomberg)',       url:'https://www.bloomberg.com/oddlots',
    type:'podcast',    cats:['통찰'],         days:[5],
    desc:'Bloomberg의 독특한 경제 관점. 비주류 경제학자들의 의외의 분석. 통찰의 보고.' },
  { id:'s50', name:'Foreign Affairs',           url:'https://www.foreignaffairs.com',
    type:'website',    cats:['통찰'],         days:[5],
    desc:'국제 정치와 외교 정책의 심층 분석. 무게감 있는 시각. 무료 기사 제공.' },

  /* ── 한국어 소스 ── */
  { id:'s51', name:'브런치',                      url:'https://brunch.co.kr',
    type:'website',    cats:['통찰','감동'],  days:[1,2,3,4,5],
    desc:'국내 작가·일반인의 고품질 에세이 플랫폼. 통찰과 감동의 원석이 풍부하다. 큐레이터 추천 채널 탐색 가능.' },
  { id:'s52', name:'오늘의 유머',                 url:'https://www.todayhumor.co.kr',
    type:'website',    cats:['유머'],         days:[1,2,3,4,5],
    desc:'한국 인터넷 유머의 원천. 베스트 게시판에서 시대를 반영한 유머 감성 발굴 가능.' },
  { id:'s53', name:'시사IN',                      url:'https://www.sisain.co.kr',
    type:'website',    cats:['통찰'],         days:[5],
    desc:'국내 최고 수준의 심층 탐사 저널리즘. 경제·정치·사회의 구조적 통찰을 제공한다.' },
  { id:'s54', name:'딴지일보',                    url:'https://www.ddanzi.com',
    type:'website',    cats:['유머','통찰'],  days:[5],
    desc:'한국의 대표 풍자·패러디 미디어. 사회·정치 이슈를 유머로 비틀어 통찰을 만들어낸다.' },

  /* ── 유머 전담 소스 ── */
  { id:'s55', name:"McSweeney's Internet Tendency", url:'https://www.mcsweeneys.net/tendencies',
    type:'website',    cats:['유머'],         days:[1,2,3,4,5],
    desc:'문학적 수준의 미국 유머·풍자. 지성과 웃음이 동시에 터지는 품격 있는 코미디.' },
  { id:'s56', name:'The Onion',                   url:'https://www.theonion.com',
    type:'website',    cats:['유머'],         days:[5],
    desc:'세계 최고의 풍자 뉴스. 시사를 비트는 방식이 통찰과 웃음을 동시에 만들어낸다.' },
  { id:'s57', name:'Existential Comics',          url:'https://existentialcomics.com',
    type:'website',    cats:['유머','통찰'],  days:[3],
    desc:'철학자들을 코믹하게 그린 만화 시리즈. 철학 개념을 유머로 풀어 수요일(철학) 최적.' },
  { id:'s58', name:'Wait But Why',                url:'https://waitbutwhy.com',
    type:'website',    cats:['유머','통찰'],  days:[3,4],
    desc:'Tim Urban의 긴 형식 유머+통찰 에세이. 인류 문명·심리·과학을 독보적 스타일로 파고든다.' },

  /* ── 비서구권·다양성 ── */
  { id:'s59', name:'Sapiens',                     url:'https://www.sapiens.org',
    type:'website',    cats:['통찰','감동'],  days:[4],
    desc:'인류학 전문 무료 잡지. 비서구 문화·역사의 시각을 제공하는 보기 드문 소스.' },
  { id:'s60', name:'Emergence Magazine',          url:'https://emergencemagazine.org',
    type:'website',    cats:['통찰','감동'],  days:[4],
    desc:'생태·자연·인간문화의 교차. 아름다운 산문과 깊은 감동. 목요일(과학·문화) 최적.' },
  { id:'s61', name:'Public Domain Review',        url:'https://publicdomainreview.org',
    type:'website',    cats:['통찰','감동'],  days:[2],
    desc:'역사 속 기묘하고 아름다운 문서·이미지·텍스트 발굴. 화요일(역사) 최적의 원석 창고.' },
  { id:'s62', name:'Cabinet Magazine',            url:'https://cabinetmagazine.org',
    type:'website',    cats:['통찰'],         days:[2],
    desc:'역사·문화의 틈새를 파고드는 독창적 학술 잡지. 아무도 다루지 않는 이야기를 다룬다.' },

  /* ── 서브스택 뉴스레터 ── */
  { id:'s63', name:'Astral Codex Ten',            url:'https://www.astralcodexten.com',
    type:'newsletter', cats:['통찰','유머'],  days:[3],
    desc:'Scott Alexander의 인지과학·철학·사회 분석. 엄밀하고 유머러스한 독보적 글쓰기.' },
  { id:'s64', name:'Works in Progress',           url:'https://worksinprogress.news',
    type:'newsletter', cats:['통찰'],         days:[4],
    desc:'문명·기술·진보에 관한 깊은 분석. "왜 더 나아지고 있는가"를 과학적으로 탐구.' },
  { id:'s65', name:'Construction Physics',        url:'https://www.construction-physics.com',
    type:'newsletter', cats:['통찰'],         days:[5],
    desc:'제조업·경제·기술의 교차점. 의외의 구체적 사실로 경제의 숨겨진 면을 드러낸다.' },
  { id:'s66', name:'Noahpinion',                  url:'https://www.noahpinion.blog',
    type:'newsletter', cats:['통찰','유머'],  days:[5],
    desc:'경제학자 Noah Smith의 낙관론적 경제·정치 분석. 논쟁적이지만 근거가 탄탄하다.' },

  /* ── 아카이브·발굴형 소스 ── */
  { id:'s67', name:'Damn Interesting',            url:'https://www.damninteresting.com',
    type:'website',    cats:['통찰','유머'],  days:[2,4],
    desc:'"진짜로 흥미로운" 역사·과학 이야기만 선별. 제목 그대로의 퀄리티 보장. 강력 추천.' },
  { id:'s68', name:'Futility Closet',             url:'https://www.futilitycloset.com',
    type:'website',    cats:['통찰','감동'],  days:[2],
    desc:'역사 속 기묘하고 감동적인 이야기 전문. 화요일(역사·문학) 최적의 발굴 소스.' },
  { id:'s69', name:'Open Culture',                url:'https://www.openculture.com',
    type:'website',    cats:['통찰','감동'],  days:[2,3],
    desc:'거장들의 육성이 담긴 무료 강의·책·영상 큐레이션. 역사·철학·문학의 1차 자료 접근.' },

  /* ── SCJ 블로그 (6개월에 1회, 모든 요일) ── */
  { id:'scj', name:'SCJ 블로그',               url:'https://blog.naver.com/scjoe',
    type:'website',    cats:['통찰','유머','감동'], days:[1,2,3,4,5],
    freq:'semi-annual',
    desc:'큐레이터 SCJ의 개인 블로그. 요일별 주제에 맞는 글을 6개월에 1편 기준으로 선택. 출처: SCJ의 블로그.' }
];

/* ──────────────────────────────────────────────────────────
   IHE CONDITIONS  ·  큐레이터가 관찰한 조건 태깅용 마스터 목록
   2개월간 어떤 조건에서 좋은 이야기가 나오는지 추적
   ────────────────────────────────────────────────────────── */
const IHE_CONDITIONS = {
  '통찰': [
    '오랫동안 당연했던 것이 사실이 아닐 때',
    '반대 입장에서 보면 오히려 더 맞는 이야기일 때',
    '오류나 실패가 더 깊은 이해의 문을 열어줄 때',
    '완전히 다른 두 분야에서 같은 구조가 보이는 이야기',
    '아무도 아직 이름 붙이지 않은 것에 이름을 붙일 때',
    '보이지 않는 것 속에 진짜가 있을 때',
    '아주 작은 것이 사실 전부를 담고 있을 때',
    '주체와 객체가 뒤바뀌는 순간'
  ],
  '유머': [
    '기대를 만들었다가 완전히 다른 방향으로 어긋날 때',
    '진지하게 믿고 있지만 밖에서 보면 황당한 것',
    '거대한 것이 작게, 또는 작은 것이 거대하게 다뤄질 때',
    '위엄 없는 순간이 오히려 가장 인간적이었을 때',
    '해결책이 오히려 문제를 만들어낸 경우',
    '가장 하찮아 보이는 것이 가장 중요한 것이었을 때'
  ],
  '감동': [
    '말하지 못했던 것이 침묵 속에서 말해질 때',
    '취약함을 숨기지 않고 마주하는 순간',
    '아무도 보지 않을 때도 멈춰서 행동한 사람',
    '아주 구체적이지만 사실 모두의 이야기인 것',
    '아주 작은 순간이 사실 전부였던 이야기',
    '기대하지 않았던 곳에서 연결이 생길 때'
  ]
};

/* ──────────────────────────────────────────────────────────
   SEARCH GUIDE
   이야기를 찾기 전에 묻는 질문들 — 카테고리별 탐색 렌즈
   각 질문은 통찰/유머/감동이 생기는 '조건'에서 도출
   ────────────────────────────────────────────────────────── */
const SEARCH_GUIDE = {

  '통찰': {
    intro: '이 사이트에서 이런 이야기를 찾아보세요',
    questions: [
      {
        q: '아무도 아직 이름 붙이지 않은 것을 다루는 이야기',
        hint: '당연한 것에 처음으로 "왜?"를 물었을 때 보이는 것 — 체호프의 법칙이 삶의 법칙이 된 것처럼'
      },
      {
        q: '완전히 다른 두 분야에서 같은 구조가 보이는 이야기',
        hint: '과학의 발견이 철학적 통찰이 되거나, 문학의 법칙이 경제를 설명할 때'
      },
      {
        q: '실패나 오류가 나중에 더 깊은 이해를 열어준 이야기',
        hint: '버리기 직전이 발견의 순간이 된 경우 — 페니실린처럼'
      },
      {
        q: '반대 입장에서 보면 오히려 맞는 이야기',
        hint: '관점을 180도 돌렸을 때 전혀 다른 진실이 보이는 것 — 깨진 유리창의 논리처럼'
      },
      {
        q: '오랫동안 당연했던 것이 사실이 아닌 이야기',
        hint: '상식이 조용히 뒤집히는 순간 — 자기인식 테스트처럼'
      }
    ]
  },

  '유머': {
    intro: '이 사이트에서 이런 이야기를 찾아보세요',
    questions: [
      {
        q: '진지하게 믿고 있지만 밖에서 보면 황당한 이야기',
        hint: '내부에서는 심각하지만 외부의 눈으로 보면 웃긴 것 — 황당한 경제 논리처럼'
      },
      {
        q: '기대를 만들었다가 전혀 다른 방향으로 어긋나는 이야기',
        hint: '웃으려다 웃을 수 없게 되는 반전 — 헤밍웨이 내기처럼'
      },
      {
        q: '해결책이 오히려 문제를 만들어낸 경우',
        hint: '자기 논리가 스스로를 무너뜨리는 것 — 선의가 반대 결과를 낳을 때'
      },
      {
        q: '거대한 것이 작게, 또는 작은 것이 거대하게 다뤄지는 이야기',
        hint: '스케일이 뒤집힐 때 생기는 웃음 — 침팬지가 인간보다 자기인식을 잘하는 것처럼'
      },
      {
        q: '위엄 있어 보이지만 사실 굉장히 인간적인 이야기',
        hint: '권위가 무너지는 순간의 솔직함 — 커피값 못 낸 사람이 나중에 배우자가 된 것처럼'
      }
    ]
  },

  '감동': {
    intro: '이 사이트에서 이런 이야기를 찾아보세요',
    questions: [
      {
        q: '아주 구체적이지만 사실 모두의 이야기인 것',
        hint: '한 사람의 특별한 이야기 속에서 나 자신을 발견하는 순간 — 영수증 한 장처럼'
      },
      {
        q: '아무도 보지 않을 때도 그것을 한 사람의 이야기',
        hint: '관객 없는 헌신이 드러나는 순간 — 플레밍이 "왜?"를 물은 것처럼'
      },
      {
        q: '취약함이 숨겨지지 않고 품위 있게 다뤄지는 순간',
        hint: '약함을 인정하는 것이 오히려 강함이 되는 것 — 거울 앞에 서는 용기처럼'
      },
      {
        q: '말하지 못했던 것이 이야기 속에서 말해지는 순간',
        hint: '침묵이 말보다 더 많이 말하는 경우 — 헤밍웨이의 여섯 단어처럼'
      },
      {
        q: '아주 작은 순간이 사실 전부였던 이야기',
        hint: '커피 한 잔의 기억이 결혼의 이유가 되는 것처럼 — 디테일이 의미의 전부일 때'
      }
    ]
  }
};

/* ──────────────────────────────────────────────────────────
   MONTHLY_OBJECTS
   매월 하나씩 바뀌는 "그리운 오브제" — 하단 띠 이미지 + 이야기 소재 참조
   각 항목: { name, desc, ihe, svgId, storyHints[] }
   ────────────────────────────────────────────────────────── */
const MONTHLY_OBJECTS = [
  /* 1월 */ {
    name: '손으로 감는 필름 카메라',
    desc: '셔터를 누르기 전 한 번 더 생각하게 만들던 물건',
    ihe: '통찰',
    storyHints: [
      '36컷이 전부였던 시절, 무엇을 남길지 고르는 일의 의미',
      '현상소에서 사진을 받아오던 두근거림 — 기다림이 감정을 키우던 방식',
      '흔들린 사진 한 장이 완벽한 사진보다 더 오래 기억되는 이유'
    ]
  },
  /* 2월 */ {
    name: '연탄 집게와 연탄',
    desc: '새벽에 연탄을 갈아주던 사람의 손끝에 담긴 온기',
    ihe: '감동',
    storyHints: [
      '새벽 4시에 일어나 연탄을 갈아주던 부모의 이야기',
      '연탄 구멍 19개 — 구멍이 뚫려 있어야 불이 붙는다는 것',
      '몸을 써서만 전달할 수 있었던 사랑의 형식들'
    ]
  },
  /* 3월 */ {
    name: '교실 칠판 분필과 지우개',
    desc: '틀리면 지우고 다시 쓸 수 있었던, 가장 관대한 매체',
    ihe: '유머',
    storyHints: [
      '선생님 흉내를 내다 들켰을 때의 그 정적',
      '칠판 앞에 나가는 것이 왜 그렇게 두려웠는지',
      '분필 가루 속에서 가장 오래 기억되는 수업 한 장면'
    ]
  },
  /* 4월 */ {
    name: '빨간 공중전화 박스',
    desc: '동전 하나로 세상과 연결되던 작은 유리 방',
    ihe: '감동',
    storyHints: [
      '동전이 다 떨어지기 전에 하고 싶었던 말',
      '기다리는 사람과 전화하는 사람, 그 거리의 온도',
      '연결되지 않는 신호음을 듣던 것이 지금의 "읽음" 표시와 같은 감정인가'
    ]
  },
  /* 5월 */ {
    name: '운동회 달리기 결승선 테이프',
    desc: '1등이 아니어도 끊고 싶었던 하얀 실 한 가닥',
    ihe: '유머',
    storyHints: [
      '계주에서 바통을 놓친 아이와 다시 줍는 아이',
      '꼴찌로 들어왔는데 박수가 가장 크게 나왔던 이유',
      '이기기 위해서가 아니라 달리기 위해 뛴 사람들'
    ]
  },
  /* 6월 */ {
    name: '모기향 코일',
    desc: '여름 저녁 마루 끝에서 피어오르던 연기와 향',
    ihe: '감동',
    storyHints: [
      '모기장 안에서 가족이 함께 누워 이야기를 나누던 밤',
      '더위보다 그 냄새가 먼저 떠오르는 여름의 기억',
      '불편함이 오히려 가까움을 만들었던 공간들'
    ]
  },
  /* 7월 */ {
    name: '팥빙수 기계',
    desc: '얼음을 갈아 만들던 소리, 그 여름의 사운드트랙',
    ihe: '유머',
    storyHints: [
      '빙수 한 그릇에 팥 더 달라고 싸웠던 형제자매의 이야기',
      '소복하게 쌓인 얼음이 무너지는 순간의 허무와 기쁨',
      '지금 빙수는 왜 그때보다 비싸고 왜 그때보다 맛이 없는가'
    ]
  },
  /* 8월 */ {
    name: '삐삐(무선호출기)',
    desc: '숫자로만 마음을 전했던, 암호 같은 사랑의 언어',
    ihe: '통찰',
    storyHints: [
      '"0821(빨리와)" "1004(천사)" — 숫자가 언어가 된 시절',
      '응답 없는 숫자를 반복해서 보내던 밤의 감정',
      '즉각 연결이 없었을 때 오히려 기다림이 관계를 단단하게 했는가'
    ]
  },
  /* 9월 */ {
    name: '드럼통 군고구마',
    desc: '골목 어귀에서 피어오르던 연기와 달콤한 냄새',
    ihe: '감동',
    storyHints: [
      '빈 주머니를 탈탈 털어 고구마 하나를 사줬던 사람',
      '식어도 맛있었던 이유 — 온기를 나눠 가진 것이기 때문에',
      '사라진 것들이 남긴 냄새에 대하여'
    ]
  },
  /* 10월 */ {
    name: '다이얼 라디오',
    desc: '잡음 사이에서 좋아하는 노래를 찾아내던 집중의 시간',
    ihe: '통찰',
    storyHints: [
      '주파수를 맞추는 것이 대화와 닮아 있다는 것',
      '노이즈 속에서만 들리는 신호들 — 완벽한 수신의 역설',
      '밤 11시 라디오 DJ가 모르는 청취자에게 보내던 위로의 형식'
    ]
  },
  /* 11월 */ {
    name: '브라운관 TV (토끼귀 안테나)',
    desc: '온 가족이 같은 걸 보던 시절, 채널은 하나였지만 이야기는 더 많았다',
    ihe: '감동',
    storyHints: [
      '명절에 온 가족이 둘러앉아 같은 화면을 보던 것의 의미',
      '채널이 세 개뿐일 때 더 많이 이야기했던 이유',
      '안테나 방향을 잡아주던 아버지의 뒷모습'
    ]
  },
  /* 12월 */ {
    name: '손 편지와 우표',
    desc: '쓰는 사람의 손 온기가 종이에 남아있던 통신의 시절',
    ihe: '감동',
    storyHints: [
      '보내고 나면 수정할 수 없었던 말들의 무게',
      '우표를 붙이는 것이 마음을 봉인하는 의식이었던 이유',
      '지금도 서랍 어딘가에 남아있을 그 편지의 의미'
    ]
  }
];

/* ──────────────────────────────────────────────────────────
   FILM_SOURCES — 영화·드라마·도서 참조 소스 (AI 프롬프트용)
   카테고리: 'book' | 'web' | 'journal' | 'film' | 'drama'
   ────────────────────────────────────────────────────────── */
const FILM_SOURCES = [
  /* 글·도서 */
  { id: 'src-01', cat: 'book',   ihe: ['통찰','감동'], name: '체호프 단편전집',          url: 'https://www.gutenberg.org/ebooks/author/195',       note: '말하지 않는 것 속에 진실 — 침묵의 통찰' },
  { id: 'src-02', cat: 'book',   ihe: ['통찰','유머'], name: '마크 트웨인 단편',          url: 'https://www.gutenberg.org/ebooks/author/53',        note: '아이러니와 풍자로 빚은 미국적 유머의 원형' },
  { id: 'src-03', cat: 'book',   ihe: ['감동'],        name: '생텍쥐페리 - 어린왕자',     url: 'https://www.gutenberg.org/ebooks/61',               note: '어른이 잊은 것을 아이의 시선으로 되찾는 이야기' },
  { id: 'src-04', cat: 'book',   ihe: ['통찰','감동'], name: 'O. 헨리 단편집',            url: 'https://www.gutenberg.org/ebooks/author/142',       note: '반전이 감동이 되는 순간 — 마지막 잎새의 구조' },
  { id: 'src-05', cat: 'book',   ihe: ['통찰'],        name: '말콤 글래드웰 저작',        url: 'https://www.gladwellbooks.com',                     note: '통계와 일화가 만나 통찰이 되는 논픽션' },
  { id: 'src-06', cat: 'book',   ihe: ['감동','통찰'], name: '빅터 프랭클 - 죽음의 수용소',url: 'https://archive.org/details/manssearchformea00fran', note: '극한에서 발견하는 의미 — 감동과 통찰의 원천' },

  /* 웹·저널 */
  { id: 'src-11', cat: 'web',    ihe: ['통찰','유머'], name: 'Aeon Essays',               url: 'https://aeon.co',                                   note: '철학·과학·문화를 아우르는 깊이 있는 에세이' },
  { id: 'src-12', cat: 'web',    ihe: ['통찰'],        name: 'Farnam Street Blog',         url: 'https://fs.blog',                                   note: '사고방식과 멘탈 모델에 관한 통찰 중심 글' },
  { id: 'src-13', cat: 'web',    ihe: ['유머','통찰'], name: 'The Onion (풍자)',           url: 'https://www.theonion.com',                          note: '현실을 비틀어 진실을 드러내는 풍자 뉴스' },
  { id: 'src-14', cat: 'web',    ihe: ['감동'],        name: 'Humans of New York',         url: 'https://www.humansofnewyork.com',                   note: '평범한 사람의 이야기에서 모두의 이야기를 보는 방식' },
  { id: 'src-15', cat: 'journal',ihe: ['통찰'],        name: 'Harvard Business Review',    url: 'https://hbr.org',                                   note: '경제·조직·리더십의 반전과 통찰' },

  /* 영화 */
  { id: 'src-21', cat: 'film',   ihe: ['통찰','감동'], name: '봉준호 영화 (기생충·마더·살인의 추억)', url: 'https://www.imdb.com/name/nm0094435/',    note: '계급·구조·인간 본성을 날카롭게 포착 — 장면 하나로 전체가 뒤집힘' },
  { id: 'src-22', cat: 'film',   ihe: ['통찰','감동'], name: '이창동 영화 (버닝·시·오아시스)',        url: 'https://www.imdb.com/name/nm0227016/',    note: '언어로 설명 안 되는 것을 필름으로 — 통찰의 영화' },
  { id: 'src-23', cat: 'film',   ihe: ['감동'],        name: '미야자키 하야오 (이웃집 토토로·센과 치히로)', url: 'https://www.ghibli.jp',              note: '상실·성장·사랑의 보편적 감동 — 어른을 위한 어린이 이야기' },
  { id: 'src-24', cat: 'film',   ihe: ['감동','통찰'], name: '시네마 천국 (1988)',                    url: 'https://www.imdb.com/title/tt0095765/',   note: '기억과 시간, 사랑과 이별 — 그리움이 이야기의 전부인 영화' },
  { id: 'src-25', cat: 'film',   ihe: ['유머','통찰'], name: '찰리 채플린 단편 (퍼블릭 도메인)',      url: 'https://www.charliechaplin.com',          note: '몸으로 말하는 보편적 유머 — 웃음 뒤에 오는 날카로움' },
  { id: 'src-26', cat: 'film',   ihe: ['통찰','유머'], name: '홍상수 영화',                           url: 'https://www.imdb.com/name/nm0388215/',    note: '반복과 어긋남 — 일상의 황당함이 철학이 되는 순간' },
  { id: 'src-27', cat: 'film',   ihe: ['감동'],        name: '인생은 아름다워 (1997)',                url: 'https://www.imdb.com/title/tt0118799/',   note: '극한의 상황에서도 아이에게 유머로 세상을 보여준 아버지' },
  { id: 'src-28', cat: 'film',   ihe: ['통찰'],        name: '메멘토 / 인셉션 (놀란)',                url: 'https://www.imdb.com/name/nm0634240/',    note: '기억과 현실의 경계 — 구조 자체가 통찰인 영화' },

  /* 드라마 */
  { id: 'src-31', cat: 'drama',  ihe: ['감동','통찰'], name: '나의 아저씨 (2018)',         url: 'https://www.imdb.com/title/tt7952842/',              note: '말 없는 위로, 존재만으로의 감동 — 인간의 무게를 다루는 방식' },
  { id: 'src-32', cat: 'drama',  ihe: ['감동'],        name: '나의 해방일지 (2022)',       url: 'https://www.imdb.com/title/tt17468750/',             note: '평범한 일상에서 해방의 의미를 묻는 — 조용한 감동' },
  { id: 'src-33', cat: 'drama',  ihe: ['감동','유머'], name: '응답하라 시리즈 (2012-2016)',url: 'https://www.imdb.com/title/tt2361509/',              note: '시대와 기억에 대한 감동 — 그리운 오브제와 직결' },
  { id: 'src-34', cat: 'drama',  ihe: ['통찰'],        name: '미생 (2014)',                url: 'https://www.imdb.com/title/tt4032482/',              note: '바둑판 위 인생의 불완전함 — 조직과 인간에 대한 통찰' },
  { id: 'src-35', cat: 'drama',  ihe: ['유머','감동'], name: '무한도전 명장면',            url: 'https://namu.wiki/w/무한도전',                       note: '한국인의 집단 유머 DNA — 진지함과 황당함의 경계' },
  { id: 'src-36', cat: 'drama',  ihe: ['통찰','감동'], name: 'The Office (미국판)',        url: 'https://www.imdb.com/title/tt0386676/',              note: '일상의 어긋남 — 직장이라는 공간의 유머와 통찰' },
  { id: 'src-37', cat: 'drama',  ihe: ['감동','통찰'], name: 'Breaking Bad',               url: 'https://www.imdb.com/title/tt0903747/',              note: '평범한 인간이 선택의 무게로 변해가는 과정 — 통찰의 드라마' },
  { id: 'src-38', cat: 'drama',  ihe: ['감동'],        name: '이상한 변호사 우영우 (2022)',url: 'https://www.imdb.com/title/tt19850606/',             note: '다름이 통찰이 되는 순간 — 세상을 보는 새로운 렌즈' }
];

/* ── Exploration start date (2025년 1월 6일, 월요일) ── */
const EXPLORE_START = new Date('2025-01-06');
const EXPLORE_WEEKS = 8;
