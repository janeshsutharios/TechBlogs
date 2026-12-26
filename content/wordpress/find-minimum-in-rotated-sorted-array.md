---
title: "Find Minimum in Rotated Sorted Array"
date: "2023-07-09"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1950
status: "publish"
permalink: "/ios/dsa/binary-search/find-minimum-in-rotated-sorted-array/"
---

[\[Question\]:](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/description/) Find the smallest value in `nums` without scanning every entry. The values are distinct and originally ran from low to high. A rotation moves a suffix to the front, so the minimum may be at the start or at the break between two increasing runs. Aim for `O(log n)` time.

```text
nums = [18, 23, 4, 9, 12]
minimum = 4
```

The drop from `23` to `4` marks the break. If the array is still in order, its first value is the answer.

```swift
// TC: O(log(N))
// SC: O(1)
func findMin(_ nums: [Int]) ->Int {
    
    var low = 0
    var high = nums.count - 1
    var ans = Int.max
    while low <= high {
        let mid = (low + high) / 2
        //search space is already sorted
        //then arr[low] will always be
        //the minimum in that search space:
        if nums[low] <= nums[high] {
            ans = min(ans, nums[low])
            break
        }
        
        // If left part is sorted:
        if nums[low] <= nums[mid] {
            // Keep the minimum:
            ans = min(ans, nums[low])

            // Eliminate left half:
            low = mid + 1
        } else { // If right part is sorted:
            // Keep the minimum:
            ans = min(ans, nums[mid])

            // Eliminate right half:
            high = mid - 1
        }
    }
    return ans
}

let rotArrayInput = [4, 5, 6, 7, 0, 1, 2, 3]
let rotArrayOutput = findMin(rotArrayInput)
print("The minimum element is: ", rotArrayOutput)// 0
```
