# 🎮 게임 아이디어 랩 (Vercel + Gemini API)

장르별 게임 기획 마인드맵 & AI 브레인스토밍 웹앱입니다.

지원 장르(9종): ⚔️ 로그라이크 · 🏪 타이쿤·경영 · 🏃 협동 탈출·로블록스 · 🃏 덱빌더·전략 · 📖 내러티브·미스터리 · 🧩 퍼즐·플랫포머 · 🛡️ 수집형·턴제 RPG · 🐉 RPG · 🎯 FPS

## 🎯 히트 유형 진단 (6+1)

현재 보드를 "잘 팔리는 인디 게임 6가지 유형(+프렌드슬롭)" 틀로 진단합니다. Chris Zukowski(How To Market A Game)의 분류를 MGD 영상 기준으로 정리한 틀입니다.

- 유형: ① 아름다운 그래픽 ② 하이 콘셉트 ③ 엄청난 중독성 ④ 끝없는 깊이 ⑤ 소외된 팬층 챙기기 ⑥ 웃긴 샌드박스 +1 프렌드슬롭
- 출력: 한 줄 요약, 주 유형 1개 + 보조 유형 최대 1개, 공유 훅 한 문장, 7개 유형별 강도(강/중/약/없음)와 근거, 증명 매체, 리스크·함정, 다음 행동 3가지
- `POST /api/generate`에 `mode: "diagnose"` + `idea`(제목·설명·키워드·노드 목록)를 보내면 Gemini가 진단 JSON을 돌려줍니다. API 키가 없거나 실패하면 `public/engine.js`의 `IdeaEngine.diagnoseIdea()`가 같은 형식으로 로컬 진단합니다.
- 진단 결과는 한 장 기획서(📋)에 "진단 포함" 체크로 함께 내보낼 수 있습니다.

## 무료 배포 3단계
1. **Gemini 무료 API 키 발급**: [Google AI Studio](https://aistudio.google.com/apikey)에서 `Create API key`로 키 발급 (무료 티어 제공).
2. **GitHub에 폴더 업로드**: 이 폴더(`game-idea-lab`)를 새 GitHub 저장소에 올립니다.
3. **Vercel 배포**: [Vercel](https://vercel.com)에서 해당 저장소를 Import하고, **Environment Variables**에 아래 변수를 추가한 뒤 Deploy:
   - `GEMINI_API_KEY` = 발급받은 API 키
   - (선택) `GEMINI_MODEL` = `gemini-3.8-flash` (기본값)

> API 키가 없거나 일시적으로 한도를 넘기면 자동으로 내장 조합 엔진으로 동작합니다.
