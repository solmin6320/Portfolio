/*
 * 메모 블로그 — study-Blog 저장소의 글(posts/)을 원본 파일 그대로 읽어 화면에 그립니다.
 * 글을 추가하거나 고칠 때는 study-Blog 의 posts 폴더를 이 저장소의 posts 폴더에 그대로 덮어쓰면 됩니다.
 *
 * 글자와 구조가 블로그와 같아야 하므로 마크다운 변환기·버전·설정을 study-Blog(js/markdown.js)와 똑같이 맞췄습니다.
 * (marked 12.0.2 · highlight.js 11.9.0) 위험한 코드를 걸러 내는 DOMPurify 만 보안 수정이 들어간 3.5.2 를 씁니다.
 * 버전을 올리면 integrity 값과 index.html 의 Content-Security-Policy 주소도 함께 바꿔야 합니다.
 */
(function () {
  "use strict";

  const CDN = "https://cdn.jsdelivr.net/npm/";
  const LIBS = [
    {
      ready: () => window.marked,
      src: `${CDN}marked@12.0.2/marked.min.js`,
      integrity: "sha384-/TQbtLCAerC3jgaim+N78RZSDYV7ryeoBCVqTuzRrFec2akfBkHS7ACQ3PQhvMVi",
    },
    {
      ready: () => window.DOMPurify,
      src: `${CDN}dompurify@3.5.2/dist/purify.min.js`,
      integrity: "sha384-Zde7GXYEqivtf6MDEdlJYlSvFw8HvMuFNe97MxA/ZaALvsMNSB/+vUheqcIZyTlL",
    },
    {
      ready: () => window.hljs,
      src: `${CDN}@highlightjs/cdn-assets@11.9.0/highlight.min.js`,
      integrity: "sha384-F/bZzf7p3Joyp5psL90p/p89AZJsndkSoGwRpXcZhleCWhd8SnRuoYo4d0yirjJp",
      optional: true, // 색칠만 빠질 뿐 글은 읽을 수 있다
    },
  ];

  /* ---------- 불러오기 ---------- */
  // 변환기는 글을 처음 열 때 한 번만 받는다 (첫 화면을 느리게 하지 않는다)
  let libs = null;
  function loadLibs() {
    if (libs) return libs;
    libs = Promise.all(
      LIBS.map(
        (lib) =>
          new Promise((resolve, reject) => {
            if (lib.ready()) return resolve();
            const s = Object.assign(document.createElement("script"), {
              src: lib.src,
              integrity: lib.integrity,
              crossOrigin: "anonymous",
              referrerPolicy: "no-referrer",
            });
            s.onload = resolve;
            s.onerror = () => {
              s.remove();
              if (lib.optional) resolve();
              else reject(new Error(`불러오지 못함: ${lib.src}`));
            };
            document.head.appendChild(s);
          })
      )
    ).then(configure);
    libs.catch(() => (libs = null)); // 실패하면 다음에 다시 받는다
    return libs;
  }

  async function get(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`${res.status} ${path}`);
    return res;
  }

  // 글 목록: posts/index.json(글) + posts/categories.json(분류 이름과 순서)
  async function loadIndex() {
    const [index, cats] = await Promise.all(
      ["posts/index.json", "posts/categories.json"].map((p) => get(p).then((r) => r.json()))
    );
    return {
      posts: index.posts,
      categories: [...cats.categories].sort((a, b) => a.order - b.order),
    };
  }

  // 글 본문: 파일 맨 위의 머리말(--- 사이)만 떼고 나머지는 한 글자도 바꾸지 않는다
  const bodies = new Map();
  async function loadBody(post) {
    if (!bodies.has(post.id)) {
      const text = await get(`posts/${encodeURIComponent(post.category)}/${encodeURIComponent(post.id)}.md`).then((r) =>
        r.text()
      );
      bodies.set(
        post.id,
        text.replace(/^\uFEFF/, "").replace(/^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, "")
      );
    }
    return bodies.get(post.id);
  }

  /* ---------- 마크다운 → 화면 (study-Blog 와 같은 설정) ---------- */
  let configured = false;
  function configure() {
    if (configured) return;
    configured = true;
    window.marked.setOptions({ gfm: true, breaks: false, pedantic: false });
    // 본문에 남는 입력칸은 체크리스트가 만드는 비활성 체크박스뿐이다
    window.DOMPurify.addHook("afterSanitizeAttributes", (node) => {
      if (node.tagName !== "INPUT") return;
      if ((node.getAttribute("type") || "").trim().toLowerCase() === "checkbox") node.setAttribute("disabled", "");
      else node.remove();
    });
  }

  const LANG_LABEL = new Map(
    Object.entries({
      js: "JavaScript", javascript: "JavaScript", ts: "TypeScript", typescript: "TypeScript",
      html: "HTML", xml: "HTML", css: "CSS", scss: "SCSS", json: "JSON", md: "Markdown",
      markdown: "Markdown", bash: "Bash", sh: "Shell", shell: "Shell", sql: "SQL",
      python: "Python", py: "Python", java: "Java", yaml: "YAML", yml: "YAML",
      diff: "Diff", plaintext: "text", text: "text",
    })
  );

  const el = (tag, props, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  function toFragment(markdown) {
    const root = window.DOMPurify.sanitize(window.marked.parse(markdown), {
      RETURN_DOM_FRAGMENT: true,
      USE_PROFILES: { html: true },
      ADD_ATTR: ["target"],
      FORBID_TAGS: [
        "style", "form", "iframe", "object", "embed", "script", "button", "select", "textarea", "dialog", "template",
      ],
      FORBID_ATTR: ["style"],
      SANITIZE_NAMED_PROPS: true, // 글 속의 id·name 이 화면 코드가 쓰는 이름과 겹치지 않게 한다
    });

    // 넘치는 표는 표만 가로로 밀어 볼 수 있게 감싼다
    root.querySelectorAll("table").forEach((table) => {
      const wrap = el("div", { className: "memo-table", tabIndex: 0 });
      wrap.setAttribute("role", "region");
      wrap.setAttribute("aria-label", "표");
      table.replaceWith(wrap);
      wrap.append(table);
    });

    // 코드 블록: 언어 이름과 복사 버튼을 위에 붙이고 색을 입힌다
    root.querySelectorAll("pre > code").forEach((code) => {
      const cls = [...code.classList].find((c) => c.startsWith("language-"));
      const lang = cls ? cls.slice("language-".length).toLowerCase() : "";
      const label = lang ? LANG_LABEL.get(lang) || lang : "text";
      if (window.hljs) window.hljs.highlightElement(code);
      const copy = el("button", { type: "button", className: "memo-code__copy", textContent: "복사" });
      copy.setAttribute("aria-label", `${label} 코드 복사`);
      copy.dataset.copyCode = "";
      const pre = code.parentNode;
      const wrap = el("div", { className: "memo-code" });
      pre.replaceWith(wrap);
      wrap.append(
        el("div", { className: "memo-code__bar" }, el("span", { className: "memo-code__lang", textContent: label }), copy),
        pre
      );
    });

    root.querySelectorAll("a[href]").forEach((a) => {
      if (!/^https?:\/\//i.test(a.getAttribute("href"))) return;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
    root.querySelectorAll("img").forEach((img) => {
      img.loading = "lazy";
      img.decoding = "async";
      if (!img.getAttribute("alt")) img.alt = "";
    });
    return root;
  }

  // 글 하나를 화면 조각으로 만든다
  async function render(post) {
    const [body] = await Promise.all([loadBody(post), loadLibs()]);
    return toFragment(body);
  }

  window.MEMO = { loadIndex, render };
})();
