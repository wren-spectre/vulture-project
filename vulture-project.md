# Vulture Project

사내에서 사용하는 웹사이트 및 로컬 소프트웨어 링크를 한눈에 모아볼 수 있는 **웹 기반 링크 런처**입니다.
별도 서버나 DB 없이 브라우저에서 파일을 직접 열어 사용하며, 데이터는 로컬 JS 파일로 관리합니다.

---

## 프로젝트 구조

```
vulture-project/
├── index.html                      # 메인 페이지
├── style.css                       # Nordic Minimalism 테마 스타일
├── app.js                          # 핵심 로직 (검색, 렌더링, 단축키 등)
├── sites.js                        # 사이트/앱 데이터 (JS 변수 형태)
├── start.bat                       # index.html을 브라우저에서 열기
├── launcher.bat                    # vulture:// 프로토콜 핸들러 (로컬 앱 실행)
├── register_vulture_protocol.reg   # vulture:// 프로토콜 등록 (최초 1회)
└── unregister_vulture_protocol.reg # vulture:// 프로토콜 삭제
```

---

## 주요 기능

### UI / 검색
- 아이콘 그리드 : 앱/사이트를 아이콘 카드 형태로 그리드 레이아웃으로 표시
- 실시간 검색 : 이름 및 태그 기반 필터링, 결과 수 실시간 표시
- 한국어 우선 정렬 : 한글 이름 → 영문 이름 알파벳순으로 자동 정렬
- ESC 키 : 검색창의 검색어를 즉시 초기화
- `/` 키 : 어디서든 `/`를 누르면 검색창에 자동 포커스
- X 버튼 : 검색어가 있을 때 우측에 X 버튼 표시, 클릭 시 초기화
- 이니셜 아이콘 : logo 미지정 시 이름 첫 글자로 자동 아이콘 생성 (한글 포함)
- 이름 마퀴 효과 : 카드 이름이 길 경우 hover 시 텍스트 스크롤 애니메이션
- 이미지 아이콘 : logo 경로 지정 시 PNG/JPG 이미지로 아이콘 표시 (흰 배경 자동 적용)
- Toast 알림 : 오류 발생 시 하단에 알림 메시지 표시

### 디자인

- **Nordic Minimalism** 다크 테마 (`#0D0F12` 배경, Arctic Blue 강조색)
- **Google Fonts**: Story Script (헤더), Gowun Batang (본문), Inter (UI)
- 카드 hover 시 `scale + translateY` 애니메이션
- 커스텀 스크롤바, 페이드인 카드 등장 효과

---

## 데이터 관리 — `sites.js`

```js
const SITES_DATA = [
    {
        name: "Google",                          // 표시 이름 (필수)
        url: "https://www.google.com",           // 웹 주소 (필수)
        tags: ["검색", "search", "포털"],         // 검색어 태그 (필수)
        logo: "",                                // 아이콘 이미지 경로 (선택, 비우면 이니셜 자동 생성)
        type: "web",                             // "web" 또는 "app"
        color: "#1a73e8"                         // 이니셜 아이콘 배경색 (선택)
    },
    {
        name: "Adobe Acrobat",
        url: "vulture://launch?C:/Program Files/Adobe/Acrobat DC/Acrobat/Acrobat.exe",
        tags: ["PDF", "adobe"],
        logo: "",
        type: "app",                             // 로컬 앱: vulture:// 프로토콜 사용
        color: "#FF0000"
    }
];
```

> - `logo`를 비워두면 `color` 값을 배경으로 한 이니셜 아이콘이 자동 생성됩니다.
> - `color`도 비워두면 이름 기반 해시로 16가지 프리셋 색상 중 하나가 자동 배정됩니다.

---

## 로컬 앱 실행 — Custom URI Scheme

웹 브라우저 보안 정책상 `.exe`를 직접 실행할 수 없으므로, `vulture://` 커스텀 프로토콜을 사용합니다.

### 동작 흐름

```
카드 클릭
  → location.href = "vulture://launch?C:/경로/앱.exe"
  → Windows 레지스트리에서 vulture:// 핸들러 조회
  → launcher.bat 실행
  → PowerShell로 경로 추출 + URL 디코딩 + Start-Process 실행
```

### 최초 설정 (PC 당 1회)

1. `register_vulture_protocol.reg` 더블클릭 → "예"
2. 브라우저 재시작

이후에는 `index.html`만 열면 자동으로 동작합니다.

### 프로젝트 폴더 이동 시

1. `register_vulture_protocol.reg`의 `launcher.bat` 경로를 새 경로로 수정
2. `.reg` 파일 재등록 (기존 값이 덮어써짐)

또는 `unregister_vulture_protocol.reg`로 삭제 후 재등록.

---

## 실행 방법

```bat
start index.html
```

또는 `start.bat`을 더블클릭하면 기본 브라우저에서 열립니다.

---

## 참고 사항

- 별도 서버 불필요 — `file://` 프로토콜로 직접 실행
- DB 없음 — `sites.js` 파일을 직접 편집하여 항목 관리
- 보안 — 외부 네트워크 통신 없음, 로컬 파일만 사용
- `type: "web"` 항목만 사용할 경우 `.reg` 등록 불필요
