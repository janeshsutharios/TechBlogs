---
title: "Two Sum Problem"
date: "2023-06-29"
categories: ["Array-Strings"]
tags: ["two-sum"]
wordpress_id: 1821
status: "publish"
permalink: "/ios/dsa/array/two-sum-problem/"
---

[\[Question\] :](https://leetcode.com/problems/two-sum/) Locate two different positions in `nums` whose values sum to `target`. Return the pair of indices. For `[8, 3, 11, 5]` and target `13`, the answer in the original array is `[0, 3]`.

The first approach below sorts the array in place and reports positions in that sorted array. Use the dictionary approach when the caller needs the original indices.

## Approach #1 : Using Two pointers: -

Step 1: First sort array then  
Step 2: If arr[left] + arr[right] &gt; sum, we will decrement the right pointer.  
Step 3: If arr[left] + arr[right] &lt; sum, we will increment the left pointer.  
Step 4: if arr[left] + arr[right] == sum, we will return the result.

```swift
// TC: O(N)
// SC: O(1)
func twoSum(arr: inout [Int], target: Int) ->[Int] {
    arr.sort()
    var left = 0
    var right = arr.count - 1
    while (left < right) {
        let sum = arr[left] + arr[right]
        if (sum == target) {
            return [left, right]
        } else if sum < target {
            left+=1
        } else {
            right-=1
        }
    }
    return []
}

var twoSumArr = [2, 6, 5, 8, 11]
let target = 14
let ans = twoSum(arr: &twoSumArr, target: target)
print("two sum index found-->", ans, twoSumArr[ans[0]], twoSumArr[ans[1]])
```

## Approach#2 : Using Map/Dictionary

Since dictionary contains Unique keys we are storing elements to dictionary & when target-element is sum we are returning index.

```swift
func twoSum(_ nums: [Int], _ target: Int) -> [Int] {
    var dictionary = [Int:Int]()
   for (i, n) in nums.enumerated() {
       if let last = dictionary[target - n] {
           return [last, i]
       }
       dictionary[n] = i
   }
   return []
}
```
