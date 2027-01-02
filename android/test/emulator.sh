#!/usr/bin/env bash
# Start een nagebootste telefoon (standaard Android 16, met Chrome) en draait verhuis.mjs erop.
# Gebruik, vanuit de hoofdmap van de repo: bash android/test/emulator.sh <proef.apk>
# De apk moet gebouwd zijn met -PoudeUrl=http://localhost:8080/verhuis.html. Schermbeelden komen in proef/.
set -euo pipefail
apk=${1:?apk ontbreekt}
sdk=${ANDROID_HOME:?ANDROID_HOME ontbreekt}
export PATH="$sdk/cmdline-tools/latest/bin:$sdk/platform-tools:$sdk/emulator:$PATH"
img="system-images;android-${API:-36};google_apis;x86_64"
gpu=${GPU:-guest}

# avdmanager en emulator zoeken standaard niet altijd op dezelfde plek
export ANDROID_AVD_HOME="$HOME/.android/avd"
mkdir -p proef "$ANDROID_AVD_HOME"
sudo chmod 666 /dev/kvm || true
yes | sdkmanager --licenses >/dev/null || true
# Het downloaden van het telefoonbeeld breekt soms halverwege af; probeer het dan opnieuw
for poging in 1 2 3 4; do
  if sdkmanager --install "$img" emulator platform-tools >/dev/null; then break; fi
  if [ "$poging" = 4 ]; then echo "Het telefoonbeeld is niet te downloaden"; exit 1; fi
  echo "Downloaden mislukt, poging $((poging + 1))"
  sleep $((poging * 10))
done
echo no | avdmanager create avd -n proef -k "$img" -d pixel_6 --force >/dev/null
# Zonder Vulkan en niet met swiftshader op Android 16: daar crasht de emulator zodra Chrome of de app tekent
emulator -avd proef -no-window -no-audio -no-boot-anim -no-snapshot -gpu "$gpu" -feature -Vulkan -cores 4 -memory 6144 >proef/emulator.log 2>&1 &
emu=$!
klaar() {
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
# Alles wordt in software getekend: klein scherm en minder beweging houden de emulator vlot
for a in window_animation_scale transition_animation_scale animator_duration_scale; do adb shell settings put global $a 0; done
adb shell wm size 540x1200
adb shell wm density 210
# Zonder netwerk gaat Android zichzelf niet bijwerken (dat sluit onderweg apps); de proef loopt via adb reverse
adb shell svc wifi disable; adb shell svc data disable
adb logcat > proef/logcat.txt 2>/dev/null &
sleep 20   # Android is na het opstarten nog even druk
adb install -r "$apk"
timeout 360 node android/test/verhuis.mjs
