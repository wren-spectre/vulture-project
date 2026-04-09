// ============================================================
//  VULTURE LINKS DATA
//  이 파일을 편집하여 사이트/앱 항목을 추가/수정/삭제하세요.
//
//  각 항목의 필드 설명:
//    name   : 표시될 이름 (필수)
//    url    : 클릭 시 열릴 주소 (필수, type이 "web"일 때)
//    tags   : 검색에 사용될 태그 배열 (필수)
//    logo   : 아이콘 이미지 경로 (선택, 예: "data/logos/google.png")
//             비워두면 이름 첫 글자로 자동 아이콘 생성
//    type   : "web" (기본값) 또는 "app"
//    color  : 이니셜 아이콘 배경색 (선택, 예: "#1a73e8")
// ============================================================

const SITES_DATA = [
    {
        name: "Google",
        url: "https://www.google.com",
        tags: ["검색", "search", "포털"],
        logo: "",
        type: "web",
        color: "#1a73e8"
    },
    {
        name: "GitHub",
        url: "https://github.com",
        tags: ["개발", "dev", "코드", "repository", "git"],
        logo: "",
        type: "web",
        color: "#24292e"
    },
    {
        name: "YouTube",
        url: "https://www.youtube.com",
        tags: ["동영상", "video", "미디어"],
        logo: "",
        type: "web",
        color: "#ff0000"
    },
    {
        name: "Notion",
        url: "https://notion.so",
        tags: ["노트", "문서", "wiki", "협업"],
        logo: "",
        type: "web",
        color: "#000000"
    },
    {
        name: "Figma",
        url: "https://www.figma.com",
        tags: ["디자인", "design", "UI", "프로토타입"],
        logo: "",
        type: "web",
        color: "#f24e1e"
    },
    {
        name: "ChatGPT",
        url: "https://chat.openai.com",
        tags: ["AI", "인공지능", "GPT", "채팅"],
        logo: "",
        type: "web",
        color: "#10a37f"
    },
    {
        name: "Claude",
        url: "https://claude.ai",
        tags: ["AI", "인공지능", "Anthropic", "채팅"],
        logo: "",
        type: "web",
        color: "#d97755"
    },
    {
        name: "Slack",
        url: "https://slack.com",
        tags: ["메신저", "협업", "팀", "communication"],
        logo: "",
        type: "web",
        color: "#4a154b"
    },
    {
        name: "Jira",
        url: "https://www.atlassian.com/software/jira",
        tags: ["프로젝트", "이슈", "관리", "agile"],
        logo: "",
        type: "web",
        color: "#0052cc"
    },
    {
        name: "계측기 관리",
        url: "https://example.com/instrument",
        tags: ["계측", "관리", "설비", "equipment"],
        logo: "",
        type: "web",
        color: "#546e7a"
    },
    {
        name: "EES 시스템",
        url: "https://example.com/ees",
        tags: ["EES", "사내", "시스템", "internal"],
        logo: "",
        type: "web",
        color: "#00838f"
    },
    {
        name: "AWS Console",
        url: "https://aws.amazon.com/console",
        tags: ["클라우드", "cloud", "AWS", "인프라"],
        logo: "",
        type: "web",
        color: "#ff9900"
    },
    {
        name: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        tags: ["위키", "문서", "wiki", "협업", "Atlassian"],
        logo: "",
        type: "web",
        color: "#0052cc"
    },
    {
        name: "Grafana",
        url: "https://grafana.com",
        tags: ["모니터링", "대시보드", "metrics", "시각화"],
        logo: "",
        type: "web",
        color: "#f46800"
    },
    {
        name: "사내 포털",
        url: "https://example.com/portal",
        tags: ["사내", "포털", "internal", "인트라넷"],
        logo: "",
        type: "web",
        color: "#37474f"
    },
    {
        name: "NAVER",
        url: "https://www.naver.com",
        tags: ["포털", "검색", "search", "portal", "네이버"],
        logo: "data/Naver.png",
        type: "web",
        color: "#f20000ff"
    },
    {
        name: "Adobe Acrobat",
        url: "vulture://launch?C:/Program Files/Adobe/Acrobat DC/Acrobat/Acrobat.exe",
        tags: ["어도비", "PDF", "아크로뱃", "pdf", "문서"],
        logo: "",
        type: "app",
        color: "#1a73e8"
    },
    {
        name: "Blender",
        url: "vulture://launch?C:/Program Files/Blender Foundation/Blender 5.0/blender-launcher.exe",
        tags: ["블렌더", "3d", "모델링", "애니메이션"],
        logo: "",
        type: "app",
        color: "#1a73e8"
    }
];
