---
title: "How to Remove all occurrence of certain number ?"
date: "2023-08-05"
categories: ["Array-Strings"]
tags: []
wordpress_id: 2138
status: "publish"
permalink: "/ios/dsa/array/how-to-remove-all-occurrence-of-certain-number/"
---

[\[Question\]:](https://leetcode.com/problems/remove-element/description/) Remove every copy of `k` from `nums` with an [**in-place**](https://en.wikipedia.org/wiki/In-place_algorithm) update. Move the values you keep to the front and return their count. Their order is flexible, and callers will ignore everything past the new length.

For `[8, 2, 8, 5, 8]` with `k = 8`, return `2`. The first two slots can now hold `2` and `5`.

## Approach:

We can declare a variable which holds index initial it's 0 now move elements which are not matched with k

```swift
// TC: O(n)
// SC: O(1)
func removeElement(_ nums: inout [Int], _ val: Int) -> Int {
    var count = 0
    for i in 0..<nums.count where nums[i] != val {
        nums[count] = nums[i]
        count+=1
    }
    return count
}
var arrOcc = [0,1,2,2,3,0,4,2]
removeElement(&arrOcc, 2)
//print("Output after removal --", arrOcc)//[0, 1, 3, 0, 4, 0, 4, 2]
```
