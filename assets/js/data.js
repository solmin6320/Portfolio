/*
 * 포트폴리오에 보이는 내용은 모두 이 파일 한 곳에서 고칩니다.
 * 화면 구조나 애니메이션은 main.js / style.css 가 맡습니다.
 */

const ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons";

window.PORTFOLIO = {
  profile: {
    name: "김솔민",
    nameEn: "Kim Solmin",
    role: "SW 개발자",
    tagline: "문제를 정의하고, 구조로 풀어내는 개발자입니다.",
    intro: [
      "소프트웨어 개발 공학을 토대로 한 애자일 개발을 지향하며, 주로 Java와 Spring Boot로 백엔드를 개발합니다.",
    ],
    email: "solmin6320@gmail.com",
    github: "https://github.com/solmin6320",
    githubId: "solmin6320",
    // 내용을 고친 뒤에는 tools/pdf/build.sh 로 PDF 를 다시 만든다
    pdf: "assets/kim-solmin-portfolio.pdf",
    pdfName: "김솔민_포트폴리오.pdf",
  },

  // 경력 — 프로필 README 의 Major Work Experience 와 같은 내용
  experience: [
    { role: "Software Developer", company: "eco", url: "http://www.eco.co.kr/", period: "2027.03 ~ 현재" },
  ],

  // 개발 방향 — 각 항목의 근거는 실제 저장소(README·워크플로)에 있습니다.
  approach: [
    {
      icon: "blueprint",
      title: "소프트웨어 공학 기반",
      desc: "기능명세서와 DB 명세서로 요구사항을 먼저 정리하고, 설계를 바탕으로 개발합니다.",
      // 앞단은 순서대로, 구현·테스트·배포는 이슈(PR)마다 반복한 실제 방식
      cycle: ["요구사항 분석", "설계", { loop: ["구현", "테스트", "배포"], label: "이슈마다 반복" }, "유지보수"],
    },
    {
      icon: "loop",
      title: "애자일 · 작은 단위 반복",
      desc: "일을 이슈 단위로 잘게 나누고, 칸반 보드로 흐름을 보며 하나씩 끝냅니다.",
      // 실제로 쓰는 GitHub 칸반 보드의 단계 (cards: 그림에서 그 칸에 놓을 이슈 카드 수)
      board: [
        { name: "Pending Review", desc: "개발 전 검토 중", cards: 1 },
        { name: "Todo", desc: "개발할 내용이 확정된 할 일", cards: 2 },
        { name: "In Progress", desc: "개발 중", cards: 1 },
        { name: "In Review", desc: "PR 리뷰 중", cards: 1 },
        { name: "Done", desc: "개발 끝", cards: 2 },
      ],
    },
    {
      icon: "shield",
      title: "규칙으로 지키는 품질",
      desc: "GitHub Flow 브랜치 전략을 사용하며 PR로만 병합하고, Git 훅으로 규칙 위반과 테스트 실패를 미리 막습니다.",
    },
    {
      icon: "rocket",
      title: "배포까지 책임지는 개발",
      desc: "GitHub Actions로 빌드·테스트를 자동화하고, 서비스를 Docker 이미지로 만들어 클라우드에 직접 배포해 운영합니다.",
    },
  ],

  // 프로젝트 상세 보기 위쪽 칸(사용한 프로그램·스킬·언어)의 로고.
  // 아래 skills 에 같은 이름이 있으면 그 로고를 쓰고, 여기서는 이름이 다른 것(alias)과 skills 에 없는 것만 정합니다.
  // shape 는 공식 로고가 없는 개념이라 main.js 의 선 아이콘으로 대신합니다.
  detailIcons: {
    alias: { TS: "TypeScript", JS: "JavaScript", NeonDB: "Neon" },
    items: {
      IntelliJ: { icon: `${ICON}/intellij/intellij-original.svg` },
      "VS Code": { icon: `${ICON}/vscode/vscode-original.svg` },
      GitHub: { icon: `${ICON}/github/github-original.svg`, invert: true },
      Orca: { icon: "assets/icons/orca.svg" },
      QueryDSL: { icon: "assets/icons/querydsl.png" },
      SQL: { shape: "database" },
      "CI/CD": { shape: "loop" },
    },
  },

  // main: true 는 주력 기술(★). icon 이 없는 기술은 shape(main.js 의 선 아이콘)나 glyph 글자를 대신 보여 줍니다.
  skills: [
    {
      category: "Language",
      label: "언어",
      items: [
        { name: "Java", icon: `${ICON}/java/java-original.svg`, main: true },
        { name: "Rust", icon: `${ICON}/rust/rust-original.svg`, invert: true },
        { name: "HTML", icon: `${ICON}/html5/html5-original.svg` },
        { name: "CSS", icon: `${ICON}/css3/css3-original.svg` },
        { name: "JavaScript", icon: `${ICON}/javascript/javascript-original.svg` },
        { name: "TypeScript", icon: `${ICON}/typescript/typescript-original.svg` },
        { name: "Python", icon: `${ICON}/python/python-original.svg` },
      ],
    },
    {
      category: "Framework & Library",
      label: "프레임워크 · 라이브러리",
      items: [
        { name: "Spring Boot", icon: `${ICON}/spring/spring-original.svg`, main: true },
        { name: "Spring Security", icon: `${ICON}/spring/spring-original.svg`, main: true },
        { name: "Spring Data JPA", icon: `${ICON}/spring/spring-original.svg`, main: true },
        { name: "JUnit", icon: `${ICON}/junit/junit-original.svg` },
        { name: "React", icon: `${ICON}/react/react-original.svg` },
        { name: "Tailwind CSS", icon: `${ICON}/tailwindcss/tailwindcss-original.svg` },
      ],
    },
    {
      category: "API",
      label: "API",
      items: [
        { name: "REST API", shape: "cloud", main: true },
        { name: "GraphQL", icon: `${ICON}/graphql/graphql-plain.svg` },
        { name: "WebSocket", shape: "duplex" },
      ],
    },
    {
      category: "Database",
      label: "데이터베이스",
      items: [
        { name: "MariaDB", icon: `${ICON}/mariadb/mariadb-original.svg`, main: true },
        { name: "Oracle DB", icon: `${ICON}/oracle/oracle-original.svg` },
        { name: "PostgreSQL", icon: `${ICON}/postgresql/postgresql-original.svg`, main: true },
        { name: "Neon", icon: "assets/icons/neon.svg" },
        { name: "Redis", icon: `${ICON}/redis/redis-original.svg`, main: true },
        { name: "MongoDB", icon: `${ICON}/mongodb/mongodb-original.svg` },
        { name: "Flyway", icon: `${ICON}/flyway/flyway-original.svg` },
      ],
    },
    {
      category: "Infra & Cloud",
      label: "인프라 · 클라우드",
      items: [
        { name: "Docker", icon: `${ICON}/docker/docker-original.svg`, main: true },
        { name: "AWS", icon: `${ICON}/amazonwebservices/amazonwebservices-original.svg`, invert: true, main: true },
        { name: "Kubernetes", icon: `${ICON}/kubernetes/kubernetes-original.svg` },
        { name: "Vercel", icon: `${ICON}/vercel/vercel-original.svg`, invert: true, main: true },
        { name: "Firebase", icon: `${ICON}/firebase/firebase-original.svg` },
        { name: "GitHub Actions", icon: `${ICON}/githubactions/githubactions-original.svg`, main: true },
        { name: "Render", icon: "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/render.svg", invert: true },
      ],
    },
    {
      category: "Tool",
      label: "협업 · 도구",
      items: [
        { name: "Git", icon: `${ICON}/git/git-original.svg`, main: true },
        { name: "GitHub Projects", icon: `${ICON}/github/github-original.svg`, invert: true },
        { name: "Notion", icon: `${ICON}/notion/notion-original.svg`, invert: true },
        { name: "Swagger", icon: `${ICON}/swagger/swagger-original.svg` },
        { name: "Postman", icon: `${ICON}/postman/postman-original.svg` },
      ],
    },
  ],

  projects: [
    {
      id: "lost-and-found",
      coverImg: "assets/img/projects/lost-and-found/home.webp", // 카드 대표 사진. 없으면 cover 그림(main.js coverArt)을 쓴다
      title: "분실물 찾기",
      subtitle: "Lost-and-Found",
      badges: [
        { text: "개인 프로젝트", type: "solo" },
        { text: "백엔드", type: "role" },
      ],
      summary:
        "잃어버린 물건과 주운 물건을 자동으로 이어 주고, 경찰청 습득물까지 함께 찾아 주는 분실물 찾기 서비스입니다.",
      features: [
        "분실 글과 습득 글을 조건과 유사도로 자동 매칭하고, 경찰청 공공데이터 습득물과도 매칭",
        "SSE 실시간 알림과 WebSocket(STOMP) 1:1 채팅, 전화번호·계좌번호·이메일 자동 가림",
        "JWT 액세스 토큰 + HttpOnly 쿠키 리프레시 토큰, 로그인 5회 실패 시 잠금",
        "GitHub Actions로 CI·배포를 자동화하고, Docker 컨테이너로 AWS EC2에서 운영",
      ],
      stack: ["Java 21", "Spring Boot", "Spring Security", "MariaDB", "Redis", "QueryDSL", "Docker", "AWS"],
      // 상세 보기의 '사용한 스킬'에 노션 값과 함께 보여 줄 기술(노션에는 없지만 저장소에서 쓰인 것)
      extraSkills: ["Spring Data JPA", "QueryDSL", "Flyway", "GitHub Actions", "React"],
      // 상세 보기 '기술 스택' 표: 분류별로 '기술' 칸 끝에 더할 것, 노션 표에 없는 분류는 새 줄로 더한다
      extraTech: { Backend: ["Spring Data JPA", "QueryDSL"], DB: ["Flyway"], Infra: ["GitHub Actions"] },
      extraTechRows: [
        { category: "Frontend", tech: "React", reason: "백엔드에 집중하고 화면은 바이브 코딩으로 빠르게 구현하기 위해 채택" },
      ],
      links: [
        { label: "서비스 보기", url: "https://d3gltjya6f51ok.cloudfront.net/", kind: "live" },
        { label: "GitHub", url: "https://github.com/solmin6320/Lost-and-Found", kind: "github" },
      ],
    },
    {
      id: "glog",
      coverImg: "assets/img/projects/glog/home.webp",
      title: "잔디로그",
      subtitle: "GLog",
      badges: [
        { text: "팀(팀장)", type: "team" },
        { text: "백엔드", type: "role" },
      ],
      summary:
        "GitHub 잔디와 기록글로 매주 개발 습관을 인증하는 팀 협업 서비스입니다.",
      features: [
        "GitHub OAuth 로그인과 JWT 발급, 웹·앱 딥링크 지원",
        "매주 월요일 지난주 활동을 자동 판정하고 경고·벌칙을 관리",
        "GraphQL 단일 엔드포인트, 커서 기반 페이지네이션과 쿼리 깊이·복잡도 제한",
        "정합성이 중요한 데이터는 PostgreSQL, 글 본문은 MongoDB, 캐시는 Redis로 역할 분리",
      ],
      stack: ["Java 21", "Spring Boot", "Spring Security", "GraphQL", "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS"],
      // 상세 보기의 '사용한 스킬'에 노션 값과 함께 보여 줄 기술(노션에는 없지만 저장소에서 쓰인 것)
      extraSkills: ["GraphQL", "Spring Data JPA", "Flyway"],
      // 상세 보기 '기술 스택' 표: 분류별로 '기술' 칸 끝에 더할 것
      extraTech: { Backend: ["GraphQL", "Spring Data JPA"], DB: ["Flyway"] },
      links: [
        { label: "서비스 보기", url: "https://glog-front.vercel.app/", kind: "live" },
        { label: "GitHub", url: "https://github.com/solmin6320/GLog-Backend", kind: "github" },
      ],
    },
    {
      id: "starflow",
      cover: "starflow",
      title: "STARFLOW",
      subtitle: "Tmax IT 희망학교",
      badges: [
        { text: "팀(팀장)", type: "team" },
        { text: "풀스택", type: "role" },
      ],
      summary:
        "학생·입시생이 자기 기록으로 스스로를 알고, 자기에게 맞는 방법으로 꾸준히 공부하도록 돕는 AI 자기관리 서비스입니다.",
      features: [
        "정해진 시간에 AI 선생님이 전화로 챙겨 주는 학습 관리",
        "2주 동안 기록이 쌓이면 '나도 몰랐던 나'를 알려 주고, 칭찬·독촉의 세기는 직접 설정",
        "Google 계정 로그인, PC와 모바일을 모두 지원하는 화면",
        "백엔드는 Render, 프론트엔드는 Vercel에 나누어 배포",
      ],
      stack: ["Java 21", "Spring Boot", "PostgreSQL", "OpenAI API", "React", "TypeScript", "Vite", "Tailwind CSS", "Render", "Vercel"],
      // 상세 보기의 '사용한 스킬'에 노션 값과 함께 보여 줄 기술(노션에는 없지만 저장소에서 쓰인 것)
      extraSkills: ["Tailwind CSS"],
      // 상세 보기 '기술 스택' 표: 분류별로 '기술' 칸 끝에 더할 것
      extraTech: { Frontend: ["Tailwind CSS"] },
      links: [
        { label: "서비스 보기", url: "https://project-fe-eosin.vercel.app/", kind: "live" },
        { label: "GitHub 조직", url: "https://github.com/Tmax-IT-Hope-School", kind: "github" },
      ],
    },
    {
      id: "cafe-3pm",
      cover: "cafe",
      title: "카페 '오후 세 시'",
      subtitle: "cafe-3pm",
      badges: [
        { text: "팀(팀장)", type: "team" },
        { text: "진행 중", type: "progress" },
      ],
      summary:
        "학교 정문 건너편 카페 '오후 세 시'의 홈페이지를 HTML/CSS/JavaScript와 Firebase로 만드는 팀 프로젝트입니다.",
      features: [
        "모든 작업을 이슈에서 시작하는 칸반 보드 기반 애자일 진행",
        "GitHub Flow 브랜치 전략과 PR로만 main에 병합",
        "Git 훅으로 브랜치 이름·직접 커밋·테스트 실패를 자동으로 차단",
        "팀장으로서 저장소 규칙과 개발 흐름을 설계하고 함께 개발",
      ],
      stack: ["HTML", "CSS", "JavaScript", "Firebase"],
      links: [
        { label: "GitHub", url: "https://github.com/solmin6320/cafe-3pm", kind: "github" },
        { label: "서비스 준비 중", url: null, kind: "pending" },
      ],
    },
  ],

  certificates: [
    { name: "ITQ 엑셀", grade: "A", issuer: "한국생산성본부", icon: "sheet" },
    { name: "ITQ 파워포인트", grade: "A", issuer: "한국생산성본부", icon: "slide" },
    { name: "ITQ 한글", grade: "A", issuer: "한국생산성본부", icon: "doc" },
  ],
};
