# Supabase secret key(sb_secret_...)를 NAS Worker .env 에 넣는다. 입력값은 화면에 표시하지 않는다.
$ErrorActionPreference = 'Stop'
$secure = Read-Host 'Supabase secret key (sb_secret_...)' -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try {
    $key = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr).Trim()
}
finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
}
if ($key -notmatch '^sb_secret_[A-Za-z0-9_-]{20,}$') { throw 'sb_secret_ 로 시작하는 키가 아닙니다.' }
("SUPABASE_SECRET_KEY=" + $key) | ssh ai-nas sh /volume2/PASSMATE/note-worker/save-key.sh
$key = $null
