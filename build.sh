set -e
cd "$(dirname "$0")"
APP="黑猫的游戏研发台.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
python3 - <<'PY'
import plistlib
p=plistlib.dump(dict(CFBundleName='黑猫的游戏研发台',CFBundleDisplayName='黑猫的游戏研发台',CFBundleExecutable='GameDev',CFBundlePackageType='APPL',CFBundleIdentifier='local.personal.gamedevstudio',CFBundleVersion='9',CFBundleShortVersionString='4.3',CFBundleIconFile='Fox.icns',NSHighResolutionCapable=True),open('黑猫的游戏研发台.app/Contents/Info.plist','wb'))
PY
cp index.html "$APP/Contents/Resources/index.html"
cp Fox.icns "$APP/Contents/Resources/Fox.icns"
clang -fobjc-arc -fmodules -fmodules-cache-path=/tmp/gamedev-modules -framework Cocoa -framework WebKit main.m -o "$APP/Contents/MacOS/GameDev"
codesign -s - --force "$APP"
echo built
