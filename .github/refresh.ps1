$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
$owner = 'kevin5450'
$headers = @{ Accept = 'application/vnd.github+json' }
if ($env:PROFILE_TOKEN) { $headers.Authorization = "Bearer $env:PROFILE_TOKEN" }
function Read-PublicGitHub([string]$path) {
    Invoke-RestMethod -Uri "https://api.github.com/$path" -Headers $headers -TimeoutSec 20 -MaximumRedirection 0
}
function Format-LinkText([string]$label) {
    (($label -replace '[^A-Za-z0-9가-힣 .,/&+()·_-]', '') -replace '\s+', ' ').Trim()
}
function Set-Section([string]$body, [string]$name, [string[]]$items) {
    $start = "<!-- ${name}:start -->"
    $end = "<!-- ${name}:end -->"
    $i = $body.IndexOf($start)
    $j = $body.IndexOf($end)
    if ($i -lt 0 -or $j -lt $i -or !$items) { throw "Invalid section $name" }
    $body.Substring(0,$i+$start.Length) + "`n" + ($items -join "`n") + "`n" + $body.Substring($j)
}
function Write-ProfileFile($name, $body) {
    [IO.File]::WriteAllText((Join-Path (Get-Location).Path $name), ($body -replace "`r`n","`n").TrimEnd()+"`n", [Text.UTF8Encoding]::new($false))
}
$repos = @(Read-PublicGitHub "users/$owner/repos?type=owner&sort=pushed&per_page=100" | ForEach-Object { $_ } | Where-Object {
    $_.visibility -eq 'public' -and !$_.fork -and !$_.archived -and $_.name -ne $owner
})
$study = $repos | Where-Object name -eq 'AWS-SAA'
if (!$study) { throw 'Missing public notes repository' }
$activity = foreach ($repo in ($repos | Select-Object -First 4)) {
    $date = ([DateTimeOffset]$repo.pushed_at).ToOffset([TimeSpan]::FromHours(9)).ToString('yyyy.MM.dd')
    $language = if ($repo.language) { $repo.language } else { 'Docs' }
    "| $date | [$($repo.name)]($($repo.html_url)) | $language |"
}
if (!$activity) { throw 'Missing public projects' }
$base = "repos/$owner/AWS-SAA"
$tree = Read-PublicGitHub "$base/git/trees/HEAD?recursive=1"
if ($tree.truncated) { throw 'Incomplete notes tree' }
$files = @($tree.tree | Where-Object { $_.path -match '^(labs|extras|notes)/[a-zA-Z0-9_/-]+\.md$' })
if (!$files) { throw 'Missing study files' }
$articles = foreach ($file in $files) {
    $path = $file.path
    $slug = ($path -replace '/README.md$|\.md$','').Split('/')[-1] -replace '^\d+-',''
    $title = switch ($slug) {
        'client-vpn' { 'AWS Client VPN 연결 실습' }
        'ecs-cats-dogs' { 'ECS로 Cats & Dogs 애플리케이션 배포하기' }
        'vpc-3tier' { 'VPC에 3계층 네트워크 구성하기' }
        'agentic-ai' { 'Agentic AI 학습 노트' }
        'hybrid-networking' { '온프레미스와 AWS 네트워크 연결' }
        'monitoring-governance' { '모니터링과 거버넌스' }
        'containers-ecs-ecr' { 'ECS와 ECR로 컨테이너 관리하기' }
        'serverless-integration' { '서버리스 서비스 연동' }
        'security-iam-kms-waf' { 'IAM, KMS, WAF 보안 설계' }
        'databases' { '데이터베이스 선택 기준' }
        's3-storage' { 'S3 스토리지' }
        'ec2-elb-asg' { 'EC2 부하 분산과 Auto Scaling' }
        'vpc-networking' { 'VPC 네트워크 기초' }
        'roadmap' { 'SAA 학습 로드맵' }
        default { $slug.ToUpperInvariant().Replace('-',' ') }
    }
    $last = Read-PublicGitHub "$base/commits?path=$path&per_page=1"
    $stamp = [DateTimeOffset]$last[0].commit.committer.date
    $day = $stamp.ToOffset([TimeSpan]::FromHours(9)).ToString('yyyy.MM.dd')
    [PSCustomObject]@{ When=$stamp; Path=$path; Line="- $day · [$title]($($study.html_url)/blob/$($study.default_branch)/$path)" }
}
$sorted = @($articles | Sort-Object @{Expression='When';Descending=$true},Path)
$notes = @($sorted | Select-Object -First 5 -ExpandProperty Line)
$labs = @($sorted | Where-Object Path -Like 'labs/*').Count
$summary = "실습 ${labs}편 · 기술 노트 $($sorted.Count - $labs)편"
$index = @('# AWS 기술 노트','',$summary,'','문서별 마지막 커밋 날짜를 한국 시간으로 표시합니다.')
foreach ($section in 'labs','notes','extras') {
    $lines = @($sorted | Where-Object Path -Like "$section/*" | Select-Object -ExpandProperty Line)
    if ($lines) { $index += @('',"## $($section.ToUpperInvariant())",'') + $lines }
}
# Set BLOG_RSS to a public HTTPS RSS or Atom feed. Never send the GitHub token to it.
if ($env:BLOG_RSS) {
    if ($env:BLOG_RSS -notmatch '^https://') { throw 'Expected HTTPS feed' }
    $feed = Invoke-WebRequest -Uri $env:BLOG_RSS -TimeoutSec 15 -UseBasicParsing
    $xml = [xml]::new()
    $xml.XmlResolver = $null
    $xml.LoadXml($feed.Content)
    $posts = foreach ($entry in $xml.SelectNodes("//*[local-name()='item' or local-name()='entry']")) {
        $link = $entry.SelectSingleNode("*[local-name()='link' and (not(@rel) or @rel='alternate')]")
        $url = if ($link.href) { $link.href } else { $link.InnerText }
        $text = Format-LinkText $entry.SelectSingleNode("*[local-name()='title']").InnerText
        if ($url -match '^https://[^\s<>()[\]]+$' -and $text) { "- [$text]($url)" }
    }
    if (!$posts) { throw 'No posts in feed' }
    $notes = @($posts | Select-Object -First 3)
    $index += @('','## Blog','') + @($posts | Select-Object -First 10)
}
$profile = Get-Content -Raw -Encoding UTF8 README.md
$profile = Set-Section $profile notes (@($summary,'') + $notes)
$profile = Set-Section $profile activity (@('| 최근 푸시 (KST) | 공개 프로젝트 | 주요 언어 |','| --- | --- | --- |') + $activity)
[void][IO.Directory]::CreateDirectory((Join-Path (Get-Location).Path 'blog'))
Write-ProfileFile 'blog/README.md' ($index -join "`n")
Write-ProfileFile 'README.md' $profile
