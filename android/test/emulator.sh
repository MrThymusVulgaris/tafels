#!/usr/bin/env bash
# Start een nagebootste telefoon (Android 16, met Chrome) en draait verhuis.mjs erop.
# Gebruik, vanuit de hoofdmap van de repo: bash android/test/emulator.sh <proef.apk>
# De apk moet gebouwd zijn met -PoudeUrl=http://localhost:8080/index.html. Schermbeelden komen in proef/.
set -euo pipefail
apk=${1:?apk ontbreekt}
sdk=${ANDROID_HOME:?ANDROID_HOME ontbreekt}
export PATH="$sdk/cmdline-tools/latest/bin:$sdk/platform-tools:$sdk/emulator:$PATH"
img="system-images;android-36;google_apis;x86_64"

# avdmanager en emulator zoeken standaard niet altijd op dezelfde plek
export ANDROID_AVD_HOME="$HOME/.android/avd"
mkdir -p proef "$ANDROID_AVD_HOME"
sudo chmod 666 /dev/kvm || true
yes | sdkmanager --licenses >/dev/null || true
sdkmanager --install "$img" emulator platform-tools >/dev/null
echo no | avdmanager create avd -n proef -k "$img" -d pixel_6 --force >/dev/null
# Zonder Vulkan: de softwareversie daarvan laat de emulator crashen zodra Chrome tekent
emulator -avd proef -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -feature -Vulkan -memory 4096 >proef/emulator.log 2>&1 &
emu=$!
klaar() {
  timeout 20 adb logcat -d > proef/logcat.txt 2>/dev/null || true
  kill "$emu" 2>/dev/null || true
}
trap klaar EXIT

gestart() { [ "$(timeout 10 adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ]; }
for _ in $(seq 100); do
  if gestart; then break; fi
  if ! kill -0 "$emu" 2>/dev/null; then echo "De emulator is gestopt:"; cat proef/emulator.log; exit 1; fi
  sleep 3
done
if ! gestart; then echo "De emulator start niet op:"; tail -40 proef/emulator.log; exit 1; fi
echo "Telefoon gestart"
adb shell input keyevent 82
adb shell settings put global window_animation_scale 0
adb install -r "$apk"
timeout 600 node android/test/verhuis.mjs
