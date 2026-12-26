(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- 아이콘 ---------- */
  const svg = (path, cls = "") =>
    `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  const ICONS = {
    github:
      '<path class="fill" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    arrowDown: '<path d="M12 5v14M5 12l7 7 7-7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    blueprint:
      '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9M13 13h4M13 17h4"/>',
    database: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13"/><path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8"/>',
    loop: '<path d="M4 12a8 8 0 0 1 13.66-5.66L20 8.5"/><path d="M20 3.5v5h-5"/><path d="M20 12a8 8 0 0 1-13.66 5.66L4 15.5"/><path d="M4 20.5v-5h5"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    rocket:
      '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c1-4 4.5-8.5 12-9-.5 7.5-5 11-9 12Z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>',
    slide: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M7 12l3-3 2 2 4-4"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    lines: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
  };

  /* ---------- 공용 버튼 ---------- */
  function linkButton(link, variant = "ghost") {
    if (link.kind === "pending" || !link.url) {
      return `<span class="btn btn--disabled">${svg(ICONS.clock)}${esc(link.label)}</span>`;
    }
    const icon = link.kind === "github" ? svg(ICONS.github) : svg(ICONS.external);
    const cls = link.kind === "live" ? "btn btn--primary" : `btn btn--${variant}`;
    return `<a class="${cls}" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${icon}${esc(link.label)}</a>`;
  }

  /* ---------- 히어로 ---------- */
  function renderHero() {
    const p = data.profile;
    $("#heroText").innerHTML = `
      <p class="hero__hello hero-in" style="--i:0">안녕하세요, 저는</p>
      <h1 class="hero__name hero-in" style="--i:1">${esc(p.name)}<span class="accent">.</span></h1>
      <p class="hero__role hero-in" style="--i:2">
        <span class="sr-only">${esc(p.role)}</span><span class="hero__role-text" id="typed" aria-hidden="true"></span><span class="caret" aria-hidden="true"></span>
      </p>
      <p class="hero__tagline hero-in" style="--i:3">${esc(p.tagline)}</p>
      <div class="hero__cta hero-in" style="--i:4">
        <a class="btn btn--primary" href="#projects">${svg(ICONS.arrowDown)}프로젝트 보기</a>
        <a class="btn btn--ghost" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${svg(ICONS.github)}GitHub</a>
        <a class="btn btn--ghost" href="mailto:${esc(p.email)}">${svg(ICONS.mail)}이메일</a>
      </div>`;

    const s = (cls, t) => `<span class="${cls}">${esc(t)}</span>`;
    const lines = [
      `${s("k", "public class")} ${s("t", "Developer")} {`,
      `  ${s("t", "String")} name   = ${s("str", `"${p.name}"`)};`,
      `  ${s("t", "String")} role   = ${s("str", `"${p.role}"`)};`,
      `  ${s("t", "String")} method = ${s("str", '"Agile"')};`,
      `  ${s("t", "String")}[] base = { ${s("str", '"Software Engineering"')} };`,
      ``,
      `  ${s("k", "void")} ${s("f", "work")}() {`,
      `    ${s("f", "define")}(problem);    ${s("c", "// 문제 정의")}`,
      `    ${s("f", "design")}(structure);  ${s("c", "// 구조 설계")}`,
      `    ${s("f", "iterate")}(smallSteps); ${s("c", "// 작게 반복")}`,
      `  }`,
      `}`,
    ];
    $("#heroVisual").innerHTML = `
      <figure class="code-window hero-in" style="--i:2; margin:0">
        <figcaption class="sr-only">Developer 클래스로 표현한 자기소개 코드</figcaption>
        <div class="code-window__bar">
          <span class="dot dot--r"></span><span class="dot dot--y"></span><span class="dot dot--g"></span>
          <span class="code-window__file">Developer.java</span>
        </div>
        <pre class="code-window__body"><code>${lines
          .map((l, i) => `<span class="code-line" style="--l:${i}"><span class="ln">${i + 1}</span>${l || " "}</span>`)
          .join("")}</code></pre>
      </figure>
      <div class="float-chip float-chip--1 hero-in" style="--i:5"><img src="${skillIcon("Java")}" alt="" />Java</div>
      <div class="float-chip float-chip--2 hero-in" style="--i:6"><img src="${skillIcon("Spring Boot")}" alt="" />Spring Boot</div>
      <div class="float-chip float-chip--3 hero-in" style="--i:7"><img src="${skillIcon("Docker")}" alt="" />Docker</div>`;
  }

  function skillIcon(name) {
    for (const g of data.skills) {
      const it = g.items.find((x) => x.name === name);
      if (it) return esc(it.icon);
    }
    return "";
  }

  function typeRole() {
    const el = $("#typed");
    if (!el) return;
    const text = data.profile.role;
    if (reduceMotion) {
      el.textContent = text;
      return;
    }
    let i = 0;
    setTimeout(function tick() {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 110);
    }, 700);
  }

  /* ---------- 01. 소개 ---------- */
  function renderAbout() {
    const p = data.profile;
    $("#aboutBody").innerHTML = `
      <div class="about__intro">
        ${p.intro.map((t, i) => `<p class="reveal" style="--d:${i * 0.1}s">${esc(t)}</p>`).join("")}
      </div>
      ${
        data.experience && data.experience.length
          ? `<div>
        <h3 class="sub-title reveal">경력</h3>
        <div class="career-list">
          ${data.experience
            .map(
              (e, i) => `<article class="card career reveal-up" style="--d:${i * 0.1}s">
                <span class="career__icon">${svg(ICONS.briefcase)}</span>
                <div class="career__info">
                  <h4>${esc(e.role)}</h4>
                  <p>${
                    e.url
                      ? `<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.company)}</a>`
                      : esc(e.company)
                  }</p>
                </div>
                <span class="career__period">${esc(e.period)}</span>
              </article>`
            )
            .join("")}
        </div>
      </div>`
          : ""
      }
      <div>
        <h3 class="sub-title reveal">이렇게 개발합니다</h3>
        <div class="approach-grid">
          ${data.approach
            .map(
              (a, i) => `<article class="card approach reveal-up" style="--d:${i * 0.1}s">
                <span class="approach__icon">${svg(ICONS[a.icon])}</span>
                <h4>${esc(a.title)}</h4>
                <p>${esc(a.desc)}</p>
                ${
                  a.cycle
                    ? `<ol class="cycle" aria-label="개발 사이클">${a.cycle
                        .map((c) =>
                          typeof c === "string"
                            ? `<li>${esc(c)}</li>`
                            : `<li class="cycle__loop"><span class="cycle__label">↻ ${esc(c.label)}</span><ol>${c.loop
                                .map((x) => `<li>${esc(x)}</li>`)
                                .join("")}</ol></li>`
                        )
                        .join("")}</ol>`
                    : ""
                }
              </article>`
            )
            .join("")}
        </div>
      </div>`;
  }

  /* ---------- 02. 기술 ---------- */
  function renderSkills() {
    $("#skillsBody").innerHTML = data.skills
      .map(
        (g, gi) => `<article class="card skill-group ${gi % 2 ? "reveal-right" : "reveal-left"}" style="--d:${(gi % 2) * 0.1}s">
          <header class="skill-group__head">
            <h3>${esc(g.label)}</h3>
            <span class="skill-group__en">${esc(g.category)}</span>
          </header>
          <ul class="chips">
            ${[...g.items]
              // 주력(★) 기술을 맨 왼쪽부터 먼저 보여 주고, 나머지는 data.js 순서 그대로 (정렬은 순서를 지킨다)
              .sort((a, b) => (b.main ? 1 : 0) - (a.main ? 1 : 0))
              .map(
                (it, i) => `<li class="chip pop${it.main ? " chip--main" : ""}" style="--d:${0.2 + i * 0.06}s">
                  ${
                    it.icon
                      ? `<img src="${esc(it.icon)}" alt="" loading="lazy" class="${it.invert ? "invert-dark" : ""}" />`
                      : it.shape && ICONS[it.shape]
                        ? `<span class="chip__glyph chip__glyph--icon" aria-hidden="true">${svg(ICONS[it.shape])}</span>`
                        : `<span class="chip__glyph" aria-hidden="true">${esc(it.glyph || "•")}</span>`
                  }${esc(it.name)}${it.main ? `<span class="chip__star" aria-hidden="true">★</span><span class="sr-only">(주력)</span>` : ""}</li>`
              )
              .join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  /* ---------- 03. 프로젝트 ---------- */
  function coverArt(type) {
    switch (type) {
      case "lost":
        return `
          <div class="cv cv--lost">
            <div class="cv-lost__half cv-lost__half--lost"><span>잃어버린 물건</span></div>
            <div class="cv-lost__half cv-lost__half--found"><span>주운 물건</span></div>
            <div class="cv-lost__link">${svg('<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>')}</div>
            <div class="cv__title">분실물 찾기</div>
          </div>`;
      case "glog": {
        // 고정된 패턴으로 잔디를 그린다 (매번 같은 모양)
        let cells = "";
        for (let i = 0; i < 7 * 18; i++) {
          const r = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
          const lv = r < 0.18 ? 0 : r < 0.42 ? 1 : r < 0.68 ? 2 : r < 0.88 ? 3 : 4;
          cells += `<i class="lv${lv}" style="--c:${i}"></i>`;
        }
        return `<div class="cv cv--glog"><div class="grass">${cells}</div><div class="cv__title">잔디로그</div></div>`;
      }
      case "starflow": {
        let stars = "";
        for (let i = 0; i < 22; i++) {
          stars += `<i style="--x:${(i * 47) % 100}%;--y:${(i * 29) % 100}%;--t:${(i % 5) * 0.6}s"></i>`;
        }
        return `
          <div class="cv cv--star">
            <div class="stars">${stars}</div>
            <div class="sf-copy">
              <span class="sf-copy__eyebrow">학생·입시생 AI 자기관리</span>
              <strong class="sf-copy__title">주머니 속<br />관리형 독서실 선생님</strong>
            </div>
            <div class="phone">
              <span class="phone__label">수신 전화</span>
              <span class="phone__avatar">AI</span>
              <strong class="phone__name">AI 선생님</strong>
              <span class="phone__msg">공부할 시간이에요</span>
              <span class="phone__btns"><i class="no"></i><i class="yes"></i></span>
            </div>
          </div>`;
      }
      case "cafe":
        return `
          <div class="cv cv--cafe">
            <svg class="cafe" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="cafeSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#ffd59a"/><stop offset="1" stop-color="#f08a4b"/>
                </linearGradient>
                <linearGradient id="cafeBeam" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#ffd59a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/>
                </linearGradient>
                <radialGradient id="cafeGlow">
                  <stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/>
                </radialGradient>
              </defs>

              <!-- 창문과 오후 햇살 -->
              <polygon class="cafe-beam" points="30,34 112,34 236,150 104,150" fill="url(#cafeBeam)"/>
              <rect x="22" y="18" width="92" height="88" rx="5" fill="#5a3d28"/>
              <rect x="27" y="23" width="82" height="78" rx="3" fill="url(#cafeSky)"/>
              <circle class="cafe-sun" cx="88" cy="74" r="13" fill="#fff1c9" opacity=".85"/>
              <path d="M68 23v78M27 62h82" stroke="#5a3d28" stroke-width="4"/>
              <rect x="18" y="104" width="100" height="6" rx="2" fill="#6e4a30"/>
              <g class="cafe-sign">
                <path d="M52 23 60 32 68 23" fill="none" stroke="#3b2717" stroke-width="1"/>
                <rect x="47" y="31" width="26" height="12" rx="2" fill="#2d1f14"/>
                <text x="60" y="40" text-anchor="middle" font-size="7" font-weight="700" fill="#ffd59a">OPEN</text>
              </g>
              <!-- 창가 화분 -->
              <g>
                <ellipse cx="38" cy="92" rx="5" ry="10" fill="#4f8a4b" transform="rotate(-25 38 92)"/>
                <ellipse cx="48" cy="90" rx="5" ry="11" fill="#5fa35a" transform="rotate(20 48 90)"/>
                <ellipse cx="43" cy="88" rx="4" ry="11" fill="#6dbb66"/>
                <path d="M34 96h18l-3 10h-12z" fill="#c7653c"/>
              </g>

              <!-- 조명 -->
              <g class="cafe-lamp">
                <line x1="178" y1="0" x2="178" y2="34" stroke="#1d140d" stroke-width="1.5"/>
                <circle cx="178" cy="56" r="34" fill="url(#cafeGlow)"/>
                <path d="M166 34h24l8 14h-40z" fill="#2f5d50"/>
                <ellipse cx="178" cy="49" rx="6" ry="3" fill="#fff3cf"/>
              </g>

              <!-- 벽시계 (오후 3시) -->
              <g>
                <circle cx="266" cy="46" r="21" fill="#5a3d28"/>
                <circle cx="266" cy="46" r="17" fill="#f6ead7"/>
                <path d="M266 31v3M266 58v3M251 46h3M278 46h3" stroke="#5a3d28" stroke-width="1.5"/>
                <path d="M266 46h9" stroke="#2d1f14" stroke-width="2.4" stroke-linecap="round"/>
                <path d="M266 46v-12" stroke="#2d1f14" stroke-width="1.6" stroke-linecap="round"/>
                <path class="cafe-sec" d="M266 48v-14" stroke="#c7653c" stroke-width=".8" stroke-linecap="round"/>
                <circle cx="266" cy="46" r="1.6" fill="#2d1f14"/>
              </g>
              <text x="266" y="84" text-anchor="middle" font-size="9" font-weight="700" fill="#e9c9a1" opacity=".75" font-family="JetBrains Mono, monospace">15:00</text>

              <!-- 테이블 -->
              <rect x="0" y="150" width="320" height="50" fill="#4a3020"/>
              <rect x="0" y="146" width="320" height="7" fill="#7a5235"/>

              <!-- 커피 -->
              <g class="cafe-steam" fill="none" stroke="#f3e6d3" stroke-width="2" stroke-linecap="round">
                <path d="M218 120c-4-5 4-8 0-14"/>
                <path d="M226 118c-4-5 4-8 0-14"/>
                <path d="M234 120c-4-5 4-8 0-14"/>
              </g>
              <ellipse cx="226" cy="147" rx="22" ry="4" fill="#e9dcc6"/>
              <path d="M211 124h30v11a15 13 0 0 1-30 0z" fill="#f6ecdd"/>
              <circle cx="244" cy="132" r="5.5" fill="none" stroke="#f6ecdd" stroke-width="3"/>
              <ellipse cx="226" cy="124" rx="15" ry="3" fill="#6b3f22"/>
              <!-- 케이크 -->
              <path d="M262 146l26-14v14z" fill="#f3d9b5"/>
              <path d="M262 146l26-14v4l-26 13z" fill="#e58a9a"/>

              <!-- 고양이 -->
              <g class="cat">
                <path class="cat-tail" d="M136 146c22 2 30-14 22-30" fill="none" stroke="#e9a560" stroke-width="7" stroke-linecap="round"/>
                <path d="M100 148c-5-24 2-46 20-48 18 2 25 24 20 48z" fill="#e9a560"/>
                <path d="M108 120c6 2 18 2 24 0M106 132c8 2 20 2 28 0" stroke="#c97f3a" stroke-width="2" fill="none" stroke-linecap="round"/>
                <ellipse cx="120" cy="132" rx="9" ry="14" fill="#f8e3c4"/>
                <ellipse cx="112" cy="148" rx="6" ry="3.5" fill="#f8e3c4"/>
                <ellipse cx="128" cy="148" rx="6" ry="3.5" fill="#f8e3c4"/>
                <g class="cat-head">
                  <path class="cat-ear cat-ear--l" d="M105 88l2-18 12 10z" fill="#e9a560"/>
                  <path class="cat-ear cat-ear--r" d="M135 88l-2-18-12 10z" fill="#e9a560"/>
                  <path d="M107 84l1-9 6 5zM133 84l-1-9-6 5z" fill="#f2a7a7"/>
                  <ellipse cx="120" cy="92" rx="18" ry="15" fill="#e9a560"/>
                  <path d="M114 79l2 5M120 78v5M126 79l-2 5" stroke="#c97f3a" stroke-width="1.8" stroke-linecap="round"/>
                  <ellipse cx="120" cy="99" rx="8" ry="5.5" fill="#f8e3c4"/>
                  <g class="cat-eyes" fill="#2d1f14">
                    <ellipse cx="113" cy="92" rx="2.2" ry="2.8"/>
                    <ellipse cx="127" cy="92" rx="2.2" ry="2.8"/>
                  </g>
                  <path d="M118.5 97h3l-1.5 2z" fill="#e07a85"/>
                  <path d="M120 99c-1 2-3 2-4 1M120 99c1 2 3 2 4 1" stroke="#8a5530" stroke-width=".9" fill="none" stroke-linecap="round"/>
                  <g class="cat-blush" fill="#f2a7a7" opacity=".6">
                    <ellipse cx="108" cy="98" rx="3" ry="1.6"/><ellipse cx="132" cy="98" rx="3" ry="1.6"/>
                  </g>
                  <path d="M104 97h-9M104 100l-8 2M136 97h9M136 100l8 2" stroke="#f8e3c4" stroke-width=".8" stroke-linecap="round"/>
                </g>
              </g>
            </svg>
            <div class="cv__title">오후 세 시</div>
          </div>`;
      default:
        return `<div class="cv"></div>`;
    }
  }

  function renderProjects() {
    $("#projectsBody").innerHTML = data.projects
      .map((pr, i) => {
        const kind = pr.badges.some((b) => b.type === "solo") ? "solo" : "team";
        // 버튼 순서: 서비스(보기·준비 중) → 상세히 보기 → GitHub
        const isService = (l) => l.kind === "live" || l.kind === "pending";
        const serviceLinks = pr.links.filter(isService);
        const otherLinks = pr.links.filter((l) => !isService(l));
        return `<article class="project ${i % 2 ? "project--reverse reveal-right" : "reveal-left"}" data-kind="${kind}" id="project-${esc(pr.id)}">
          <div class="project__cover" aria-hidden="true">${coverArt(pr.cover)}</div>
          <div class="project__body">
            <div class="badges">${pr.badges
              .map((b) => `<span class="badge badge--${b.type}">${esc(b.text)}</span>`)
              .join("")}</div>
            <h3 class="project__title">${esc(pr.title)} <small>${esc(pr.subtitle)}</small></h3>
            <p class="project__summary">${esc(pr.summary)}</p>
            <ul class="project__features">${pr.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
            <ul class="tags" aria-label="사용 기술">${pr.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            <div class="project__actions">${serviceLinks.map((l) => linkButton(l)).join("")}${detailButton(pr)}${otherLinks.map((l) => linkButton(l)).join("")}</div>
          </div>
        </article>`;
      })
      .join("");

    const filters = [
      { key: "all", label: "전체" },
      { key: "solo", label: "개인" },
      { key: "team", label: "팀" },
    ];
    const count = (k) => (k === "all" ? data.projects.length : $$(`.project[data-kind="${k}"]`).length);
    const box = $("#projectFilter");
    box.innerHTML = filters
      .map(
        (f, i) =>
          `<button type="button" class="filter-btn${i === 0 ? " is-active" : ""}" data-filter="${f.key}" aria-pressed="${i === 0}">
            ${f.label}<span>${count(f.key)}</span></button>`
      )
      .join("");
    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn", box).forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });
      const key = btn.dataset.filter;
      $$(".project").forEach((card) => {
        const show = key === "all" || card.dataset.kind === key;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.classList.remove("is-visible", "reveal-done");
          requestAnimationFrame(() => requestAnimationFrame(() => reveal(card)));
        }
      });
    });
  }

  // 노션에 상세 내용이 있는 프로젝트만 '상세히 보기'를 열 수 있고, 없는 프로젝트는 준비 중으로 보여 준다
  function detailButton(pr) {
    if (!(window.PROJECT_DETAILS || {})[pr.id]) {
      return `<span class="btn btn--disabled">${svg(ICONS.lines)}상세히 보기 · 준비 중</span>`;
    }
    return `<button type="button" class="btn btn--ghost" data-detail="${esc(pr.id)}" aria-haspopup="dialog">${svg(ICONS.lines)}상세히 보기</button>`;
  }

  /* ---------- 03-1. 프로젝트 상세 (노션 내용) ---------- */
  // 글자는 project-details.js 에 노션 원문 그대로 들어 있고, 여기서는 모양만 입힌다
  function richText(rt) {
    return (rt || [])
      .map(([text, m = {}]) => {
        let h = esc(text).replace(/\n/g, "<br>");
        if (m.c) h = `<code>${h}</code>`;
        if (m.b) h = `<strong>${h}</strong>`;
        if (m.i) h = `<em>${h}</em>`;
        if (m.s) h = `<s>${h}</s>`;
        if (m.u) h = `<u>${h}</u>`;
        if (m.h) h = `<span class="pd-hl pd-hl--${esc(m.h)}">${h}</span>`;
        if (m.a) h = `<a href="${esc(m.a)}" target="_blank" rel="noopener noreferrer">${h}</a>`;
        return h;
      })
      .join("")
      .replace(/(<br>)+$/, "");
  }
  const plain = (rt) => (rt || []).map((r) => r[0]).join("");
  const allBold = (rt) => (rt || []).length > 0 && rt.every((r) => r[1] && r[1].b);

  function detailBlocks(list) {
    return list
      .map((b) => {
        switch (b.t) {
          case "h":
            // 큰 제목마다 구역을 닫고 새로 연다 (노션의 1️⃣ 같은 번호는 숫자 표시로 바꿨다)
            return `</section><section class="pd-sec"><h3 class="pd-sec__title">${
              b.n ? `<span class="pd-sec__num">${String(b.n).padStart(2, "0")}</span>` : ""
            }<span>${richText(b.rt)}</span></h3>`;
          case "h2":
            return `<h4 class="pd-sub">${richText(b.rt)}</h4>`;
          case "cap":
            return `<p class="pd-cap">${richText(b.rt)}</p>`;
          case "p":
            // '문제 상황', '-협업-' 처럼 문단 전체가 굵은 짧은 줄은 소제목처럼 보이게 한다
            return `<p class="${allBold(b.rt) && plain(b.rt).length <= 24 ? "pd-label" : "pd-p"}">${richText(b.rt)}</p>`;
          case "ul":
          case "ol":
            return `<${b.t} class="pd-list">${b.items
              .map((it) => `<li>${richText(it.rt)}${it.c ? detailBlocks(it.c) : ""}</li>`)
              .join("")}</${b.t}>`;
          case "callout":
            return `<div class="pd-callout">${detailBlocks(b.c)}</div>`;
          case "toggle":
            return `<details class="pd-toggle"><summary><span>${richText(b.rt)}</span></summary><div class="pd-toggle__body">${detailBlocks(
              b.c
            )}</div></details>`;
          case "table": {
            const [head, ...rows] = b.head ? b.rows : [null, ...b.rows];
            const labels = head ? head.map(plain) : [];
            return `<div class="pd-table"><table>${
              head ? `<thead><tr>${head.map((c) => `<th scope="col">${richText(c)}</th>`).join("")}</tr></thead>` : ""
            }<tbody>${rows
              .map(
                (r) =>
                  `<tr>${r.map((c, i) => `<td data-label="${esc(labels[i] || "")}">${richText(c)}</td>`).join("")}</tr>`
              )
              .join("")}</tbody></table></div>`;
          }
          case "img":
            return `<button type="button" class="pd-img" data-zoom="${esc(b.src)}" aria-label="사진 크게 보기"><img src="${esc(
              b.src
            )}" alt="" loading="lazy" decoding="async"${b.ratio ? ` style="aspect-ratio:${1 / b.ratio}"` : ""}></button>`;
          case "bookmark":
            // 노션 링크 카드: 왼쪽에 제목·설명·주소(아이콘), 오른쪽에 미리보기 이미지
            return `<a class="pd-bookmark${b.cover ? " has-cover" : ""}" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">
              <span class="pd-bookmark__text"><strong>${richText(b.title)}</strong>${
                b.desc && b.desc.length ? `<span>${richText(b.desc)}</span>` : ""
              }<small>${b.icon ? `<img src="${esc(b.icon)}" alt="" width="16" height="16">` : ""}${esc(b.url)}</small></span>${
                b.cover ? `<span class="pd-bookmark__cover"><img src="${esc(b.cover)}" alt="" loading="lazy" decoding="async"></span>` : ""
              }</a>`;
          default:
            return "";
        }
      })
      .join("");
  }

  // 상세 보기 칩 왼쪽의 작은 로고: 기술 스택(data.skills)과 같은 로고를 쓰고, 없으면 data.detailIcons 에서 찾는다
  function chipLogo(name) {
    const di = data.detailIcons || { alias: {}, items: {} };
    const key = di.alias[name] || name;
    let it = di.items[key];
    for (const g of data.skills) it = it || g.items.find((x) => x.name === key);
    if (!it) return "";
    if (it.icon) return `<img class="pd-chip__logo${it.invert ? " invert-dark" : ""}" src="${esc(it.icon)}" alt="" width="14" height="14" loading="lazy" decoding="async" />`;
    if (it.shape && ICONS[it.shape]) return svg(ICONS[it.shape], "pd-chip__logo pd-chip__logo--line");
    return "";
  }

  function detailHtml(pr, d) {
    const extra = pr.extraSkills || [];
    // 위쪽 칸 순서: 프로그램 → 스킬 → 언어 → 프로젝트 방식 → 맡은 역할(맨 아래). 목록에 없는 칸은 원래 순서대로 그 뒤에
    const ORDER = ["사용한 프로그램", "사용한 스킬", "사용한 언어", "프로젝트 방식", "맡은 역할"];
    const rank = (n) => (ORDER.includes(n) ? ORDER.indexOf(n) : ORDER.length);
    const props = [...d.props]
      .sort((a, b) => rank(a.name) - rank(b.name))
      .map((p) => {
        let values = p.values;
        // 노션에는 없지만 저장소에서 쓰인 기술을 '사용한 스킬'에 함께 넣는다 (data.js extraSkills)
        if (p.name === "사용한 스킬") values = [...values, ...extra.filter((x) => !values.includes(x))];
        const body =
          p.type === "text"
            ? `<span class="pd-prop__text">${esc(values.join(""))}</span>`
            : `<ul class="pd-chips">${values.map((v) => `<li>${chipLogo(v)}${esc(v)}</li>`).join("")}</ul>`;
        return `<div class="pd-prop"><dt>${esc(p.name)}</dt><dd>${body}</dd></div>`;
      })
      .join("");
    return `<header class="pd-head">
        <p class="pd-kicker">${esc(pr.title)} · ${esc(pr.subtitle)}</p>
        <h2 class="pd-title" id="pdTitle">${esc(d.title)}</h2>
        <dl class="pd-props">${props}</dl>
      </header><section class="pd-sec pd-sec--lead">${detailBlocks(withExtraTech(pr, d.blocks))}</section>`;
  }

  // '기술 스택' 표(첫 칸이 '분류')에 data.js 의 extraTech·extraTechRows 를 더한다. 노션 원문 데이터는 건드리지 않고 복사본에 더한다
  function withExtraTech(pr, blocks) {
    const add = pr.extraTech || {};
    const rows = pr.extraTechRows || [];
    if (!Object.keys(add).length && !rows.length) return blocks;
    return blocks.map((b) => {
      if (b.t !== "table" || !b.head || plain(b.rows[0][0]) !== "분류") return b;
      const out = b.rows.map((r, i) => {
        const extra = i ? add[plain(r[0])] : null;
        return extra ? [r[0], [...r[1], [", " + extra.join(", ")]], ...r.slice(2)] : r;
      });
      rows.forEach((x) => out.push([[[x.category]], [[x.tech]], [[x.reason]]]));
      return { ...b, rows: out };
    });
  }

  function setupDetail() {
    const details = window.PROJECT_DETAILS || {};
    const root = document.createElement("div");
    root.className = "pd";
    root.hidden = true;
    root.innerHTML = `<div class="pd__backdrop" data-close></div>
      <div class="pd__panel" role="dialog" aria-modal="true" aria-labelledby="pdTitle" tabindex="-1">
        <div class="pd__bar"><span class="pd__bar-title"></span>
          <button type="button" class="pd__close" data-close aria-label="상세 닫기">${svg(ICONS.close)}</button></div>
        <div class="pd__scroll"><article class="pd__doc"></article></div>
      </div>
      <div class="pd-zoom" hidden role="dialog" aria-modal="true" aria-label="사진 크게 보기">
        <button type="button" class="pd__close pd-zoom__close" aria-label="사진 닫기">${svg(ICONS.close)}</button>
        <img alt="">
      </div>`;
    document.body.appendChild(root);
    const panel = $(".pd__panel", root);
    const scroller = $(".pd__scroll", root);
    const doc = $(".pd__doc", root);
    const barTitle = $(".pd__bar-title", root);
    let opener = null;
    let pushed = false;
    let timer = 0;

    /* 사진 크게 보기: 배경을 누르거나 Esc·닫기 버튼·뒤로 가기로 닫고, 상세 창으로 돌아간다 */
    const zoom = $(".pd-zoom", root);
    const zoomImg = $("img", zoom);
    let zoomFrom = null;
    let zoomPushed = false;
    let skipPop = false; // 닫기 버튼 등으로 닫으며 기록을 되돌릴 때 생기는 popstate 는 한 번 건너뛴다
    const openZoom = (btn) => {
      zoomFrom = btn;
      zoomImg.src = btn.dataset.zoom;
      zoom.hidden = false;
      requestAnimationFrame(() => zoom.classList.add("is-open"));
      $(".pd-zoom__close", zoom).focus({ preventScroll: true });
      history.pushState({ pdZoom: 1 }, "");
      zoomPushed = true;
    };
    const closeZoom = (fromHistory = false) => {
      if (zoom.hidden) return;
      zoom.classList.remove("is-open");
      zoom.hidden = true;
      zoomImg.removeAttribute("src");
      if (zoomPushed && !fromHistory) {
        skipPop = true;
        history.back();
      }
      zoomPushed = false;
      if (zoomFrom) zoomFrom.focus({ preventScroll: true });
    };

    const finish = () => {
      root.hidden = true;
      doc.innerHTML = "";
      document.documentElement.classList.remove("pd-open");
      document.documentElement.style.removeProperty("--sbw");
      if (opener) opener.focus({ preventScroll: true });
    };
    const open = ({ id, title, html }, btn) => {
      clearTimeout(timer);
      opener = btn;
      doc.innerHTML = html;
      barTitle.textContent = title;
      root.classList.remove("is-scrolled");
      // 스크롤바가 사라지며 페이지가 옆으로 밀리지 않게 그 폭만큼 채운다
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty("--sbw", sbw + "px");
      document.documentElement.classList.add("pd-open");
      root.hidden = false;
      scroller.scrollTop = 0;
      requestAnimationFrame(() => root.classList.add("is-open"));
      panel.focus({ preventScroll: true });
      // 휴대폰의 뒤로 가기로도 닫히도록 기록을 하나 남긴다 (주소는 그대로)
      if (!pushed) {
        history.pushState({ pd: id }, "");
        pushed = true;
      }
    };
    const openProject = (id, btn) => {
      const pr = data.projects.find((p) => p.id === id);
      if (pr && details[id]) open({ id, title: details[id].title, html: detailHtml(pr, details[id]) }, btn);
    };
    // 글은 창을 먼저 열고, 원본 파일을 읽는 대로 본문을 채운다
    const openMemo = (id, btn) => {
      const post = memos && memos.posts.find((p) => p.id === id);
      if (!post) return;
      open({ id, title: post.title, html: memoHtml(post) }, btn);
      const body = $(".memo-doc", doc);
      window.MEMO.render(post)
        .then((content) => body.replaceChildren(content))
        .catch(() => (body.innerHTML = `<p>글을 불러오지 못했습니다. 창을 닫고 다시 열어 주세요.</p>`))
        .finally(() => body.removeAttribute("aria-busy"));
    };
    const close = (fromHistory = false) => {
      if (root.hidden || !root.classList.contains("is-open")) return;
      root.classList.remove("is-open");
      if (pushed && !fromHistory) history.back();
      pushed = false;
      if (reduceMotion) finish();
      else timer = setTimeout(finish, 220);
    };

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-detail]");
      if (btn) return openProject(btn.dataset.detail, btn);
      const memo = e.target.closest("[data-memo]");
      if (memo) return openMemo(memo.dataset.memo, memo);
      if (root.hidden) return;
      if (!zoom.hidden) {
        // 사진 위를 누른 것만 빼고(배경·닫기 버튼) 모두 닫는다
        if (e.target !== zoomImg) closeZoom();
        return;
      }
      const z = e.target.closest("[data-zoom]");
      if (z) return openZoom(z);
      if (e.target.closest("[data-close]")) close();
    });
    window.addEventListener("popstate", () => {
      if (skipPop) return (skipPop = false);
      if (!zoom.hidden) return closeZoom(true);
      close(true);
    });
    scroller.addEventListener("scroll", () => root.classList.toggle("is-scrolled", scroller.scrollTop > 60), {
      passive: true,
    });
    document.addEventListener("keydown", (e) => {
      if (root.hidden) return;
      if (!zoom.hidden) {
        // 사진을 보는 중에는 Esc 가 사진만 닫고, 초점은 닫기 버튼에 머문다
        if (e.key === "Escape") closeZoom();
        else if (e.key === "Tab") {
          e.preventDefault();
          $(".pd-zoom__close", zoom).focus();
        }
        return;
      }
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      // 창 안에서만 초점이 돌게 한다
      const f = $$('a[href], button, summary, [tabindex]:not([tabindex="-1"])', panel).filter((el) => el.offsetParent);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- 04. 메모 블로그 ---------- */
  // 글 목록과 본문은 posts/ 의 원본 파일에서 읽는다 (memo.js)
  let memos = null;
  const day = (iso) => iso.slice(0, 10).replace(/-/g, ".");
  const memoCategory = (post) => (memos.categories.find((c) => c.slug === post.category) || { name: post.category }).name;

  function renderMemos() {
    const list = $("#memosBody");
    if (!memos) {
      list.outerHTML = `<p class="memo-error reveal" id="memosBody">글 목록을 불러오지 못했습니다. 새로 고침해 주세요.</p>`;
      return;
    }
    const count = (slug) => memos.posts.filter((p) => p.category === slug).length;
    const filters = [
      { key: "all", label: "전체", n: memos.posts.length },
      ...memos.categories.map((c) => ({ key: c.slug, label: c.name, n: count(c.slug) })),
    ].filter((f) => f.n);
    const box = $("#memoFilter");
    box.innerHTML = filters
      .map(
        (f, i) =>
          `<button type="button" class="filter-btn${i === 0 ? " is-active" : ""}" data-filter="${esc(f.key)}" aria-pressed="${i === 0}">
            ${esc(f.label)}<span>${f.n}</span></button>`
      )
      .join("");
    list.innerHTML = memos.posts
      .map(
        (p, i) => `<li class="reveal-up" data-kind="${esc(p.category)}" style="--d:${(i % 4) * 0.06}s">
          <button type="button" class="card memo" data-memo="${esc(p.id)}" aria-haspopup="dialog">
            <span class="memo__cat">${esc(memoCategory(p))}</span>
            <strong class="memo__title">${esc(p.title)}</strong>
            <span class="memo__meta"><time datetime="${esc(p.created)}">${day(p.created)}</time>${p.tags
              .map((t) => `<span>${esc(t)}</span>`)
              .join("")}</span>
          </button>
        </li>`
      )
      .join("");
    // 걸러진 글은 뒤로 보내고 자리만 남긴다. 섹션 높이가 그대로라 화면 맞춤 배율과 아래 섹션이 흔들리지 않는다
    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $$(".filter-btn", box).forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });
      const key = btn.dataset.filter;
      $$("li", list).forEach((li) => li.classList.toggle("is-off", key !== "all" && li.dataset.kind !== key));
    });
  }

  // 글 머리: 블로그와 같이 제목 · 요약(제목과 같으면 생략) · 게시일 · 수정일(같은 날이면 생략) · 태그
  function memoHtml(post) {
    const summary = post.summary && post.summary !== post.title ? `<p class="memo-head__summary">${esc(post.summary)}</p>` : "";
    const updated =
      post.updated && day(post.updated) !== day(post.created)
        ? `<time datetime="${esc(post.updated)}">수정 ${day(post.updated)}</time>`
        : "";
    return `<header class="memo-head">
        <p class="pd-kicker">${esc(memoCategory(post))}</p>
        <h2 class="pd-title" id="pdTitle">${esc(post.title)}</h2>
        ${summary}
        <p class="memo-head__dates"><time datetime="${esc(post.created)}">게시 ${day(post.created)}</time>${updated}</p>
        <ul class="pd-chips" aria-label="태그">${post.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </header>
      <div class="memo-doc" aria-busy="true">
        <div class="skeleton sk-line"></div><div class="skeleton sk-line"></div>
        <div class="skeleton sk-line" style="width: 60%"></div>
      </div>`;
  }

  /* ---------- 05. 자격증 ---------- */
  // 선 아이콘 대신 각 프로그램을 떠올리게 하는 글자 타일로 보여 준다
  const CERT_MARK = { sheet: "X", slide: "P", doc: "한" };
  function renderCerts() {
    $("#certBody").innerHTML = data.certificates
      .map(
        (c, i) => `<article class="card cert reveal-up" style="--d:${i * 0.12}s">
          ${
            CERT_MARK[c.icon]
              ? `<span class="cert__icon cert__icon--${c.icon}" aria-hidden="true">${CERT_MARK[c.icon]}</span>`
              : `<span class="cert__icon">${svg(ICONS[c.icon] || ICONS.award)}</span>`
          }
          <div class="cert__info">
            <h3>${esc(c.name)}(${esc(c.grade)})</h3>
            <p>${esc(c.issuer)}</p>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------- 06. 연락 ---------- */
  function renderContact() {
    const p = data.profile;
    $("#contactBody").innerHTML = `
      <p class="contact__lead reveal">프로젝트, 협업 제안, 궁금한 점이 있다면 편하게 연락 주세요.</p>
      <div class="contact-grid">
        <article class="card contact-card reveal-left">
          <span class="contact-card__icon">${svg(ICONS.mail)}</span>
          <h3>이메일</h3>
          <p class="contact-card__value">${esc(p.email)}</p>
          <div class="contact-card__actions">
            <a class="btn btn--primary" href="mailto:${esc(p.email)}">${svg(ICONS.mail)}메일 보내기</a>
            <button class="btn btn--ghost" type="button" data-copy="${esc(p.email)}">${svg(ICONS.copy)}주소 복사</button>
          </div>
        </article>
        <article class="card contact-card reveal-right">
          <span class="contact-card__icon">${svg(ICONS.github)}</span>
          <h3>GitHub</h3>
          <p class="contact-card__value">@${esc(p.githubId)}</p>
          <div class="contact-card__actions">
            <a class="btn btn--primary" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">${svg(ICONS.github)}프로필 방문</a>
          </div>
        </article>
      </div>`;
  }

  /* ---------- 애니메이션 · 상호작용 ---------- */
  // 보이게 하고, 등장 전환이 끝나면 reveal-done 을 붙여 호버 전환을 원래대로 돌린다
  function reveal(el) {
    if (el.classList.contains("is-visible")) return;
    el.classList.add("is-visible");
    const done = (e) => {
      if (e && (e.target !== el || e.propertyName !== "transform")) return;
      el.classList.add("reveal-done");
      el.removeEventListener("transitionend", done);
    };
    // 안쪽 칩(.pop)도 각자 등장이 끝나면 순차 지연을 없애, 마우스를 떼자마자 원래대로 돌아오게 한다
    $$(".pop", el).forEach((p) => {
      const fin = (e) => {
        if (e && (e.target !== p || e.propertyName !== "opacity")) return;
        p.classList.add("pop-done");
        p.removeEventListener("transitionend", fin);
      };
      if (reduceMotion) return fin();
      p.addEventListener("transitionend", fin);
      setTimeout(() => fin(), 2300);
    });
    if (reduceMotion) return done();
    el.addEventListener("transitionend", done);
    // 백그라운드 탭처럼 transitionend 가 오지 않는 경우를 위한 안전장치
    setTimeout(() => el.classList.contains("is-visible") && done(), 1900);
  }

  function setupReveal() {
    const targets = $$(".reveal, .reveal-left, .reveal-right, .reveal-up, .reveal-scale, .project__cover");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach(reveal);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          reveal(en.target);
          io.unobserve(en.target);
        });
      },
      // 요소가 화면에 들어오자마자 등장시켜, 한 번 더 내려야 내용이 보이는 일이 없게 한다
      { threshold: 0, rootMargin: "0px 0px -24px 0px" }
    );
    targets.forEach((el) => io.observe(el));

    // 메뉴 링크 등으로 한 번에 건너뛰어 화면을 스치지 않은 요소도 보이게 한다
    let pending = targets;
    const sweep = () => {
      pending = pending.filter((el) => {
        if (el.classList.contains("is-visible")) return false;
        if (el.getBoundingClientRect().top < window.innerHeight) {
          reveal(el);
          io.unobserve(el);
          return false;
        }
        return true;
      });
      if (!pending.length) window.removeEventListener("scroll", onScroll);
    };
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      setTimeout(() => {
        queued = false;
        sweep();
      }, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* 메뉴·버튼으로 섹션에 이동할 때, 섹션이 화면에 다 들어가면 가운데에 두고
     넘치면 제목이 헤더 바로 아래에 오게 한다 (섹션 위 여백 때문에 내용이 아래로 밀려 잘리던 문제) */
  function setupAnchors() {
    const header = $("#header");
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const sec = id && document.getElementById(id);
      if (!sec || !sec.classList.contains("section")) return;
      e.preventDefault();
      const cs = getComputedStyle(sec);
      const rect = sec.getBoundingClientRect();
      const start = rect.top + window.scrollY + parseFloat(cs.paddingTop);
      const end = rect.bottom + window.scrollY - parseFloat(cs.paddingBottom);
      const offset = header.offsetHeight + 12;
      const avail = window.innerHeight - offset;
      const h = end - start;
      const gap = h <= avail ? (avail - h) / 2 : 0;
      // 연락하기처럼 푸터까지 한 화면에 보여 주는 섹션은 페이지 맨 아래로 간다
      const top =
        sec.dataset.snap === "end" ? document.documentElement.scrollHeight - window.innerHeight : start - offset - gap;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
      sec.setAttribute("tabindex", "-1");
      sec.focus({ preventScroll: true });
    });
  }

  /* 화면 맞춤: 섹션·프로젝트로 이동했을 때 내용이 한 화면에 다 보이도록, 넘치는 부분만 화면 높이에 맞게 줄인다.
     (휴대폰은 style.css 에서 먼저 촘촘하게 배치하고, 그래도 남는 만큼만 줄인다)
     섹션은 위아래 여백은 그대로 두고 안쪽 내용(제목·본문)만 줄인다 */
  const FIT_MIN = 0.55; // 이보다 작게는 줄이지 않는다 (글자를 읽을 수 없게 되므로)
  // 연락하기 내용의 시작부터 페이지 맨 아래(푸터 끝)까지의 높이
  const contactSpan = (sec) =>
    document.documentElement.scrollHeight -
    (sec.getBoundingClientRect().top + window.scrollY + parseFloat(getComputedStyle(sec).paddingTop));
  function fitToScreen(avail) {
    $$("[data-fit]").forEach((el) => {
      el.style.zoom = "";
      el.removeAttribute("data-fit");
    });
    const inner = (sec) => {
      const cs = getComputedStyle(sec);
      return sec.offsetHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    };
    // 줄이면 가로 폭이 넓어져 줄바꿈도 달라지므로, 화면에 맞는 가장 큰 배율을 이분 탐색으로 찾는다
    // 화면에 맞으면 true. min 배율로도 넘치면 false (그때 min 배율이 남아 있다)
    const shrink = (measure, targets, min = FIT_MIN) => {
      if (measure() <= avail) return true;
      const set = (z) =>
        targets.forEach((el) => {
          el.style.zoom = z;
          el.dataset.fit = "";
        });
      let lo = min;
      let hi = 1;
      set(lo);
      if (measure() > avail) return false; // 가장 작게 줄여도 넘치면 그대로 두고, 안쪽을 한 화면씩 넘겨 본다
      for (let i = 0; i < 7; i++) {
        const mid = (lo + hi) / 2;
        set(mid);
        if (measure() <= avail) lo = mid;
        else hi = mid;
      }
      set(Math.floor(lo * 1000) / 1000);
      return true;
    };
    $$(".section").forEach((sec) => {
      if ($(".project", sec)) return; // 프로젝트 섹션은 카드마다 따로 맞춘다
      // 마지막 섹션(연락하기)은 아래 푸터까지 한 화면에 같이 보이게 맞춘다
      if (sec.id === "contact") return shrink(() => contactSpan(sec), [...sec.children]);
      shrink(() => inner(sec), [...sec.children]);
    });
    // 줄인 요소 자신의 크기는 화면에 보이는 크기(getBoundingClientRect)로 잰다
    const projSec = $("#projects");
    $$(".project:not(.is-hidden)").forEach((pr, i) => {
      // 첫 프로젝트는 조금(85%까지)만 줄여서 '프로젝트' 제목·필터와 한 화면에 같이 들어가면 그렇게 맞춘다
      // (제목에서 멈춘 뒤 첫 카드까지 조금만 움직이는 일을 없앤다)
      if (i === 0 && projSec) {
        const headTop = () => projSec.getBoundingClientRect().top + parseFloat(getComputedStyle(projSec).paddingTop);
        if (shrink(() => pr.getBoundingClientRect().bottom - headTop(), [pr], 0.85)) return;
        pr.style.zoom = "";
      }
      shrink(() => pr.getBoundingClientRect().height, [pr]);
    });
  }

  /* 한 화면씩 맞춤: 화면에 다 들어가는 섹션·프로젝트는 가운데에, 넘치는 것은 시작(제목)에 맞춘다 */
  function setupSnap() {
    const header = $("#header");
    const apply = () => {
      const avail = window.innerHeight - header.offsetHeight - 12;
      fitToScreen(avail);
      $$("[data-snap]").forEach((el) => el.removeAttribute("data-snap"));
      $$(".section").forEach((sec) => {
        const cs = getComputedStyle(sec);
        const h = sec.offsetHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        // 프로젝트처럼 안쪽에 맞춤 지점이 따로 있는 섹션은 제목에만 맞춰, 사이에서 어중간하게 멈추지 않게 한다
        if ($(".project", sec)) {
          $(".section__title", sec).dataset.snap = "start";
          return;
        }
        // 긴 섹션은 섹션 전체를 맞춤 영역으로 둬서 그 안에서는 자유롭게 스크롤되고, 제목이 헤더 바로 아래에 온다.
        // 맞춤 영역은 위아래 여백을 뺀 내용 부분으로 줄인다 (여백 때문에 한 번 더 스크롤해야 하는 일을 막는다)
        // 연락하기는 푸터까지 한 화면에 들어가면 페이지 맨 아래에서 멈춘다("end")
        if (sec.id === "contact" && contactSpan(sec) <= avail) sec.dataset.snap = "end";
        else sec.dataset.snap = h > avail ? "start" : "center";
        sec.style.scrollMarginTop = `-${cs.paddingTop}`;
        sec.style.scrollMarginBottom = `-${cs.paddingBottom}`;
      });
      const projects = $$(".project:not(.is-hidden)");
      projects.forEach((pr) => {
        pr.dataset.snap = pr.getBoundingClientRect().height <= avail ? "center" : "start";
      });
      // 프로젝트 제목에서 멈췄을 때 첫 프로젝트가 이미 다 보이면, 첫 프로젝트 맞춤은 빼서 조금씩 두 번 멈추지 않게 한다
      const title = $("#projects .section__title");
      if (title && projects[0]) {
        const offset = header.offsetHeight + 12;
        const titleY = title.getBoundingClientRect().top + window.scrollY - offset;
        const firstBottom = projects[0].getBoundingClientRect().bottom + window.scrollY - titleY;
        if (firstBottom <= window.innerHeight) projects[0].removeAttribute("data-snap");
      }
    };
    apply();
    let t;
    window.addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(apply, 200);
    });
    // 프로젝트 필터로 보이는 카드가 바뀌면 다시 계산한다
    document.addEventListener("click", (e) => {
      if (e.target.closest(".filter-btn")) setTimeout(apply, 50);
    });
    if (document.fonts) document.fonts.ready.then(apply);
    setupPaging(header);
  }

  /* 휠·트랙패드·터치·키보드 모두 같은 방식으로, 한 번 움직이면 다음 맞춤 지점까지 직접 천천히 이동시킨다.
     (휴대폰·태블릿도 PC와 똑같이 동작한다) */
  function setupPaging(header) {
    if (reduceMotion) return;
    const html = document.documentElement;
    const DURATION = 700;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    // 멈출 위치 목록: 맞춤 지점과 같고, 화면보다 긴 영역은 그 안을 한 화면씩 나눠 내려간다
    const stops = () => {
      const offset = header.offsetHeight + 12;
      const avail = window.innerHeight - offset;
      const max = html.scrollHeight - window.innerHeight;
      const ys = [0, max];
      const box = (el) => {
        const r = el.getBoundingClientRect();
        let top = r.top + window.scrollY;
        let bottom = r.bottom + window.scrollY;
        if (el.classList.contains("section")) {
          const cs = getComputedStyle(el);
          top += parseFloat(cs.paddingTop);
          bottom -= parseFloat(cs.paddingBottom);
        }
        return [top, bottom];
      };
      $$("[data-snap]").forEach((el) => {
        // 섹션 제목은 등장 효과로 조금 내려가 있을 수 있어 섹션 내용의 시작을 쓴다
        const target = el.classList.contains("section__title") ? el.closest(".section") : el;
        const [top, bottom] = box(target);
        if (el.dataset.snap === "end") return; // 페이지 맨 아래(max)에서 멈춘다
        if (el.dataset.snap === "center") {
          ys.push((top + bottom) / 2 - offset - avail / 2);
          return;
        }
        ys.push(top - offset);
        if (target === el) {
          // 긴 영역 안쪽: 한 화면씩 내려가다가 끝은 영역의 아래쪽에 맞춘다
          const end = bottom - window.innerHeight; // CSS 맞춤 영역의 끝과 같은 위치
          for (let y = top - offset + avail * 0.85; y < end; y += avail * 0.85) ys.push(y);
          if (end > top - offset) ys.push(end);
        }
      });
      return [...new Set(ys.map((y) => Math.round(Math.min(Math.max(y, 0), max))))].sort((a, b) => a - b);
    };

    let busy = false;
    let pending = 0; // 이동 중에 들어온 새 동작(휠·터치)은 버리지 않고, 이동이 끝나면 이어서 한 칸 더 간다
    const go = (to) => {
      busy = true;
      const from = window.scrollY;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / DURATION);
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" });
        if (t < 1) requestAnimationFrame(step);
        else {
          busy = false;
          const d = pending;
          pending = 0;
          if (d) move(d);
        }
      };
      requestAnimationFrame(step);
    };
    // dir: 1 이면 다음, -1 이면 이전 맞춤 지점으로. queue 가 참이면 이동 중일 때 예약해 둔다
    const move = (dir, queue = false) => {
      if (busy) {
        if (queue) pending = dir;
        return;
      }
      const y = window.scrollY;
      const list = stops();
      const next = dir > 0 ? list.find((v) => v > y + 8) : [...list].reverse().find((v) => v < y - 8);
      if (next !== undefined) go(next);
    };
    // 메뉴나 프로젝트 상세 창이 열려 있으면 페이지 이동을 멈추고 그 안의 스크롤을 그대로 둔다
    const menuOpen = () =>
      document.body.classList.contains("nav-open") || document.documentElement.classList.contains("pd-open");

    /* 휠·트랙패드: 이어지는 입력은 한 번의 동작으로 보되, 새로 쓸어 넘긴 것은 알아챈다.
       Mac 트랙패드는 손을 뗀 뒤에도 1~2초 넘게 점점 작아지는 관성 입력이 이어져서,
       "입력 사이가 200ms 넘게 비어야 새 동작"으로만 보면 그사이에 다시 쓸어도 무시되었다.
       그래서 관성으로 줄어들던 입력이 다시 크게 커지거나 방향이 바뀌면 새 동작으로 본다.
       손가락이 닿아 있는 동안의 입력은 값이 크게 들쭉날쭉해서(예: 22 → 9 → 31) 하나씩 비교하면
       한 번 쓸었는데 두 번 넘어가므로, 최근 200ms 입력의 합으로 평활해서 비교한다 */
    const WINDOW = 200;
    let lastWheel = 0;
    let lastDir = 0;
    let armed = false; // 새 동작이 시작되어 아직 이동을 일으키지 않은 상태
    let firedAt = 0;
    let recent = []; // 최근 WINDOW ms 동안의 [시각, 크기]
    let peak = 0; // 이동을 일으킨 뒤 평활값이 가장 컸을 때
    let trough = 0; // 그 뒤로 평활값이 가장 작아졌을 때
    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX) || menuOpen()) return;
        e.preventDefault();
        const now = performance.now();
        const abs = Math.abs(e.deltaY);
        const dir = e.deltaY > 0 ? 1 : -1;
        const gap = now - lastWheel;
        lastWheel = now;
        if (gap > 200) recent = [];
        recent.push([now, abs]);
        while (now - recent[0][0] > WINDOW) recent.shift();
        const level = recent.reduce((s, r) => s + r[1], 0);
        // 방향 바뀜은 아주 작은 흔들림(1~3px)은 빼고 본다
        let fresh = gap > 200 || (dir !== lastDir && abs >= 4);
        if (abs >= 4) lastDir = dir;
        // 손가락 구간이 끝나 관성만 남았을 때(이동 후 600ms 뒤), 평활값이 가장 컸던 때의 45% 아래로
        // 줄었다가 다시 1.6배 넘게 커지면 새로 쓸어 넘긴 것이다
        if (!fresh && now - firedAt > 600 && trough <= peak * 0.45 && level >= trough * 1.6 + 20) fresh = true;
        if (level >= peak) peak = trough = level;
        else trough = Math.min(trough, level);
        if (fresh) armed = true;
        if (!armed || abs < 2) return;
        armed = false;
        firedAt = now;
        lastDir = dir; // 첫 입력이 작아도(1~3px) 방향을 기록해, 바로 다음 입력이 '방향 바뀜'으로 또 넘어가지 않게 한다
        peak = trough = level;
        move(dir, true);
      },
      { passive: false }
    );

    /* 터치(휴대폰·태블릿): 기본 스크롤을 막고, 손가락을 뗄 때 쓸어 올린 방향으로 한 칸 이동한다.
       가로로 미는 동작과 두 손가락 확대는 그대로 둔다 */
    let touch = null;
    window.addEventListener(
      "touchstart",
      (e) => {
        touch = e.touches.length === 1 && !menuOpen() ? { x: e.touches[0].clientX, y: e.touches[0].clientY, axis: null } : null;
      },
      { passive: true }
    );
    window.addEventListener(
      "touchmove",
      (e) => {
        if (!touch || e.touches.length !== 1) {
          touch = null;
          return;
        }
        const dx = e.touches[0].clientX - touch.x;
        const dy = e.touches[0].clientY - touch.y;
        if (!touch.axis) touch.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (touch.axis === "y" && e.cancelable) e.preventDefault();
      },
      { passive: false }
    );
    window.addEventListener("touchend", (e) => {
      if (!touch || touch.axis !== "y") return (touch = null);
      const dy = touch.y - e.changedTouches[0].clientY;
      touch = null;
      // 이동하는 도중에 다시 쓸어도 버리지 않고 이어서 한 칸 더 간다
      if (Math.abs(dy) >= 30) move(dy > 0 ? 1 : -1, true);
    });
    window.addEventListener("touchcancel", () => (touch = null));

    // 키보드: 방향키·Page Up/Down·스페이스도 한 칸씩 이동한다 (입력칸과 버튼 위의 스페이스는 그대로 둔다)
    window.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || menuOpen()) return;
      const t = e.target;
      if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      const onControl = /^(BUTTON|A|SUMMARY)$/.test(t.tagName);
      let dir = 0;
      if (e.key === "ArrowDown" || e.key === "PageDown") dir = 1;
      else if (e.key === "ArrowUp" || e.key === "PageUp") dir = -1;
      else if (e.key === " " && !onControl) dir = e.shiftKey ? -1 : 1;
      if (!dir) return;
      e.preventDefault();
      move(dir);
    });
  }

  function setupScrollSpy() {
    // 상단 메뉴와 오른쪽 목차를 함께 표시한다
    const links = $$(".nav__link, .toc__link");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$("main section[id]").forEach((s) => io.observe(s));
  }

  function setupScroll() {
    const header = $("#header");
    const bar = $(".scroll-progress span");
    const toTop = $("#toTop");
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      header.classList.toggle("is-scrolled", y > 10);
      const menuOpen = document.body.classList.contains("nav-open");
      header.classList.toggle("is-hidden", !menuOpen && y > lastY && y > 400);
      toTop.classList.toggle("is-show", y > 600);
      lastY = y;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
  }

  function setupMenu() {
    const btn = $("#menuToggle");
    const backdrop = $("#navBackdrop");
    const links = $$(".nav__link");
    const isOpen = () => document.body.classList.contains("nav-open");
    const setOpen = (open, restoreFocus = true) => {
      const wasOpen = isOpen();
      document.body.classList.toggle("nav-open", open);
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      backdrop.hidden = !open;
      if (open) setTimeout(() => links[0].focus(), 60);
      else if (wasOpen && restoreFocus) btn.focus();
    };
    // 열린 메뉴에서는 Tab 이 메뉴 링크와 닫기 버튼 사이에서만 돈다
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Tab" || !isOpen()) return;
      const order = [...links, btn];
      const i = order.indexOf(document.activeElement);
      e.preventDefault();
      const next = i === -1 ? 0 : (i + (e.shiftKey ? -1 : 1) + order.length) % order.length;
      order[next].focus();
    });
    btn.addEventListener("click", () => setOpen(!document.body.classList.contains("nav-open")));
    backdrop.addEventListener("click", () => setOpen(false));
    links.forEach((a) => a.addEventListener("click", () => setOpen(false, false)));
    document.addEventListener("keydown", (e) => e.key === "Escape" && isOpen() && setOpen(false));
    window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => e.matches && setOpen(false, false));
  }


  function setupSpotlight() {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const el = $(".spotlight");
    window.addEventListener(
      "pointermove",
      (e) => {
        el.style.setProperty("--mx", `${e.clientX}px`);
        el.style.setProperty("--my", `${e.clientY}px`);
      },
      { passive: true }
    );
  }

  function setupTilt() {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    $$(".project__cover").forEach((cover) => {
      cover.addEventListener("pointermove", (e) => {
        const r = cover.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        cover.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
        cover.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
      });
      cover.addEventListener("pointerleave", () => {
        cover.style.setProperty("--rx", "0deg");
        cover.style.setProperty("--ry", "0deg");
      });
    });
  }

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
  }

  function setupCopy() {
    document.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy], [data-copy-code]");
      if (!btn) return;
      const isCode = "copyCode" in btn.dataset;
      const text = isCode ? $("code", btn.closest(".memo-code")).textContent : btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = Object.assign(document.createElement("textarea"), { value: text });
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      toast(isCode ? "코드를 복사했어요" : "이메일 주소를 복사했어요");
    });
  }

  /* ---------- 시작 ---------- */
  function init() {
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderMemos();
    renderCerts();
    renderContact();
    $("#year").textContent = new Date().getFullYear();

    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");

    typeRole();
    setupReveal();
    setupSnap();
    setupScrollSpy();
    setupTilt();
  }

  setupMenu();
  setupDetail();
  setupAnchors();
  setupScroll();
  setupSpotlight();
  setupCopy();

  // 글꼴이 준비될 때까지 스켈레톤을 보여 준다 (최대 1.5초)
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const timeout = new Promise((r) => setTimeout(r, 1500));
  // 글 목록은 높이가 정해져야 화면 맞춤을 계산할 수 있어 함께 기다린다
  const memosReady = window.MEMO.loadIndex().then(
    (m) => (memos = m),
    (err) => console.error("글 목록을 불러오지 못했습니다.", err)
  );
  Promise.all([Promise.race([fontsReady, timeout]), memosReady]).then(init);
})();
