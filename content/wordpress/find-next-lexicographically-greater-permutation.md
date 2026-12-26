---
title: "Find next lexicographically greater permutation"
date: "2023-07-01"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1866
status: "publish"
permalink: "/ios/dsa/array/find-next-lexicographically-greater-permutation/"
---

[\[Question\]:](https://leetcode.com/problems/next-permutation/description/) Treat the numbers as a sequence to be read from left to right. Rearrange them in place to get the very next sequence in dictionary order. If the current sequence is already last, wrap back to the smallest one.

For `[2, 6, 4]`, the next arrangement is `[4, 2, 6]`. Starting instead at `[6, 4, 2]` brings you back to `[2, 4, 6]`.

```swift
// TC: O(2N)
// SC: O(1)

func nextPermutation(_ nums: inout [Int]) {
    let arrayCount = nums.count
    var lhs = -1, rhs = -1, idx = arrayCount - 2
    while idx >= 0 {
        if nums[idx] < nums[idx + 1] { lhs = idx; break }
        idx -= 1
    }
    if lhs == -1 { nums = nums.reversed(); return }
    
    idx = arrayCount - 1
    while idx > lhs {
        rhs = idx
        if nums[idx] > nums[lhs] { break }
        idx -= 1
    }
    nums.swapAt(lhs, rhs)
    nums.replaceSubrange(lhs + 1..<arrayCount, with: nums[lhs + 1...arrayCount - 1].reversed())
}
var permutationArr = [1,2,3];
nextPermutation( &permutationArr);
print("The next permutation is: ", permutationArr )// 1,3,2
```
