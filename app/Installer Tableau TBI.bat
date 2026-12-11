@echo off
title Installation de Tableau TBI
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; $s=(New-Object Net.WebClient).DownloadString('https://juannieve-hub.github.io/tableau-tbi/app/installer.ps1'); & ([scriptblock]::Create($s)) 'https://juannieve-hub.github.io/tableau-tbi/'"
if errorlevel 1 pause
