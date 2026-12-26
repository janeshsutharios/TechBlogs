---
title: "How to reverse String in swift?"
date: "2022-11-02"
categories: ["Array-Strings", "DSA"]
tags: ["Array Reverse", "DSA Swift", "Swift Algorithm"]
wordpress_id: 1506
status: "publish"
permalink: "/ios/dsa/how-to-reverse-string-in-swift/"
---

[ [Question](https://leetcode.com/problems/reverse-string/) ] Turn the contents of a Swift character array around in place, using constant extra space. The last character becomes the first, and an odd-length array keeps its middle character where it is.

For `["C", "A", "R"]`, exchanging the two ends gives `["R", "A", "C"]`.

```swift
func makeReverseArray(_ s: inout [Character]) {
    for i in 0..<s.count/2 {
        //s.swapAt(s.count - i - 1, i) // by using Apple's predefined function.
        (s[i],s[s.count - i - 1])  = (s[s.count - i - 1],s[i])
    }
}

var charsInput:[Character] = ["C","A", "R"]
makeReverseArray(&charsInput)
print("output-->", charsInput) // Prints ["R", "A", "C"]
```

So here we have used one for loop which iterates half of array & swapping last with first
