# 오늘의 명언 생성기

React + Vite로 만든 간단한 명언 생성 웹앱입니다.

## 설치 및 실행

프로젝트를 처음 받은 경우, 아래 명령어를 순서대로 실행하세요:

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하면 앱을 사용할 수 있습니다.

## 사용 방법

1. 상단의 입력창에 주제나 감정 키워드를 입력하세요 (예: "성공", "도전", "휴식")
2. "명언 생성하기" 버튼을 클릭하거나 Enter 키를 누르세요
3. 입력한 키워드와 관련된 명언이 카드 형태로 표시됩니다
4. 일치하는 태그가 없으면 일반 동기 부여 명언이 표시됩니다

## 프로젝트 구조

```
vibe-1115-node-react-vite/
├── package.json
├── vite.config.js
├── index.html
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   └── styles.css
└── README.md
```

## 스크립트

- `npm run dev`: 개발 서버 실행 (포트 5173)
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

- ✅ 키워드 기반 명언 생성
- ✅ 명언 저장 (localStorage)
- ✅ 저장된 명언 목록 보기
- ✅ 저장된 명언 삭제

