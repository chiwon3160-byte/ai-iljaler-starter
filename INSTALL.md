# Windows 11에서 내 컴퓨터에 작업실 만들기

일반 Windows PowerShell 기준입니다. Claude Code나 Codex 한 가지만 있으면 됩니다. 제품 이용에는 별도 계정과 사용 가능한 요금제가 필요할 수 있습니다. 이 자료에 사용 권한이나 크레딧은 포함되지 않습니다.

## 1. 웹 AI에게 길 안내 맡기기

브라우저에서 [Claude](https://claude.ai/) 또는 [ChatGPT](https://chatgpt.com/)를 열어 다음 글을 붙여 넣습니다. 웹 코딩 환경은 다른 컴퓨터에서 실행될 수 있습니다. 아래 명령을 실행할 곳은 내 PC입니다. 이미 로컬 실행 권한이 있는 AI를 쓰는 분은 설치 대상과 변경을 확인한 뒤 그 단계만 맡기셔도 됩니다.

> 나는 Windows 11 초보야. 내 컴퓨터에 Git, StablyAI의 Orca를 설치하고 GitHub의 ai-iljaler-starter를 열 거야. Orca 안에서 Claude Code나 OpenAI Codex CLI 중 내가 선택한 하나를 설치하려고 해. 먼저 어떤 계정이 있고 어떤 도구가 설치됐는지 물어봐. 내 PC에서 확인할 단 하나의 단계, 복사할 명령 한 줄, 성공했을 때 보이는 결과만 알려 줘. 내가 확인했다고 해야 다음으로 가. 공식 문서와 이 안내의 패키지 이름을 대조해. 웹 서버에서 대신 설치하지 마. 설치, 비용, 권한 변경은 먼저 알려 줘. 비밀번호, 키, 보안 해제는 요구하지 마.

## 2. Git과 Orca

시작 메뉴에서 Windows PowerShell을 열고 아래 명령을 **한 줄씩** 실행합니다. 먼저 버전이 나오는지 봅니다. WinGet이 없다면 Microsoft Store의 [앱 설치 관리자](https://apps.microsoft.com/detail/9nblggh4nns1)를 업데이트하거나 아래 공식 설치 페이지를 이용합니다. 조직이 관리하는 PC라면 담당자에게 문의합니다.

```powershell
winget --version
git --version
```

Git 버전이 나오면 첫 번째 설치 명령은 건너뜁니다. Orca가 이미 열리면 두 번째도 건너뜁니다. 설치 중에는 게시자와 내용을 보고 본인이 승인합니다.

```powershell
winget install --id Git.Git -e --source winget
winget install --id StablyAI.Orca -e --source winget
```

설치 후 PowerShell을 닫고 새로 엽니다. Git 버전이 확인된 뒤 아래 명령으로 내 사용자 폴더 안에 새 사본을 받습니다. 주소와 저장 위치를 바꾸지 않으면 아래처럼 됩니다.

```powershell
git --version
git clone https://github.com/chiwon3160-byte/ai-iljaler-starter.git "$HOME\ai-iljaler-starter"
Test-Path "$HOME\ai-iljaler-starter\START.md"
```

마지막 답이 True여야 합니다. 이미 폴더가 있으면 지우지 마세요. 기존 작업을 이어가거나 다른 새 폴더 이름을 정하고 이후 경로에도 똑같이 적용하세요. 탐색기 주소창에 `%USERPROFILE%\ai-iljaler-starter`를 넣어 확인할 수도 있습니다.

## 3. Orca에서 터미널 열기

Orca를 시작합니다. **Add project**로 방금 받은 ai-iljaler-starter 폴더를 선택합니다. Git 저장소이므로 ZIP 파일 자체를 고르지 않습니다. 프로젝트의 기본 작업 공간에서 빈 터미널(Blank Terminal)을 엽니다. **Settings → Terminal**에서 PowerShell을 선택할 수 있습니다. 작업 공간을 새로 만들 때마다 다른 사본이 열릴 수 있습니다. 처음에는 같은 폴더에서 시작합니다.

```powershell
Get-Location
Test-Path .\START.md
```

위치가 내려받은 폴더인지 확인합니다. False이거나 다른 사본이면 `Set-Location "$HOME\ai-iljaler-starter"`를 실행하고 다시 확인합니다.

## 4. 둘 중 하나만 선택

Claude를 사용하면 `claude --version`부터 확인합니다. 이미 나오면 설치는 건너뜁니다.

```powershell
winget install --id Anthropic.ClaudeCode -e --source winget
```

ChatGPT를 사용하면 `codex --version`부터 확인합니다. 이미 나오면 설치는 건너뜁니다.

```powershell
winget install --id OpenAI.Codex -e --source winget
```

설치 후 저장할 작업을 확인하고 Orca를 완전히 종료했다 다시 엽니다. 같은 프로젝트와 같은 경로에서 위의 버전 명령을 확인합니다. 이후 선택한 `claude` 또는 `codex` 한 단어를 입력합니다. 공식 로그인 화면에서 직접 로그인합니다. 폴더 신뢰와 파일 수정 요청은 이번 실습 범위를 확인하고 판단하세요. Windows 보안 또는 조직 정책으로 막히면 보안을 끄지 말고 관리자에게 확인합니다.

AI 대화창이 뜨면 [START.md](START.md)의 첫 문장을 붙여 넣습니다. PowerShell의 명령 입력 줄에 인터뷰 문장을 넣지 않습니다. 첫 질문이 오면 성공입니다.

## 5. 막히면 여기로

Win + Shift + S로 오류 줄만 선택합니다. 계정, 사용자 폴더명, 키, 인증코드, 메일, 회사 자료가 보이지 않는지 확인합니다. 민감한 내용은 빼고 처음 안내받던 웹 AI에 캡처를 붙여 넣습니다.

> 방금 내가 한 단계와 가린 오류 화면이야. 설치 자체가 안 된 건지, 새 터미널이 필요한 건지, 내가 다른 폴더에 있는 건지 먼저 구분해 줘. 내 컴퓨터에서 바뀌는 게 없는 확인 방법 한 가지부터 알려 줘. 설정을 바꿔야 하면 이유와 되돌리는 방법을 먼저 알려 줘.

공식 안내는 [Git](https://git-scm.com/install/windows), [Orca 설치](https://github.com/stablyai/orca/blob/main/docs/site/content/docs/install.mdx), [첫 작업](https://github.com/stablyai/orca/blob/main/docs/site/content/docs/first-session.mdx), [Claude Code](https://code.claude.com/docs/en/setup), [Codex CLI](https://github.com/openai/codex), [WinGet](https://learn.microsoft.com/windows/package-manager/winget/install)에서 확인합니다.

## 시연을 따라 한 분만 · 새 폴더 받기

이미 실습 결과가 있으면 개인 작업에 섞이지 않게 다른 이름으로 한 번 더 받습니다. PowerShell에서 진행합니다. 아래 이름도 이미 있다면 덮어쓰지 말고 새 이름을 쓰세요.

```powershell
git clone https://github.com/chiwon3160-byte/ai-iljaler-starter.git "$HOME\my-first-project"
Test-Path "$HOME\my-first-project\START.md"
```

True가 나오면 Orca의 Add project에서 이번에는 `%USERPROFILE%\my-first-project`를 고릅니다. 빈 PowerShell 터미널에서 Get-Location으로 새 위치를 확인하고 설치한 CLI를 실행하세요. 기존 폴더를 열었다면 `Set-Location "$HOME\my-first-project"`로 이동한 뒤 CLI를 실행합니다. 기존 대화는 그대로 두고 새 대화를 시작하세요.
