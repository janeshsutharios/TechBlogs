---
title: "Subarray Sum Equals K"
date: "2023-07-19"
categories: ["Array-Strings"]
tags: []
wordpress_id: 2046
status: "publish"
permalink: "/ios/dsa/array/subarray-sum-equals-k/"
---

[\[Question\]:](https://leetcode.com/problems/subarray-sum-equals-k/description/) How many nonempty, contiguous slices of `nums` add up to `k`? Count different start and end positions separately, even if two slices have the same values.

```text
nums = [2, 1, 2, 1], k = 3
count = 3
```

```text
nums = [3, -3, 3], k = 3
count = 3
```

In the second array, both individual threes qualify, as does the entire array.

```swift
// TC: O(n)
// SC: O(n)
func subarraySumK(_ arr: [Int], _ k: Int) ->Int {
    var result = 0, sum = 0
    var dict: [Int:Int] = [:]
    dict[0] = 1
    for num in arr {
        sum += num
        if let val = dict[sum - k] {
            result += val
        }
        dict[sum, default: 0] += 1// Storing the previous sum value which can be added to result.
    }
    return result
}

let subArr = [1,0,2,3]
let kSum = 3
let opKsum = subarraySumK(subArr, kSum)
print(" subArr with k sum is-->", opKsum)// 2 (1,2 & 3)
```

![Subarray Sum Equals K](../../docs/assets/media/2023/07/SubArray-sum-equalsK-1024x684.jpg)
