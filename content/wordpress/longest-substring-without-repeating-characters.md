---
title: "How to find longest Substring Without Repeating Characters ?"
date: "2023-07-30"
categories: ["Array-Strings"]
tags: []
wordpress_id: 2117
status: "publish"
permalink: "/ios/dsa/array/longest-substring-without-repeating-characters/"
---

[\[Question\]:](https://leetcode.com/problems/longest-substring-without-repeating-characters/description/) Find the longest uninterrupted stretch of `s` in which each character occurs just once. Return the number of characters in that stretch. An empty string gives `0`.

```text
s = "abcabxy"
longest stretch = "cabxy"
length = 5
```

The second `a` and `b` move the start of the window forward. The `c` at index two can stay.

```swift
func lengthOfLongestSubstring(_ s: String) -> Int {
    var longest = 0, startIndex = 0
    var charMap: [Character: Int] = [:]
    for (index, char) in s.enumerated() {
        if let foundIndex = charMap[char] {
            startIndex = max(foundIndex + 1, startIndex)
        }
        longest = max(longest, index - startIndex + 1)
        charMap[char] = index
    }
    return longest
}

let longestSubStrInput = "abcabxy"
let outputOfLongest = lengthOfLongestSubstring(longestSubStrInput)
//print(" output of longest substring without repeating chars", outputOfLongest) // OP->5
```

![How to find longest Substring Without Repeating Characters ?](../../docs/assets/media/2023/07/LongestSubstring_array-1-1024x490.jpg)
