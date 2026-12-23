#!/usr/bin/env bash
# Start een nagebootste telefoon (Android 16, met Chrome) en draait verhuis.mjs erop.
# Gebruik, vanuit de hoofdmap van de repo: bash android/test/emulator.sh <proef.apk>
# De apk moet gebouwd zijn met -PoudeUrl=http://localhost:8080/index.html. Schermbeelden komen in proef/.
set -euo pipefail
apk=${1:?apk ontbreekt}
sdk=${ANDROID_HOME:?ANDROID_HOME ontbreekt}
export PATH="$sdk/cmdline-tools/latest/bin:$sdk/platform-tools:$sdk/emulator:$PATH"
img="system-images;android-36;google_apis;x86_64"

mkdir -p proef
sudo chmod 666 /dev/kvm || true
yes | sdkmanager --licenses >/dev/null || true
sdkmanager --install "$img" emulator platform-tools >/dev/null
echo no | avdmanager create avd -n proef -k "$img" -d pixel_6 --force >/dev/null
emulator -avd proef -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory 4096 >proef/emulator.log 2>&1 &
trap 'adb logcat -d > proef/logcat.txt 2>/dev/null || true; adb emu kill >/dev/null 2>&1 || true' EXIT

timeout 300 adb wait-for-device
timeout 300 bash -c 'until [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d "\r")" = 1 ]; do sleep 3; done'
adb shell input keyevent 82
adb shell settings put global window_animation_scale 0
adb install -r "$apk"
node android/test/verhuis.mjs
