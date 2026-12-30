# How to Safely Debloat a Realme 3 (RMX1825) Using ADB — No Root Required

If you never open the built-in music player on your Realme 3, try disabling it before you uninstall anything. That gives you a chance to see what else depends on it. You can do this with **Android Debug Bridge (ADB)** without rooting the phone or unlocking its bootloader.

These notes are for the Realme 3 (RMX1825) running ColorOS or Realme UI. Package names, menu paths and restrictions vary by software version.

> **Back up your files first.** Removing the wrong package can break calls, sign-in, accessibility or even startup. Work on one optional app at a time. Some changes can be reversed, but deleted data may be lost permanently.

## Step 1. Connect your phone

Install [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools) on your Mac, Windows or Linux computer. The commands below assume that `adb` is on your PATH. If you opened a terminal in the extracted folder instead, use `./adb` on macOS or Linux, or `.\adb.exe` in Windows PowerShell.

1. On the phone, open **Settings → About Phone → Version** and tap **Build Number** seven times. Some versions show the build number directly under About Phone.
2. Open **Settings → Additional Settings → Developer Options** and turn on **USB Debugging**.
3. Connect the unlocked phone with a USB data cable. In your computer’s terminal, run the following command.

```bash
adb devices
```

Approve the debugging prompt only for a computer you trust. Run the command again and check that your phone appears as `device`. If you see `unauthorized`, check the phone screen. Disconnect any other Android devices before continuing.

```bash
adb shell
```

A prompt like `RMX1825:/ $` means you’re in the Android shell. Run the remaining commands there, without typing the prompt or adding another `adb shell`.

```bash
am get-current-user
```

**Check the number before continuing.** The examples use `--user 0`, which targets the system user. If the result differs, stop and confirm which profile you intend to change. Avoid modifying a managed work profile.

## Step 2. Check what is installed

This read-only scan lists enabled packages that match the search terms. A match only identifies a candidate for review.

```bash
pm list packages -e --user 0 | grep -iE "heytap|nearme|opos|facebook|finshell|redteamobile|tencent|opera|coloros\.(assistant|browser|backup|video|compass|weather|game|music|market|theme|children|kids|securepay|criticallog|sauhelper|smartdrive)|oppo\.(market|music|criticallog|mimosiso)" | sort
```

For a shorter list, search for the feature you’re interested in.

```bash
pm list packages --user 0 | grep -iE "radio|weather|compass"
```

Check the exact package against **Settings → App management**. For example, to see whether the music player is a system package on this build, run this check.

```bash
pm list packages -s --user 0 | grep -Fx 'package:com.oppo.music'
```

If you get no match, skip the music example. You can check which commands your firmware supports with `pm help` and `cmd package help`.

## Step 3. Try one app first

For this example, assume you have identified `com.oppo.music` as the preinstalled music player and you use another player. Save any playlists you need. If Settings offers **Disable**, try that first. Otherwise, run this command.

```bash
pm disable-user --user 0 com.oppo.music
```

Restart the phone and test music playback, Bluetooth controls and ringtone selection. If anything breaks, reconnect to ADB and undo the change.

```bash
pm enable --user 0 com.oppo.music
```

You can leave an unused app disabled. If you specifically want to uninstall it for user 0, first confirm that the original system package is available and review the recovery steps below.

```bash
pm uninstall -k --user 0 com.oppo.music
```

`Success` means Android accepted the request. The `-k` flag asks Android to retain data and cache. It does not create a backup. Removing a preinstalled app for one user usually leaves its system copy in place, so the storage savings may be small.

## Package reference for the Realme 3

Use these names to look up individual apps on your phone. Before changing one, confirm its role and whether other features use it. The list includes services I would leave enabled.

### Media, utilities and roaming

- Music, video and FM radio — `com.oppo.music`, `com.coloros.video`, `com.android.fmradio`
- Recorder and manual — `com.coloros.soundrecorder`, `com.oppo.operationManual`
- Weather service and widget — `com.coloros.weather.service`, `com.coloros.widget.smallweather`. Removing either may break the home screen widget.
- Roaming — `com.redteamobile.roaming`, `com.redteamobile.roaming.deamon`. Check the spelling on your device and leave these alone if you rely on roaming services.
- Backup and restore — `com.coloros.backuprestore`, `com.coloros.backuprestore.remoteservice`. Keep both if you use local backups or phone migration.

### Facebook, HeyTap and related services

- Facebook components — `com.facebook.appmanager`, `com.facebook.services`, `com.facebook.system`
- HeyTap components — `com.heytap.colorfulengine`, `com.heytap.datamigration`, `com.heytap.habit.analysis`, `com.heytap.mcs`, `com.heytap.openid`, `com.heytap.usercenter`
- Other services — `com.nearme.atlas`, `com.oppo.criticallog`, `com.tencent.soter.soterserver`

A package name alone cannot tell you what data an app sends. Leave account, push notification, migration and authentication services enabled if you cannot verify their dependencies.

### Assistants, sharing and diagnostics

- Home screen and assistants — `com.coloros.assistantscreen`, `com.coloros.floatassistant`, `com.oppo.quicksearchbox`
- Device features — `com.coloros.childrenspace`, `com.coloros.smartdrive`, `com.coloros.focusmode`, `com.coloros.oshare`
- Context and translation — `com.coloros.translate.engine`, `com.coloros.sceneservice`, `com.coloros.deepthinker`
- Health and diagnostics — `com.coloros.healthcheck`, `com.coloros.healthservice`, `com.oppo.logkit`, `com.debug.loggerui`, `com.mediatek.gnssdebugreport`, `com.oppoex.afterservice`

I would leave vendor diagnostics and hardware services alone. If an assistant is distracting, look for a switch in Settings first.

### Google and Android apps

- Keep, Gmail and Calendar — `com.google.android.keep`, `com.google.android.gm`, `com.google.android.calendar`
- YouTube and YouTube Music — `com.google.android.youtube`, `com.google.android.apps.youtube.music`
- Maps, Chrome and Google Search — `com.google.android.apps.maps`, `com.android.chrome`, `com.google.android.googlequicksearchbox`
- Android Auto, AR and Digital Wellbeing — `com.google.android.projection.gearhead`, `com.google.ar.core`, `com.google.android.apps.wellbeing`
- Feedback and Android extras — `com.google.android.feedback`, `com.android.egg`
- Accessibility and bookmark providers — `com.google.android.marvin.talkback`, `com.android.bookmarkprovider`, `com.android.providers.partnerbookmarks`

Check that notes and calendar entries are synced before removing an app. Keep TalkBack and system providers enabled. On some Android versions Chrome handles embedded web content. Check the active WebView implementation before changing Chrome.

## Step 4. Handle locked apps

You might see this result when working with Game Center, Weather or Compass.

```text
Failure [DELETE_FAILED_INTERNAL_ERROR]
```

This message alone does not explain the failure. Check the package name, user ID and device restrictions. If the phone blocks a change, leave the package installed.

### Disable an optional app

On my Realme 3, disabling Compass worked. Check for `com.coloros.compass2` on your own build first.

```bash
pm disable-user --user 0 com.coloros.compass2
```

Weather and Game Space may appear as `com.coloros.weather2` and `com.coloros.gamespace`. Game Space and Game Center are separate packages. Check which one you actually want to change. If you have confirmed the package and no longer need the feature, use just the corresponding line.

- Weather — `pm disable-user --user 0 com.coloros.weather2`
- Game Space — `pm disable-user --user 0 com.coloros.gamespace`

### Suspend Game Center

If your firmware permits suspension, you can temporarily prevent Game Center from opening. The icon may appear greyed out.

```bash
pm suspend --user 0 com.nearme.gamecenter
```

If you only want to hide the icon, look under **Settings → Security or Privacy → App Lock → Hide Home Screen Icons**. The precise path depends on the launcher. Hiding an icon does not stop background work.

**Avoid clearing data just to hide an app.** `pm clear` deletes the app’s local data. Unsuspending the app cannot bring that data back. For background activity, use the app’s battery settings so you can review and reverse the restriction later.

### Advanced Game Center options

On builds that support AppOps, you can inspect the current background settings before making any changes. Record both results so you can restore them later.

```bash
cmd appops get --user 0 com.nearme.gamecenter RUN_IN_BACKGROUND
cmd appops get --user 0 com.nearme.gamecenter RUN_ANY_IN_BACKGROUND
```

If you understand the original settings and want to restrict background work, these are the individual controls. Restrictions can delay notifications and sync. Skip this step if the phone reports an unknown operation or denies permission.

- `cmd appops set --user 0 com.nearme.gamecenter RUN_IN_BACKGROUND ignore`
- `cmd appops set --user 0 com.nearme.gamecenter RUN_ANY_IN_BACKGROUND ignore`

To reverse each change, repeat that command with the recorded mode in place of `ignore`. Use `default` only for a setting that was originally at its default. Unsuspending an app does not reset these controls.

Some builds also expose `pm hide --user 0 com.nearme.gamecenter` and its inverse, `pm unhide --user 0 com.nearme.gamecenter`. These change package availability for the user. Use the launcher settings instead if you only want the icon out of sight.

## What to leave enabled

- **System and battery management** — `com.coloros.athena`, `com.coloros.oppoguardelf`, `com.oppo.oppopowermonitor`
- **Security and permissions** — `com.coloros.safecenter`, `com.coloros.securitypermission`, `com.coloros.securitykeyboard`, `com.coloros.securepay`
- **Updates** — `com.coloros.sauhelper`, `com.nearme.romupdate`
- **Startup and launcher** — `com.coloros.bootreg`, `com.coloros.activation`, `com.oppo.launcher`, `com.coloros.exsystemservice`, `com.coloros.exserviceui`
- **Hardware and core services** — MediaTek packages, Android providers, telephony, the active keyboard, Google Play services (`com.google.android.gms`), Google Services Framework (`com.google.android.gsf`) and the active WebView implementation.

## Undo a change

Match the recovery command to the action you took. Replace the example package with the exact name you recorded, and use the same user ID.

**If you uninstalled a preloaded app** and Android still has its package, try reinstalling it for that user.

```bash
cmd package install-existing --user 0 com.oppo.music
```

If the package was also disabled, enable it again. If Android reports an unknown package, you may need to reinstall it from its official store or contact Realme support. A reinstall cannot guarantee recovery of app data.

**If you disabled Compass**, enable it again.

```bash
pm enable --user 0 com.coloros.compass2
```

**If you suspended Game Center**, lift the suspension.

```bash
pm unsuspend --user 0 com.nearme.gamecenter
```

Finally, type `exit`, disconnect the USB cable and turn off USB debugging. If you borrowed the computer, revoke USB debugging authorizations in Developer Options.

For command details, see the [Android Debug Bridge reference](https://developer.android.com/tools/adb) and [Android’s guide to user IDs in ADB](https://source.android.com/docs/devices/admin/multi-user-testing).
