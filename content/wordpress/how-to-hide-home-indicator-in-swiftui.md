---
title: "How to Hide Home Indicator In SwiftUI ?"
date: "2022-09-13"
categories: ["iOS", "SwiftUI"]
tags: ["hide home button iphone", "hide home indicator swiftui", "ios home indicator", "prefershomeindicatorautohidden"]
wordpress_id: 1379
status: "publish"
permalink: "/ios/swiftui/how-to-hide-home-indicator-in-swiftui/"
---

## iOS 16 Solution

![How to Hide Home Indicator In SwiftUI ?](../../docs/assets/media/2022/09/Hide-Home-Indicator-SwiftUI.png)

To Hide Bottom home indicator line on SwiftUI use  `.persistentSystemOverlays(.hidden)`. It also support animation. First it will show dark & turns to light gray with animation.

```swift
struct ContentView: View {
    var body: some View {
        Text("iPhone Home Indicator is Hidden👇🏽")
            .persistentSystemOverlays(.hidden)
    }
}
```
