# 손그림 보드

> **에이전트 작업 안내** · 수정 전 [AGENTS.md](./AGENTS.md)를 먼저 읽고 작업할 하위 폴더의 지침도 확인하세요. 자동으로 읽지 않는 도구에서는 첫 요청에 `저장소 루트의 AGENTS.md와 작업 경로의 하위 지침을 먼저 읽고 진행해.`를 덧붙이세요.

손으로 그린 느낌의 사각형·마름모·원·화살표·선·펜·글자를 그리는 한국어 화이트보드 웹앱입니다. 설치할 것 없이 브라우저에서 돌아가고, 휴대폰 터치도 됩니다.

<!-- code-structure:begin -->
## 코드 구조

[**데이터 흐름 · 변경 영향 · 테스트 · 유지보수 보기 →**](./docs/code-atlas.md)

![sketch-board · 코드 구조](./docs/code-structure.svg)

[원본 SVG](./docs/code-structure.svg) · [분석 기준 `c502d90a9d`](https://github.com/33modeling/sketch-board/tree/c502d90a9d8745522ac8b17ea3620d1eb03c81c0)

<details>
<summary>그림에 표시한 경로와 근거</summary>

- [`src/app.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js)
  - [L2](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L2) 가져옴 → [`src/render.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/render.js)
  - [L3](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L3) 가져옴 → [`src/geometry.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/geometry.js)
  - [L7](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L7) 가져옴 → [`src/scene.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/scene.js)
- [`index.html`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/index.html)
  - [L10](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/index.html#L10) 스타일 적용 → [`src/styles.css`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/styles.css)
  - [L168](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/index.html#L168) 불러옴 → [`src/app.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js)
- [`src/render.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/render.js)
  - [L2](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/render.js#L2) 가져옴 → [`src/shapes.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/shapes.js)
- [`src/app.js:89`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L89) · [`render`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L89)
  - [L104](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L104) 호출식 → [`selectedEls`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L86)
  - [L107](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L107) 호출식 → [`strokeBox`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L126)
  - [L112](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L112) 호출식 → [`pad`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/app.js#L125)

같이 읽을 테스트

- [`tests/rough.test.mjs:4`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/tests/rough.test.mjs#L4) → [`src/shapes.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/shapes.js)
- [`tests/rough.test.mjs:5`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/tests/rough.test.mjs#L5) → [`src/scene.js`](https://github.com/33modeling/sketch-board/blob/c502d90a9d8745522ac8b17ea3620d1eb03c81c0/src/scene.js)

[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) · [AGENTS.md](./AGENTS.md)

표시한 버전에서 확인한 경로만 발췌했습니다. 실행 순서와 조건별 분기는 해당 줄에서 확인하세요.

</details>
<!-- code-structure:end -->

## 기능

- 흔들리는 손그림 선(직접 구현, 외부 라이브러리 없음), 빗금·격자·꽉 채우기, 실선·끊은 선·점선, 손 떨림 3단계
- 고르기·옮기기·크기 조절(8개 손잡이, Shift 비율 유지)·묶기/풀기(겹친 묶음, 두 번 눌러 묶음 안으로)·복제·순서
- 실행 취소/다시 실행, 확대/이동(Ctrl+휠, 스페이스·가운데 단추 끌기, 두 손가락)
- 라이브러리: 자주 쓰는 도형 저장(이 브라우저), 파일로 저장·가져오기(`.excalidrawlib` 도 읽음)
- 내보내기: PNG(1~3배)·SVG(장면 정보를 넣어 다시 열 수 있음), 장면 JSON 저장·열기(Excalidraw 장면의 기본 도형도 읽음), 자동 저장

## 실행

```sh
npm run serve      # http://127.0.0.1:5180/
npm test           # 단위 시험
npm run build      # dist/
PLAYWRIGHT=<playwright 모듈 경로> npm run test:e2e   # 브라우저 시험(선택)
```

## 참고

[Excalidraw](https://github.com/excalidraw/excalidraw)(MIT)의 동작 방식을 REA 로 분석해 참고했고, 코드는 새로 썼습니다. 분석 기록은 [docs/rea/excalidraw-analysis.md](docs/rea/excalidraw-analysis.md).

글자는 기기에 있는 손글씨 글꼴(나눔손글씨 펜 등)을 쓰고, 없으면 기본 글꼴로 보입니다.

MIT 라이선스.
