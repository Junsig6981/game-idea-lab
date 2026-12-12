// Vercel Serverless Function: POST /api/generate
// Env: GEMINI_API_KEY (from Google AI Studio - free tier available)

const TYPE_DESC = {
  root: '게임의 핵심 코어 컨셉 (한 줄 제목 + 시스템/목표/대가 설명)',
  loop: '코어 루프 (플레이어가 반복하는 핵심 순환 구조)',
  story: '스토리 훅 (세계관 도입부, 갈등, 또는 반전)',
  twist: '시스템 비틀기 (기존 장르 문법을 깨는 독창적 기믹)',
  econ: '재화·성장/BM (인게임 경제, 보상, 성장 구조)',
  level: '레벨·스테이지 (맵 구조, 진행 방식, 기믹)',
  art: '아트·연출/사운드 (비주얼 톤앤매너와 오디오 감성)',
  ref: '타겟·레퍼런스 (어울리는 기존 게임 믹스 + 핵심 타겟 유저)'
};

// ── 🎯 히트 유형 진단 (6+1) ─────────────────────────────────────
const HIT_ORDER = ['graphics', 'highconcept', 'addictive', 'depth', 'niche', 'sandbox', 'friendslop'];
const HIT_LABEL = {
  graphics: '① 아름다운 그래픽',
  highconcept: '② 하이 콘셉트',
  addictive: '③ 엄청난 중독성',
  depth: '④ 끝없는 깊이',
  niche: '⑤ 소외된 팬층 챙기기',
  sandbox: '⑥ 웃긴 샌드박스',
  friendslop: '+1 프렌드슬롭'
};
const HIT_STRENGTHS = ['강', '중', '약', '없음'];

const HIT_FRAMEWORK = `① 아름다운 그래픽 — 스크린샷·움짤 한 장으로 "와" (증명: 개발 중 화면/GIF를 출시 한참 전부터 공개)
② 하이 콘셉트 — 한두 문장만 듣고 "해보고 싶다" (증명: 한 줄 소개, 무료판·짧은 체험)
③ 엄청난 중독성 — 스샷은 평범, 한 판 하면 못 끊음 (증명: 데모·스트리머 플레이 영상)
④ 끝없는 깊이 — 시스템이 이야기를 계속 생성 (증명: 멀리서 잡은 한 컷, 플레이어 스토리)
⑤ 소외된 팬층 챙기기 — "우리가 기다리던 그 게임" (증명: 그 팬덤이 모이는 커뮤니티)
⑥ 웃긴 샌드박스 — 물리·버그·폭발로 웃긴 장면이 계속 터짐 (증명: 플레이어가 만든 클립)
+1 프렌드슬롭 — 친구들과 음성 채팅하며 같이 망가짐 (증명: 친구 넷이 함께 구매, 방송)`;

function buildIdeaText(idea) {
  const i = idea || {};
  const lines = [];
  if (i.title) lines.push(`제목/코어: ${i.title}`);
  if (i.body) lines.push(`설명: ${i.body}`);
  if (i.keywords) lines.push(`키워드: ${i.keywords}`);
  if (i.description) lines.push(`문장으로 쓴 컨셉: ${i.description}`);
  const nodes = Array.isArray(i.nodes) ? i.nodes.slice(0, 18) : [];
  if (nodes.length) {
    lines.push('보드 노드:');
    const TYPE = { root: '코어', loop: '코어 루프', story: '스토리 훅', twist: '시스템 비틀기', econ: '재화·성장', level: '레벨·맵', art: '아트·연출', ref: '타겟·레퍼런스' };
    nodes.forEach(n => {
      if (!n) return;
      const t = TYPE[n.type] || n.type || '노드';
      lines.push(`- [${t}] ${n.title || ''}${n.body ? ' — ' + n.body : ''}`);
    });
  }
  return lines.join('\n') || '(보드가 비어 있음)';
}

function cleanStrength(s) {
  const v = String(s || '').trim();
  if (HIT_STRENGTHS.indexOf(v) >= 0) return v;
  if (/^강/.test(v)) return '강';
  if (/^중/.test(v)) return '중';
  if (/^약/.test(v)) return '약';
  return '없음';
}

function normalizeDiagnosis(raw) {
  const d = (raw && typeof raw === 'object') ? raw : {};
  const rawTypes = Array.isArray(d.types) ? d.types : [];
  const types = HIT_ORDER.map(key => {
    const found = rawTypes.find(t => t && (t.key === key));
    const f = found || {};
    return {
      key,
      label: HIT_LABEL[key],
      strength: cleanStrength(f.strength),
      evidence: String(f.evidence || f.reason || '이 유형의 근거가 응답에 없습니다.').slice(0, 200)
    };
  });
  const side = s => {
    if (!s || typeof s !== 'object') return null;
    const key = HIT_ORDER.indexOf(s.key) >= 0 ? s.key : null;
    if (!key) return null;
    return { key, label: HIT_LABEL[key], strength: cleanStrength(s.strength) };
  };
  let primary = side(d.primary);
  if (!primary) {
    const rank = { '강': 0, '중': 1, '약': 2, '없음': 3 };
    const top = types.slice().sort((a, b) => rank[a.strength] - rank[b.strength])[0];
    primary = { key: top.key, label: top.label, strength: top.strength };
  }
  let secondary = side(d.secondary);
  if (secondary && secondary.key === primary.key) secondary = null;

  let proof = d.proof;
  if (typeof proof === 'string') proof = [{ medium: proof, why: '' }];
  if (!Array.isArray(proof)) proof = [];
  proof = proof.filter(p => p && (p.medium || typeof p === 'string'))
    .map(p => (typeof p === 'string' ? { medium: p, why: '' } : { medium: String(p.medium || ''), why: String(p.why || '') }))
    .slice(0, 3);
  if (!proof.length) proof = [{ medium: '주 유형에 맞는 매체 1개를 먼저 정하세요.', why: '' }];

  const risks = (Array.isArray(d.risks) ? d.risks : (d.risk ? [d.risk] : [])).map(r => String(r)).filter(Boolean).slice(0, 3);
  const nextActions = (Array.isArray(d.nextActions) ? d.nextActions : (Array.isArray(d.actions) ? d.actions : [])).map(a => String(a)).filter(Boolean).slice(0, 3);

  return {
    summary: String(d.summary || `${primary.label} 중심의 기획입니다.`),
    primary,
    secondary,
    hook: String(d.hook || '공유 훅이 아직 한 문장으로 정리되지 않았습니다 — 이것이 가장 큰 리스크입니다.'),
    types,
    proof,
    risks: risks.length ? risks : ['공유 훅이 안 보이면 그것이 가장 큰 리스크입니다.'],
    nextActions: nextActions.length ? nextActions : ['주 유형 매체 1개에 이번 주 안에 실제로 한 번 올려 반응을 기록하세요.'],
    closing: String(d.closing || '스스로에게: 지금 이 게임에서 남에게 퍼뜨리고 싶어지는 요소는 무엇인가요?'),
    _src: 'ai'
  };
}

function parseJsonLoose(text) {
  try { return JSON.parse(text); } catch {}
  const fence = String(text || '').replace(/```json/gi, '```').split('```').filter(s => s.trim().startsWith('{'))[0];
  if (fence) { try { return JSON.parse(fence); } catch {} }
  const s = String(text || '').indexOf('{');
  const e = String(text || '').lastIndexOf('}');
  if (s >= 0 && e > s) { try { return JSON.parse(String(text).slice(s, e + 1)); } catch {} }
  throw new Error('JSON parse failed');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured' });
  }

  try {
    const { mode = 'node', genreLabel = '로그라이크', keywords = '', description = '', nodeType = 'root', parentContext = '', excludeTitle = '', idea = null } = req.body || {};

    const kwLine = keywords ? `반드시 녹여낼 키워드/테마: "${keywords}" (단어가 여러 개면 하나도 빠뜨리지 말고 메커니즘과 설정 안에 각각 자연스럽게 녹여낼 것).` : '자유롭고 참신한 테마를 선택할 것.';
    const descLine = description ? `사용자가 문장으로 쓴 컨셉(이 상황을 게임의 코어로 삼을 것): "${description}"` : '';
    const ctxLine = parentContext ? `현재 상위 기획 맥락:\n${parentContext}` : '';
    const exclLine = excludeTitle ? `직전 아이디어("${excludeTitle}")와는 완전히 다른 방향으로 생성할 것.` : '';

    let prompt;
    if (mode === 'diagnose') {
      prompt = `당신은 인디 게임 마케팅 진단관입니다. Chris Zukowski(How To Market A Game)의 "잘 팔리는 인디 게임 6가지 유형(+프렌드슬롭)" 틀로 아래 기획을 진단하세요.

장르: ${genreLabel}

[현재 보드]
${buildIdeaText(idea)}
${description ? `\n[사용자가 문장으로 쓴 컨셉]\n"${description}" — 이 문장의 상황·인물·규칙을 기획의 코어로 보고 진단하세요. 보드 문장보다 이 문장과 어긋나는 부분이 있으면 리스크로 짚어 주세요.\n` : ''}
[7개 유형]
${HIT_FRAMEWORK}

[진단 절차]
1. 기획을 한 문장으로 요약한다. 한 줄로 그림이 그려지면 ② 하이 콘셉트 후보다.
2. 7개 유형 각각에 강/중/약/없음 중 하나를 매기고, 보드에 실제로 적힌 표현을 인용해 한 줄 근거를 쓴다. 재료가 없는 유형은 "없음"으로 솔직히 쓰고 무엇을 넣어야 하는지 한 조각 덧붙인다.
3. 주 유형 1개 + 보조 유형 최대 1개를 고른다.
4. 공유 훅을 한 문장으로 쓴다: "플레이어가 친구에게 ___라고 말하거나 ___를 보여주고 싶어진다." 훅이 안 보이면 그것이 가장 큰 리스크라고 솔직히 쓴다.
5. 주 유형에 맞는 증명 매체를 제안한다 (GIF/스크린샷, 한 줄 피치·무료판, 데모·스트리머, 원거리 한 컷, 팬 커뮤니티, 클립, 친구 단위 구매).
6. 유형별 함정을 경고한다: 장르 섞기(→ 하나만 극단으로), 첫 작품으로 깊이형, 스크린샷만으로 중독형 홍보, 팬덤 검증 없이 팬층형.
7. 다음 행동은 3가지 이내, 이번 주에 할 수 있는 구체적인 것으로.

반드시 아래 JSON 형식으로만 응답하세요 (types는 위 7개 순서로 전부):
{
  "summary": "한 줄 요약",
  "primary": { "key": "highconcept", "label": "② 하이 콘셉트", "strength": "강" },
  "secondary": { "key": "addictive", "label": "③ 엄청난 중독성", "strength": "중" },
  "hook": "플레이어가 친구에게 ___라고 말하거나 ___를 보여주고 싶어진다.",
  "types": [
    { "key": "graphics", "label": "① 아름다운 그래픽", "strength": "중", "evidence": "한 줄 근거" },
    { "key": "highconcept", "label": "② 하이 콘셉트", "strength": "강", "evidence": "..." },
    { "key": "addictive", "label": "③ 엄청난 중독성", "strength": "중", "evidence": "..." },
    { "key": "depth", "label": "④ 끝없는 깊이", "strength": "약", "evidence": "..." },
    { "key": "niche", "label": "⑤ 소외된 팬층 챙기기", "strength": "약", "evidence": "..." },
    { "key": "sandbox", "label": "⑥ 웃긴 샌드박스", "strength": "없음", "evidence": "..." },
    { "key": "friendslop", "label": "+1 프렌드슬롭", "strength": "없음", "evidence": "..." }
  ],
  "proof": [ { "medium": "증명 매체", "why": "왜 이 매체인지 한 줄" } ],
  "risks": [ "함정·리스크 경고" ],
  "nextActions": [ "행동 1", "행동 2", "행동 3" ],
  "closing": "스스로에게 던질 마무리 질문"
}
secondary는 없으면 null로 두세요. strength는 강/중/약/없음 중 하나만 쓰세요.`;
    } else if (mode === 'expandAll') {
      prompt = `당신은 인디/상용 게임 기획자입니다.
장르: ${genreLabel}
${kwLine}
${descLine}
${ctxLine}

위 컨셉을 바탕으로 마인드맵의 6가지 하위 노드를 한국어로 작성하세요.
${description ? '사용자의 문장 컨셉이 있으면 6개 노드가 모두 그 상황(인물·장소·규칙)에서 이어지게 하고, 각 노드 본문 첫머리에서 그 상황과 어떻게 붙는지 드러내세요.\n' : ''}반드시 아래 JSON 형식으로만 응답하세요:
{
  "items": [
    { "type": "loop", "title": "15자 이내 핵심 제목", "body": "1~2문장 구체적 설명" },
    { "type": "story", "title": "...", "body": "..." },
    { "type": "twist", "title": "...", "body": "..." },
    { "type": "econ", "title": "...", "body": "..." },
    { "type": "level", "title": "...", "body": "..." },
    { "type": "art", "title": "...", "body": "..." }
  ]
}`;
    } else {
      const desc = TYPE_DESC[nodeType] || TYPE_DESC.root;
      prompt = `당신은 인디/상용 게임 기획자입니다.
장르: ${genreLabel}
생성할 항목: ${desc}
${kwLine}
${descLine}
${ctxLine}
${exclLine}

뻔하지 않고 당장 프로토타입을 만들고 싶어지는 구체적인 아이디어를 한국어로 1개 제안하세요.
${description ? '사용자의 문장 컨셉이 있으면 그것을 코어로 삼고, 키워드가 있으면 그것도 함께 엮으세요.\n' : ''}반드시 아래 JSON 형식으로만 응답하세요:
{
  "title": "20자 이내의 강렬한 제목",
  "body": "구체적인 메커니즘·재미 포인트가 드러나는 1~2문장 설명"
}`;
    }

    const models = process.env.GEMINI_MODEL
      ? [process.env.GEMINI_MODEL]
      : ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];

    // 한 모델이 응답하지 않을 때 요청을 오래 잡고 있으면 화면이 멈춘 것처럼 보인다.
    // 22초를 넘기면 그 시도를 버리고(다음 모델 또는 오류 응답) 클라이언트가 로컬 엔진으로 넘어간다.
    const ATTEMPT_TIMEOUT_MS = 22000;
    let gRes = null, lastErr = '';
    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      try {
        gRes = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: mode === 'diagnose' ? 0.7 : 1.05,
              responseMimeType: 'application/json'
            }
          }),
          signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS)
        });
      } catch (e) {
        gRes = null;
        lastErr = `request failed: ${(e && e.message) || e}`;
        continue;
      }
      if (gRes.ok) break;
      lastErr = await gRes.text();
      if (gRes.status !== 503 && gRes.status !== 404 && gRes.status !== 429) break;
    }

    if (!gRes || !gRes.ok) {
      return res.status(gRes ? gRes.status : 500).json({ error: 'Gemini API error', detail: lastErr.slice(0, 300) });
    }

    const data = await gRes.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = parseJsonLoose(rawText);
    if (mode === 'diagnose') {
      return res.status(200).json(normalizeDiagnosis(parsed));
    }
    return res.status(200).json(parsed);
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal error' });
  }
}
