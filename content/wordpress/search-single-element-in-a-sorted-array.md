---
title: "Search Single Element in a sorted array"
date: "2023-07-09"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1957
status: "publish"
permalink: "/ios/dsa/binary-search/search-single-element-in-a-sorted-array/"
---

[\[Question\]:](https://leetcode.com/problems/single-element-in-a-sorted-array/description/) Every value in this sorted array has a matching neighbor except one. Find the unpaired value in `O(log n)` time using only a constant amount of extra memory.

```text
nums = [2, 2, 5, 5, 7, 11, 11]
unpaired value = 7
```

Notice where the pairs start. Before `7`, the first member of each pair sits at an even index. After `7`, each pair starts at an odd index.

```swift
// Approach #1 using reduce
func singleNonDuplicate(_ nums: [Int]) -> Int {
    nums.reduce(0, ^)
}
// Approach #2
// TC: O(logN)
// SC: O(1)
func singleNonDup(_ nums: [Int]) ->Int {
    if nums.isEmpty { return -1 }
    var left = 0
    var right = nums.count - 1
    
    while left < right {
        var mid = (left + right)/2
        if (mid % 2 == 0 && nums[mid] == nums[mid + 1]) || (mid % 2 == 1 && nums[mid] == nums[mid - 1]) {
            // If mid is even & so dup will be next number
            // If mid is Odd & so dup will be prev number
            left = mid + 1
        } else {
            right = mid
        }
    }
    return nums[left]
}
let dupArray = [3,3,7,7,10,11,11]
let singleEl = singleNonDuplicate(dupArray)
print("singleEl is --- ", singleEl) //singleEl 10

let uniqueEl = singleNonDup(dupArray)
print("singleEl is --- ", uniqueEl) //singleEl 10
```
