---
title: "Draw Recursion Stack"
date: "2023-01-21"
categories: ["Recursion"]
tags: ["Recursion examples in swift", "recursion in swift"]
wordpress_id: 1745
status: "publish"
permalink: "/ios/dsa/recursion/draw-recursion-stack/"
---

[Question]: Prepare recursion stack for multilevel recursion.

```swift
func test(_ curr: Int) {
    //print("fuction-->", curr)
    if curr < 2 {
        print("first", curr)
        test(curr+1)
        print("second", curr)
        test(curr+1)
        print("Final---------> ", curr)
    }
}
test(0)
// This Prints --->
first 0
first 1
second 1
Final--------->  1
second 0
first 1
second 1
Final--------->  1
Final--------->  0
```

![Draw Recursion Stack](../../docs/assets/media/2023/01/recursion-stack-1024x765.jpg)
