---
title: "How to find Maximum Product Subarray?"
date: "2023-07-07"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1916
status: "publish"
permalink: "/ios/dsa/array/how-to-find-maximum-product-subarray/"
---

[\[Question\]:](https://leetcode.com/problems/maximum-product-subarray/description/) Choose a nonempty stretch of neighboring entries in `nums` and multiply them together. Return the best product you can obtain. Assume it fits in a signed 32-bit integer.

```text
nums = [-3, 2, -4, 0, 5]
maximum product = 24
```

A negative running product can become the largest one when the next value is also negative.

```text
nums = [-3, 0, -4]
maximum product = 0
```

Here every stretch connecting the two negative numbers includes the zero.

```swift
// TC: O(N)
// SC: O(1)
func maxProductSubArray(_ arr: [Int]) ->Int {
    var prod1 = arr[0]
    var prod2 = arr[0]
    var result = arr[0]
    
    for i in 1..<arr.count {
        var temp = max(arr[i],max(prod1*arr[i], prod2*arr[i]))
        prod2 = min(arr[i], min(prod1*arr[i], prod2*arr[i]))
        prod1 = temp
        result = max(result, prod1)
    }
    
    return result
}
var inputMaxProductSubArray = [1,2,-3,0,-4,-5]
var outputMaxProductSubArray = maxProductSubArray(nums)
print("The maximum product subarray is: ", outputMaxProductSubArray)// 4
```
