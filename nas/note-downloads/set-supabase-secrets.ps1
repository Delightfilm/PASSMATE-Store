# NAS .env 의 NAS_DOWNLOAD_SECRET 을 Supabase Edge secret 으로 복사한다. 값은 화면에 출력하지 않는다.
$ErrorActionPreference = 'Stop'
$cli = 'C:/Users/Delight/AppData/Local/npm-cache/_npx/aa8e5c70f9d8d161/node_modules/supabase/dist/supabase.js'
$tmp = Join-Path $env:TEMP ('pm-nas-secret-' + [guid]::NewGuid().ToString('N') + '.env')
try {
    $line = (ssh ai-nas 'cat /volume2/PASSMATE/note-downloads/.env' 2>$null) | Where-Object { $_ -match '^NAS_DOWNLOAD_SECRET=[0-9a-f]{64}$' } | Select-Object -First 1
    if (-not $line) { throw 'NAS .env 에서 NAS_DOWNLOAD_SECRET 을 찾지 못했습니다.' }
    $content = $line + "`n" + 'NAS_DOWNLOAD_BASE_URL=https://files.mypassmate.com' + "`n"
    [IO.File]::WriteAllText($tmp, $content, (New-Object Text.UTF8Encoding $false))
    node $cli secrets set --env-file $tmp --remote=fmecqeadghrdisirucqm
    if ($LASTEXITCODE -ne 0) { throw 'supabase secrets set 실패' }
    'NAS_DOWNLOAD_SECRET, NAS_DOWNLOAD_BASE_URL 설정 완료'
}
finally {
    if (Test-Path $tmp) { Remove-Item $tmp -Force }
}
