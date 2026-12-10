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

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured' });
  }

  try {
    const { mode = 'node', genreLabel = '로그라이크', keywords = '', nodeType = 'root', parentContext = '', excludeTitle = '' } = req.body || {};

    const kwLine = keywords ? `반드시 녹여낼 키워드/테마: "${keywords}" (단순히 제목 앞에 붙이지 말고 메커니즘과 설정 안에 자연스럽게 녹여낼 것).` : '자유롭고 참신한 테마를 선택할 것.';
    const ctxLine = parentContext ? `현재 상위 기획 맥락:\n${parentContext}` : '';
    const exclLine = excludeTitle ? `직전 아이디어("${excludeTitle}")와는 완전히 다른 방향으로 생성할 것.` : '';

    let prompt;
    if (mode === 'expandAll') {
      prompt = `당신은 인디/상용 게임 기획자입니다.
장르: ${genreLabel}
${kwLine}
${ctxLine}

위 컨셉을 바탕으로 마인드맵의 6가지 하위 노드를 한국어로 작성하세요.
반드시 아래 JSON 형식으로만 응답하세요:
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
${ctxLine}
${exclLine}

뻔하지 않고 당장 프로토타입을 만들고 싶어지는 구체적인 아이디어를 한국어로 1개 제안하세요.
반드시 아래 JSON 형식으로만 응답하세요:
{
  "title": "20자 이내의 강렬한 제목",
  "body": "구체적인 메커니즘·재미 포인트가 드러나는 1~2문장 설명"
}`;
    }

    const models = process.env.GEMINI_MODEL
      ? [process.env.GEMINI_MODEL]
      : ['gemini-3.8-flash', 'gemini-3.8-flash-lite', 'gemini-2.5-flash'];

    let gRes, lastErr = '';
    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      gRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 1.05,
            responseMimeType: 'application/json'
          }
        })
      });
      if (gRes.ok) break;
      lastErr = await gRes.text();
      if (gRes.status !== 503 && gRes.status !== 404 && gRes.status !== 429) break;
    }

    if (!gRes || !gRes.ok) {
      return res.status(gRes ? gRes.status : 500).json({ error: 'Gemini API error', detail: lastErr.slice(0, 300) });
    }

    const data = await gRes.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);
    return res.status(200).json(parsed);
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal error' });
  }
}
