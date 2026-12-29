/* 사이트와 같은 데이터(data.js · project-details.js)를 인쇄용 문서로 그린다. 글을 따로 적지 않아 사이트와 내용이 어긋나지 않는다 */
(function () {
  const d = window.PORTFOLIO;
  const details = window.PROJECT_DETAILS;
  const ROOT = "../../";
  const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // 링크로 쓸 주소는 웹·메일 주소만 허용한다 (javascript: 같은 실행용 주소는 # 으로 바꾼다)
  const safeUrl = (u) => {
    try {
      return ["https:", "http:", "mailto:"].includes(new URL(u, document.baseURI).protocol) ? esc(u) : "#";
    } catch {
      return "#";
    }
  };
  const src = (u) => (/^https?:/.test(u) ? u : ROOT + u);
  const link = (url, text = url) => `<a href="${safeUrl(url)}">${esc(text)}</a>`;
  const plain = (rt) => (rt || []).map((r) => r[0]).join("");
  const rich = (rt) =>
    (rt || [])
      .map(([t, m = {}]) => {
        let h = esc(t).replace(/\n/g, "<br>");
        if (m.c) h = `<code>${h}</code>`;
        if (m.b) h = `<strong>${h}</strong>`;
        if (m.a) h = `<a href="${safeUrl(m.a)}">${h}</a>`;
        return h;
      })
      .join("")
      .replace(/(<br>)+$/, "");
  const allBold = (rt) => (rt || []).length > 0 && rt.every((r) => r[1] && r[1].b);

  function blocks(list) {
    let out = "";
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.t === "h") out += `<h3>${b.n ? `${b.n}. ` : ""}${rich(b.rt)}</h3>`;
      else if (b.t === "h2") out += `<h4>${rich(b.rt)}</h4>`;
      else if (b.t === "p") {
        const label = allBold(b.rt) && plain(b.rt).length <= 24;
        out += `<p${label ? ' class="label"' : ""}>${rich(b.rt)}</p>`;
      } else if (b.t === "cap") {
        // 설명과 바로 뒤 사진이 다른 쪽으로 갈라지지 않게 묶는다
        const img = list[i + 1] && list[i + 1].t === "img" ? list[++i] : null;
        out += `<div class="shot"><p class="cap">${rich(b.rt)}</p>${img ? `<img src="${esc(src(img.src))}" alt="">` : ""}</div>`;
      } else if (b.t === "img") out += `<div class="shot"><img src="${esc(src(b.src))}" alt=""></div>`;
      else if (b.t === "ul" || b.t === "ol")
        out += `<${b.t}>${b.items.map((x) => `<li>${rich(x.rt)}${x.c ? blocks(x.c) : ""}</li>`).join("")}</${b.t}>`;
      else if (b.t === "callout") out += `<div class="callout">${blocks(b.c)}</div>`;
      else if (b.t === "toggle") out += `<div class="trouble"><h4>${rich(b.rt)}</h4>${blocks(b.c)}</div>`;
      else if (b.t === "table")
        out += `<table>${b.rows
          .map((r, n) => {
            const tag = b.head && n === 0 ? "th" : "td";
            return `<tr>${r.map((c) => `<${tag}>${rich(c)}</${tag}>`).join("")}</tr>`;
          })
          .join("")}</table>`;
      else if (b.t === "bookmark") out += `<p class="link"><strong>${rich(b.title)}</strong><br>${link(b.url)}</p>`;
    }
    return out;
  }

  // 사이트의 상세 창과 같게, 기술 스택 표에 data.js 의 extraTech·extraTechRows 를 더한다
  function withExtraTech(pr, list) {
    const add = pr.extraTech || {};
    return list.map((b) => {
      if (b.t !== "table" || !b.head || plain(b.rows[0][0]) !== "분류") return b;
      const rows = b.rows.map((r, i) => {
        const extra = i ? add[plain(r[0])] : null;
        return extra ? [r[0], [...r[1], [", " + extra.join(", ")]], ...r.slice(2)] : r;
      });
      (pr.extraTechRows || []).forEach((x) => rows.push([[[x.category]], [[x.tech]], [[x.reason]]]));
      return { ...b, rows };
    });
  }

  function project(pr) {
    const x = details[pr.id];
    const extra = pr.extraSkills || [];
    const props = x
      ? x.props.map((p) => {
          const v = p.name === "사용한 스킬" ? [...p.values, ...extra.filter((e) => !p.values.includes(e))] : p.values;
          return `<div><dt>${esc(p.name)}</dt><dd>${esc(v.join(p.type === "text" ? "" : ", "))}</dd></div>`;
        })
      : [`<div><dt>사용 기술</dt><dd>${esc(pr.stack.join(", "))}</dd></div>`];
    return `<section class="project">
      <header class="project__head">
        <p class="badges">${pr.badges.map((b) => esc(b.text)).join(" · ")}</p>
        <h2>${esc(pr.title)}<small>${esc(pr.subtitle)}</small></h2>
        <p>${esc(pr.summary)}</p>
      </header>
      ${pr.coverImg ? `<img class="cover" src="${esc(src(pr.coverImg))}" alt="">` : ""}
      <ul class="dots">${pr.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      ${pr.links.filter((l) => l.url).map((l) => `<p>${esc(l.label)}: ${link(l.url)}</p>`).join("")}
      <dl class="props">${props.join("")}</dl>
      ${x ? `<div class="body">${blocks(withExtraTech(pr, x.blocks))}</div>` : ""}
    </section>`;
  }

  const p = d.profile;
  const site = "https://solmin6320.github.io/Portfolio/";
  document.getElementById("doc").innerHTML = `
    <header class="head">
      <h1>${esc(p.name)}</h1>
      <p class="head__role">${esc(p.role)}</p>
      <p class="head__tag">${esc(p.tagline)}</p>
      <p class="head__links"><span>${link("mailto:" + p.email, p.email)}</span><span>${link(p.github)}</span><span>${link(site)}</span></p>
    </header>
    <section class="sec"><h2>소개</h2>${p.intro.map((t) => `<p>${esc(t)}</p>`).join("")}</section>
    <section class="sec"><h2>경력</h2>${d.experience
      .map((e) => `<div class="row"><p><strong>${esc(e.role)}</strong> · ${link(e.url, e.company)}</p><p class="muted">${esc(e.period)}</p></div>`)
      .join("")}</section>
    <section class="sec"><h2>개발 방향</h2><div class="grid">${d.approach
      .map((a) => `<div><h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p></div>`)
      .join("")}</div></section>
    <section class="sec"><h2>기술 스택</h2><table class="skills">${d.skills
      .map((g) => {
        const items = [...g.items].sort((a, b) => (b.main ? 1 : 0) - (a.main ? 1 : 0));
        return `<tr><th>${esc(g.label)}</th><td>${items
          .map((i) => (i.main ? `<b>${esc(i.name)}</b><span class="star">★</span>` : esc(i.name)))
          .join(", ")}</td></tr>`;
      })
      .join("")}</table><p class="muted"><span class="star">★</span> 주로 쓰는 기술</p></section>
    <section class="sec"><h2>자격증</h2><p>${d.certificates
      .map((c) => `${esc(c.name)} ${esc(c.grade)}등급 (${esc(c.issuer)})`)
      .join(" · ")}</p></section>
    ${d.projects.map(project).join("")}`;
})();
