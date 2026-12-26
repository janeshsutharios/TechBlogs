---
title: "Count All Possible Sequence whose sum is K"
date: "2022-11-22"
categories: ["DSA", "Recursion"]
tags: ["check whether a subsequence exists with sum equal to k"]
wordpress_id: 1558
status: "publish"
permalink: "/ios/dsa/count-all-possible-sequence-whose-sum-is-k/"
---

[Question]: In an array count all possible sequence whose sum is K.   
example:- [4,8,4] Target Sum = 8 So Output will be 2 because sequences are: [4,4] [8]

```swift
func printOneSeqSumK(ind: Int,
                     targetSum: Int,
                     currSum: inout Int,
                     inArray: [Int],
                     length: Int) -> Int {
    if ind == length {
        if  targetSum == currSum {
            return 1
        }
        return 0
    }
    
    currSum += inArray[ind]
    let left = printOneSeqSumK(ind: ind+1,
                    targetSum: targetSum,
                    currSum: &currSum,
                    inArray: inArray,
                       length: length)
    currSum -= inArray[ind]
    let right = printOneSeqSumK(ind: ind+1,
                    targetSum: targetSum,
                    currSum: &currSum,
                    inArray: inArray,
                       length: length)
    return left + right
}


let arrayInput = [4,8,4]
let length = arrayInput.count
let ind = 0
let targetSum = 8
var currSum = 0
let allPossibleSum = printOneSeqSumK(ind: ind,
                targetSum: targetSum,
                currSum: &currSum,
                inArray: arrayInput,
                length: length)
print(allPossibleSum)
```

![Count All Possible Sequence whose sum is K](../../docs/assets/media/2022/11/Count_all_sequence_whose_sumisK-1-1024x497.jpg)
