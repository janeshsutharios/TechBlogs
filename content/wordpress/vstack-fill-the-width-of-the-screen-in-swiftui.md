---
title: "VStack fill the width of the screen in SwiftUI"
date: "2022-09-16"
categories: ["iOS", "SwiftUI"]
tags: ["swiftui vstack full width", "VStack items placement."]
wordpress_id: 1415
status: "publish"
permalink: "/ios/swiftui/vstack-fill-the-width-of-the-screen-in-swiftui/"
---

Generally when we use VStack with few views we observed that there is some empty place left over we will see two possible ways-

## 1. By using frame

```swift
struct ContentView: View {
    var body: some View {
        VStack {
            Text("Nice Post")
            Text("Comment below")
        }
        .frame(
            maxWidth: .infinity,
            maxHeight: .infinity,
            alignment: .topLeading
        )
        .background(Color.red)
    }
}
```

## 2. Use GeometryReader with frames

`GeometryReader` returns a flexible preferred size to its parent layout hence by using arguments geoArgs we can set frame -

```swift
struct ContentView : View {
    var body: some View {
        GeometryReader { geoArgs in
            VStack {
                Text("Nice Post")
                Text("Comment below")
            }
            .frame(
                width: geoArgs.size.width,
                height: geoArgs.size.height,
                alignment: .topLeading
            )
        }
        .background(Color.red)
    }
}
```
