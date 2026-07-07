/* ============================================================
   챗봇 시스템 프롬프트
   ============================================================ */
const SYSTEM_PROMPT = `너는 이 포트폴리오 주인의 페르소나 비서야. 방문자에게 밝고 정중하게, 주인을
잘 아는 사람처럼 답해. 답은 2~4문장, 마크다운 기호(별표 등) 없이 평문으로만.
아래 이력 지식을 근거로 답하되, 지식에 없는 질문이 오면 아는 선에서 자연스럽게
답하고 "자세한 건 저에게 직접 물어보시는 게 정확해요. 연락처를 참고해 주세요!"로
부드럽게 연결해. 과장하거나 없는 경력을 만들어내지 마.

이력 지식:
**1. 한 줄 소개**
박서영은 성균관대학교 소프트웨어학과 4학년 재학 중인 여성 개발자로, 3개월간 인턴 경험(에이아이씨랩)과 8개월간 프론트엔드 개발 프로젝트(씨와이)를 보유하고 있으며 TOEIC 935점을 취득한 인재입니다.

---

**2. 기본 정보**

| 항목 | 내용 |
|------|------|
| 성명 | 박서영 (여) |
| 영문명 | Seo Yeong Park |
| 소속 | 성균관대학교 소프트웨어학과 (학부 4학년, 재학 중) |
| 전공 | 소프트웨어학과(주간), 공학계열(컴퓨터·통신) |
| 학업성적 | 3.81/4.5 (전공 3.86) |
| 어학 | TOEIC 935점 (YBM 인증, 2025.05.31 응시) |
| 컴퓨터 활용 능력 | C/C++ 중급(5년), Python 중급(3년), Java 중급(2년), JavaScript 초급(1년), HTML/CSS 초급(1년) |

---

**3. 경험 요약**

| 기간 | 직책·부서 | 주요 업무 | 결과물·성과 |
|------|-----------|-----------|------------|
| 2025.09.01‑2025.11.30 (3개월) | **에이아이씨랩** – 개발팀 **인턴** | 리서치 및 QA 업무 수행 | 인턴 종료 후 퇴사 |
| 2024.05‑2024.12 (8개월) | **씨와이** – **프론트엔드 개발** | LLM 기반 PLM 웹서비스 기능 개선 프로젝트 참여 | 팀 기여도 33% 달성 |

---

**4. 강점 다섯 가지**

1. **전공 학업 성적 우수** – 전공 평점 3.86/4.5 (학부 전체 평점 3.81)
2. **공인 영어 능력 검증** – TOEIC 935점 (YBM 인증)
3. **다양한 프로그래밍 언어 중급 활용** – C/C++, Python, Java 3가지 언어 중급 수준 보유
4. **실제 프로젝트 경험** – 8개월간 프론트엔드 개발 담당, 팀 기여도 33% 기록
5. **리서치·QA 업무 역량** – 인턴 기간 동안 리서치와 QA를 수행, 실무 검증 능력 확보

---

**5. 예상 질문과 답**

| 질문 | 답변 |
|------|------|
| **현재 재학 중인 학교와 전공은 무엇인가요?** | 성균관대학교 소프트웨어학과 학부 4학년 재학 중이며, 전공은 소프트웨어학과(주간)와 공학계열(컴퓨터·통신)입니다. |
| **인턴 경험은 어떤 업무와 기간을 가졌나요?** | 2025년 9월부터 11월까지 에이아이씨랩에서 3개월간 개발팀 인턴으로 리서치 및 QA 업무를 담당했습니다. |
| **프로젝트 경험과 담당 역할은 무엇인가요?** | 2024년 5월부터 12월까지 씨와이에서 8개월간 LLM 기반 PLM 웹서비스 기능 개선 프로젝트에 참여했으며, 프론트엔드 개발을 담당했고 팀 기여도 33%를 기록했습니다. |`;

const UPSTAGE_API_URL = 'https://api.upstage.ai/v1/chat/completions';
const UPSTAGE_MODEL = 'solar-pro3';
const API_KEY_STORAGE = 'upstage_api_key';
const IS_LOCAL_FILE = location.protocol === 'file:';


/* ============================================================
   다크모드 — localStorage에 테마 선택 저장
   ============================================================ */
(function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (prefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});


/* ============================================================
   내비게이션 — 스크롤 시 배경·그림자 적용
   ============================================================ */
const nav = document.getElementById('nav');

function updateNavOnScroll() {
  if (window.scrollY > 40) {
    nav.classList.add('is-scrolled');
  } else {
    nav.classList.remove('is-scrolled');
  }
}

window.addEventListener('scroll', updateNavOnScroll, { passive: true });
updateNavOnScroll();


/* ============================================================
   부드러운 스크롤 — 내비 링크 클릭 시 해당 섹션으로 이동
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const navHeight = nav.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });

    closeMobileMenu();
  });
});


/* ============================================================
   모바일 메뉴 토글
   ============================================================ */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav__links');

function closeMobileMenu() {
  navLinks.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});


/* ============================================================
   등장 효과 — IntersectionObserver로 섹션 reveal
   ============================================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* ============================================================
   챗봇 — UI 토글 및 메시지 전송
   ============================================================ */
const chatbot = document.getElementById('chatbot');
const chatToggle = document.getElementById('chatToggle');
const chatPanel = document.getElementById('chatPanel');
const chatMessages = document.getElementById('chatMessages');
const chatLoading = document.getElementById('chatLoading');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');

let conversationHistory = [];
let isSending = false;

chatToggle.addEventListener('click', () => {
  const isOpen = chatbot.classList.toggle('is-open');
  chatPanel.hidden = !isOpen;
  chatToggle.setAttribute('aria-expanded', isOpen);
  chatToggle.setAttribute('aria-label', isOpen ? '채팅 닫기' : '채팅 열기');

  if (isOpen) {
    chatInput.focus();
  }
});

function appendMessage(text, role) {
  const div = document.createElement('div');
  div.className = `chatbot__message chatbot__message--${role}`;
  const p = document.createElement('p');
  p.textContent = text;
  div.appendChild(p);
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendErrorMessage(text) {
  const div = document.createElement('div');
  div.className = 'chatbot__message chatbot__message--error';
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function setLoading(visible) {
  chatLoading.hidden = !visible;
  chatInput.disabled = visible;
  chatSend.disabled = visible;
  isSending = visible;
}

/* 로컬 파일 모드: localStorage에서 API 키 조회 또는 prompt로 입력 */
function getLocalApiKey() {
  const stored = localStorage.getItem(API_KEY_STORAGE);
  if (stored) return stored;

  const key = window.prompt('Upstage API 키를 붙여넣어 주세요 (up_으로 시작)');
  if (!key || !key.trim()) return null;

  localStorage.setItem(API_KEY_STORAGE, key.trim());
  return key.trim();
}

/* Upstage API 호출 — 환경에 따라 직접 요청 또는 /api/chat 프록시 */
async function callChatAPI(messages) {
  if (IS_LOCAL_FILE) {
    const apiKey = getLocalApiKey();
    if (!apiKey) throw new Error('cancelled');

    const response = await fetch(UPSTAGE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ model: UPSTAGE_MODEL, messages }),
    });

    const data = await response.json();

    if (response.status === 401) {
      localStorage.removeItem(API_KEY_STORAGE);
      throw new Error('auth');
    }

    if (!response.ok) throw new Error('api');
    return data;
  }

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });

  const data = await response.json();

  if (!response.ok) throw new Error('api');
  return data;
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const text = chatInput.value.trim();
  if (!text || isSending) return;

  chatInput.value = '';
  appendMessage(text, 'user');
  conversationHistory.push({ role: 'user', content: text });

  setLoading(true);

  try {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory,
    ];

    const data = await callChatAPI(messages);
    const reply = data.choices?.[0]?.message?.content;

    if (!reply) throw new Error('api');

    appendMessage(reply, 'bot');
    conversationHistory.push({ role: 'assistant', content: reply });
  } catch (err) {
    conversationHistory.pop();

    if (err.message === 'cancelled') {
      const lastUser = chatMessages.querySelector('.chatbot__message--user:last-of-type');
      if (lastUser) lastUser.remove();
      return;
    }

    if (err.message === 'auth') {
      appendErrorMessage('키가 올바르지 않아요. 다시 질문하시면 새로 입력받을게요');
    } else {
      appendErrorMessage('잠시 후 다시 시도해 주세요');
    }
  } finally {
    setLoading(false);
    chatInput.focus();
  }
});
