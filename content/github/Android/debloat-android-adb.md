# How to Debloat an Android Phone Using ADB Without Root

If your phone came with two music players and you only use one, you can often disable the spare one without rooting your phone. Start in **Settings → Apps**. If the app has a **Disable** or **Uninstall** button, that’s the simplest option.

When Settings gives you fewer choices, Android Debug Bridge (ADB) can help you inspect packages and manage them for one Android user. This guide works through one app at a time. The commands available to you depend on your Android version, device manufacturer and administrator policies.

> **Back up important data first.** Disabling the wrong package can break sign-in, calls or even startup. There is no universal list of safe packages to remove. If you cannot identify an app or explain what depends on it, leave it enabled.

## 1. Connect your phone to a computer

Download [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools) for macOS, Windows or Linux. Extract the folder and open a terminal there.

1. Find **Build number** in Settings, usually under **About phone** or **Software information**. Tap it seven times and enter your PIN if prompted.
2. Search Settings for **Developer options** and enable **USB debugging**.
3. Connect your unlocked phone with a USB data cable. Disconnect other Android devices and close any running emulators.
4. Check the connection from the computer.

```bash
adb devices
```

If your terminal cannot find `adb`, use `./adb` on macOS or Linux, or `.\adb.exe` in Windows PowerShell. Use that same prefix for the next command.

Approve the debugging prompt only on a computer you trust. Run the check again. You should see one serial number followed by `device`. If you see `unauthorized`, unlock the phone and check the prompt.

```bash
adb shell
```

The prompt now belongs to your phone. Run the rest of the commands in this same shell session.

## 2. Check which Android user is active

```bash
am get-current-user
```

On many phones this returns `0`. A secondary user can have another ID. Confirm you are using your own personal profile before proceeding. Leave managed devices and work profiles to their administrator.

The next command saves the current user ID so you can reuse it without hardcoding a number.

```bash
user_id=$(am get-current-user)
echo "$user_id"
```

Check that the number matches the previous result. If you reconnect, reboot or switch users, repeat this step and set the package name again.

## 3. Find the exact app package

Android uses package identifiers internally. Two phones can both have an app called Music but use completely different identifiers. Start with a read-only search for enabled apps.

```bash
pm list packages -e --user "$user_id" | grep -iE 'music|weather|radio|compass|video'
```

Change the search words to suit the app. If you get no results, list all enabled packages and look for the developer’s name.

```bash
pm list packages -e --user "$user_id" | sort
```

A result such as `package:com.example.music` has two parts. Ignore the `package:` prefix. Check the remaining identifier against the app’s details in Settings or the ID in its official store listing.

**Replace the fictional example below** with the exact identifier you verified. Keep the quotes.

```bash
pkg='com.example.music'
echo "$pkg"
pm list packages -s --user "$user_id" | grep -Fx "package:$pkg"
```

The last command checks for a system app. A match confirms its classification only. If it prints nothing, skip the system-app removal steps and manage the app through Settings instead.

## 4. Disable the app first

For an optional app you have identified, try disabling it for your profile.

```bash
pm disable-user --user "$user_id" "$pkg"
```

Check whether it now appears in the disabled list.

```bash
pm list packages -d --user "$user_id" | grep -Fx "package:$pkg"
```

Use the phone normally before changing anything else. For a music player, try opening an audio file, picking a ringtone and using Bluetooth playback controls. If a feature stops working, enable the app again.

```bash
pm enable --user "$user_id" "$pkg"
```

If disabling the app solves the problem, you can stop here. A disabled system app still occupies storage, but you can usually bring it back with one command.

## 5. Uninstall for one user if necessary

First save the package name and user ID somewhere outside the shell. Check that your Android build supports the recovery command described below.

```bash
cmd package help | grep install-existing
```

If that command is unavailable, stick with disabling. Otherwise, when you are ready to remove the preinstalled app from your profile, run this command.

```bash
pm uninstall -k --user "$user_id" "$pkg"
```

The `--user` option limits the change to the selected user. The `-k` flag asks Android to retain the app’s data and cache. It does not create a backup. The system copy usually remains on the phone, so you may recover very little storage.

## 6. Restore an app

If you uninstalled a preloaded app and Android still knows about its package, try registering it again for the same user. If you opened a new shell, set `user_id` and `pkg` again using your saved values.

```bash
cmd package install-existing --user "$user_id" "$pkg"
```

If the app was disabled too, enable it.

```bash
pm enable --user "$user_id" "$pkg"
```

Confirm that it appears in the enabled list, then open the app and check its data.

```bash
pm list packages -e --user "$user_id" | grep -Fx "package:$pkg"
```

If Android reports an unknown package, check the spelling and user ID. You may need to reinstall the app from its official store or ask the phone manufacturer for help. Reinstalling cannot guarantee recovery of deleted data.

## What if Android blocks a change?

Errors such as `DELETE_FAILED_INTERNAL_ERROR` or `SecurityException` can have several causes. Check your package name, selected user and the commands supported by `pm help`. If the system protects an app, leave it in place.

If the app is simply distracting, turn off its notifications or hide its launcher icon if your launcher supports that. For excessive battery use, check the app’s battery settings. Restricting background work can delay messages and sync.

Avoid using `pm clear` as a workaround. It deletes the app’s local data, including settings and potentially unsynced content.

## Apps to leave alone

- **Startup and navigation** — System UI, the active launcher, keyboard and setup components.
- **Calls and connectivity** — Phone, SIM, emergency calling, Bluetooth and network services.
- **Security and updates** — Permission management, package installation, authentication and system updates.
- **Shared services** — WebView, media and contacts providers, Google Play services where installed, and manufacturer hardware services.
- **Accessibility and recovery** — Screen readers, accessibility tools, backup and restore services you rely on.

## Finish the session

```bash
exit
```

Unplug the phone and turn off USB debugging. If you used a shared computer, revoke USB debugging authorizations in Developer options.

For more detail, see the [Android Debug Bridge command reference](https://developer.android.com/tools/adb) and [Android’s guide to user IDs in ADB](https://source.android.com/docs/devices/admin/multi-user-testing).
