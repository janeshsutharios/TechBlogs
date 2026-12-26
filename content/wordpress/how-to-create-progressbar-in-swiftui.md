---
title: "How to Create ProgressBar in swiftUI ?"
date: "2022-09-14"
categories: ["iOS", "SwiftUI"]
tags: ["circular progress in iOS", "gauge view ios swift", "swiftui gauge view", "swiftui progress bar", "swiftui speedometer"]
wordpress_id: 1393
status: "publish"
permalink: "/ios/swiftui/how-to-create-progressbar-in-swiftui/"
---

In this article we will discuss about creating Gauge or Progress bar in iOS Application by using `Gauge(`  
1. Making Horizontal progressBar  
2. Creating Circular progressBar

## 1. Making Horizontal progressBar

![How to Create ProgressBar in swiftUI ?](../../docs/assets/media/2022/09/SwiftUI-Horizontal-progressBar.png)

We will create a simple progress bar where `currentProgress` shows fraction completion of the bar

```swift
struct ContentView: View {
    @State private var currentProgress = 0.8
    var body: some View {
        Gauge(value: currentProgress) {
            Text("Progress")
        }
        .padding()
    }
}
```

![How to Create ProgressBar in swiftUI ?](../../docs/assets/media/2022/09/progress-bar-2-swiftui.png)

For adding min max values use `currentValueLabel` `minimumValueLabel maximumValueLabel`

```swift
struct ContentView: View {
    @State private var currentProgress = 20.0
    private let startValue = 0.0
    private let endValue = 100.0
    var body: some View {
        Gauge(value: currentProgress, in: startValue...endValue) {
            Text("Progress")
        }
    currentValueLabel: {
        Text(currentProgress.formatted())
    } minimumValueLabel: {
        Text(startValue.formatted())
    } maximumValueLabel: {
        Text(endValue.formatted())
    }
    .padding()
    }
}
```

## 2. Creating Circular progressBar

![How to Create ProgressBar in swiftUI ?](../../docs/assets/media/2022/09/circular-progressbar-SwiftUI-1.png)

Use `.gaugeStyle(.accessoryCircularCapacity)` & Optionally you can use `.scaleEffect(3)` to increase the circle.

```swift
struct ContentView: View {
    @State private var currentProgress = 0.5
    var body: some View {
        Gauge(value: currentProgress) {
            //Text("Downloading..")
        } currentValueLabel: {
            Text(currentProgress.formatted(.percent))
        }
        .gaugeStyle(.accessoryCircularCapacity)
        .tint(.red)
        .scaleEffect(3)// Optional for Extra size of Gauge
        .padding()
    }
}
```

Reference - [https://developer.apple.com/documentation/swiftui/gauge](https://developer.apple.com/documentation/swiftui/gauge)
