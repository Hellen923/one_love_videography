@echo off
echo ========================================
echo One Love Photography - Git Deployment
echo ========================================
echo.

REM Check if Git is initialized
if not exist .git (
    echo Initializing Git repository...
    git init
    git branch -M main
    echo.
)

echo Checking for changes...
git status
echo.

REM Add all files
echo Adding all files...
git add .
echo.

REM Ask for commit message
set /p commit_message="Enter commit message (or press Enter for default): "
if "%commit_message%"=="" set commit_message=Updated website content

REM Commit changes
echo Committing changes...
git commit -m "%commit_message%"
echo.

REM Check if remote exists
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo.
    echo ========================================
    echo FIRST TIME SETUP
    echo ========================================
    echo.
    echo Please enter your GitHub repository URL
    echo Example: https://github.com/username/one-love-photography.git
    echo.
    set /p repo_url="GitHub Repository URL: "
    git remote add origin !repo_url!
    echo.
    echo Remote added successfully!
    echo.
)

REM Push to GitHub
echo Pushing to GitHub...
git push -u origin main
echo.

if errorlevel 1 (
    echo ========================================
    echo PUSH FAILED
    echo ========================================
    echo.
    echo If this is your first push, you may need to authenticate.
    echo Try running: git push -u origin main
    echo.
    pause
) else (
    echo ========================================
    echo SUCCESS!
    echo ========================================
    echo.
    echo Your changes have been pushed to GitHub!
    echo.
    echo If connected to Netlify, your site will update in 1-2 minutes.
    echo.
    pause
)
