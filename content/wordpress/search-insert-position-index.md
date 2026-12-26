---
title: "Search Insert position index"
date: "2023-07-08"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1933
status: "publish"
permalink: "/ios/dsa/binary-search/search-insert-position-index/"
---

[\[Question\]:](https://leetcode.com/problems/search-insert-position/) Where does `target` belong in an ascending array with no duplicates? Return the existing index for a match, or the gap where a new value would fit. An insertion after the last item uses index `nums.count`. Aim for `O(log n)` time.

```text
nums = [2, 6, 9, 14]
target = 6     →    1
target = 7     →    2
target = 18    →    4
```

```swift
// TC: O(log(N))
// SC: O(1)
func findInsertPosition(_ arr: [Int], _ targetElement: Int) -> Int {
    let arrayCount = arr.count
    var low = 0
    var high = arrayCount - 1
    var ans = arrayCount// So if element is greater it would be the last

    while low <= high {
        let mid = (low + high) / 2
        // maybe an answer
        if arr[mid] >= targetElement {
            ans = mid
            // look for smaller index on the left
            high = mid - 1
        } else {
            low = mid + 1 // look on the right
        }
    }
    return ans
}

var arrInputInsertPosition = [1,3,5,6]
let elementToInsert = 2
let positionOfLower = findInsertPosition(arrInputInsertPosition, elementToInsert)
print("The positionOfLower index will be ", positionOfLower) // index 1 Because [1,2,3,5,6]
```
