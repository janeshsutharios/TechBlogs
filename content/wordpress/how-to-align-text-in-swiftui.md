---
title: "How to align Text in SwiftUI?"
date: "2022-09-16"
categories: ["iOS", "SwiftUI"]
tags: ["swiftui multiline text alignment", "swiftui text alignment in vstack", "swiftui text alignment left"]
wordpress_id: 1402
status: "publish"
permalink: "/ios/swiftui/how-to-align-text-in-swiftui/"
---

![How to align Text in SwiftUI?](../../docs/assets/media/2022/09/Text-Alignment-SwiftUI.png)

To align Text in iOS Application with `.leading .trailing .center` of `Text` use `.multilineTextAlignment(.`

```swift
struct ContentView: View {
    var body: some View {
        Text("A demo long text A demo long textA demo long textA demo long textA demo long textA demo long textA demo long textA demo long textA demo long textA demo long textA demo long text")
            .multilineTextAlignment(.leading)
            .padding(25)
    }
}
```
