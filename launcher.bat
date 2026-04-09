@echo off
set "VULTURE_URL=%~1"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$url=$env:VULTURE_URL; $p=$url.Substring($url.IndexOf('?')+1); $p=[uri]::UnescapeDataString($p); Start-Process $p"
