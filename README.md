# 오늘의 명언 생성기

React + Vite로 만든 간단한 명언 생성 웹앱입니다.

## 설치 및 실행

프로젝트를 처음 받은 경우, 아래 명령어를 순서대로 실행하세요:

```bash
npm install
```

### GPT API 사용하기 (AI 명언 생성)

1. `.env` 파일을 열고 OpenAI API 키를 입력하세요:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```
   - API 키 발급: https://platform.openai.com/api-keys

2. 프론트엔드와 서버를 동시에 실행:
   ```bash
   npm run dev:all
   ```
   또는 각각 별도 터미널에서 실행:
   ```bash
   # 터미널 1: 프론트엔드
   npm run dev
   
   # 터미널 2: 서버
   npm run dev:server
   ```

3. 브라우저에서 `http://localhost:5173`으로 접속하면 앱을 사용할 수 있습니다.

### 로컬 명언만 사용하기

GPT API 없이 로컬 명언만 사용하려면:
```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하면 앱을 사용할 수 있습니다.

## 사용 방법

### 로컬 명언 모드 (기본)
1. 상단의 입력창에 주제나 감정 키워드를 입력하세요 (예: "성공", "도전", "휴식")
2. "명언 생성하기" 버튼을 클릭하거나 Enter 키를 누르세요
3. 입력한 키워드와 관련된 명언이 카드 형태로 표시됩니다
4. 일치하는 태그가 없으면 일반 동기 부여 명언이 표시됩니다

### AI 명언 생성 모드
1. 상단의 토글 스위치를 클릭하여 "🤖 AI 생성" 모드로 전환하세요
2. 원하는 언어를 선택하세요 (한국어, 영어, 일본어, 중국어, 스페인어)
3. (선택사항) 주제나 감정 키워드를 입력하세요
4. "명언 생성하기" 버튼을 클릭하면 GPT API를 통해 명언이 생성됩니다

## 프로젝트 구조

```
vibe-1115-node-react-vite/
├── package.json
├── vite.config.js
├── index.html
├── .env                    # OpenAI API 키 설정 파일
├── server/
│   └── index.js            # Express 서버 (GPT API 호출)
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   └── styles.css
└── README.md
```

## 스크립트

- `npm run dev`: 프론트엔드 개발 서버 실행 (포트 5173)
- `npm run dev:server`: Express 서버 실행 (포트 3000)
- `npm run dev:all`: 프론트엔드와 서버를 동시에 실행
- `npm run build`: 프로덕션 빌드
- `npm run preview`: 빌드된 앱 미리보기

## 배포

이 프로젝트는 GitHub Pages를 통해 자동 배포됩니다.

### 배포 방법

1. GitHub 저장소에 코드를 푸시합니다:
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/junsang-dong/vibe-1115-node-react-vite.git
   git push -u origin main
   ```

2. GitHub 저장소 설정에서 Pages 활성화:
   - 저장소의 **Settings** → **Pages**로 이동
   - **Source**에서 **GitHub Actions** 선택
   - 저장하면 자동으로 배포가 시작됩니다

3. `main` 브랜치에 푸시할 때마다 자동으로 배포됩니다.

### 배포된 사이트

배포가 완료되면 다음 주소에서 앱을 확인할 수 있습니다:
- https://junsang-dong.github.io/vibe-1115-node-react-vite/

### 기능

- ✅ 키워드 기반 명언 생성 (로컬 명언)
- ✅ GPT API를 활용한 AI 명언 생성
- ✅ 다국어 지원 (한국어, 영어, 일본어, 중국어, 스페인어)
- ✅ 명언 저장 (localStorage)
- ✅ 저장된 명언 목록 보기
- ✅ 저장된 명언 삭제

