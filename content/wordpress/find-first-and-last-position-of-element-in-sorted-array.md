---
title: "Find First and Last Position of Element in Sorted Array"
date: "2023-07-08"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1940
status: "publish"
permalink: "/ios/dsa/binary-search/find-first-and-last-position-of-element-in-sorted-array/"
---

[\[Question\]](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/) Equal values sit together in this sorted array. Locate both ends of the run containing `target` and return their zero-based indices. Use `[-1, -1]` when there is no such run. Both searches together should take `O(log n)` time.

```text
nums = [2, 4, 4, 4, 9, 15]
target = 4    →    [1, 3]
target = 9    →    [4, 4]
target = 7    →    [-1, -1]
```

```swift
// TC: O(2log(N))
// SC: O(1)

func findFirstAndLastOccurance(_ arr: [Int], _ targetElement: Int) -> [Int] {
    
    func findFirstOccurance() ->Int {
        let arrayCount = arr.count
        var low = 0
        var high = arrayCount - 1
        var idx = -1
        
        while low <= high {
            let mid = (low + high) / 2
            if arr[mid] >= targetElement {
                high = mid - 1;
            } else{
                low = mid + 1;
            }
            if arr[mid] == targetElement {
                idx = mid
            }
        }
        return idx
    }
    
    func findLastOccurance() ->Int {
        let arrayCount = arr.count
        var low = 0
        var high = arrayCount - 1
        var idx = -1
        
        while low <= high {
            let mid = (low + high) / 2
            if arr[mid] <= targetElement {
                low = mid + 1;
            } else{
                high = mid - 1;
            }
            if arr[mid] == targetElement {
                idx = mid
            }
        }
        return idx
    }

    return [findFirstOccurance(), findLastOccurance()]
}

var inputBinArray = [5,7,7,8,8,10]
let targetElem = 8
let opFirstAndLast = findFirstAndLastOccurance(inputBinArray, targetElem)
print("opFirstAndLast --- ", opFirstAndLast)// 3, 4
```

## We can also solve a [Question](https://takeuforward.org/data-structure/count-occurrences-in-sorted-array/) like Count Occurrences of a number in Sorted Array

```swift
// Question 7 : Count occurrence in Sorted array.
let ipCountArray = [2, 4, 6, 8, 8, 8, 11, 13]
let opCountOccurance = findFirstAndLastOccurance(ipCountArray, 8)
print("opCountOccurance---",(opCountOccurance.last! - opCountOccurance.first!) + 1 ) // 3
```
