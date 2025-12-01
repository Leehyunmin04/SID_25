// ---------- 질문 데이터 정의 ----------
// 각 질문: { text, tag, direction }
// direction: "yes"에 +1, "no"에 -1을 주는 방향

const questionsType1 = [
  // A. 신념 강화 성향
  {
    text: '내 생각과 다른 의견을 보면 불쾌하거나 불편하다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '내 생각이 틀렸다고 말하는 사람을 보면 방어적인 태도를 보이게 된다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '내 주장을 뒷받침하는 정보가 있으면 그 신뢰성을 깊이 따져보지 않는다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '내 생각과 다른 정보를 보면 그 근거를 믿기 어렵다고 느낀다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '나는 이미 올바른 판단을 하고 있다고 확신하는 편이다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '새로운 사실을 접해도 내 생각이 쉽게 바뀌지 않는다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '나의 정치적·사회적 입장을 바꾸는 일은 거의 없다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '내가 믿는 가치관이 틀렸다고 해도 쉽게 인정하기 어렵다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '의견이 다른 사람을 만나면 설득하려는 편이다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },
  {
    text: '토론 중 내 주장을 뒷받침할 근거를 먼저 찾는다.',
    tag: 'A · 신념 강화 성향',
    direction: 1,
  },

  // B. 정보 선택 성향
  {
    text: '뉴스를 볼 때, 내가 신뢰하는 매체 위주로 본다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: '내 관점에 동의하는 사람들의 글이나 영상을 더 자주 본다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: '내가 반대하는 입장의 기사나 영상은 클릭조차 잘 하지 않는다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: '정보의 정확성보다는 나와 생각이 맞는지를 먼저 본다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: '인터넷에서 내가 믿는 의견을 강화시켜주는 자료를 찾는 편이다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: '나와 반대 의견을 가진 사람의 말은 과장되거나 편향되었다고 느낀다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: 'SNS 알고리즘이 나에게 보여주는 정보는 대부분 신뢰할 수 있다고 생각한다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: '검색할 때, 내가 이미 생각하는 결론에 맞는 키워드를 입력하는 편이다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: '기사나 댓글에서 내 입장을 지지하는 문장만 눈에 들어온다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
  {
    text: '같은 사건이라도 내가 믿는 사람의 해석이 더 맞다고 느낀다.',
    tag: 'B · 정보 선택 성향',
    direction: 1,
  },
];

const questionsType2 = [
  // A. 온도
  {
    text: '새로운 의견을 들으면 마음이 빨리 뜨거워진다.',
    tag: 'A · 사고의 온도',
    direction: 1,
  },
  {
    text: '내 생각과 충돌하는 말을 들으면 감정이 먼저 반응한다.',
    tag: 'A · 사고의 온도',
    direction: 1,
  },
  {
    text: '논쟁 상황에서 쉽게 흥분하거나 열정적이 된다.',
    tag: 'A · 사고의 온도',
    direction: 1,
  },
  {
    text: '의견이 다르면 차갑게 선을 긋고 싶어진다.',
    tag: 'A · 사고의 온도',
    direction: 1,
  },
  {
    text: '낯선 정보에는 온도가 낮아지는 느낌이 든다.',
    tag: 'A · 사고의 온도',
    direction: 1,
  },

  // B. 색조
  {
    text: '강하고 선명한 주장에 끌린다.',
    tag: 'B · 사고의 색조',
    direction: 1,
  },
  {
    text: '모호하거나 중립적인 말보다 명확한 판단을 더 선호한다.',
    tag: 'B · 사고의 색조',
    direction: 1,
  },
  {
    text: '불확실한 정보를 보면 즉시 ‘맞다/틀리다’를 분류하려 한다.',
    tag: 'B · 사고의 색조',
    direction: 1,
  },
  {
    text: '의견이 다르면 정반대편 색(입장)에 서 있다고 느낀다.',
    tag: 'B · 사고의 색조',
    direction: 1,
  },
  {
    text: '신념을 유지하기 위해 색을 하나로 통일하고 싶다.',
    tag: 'B · 사고의 색조',
    direction: 1,
  },

  // C. 밀도
  {
    text: '내 생각이 한 번 정해지면 쉽게 움직이지 않는다.',
    tag: 'C · 사고의 밀도',
    direction: 1,
  },
  {
    text: '정보를 받아들일 때 머릿속이 단단하게 잠긴 느낌이 든다.',
    tag: 'C · 사고의 밀도',
    direction: 1,
  },
  {
    text: '나의 신념은 변화보다는 유지에 가깝다.',
    tag: 'C · 사고의 밀도',
    direction: 1,
  },
  {
    text: '새로운 증거를 보아도 기존 생각이 더 무겁다.',
    tag: 'C · 사고의 밀도',
    direction: 1,
  },
  {
    text: '의견 차이가 생기면 내 쪽이 더 ‘무게감 있다’고 느낀다.',
    tag: 'C · 사고의 밀도',
    direction: 1,
  },

  // D. 흐름
  {
    text: '반대 의견을 만나면 쉽게 흐르듯 방향을 바꾸지 않는다.',
    tag: 'D · 사고의 흐름',
    direction: 1,
  },
  {
    text: '내 사고 방식은 고정된 구조를 가지고 있다고 느낀다.',
    tag: 'D · 사고의 흐름',
    direction: 1,
  },
  {
    text: '문제를 볼 때 하나의 방식으로만 해석하게 된다.',
    tag: 'D · 사고의 흐름',
    direction: 1,
  },
  {
    text: '정보가 흔들려도 내 판단은 잘 흔들리지 않는다.',
    tag: 'D · 사고의 흐름',
    direction: 1,
  },
  {
    text: '나는 상황 변화에도 신념을 지키는 편이다.',
    tag: 'D · 사고의 흐름',
    direction: 1,
  },
];

// 유형 3은 RED vs BLUE 양자선택 구조
// 각 항목: { textRed, textBlue, axisDirection }
const questionsType3 = [
  // A. 사회·문화
  {
    tag: 'A · 사회·문화 가치관',
    red: '전통적인 사회 규범은 지켜져야 한다.',
    blue: '새로운 문화나 삶의 방식을 적극적으로 수용하는 편이다.',
  },
  {
    tag: 'A · 사회·문화 가치관',
    red: '가족 중심의 가치관은 사회의 근간이라고 생각한다.',
    blue: '개인의 자유가 사회 규범보다 더 중요하다고 생각한다.',
  },
  {
    tag: 'A · 사회·문화 가치관',
    red: '변화보다는 안정이 더 중요하다.',
    blue: '사회는 다양성과 실험을 통해 발전한다고 본다.',
  },
  {
    tag: 'A · 사회·문화 가치관',
    red: '기존의 관습은 이유가 있기 때문에 유지되는 것이 좋다.',
    blue: '기존 제도라도 시대에 맞지 않으면 바뀌어야 한다.',
  },
  // B. 경제·정책
  {
    tag: 'B · 경제·정책 태도',
    red: '정부는 시장에 개입하는 것을 최소화해야 한다.',
    blue: '복지를 위해 더 많은 세금을 내는 것이 필요하다고 생각한다.',
  },
  {
    tag: 'B · 경제·정책 태도',
    red: '개인의 경제적 성공은 자신의 노력에 달려 있다고 본다.',
    blue: '출발선의 불평등을 해결하기 위해 국가 개입이 필요하다.',
  },
  {
    tag: 'B · 경제·정책 태도',
    red: '기업 활동의 자유는 최대한 보장해야 한다.',
    blue: '환경·노동권 보호를 위해 규제가 필요하다.',
  },
  // C. 권위·질서
  {
    tag: 'C · 권위·질서에 대한 태도',
    red: '사회의 질서를 위해 강한 법 집행이 필요하다.',
    blue: '범죄의 원인은 개인만의 문제가 아니라 사회적 구조에도 있다.',
  },
  {
    tag: 'C · 권위·질서에 대한 태도',
    red: '군대나 국가 안보는 매우 중요하다.',
    blue: '갈등은 대화와 협상을 통해 해결해야 한다고 본다.',
  },
  {
    tag: 'C · 권위·질서에 대한 태도',
    red: '규율 없는 사회는 혼란을 초래한다고 본다.',
    blue: '권위는 언제든 비판받을 수 있어야 한다.',
  },
  // D. 정체성·사회
  {
    tag: 'D · 개인 정체성·사회 관점',
    red: '사회 문제는 개인의 책임이 크다고 생각한다.',
    blue: '사회적 약자를 위한 정책이 더 강화되어야 한다.',
  },
  {
    tag: 'D · 개인 정체성·사회 관점',
    red: '한 사회에는 공통된 가치관이 있어야 한다.',
    blue: '서로 다른 가치관이 공존해도 문제없다고 본다.',
  },
  {
    tag: 'D · 개인 정체성·사회 관점',
    red: '국가 정체성은 전통을 기반으로 유지되어야 한다.',
    blue: '시대가 변하면 정체성 역시 재정의되어야 한다.',
  },
];

// ---------- 상태 ----------
let currentType = null; // 'type1' | 'type2' | 'type3'
let currentIndex = 0;
let scoreType1 = null;
let scoreType2 = null;
let scoreType3 = null;

const homeView = document.getElementById('home-view');
const testView = document.getElementById('test-view');
const resultView = document.getElementById('result-view');

const testTitleText = document.getElementById('test-title-text');
const testSubtitleText = document.getElementById('test-subtitle-text');
const questionTagEl = document.getElementById('question-tag');
const questionTextEl = document.getElementById('question-text');
const hintTextEl = document.getElementById('hint-text');
const progressLabel = document.getElementById('test-progress-label');
const progressBar = document.getElementById('progress-bar');

const btnYes = document.getElementById('answer-yes');
const btnNo = document.getElementById('answer-no');

const goHomeBtn = document.getElementById('go-home-btn');

const scoreXEl = document.getElementById('score-x');
const scoreYEl = document.getElementById('score-y');
const scoreZEl = document.getElementById('score-z');
const scoreXDesc = document.getElementById('score-x-desc');
const scoreYDesc = document.getElementById('score-y-desc');
const scoreZDesc = document.getElementById('score-z-desc');
const axisDot = document.getElementById('axis-dot');

// ---------- 유틸 ----------
function showView(view) {
  homeView.style.display = view === 'home' ? 'flex' : 'none';
  testView.style.display = view === 'test' ? 'flex' : 'none';
  resultView.style.display = view === 'result' ? 'flex' : 'none';
  goHomeBtn.style.display = view === 'home' ? 'none' : 'inline-flex';
}

function formatScore(score) {
  if (score === null || Number.isNaN(score)) return '—';
  return score.toFixed(2);
}

function normalizedScore(raw, maxAbs) {
  if (maxAbs === 0) return 0;
  return Math.max(-1, Math.min(1, raw / maxAbs));
}

// ---------- 테스트 시작 ----------
function startTest(type) {
  currentType = type;
  currentIndex = 0;

  if (type === 'type1') {
    testTitleText.textContent = '유형 1 · 신념 강화 & 정보 선택';
    testSubtitleText.textContent =
      '내 믿음을 강화하는 쪽으로 정보를 선택하는 정도를 측정합니다.';
    btnYes.textContent = '그렇다';
    btnNo.textContent = '아니다';
    hintTextEl.textContent =
      '일상적인 나의 모습을 떠올리며, 더 가까운 쪽을 선택하세요.';
  } else if (type === 'type2') {
    testTitleText.textContent = '유형 2 · 사고의 온도·색·밀도·흐름';
    testSubtitleText.textContent =
      '새로운 정보를 만났을 때 사고가 얼마나 뜨겁고, 단단하고, 고정적인지 살펴봅니다.';
    btnYes.textContent = '그렇다';
    btnNo.textContent = '아니다';
    hintTextEl.textContent =
      '최근 나의 반응을 기준으로 골라주세요. 완벽히 맞지 않아도 괜찮습니다.';
  } else {
    testTitleText.textContent = '유형 3 · 가치관 방향 (🔴 RED vs 🔵 BLUE)';
    testSubtitleText.textContent =
      '사회·경제·권위·정체성에 대한 나의 방향성을 두 입장 중 하나로 고르는 형식입니다.';
    btnYes.textContent = '🔴 선택지';
    btnNo.textContent = '🔵 선택지';
    hintTextEl.textContent =
      '두 문장 중 ‘더 내 생각과 가까운 것’을 선택하세요. 완전히 일치하지 않아도 됩니다.';
  }

  showView('test');
  renderQuestion();
}

function renderQuestion() {
  let total = 0;
  if (currentType === 'type1') total = questionsType1.length;
  else if (currentType === 'type2') total = questionsType2.length;
  else total = questionsType3.length;

  const idx = currentIndex;
  const displayIndex = idx + 1;
  progressLabel.textContent = displayIndex + ' / ' + total;
  progressBar.style.width = ((displayIndex - 1) / total) * 100 + '%';

  if (currentType === 'type1') {
    const q = questionsType1[idx];
    questionTagEl.textContent = q.tag;
    questionTextEl.textContent = q.text;
  } else if (currentType === 'type2') {
    const q = questionsType2[idx];
    questionTagEl.textContent = q.tag;
    questionTextEl.textContent = q.text;
  } else {
    const q = questionsType3[idx];
    questionTagEl.textContent = q.tag;
    questionTextEl.innerHTML =
      "<span style='color:#f97373;font-weight:600;'>🔴 " +
      q.red +
      "</span><br/><span style='color:#60a5fa;margin-top:6px;display:block;font-weight:600;'>🔵 " +
      q.blue +
      '</span>';
  }
}

function handleAnswer(value) {
  // value: +1 or -1
  if (currentType === 'type1') {
    const q = questionsType1[currentIndex];
    // yes = +1 * direction, no = -1 * direction
    const delta = value * q.direction;
    scoreType1 = (scoreType1 ?? 0) + delta;
  } else if (currentType === 'type2') {
    const q = questionsType2[currentIndex];
    const delta = value * q.direction;
    scoreType2 = (scoreType2 ?? 0) + delta;
  } else if (currentType === 'type3') {
    // value: +1 => BLUE, -1 => RED
    scoreType3 = (scoreType3 ?? 0) + value;
  }

  // 다음 질문 또는 종료
  currentIndex++;
  let total = 0;
  if (currentType === 'type1') total = questionsType1.length;
  else if (currentType === 'type2') total = questionsType2.length;
  else total = questionsType3.length;

  if (currentIndex >= total) {
    // 테스트 종료 -> 결과 화면 업데이트
    updateResultView();
    showView('result');
  } else {
    renderQuestion();
  }
}

// ---------- 결과 계산 & 표시 ----------
function updateResultView() {
  // X축: 유형1
  if (scoreType1 === null) {
    scoreXEl.textContent = '—';
    scoreXDesc.textContent = '아직 유형 1 검사를 진행하지 않았습니다.';
  } else {
    const maxAbs = questionsType1.length; // 모두 같은 방향
    const norm = normalizedScore(scoreType1, maxAbs);
    scoreXEl.textContent = formatScore(norm);
    let desc = '';
    if (norm > 0.3) {
      desc =
        '신념을 강화하는 방향으로 정보를 선택하는 경향이 강한 편입니다. 불편한 정보보다는 나를 확인시켜주는 정보를 선호할 수 있습니다.';
    } else if (norm < -0.3) {
      desc =
        '상대적으로 개방적인 편으로, 내 생각과 다른 정보도 비교적 수용하려는 경향이 있습니다.';
    } else {
      desc =
        '신념 강화와 개방적 수용 사이의 중간 지점에 가까운 편입니다. 상황에 따라 다르게 반응할 가능성이 높습니다.';
    }
    scoreXDesc.textContent = desc;
  }

  // Y축: 유형2
  if (scoreType2 === null) {
    scoreYEl.textContent = '—';
    scoreYDesc.textContent = '아직 유형 2 검사를 진행하지 않았습니다.';
  } else {
    const maxAbs = questionsType2.length;
    const norm = normalizedScore(scoreType2, maxAbs);
    scoreYEl.textContent = formatScore(norm);
    let desc = '';
    if (norm > 0.3) {
      desc =
        '사고의 온도와 밀도가 높은 편입니다. 새로운 정보를 만났을 때 감정과 신념이 강하게 작동하고, 쉽게 흔들리지 않는 편일 수 있습니다.';
    } else if (norm < -0.3) {
      desc =
        '비교적 차분하고 유연한 사고를 가진 편입니다. 뜨겁게 달아오르기보다는 한 걸음 물러서 바라보는 경향이 있습니다.';
    } else {
      desc =
        '뜨겁고 단단한 사고와 차분하고 유연한 사고 사이의 중간 정도입니다. 상황에 따라 온도와 밀도가 달라질 수 있습니다.';
    }
    scoreYDesc.textContent = desc;
  }

  // Z축: 유형3 (RED vs BLUE)
  if (scoreType3 === null) {
    scoreZEl.textContent = '—';
    scoreZDesc.textContent = '아직 유형 3 검사를 진행하지 않았습니다.';
  } else {
    // RED 선택 = -1, BLUE 선택 = +1
    const maxAbs = questionsType3.length;
    const norm = normalizedScore(scoreType3, maxAbs);
    scoreZEl.textContent = formatScore(norm);
    let desc = '';
    if (norm > 0.3) {
      desc =
        '사회·경제·권위·정체성 전반에서 BLUE(변화·평등·다양성·재구성)에 조금 더 가까운 경향이 있습니다.';
    } else if (norm < -0.3) {
      desc =
        '사회·경제·권위·정체성 전반에서 RED(전통·질서·안정·공통 가치)에 조금 더 가까운 경향이 있습니다.';
    } else {
      desc =
        'RED·BLUE 어느 한쪽으로 뚜렷하게 치우치기보다는, 항목에 따라 서로 다른 입장을 취할 가능성이 높습니다.';
    }
    scoreZDesc.textContent = desc;
  }

  // 좌표 시각화 dot 업데이트
  const normX =
    scoreType1 === null
      ? 0
      : normalizedScore(scoreType1, questionsType1.length);
  const normY =
    scoreType2 === null
      ? 0
      : normalizedScore(scoreType2, questionsType2.length);
  const normZ =
    scoreType3 === null
      ? 0
      : normalizedScore(scoreType3, questionsType3.length);

  // X: -1~1 -> 0~100
  const left = 50 + normX * 40; // 여백 조금 남김
  // Y: -1~1 -> 0~100 (normY>0 => 위쪽)
  const top = 50 - normY * 40;
  axisDot.style.left = left + '%';
  axisDot.style.top = top + '%';

  // Z는 밝기 조절 (-1~1 => 0.4~1)
  const brightness = 0.4 + ((normZ + 1) / 2) * 0.6;
  axisDot.style.filter = `brightness(${brightness})`;
}

// ---------- 이벤트 바인딩 ----------
document.querySelectorAll('.category-card').forEach((card) => {
  card.addEventListener('click', () => {
    const type = card.getAttribute('data-type');
    startTest(type);
  });
});

btnYes.addEventListener('click', () => {
  if (currentType === 'type3') {
    // RED 선택
    handleAnswer(-1);
  } else {
    handleAnswer(1);
  }
});

btnNo.addEventListener('click', () => {
  if (currentType === 'type3') {
    // BLUE 선택
    handleAnswer(1);
  } else {
    handleAnswer(-1);
  }
});

goHomeBtn.addEventListener('click', () => {
  showView('home');
});

document
  .getElementById('show-result-from-home')
  .addEventListener('click', () => {
    updateResultView();
    showView('result');
  });

document
  .getElementById('back-to-home-from-result')
  .addEventListener('click', () => {
    showView('home');
  });

// 최초엔 홈 화면
showView('home');
