---
title: "Find largest odd Number/Sequence in String"
date: "2023-07-15"
categories: ["String"]
tags: []
wordpress_id: 2016
status: "publish"
permalink: "/ios/dsa/string/find-largest-odd-number-sequence-in-string/"
---

[\[Question\]:](https://leetcode.com/problems/largest-odd-number-in-string/description/) Keep a contiguous run of digits from `num` that represents the largest possible odd number. Return the digits as a string, or `""` if every digit is even.

```text
num = "639820"    →    "639"
num = "284"       →    ""
```

The last odd digit in `639820` is `9`. Keeping every digit through that position gives the largest answer.

```swift
// TC: O(N)
// SC: O(N)
func largestOddNumber(_ num: String) -> String {
    if num.isEmpty { return "" }
    // #Approach #1: by iterating from last index Time limit exceed for large input
    var last = num.count - 1
    while last >= 0 {
        let currentChar = String(num[num.index(num.startIndex, offsetBy: last)])
        if Int(currentChar)! % 2 == 0 {
            last -= 1
        } else {// Re
            let range = num.startIndex...num.index(num.startIndex, offsetBy: last)
            return String(num[range])// return the all numbers from the odd index
        }
    }
    return ""
    
    // Approach #2 using clousers
    //    guard let i = num.lastIndex(where: { Int(String($0))! % 2 == 1 }) else { return "" }
    //      return String(num[...i])
}

let ipStr = "4324"
let opStr = largestOddNumber(ipStr)
print("op is ", opStr)//43
```
