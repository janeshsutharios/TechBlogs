---
title: "Change background color of view in SwiftUI"
date: "2022-09-16"
categories: ["iOS", "SwiftUI"]
tags: ["swiftui background color full screen", "swiftui change background color programmatically", "swiftui empty view with background color"]
wordpress_id: 1406
status: "publish"
permalink: "/ios/swiftui/change-background-color-of-view-in-swiftui/"
---

Here we can Use `ZStack` to set the background of the view. Basically `ZStack` adding up the elements Top on it. or we can say as on Z-Axis. Here we can use `Color.red` which is bit similar to emptyView hence all other items will be added on the **Z-Axis**

## 1. Background Color inside safeArea

![Change background color of view in SwiftUI](../../docs/assets/media/2022/09/change-background-color-swiftUI-1-1-1024x497.png)

```swift
struct ContentView: View {
    var body: some View {
        ZStack {
            Color.red
        }
    }
}
```

## 1. Background Color cover all screen

![Change background color of view in SwiftUI](../../docs/assets/media/2022/09/change-background-color-swiftUI-2-1-1024x510.png)

```swift
struct ContentView: View {
    var body: some View {
        ZStack {
            Color.red
                .ignoresSafeArea()
            Text("Thanks for Posting ")
            
        }
    }
}
```
