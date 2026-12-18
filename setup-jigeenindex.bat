@echo off
chcp 65001 >nul
title JIGEENINDEX - Correction des images

REM ===== CHEMIN ABSOLU (ne change pas) =====
set "ROOT=C:\Users\Asenia EdTech\Desktop\PROJETS_CLIENTS\PROJET-JEADER\JIGEENINDEX"

echo ============================================================
echo   CORRECTION - COPIE DES 100 IMAGES
echo ============================================================
echo.

REM Se placer dans le bon dossier, quelle que soit la position du .bat
cd /d "%ROOT%"

echo Dossier de travail :
echo   %CD%
echo.

REM Verifier que les images sont bien la
dir /b "*.jpg" >nul 2>&1
if errorlevel 1 (
    echo.
    echo *** ERREUR : aucune image .jpg trouvee dans ce dossier ***
    echo *** Verifiez que le dossier contient bien les 100 images ***
    echo.
    pause
    exit /b
)
echo [OK] Images sources detectees
echo.

echo [1/5] Creation des sous-dossiers d'images...
mkdir assets\images\hero 2>nul
mkdir assets\images\partners 2>nul
mkdir assets\images\events 2>nul
mkdir assets\images\recipients 2>nul

echo [2/5] Copie du logo + images hero...
copy "JIGEENINDER Logo.jpg" "assets\images\logo.jpg" >nul
copy "a1.jpg" "assets\images\hero\hero-1.jpg" >nul
copy "a2.jpg" "assets\images\hero\extra-2.jpg" >nul
copy "a3.jpg" "assets\images\hero\extra-3.jpg" >nul
copy "a4.jpg" "assets\images\hero\hero-2.jpg" >nul
copy "a5.jpg" "assets\images\hero\hero-5.jpg" >nul
copy "a6.jpg" "assets\images\hero\hero-3.jpg" >nul
copy "a7.jpg" "assets\images\hero\extra-7.jpg" >nul
copy "a5.jpg" "assets\images\about.jpg" >nul
copy "a5.jpg" "assets\images\commission.jpg" >nul
echo      OK

echo [3/5] Copie des 10 logos partenaires...
copy "ANSD.jpg" "assets\images\partners\ansd.jpg" >nul
copy "Banquemondiale.jpg" "assets\images\partners\banque-mondiale.jpg" >nul
copy "DGPREBATUS.jpg" "assets\images\partners\dgprebatus.jpg" >nul
copy "jeader.jpg" "assets\images\partners\jeader.jpg" >nul
copy "OIT.jpg" "assets\images\partners\oit.jpg" >nul
copy "OMS.jpg" "assets\images\partners\oms.jpg" >nul
copy "ONU.jpg" "assets\images\partners\onu.jpg" >nul
copy "ONUFemmes.jpg" "assets\images\partners\onu-femmes.jpg" >nul
copy "UNICEF.jpg" "assets\images\partners\unicef.jpg" >nul
copy "UNFPA.jpg" "assets\images\partners\unfpa.jpg" >nul
echo      OK

echo [4/5] Copie des 9 photos d'evenements...
copy "BeautifulRoses.jpg" "assets\images\events\beautiful-roses.jpg" >nul
copy "SuperWomen.jpg" "assets\images\events\super-women.jpg" >nul
copy "WomenEntrepreneurship.jpg" "assets\images\events\women-entrepreneurship.jpg" >nul
copy "Rwanda.jpg" "assets\images\events\rwanda.jpg" >nul
copy "TransMISSION.jpg" "assets\images\events\transmission.jpg" >nul
copy "tabaskily.jpg" "assets\images\events\tabaski-ly.jpg" >nul
copy "safary.jpg" "assets\images\events\safari.jpg" >nul
copy "excellent.jpg" "assets\images\events\excellent.jpg" >nul
copy "annie-spratt-m0DUL38R49Y-unsplash.jpg" "assets\images\events\annie-spratt.jpg" >nul
echo      OK

echo [5/5] Copie des 73 recipients...
copy *.jpg "assets\images\recipients\" >nul 2>&1
cd assets\images\recipients
del a1.jpg a2.jpg a3.jpg a4.jpg a5.jpg a6.jpg a7.jpg 2>nul
del "JIGEENINDER Logo.jpg" 2>nul
del ANSD.jpg Banquemondiale.jpg DGPREBATUS.jpg jeader.jpg 2>nul
del OIT.jpg OMS.jpg ONU.jpg ONUFemmes.jpg UNICEF.jpg UNFPA.jpg 2>nul
del BeautifulRoses.jpg SuperWomen.jpg WomenEntrepreneurship.jpg Rwanda.jpg 2>nul
del TransMISSION.jpg tabaskily.jpg safary.jpg excellent.jpg 2>nul
del annie-spratt-m0DUL38R49Y-unsplash.jpg 2>nul
cd ..\..\..
echo      OK

echo.
echo ============================================================
echo   VERIFICATION FINALE
echo ============================================================
echo.
echo Hero      :
dir /b assets\images\hero | find /c ".jpg"
echo Partners  :
dir /b assets\images\partners | find /c ".jpg"
echo Events    :
dir /b assets\images\events | find /c ".jpg"
echo Recipients:
dir /b assets\images\recipients | find /c ".jpg"
echo.
echo ============================================================
echo   Attendu : 7 / 10 / 9 / 73
echo ============================================================
echo.
pause