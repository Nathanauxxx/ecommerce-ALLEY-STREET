@echo off
setlocal

set "MAVEN_PROJECTBASEDIR=%~dp0"
if "%MAVEN_PROJECTBASEDIR%"=="" set MAVEN_PROJECTBASEDIR=.

rem %~dp0 ends with a backslash; avoid ending quoted -D values with \
if "%MAVEN_PROJECTBASEDIR:~-1%"=="\" set "MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR:~0,-1%"

set "WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"
set "WRAPPER_PROPERTIES=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.properties"

if exist "%WRAPPER_JAR%" goto run

echo Maven Wrapper jar not found. Downloading...
for /f "usebackq tokens=1,* delims==" %%A in ("%WRAPPER_PROPERTIES%") do (
  if "%%A"=="wrapperUrl" set WRAPPER_URL=%%B
)

if "%WRAPPER_URL%"=="" (
  echo wrapperUrl not set in %WRAPPER_PROPERTIES%
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -Command "& { $p = '%WRAPPER_JAR%'; $u = '%WRAPPER_URL%'; New-Item -ItemType Directory -Force -Path (Split-Path -Parent $p) | Out-Null; Invoke-WebRequest -UseBasicParsing -Uri $u -OutFile $p }"
if errorlevel 1 (
  echo Failed to download Maven Wrapper jar.
  exit /b 1
)

:run
set MAVEN_OPTS=

java -classpath "%WRAPPER_JAR%" -Dmaven.multiModuleProjectDirectory="%MAVEN_PROJECTBASEDIR%" org.apache.maven.wrapper.MavenWrapperMain %*
endlocal
