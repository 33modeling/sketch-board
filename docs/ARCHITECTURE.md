# sketch-board 소프트웨어 설계

손그림 보드 — 손그림 느낌 도형·화살표·글자 한국어 화이트보드 웹앱 (Excalidraw REA 분석 참고, 새로 작성)

브라우저 진입 파일은 `index.html`입니다.
HTML에 선언된 로컬 스크립트 순서는 `src/app.js`입니다.

### 실행과 구성

`index.html`, `src/app.js`, `package.json`, `scripts/build.mjs`, `scripts/serve.mjs`, `src/export-svg.js`, `src/geometry.js`, `src/groups.js`

### 모듈 연결

| 호출 또는 재노출 모듈 | 참조하는 로컬 모듈 |
|---|---|
| `src/app.js` | `src/render.js`, `src/geometry.js`, `src/groups.js`, `src/history.js`, `src/viewport.js`, `src/scene.js`, `src/library.js`, `src/export-svg.js`, `src/ops.js` |
| `src/export-svg.js` | `src/shapes.js`, `src/geometry.js` |
| `src/geometry.js` | `src/shapes.js` |

### 코드에서 찾을 수 있는 동작

| 구현 위치 | 함수 또는 타입 |
|---|---|
| `src/app.js` | `persist`, `commit`, `setElements`, `resize`, `render` |
| `src/export-svg.js` | `b64encode`, `b64decode`, `elementSvg`, `exportSvg`, `sceneFromSvg` |
| `src/geometry.js` | `elementBounds`, `commonBounds`, `distToSegment`, `distToPolyline`, `pointInPolygon` |
| `src/groups.js` | `elementsInGroup`, `selectionForHit`, `expandToGroups`, `groupElements`, `ungroupElements` |
| `src/history.js` | `History` |

### 브라우저 상태

- `src/app.js`에서 `getItem`, `setItem` 연산을 사용합니다.

### 변경 검증

프로젝트가 제공하는 명령은 `npm run build`, `npm test`, `npm run test:e2e`입니다.
관련 검사는 `tests/geometry.test.mjs`, `tests/groups-history.test.mjs`, `tests/rough.test.mjs`, `tests/viewport-scene.test.mjs`에서 확인할 수 있습니다.

### 요청과 상태 변경

- `src/app.js` — 처리하는 이벤트는 `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `wheel`, `input`, `keydown`입니다. 상태 접근에는 `localStorage.getItem`, `localStorage.setItem`을 사용합니다.

### 구성요소 간 처리 흐름

- `src/app.js:210` · `endPointer` → {`redraw`, `setTool`, `commit`, `checkDoubleTap`} / 호출 경계 `commit`
- `src/app.js:461` · `renderLibrary` → {`$`, `setTool`, `commit`, `redraw`} / 호출 경계 `commit`
- `src/render.js:24` · `drawElement` → {`paths`}
- `src/geometry.js:54` · `hitElement` → {`distToPolyline`, `pointInPolygon`}

### 테스트로 고정한 동작

- 경계 상자: 도형·선(점 기준)·여러 개 (`tests/geometry.test.mjs`)
- 누르기: 빈 사각형은 테두리만, 채운 사각형은 안쪽도 (`tests/geometry.test.mjs`)
- 묶으면 하나를 눌러도 묶음 전체가 골라진다 (`tests/groups-history.test.mjs`)
- 겹친 묶음: 바깥 먼저, 묶음 안에 들어가면 한 단계 안쪽 (`tests/groups-history.test.mjs`)

검토 기준 커밋은 `74d8074f2ccf04bf7453c26878db76ab508734be`입니다.
