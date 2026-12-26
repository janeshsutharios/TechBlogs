---
title: "How to make Multiline TextField in iOS SwiftUI"
date: "2022-09-14"
categories: ["iOS", "SwiftUI"]
tags: ["resizable text field swiftui", "swiftui text editor line limit", "swiftui textfield axis", "textfield multiline"]
wordpress_id: 1388
status: "publish"
permalink: "/ios/swiftui/how-to-make-multiline-textfield-in-ios-swiftui/"
---

## `iOS 16`

![How to make Multiline TextField in iOS SwiftUI](../../docs/assets/media/2022/09/MultilineTextField-swiftUI-iOS.png)

You can use `.lineLimit(5, reservesSpace: true)` where first argument denotes the lines required & `reservesSpace` means do you need default space for `n` lines. If you make it false by default single line space will be shown.  
Just Like A `UITextField` in `UIKit` it works as a multiline text entry in iOS application.

```swift
struct ContentView: View {
    @State var inputText: String = ""
    var body: some View {
        VStack {
            Spacer()
            TextField("Please type your comments here", text: $inputText, axis: .vertical)
                .textFieldStyle(.roundedBorder)
                .lineLimit(5, reservesSpace: true)
                .padding()
            Spacer()
        }
    }
}
```
