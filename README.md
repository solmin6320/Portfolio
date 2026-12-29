# 김솔민 포트폴리오

문제를 정의하고, 구조로 풀어내는 SW 개발자 김솔민의 포트폴리오입니다.

- 사이트 : https://solmin6320.github.io/Portfolio/

## 구성

| 섹션 | 내용 |
|---|---|
| 첫 화면 | 이름, 직무, 한 줄 소개, 바로가기 버튼 |
| 01. 소개 & 개발 방향 | 소개 글, 경력, 개발 방식(4가지) |
| 02. 기술 스택 | 언어 · 프레임워크·라이브러리 · API · 데이터베이스 · 인프라 · 도구 (★ 주력 기술) |
| 03. 프로젝트 | 분실물 찾기, 잔디로그, STARFLOW, 카페 '오후 세 시' |
| 04. 메모 블로그 | 공부한 내용을 정리한 글 (분류별 보기, 누르면 본문 창) |
| 05. 자격증 | ITQ 엑셀 · 파워포인트 · 한글 A등급 |
| 06. 연락하기 | 이메일, GitHub |

## 특징

- 빌드 없이 HTML · CSS · JavaScript만으로 만들어 GitHub Pages에 그대로 올라갑니다.
- 어두운 배경의 다크 테마 하나로 통일
- 스크롤하면 아래에서 올라오거나 옆에서 들어오는 등장 효과, 첫 화면 타이핑 효과
- 내용이 준비되기 전에는 스켈레톤 화면을 보여 줍니다.
- 휴대폰 · 태블릿 · PC 반응형, 움직임 줄이기 설정 존중

## 내용 고치기

보이는 내용은 모두 [`assets/js/data.js`](assets/js/data.js) 한 곳에 있습니다.
프로젝트를 추가하거나 문구를 바꿀 때는 이 파일만 고치면 됩니다.

메모 블로그의 글은 [study-Blog](https://github.com/solmin6320/study-Blog)의 `posts` 폴더를 그대로 복사한 것입니다.
글을 추가하거나 고쳤을 때는 그 폴더를 이 저장소의 `posts`에 그대로 덮어쓰면 됩니다.

```
index.html            뼈대(스켈레톤 포함)
assets/css/style.css  디자인 · 애니메이션 · 반응형
assets/js/data.js     내용(프로필 · 기술 · 프로젝트 · 자격증)
assets/js/main.js     화면 그리기 · 상호작용
assets/js/memo.js     메모 블로그 글 읽기 · 마크다운 변환
assets/js/guard.js    다른 사이트에 끼워진 화면 막기
tools/pdf/            PDF 만들기
posts/                메모 블로그 글 원본(마크다운)과 목록
```

## 프로젝트 링크

`https://solmin6320.github.io/Portfolio/#project/glog`처럼 주소 끝에 프로젝트 id를 붙이면 상세 내용이 바로 열립니다.
사용할 수 있는 id: `lost-and-found`, `glog`, `starflow`

## PDF 다시 만들기

첫 화면의 **PDF 다운로드**는 `assets/kim-solmin-portfolio.pdf` 파일입니다. 내용을 고친 뒤에는 다시 만들어야 합니다. (Mac, Google Chrome 필요)

```bash
./tools/pdf/build.sh
```

## 로컬에서 보기

```bash
python -m http.server 8000
# http://localhost:8000
```

## 배포 (GitHub Pages)

저장소 **Settings → Pages → Build and deployment**에서
Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 정하면 배포됩니다.
