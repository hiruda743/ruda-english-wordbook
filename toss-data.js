/* 토익스피킹(토스) 학습·모의고사 데이터
   문항 구성: 1–2 지문 읽기 / 3–4 사진 묘사 / 5–7 질문 답하기 / 8–10 정보 보고 답하기 / 11 의견 말하기
   모든 지문·질문·모범 답안은 연습용으로 직접 작성했습니다. */
window.TOSS_DATA = (() => {

/* ---------- 사진 (SVG로 직접 그림) ---------- */
const SK = '#f1c7a5', SK2 = '#d9a27c', HAIR = '#3b2a20';
function person(x, y, o = {}) {
  // y = 발바닥(서 있을 때) 또는 엉덩이(앉았을 때) 위치
  const c = o.shirt || '#6b8fd6', p = o.pants || '#3d4a66', sk = o.skin || SK, h = o.hair || HAIR;
  const sit = o.sit, top = sit ? y - 52 : y - 86;
  let s = '';
  if (!sit) s += `<rect x="${x - 10}" y="${y - 40}" width="8" height="40" rx="3" fill="${p}"/><rect x="${x + 2}" y="${y - 40}" width="8" height="40" rx="3" fill="${p}"/>`;
  else s += `<rect x="${x - 12}" y="${y - 8}" width="30" height="9" rx="4" fill="${p}"/><rect x="${x + 12}" y="${y - 4}" width="8" height="30" rx="3" fill="${p}"/>`;
  if (o.skirt && !sit) s += `<path d="M${x - 14} ${y - 44}h28l4 22h-36z" fill="${o.skirt}"/>`;
  s += `<rect x="${x - 13}" y="${top + 24}" width="26" height="${sit ? 30 : 40}" rx="9" fill="${c}"/>`;
  if (o.apron) s += `<rect x="${x - 9}" y="${top + 34}" width="18" height="${sit ? 20 : 30}" rx="3" fill="${o.apron}"/>`;
  // 팔
  const arm = (ax, tx, ty) => `<path d="M${ax} ${top + 30} L${tx} ${ty}" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="${tx}" cy="${ty}" r="4" fill="${sk}"/>`;
  const L = o.left || [x - 18, top + 58], R = o.right || [x + 18, top + 58];
  s += arm(x - 11, L[0], L[1]) + arm(x + 11, R[0], R[1]);
  // 머리
  s += `<circle cx="${x}" cy="${top + 11}" r="12" fill="${sk}"/>`;
  if (o.long) s += `<path d="M${x - 13} ${top + 12}a13 13 0 0 1 26 0v16h-6v-12h-14v12h-6z" fill="${h}"/>`;
  else s += `<path d="M${x - 12} ${top + 9}a12 12 0 0 1 24 0q-6-5-12-3q-7-3-12 3z" fill="${h}"/>`;
  if (o.cap) s += `<path d="M${x - 12} ${top + 6}a12 10 0 0 1 24 0z" fill="${o.cap}"/><rect x="${x}" y="${top + 4}" width="16" height="4" rx="2" fill="${o.cap}"/>`;
  if (o.glasses) s += `<path d="M${x - 8} ${top + 11}h6M${x + 2} ${top + 11}h6" stroke="#222" stroke-width="2"/>`;
  return s;
}
const svg = (inner, label) => `<svg viewBox="0 0 400 260" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const tree = (x, y, s = 1) => `<rect x="${x - 5 * s}" y="${y - 50 * s}" width="${10 * s}" height="${50 * s}" fill="#8a5a3b"/><circle cx="${x}" cy="${y - 70 * s}" r="${30 * s}" fill="#5aa469"/><circle cx="${x - 20 * s}" cy="${y - 55 * s}" r="${20 * s}" fill="#4e9a5e"/><circle cx="${x + 20 * s}" cy="${y - 55 * s}" r="${20 * s}" fill="#66b376"/>`;

const PICS = {
  office: svg(`
    <rect width="400" height="260" fill="#eef1f6"/><rect y="205" width="400" height="55" fill="#d8cfc2"/>
    <rect x="250" y="24" width="124" height="96" rx="4" fill="#fff"/><rect x="256" y="30" width="54" height="84" fill="#bfe0f7"/><rect x="314" y="30" width="54" height="84" fill="#bfe0f7"/>
    <rect x="26" y="34" width="116" height="76" rx="4" fill="#fff" stroke="#9aa3b5" stroke-width="3"/>
    <path d="M40 96 L62 78 L82 86 L104 60 L126 66" stroke="#e5534b" stroke-width="3" fill="none"/><rect x="40" y="44" width="50" height="6" rx="3" fill="#9aa3b5"/>
    ${person(108, 205, { shirt: '#c86b98', long: 1, skirt: '#4a4a6a', pants: '#4a4a6a', left: [74, 92], right: [124, 150] })}
    ${person(206, 172, { sit: 1, shirt: '#5c84cf', left: [190, 166], right: [222, 166], glasses: 1 })}
    ${person(296, 172, { sit: 1, shirt: '#e3a33b', long: 1, hair: '#6b3e1f', left: [282, 164], right: [304, 160] })}
    <rect x="70" y="170" width="270" height="14" rx="4" fill="#9c6b46"/><rect x="84" y="184" width="10" height="24" fill="#7d5536"/><rect x="316" y="184" width="10" height="24" fill="#7d5536"/>
    <path d="M188 170 l5-18 h26 l-3 18z" fill="#2e3441"/><rect x="180" y="166" width="48" height="5" rx="2" fill="#555c6b"/>
    <rect x="290" y="158" width="24" height="13" rx="2" fill="#fffbe8" stroke="#bbb"/><path d="M306 150 l8 12" stroke="#333" stroke-width="2"/>
    <rect x="140" y="160" width="12" height="10" rx="2" fill="#fff"/><rect x="246" y="158" width="10" height="12" rx="2" fill="#d6eaf8"/>`, '사무실에서 세 사람이 회의하는 사진'),

  park: svg(`
    <rect width="400" height="260" fill="#cfe9fb"/><circle cx="340" cy="44" r="22" fill="#ffd45c"/>
    <rect y="150" width="400" height="110" fill="#9bd38a"/><path d="M150 260 C190 200 230 180 400 165 V200 C260 205 230 225 220 260z" fill="#e9dcc0"/>
    ${tree(60, 160, 1.1)}${tree(160, 150, .8)}${tree(370, 160, .9)}
    <rect x="40" y="186" width="96" height="8" rx="3" fill="#a0683f"/><rect x="40" y="168" width="96" height="7" rx="3" fill="#a0683f"/><rect x="48" y="194" width="6" height="20" fill="#6b4529"/><rect x="122" y="194" width="6" height="20" fill="#6b4529"/>
    ${person(88, 190, { sit: 1, shirt: '#4f7bd0', cap: '#d94b4b', left: [80, 172], right: [98, 172] })}
    <rect x="78" y="164" width="24" height="14" rx="2" fill="#f3efe3" stroke="#a99"/>
    ${person(280, 228, { shirt: '#e98a5c', long: 1, skirt: '#2f5d8a', pants: '#2f5d8a', right: [300, 186] })}
    <path d="M300 186 Q320 196 332 210" stroke="#444" stroke-width="2" fill="none"/>
    <ellipse cx="342" cy="214" rx="18" ry="10" fill="#c58a4a"/><circle cx="358" cy="206" r="8" fill="#c58a4a"/><rect x="330" y="220" width="4" height="10" fill="#c58a4a"/><rect x="348" y="220" width="4" height="10" fill="#c58a4a"/>
    <ellipse cx="200" cy="150" rx="20" ry="3" fill="#7fbf6e"/>`, '공원에서 벤치에 앉아 책을 읽는 남자와 개를 산책시키는 여자'),

  cafe: svg(`
    <rect width="400" height="260" fill="#f6ede2"/><rect y="215" width="400" height="45" fill="#c9b49a"/>
    <rect x="34" y="26" width="150" height="74" rx="6" fill="#2f3a35"/><rect x="48" y="40" width="60" height="5" rx="2" fill="#e9e4d8"/><rect x="48" y="54" width="90" height="4" rx="2" fill="#bcc4be"/><rect x="48" y="66" width="80" height="4" rx="2" fill="#bcc4be"/><rect x="48" y="78" width="100" height="4" rx="2" fill="#bcc4be"/>
    <rect x="218" y="96" width="60" height="56" rx="6" fill="#9aa0a8"/><rect x="230" y="108" width="36" height="18" rx="3" fill="#5d636b"/>
    ${person(150, 170, { sit: 0, shirt: '#3f7f6e', apron: '#2a2a2a', cap: '#3f7f6e', right: [196, 132] })}
    <rect x="20" y="150" width="270" height="70" rx="6" fill="#8b5e3c"/><rect x="20" y="146" width="270" height="10" rx="4" fill="#a87650"/>
    <rect x="190" y="118" width="14" height="18" rx="3" fill="#fff" stroke="#ccc"/>
    ${person(318, 215, { shirt: '#d65f6e', long: 1, hair: '#7a4a2a', pants: '#3d3d55', left: [300, 135], right: [338, 168] })}
    <rect x="334" y="160" width="20" height="26" rx="4" fill="#e9c46a"/><path d="M338 160 q6-10 12 0" stroke="#b08a2e" stroke-width="2" fill="none"/>
    <rect x="70" y="128" width="12" height="18" rx="2" fill="#fff"/><rect x="88" y="128" width="12" height="18" rx="2" fill="#fff"/>
    <rect x="364" y="180" width="20" height="35" rx="4" fill="#b5835a"/><circle cx="374" cy="168" r="16" fill="#5aa469"/>`, '카페 카운터에서 직원이 손님에게 커피를 건네는 사진'),

  market: svg(`
    <rect width="400" height="260" fill="#dff1fb"/><rect y="200" width="400" height="60" fill="#cfc6b8"/>
    <path d="M20 70 h170 l10 26 h-190z" fill="#e85d5d"/><path d="M40 70 h20 l4 26 h-22z M90 70 h20 l4 26 h-22z M140 70 h20 l4 26 h-22z" fill="#fff"/>
    <path d="M220 70 h170 l10 26 h-190z" fill="#3c8dbc"/><path d="M240 70 h20 l4 26 h-22z M290 70 h20 l4 26 h-22z M340 70 h20 l4 26 h-22z" fill="#fff"/>
    <rect x="26" y="96" width="4" height="60" fill="#888"/><rect x="186" y="96" width="4" height="60" fill="#888"/><rect x="226" y="96" width="4" height="60" fill="#888"/><rect x="386" y="96" width="4" height="60" fill="#888"/>
    ${person(108, 170, { shirt: '#5c9e5c', apron: '#f2e3b3', cap: '#f2b134' })}
    <rect x="20" y="150" width="176" height="56" rx="4" fill="#b98a5a"/>
    ${[40, 62, 84].map(x => `<circle cx="${x}" cy="146" r="9" fill="#e74c3c"/>`).join('')}${[118, 138, 158, 176].map(x => `<circle cx="${x}" cy="146" r="9" fill="#f39c12"/>`).join('')}
    <rect x="220" y="150" width="176" height="56" rx="4" fill="#b98a5a"/>
    ${[240, 260, 280, 300].map(x => `<ellipse cx="${x}" cy="146" rx="10" ry="7" fill="#8bc34a"/>`).join('')}${[330, 350, 370].map(x => `<circle cx="${x}" cy="146" r="9" fill="#9b59b6"/>`).join('')}
    ${person(224, 236, { shirt: '#e07aa0', long: 1, pants: '#444a6a', left: [200, 150], right: [240, 196] })}
    <path d="M232 196 h22 l-4 18 h-14z" fill="#c8a165"/><path d="M234 196 q9-12 18 0" stroke="#8a6a3a" stroke-width="2" fill="none"/>
    ${person(330, 250, { shirt: '#6d7fd4', glasses: 1, right: [350, 210] })}
    <rect x="344" y="206" width="18" height="24" rx="3" fill="#fff" stroke="#bbb"/>`, '야외 시장에서 과일을 고르는 손님과 상인'),

  library: svg(`
    <rect width="400" height="260" fill="#f3efe6"/><rect y="215" width="400" height="45" fill="#b8a48a"/>
    ${[20, 140, 260].map(x => `<rect x="${x}" y="20" width="110" height="140" fill="#8a5a3b"/>` + [30, 72, 114].map(y => `<rect x="${x + 6}" y="${y}" width="98" height="36" fill="#5e3c25"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${x + 9 + i * 10.5}" y="${y + 6 + (i % 3) * 2}" width="8" height="${30 - (i % 3) * 2}" fill="${['#c0392b', '#2980b9', '#27ae60', '#f39c12', '#8e44ad', '#16a085'][i % 6]}"/>`).join('')).join('')).join('')}
    ${person(352, 215, { shirt: '#d17b49', long: 1, pants: '#3d4a66', left: [300, 66], right: [370, 170] })}
    ${person(110, 180, { sit: 1, shirt: '#4a78c2', glasses: 1, left: [100, 176], right: [126, 176] })}
    ${person(220, 180, { sit: 1, shirt: '#9b59b6', long: 1, left: [208, 176], right: [232, 174] })}
    <rect x="50" y="178" width="250" height="12" rx="3" fill="#a87650"/><rect x="62" y="190" width="8" height="26" fill="#7d5536"/><rect x="280" y="190" width="8" height="26" fill="#7d5536"/>
    <path d="M98 178 l14-8 14 8z" fill="#fff" stroke="#bbb"/><path d="M234 178 l4-16 h24 l-2 16z" fill="#2e3441"/>
    <rect x="262" y="150" width="4" height="28" fill="#555"/><path d="M252 150 h24 l-6-14 h-12z" fill="#f1c40f"/>`, '도서관에서 두 사람이 앉아 공부하고 한 사람이 책을 꺼내는 사진'),

  busstop: svg(`
    <rect width="400" height="260" fill="#b8c3cf"/>
    <rect x="10" y="40" width="70" height="140" fill="#8e9aab"/><rect x="90" y="20" width="80" height="160" fill="#a3adbb"/><rect x="300" y="50" width="90" height="130" fill="#97a3b3"/>
    <rect y="180" width="400" height="80" fill="#5f6670"/><rect y="176" width="400" height="10" fill="#cfd3d8"/><path d="M0 230 h400" stroke="#e8e8e8" stroke-width="3" stroke-dasharray="20 14"/>
    <rect x="20" y="110" width="190" height="80" rx="10" fill="#2e86de"/>${[34, 74, 114, 154].map(x => `<rect x="${x}" y="122" width="32" height="26" rx="3" fill="#d6ecff"/>`).join('')}<circle cx="60" cy="192" r="12" fill="#222"/><circle cx="170" cy="192" r="12" fill="#222"/><rect x="180" y="118" width="22" height="40" rx="3" fill="#bcdcff"/>
    <rect x="240" y="90" width="5" height="90" fill="#555"/><rect x="232" y="76" width="22" height="22" rx="4" fill="#f1c40f"/><rect x="256" y="100" width="120" height="6" fill="#666"/><rect x="370" y="100" width="5" height="80" fill="#666"/>
    ${person(290, 182, { shirt: '#c0392b', long: 1, pants: '#333', left: [278, 112], right: [304, 142] })}
    <path d="M250 112 a28 18 0 0 1 56 0z" fill="#16a085"/><path d="M278 112 v-4" stroke="#333" stroke-width="2"/>
    ${person(342, 182, { shirt: '#34495e', glasses: 1, left: [334, 128], right: [352, 128] })}
    <rect x="336" y="118" width="12" height="18" rx="2" fill="#222"/>
    ${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 37) % 400} ${(i * 53) % 170} l-4 10" stroke="#e8f1fb" stroke-width="1.5"/>`).join('')}`, '비 오는 날 버스 정류장에서 버스를 기다리는 사람들'),
};

/* ---------- 파트 설명 ---------- */
const PARTS = [
  {
    id: 'p1', no: '파트 1', qs: '1–2번', name: '지문 읽기', en: 'Read a Text Aloud', prep: 45, ans: 45, max: 3,
    what: '화면에 나온 짧은 안내문·광고·방송문을 소리 내어 읽어요. 준비 45초 동안 미리 읽어 볼 수 있어요.',
    score: ['발음', '억양', '강세'],
    tips: [
      '준비 시간 45초 동안 반드시 소리 내어 한 번 읽어 보세요. 눈으로만 읽으면 실전에서 막혀요.',
      '쉼표(,)에서 짧게, 마침표(.)에서 조금 길게 쉬어요. 의미 덩어리로 끊어 읽으면 억양 점수가 올라가요.',
      '이름·숫자·핵심 명사는 크고 또렷하게, a·the·of 같은 작은 단어는 약하게 읽어요.',
      'A, B, and C처럼 나열할 때는 ↗ ↗ ↘ 억양으로 읽어요.',
      'Yes/No 의문문은 끝을 올리고(↗), Wh- 의문문은 끝을 내려요(↘).',
      '한 단어를 틀려도 다시 읽지 말고 그대로 이어 가세요. 멈추는 게 더 감점이에요.',
    ],
    frame: [
      ['Welcome to / Attention, passengers', '광고·방송 첫 문장은 밝고 크게'],
      ['Monday, Wednesday, ↗ and Friday ↘', '나열은 올림-올림-내림'],
      ['Are you looking for ~? ↗', 'Yes/No 질문은 끝을 올려요'],
      ['Thank you for ~ing.', '마지막 인사는 천천히 내려 주며 끝내요'],
    ],
    words: [['schedule', '일정'], ['available', '이용 가능한'], ['information', '정보'], ['customer', '고객'], ['department', '부서, 매장'], ['passenger', '승객'], ['announcement', '안내 방송'], ['convenient', '편리한'], ['temperature', '기온'], ['receive', '받다'], ['opportunity', '기회'], ['comfortable', '편안한']],
  },
  {
    id: 'p2', no: '파트 2', qs: '3–4번', name: '사진 묘사', en: 'Describe a Picture', prep: 45, ans: 30, max: 3,
    what: '사진 한 장을 보고 30초 동안 최대한 자세히 설명해요. 사진은 2장, 준비 시간은 각각 45초예요.',
    score: ['발음·억양', '문법', '어휘', '문장 연결'],
    tips: [
      '준비 45초 동안 "장소 → 가장 눈에 띄는 사람 2명 → 배경 → 느낌" 순서로 단어만 메모하듯 생각해요.',
      '사람의 동작은 현재진행형(is ___ing)으로 말해요. 이 시제 하나면 충분해요.',
      '위치 표현(on the left, in the middle, in the background)으로 문장을 시작하면 답변이 정리돼 보여요.',
      '모르는 물건은 something like a box처럼 쉬운 말로 돌려 말해요.',
      '30초는 4~5문장이에요. 마지막 문장은 It looks like ~로 느낌을 말하며 마무리해요.',
    ],
    frame: [
      ['This picture was taken in/at ___.', '이 사진은 ___에서 찍혔어요. (장소)'],
      ['The first thing I can see is ___.', '가장 먼저 보이는 건 ___예요.'],
      ['On the left, a woman is ___ing.', '왼쪽에는 한 여자가 ___하고 있어요.'],
      ['In the middle / On the right, ___.', '가운데 / 오른쪽에는 ___.'],
      ['In the background, I can see ___.', '뒤쪽에는 ___가 보여요.'],
      ['It looks like a busy / peaceful day.', '바쁜 / 평화로운 날 같아요.'],
    ],
    words: [['in the foreground', '앞쪽에'], ['in the background', '뒤쪽에'], ['next to', '~ 옆에'], ['in front of', '~ 앞에'], ['behind', '~ 뒤에'], ['holding', '~을 들고 있는'], ['wearing', '~을 입고 있는'], ['looking at', '~을 보고 있는'], ['pointing at', '~을 가리키는'], ['sitting on', '~에 앉아 있는'], ['standing', '서 있는'], ['talking to', '~와 이야기하는']],
  },
  {
    id: 'p3', no: '파트 3', qs: '5–7번', name: '질문에 답하기', en: 'Respond to Questions', prep: 3, ans: '15·15·30', max: 3,
    what: '전화 설문 상황에서 한 가지 주제(영화, 운동, 쇼핑 등)에 대한 질문 3개에 답해요. 질문이 나온 뒤 준비 시간은 3초뿐이에요.',
    score: ['발음·억양', '문법·어휘', '질문과 관련된 내용', '답변 완성도'],
    tips: [
      '질문의 단어를 그대로 가져와 첫 문장을 만들어요. 생각할 시간이 3초라서 이게 가장 빨라요.',
      '5·6번(15초): 답 1문장 + 이유 1문장이면 충분해요.',
      '7번(30초): 답 → 이유 1 → 이유 2(또는 예시) → 마무리 한 문장.',
      '질문에 두 가지를 물으면(How often + who) 두 가지 모두 답해야 감점이 없어요.',
      '진짜 경험이 없어도 괜찮아요. 말하기 쉬운 쪽으로 지어내서 답해요.',
    ],
    frame: [
      ['Q: How often do you ___? → I ___ about once a week.', '빈도 질문'],
      ['Q: When was the last time you ___? → The last time I ___ was last weekend.', '마지막 경험 질문'],
      ['I prefer A because it is more convenient.', '선호 + 이유'],
      ['First, ___. Also, ___. So I think ___.', '30초용 이유 두 개'],
      ['To be honest, I don’t ___ very often, but ___.', '경험이 없을 때'],
    ],
    words: [['once a week', '일주일에 한 번'], ['a few times a month', '한 달에 몇 번'], ['usually', '보통'], ['the last time', '마지막으로 ~한 때'], ['convenient', '편리한'], ['save time', '시간을 아끼다'], ['save money', '돈을 아끼다'], ['relieve stress', '스트레스를 풀다'], ['near my home', '집 근처'], ['with my friends', '친구들과'], ['I prefer', '저는 ~가 더 좋아요'], ['That’s why', '그래서']],
  },
  {
    id: 'p4', no: '파트 4', qs: '8–10번', name: '정보 보고 답하기', en: 'Respond Using Information', prep: '자료 45초 + 3초', ans: '15·15·30', max: 3,
    what: '일정표·이력서·여행 일정 같은 자료를 45초 동안 읽은 뒤, 전화한 사람의 질문 3개에 답해요. 10번 질문은 두 번 들려줘요.',
    score: ['발음·억양', '문법·어휘', '정보를 정확히 전달', '답변 완성도'],
    tips: [
      '자료 읽기 45초 동안 제목 → 날짜·시간 → 장소 → 가격 → 취소(cancelled)·변경(changed, moved) 표시 순서로 훑어요.',
      '8번: 날짜·시간·장소처럼 기본 정보를 묻는 경우가 많아요. 표의 단어를 문장에 그대로 넣으면 돼요.',
      '9번: 질문자가 틀린 정보를 말하는 경우가 많아요. Actually / I’m sorry, but ~로 바로잡아요.',
      '10번(30초): 같은 종류의 항목 2~3개를 모두 말해요. There are two ___. First ~ Second ~ 순서로.',
      '시간은 at, 날짜는 on, 장소는 in/at을 써요. at 10 a.m. on Friday in Room 3.',
    ],
    frame: [
      ['The ___ will be held at ___ on ___.', '행사는 ___에 ___에서 열려요.'],
      ['It starts at ___ and ends at ___.', '___에 시작해서 ___에 끝나요.'],
      ['Actually, that’s not right. ___ has been cancelled.', '사실 그렇지 않아요. ___는 취소됐어요.'],
      ['I’m sorry, but it has been moved to ___.', '죄송하지만 ___로 변경됐어요.'],
      ['There are two ___. First, at ___, ___. Second, ___.', '두 가지가 있어요. 첫째 ~ 둘째 ~'],
    ],
    words: [['be held', '열리다'], ['registration', '등록'], ['cancelled', '취소된'], ['rescheduled', '일정이 변경된'], ['session', '세션, 시간'], ['lecture', '강연'], ['presentation', '발표'], ['fee', '요금'], ['included', '포함된'], ['depart', '출발하다'], ['arrive', '도착하다'], ['position', '직책']],
  },
  {
    id: 'p5', no: '파트 5', qs: '11번', name: '의견 말하기', en: 'Express an Opinion', prep: 45, ans: 60, max: 5,
    what: '찬반·선택형 질문 하나에 대해 60초 동안 내 의견을 이유와 예시로 말해요. 배점이 0~5점으로 가장 커요.',
    score: ['의견이 분명함', '이유와 예시', '구성(시작-이유-예시-마무리)', '발음·문법·어휘'],
    tips: [
      '준비 45초의 첫 5초 안에 입장을 정해요. 맞는 의견보다 말하기 쉬운 의견이 정답이에요.',
      '틀: I think ~ → First ~ → For example ~ → Second ~ → That’s why ~. 이 틀만으로 50초를 채울 수 있어요.',
      '예시는 내 경험 하나를 짧게 지어내요. When I was ~, I ~. 과거형만 쓰면 돼요.',
      '60초가 남으면 마무리 문장을 한 번 더 바꿔 말해요. 침묵이 가장 큰 감점이에요.',
      '자주 나오는 주제: 재택근무, 팀 vs 혼자, 온라인 vs 대면, 리더의 자질, 신입 사원의 능력, 기술의 장단점.',
    ],
    frame: [
      ['I think ___ is better. / I agree that ___.', '저는 ___가 더 낫다고 생각해요. (입장)'],
      ['There are two reasons.', '이유가 두 가지 있어요.'],
      ['First, ___.', '첫째, ___.'],
      ['For example, when I ___, I ___.', '예를 들어, 제가 ___했을 때 ___했어요.'],
      ['Second, ___.', '둘째, ___.'],
      ['That’s why I think ___.', '그래서 저는 ___라고 생각해요. (마무리)'],
    ],
    words: [['save time', '시간을 아끼다'], ['be more productive', '더 생산적이다'], ['communicate', '소통하다'], ['share ideas', '아이디어를 나누다'], ['in my experience', '제 경험으로는'], ['on the other hand', '반면에'], ['as a result', '그 결과'], ['reduce stress', '스트레스를 줄이다'], ['work-life balance', '일과 삶의 균형'], ['get feedback', '피드백을 받다'], ['solve problems', '문제를 해결하다'], ['in the long run', '장기적으로']],
  },
];

/* ---------- 채점 기준 (자가 채점용 요약) ---------- */
const RUBRIC = {
  3: ['3점: 시간을 거의 채웠고 질문에 맞게, 알아듣기 쉽게 말함', '2점: 내용은 맞지만 끊김·실수가 꽤 있음', '1점: 한두 문장만 말했거나 알아듣기 어려움', '0점: 말을 못 했거나 질문과 관계없는 답'],
  5: ['5점: 의견이 분명하고 이유·예시로 잘 뒷받침, 자연스러움', '4점: 의견과 이유는 있으나 실수·끊김이 조금 있음', '3점: 의견은 있으나 이유가 짧거나 구성이 약함', '2점: 의견만 말하고 설명이 거의 없음', '1점: 몇 단어·한 문장 수준', '0점: 말을 못 했거나 질문과 관계없음'],
};

/* ---------- 모의고사 3세트 ---------- */
const SETS = [
  {
    name: '모의고사 1',
    items: [
      { t: 'read', text: 'Welcome to Greenfield Shopping Mall. We are happy to announce that our new food court on the third floor is now open. You can enjoy Korean, Italian, and Mexican dishes every day from ten a.m. to nine p.m. In addition, visitors who spend more than thirty dollars will receive a free parking ticket. Thank you for shopping with us.', ko: '그린필드 쇼핑몰에 오신 것을 환영합니다. 3층에 새 푸드코트가 문을 열었음을 알려 드립니다. 매일 오전 10시부터 오후 9시까지 한식, 이탈리아식, 멕시코식 요리를 즐기실 수 있습니다. 또한 30달러 이상 구매하신 고객께는 무료 주차권을 드립니다. 저희 쇼핑몰을 이용해 주셔서 감사합니다.', focus: 'Korean, ↗ Italian, ↗ and Mexican ↘ 나열 억양 / ten a.m. to nine p.m. 숫자 또렷하게' },
      { t: 'read', text: 'Are you looking for an easy way to stay healthy? Then try Sunny Fitness, the newest gym in town. We offer yoga, swimming, and weight training classes for people of all ages. Our friendly trainers will help you reach your goals. Sign up this month and get your first two weeks free. Visit our website for more information.', ko: '건강을 지키는 쉬운 방법을 찾고 계신가요? 그렇다면 동네에서 가장 새로운 헬스장, 써니 피트니스를 이용해 보세요. 모든 연령을 위한 요가, 수영, 웨이트 트레이닝 수업이 있습니다. 친절한 트레이너가 목표 달성을 도와드립니다. 이번 달에 등록하시면 첫 2주가 무료입니다. 자세한 내용은 웹사이트를 방문하세요.', focus: '첫 문장 Yes/No 질문 끝 올리기 ↗ / yoga, swimming, and weight training 나열' },
      { t: 'pic', pic: 'office', hint: [['meeting', '회의'], ['whiteboard', '화이트보드'], ['laptop', '노트북'], ['taking notes', '메모하는'], ['pointing at', '가리키는'], ['window', '창문']], model: 'This picture was taken in an office. The first thing I can see is three people having a meeting around a table. On the left, a woman is standing and pointing at a whiteboard. In the middle, a man with glasses is looking at his laptop. On the right, another woman is taking notes. In the background, I can see a large window. It looks like they are working on an important project.', ko: '이 사진은 사무실에서 찍혔어요. 가장 먼저 보이는 건 탁자에 둘러앉아 회의하는 세 사람이에요. 왼쪽에는 한 여자가 서서 화이트보드를 가리키고 있어요. 가운데에는 안경 쓴 남자가 노트북을 보고 있어요. 오른쪽에는 다른 여자가 메모를 하고 있어요. 뒤쪽에는 큰 창문이 보여요. 중요한 프로젝트를 하고 있는 것 같아요.' },
      { t: 'pic', pic: 'park', hint: [['bench', '벤치'], ['reading a book', '책을 읽는'], ['walking a dog', '개를 산책시키는'], ['path', '산책로'], ['trees', '나무들'], ['sunny', '화창한']], model: 'This picture was taken in a park on a sunny day. On the left, a man wearing a red cap is sitting on a bench. He is reading a book. On the right, a woman is walking her dog along the path. There are some big trees around them, and the grass is very green. It looks like a peaceful and relaxing day.', ko: '이 사진은 화창한 날 공원에서 찍혔어요. 왼쪽에는 빨간 모자를 쓴 남자가 벤치에 앉아 있어요. 그는 책을 읽고 있어요. 오른쪽에는 한 여자가 산책로를 따라 개를 산책시키고 있어요. 주변에 큰 나무들이 있고 잔디가 아주 푸르러요. 평화롭고 여유로운 날 같아요.' },
      { t: 'q', g: 'movie', q: 'How often do you watch movies, and who do you usually watch them with?', sec: 15, model: 'I watch movies about twice a month. I usually watch them with my friends because it is more fun to talk about the movie together.', ko: '저는 한 달에 두 번 정도 영화를 봐요. 보통 친구들과 보는데, 같이 영화 얘기를 하는 게 더 재미있기 때문이에요.' },
      { t: 'q', g: 'movie', q: 'Do you prefer to watch movies at a theater or at home? Why?', sec: 15, model: 'I prefer to watch movies at home. It is cheaper, and I can watch them anytime I want in comfortable clothes.', ko: '저는 집에서 영화 보는 걸 더 좋아해요. 더 싸고, 편한 옷을 입고 원할 때 언제든 볼 수 있어요.' },
      { t: 'q', g: 'movie', q: 'What should a movie theater do to attract more customers? Explain your answer.', sec: 30, model: 'I think a movie theater should offer more discounts. First, movie tickets are too expensive these days, so many people just watch movies at home. Also, if theaters had comfortable seats and cheaper snacks, more people would visit. So I think lower prices are the most important thing.', ko: '영화관은 할인을 더 많이 해야 한다고 생각해요. 첫째, 요즘 영화표가 너무 비싸서 많은 사람이 그냥 집에서 영화를 봐요. 또한 좌석이 편하고 간식이 더 싸면 더 많은 사람이 올 거예요. 그래서 낮은 가격이 가장 중요하다고 생각해요.' },
      { t: 'info', g: 'w1', q: 'Where is the workshop, and what time does it start?', sec: 15, model: 'The workshop will be held at the Harbor Hotel, in Room 201. It starts at 9 a.m. with registration.', ko: '워크숍은 하버 호텔 201호에서 열려요. 오전 9시 등록으로 시작해요.' },
      { t: 'info', g: 'w1', q: 'I heard there is a panel discussion about online shopping in the afternoon. Is that right?', sec: 15, model: 'I’m sorry, but that’s not right. The panel discussion on online shopping has been cancelled. So the workshop will finish at 1:30.', ko: '죄송하지만 그렇지 않아요. 온라인 쇼핑 패널 토론은 취소됐어요. 그래서 워크숍은 1시 30분에 끝나요.' },
      { t: 'info', g: 'w1', q: 'Could you tell me about all the sessions that Kevin Park is leading?', sec: 30, model: 'Sure. Kevin Park is leading two sessions. First, at 9:30 a.m., he will give a lecture on social media trends. Second, at 12:30 p.m., right after lunch, he will give another lecture called Understanding Customers. I hope this helps.', ko: '네. 케빈 박은 두 세션을 진행해요. 첫째, 오전 9시 30분에 소셜 미디어 트렌드 강연을 해요. 둘째, 점심 직후 오후 12시 30분에 고객 이해하기라는 강연을 한 번 더 해요. 도움이 되었으면 해요.' },
      { t: 'op', q: 'Do you agree or disagree with the following statement? It is better to work from home than to work in an office. Give specific reasons and examples to support your opinion.', model: 'I agree that working from home is better than working in an office. There are two reasons. First, I can save a lot of time. For example, it takes me about one hour to get to my office by subway. When I worked from home last year, I used that time to exercise and sleep more. Second, I can focus better at home. In the office, my coworkers often talk to me, and it is noisy. At home, it is quiet, so I can finish my work faster. That’s why I think working from home is better.', ko: '저는 재택근무가 사무실 근무보다 낫다는 데 동의해요. 이유는 두 가지예요. 첫째, 시간을 많이 아낄 수 있어요. 예를 들어 저는 지하철로 출근하는 데 한 시간 정도 걸려요. 작년에 재택근무를 했을 때 그 시간을 운동과 잠에 썼어요. 둘째, 집에서 더 집중할 수 있어요. 사무실에서는 동료들이 자주 말을 걸고 시끄러워요. 집은 조용해서 일을 더 빨리 끝낼 수 있어요. 그래서 재택근무가 더 낫다고 생각해요.' },
    ],
    groups: {
      movie: { intro: 'Imagine that an American marketing company is doing research in your country. You have agreed to participate in a telephone interview about watching movies.', ko: '미국 마케팅 회사가 한국에서 조사를 하고 있고, 당신은 영화 보기에 관한 전화 인터뷰에 참여하기로 했다고 상상하세요.' },
      w1: {
        title: 'Marketing Workshop', sub: 'Saturday, May 18 · Harbor Hotel, Room 201 · Fee: $50 (lunch included)',
        rows: [['9:00 – 9:30 a.m.', 'Registration', ''], ['9:30 – 10:30 a.m.', 'Lecture: Social Media Trends', 'Kevin Park'], ['10:30 – 11:30 a.m.', 'Workshop: Writing Good Ads', 'Lisa Chen'], ['11:30 a.m. – 12:30 p.m.', 'Lunch', ''], ['12:30 – 1:30 p.m.', 'Lecture: Understanding Customers', 'Kevin Park'], ['1:30 – 2:30 p.m.', 'Panel Discussion: Online Shopping', 'CANCELLED']],
        caller: 'Hi, I’m planning to attend the marketing workshop, but I lost my schedule. I was hoping you could answer a few questions for me.',
      },
    },
  },
  {
    name: '모의고사 2',
    items: [
      { t: 'read', text: 'Attention, passengers. The train to Busan will be leaving from platform five in ten minutes. Please have your ticket ready and keep your bags with you at all times. Food, drinks, and snacks are available in car number three. For your safety, please do not stand near the doors. We hope you enjoy your trip.', ko: '승객 여러분께 알려 드립니다. 부산행 열차가 10분 뒤 5번 승강장에서 출발합니다. 표를 준비하시고 가방은 항상 몸에 지니세요. 음식, 음료, 간식은 3호차에서 이용하실 수 있습니다. 안전을 위해 문 근처에 서 있지 마세요. 즐거운 여행 되세요.', focus: 'Attention, passengers 첫마디 크게 / Food, drinks, and snacks 나열' },
      { t: 'read', text: 'Thank you for calling City Bank customer service. Our office hours are Monday through Friday, from nine a.m. to five p.m. If you would like to check your balance, press one. If you have lost your card, press two. To speak with a customer service agent, please stay on the line.', ko: '시티 은행 고객 센터에 전화해 주셔서 감사합니다. 업무 시간은 월요일부터 금요일, 오전 9시부터 오후 5시까지입니다. 잔액을 확인하시려면 1번을 누르세요. 카드를 분실하셨으면 2번을 누르세요. 상담원과 통화하시려면 잠시 기다려 주세요.', focus: 'If ~ , (잠깐 쉬고) press one. 조건절 뒤 쉬기 / balance, agent 강세' },
      { t: 'pic', pic: 'cafe', hint: [['counter', '카운터'], ['barista', '바리스타'], ['apron', '앞치마'], ['handing', '건네는'], ['menu board', '메뉴판'], ['coffee machine', '커피 머신']], model: 'This picture was taken in a coffee shop. In the middle, a man wearing a black apron is standing behind the counter. He is handing a cup of coffee to a customer. On the right, a woman is holding a paper bag and reaching for the coffee. In the background, I can see a menu board and a coffee machine. It looks like a busy morning at the cafe.', ko: '이 사진은 카페에서 찍혔어요. 가운데에는 검은 앞치마를 한 남자가 카운터 뒤에 서 있어요. 그는 손님에게 커피를 건네고 있어요. 오른쪽에는 한 여자가 종이 가방을 들고 커피를 받으려고 손을 뻗고 있어요. 뒤쪽에는 메뉴판과 커피 머신이 보여요. 카페의 바쁜 아침 같아요.' },
      { t: 'pic', pic: 'market', hint: [['outdoor market', '야외 시장'], ['stall', '가판대'], ['fruit', '과일'], ['seller', '상인'], ['basket', '바구니'], ['choosing', '고르는']], model: 'This picture was taken at an outdoor market. There are two fruit stalls with red and blue roofs. On the left, a seller wearing a yellow cap is standing behind the stall. There are a lot of apples and oranges in front of him. In the middle, a woman with a basket is choosing some fruit. On the right, a man is carrying a shopping bag. It looks like a nice day for shopping.', ko: '이 사진은 야외 시장에서 찍혔어요. 빨간 지붕과 파란 지붕의 과일 가판대가 두 개 있어요. 왼쪽에는 노란 모자를 쓴 상인이 가판대 뒤에 서 있어요. 그 앞에는 사과와 오렌지가 많이 있어요. 가운데에는 바구니를 든 여자가 과일을 고르고 있어요. 오른쪽에는 한 남자가 쇼핑백을 들고 있어요. 장 보기 좋은 날 같아요.' },
      { t: 'q', g: 'ex', q: 'When was the last time you exercised, and what did you do?', sec: 15, model: 'The last time I exercised was yesterday. I went jogging in the park near my home for about thirty minutes.', ko: '마지막으로 운동한 건 어제예요. 집 근처 공원에서 30분 정도 조깅을 했어요.' },
      { t: 'q', g: 'ex', q: 'Where do you usually exercise, and why?', sec: 15, model: 'I usually exercise at a gym near my office. It is very convenient because I can go there right after work.', ko: '저는 보통 회사 근처 헬스장에서 운동해요. 퇴근하고 바로 갈 수 있어서 아주 편리해요.' },
      { t: 'q', g: 'ex', q: 'If there were an exercise class near your home, would you join it? Why or why not?', sec: 30, model: 'Yes, I would join it. First, if the class is near my home, I can save time and go there every day. Also, it is hard to exercise alone, but in a class, a teacher can help me and other people can motivate me. So I think joining a class would be a great idea.', ko: '네, 등록할 거예요. 첫째, 수업이 집 근처라면 시간을 아끼고 매일 갈 수 있어요. 또한 혼자 운동하기는 어렵지만, 수업에서는 선생님이 도와주고 다른 사람들이 동기를 줄 수 있어요. 그래서 수업에 등록하는 게 좋은 생각이라고 봐요.' },
      { t: 'info', g: 'w2', q: 'What time is the first interview, and who is it with?', sec: 15, model: 'The first interview is at 9 a.m. with Mina Kim. She is applying for the sales manager position.', ko: '첫 면접은 오전 9시, 김미나 씨예요. 영업 관리자 자리에 지원했어요.' },
      { t: 'info', g: 'w2', q: 'I think David Lee’s interview is at 10 a.m. on Friday. Is that correct?', sec: 15, model: 'Actually, that’s not correct. David Lee’s interview has been moved to Monday. So there is no interview at 10 a.m. on Friday.', ko: '사실 그렇지 않아요. 데이비드 리 씨의 면접은 월요일로 옮겨졌어요. 그래서 금요일 오전 10시에는 면접이 없어요.' },
      { t: 'info', g: 'w2', q: 'Can you give me the details of the interviews for the designer position?', sec: 30, model: 'Sure. There are two interviews for the designer position. First, Sora Park will be interviewed at 11 a.m. Second, Emily Han will be interviewed at 2 p.m. Ms. Yoon will do both interviews, and they will be held in Conference Room B.', ko: '네. 디자이너 자리 면접은 두 건이에요. 첫째, 박소라 씨가 오전 11시에 면접을 봐요. 둘째, 에밀리 한 씨가 오후 2시에 면접을 봐요. 두 면접 모두 윤 팀장님이 진행하고 B 회의실에서 열려요.' },
      { t: 'op', q: 'Which do you think is better for a new employee: working alone or working in a team? Give specific reasons and examples to support your opinion.', model: 'I think working in a team is better for a new employee. There are two reasons. First, a new employee can learn a lot from coworkers. For example, when I started my first job, I didn’t know how to use our company system. But my team members showed me step by step, so I learned it in just one week. Second, working in a team helps a new employee make friends at work. This makes the new job less stressful. That’s why I think working in a team is better.', ko: '신입 사원에게는 팀으로 일하는 게 더 낫다고 생각해요. 이유는 두 가지예요. 첫째, 신입 사원은 동료에게서 많이 배울 수 있어요. 예를 들어 제가 첫 직장을 시작했을 때 회사 시스템 쓰는 법을 몰랐어요. 하지만 팀원들이 하나하나 보여 줘서 일주일 만에 익혔어요. 둘째, 팀으로 일하면 직장에서 친구를 사귀기 쉬워요. 그래서 새 일이 덜 힘들어요. 그래서 팀으로 일하는 게 더 낫다고 생각해요.' },
    ],
    groups: {
      ex: { intro: 'Imagine that a Canadian research firm is doing a survey in your area. You have agreed to participate in a telephone interview about exercise.', ko: '캐나다 조사 회사가 당신 지역에서 설문을 하고 있고, 당신은 운동에 관한 전화 인터뷰에 참여하기로 했다고 상상하세요.' },
      w2: {
        title: 'Hanbit Electronics – Interview Schedule', sub: 'Friday, June 7 · Conference Room B',
        rows: [['9:00 a.m.', 'Mina Kim', 'Sales Manager · Mr. Brown'], ['10:00 a.m.', 'David Lee', 'Accountant · MOVED TO MONDAY'], ['11:00 a.m.', 'Sora Park', 'Designer · Ms. Yoon'], ['1:00 p.m.', 'Jason Choi', 'Sales Manager · Mr. Brown'], ['2:00 p.m.', 'Emily Han', 'Designer · Ms. Yoon']],
        caller: 'Hi, this is Tom from the human resources team. I don’t have the interview schedule with me right now, so I’d like to ask you a few questions.',
      },
    },
  },
  {
    name: '모의고사 3',
    items: [
      { t: 'read', text: 'Good morning, everyone, and welcome to the City Museum. Today’s tour will take about one hour. We will visit the history room, the art gallery, and the science hall. Please do not take photos inside the art gallery. After the tour, you are welcome to visit our gift shop on the first floor. Let’s get started.', ko: '여러분 안녕하세요, 시립 박물관에 오신 것을 환영합니다. 오늘 투어는 약 한 시간 걸립니다. 역사관, 미술관, 과학관을 둘러볼 예정입니다. 미술관 안에서는 사진을 찍지 마세요. 투어가 끝나면 1층 기념품 가게도 둘러보세요. 시작하겠습니다.', focus: 'the history room, ↗ the art gallery, ↗ and the science hall ↘' },
      { t: 'read', text: 'This is Sarah Johnson with your weekend weather report. On Saturday, it will be sunny and warm, with a high of twenty-five degrees. However, on Sunday, we expect strong winds, heavy rain, and cooler temperatures. If you are planning outdoor activities, Saturday will be the better day. Have a great weekend.', ko: '주말 날씨를 전해 드리는 사라 존슨입니다. 토요일은 맑고 따뜻하며 최고 기온은 25도입니다. 하지만 일요일에는 강한 바람과 많은 비, 그리고 쌀쌀한 기온이 예상됩니다. 야외 활동을 계획 중이시라면 토요일이 더 좋겠습니다. 즐거운 주말 보내세요.', focus: 'However, 뒤에서 쉬기 / twenty-five degrees 또렷하게' },
      { t: 'pic', pic: 'library', hint: [['library', '도서관'], ['bookshelves', '책장'], ['studying', '공부하는'], ['laptop', '노트북'], ['lamp', '스탠드'], ['reaching for', '~에 손을 뻗는']], model: 'This picture was taken in a library. In the middle, two people are sitting at a long table. The man on the left is wearing glasses and reading a book. The woman next to him is using a laptop. On the right, another woman is standing and taking a book from the shelf. In the background, there are many bookshelves full of books. It looks very quiet in the library.', ko: '이 사진은 도서관에서 찍혔어요. 가운데에는 두 사람이 긴 탁자에 앉아 있어요. 왼쪽 남자는 안경을 쓰고 책을 읽고 있어요. 그 옆의 여자는 노트북을 쓰고 있어요. 오른쪽에는 다른 여자가 서서 책장에서 책을 꺼내고 있어요. 뒤쪽에는 책이 가득한 책장이 많이 있어요. 도서관이 아주 조용해 보여요.' },
      { t: 'pic', pic: 'busstop', hint: [['bus stop', '버스 정류장'], ['umbrella', '우산'], ['raining', '비가 오는'], ['waiting for', '~를 기다리는'], ['looking at a phone', '휴대폰을 보는'], ['buildings', '건물들']], model: 'This picture was taken at a bus stop on a rainy day. On the left, a blue bus is coming down the street. On the right, two people are waiting for the bus. A woman in a red jacket is holding a green umbrella. Next to her, a man with glasses is looking at his phone. In the background, I can see some tall buildings. It looks like a cold and rainy day.', ko: '이 사진은 비 오는 날 버스 정류장에서 찍혔어요. 왼쪽에는 파란 버스가 길을 따라 오고 있어요. 오른쪽에는 두 사람이 버스를 기다리고 있어요. 빨간 재킷을 입은 여자가 초록 우산을 들고 있어요. 그 옆에는 안경 쓴 남자가 휴대폰을 보고 있어요. 뒤쪽에는 높은 건물들이 보여요. 춥고 비 오는 날 같아요.' },
      { t: 'q', g: 'ph', q: 'How many hours a day do you use your smartphone, and what do you mostly use it for?', sec: 15, model: 'I use my smartphone about four hours a day. I mostly use it for watching YouTube and sending messages to my friends.', ko: '저는 하루에 네 시간 정도 스마트폰을 써요. 주로 유튜브를 보고 친구들에게 메시지를 보내는 데 써요.' },
      { t: 'q', g: 'ph', q: 'When was the last time you bought a new phone, and where did you buy it?', sec: 15, model: 'The last time I bought a new phone was about two years ago. I bought it at an electronics store near my home.', ko: '마지막으로 새 휴대폰을 산 건 2년쯤 전이에요. 집 근처 전자 제품 매장에서 샀어요.' },
      { t: 'q', g: 'ph', q: 'What is the most important thing to consider when you buy a new smartphone? Why?', sec: 30, model: 'I think the most important thing is the battery. First, I use my phone all day for work and for fun, so a weak battery is very stressful. Also, I don’t want to carry a charger everywhere. For example, my old phone always died in the afternoon. So now I always check the battery first.', ko: '가장 중요한 건 배터리라고 생각해요. 첫째, 일할 때도 놀 때도 하루 종일 휴대폰을 써서 배터리가 약하면 아주 스트레스예요. 또 충전기를 어디든 들고 다니고 싶지 않아요. 예를 들어 예전 휴대폰은 항상 오후에 꺼졌어요. 그래서 지금은 항상 배터리부터 확인해요.' },
      { t: 'info', g: 'w3', q: 'What time does my flight leave Seoul, and when do I arrive in Los Angeles?', sec: 15, model: 'Your flight leaves Seoul at 8 a.m. on Monday, October 14th. You will arrive in Los Angeles at 10 a.m. local time.', ko: '비행기는 10월 14일 월요일 오전 8시에 서울을 출발해요. 로스앤젤레스에는 현지 시각 오전 10시에 도착해요.' },
      { t: 'info', g: 'w3', q: 'I’ll be staying at the Ocean Hotel, right?', sec: 15, model: 'No, I’m afraid that’s not right. You will be staying at the Hilltop Hotel. Ocean Grill is the restaurant for your dinner with clients on Tuesday.', ko: '아니요, 그렇지 않아요. 힐탑 호텔에 묵으실 거예요. 오션 그릴은 화요일 고객 저녁 식사를 하는 식당이에요.' },
      { t: 'info', g: 'w3', q: 'What am I doing on Tuesday? Please give me all the details.', sec: 30, model: 'Sure. You have two events on Tuesday. First, at 10 a.m., you will take a tour of the Sunrise Foods factory. Second, at 6 p.m., you will have dinner with clients at Ocean Grill. After that, you will fly back to Seoul on Wednesday at 11 a.m.', ko: '네. 화요일에는 일정이 두 개 있어요. 첫째, 오전 10시에 선라이즈 푸드 공장을 견학해요. 둘째, 오후 6시에 오션 그릴에서 고객과 저녁을 먹어요. 그다음 수요일 오전 11시에 서울로 돌아가요.' },
      { t: 'op', q: 'What do you think is the most important quality for a good leader? Choose one of the following: honesty, good communication skills, or the ability to make quick decisions. Give specific reasons and examples to support your opinion.', model: 'I think good communication skills are the most important quality for a leader. There are two reasons. First, a leader has to explain goals clearly to the team. If team members don’t understand the plan, they will make mistakes. For example, at my last company, my manager always explained our tasks clearly at a short meeting every morning. Because of that, our team finished projects on time. Second, a good communicator listens to team members, so people feel respected. That’s why I think communication skills are the most important.', ko: '리더에게 가장 중요한 자질은 소통 능력이라고 생각해요. 이유는 두 가지예요. 첫째, 리더는 팀에 목표를 분명히 설명해야 해요. 팀원이 계획을 이해하지 못하면 실수를 해요. 예를 들어 전 회사에서 제 매니저는 매일 아침 짧은 회의에서 업무를 항상 분명하게 설명했어요. 그 덕분에 우리 팀은 프로젝트를 제때 끝냈어요. 둘째, 소통을 잘하는 사람은 팀원의 말을 들어 줘서 사람들이 존중받는다고 느껴요. 그래서 소통 능력이 가장 중요하다고 생각해요.' },
    ],
    groups: {
      ph: { intro: 'Imagine that a British marketing firm is doing research in your country. You have agreed to participate in a telephone interview about smartphones.', ko: '영국 마케팅 회사가 한국에서 조사를 하고 있고, 당신은 스마트폰에 관한 전화 인터뷰에 참여하기로 했다고 상상하세요.' },
      w3: {
        title: 'Business Trip Itinerary – Jenny Park, Sales Director', sub: 'Hotel: Hilltop Hotel, Los Angeles',
        rows: [['Mon, Oct 14 · 8:00 a.m.', 'Depart Seoul (Korean Air 017)', 'Arrive LA 10:00 a.m.'], ['Mon, Oct 14 · 3:00 p.m.', 'Meeting with Sunrise Foods', 'Sunrise Foods office'], ['Tue, Oct 15 · 10:00 a.m.', 'Factory tour', 'Sunrise Foods factory'], ['Tue, Oct 15 · 6:00 p.m.', 'Dinner with clients', 'Ocean Grill'], ['Wed, Oct 16 · 11:00 a.m.', 'Depart Los Angeles', 'Arrive Seoul next day']],
        caller: 'Hi, this is Jenny Park. I’m about to leave for my business trip to Los Angeles, and I need to check a few things on my schedule.',
      },
    },
  },
];

/* 문항 번호·파트 붙이기 */
SETS.forEach((s, si) => s.items.forEach((it, i) => {
  it.no = i + 1; it.set = si; it.id = `s${si + 1}q${i + 1}`;
  it.part = it.no <= 2 ? 'p1' : it.no <= 4 ? 'p2' : it.no <= 7 ? 'p3' : it.no <= 10 ? 'p4' : 'p5';
  it.max = it.no === 11 ? 5 : 3;
  if (it.g) it.grp = s.groups[it.g];
}));

/* ---------- 시험 일정 계획 (시험일 기준 남은 날) ---------- */
const PLAN = {
  6: ['파트 1·2', '지문 읽기 3개 녹음, 사진 4장을 답변 틀로 묘사'],
  5: ['파트 3', '질문 9개를 첫 문장 재활용으로 연습, 15·30초 타이머'],
  4: ['파트 4', '자료 3세트로 취소·변경 찾기와 10번 두 항목 답변'],
  3: ['파트 5', '의견 3문제를 60초 틀로 녹음, 주제 5개 입장 미리 정하기'],
  2: ['모의고사', '모의고사 1회 → 녹음 듣고 가장 약한 파트 하나 다시'],
  1: ['가볍게 정리', '파트별 답변 틀만 소리 내어 2번, 남은 모의고사 1회 선택'],
  0: ['시험 당일', '신분증 챙기기, 시험 시각 전 도착, 답변 틀 한 번 읽고 입실'],
};

/* 등급표 */
const GRADES = [['200', 'AH', '최상급', 'Level 8'], ['180–190', 'AM', '고급 중', 'Level 7'], ['160–170', 'AL', '고급 초', 'Level 7'], ['140–150', 'IH', '중상급', 'Level 6'], ['130', 'IM3', '중급 상', 'Level 5'], ['120', 'IM2', '중급 중', 'Level 5'], ['110', 'IM1', '중급 초', 'Level 5'], ['90–100', 'IL', '중급 하', 'Level 4'], ['60–80', 'NH', '초급 상', 'Level 3'], ['0–50', 'NM·NL', '초급', 'Level 1–2']];

return { PICS, PARTS, RUBRIC, SETS, PLAN, GRADES };
})();
