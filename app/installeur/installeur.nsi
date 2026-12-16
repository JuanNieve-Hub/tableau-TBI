; Tableau TBI — installeur Windows (NSIS), construit par .github/workflows/release.yml
; Installe pour l'utilisateur courant, sans droits administrateur et sans fenêtre PowerShell.
Unicode true
!ifndef VERSION
  !define VERSION "0.0.0"
!endif
Name "Tableau TBI"
Caption "Installation de Tableau TBI ${VERSION}"
OutFile "Installer-Tableau-TBI.exe"
Icon "icone.ico"
UninstallIcon "icone.ico"
RequestExecutionLevel user
SetCompressor /SOLID lzma
InstallDir "$LOCALAPPDATA\Programs\Tableau TBI"
ShowInstDetails nevershow
ShowUninstDetails nevershow
AutoCloseWindow true
BrandingText "Tableau TBI ${VERSION}"
VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "Tableau TBI"
VIAddVersionKey "FileDescription" "Installation de Tableau TBI"
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" "Théo Rouzaud"

!define UNINST "Software\Microsoft\Windows\CurrentVersion\Uninstall\TableauTBI"

Page instfiles
UninstPage uninstConfirm
UninstPage instfiles

Section "Tableau TBI"
  DetailPrint "Fermeture de Tableau TBI…"
  nsExec::Exec 'taskkill /F /IM "Tableau TBI.exe"'
  Sleep 800
  RMDir /r "$INSTDIR"
  SetOutPath "$INSTDIR"
  DetailPrint "Copie des fichiers…"
  File /r "app\*.*"
  CreateDirectory "$DOCUMENTS\Tableau TBI\Slides"
  CreateShortcut "$DESKTOP\Tableau TBI.lnk" "$INSTDIR\Tableau TBI.exe"
  CreateShortcut "$SMPROGRAMS\Tableau TBI.lnk" "$INSTDIR\Tableau TBI.exe"
  WriteUninstaller "$INSTDIR\Désinstaller Tableau TBI.exe"
  WriteRegStr HKCU "${UNINST}" "DisplayName" "Tableau TBI"
  WriteRegStr HKCU "${UNINST}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNINST}" "Publisher" "Théo Rouzaud"
  WriteRegStr HKCU "${UNINST}" "DisplayIcon" "$INSTDIR\Tableau TBI.exe"
  WriteRegStr HKCU "${UNINST}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNINST}" "UninstallString" '"$INSTDIR\Désinstaller Tableau TBI.exe"'
  WriteRegDWORD HKCU "${UNINST}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINST}" "NoRepair" 1
  Exec '"$INSTDIR\Tableau TBI.exe"'
SectionEnd

Section "Uninstall"
  nsExec::Exec 'taskkill /F /IM "Tableau TBI.exe"'
  Sleep 800
  Delete "$DESKTOP\Tableau TBI.lnk"
  Delete "$SMPROGRAMS\Tableau TBI.lnk"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${UNINST}"
  ; Les données (Documents\Tableau TBI) et les réglages (%APPDATA%\Tableau TBI) sont conservés.
SectionEnd
