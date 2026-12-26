---
title: "Find Kth Missing Positive Number"
date: "2023-07-11"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1978
status: "publish"
permalink: "/ios/dsa/binary-search/find-kth-missing-positive-number/"
---

[\[Question\]:](https://leetcode.com/problems/kth-missing-positive-number/description/) Read the sorted, distinct values of `arr` alongside the counting numbers `1, 2, 3, …`. Each skipped positive number advances a separate counter. Which missing number brings that counter to `k`?

```text
arr = [1, 3, 6, 8], k = 3
missing values begin with 2, 4, 5, 7
answer = 5
```

```text
arr = [1, 2, 3], k = 2
answer = 5
```

The second example runs past the end of the array before the first gap.

```swift
// TC: O(Nlog(N))
// SC: O(1)
func findKthPositive(_ arr: [Int], _ k: Int) -> Int {
    var left = 0
    var right = arr.count - 1
    while left <= right {
        let mid = left + (right-left)/2
        if arr[mid] - mid - 1 < k {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }
    return left + k
}
```
