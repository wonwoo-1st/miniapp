# 🐶 Dog Mini-App Workspace

강아지 보호자를 위한 4가지 미니앱을 모은 모바일 웹(PWA) 프로젝트입니다.

## 미니앱 구성

| # | 미니앱 | 설명 |
|---|--------|------|
| 1 | AI 코 관상 (`/physiognomy`) | 강아지 얼굴 사진을 분석해 코 모양, 색상, 콧구멍 균형, 주변 털을 기반으로 한 운세와 등급(상/중/하)을 생성 |
| 2 | 다꾸 감성 프로필 (`/profile`) | 생일, 몸무게, 성격, 좋아하는 활동 등을 입력해 폴라로이드+마스킹테이프 스타일의 다이어리 프로필 카드를 생성 |
| 3 | 응원 메시지 카드 (`/healing-card`) | 사진 위에 반짝이 필터와 캘리그라피 힐링 문구를 합성한 카드를 생성 |
| 4 | 미니미 사진관 (`/mini-me`) | 누끼(배경 제거)를 따고 30% 크기로 축소한 미니미 강아지 3~4마리를 원본 주변에 합성 |

## 시스템 아키텍처

- **Frontend**: Next.js (App Router) + Tailwind CSS, 모바일/SNS 공유 최적화
- **Backend**: Python FastAPI (Google Cloud Run / App Engine 배포 가능)
- **AI / 외부 API**: Vision API + LLM(GPT-4o, Claude 3.5 Sonnet 등), RemBG / Stable Diffusion
- **Storage**: Firebase 또는 Google Cloud Storage

## 디렉토리 구조

```
dog-miniapp-workspace/
├── frontend/          # Next.js 프론트엔드 (UI/UX)
├── backend/           # Python FastAPI 백엔드 (AI 및 이미지 처리)
└── infrastructure/    # 배포 설정 (Dockerfile, app.yaml)
```

## 빠르게 시작하기

### Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

프론트는 `http://localhost:3000`, 백엔드는 `http://localhost:8000` 에서 확인할 수 있습니다.

## 환경 변수

| 변수 | 설명 |
|------|------|
| `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` | LLM 호출용 API 키 |
| `GCP_PROJECT_ID` | Google Cloud 프로젝트 ID |
| `GCS_BUCKET` | 결과물 이미지 업로드 버킷 |
| `NEXT_PUBLIC_API_BASE_URL` | 프론트엔드가 호출할 백엔드 URL |
