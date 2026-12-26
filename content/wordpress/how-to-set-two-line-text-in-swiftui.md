---
title: "How to set two line text in SwiftUI ?"
date: "2022-11-09"
categories: ["iOS", "SwiftUI"]
tags: ["Set two lines text in swiftUI"]
wordpress_id: 1511
status: "publish"
permalink: "/ios/swiftui/how-to-set-two-line-text-in-swiftui/"
---

For setting up n number of lines of Text in swiftUI we can use [.lineLimit](https://developer.apple.com/documentation/swiftui/text/linelimit%28_:%29-shpb) (.. function which takes arguments as number of lines.

## #For iOS 15 & Below :

we have to set `.fixedSize(horizontal: false, vertical: true)` &  `.lineLimit(2)`

```swift
Text("A two lines TextABCDEFGHIJKLMNOPQRSTUVWXYZ 1234567890 All alphabates")
    .fixedSize(horizontal: false, vertical: true)
    .lineLimit(2)
```

## # For iOS 16 onwards

```swift
Text("A two lines TextABCDEFGHIJKLMNOPQRSTUVWXYZ 1234567890 All alphabates")     
  .lineLimit(2, reservesSpace: true)
```
