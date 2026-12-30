# 로컬 운영 도구

선택 기능입니다. Node.js 22 이상으로 실행합니다. 외부 패키지를 설치하거나 계정을 연결할 필요가 없습니다. Windows에서 Node가 없으면 [공식 LTS](https://nodejs.org/)를 설치하거나 PowerShell에서 `winget install --id OpenJS.NodeJS.LTS -e --source winget`으로 설치하고 터미널을 다시 엽니다. 아래 명령은 AI 입력칸이 아닌 프로젝트 루트의 PowerShell에서 실행합니다. AI에게 이 파일을 읽고 명령을 대신 실행해 달라고 해도 됩니다.

## 확인하고 시작하기

```powershell
node --version
node team.mjs doctor
node team.mjs status
```

doctor는 문서와 명령 경로를 확인합니다. 실제 계정 로그인이나 내용을 대신 확인하지 않습니다. status가 처음에는 비어 있는 것이 정상입니다.

## 내 작업 등록

마감은 예시입니다. 작업 번호는 영문 소문자로 시작하고 뒤에 소문자, 숫자, 붙임표를 쓸 수 있습니다. 폴더 한 개에는 프로젝트 하나를 둡니다. 모든 작업과 확장자를 통틀어 제출한 판 번호는 재사용하지 않습니다. 예시의 v1이 이미 있다면 이후 결과와 검토에 공통으로 쓸 다음 번호를 선택합니다. 세부 업무별로 번호를 달리합니다.

```powershell
node team.mjs add intro 총괄 2027-01-15 "첫 장면과 대사를 한 화면에"
node team.mjs assign intro 제작
node team.mjs show intro
```

작업 순서, 자료 수집과 검토는 SYSTEM.md를 따릅니다. 제작자는 work/draft/에 초안만 쓰고 총괄이 work/에 최종 결과와 진행 기록을 남깁니다. 실제로 다른 AI를 호출하는 명령은 아닙니다.

## 제출하고 검토하기

GUIDE.md에 따라 work/BRIEF.md, work/SOURCES.md와 work/result-v1.html을 만든 뒤 제출합니다. 텍스트는 빈 줄이 아닌 실제 내용을 UTF-8로 저장합니다. 각 파일은 32MB 이하여야 합니다. 파일 위치는 work/ 기준이며 번호가 있는 결과물만 제출합니다.

```powershell
node team.mjs submit intro result-v1.html
```

새 대화에서 REVIEW.md 절차를 마치고 최신 기준이 BRIEF.md에 반영되었는지 확인하고 실제 검토 답을 work/review-v1.md에 저장합니다. 수정 필요라면 fix, 모든 필수 기준의 실제 근거가 확인되면 pass를 사용합니다. 예시는 수정이 필요한 경우입니다.

```powershell
node team.mjs review intro fix review-v1.md "주제가 바뀌어도 첫 장면이 그대로임"
node team.mjs feedback intro "주제를 바꿀 때 대사와 장면을 함께 확인"
node team.mjs board
```

board가 출력하는 HTML 경로를 브라우저에서 엽니다. 이후 work/STATE.md에 사용자가 동의한 결정과 이유를 기록합니다. 새 파일 result-v2.html로 수정하고 다시 제출합니다. 새 검토 결과를 review-v2.md에 기록한 뒤 아래 명령에 실제 확인한 근거를 적습니다.

```powershell
node team.mjs submit intro result-v2.html
node team.mjs review intro pass review-v2.md "주제 3개에서 대사와 첫 장면이 함께 바뀜"
node team.mjs status
node team.mjs board
```

기존 판을 고친 경우 새 번호로 제출하고 다시 확인합니다. 제출한 목표·근거·결과 중 하나라도 바뀌면 이전 통과 기록이 현재 상태가 될 수 없습니다. 검토 파일이 바뀌어도 다시 확인합니다. 이 도구는 파일의 변경과 검토 기록 유무를 봅니다. 독립된 사람이 실제로 읽었는지와 내용의 진실성은 판단하지 않습니다.

## 이어서 하기

작업을 다시 시작할 때 `node team.mjs show intro`로 최신 메모를 보고, 작업을 새로 열 때만 `node team.mjs resume intro "다음에 확인할 일"`을 사용합니다. 다른 모델은 같은 폴더에서 GUIDE.md, work/STATE.md와 최신 작업 기록을 읽습니다. 기록은 work/team/ 아래에 추가됩니다. 동시에 여러 총괄이 쓰지 않습니다. 충돌 오류가 나면 status로 현황부터 확인합니다.

업데이트할 때는 work/를 별도 안전한 위치에 백업하고 Git 상태를 확인합니다. 직접 변경한 파일이 있다면 별도 새 폴더에 최신판을 받아 차이를 확인합니다. 기존 work/를 지우지 않습니다. 기록을 옮길 때는 필요한 최소 파일만 직접 옮기고 비밀값을 넣지 않습니다.


## 설치 후 동작 시험

`node test.mjs`는 별도 임시 폴더에서 예시 파일로 진행과 검토 기록을 확인합니다. 시험 자료는 마지막에 출력되는 새 폴더에 남습니다. 실제 로그인, AI 답변과 외부 서비스는 시험하지 않습니다.
