---
title: "How to log a method's execution time in Xcode ?"
date: "2022-11-26"
categories: ["iOS", "Swift"]
tags: ["cfabsolutetimegetcurrent", "swift measure execution time"]
wordpress_id: 1592
status: "publish"
permalink: "/ios/swift/how-to-log-a-methods-execution-time-in-xcode/"
---

We often required to calculate how much time xcode required for execute certain chunk of code. Fortunately there is a workaround which might be used is **`CFAbsoluteTimeGetCurrent()`**Here i have used Big O(n^2) Time complexity you can change values & test it over xcode.

```swift
let startTime = CFAbsoluteTimeGetCurrent()
// run your work
func tempFunction(_ s: String) -> String {
    for _ in 0..<999 {
        for _ in 0..<9999 {}
    }
    return "Got it"
}
print(tempFunction("123"))
let diffrence = CFAbsoluteTimeGetCurrent() - startTime
print("It required \(diffrence) seconds") // 4.7849119901657104
```
