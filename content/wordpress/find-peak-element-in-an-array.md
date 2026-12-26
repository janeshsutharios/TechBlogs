---
title: "Find Peak Element in an Array"
date: "2023-07-09"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1954
status: "publish"
permalink: "/ios/dsa/binary-search/find-peak-element-in-an-array/"
---

[\[Question\]:](https://leetcode.com/problems/find-peak-element/description/) Find an index where the value stands above its immediate neighbors. Assume consecutive values differ and treat a missing neighbor at either end as smaller than every array value. Any peak is acceptable. Aim for a logarithmic search.

```text
nums = [3, 7, 5, 2]
index = 1
```

```text
nums = [9, 2, 6, 8]
valid indices = 0 or 3
```

```swift
// TC: O(log(N))
// SC: O(1)
func findPeakElement(_ nums: [Int]) -> Int {
    if nums.isEmpty  { return 0 }
    
    var left = 0
    var right = nums.count - 1
    
    while left < right {// from 0 to end of the array
        let mid = (left + right) / 2
        if nums[mid] < nums[mid + 1] { // 3 < 5
            left = mid + 1
        } else {
            right = mid
        }
    }
    
    return left
}
```
