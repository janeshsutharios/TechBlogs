---
title: "How to get the Power of Integer in Swift"
date: "2022-10-06"
categories: ["iOS", "Swift", "SwiftUI"]
tags: ["pow swift example", "swift cannot find pow in scope", "swift math functions", "swift pow integer"]
wordpress_id: 1455
status: "publish"
permalink: "/ios/swiftui/how-to-get-the-power-of-integer-in-swift/"
---

In Swift we can use `pow(::)` for making power of any number. For Example if we need 2 power 3 -

```swift
import Foundation 

let a = 2.0
let b = 3.0
let output = pow(a,b)// prints 8
```

Further you can also typeCaste to `Int` as  `let output = Int(pow(a,b))// prints 8`  
Remember to add `import Foundation` for get rid of compile time error.
