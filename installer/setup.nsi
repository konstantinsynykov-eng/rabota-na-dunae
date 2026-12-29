; Работа на Дунае — NSIS Windows Installer Script (UTF-8 Unicode, Русский интерфейс)
Unicode True

!include "MUI2.nsh"

!define APP_NAME "Работа на Дунае"
!define APP_EXE "RabotaNaDunae.exe"
!define APP_VERSION "1.0.0.0"
!define APP_VER_SHORT "1.0.0"
!define APP_PUBLISHER "Константин & Antigravity"
!define UNINST_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\RabotaNaDunae"

Name "${APP_NAME} v${APP_VER_SHORT}"
OutFile "${OUT_EXE}"
InstallDir "$LOCALAPPDATA\Programs\RabotaNaDunae"
InstallDirRegKey HKCU "Software\RabotaNaDunae" "InstallDir"
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 32

VIProductVersion "${APP_VERSION}"
VIAddVersionKey "ProductName" "${APP_NAME}"
VIAddVersionKey "CompanyName" "${APP_PUBLISHER}"
VIAddVersionKey "FileDescription" "Работа на Дунае — Справочник, библиотека и учебники экипажа судов на Дунае"
VIAddVersionKey "FileVersion" "${APP_VER_SHORT}"
VIAddVersionKey "ProductVersion" "${APP_VER_SHORT}"
VIAddVersionKey "LegalCopyright" "© Константин & Antigravity"

!define MUI_ICON "${ICON_PATH}"
!define MUI_UNICON "${ICON_PATH}"
!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\${APP_EXE}"
!define MUI_FINISHPAGE_RUN_TEXT "Запустить «Работа на Дунае»"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "Russian"

Section "Основная программа" SecMain
  SetOutPath "$INSTDIR"
  File /r "${PAYLOAD_DIR}\*.*"

  ; В установленном режиме удаляем portable.flag, чтобы пользовательские данные хранились в %APPDATA%\RabotaNaDunae
  Delete "$INSTDIR\portable.flag"

  WriteRegStr HKCU "Software\RabotaNaDunae" "InstallDir" "$INSTDIR"
  WriteUninstaller "$INSTDIR\Uninstall.exe"

  CreateDirectory "$SMPROGRAMS\Работа на Дунае"
  CreateShortcut "$SMPROGRAMS\Работа на Дунае\Работа на Дунае.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\resources\app\app\assets\icon.ico" 0
  CreateShortcut "$SMPROGRAMS\Работа на Дунае\Удалить Работа на Дунае.lnk" "$INSTDIR\Uninstall.exe" "" "$INSTDIR\Uninstall.exe" 0
  CreateShortcut "$DESKTOP\Работа на Дунае.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\resources\app\app\assets\icon.ico" 0

  WriteRegStr HKCU "${UNINST_KEY}" "DisplayName" "${APP_NAME}"
  WriteRegStr HKCU "${UNINST_KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayIcon" "$INSTDIR\resources\app\app\assets\icon.ico"
  WriteRegStr HKCU "${UNINST_KEY}" "Publisher" "${APP_PUBLISHER}"
  WriteRegStr HKCU "${UNINST_KEY}" "DisplayVersion" "${APP_VER_SHORT}"
  WriteRegDWORD HKCU "${UNINST_KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNINST_KEY}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\Работа на Дунае.lnk"
  Delete "$SMPROGRAMS\Работа на Дунае\Работа на Дунае.lnk"
  Delete "$SMPROGRAMS\Работа на Дунае\Удалить Работа на Дунае.lnk"
  RMDir "$SMPROGRAMS\Работа на Дунае"

  RMDir /r "$INSTDIR"

  DeleteRegKey HKCU "${UNINST_KEY}"
  DeleteRegKey HKCU "Software\RabotaNaDunae"
SectionEnd
