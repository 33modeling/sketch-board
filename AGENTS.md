<!-- repo-navigation:begin -->
# sketch-board 작업 지침

손그림 보드 — 손으로 그린 느낌의 사각형·마름모·원·화살표·선·펜·글자를 그리는 한국어 화이트보드 웹앱입니다. 설치할 것 없이 브라우저에서 돌아가고, 휴대폰 터치도 됩니다.

먼저 `README.md`를 읽는다. 더 필요하면 `docs/ARCHITECTURE.md`(설계와 모듈 연결), `docs/code-atlas.md`(데이터 흐름과 바꿀 때 영향받는 곳)를 본다. 고칠 파일이 있는 폴더에 `AGENTS.md`가 따로 있으면 그 규칙을 먼저 따른다.

## 명령

저장소 맨 위 폴더에서 실행한다.

```bash
npm test          # node --test tests/*.test.mjs
npm run build     # node scripts/build.mjs
npm run test:e2e  # node --test tests/e2e/*.e2e.mjs
```

서버를 띄우는 명령(`npm run serve`)은 사용자가 시켰을 때만 쓴다.

## 고치는 곳

- `src/app.js`: 시작 파일
- `scripts/build.mjs`: 결과 파일을 만드는 스크립트
- `index.html`: 화면과 스타일
- `src/render.js`: 화면과 스타일
- `src/export-svg.js`: 결과 파일을 만드는 스크립트
- `scripts/serve.mjs`
- `src/ops.js`: 주요 함수 `bump`, `bringToFront`, `sendToBack`
- `src/rough.js`: 주요 함수 `rng`, `end`, `wobblySegment`
- `tests/`: 검사. 동작을 바꾸면 그 동작을 확인하는 검사도 함께 고친다.
- `dist/`는 `npm run build`가 만들며 저장소에 넣지 않는다.

## 일하는 규칙

- 질문에는 답만 한다. 고치라는 말이 있을 때 고치고, 시킨 범위만 바꾼다.
- 시작할 때 `git status --short`를 본다. 내가 바꾸지 않은 변경은 그대로 두고, 내 파일만 골라 커밋한다.
- 파일 이름, 명령, 숫자는 기억이 아니라 파일을 열어 확인하고 쓴다. 확인하지 못한 것은 확인하지 못했다고 적는다.
- 비밀번호, 토큰, 개인 자료는 커밋과 출력에 넣지 않는다. 커밋 문구와 파일에 AI 도구 이름이나 서명을 넣지 않는다.

## 끝내는 기준

1. 바꾼 뒤 `npm test`, `npm run build` 중 바꾼 부분에 해당하는 것을 실행했고 모두 통과했다. 실패하면 출력 그대로 보고하고 원인을 고친다.
2. 화면을 바꿨으면 폭 390px과 1280px에서 글자 넘침, 가로 스크롤, 콘솔 오류가 없는지 봤다.
3. 커밋하고 push한 뒤 `git ls-remote origin HEAD`가 내 커밋과 같은지 확인했다.
4. 보고에 바뀐 점, 실행한 명령과 결과, 하지 못한 확인을 적었다.
<!-- repo-navigation:end -->

<!-- guide-maintenance:begin -->
## 작업 지침을 갱신할 때

- 화면과 동작을 연결하는 지점을 확인한다. 대표 항목을 열고 원래 목록으로 돌아왔을 때 선택 상태와 뒤로 가기가 의도한 대로 동작하는지 검사한다. (`index.html`, `src/app.js`, `tests/rough.test.mjs`)
- `package.json`을 바꾸면 `npm test`의 실행 조건과 통과 기준을 확인한다. 원본과 생성물의 위치, 검증 명령, 배포 절차가 달라지면 이 문서도 고친다.
- 디자인 시안을 적용할 때는 해당 `DESIGN.md`를 참고하고 시안 이름, 적용 화면, 휴대폰과 태블릿에서 확인할 동작을 여기에 적는다.
- 새 저장소를 만들면 그 코드와 설정을 조사해 첫 커밋에 루트 `AGENTS.md`를 포함한다. 목적, 편집 원본과 생성물, 검증한 명령과 통과 기준, 해당하는 배포 절차를 적고 첫 푸시 후 원격 파일을 확인한다.
<!-- guide-maintenance:end -->

<!-- local-model:begin -->
## 로컬 모델에 맡겨 볼 일

새 PC에서 Muse Glimmer 30B나 Qwen4-35B-A3B 같은 로컬 모델로 작업할 때 이 목록에서 고른다. 두 모델은 글과 이미지를 읽고 글만 쓴다. 이 저장소에서 돌려 본 기록은 아직 없으니(2026-12-29) 한 번에 한 가지만 맡기고, 위 규칙과 검사로 결과를 확인한다.

- `src/geometry.js`의 `hitElement`에서 얇은 도형·마름모·선 끝 선택 오류 찾기와 `tests/geometry.test.mjs`에 시험 추가
- `src/groups.js`의 겹친 묶음 풀기와 복제 뒤 묶음 ID 처리 점검, `tests/groups-history.test.mjs` 보강
- `src/ops.js`의 `bringToFront`·`sendToBack`에서 여러 도형의 원래 순서가 유지되는지 확인
- `src/scene.js`의 Excalidraw 장면 읽기에서 모르는 도형과 빠진 값 처리 점검
- `src/export-svg.js`의 특수문자·장면 정보 저장 오류를 찾아 `tests/viewport-scene.test.mjs`에 추가
- `index.html`의 도구 이름과 `README.md` 기능 설명에서 서로 다른 용어 맞추기
- 보드 화면 캡처를 읽고 도구 모음과 글자가 겹친 곳을 찾아 `src/styles.css` 고치기

로컬 모델만으로 안 되는 일:

- 휴대폰 두 손가락 확대와 펜 입력 확인
- 내보낸 PNG·SVG를 다른 프로그램에서 확인
<!-- local-model:end -->
