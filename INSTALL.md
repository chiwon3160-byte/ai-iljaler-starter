# Windows 11에서 내 컴퓨터에 작업실 만들기

일반 Windows PowerShell 기준입니다. Claude Code나 Codex 한 가지만 있으면 됩니다. 제품 이용에는 별도 계정과 사용 가능한 요금제가 필요할 수 있습니다. 이 자료에 사용 권한이나 크레딧은 포함되지 않습니다.

## Git 설치 전에 실습표 먼저 열기

1. [공식 저장소의 orca-guide.html](https://github.com/chiwon3160-byte/ai-iljaler-starter/blob/main/orca-guide.html)에서 `chiwon3160-byte/ai-iljaler-starter`와 파일명을 확인하고 **Download raw file**을 누르세요. [같은 파일 바로 받기](https://github.com/chiwon3160-byte/ai-iljaler-starter/raw/refs/heads/main/orca-guide.html)도 됩니다.
2. GitHub 소스 코드 화면에서는 실습표의 복사 버튼이 작동하지 않습니다. 파일 탐색기에서 **다운로드** 폴더의 `orca-guide.html`이 HTML 문서인지 확인한 뒤 브라우저로 여세요. 보안 경고가 뜨면 멈추세요.
3. 목차에서 **02 웹 첫 요청**을 누르세요. 실습표는 명령을 실행하지 않는 읽기 전용 안내입니다. 클립보드 권한은 직접 확인하세요. 허용하지 않거나 복사가 안 되면 해당 칸만 직접 선택해 **Ctrl+C**로 복사하고 주소와 줄 끝을 대조하세요.

나중에는 아래 2절에서 받은 작업실 폴더(설명란 ②)에서도 `orca-guide.html`을 열 수 있습니다. 탐색기에서 같은 폴더에 `START.md`와 `GUIDE.md`가 있는지도 확인하세요.

## 1. 웹 AI에게 길 안내 맡기기

작성과 검토 창을 한 프로젝트에서 오가려면 Orca를 씁니다. 일반 Windows PowerShell에서 한 도구로 진행해도 됩니다. 길잡이로 쓸 웹 대화는 끝까지 열어 두세요. 브라우저에서 [Claude](https://claude.ai/) 또는 [ChatGPT](https://chatgpt.com/)를 열어 **실습표 02의 첫 칸과 아래 글 중 하나만** 붙여 넣습니다. 웹 코딩 환경은 다른 컴퓨터에서 실행될 수 있습니다. 아래 명령을 실행할 곳은 내 PC입니다. 이미 로컬 실행 권한이 있는 AI를 쓰는 분은 설치 대상과 변경을 확인한 뒤 그 단계만 맡기셔도 됩니다.

> 나는 Windows 11 초보야. 내 컴퓨터에 Git, StablyAI의 Orca를 설치하고 GitHub의 ai-iljaler-starter를 열 거야. Orca 안에서 Claude Code나 OpenAI Codex CLI 중 내가 선택한 하나를 설치하려고 해. 계정 정보는 묻지 말고, 설치 제한과 쓸 수 있는 도구를 하나씩 물어봐. 내 PC에서 확인할 단 하나의 단계, 복사할 명령 한 줄, 성공했을 때 보이는 결과만 알려 줘. 내가 확인했다고 해야 다음으로 가. 공식 문서와 이 안내의 패키지 이름을 대조해. 웹 서버에서 대신 설치하지 마. 설치, 비용, 권한 변경은 먼저 알려 줘. 비밀번호, 키, 보안 해제는 요구하지 마.

## 2. Git과 Orca

시작 메뉴에서 Windows PowerShell을 열고 아래 명령을 **한 줄씩** 실행합니다. 먼저 버전이 나오는지 봅니다. WinGet이 없다면 Microsoft Store의 [앱 설치 관리자](https://apps.microsoft.com/detail/9nblggh4nns1)를 업데이트하거나 아래 공식 설치 페이지를 이용합니다. 조직이 관리하는 PC라면 담당자에게 문의합니다.

```powershell
winget --version
git --version
```

Git 버전이 나오면 첫 번째 설치 명령은 건너뜁니다. Orca가 이미 열리면 두 번째도 건너뜁니다. 미설치가 확인된 것만 설치하세요. 각 설치 줄의 install을 show로 바꿔 먼저 조회하고 공식 안내와 출처, 승인 창의 제품과 게시자를 대조하세요. 다르거나 불분명하면 중단합니다. 아래 CLI 설치도 같습니다.

```powershell
winget install --id Git.Git -e --source winget
winget install --id StablyAI.Orca -e --source winget
```

새 PowerShell에서 `git --version`으로 버전을 확인합니다. 한 번에 한 줄씩 실행하세요. 오류나 인증 요청이 뜨면 즉시 멈춥니다.

```powershell
Test-Path -LiteralPath "$HOME\ai-iljaler-starter"
```

**False일 때만** 아래 한 줄을 실행합니다. True면 빈 폴더라도 절대 덮어쓰지 마세요. 쓰지 않은 새 이름으로 위 확인부터 다시 합니다. 이후 모든 대상 경로에도 새 이름을 쓰고 공개 주소는 그대로 둡니다.

```powershell
git clone https://github.com/chiwon3160-byte/ai-iljaler-starter.git "$HOME\ai-iljaler-starter"
```

복제가 끝나면 같은 창에서 바로 확인합니다.

```powershell
$LASTEXITCODE
```

**오류 없이 숫자 0**이 나와야 합니다. 다른 숫자나 빈칸이면 중단하세요. 기존 파일이 있어도 성공으로 보지 않습니다. 재시도는 다른 새 이름으로 처음부터 합니다.

```powershell
Set-Location -LiteralPath "$HOME\ai-iljaler-starter"
Get-Location
```

탐색기 주소창에서 `%USERPROFILE%\ai-iljaler-starter`을 열고 **전체 경로가 일치할 때만** 다음 줄을 실행합니다.

```powershell
Test-Path -LiteralPath "$PWD\START.md", "$PWD\GUIDE.md" -PathType Leaf
```

**START.md와 GUIDE.md가 차례로 True, True**여야 합니다. 위치가 다르거나 오류, False, 결과 누락이 있으면 진행하지 마세요.

## 3. Orca에서 터미널 열기

Orca를 시작합니다. **Add project**로 방금 받은 ai-iljaler-starter 폴더를 선택합니다. Git 저장소이므로 ZIP 파일 자체를 고르지 않습니다. 프로젝트의 기본 작업 공간에서 빈 터미널(Blank Terminal)을 엽니다. **Settings → Terminal**에서 PowerShell을 선택할 수 있습니다. 작업 공간을 새로 만들 때마다 다른 사본이 열릴 수 있습니다. 처음에는 같은 폴더에서 시작합니다.

```powershell
Get-Location
Test-Path -LiteralPath "$PWD\START.md", "$PWD\GUIDE.md" -PathType Leaf
```

전체 경로와 True 두 개를 다시 대조합니다. 빈 탭이 없으면 일반 PowerShell에서 위 2절의 이동 줄부터 다시 확인하세요. 셸 이동 후에도 Orca에서 선택한 프로젝트는 따로 확인합니다.

## 4. 둘 중 하나만 선택

Claude를 사용하면 `claude --version`부터 확인합니다. 이미 나오면 설치는 건너뜁니다.

```powershell
winget install --id Anthropic.ClaudeCode -e --source winget
```

ChatGPT를 사용하면 `codex --version`부터 확인합니다. 이미 나오면 설치는 건너뜁니다.

```powershell
winget install --id OpenAI.Codex -e --source winget
```

설치 후 저장할 작업을 확인하고 Orca를 완전히 종료했다 다시 엽니다. 같은 프로젝트에서 3절의 위치와 두 파일을 다시 확인한 뒤 선택한 도구의 버전을 확인합니다. 승인 생략 설정이나 권한이 불분명하면 중단합니다. 이후 선택한 `claude` 또는 `codex` 한 단어를 입력합니다. 공식 로그인 화면에서 직접 로그인합니다. 폴더 신뢰와 파일 수정 요청은 이번 실습 범위를 확인하고 판단하세요. Windows 보안 또는 조직 정책으로 막히면 보안을 끄지 말고 관리자에게 확인합니다.

AI 대화창이 뜨면 [START.md](START.md)의 첫 인용 문단 전체를 붙여 넣습니다. PowerShell의 명령 입력 줄에 인터뷰 문장을 넣지 않습니다. 첫 질문 하나에서 멈춥니다. 읽었는지 불분명하면 두 파일에서 처음 할 일과 결과 위치를 짚어 달라고 하세요.

## 5. 막히면 여기로

Win + Shift + S로 오류 줄만 선택합니다. 계정, 사용자 폴더명, 키, 인증코드, 메일, 회사 자료가 보이지 않는지 확인합니다. 민감한 내용은 빼고 처음 안내받던 웹 AI에 캡처를 붙여 넣습니다.

> 방금 내가 한 단계와 가린 오류 화면이야. 설치 자체가 안 된 건지, 새 터미널이 필요한 건지, 내가 다른 폴더에 있는 건지 먼저 구분해 줘. 내 컴퓨터에서 바뀌는 게 없는 확인 방법 한 가지부터 알려 줘. 설정을 바꿔야 하면 이유와 되돌리는 방법을 먼저 알려 줘.

공식 안내는 [Git](https://git-scm.com/install/windows), [Orca 설치](https://github.com/stablyai/orca/blob/main/docs/site/content/docs/install.mdx), [첫 작업](https://github.com/stablyai/orca/blob/main/docs/site/content/docs/first-session.mdx), [Claude Code](https://code.claude.com/docs/en/setup), [Codex CLI](https://github.com/openai/codex), [WinGet](https://learn.microsoft.com/windows/package-manager/winget/install)에서 확인합니다.

## 시연을 따라 한 분만 · 새 폴더 받기

첫 질문만 받았다면 그 대화에서 답하세요. 연습한 분은 기록이 섞이지 않도록 새 PowerShell에서 다음 순서로 받습니다. 실습표 06의 이동 줄은 처음 실습했던 폴더로 돌아가므로 여기서는 쓰지 마세요.

한 번에 한 줄씩 실행하세요. 오류나 인증 요청이 뜨면 즉시 멈춥니다.

```powershell
Test-Path -LiteralPath "$HOME\my-first-project"
```

**False일 때만** 아래 한 줄을 실행합니다. True면 빈 폴더라도 절대 덮어쓰지 마세요. 쓰지 않은 새 이름으로 위 확인부터 다시 합니다. 이후 모든 대상 경로에도 새 이름을 쓰고 공개 주소는 그대로 둡니다.

```powershell
git clone https://github.com/chiwon3160-byte/ai-iljaler-starter.git "$HOME\my-first-project"
```

복제가 끝나면 같은 창에서 바로 확인합니다.

```powershell
$LASTEXITCODE
```

**오류 없이 숫자 0**이 나와야 합니다. 다른 숫자나 빈칸이면 중단하세요. 기존 파일이 있어도 성공으로 보지 않습니다. 재시도는 다른 새 이름으로 처음부터 합니다.

성공한 경우에만 Orca의 Add project로 방금 받은 새 폴더를 열고 그 프로젝트의 빈 로컬 PowerShell에서 확인합니다. 일반 PowerShell을 사용해도 됩니다. 프로젝트가 다르면 다시 고르세요.

```powershell
Set-Location -LiteralPath "$HOME\my-first-project"
Get-Location
```

탐색기 주소창에서 `%USERPROFILE%\my-first-project`을 열고 **전체 경로가 일치할 때만** 다음 줄을 실행합니다.

```powershell
Test-Path -LiteralPath "$PWD\START.md", "$PWD\GUIDE.md" -PathType Leaf
```

**START.md와 GUIDE.md가 차례로 True, True**여야 합니다. 위치가 다르거나 오류, False, 결과 누락이 있으면 진행하지 마세요.

모두 확인한 뒤에만 그 위치에서 설치한 CLI 하나를 켜세요. 새 AI 대화에 설명란 ③ [START.md](START.md)의 첫 인용 문단 전체를 넣고 첫 질문을 기다립니다.
