@echo off
echo Installing dependencies...
npm install

echo Building the project...
npm run build

echo Deploying to GitHub Pages...
npm run deploy

echo Deployment complete!
pause