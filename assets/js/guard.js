/* 다른 사이트가 이 페이지를 몰래 끼워 넣어 엉뚱한 곳을 누르게 하는 것(클릭재킹)을 막는다.
   끼워진 화면에서는 내용을 숨기고 원래 사이트를 새 창으로 여는 링크만 보여 준다 */
(function () {
  "use strict";
  if (window.top === window.self) return;
  try {
    if (window.top.location.origin === window.location.origin) return;
  } catch {
    // 다른 사이트면 주소를 읽을 수 없어 여기로 온다
  }
  window.FRAMED = true;
  document.documentElement.classList.add("is-framed");
  document.addEventListener("DOMContentLoaded", () => {
    const a = document.createElement("a");
    a.className = "btn btn--primary";
    a.href = window.location.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "포트폴리오 새 창으로 열기";
    const box = document.createElement("div");
    box.className = "framed";
    box.append(a);
    document.body.append(box);
  });
})();
