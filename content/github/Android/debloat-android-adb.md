# How to Remove Bloatware from Android Using ADB Without Root

To remove bloatware from Android, start in **Settings → Apps**. Select a preinstalled app you don’t use and look for **Uninstall** or **Disable**. If neither option is available, Android Debug Bridge (ADB) can often disable or remove the app for your profile without root.

You’ll find [commands for Google, Facebook and Realme apps](#package-commands) below. Package names and available commands vary by phone and Android version.

> **Back up important data first.** Change one app at a time. Disabling the wrong service can break calls, sign-in or startup. Leave work profiles and managed phones to their administrator.

## Connect your phone

<details><summary>First time using ADB? Set up USB debugging</summary>

1. Download and extract [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools) on macOS, Windows or Linux.
2. On your phone, search Settings for **Build number**. Tap it seven times and enter your PIN if prompted.
3. Open **Developer options**, enable **USB debugging** and connect the unlocked phone with a USB data cable. Disconnect other Android devices and close any emulators.
4. Open a terminal in the extracted folder. If `adb` is unavailable on your PATH, use `./adb` on macOS or Linux, or `.\adb.exe` in Windows PowerShell.

</details>

Run this on your computer. Approve the debugging prompt only if you trust the computer. If you see `unauthorized`, unlock the phone, approve the connection and try again.

```bash
adb devices
```

Once a single phone appears with the status `device`, open its shell.

```bash
adb shell
```

## Check your Android user ID

Run these two lines inside the phone’s shell. The first saves the active user ID in `user_id`. The second prints it. Confirm that the number belongs to your personal profile. It’s often `0`, but other users can have different IDs.

```bash
user_id=$(am get-current-user)
echo "$user_id"
```

Repeat this step after reconnecting, restarting or switching users. If the result is blank or unexpected, stop here.

## Package commands

First, [set `user_id`](#check-your-android-user-id) in the current Android shell. Open a group, select an app and choose **Check package**. Click **Copy** and run the command in that shell.

A result like `package:com.google.android.youtube` confirms a system app is installed for this user. If nothing appears, use Settings to check the app before making changes. For an app you’ve already removed, see [how to restore it](#uninstall-or-restore-an-app).

Try **Disable** first and test the phone. If that solves the problem, you can leave the app disabled. Read the [recovery steps](#uninstall-or-restore-an-app) before using **Uninstall**.

<details><summary>Google apps and services · 12</summary>

Back up local files, photos and notes first. Removing Android Auto affects car displays. Some apps depend on Google Play Services for AR.

```bash YouTube
pm uninstall -k --user "$user_id" com.google.android.youtube
```

```bash YouTube Music
pm uninstall -k --user "$user_id" com.google.android.apps.youtube.music
```

```bash Google Maps
pm uninstall -k --user "$user_id" com.google.android.apps.maps
```

```bash Gmail
pm uninstall -k --user "$user_id" com.google.android.gm
```

```bash Google Drive
pm uninstall -k --user "$user_id" com.google.android.apps.docs
```

```bash Google Photos
pm uninstall -k --user "$user_id" com.google.android.apps.photos
```

```bash Google Keep
pm uninstall -k --user "$user_id" com.google.android.keep
```

```bash Google Calendar
pm uninstall -k --user "$user_id" com.google.android.calendar
```

```bash Android Auto
pm uninstall -k --user "$user_id" com.google.android.projection.gearhead
```

```bash Google Play Services for AR
pm uninstall -k --user "$user_id" com.google.ar.core
```

```bash Google Feedback
pm uninstall -k --user "$user_id" com.google.android.feedback
```

```bash Digital Wellbeing
pm uninstall -k --user "$user_id" com.google.android.apps.wellbeing
```

</details>

<details><summary>Chrome and Google Search · 2</summary>

If Chrome is your only browser or supplies WebView, keep it enabled. You can check **Developer options → WebView implementation** on supported devices. The Google app can power voice search, Assistant and home screen widgets.

```bash Chrome
pm uninstall -k --user "$user_id" com.android.chrome
```

```bash Google Search and Assistant
pm uninstall -k --user "$user_id" com.google.android.googlequicksearchbox
```

</details>

<details><summary>Facebook and Meta · 4</summary>

The Facebook app and its preinstalled helpers have different package names. The helpers may manage app installation and updates. Change one at a time and check the Meta apps you still use.

```bash Facebook
pm uninstall -k --user "$user_id" com.facebook.katana
```

```bash Facebook App Manager
pm uninstall -k --user "$user_id" com.facebook.appmanager
```

```bash Facebook Services
pm uninstall -k --user "$user_id" com.facebook.services
```

```bash Facebook System
pm uninstall -k --user "$user_id" com.facebook.system
```

</details>

<details><summary>Realme and ColorOS utilities · 7</summary>

These names vary by phone and firmware. Export saved recordings before removing Sound Recorder. Weather widgets may stop working if you remove their service.

```bash Music
pm uninstall -k --user "$user_id" com.oppo.music
```

```bash Video
pm uninstall -k --user "$user_id" com.coloros.video
```

```bash FM Radio
pm uninstall -k --user "$user_id" com.android.fmradio
```

```bash Sound Recorder
pm uninstall -k --user "$user_id" com.coloros.soundrecorder
```

```bash User manual
pm uninstall -k --user "$user_id" com.oppo.operationManual
```

```bash Weather widget
pm uninstall -k --user "$user_id" com.coloros.widget.smallweather
```

```bash Weather service
pm uninstall -k --user "$user_id" com.coloros.weather.service
```

</details>

<details><summary>Realme assistants and sharing · 9</summary>

Check which home screen gestures, search features and sharing shortcuts you use. Keep any assistant you rely on for accessibility or driving. Start with Disable and test the feature.

```bash Assistant screen
pm disable-user --user "$user_id" com.coloros.assistantscreen
```

```bash Quick Search
pm disable-user --user "$user_id" com.oppo.quicksearchbox
```

```bash Floating assistant
pm disable-user --user "$user_id" com.coloros.floatassistant
```

```bash Smart Driving
pm disable-user --user "$user_id" com.coloros.smartdrive
```

```bash Focus Mode
pm disable-user --user "$user_id" com.coloros.focusmode
```

```bash OPPO Share
pm disable-user --user "$user_id" com.coloros.oshare
```

```bash Translation engine
pm disable-user --user "$user_id" com.coloros.translate.engine
```

```bash Context service
pm disable-user --user "$user_id" com.coloros.sceneservice
```

```bash DeepThinker
pm disable-user --user "$user_id" com.coloros.deepthinker
```

</details>

<details><summary>Realme Compass, Weather and games · 4</summary>

Game Space and Game Center are separate apps. If the phone refuses to disable an app, leave the package in place.

```bash Compass
pm disable-user --user "$user_id" com.coloros.compass2
```

```bash Weather
pm disable-user --user "$user_id" com.coloros.weather2
```

```bash Game Space
pm disable-user --user "$user_id" com.coloros.gamespace
```

```bash Game Center
pm disable-user --user "$user_id" com.nearme.gamecenter
```

</details>

<details><summary>Find other apps by package name</summary>

List enabled packages on this profile. Replace the search terms with part of the developer or app name.

```bash
pm list packages -e --user "$user_id" | grep -iE 'google|facebook|heytap|nearme|coloros|oppo|redteamobile'
```

For the full list, omit the search filter.

```bash
pm list packages --user "$user_id" | sort
```

Match the identifier after `package:` with the app’s details in Settings or its official store listing. A familiar name alone does not establish that an app is safe to remove.

</details>

## What to leave enabled

Keep your launcher, keyboard, System UI, phone and SIM services, accessibility tools, active WebView, security components, updates and backups. The lists below identify packages you might encounter. Treat them as references, especially when a device shares services across apps.

<details><summary>Google and Android system components</summary>

- **Google Play services and Google Services Framework** — `com.google.android.gms`, `com.google.android.gsf`
- **TalkBack and Android Accessibility Suite** — `com.google.android.marvin.talkback`
- **Bookmark providers** — `com.android.bookmarkprovider`, `com.android.providers.partnerbookmarks`
- **Android Easter egg** — `com.android.egg`. Removing it is unlikely to free meaningful space.

</details>

<details><summary>Realme, ColorOS and HeyTap services</summary>

These identifiers come from specific firmware builds. If you cannot confirm a service’s role, leave it alone.

- **Backup and migration** — `com.coloros.backuprestore`, `com.coloros.backuprestore.remoteservice`, `com.heytap.datamigration`
- **Account and notification services** — `com.heytap.usercenter`, `com.heytap.mcs`, `com.heytap.openid`
- **Other vendor services** — `com.heytap.colorfulengine`, `com.heytap.habit.analysis`, `com.nearme.atlas`
- **Roaming** — `com.redteamobile.roaming`, `com.redteamobile.roaming.deamon`
- **Security, payments and parental controls** — `com.coloros.safecenter`, `com.coloros.securitypermission`, `com.coloros.securitykeyboard`, `com.coloros.securepay`, `com.tencent.soter.soterserver`, `com.coloros.childrenspace`
- **Startup and launcher** — `com.oppo.launcher`, `com.coloros.activation`, `com.coloros.bootreg`, `com.coloros.exsystemservice`, `com.coloros.exserviceui`
- **System and power management** — `com.coloros.athena`, `com.coloros.oppoguardelf`, `com.oppo.oppopowermonitor`
- **Updates** — `com.coloros.sauhelper`, `com.nearme.romupdate`
- **Diagnostics and support** — `com.coloros.healthcheck`, `com.coloros.healthservice`, `com.oppo.criticallog`, `com.oppo.logkit`, `com.debug.loggerui`, `com.mediatek.gnssdebugreport`, `com.oppoex.afterservice`

</details>

## Uninstall or restore an app

Before uninstalling, save the exact package name and user ID. Check that your phone supports reinstalling an existing package.

```bash
cmd package help | grep install-existing
```

If you don’t see `install-existing` in the output, stick with disabling. **Uninstall** uses `--user` to limit removal to your profile. The `-k` flag asks Android to keep data and cache. You still need a backup. The original system copy usually stays on the device, so you may recover little storage.

To undo a change, return to [Package commands](#package-commands) and select the same app. Choose **Enable** for a disabled app or **Restore** for a preinstalled app you uninstalled. If the restored app is still disabled, run **Enable** too.

<details><summary>Example walkthrough with YouTube</summary>

First check for a preinstalled copy. Continue only if the exact package appears.

```bash
pm list packages -s --user "$user_id" | grep -Fx 'package:com.google.android.youtube'
```

To try disabling YouTube, run this command.

```bash
pm disable-user --user "$user_id" com.google.android.youtube
```

Open a video link and check how your phone handles it. To bring the app back after disabling it, run this command.

```bash
pm enable --user "$user_id" com.google.android.youtube
```

If you previously uninstalled YouTube for this user, try restoring the existing system copy before enabling it.

```bash
cmd package install-existing --user "$user_id" com.google.android.youtube
```

</details>

<details><summary>What if a command fails?</summary>

- **Unknown package** — Recheck the package name and user ID. If the system copy is gone, you may need the official app store or manufacturer support. Reinstalling may not recover deleted data.
- **DELETE_FAILED_INTERNAL_ERROR or SecurityException** — Check `pm help` for supported options. If your device protects the app, leave it installed. You can often turn off notifications instead.
- **Missing user ID** — Run the user ID step again in the current Android shell. Never drop the `--user` option to work around an error.

Avoid `pm clear` as a workaround. It deletes the app’s local data, including potentially unsynced files and settings.

</details>

When you’re done, type `exit`, disconnect the cable and turn off USB debugging. Revoke debugging authorizations if you used a shared computer.

[Android Debug Bridge reference](https://developer.android.com/tools/adb) · [How Android handles user IDs](https://source.android.com/docs/devices/admin/multi-user-testing)
