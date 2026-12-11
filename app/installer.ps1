# Installe ou met a jour l'application Tableau TBI (utilisateur courant, sans droits administrateur).
param([string]$Base = 'https://juannieve-hub.github.io/tableau-TBI/')
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
if (-not $Base.EndsWith('/')) { $Base += '/' }
$dest   = Join-Path $env:LOCALAPPDATA 'Programs\Tableau TBI'
$data   = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Tableau TBI'
$slides = Join-Path $data 'Slides'
Write-Host 'Installation de Tableau TBI (telechargement d environ 150 Mo, patientez)...'
$wc   = New-Object Net.WebClient
$info = $wc.DownloadString($Base + 'app/app.json?t=' + [DateTime]::Now.Ticks) | ConvertFrom-Json
$zip  = Join-Path $env:TEMP 'TableauTBI-install.zip'
$out  = [IO.File]::Create($zip)
$i = 0
foreach ($p in $info.parts) { $i++; Write-Host ('  partie ' + $i + ' / ' + $info.parts.Count); $b = $wc.DownloadData($Base + 'app/' + [Uri]::EscapeDataString($p)); $out.Write($b, 0, $b.Length) }
$out.Close()
if ((Get-FileHash $zip -Algorithm SHA256).Hash.ToLower() -ne $info.sha256) { throw 'Telechargement incomplet : relancez l installation.' }
Get-Process -Name 'Tableau TBI' -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Milliseconds 800
if (Test-Path -LiteralPath $dest) { Remove-Item -LiteralPath $dest -Recurse -Force }
New-Item -ItemType Directory -Path $dest | Out-Null
Write-Host '  decompression...'
Add-Type -AssemblyName System.IO.Compression.FileSystem
[IO.Compression.ZipFile]::ExtractToDirectory($zip, $dest)
Remove-Item -LiteralPath $zip -Force
New-Item -ItemType Directory -Force -Path $slides | Out-Null
$cfgDir = Join-Path $env:APPDATA 'Tableau TBI'
New-Item -ItemType Directory -Force -Path $cfgDir | Out-Null
$cfgF = Join-Path $cfgDir 'config.json'
$cfg = @{}
if (Test-Path -LiteralPath $cfgF) { try { (Get-Content -LiteralPath $cfgF -Raw | ConvertFrom-Json).psobject.Properties | ForEach-Object { $cfg[$_.Name] = $_.Value } } catch {} }
$cfg['source'] = $Base
if (-not $cfg['donnees']) { $cfg['donnees'] = $data }
if (-not $cfg['slides'])  { $cfg['slides']  = $slides }
$cfg.Remove('html')
[IO.File]::WriteAllText($cfgF, ($cfg | ConvertTo-Json), (New-Object Text.UTF8Encoding $false))
$exe = Join-Path $dest 'Tableau TBI.exe'
$sh = New-Object -ComObject WScript.Shell
foreach ($l in @([Environment]::GetFolderPath('Desktop'), (Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs'))) {
  $s = $sh.CreateShortcut((Join-Path $l 'Tableau TBI.lnk')); $s.TargetPath = $exe; $s.WorkingDirectory = $dest; $s.Description = 'Tableau TBI'; $s.Save() }
Write-Host 'Termine. Vos diaporamas PDF vont dans Documents\Tableau TBI\Slides.'
Start-Process -FilePath $exe
Start-Sleep -Seconds 4
