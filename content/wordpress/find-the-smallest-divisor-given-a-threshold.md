---
title: "Find the Smallest Divisor Given a Threshold"
date: "2023-07-11"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1974
status: "publish"
permalink: "/ios/dsa/binary-search/find-the-smallest-divisor-given-a-threshold/"
---

[\[Question\]](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/) Choose a positive whole number `d`. Divide each value in `nums` by `d`, round each quotient up separately, then add those rounded values. What is the first divisor that brings the total down to `threshold` or lower?

```text
nums = [4, 8, 13], threshold = 6
d = 4   →   1 + 2 + 4 = 7
d = 5   →   1 + 2 + 3 = 6
```

The answer is `5`. Every smaller divisor produces a total at least as large as the one for `4`.

```swift
// TC: O(N⋅log⁡M)
// SC: O(1)

// Return the sum of division results with 'divisor'.
func findDivisionSum(_ nums: [Int], _ divisor: Int) -> Int {
    var result: Int = 0
    for num in nums {
        result += Int(ceil(Double(num) / Double(divisor))) // Get Higher/ Ceil Value
    }
    return result
}

func smallestDivisor(_ nums: [Int], _ threshold: Int) -> Int {
    var low: Int = 1
    var high: Int = 0
    for num in nums {
        high = max(high, num)
    }
    
    // Iterate using binary search on all divisors.
    while low <= high {
        let mid: Int = (low + high) / 2
        let result: Int = findDivisionSum(nums, mid)
        // If current divisor does not exceed threshold,
        // then it can be our answer, but also try smaller divisors
        // thus change search space to left half.
        if result <= threshold {
            high = mid - 1
        }
        // Otherwise, we need a bigger divisor to reduce the result sum
        // thus change search space to right half.
        else {
            low = mid + 1
        }
    }
    return low
}

let ipArraySmallDivision = [1,2,5,9]
let divisiorThreshold = 6
let opDivisior = smallestDivisor(ipArraySmallDivision, divisiorThreshold)
print("opDivisior--- ", opDivisior) // 5
```
