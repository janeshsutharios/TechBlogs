---
title: "Check if string is rotated"
date: "2023-07-16"
categories: ["String"]
tags: []
wordpress_id: 2018
status: "publish"
permalink: "/ios/dsa/string/check-if-string-is-rotated/"
---

[Question]: Given two strings `s` and `goal`, return `true` *if and only if* `s` *can become* `goal` *after some number of **shifts** on* `s`.

A **shift** on `s` consists of moving the leftmost character of `s` to the rightmost position.

For example, if `s = "abcde"`, then it will be `"bcdea"` after one shift.

```text
Input: s = "abcde", goal = "abced"
Output: false
```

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
