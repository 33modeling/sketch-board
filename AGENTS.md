> **작업 순서** · 이 문서와 [프로젝트 안내](./README.md)를 먼저 읽는다. 수정할 파일까지 경로를 따라 하위 지침을 확인하고, 기존 변경 사항과 이번 작업의 검증 범위를 구분한다.

<!-- repo-navigation:begin -->
# 에이전트 작업 가이드 · sketch-board

손그림 보드 — 손으로 그린 느낌의 사각형·마름모·원·화살표·선·펜·글자를 그리는 한국어 화이트보드 웹앱입니다. 설치할 것 없이 브라우저에서 돌아가고, 휴대폰 터치도 됩니다.

- 작업 전 읽을 문서 · `README.md`, `docs/ARCHITECTURE.md`.

## 변경 지점 찾기

- 환경·빌드 설정 · `package.json`. 버전과 작업 디렉터리를 확인하고 기존 잠금 파일을 유지한다.
- 진입 후보 — `src/app.js` · `syncZoom`, `syncUi`, `download`, `renderLibrary` · `localStorage`, `requestAnimationFrame`, `URL.createObjectURL`
- 산출물 생성 — `scripts/build.mjs`
- 화면 구성 — `index.html` · `lib-export`, `m-save`, `m-export`, `export`
- 화면 구성 — `src/render.js` · `paths`, `measureText`, `drawElement`
- 산출물 생성 — `src/export-svg.js` · `b64encode`, `b64decode`, `exportSvg`, `esc`
- `scripts/serve.mjs`
- `src/ops.js` · `bump`, `bringToFront`, `sendToBack`, `removeIds`
- `src/rough.js` · `rng`, `end`, `wobblySegment`, `smoothPath`

## 함께 추적할 참조

- `src/app.js`에서 참조하는 경로 · `src/render.js`, `src/geometry.js`, `src/groups.js`, `src/history.js`.
- `scripts/build.mjs`에서 참조하는 경로 · `index.html`.
- `index.html`에서 참조하는 경로 · `src/styles.css`, `src/app.js`.
- `src/render.js`에서 참조하는 경로 · `src/shapes.js`.
- 이름이나 형식을 바꾸기 전에 참조 측의 기본값과 경로 해석을 확인한다. 직접 적힌 참조만으로 동적 로딩이나 모든 호출 관계가 드러나지는 않는다.

## 작업 순서와 회귀 기준

- `src/app.js` · `boot` 정의 부근의 `loadLibrary`, `renderLibrary`, `togglePanel`, `resize` 호출을 대조한다. 입력 가공과 결과 반영 중 어느 단계에서 값이 달라지는지 나눠 본다.
- `src/render.js` · `drawElement` 정의 부근의 `paths` 호출을 대조한다. 입력 가공과 결과 반영 중 어느 단계에서 값이 달라지는지 나눠 본다.
- `src/export-svg.js` · `sceneFromSvg` 정의 부근의 `b64decode` 호출을 대조한다. 입력 가공과 결과 반영 중 어느 단계에서 값이 달라지는지 나눠 본다.
- `src/app.js` · `pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `wheel`, `input` 이벤트 등록 지점을 찾는다. 동일 동작에서 핸들러가 두 번 불리거나 화면 전환 후 남는지 확인한다.
- 대표 입력 한 건으로 변경 전 결과를 남긴다. 정상 입력과 빈 값, 경계값을 비교한다. 성공 후 같은 동작을 다시 수행했을 때 이전 결과와 상태가 섞이지 않는지 확인한다.
- 모바일 세로 화면과 넓은 화면에서 긴 제목, 키보드 포커스, 뒤로 이동과 다시 열기를 확인한다. 표시만 바꾼 경우 저장 형식과 원본 값이 유지되는지 대조한다.
- `src/app.js` · 빈 저장소와 이전 버전 데이터로 각각 시작한다. 읽기 실패가 정상 데이터 덮어쓰기로 이어지지 않는지 확인한다.
- `src/app.js` · 중지와 재진입에서 예약된 콜백이 누적되지 않는지 확인한다. 탭 복귀 직후의 시간 차도 검사한다.

## 검증과 인계

- `tests/e2e/app.e2e.mjs`에서 `scripts/serve.mjs` 참조를 확인한다. 검토할 사례 · `브라우저 흐름`.
- `tests/rough.test.mjs`에서 `src/rough.js`, `src/shapes.js` 참조를 확인한다. 검토할 사례 · `같은 seed 는 같은 난수, 다른 seed 는 다른 난수`, `흔들림은 선 길이에 비해 작다(끝점이 크게 벗어나지 않음)`.
- `tests/geometry.test.mjs`에서 `src/geometry.js` 참조를 확인한다. 검토할 사례 · `위에 있는 것부터 찾는다`, `상자로 고르기는 완전히 들어간 것만`.
- 기존 의존성 환경에서 `package.json`의 실행 내용을 확인한다. 변경 범위에 맞춰 `npm test` → `npm run build` 순으로 선택한다.
- 검사 후보 · `tests/e2e/app.e2e.mjs` — `drag`, `touch`.
- 검사 후보 · `tests/rough.test.mjs`.
- 검사 후보 · `tests/geometry.test.mjs` — `rect`.
- 검사 후보 · `tests/groups-history.test.mjs` — `els`.
- 좁은 범위로 재현할 때는 테스트의 사전 조건과 외부 의존성을 먼저 읽고 `node --test tests/rough.test.mjs`, `node --test tests/geometry.test.mjs` 중 해당하는 명령을 선택한다.
- 작업 전후 `git status --short`로 기존 변경을 구분한다. `git diff --cached --check`와 `git diff --cached --stat`으로 커밋 범위를 확인한다. 실행한 검사와 미실행 사유를 구분하고 인증값과 개인 자료는 제외한다.
<!-- repo-navigation:end -->
