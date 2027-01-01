# sketch-board · 코드와 운영 흐름

[README](../README.md) · [SVG](./code-atlas.svg) · [Git `bbdffd0c4a`](https://github.com/33modeling/sketch-board/tree/bbdffd0c4ab3d7e56077d71d41c29648b65a6130)

대상 파일 22개 중 22개를 선택했습니다. 실행 기록은 수집하지 않습니다. 경로와 줄 번호를 누르면 분석한 버전으로 이동합니다.

![sketch-board · 소스에서 확인한 구조](./code-atlas.svg)

## 01 · 데이터가 드나드는 지점

각 단계에서 찾은 독립적인 코드 위치입니다. 같은 데이터가 모든 지점을 통과하는지는 호출부에서 확인하세요.

- **입력** · `addEventListener` [`src/app.js:68`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L68) · `textarea` [`index.html:14`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/index.html#L14)
- **처리** · `parseScene` [`src/app.js:50`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L50) · `buildShape` [`src/render.js:8`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/render.js#L8)
- **저장** · `localStorage` [`src/app.js:17`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L17)
- **출력** · `render` [`src/app.js:2`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L2) · `fillText` [`src/render.js:34`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/render.js#L34)

## 02 · 주요 호출 순서

[`src/app.js:89`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L89) · `render` · 함수 호출식

1. [`setTransform:92`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L92)
2. [`fillRect:93`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L93)
3. [`toScene:95`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L95)
4. [`elementBounds:98`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L98)
5. [`drawElement:100`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L100)
6. [`selectedEls:104`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L104)

소스에 나타난 순서입니다. 분기, 중첩 호출, 비동기 처리에 따라 실행 순서는 달라집니다.

## 03 · 변경 영향

파일을 바꾸기 전에 직접 참조하는 코드와 역방향으로 연결된 테스트를 확인하세요. 합계에는 간접 참조도 들어갑니다.

- **[`src/geometry.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/geometry.js)** · 영향 후보 9 · [`src/app.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js), [`src/export-svg.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/export-svg.js), [`src/library.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/library.js), [`src/scene.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/scene.js) …
  - 관련 테스트 · [`tests/geometry.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/geometry.test.mjs), [`tests/rough.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs), [`tests/viewport-scene.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/viewport-scene.test.mjs)
- **[`src/scene.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/scene.js)** · 영향 후보 6 · [`src/app.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js), [`src/library.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/library.js), [`src/ops.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/ops.js), [`tests/rough.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs) …
  - 관련 테스트 · [`tests/rough.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs), [`tests/viewport-scene.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/viewport-scene.test.mjs)
- **[`src/shapes.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/shapes.js)** · 영향 후보 11 · [`src/app.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js), [`src/export-svg.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/export-svg.js), [`src/geometry.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/geometry.js), [`src/render.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/render.js) …
  - 관련 테스트 · [`tests/geometry.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/geometry.test.mjs), [`tests/rough.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs), [`tests/viewport-scene.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/viewport-scene.test.mjs)
- **[`src/rough.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/rough.js)** · 영향 후보 12 · [`src/ops.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/ops.js), [`src/scene.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/scene.js), [`src/shapes.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/shapes.js), [`tests/rough.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs)
  - 관련 테스트 · [`tests/geometry.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/geometry.test.mjs), [`tests/rough.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs), [`tests/viewport-scene.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/viewport-scene.test.mjs)
- **[`src/groups.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/groups.js)** · 영향 후보 8 · [`src/app.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js), [`src/library.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/library.js), [`src/scene.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/scene.js), [`tests/groups-history.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/groups-history.test.mjs)
  - 관련 테스트 · [`tests/groups-history.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/groups-history.test.mjs), [`tests/rough.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs), [`tests/viewport-scene.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/viewport-scene.test.mjs)

## 04 · 구성 요소와 경계

[구조도](./code-structure.svg)에서 모듈과 선언 위치를 확인할 수 있습니다.

- **화면** · `document.querySelector` [`src/app.js:13`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L13) · `body` [`index.html:12`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/index.html#L12)
- **서버** · `createServer` [`scripts/serve.mjs:2`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/scripts/serve.mjs#L2)
- **데이터 저장** · `localStorage` [`src/app.js:17`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L17)

- [`src/app.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js) → 가져옴 [`src/render.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/render.js) · 가져옴 [`src/geometry.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/geometry.js) · 가져옴 [`src/scene.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/scene.js)
- [`index.html`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/index.html) → 스타일 적용 [`src/styles.css`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/styles.css) · 불러옴 [`src/app.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js)
- [`src/render.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/render.js) → 가져옴 [`src/shapes.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/shapes.js)
- [`render:89`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L89) → 호출식 [`selectedEls:86`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L86) · 호출식 [`strokeBox:126`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L126) · 호출식 [`pad:125`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L125)

## 05 · 다른 저장소와의 연결

검사한 코드·설정과 README에서 표시할 직접 참조를 찾지 못했습니다.

## 06 · 저장 구조와 관계

분석 범위에서 CREATE TABLE 선언을 찾지 못했습니다. 외부 DB나 ORM이 있을 수 있습니다.

- **데이터 저장** · `localStorage` [`src/app.js:17`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L17)
- **저장** · `localStorage` [`src/app.js:17`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L17)

## 07 · 빌드와 배포

파일별 선언 순서입니다. 배포 성공 여부는 원격 실행 기록으로 확인하세요.

- [`scripts/build.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/scripts/build.mjs) · [`build.mjs:1`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/scripts/build.mjs#L1)
- [`package.json`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/package.json) · [`npm run test:8`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/package.json#L8) → [`npm run build:9`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/package.json#L9) → [`npm run test:e2e:11`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/package.json#L11)

## 08 · 문서 갱신

소유자 PC의 갱신기가 기본 브랜치의 새 커밋을 확인하고 입력이 달라졌을 때 이 문서와 그림을 다시 만듭니다. 관리 영역을 직접 고치거나 브랜치가 바뀌면 자동 반영을 중단합니다.

## 09 · 테스트 근거

테스트 파일 후보 6개 · 테스트에서 직접 참조한 파일 10개. 이 수치는 실행 통과율이나 코드 커버리지를 나타내지 않습니다.

루트 또는 coverage 폴더에 사용할 수 있는 coverage-summary.json이 없어 줄 커버리지는 미확인입니다.

[`tests/e2e/app.e2e.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/e2e/app.e2e.mjs), [`tests/e2e/save.e2e.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/e2e/save.e2e.mjs), [`tests/geometry.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/geometry.test.mjs), [`tests/groups-history.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/groups-history.test.mjs), [`tests/rough.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs), [`tests/viewport-scene.test.mjs`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/viewport-scene.test.mjs)

- [`tests/rough.test.mjs:3`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs#L3) → [`src/rough.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/rough.js)
- [`tests/rough.test.mjs:4`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs#L4) → [`src/shapes.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/shapes.js)
- [`tests/rough.test.mjs:5`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/rough.test.mjs#L5) → [`src/scene.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/scene.js)
- [`tests/geometry.test.mjs:3`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/geometry.test.mjs#L3) → [`src/geometry.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/geometry.js)
- [`tests/groups-history.test.mjs:3`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/groups-history.test.mjs#L3) → [`src/groups.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/groups.js)
- [`tests/groups-history.test.mjs:4`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/tests/groups-history.test.mjs#L4) → [`src/history.js`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/history.js)

## 10 · 유지보수 점검

순환 참조 그룹 0개 · 1 KiB 이상 동일 파일 그룹 0개. 정적 참조와 Git 파일 내용을 기준으로 확인했습니다.

Python과 JS·TS의 이름 있는 함수 154개 중 80줄 초과 0개, 분기 지표 15 초과 6개입니다. 지표는 1에 조건식, 반복, 예외 분기와 논리식 등을 더한 검토용 수치입니다.

- 길이 · [`buildShape:41`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/shapes.js#L41) (38) · [`render:89`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L89) (36) · [`drawElement:24`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/render.js#L24) (33)
- 분기 지표 · [`hitElement:54`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/geometry.js#L54) (27) · [`buildShape:41`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/shapes.js#L41) (22) · [`endPointer:244`](https://github.com/33modeling/sketch-board/blob/bbdffd0c4ab3d7e56077d71d41c29648b65a6130/src/app.js#L244) (18)
