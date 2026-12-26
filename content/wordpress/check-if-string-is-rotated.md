---
title: "Check if string is rotated"
date: "2023-07-16"
categories: ["String"]
tags: []
wordpress_id: 2018
status: "publish"
permalink: "/ios/dsa/string/check-if-string-is-rotated/"
---

Imagine cutting `s` in two and moving the first piece behind the second. Can any cut produce `goal`? Leaving the string unchanged also counts.

```text
s = "swift"
goal = "iftsw"    →    true
goal = "ifstw"    →    false
```

Cutting after `sw` gives `ift` followed by `sw`. A rotation keeps the characters in their original circular order.

```swift
// TC: O(N)
// SC: O(1)
func rotateString(_ s: String, _ goal: String) -> Bool {
    return s == goal || s.count == goal.count && (s+s).contains(goal)
}

let ipStringRot1 = "abcde"
let ipStringRot2 = "cdeab"

let opStringRot = rotateString(ipStringRot1, ipStringRot2)
print("op is-- ", opStringRot)// true
```
