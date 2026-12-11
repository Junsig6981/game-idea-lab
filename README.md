# 🎮 게임 아이디어 랩 (Vercel + Gemini API)

장르별 게임 기획 마인드맵 & AI 브레인스토밍 웹앱입니다.

지원 장르(9종): ⚔️ 로그라이크 · 🏪 타이쿤·경영 · 🏃 협동 탈출·로블록스 · 🃏 덱빌더·전략 · 📖 내러티브·미스터리 · 🧩 퍼즐·플랫포머 · 🛡️ 수집형·턴제 RPG · 🐉 RPG · 🎯 FPS

## 무료 배포 3단계
1. **Gemini 무료 API 키 발급**: [Google AI Studio](https://aistudio.google.com/apikey)에서 `Create API key`로 키 발급 (무료 티어 제공).
2. **GitHub에 폴더 업로드**: 이 폴더(`game-idea-lab`)를 새 GitHub 저장소에 올립니다.
3. **Vercel 배포**: [Vercel](https://vercel.com)에서 해당 저장소를 Import하고, **Environment Variables**에 아래 변수를 추가한 뒤 Deploy:
   - `GEMINI_API_KEY` = 발급받은 API 키
   - (선택) `GEMINI_MODEL` = `gemini-3.8-flash` (기본값)

> API 키가 없거나 일시적으로 한도를 넘기면 자동으로 내장 조합 엔진으로 동작합니다.
