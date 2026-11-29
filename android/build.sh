#!/bin/sh
# 打包小窝安卓 App（不用 Android Studio / Gradle，直接用 SDK 的命令行工具）：
#   ./build.sh            → build/xiaowo.apk（签名用 state/android/ 里的证书，第一次会自动生成；证书丢了以后就没法"覆盖安装"升级）
# 需要：JDK 17（JAVA_HOME），Android SDK 的 build-tools;34.0.0 和 platforms;android-34（ANDROID_HOME，默认 ~/Library/Android/sdk）
set -e
cd "$(dirname "$0")"
ROOT="$(cd .. && pwd)"
SDK="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
BT="$SDK/build-tools/34.0.0"
PLAT="$SDK/platforms/android-34/android.jar"
JAVA_HOME="${JAVA_HOME:-$HOME/Library/Java/jdk-17/Contents/Home}"
export PATH="$JAVA_HOME/bin:$BT:$PATH"
KS_DIR="$ROOT/state/android"; KS="$KS_DIR/nest.jks"; PASS="$KS_DIR/ks.pass"
[ -f "$PLAT" ] || { echo "找不到 $PLAT（先装 Android SDK）"; exit 1; }

rm -rf build && mkdir -p build/gen build/classes build/dex
aapt2 compile --dir res -o build/res.zip
aapt2 link -o build/base.apk -I "$PLAT" --manifest AndroidManifest.xml --java build/gen --min-sdk-version 24 --target-sdk-version 34 build/res.zip
javac -encoding UTF-8 --release 11 -classpath "$PLAT" -d build/classes $(find src build/gen -name '*.java')
d8 --release --min-api 24 --lib "$PLAT" --output build/dex $(find build/classes -name '*.class')
cp build/base.apk build/unsigned.apk
(cd build/dex && zip -q ../unsigned.apk classes.dex)
zipalign -f -p 4 build/unsigned.apk build/aligned.apk

# 签名证书：第一次自动生成，存在 state/android/（不进 git）
if [ ! -f "$KS" ]; then
  mkdir -p "$KS_DIR"; umask 077
  head -c 24 /dev/urandom | base64 | tr -d '/+=' > "$PASS"
  keytool -genkeypair -keystore "$KS" -storepass:file "$PASS" -keypass:file "$PASS" -alias nest -keyalg RSA -keysize 2048 -validity 36500 -dname "CN=Xiaowo" >/dev/null 2>&1
  echo "生成了新的签名证书：$KS（别删，升级 App 要用同一个）"
fi
apksigner sign --ks "$KS" --ks-pass "file:$PASS" --key-pass "file:$PASS" --ks-key-alias nest --out build/xiaowo.apk build/aligned.apk
apksigner verify build/xiaowo.apk
echo "好了 → $(pwd)/build/xiaowo.apk（$(du -h build/xiaowo.apk | cut -f1)）"
