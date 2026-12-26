---
title: "Find Longest consecutive sequence"
date: "2023-07-01"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1851
status: "publish"
permalink: "/ios/dsa/array/find-longest-consecutive-sequence/"
---

[\[Question\]:](https://leetcode.com/problems/longest-consecutive-sequence/description/) How many distinct consecutive integers can you collect from `nums`? Their positions in the input can be far apart. Count each value once and aim for `O(n)` time.

For `[14, 8, 12, 10, 9, 9, 11]`, the run from `8` through `12` has length `5`. The second `9` adds nothing, and `13` is missing.

```swift
// Question: Find longest consecutive in an array
// TC: O(N)
// SC: O(N)
func  longestConsecutive(_ nums: [Int]) -> Int {
    
    var setObject = Set(nums)
    var longestStreak = 0
    
    for i in 0..<nums.count {
        
        if !setObject.contains(nums[i] - 1) {// Find smallest element in the set
            var currentNum = nums[i]
            var currentStreak = 1
            
            while setObject.contains(currentNum + 1) {// Based on smallest element we got find next higher number
                currentNum += 1
                currentStreak += 1
            }
            
            longestStreak = max(longestStreak, currentStreak)// compare max length array
        }
    }
    
    return longestStreak
}
var consecutiveArr = [200,4,2,1,3,100]
var ansConsecutiveArr = longestConsecutive(consecutiveArr)
print("The longest consecutive sequence is ", ansConsecutiveArr)// 4
```

## Now a similar problem which gives consecutive array

```swift
// Question: Find longest consecutive in an array
func  longestConsecutiveArray(_ nums: [Int]) -> [Int] {
    
    var setObject = Set(nums)
    var longestArr:[Int] = []
    for i in 0..<nums.count {
        
        if !setObject.contains(nums[i] - 1) {// Find smallest element in the set
            var currentNum = nums[i]
            
            while setObject.contains(currentNum + 1) {// Based on smallest element we got find next higher number
                longestArr.append(currentNum)
                currentNum += 1
                if !setObject.contains(currentNum + 1) {
                    longestArr.append(currentNum)
                }
            }
            
        }
    }
    return longestArr
}
var consecutiveArr1 = [6,8,7,100,200]
var ansConsecutiveArr1 = longestConsecutiveArray(consecutiveArr1)
print("The longest consecutive sequence is ", ansConsecutiveArr1)//[6, 7, 8]
```
