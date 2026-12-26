---
title: "How to write a do while loop in swift ?"
date: "2022-12-23"
categories: ["iOS", "Swift"]
tags: ["How to create loop in swift"]
wordpress_id: 1622
status: "publish"
permalink: "/ios/swift/how-to-write-a-do-while-loop-in-swift/"
---

We can use repeat-while which is equivalent to do-while loop in swift. Here the single passthrough will happens first after that condition will be verified

```swift
var n = 5
repeat {
    n -= 1
    print("value of n-->", n)// prints 4 to -1
} while n >= 0;
```
