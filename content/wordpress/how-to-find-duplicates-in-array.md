---
title: "How to find duplicates in Array?"
date: "2022-11-12"
categories: ["Array-Strings", "DSA"]
tags: ["Find array duplicates in swift"]
wordpress_id: 1513
status: "publish"
permalink: "/ios/dsa/how-to-find-duplicates-in-array/"
---

[ [Question](https://leetcode.com/problems/contains-duplicate/) ] In a given array return true if array have duplicate elements . For example 1 :[1,2,3,1] = True example 1 :[1,2,3,] = False

```swift
class Solution {
    // Time Complexity o(n)
    // Space Complexity o(1) 
    func containsDuplicate(_ nums: [Int]) -> Bool {
        var dict: [Int: Int] = [:]
        for value in nums {
            if dict[value] == nil {
                dict[value] = 0
            } else {
                return true
            }
        }
        return false
    }
}
```

So here we have used Dictionary which is Hashable which contains only unique keys hence we can find duplicates elements in swift.
