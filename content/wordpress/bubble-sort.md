---
title: "Bubble sort."
date: "2023-01-04"
categories: ["Sorting"]
tags: ["bubble sort in swift", "sorting in swift"]
wordpress_id: 1714
status: "publish"
permalink: "/ios/dsa/sorting/bubble-sort/"
---

Approach: Swap Adjacent elements from an array a[j] &gt; a[j+1] then swap

```swift
// TC: O(n^2)
// SC: O(1)
func bubbleSort(_ arr: inout [Int]) {
    for i in 0..<arr.count-1 {
        for j in 0..<arr.count-i-1 {
            if arr[j] > arr[j+1] {
                arr.swapAt(j, j+1)
            }
        }
    }
}
var arrayToSort: [Int] = [9,2,11,4]
bubbleSort(&arrayToSort)
print("Sorted Array--> ", arrayToSort)// [2, 4, 9, 11]
```
