---
title: "Find combination of sum possibilities"
date: "2022-11-23"
categories: ["DSA", "Recursion"]
tags: ["sum of array combinations"]
wordpress_id: 1568
status: "publish"
permalink: "/ios/dsa/find-combination-of-sum-possibilities/"
---

[\[Question\]:](https://leetcode.com/problems/combination-sum/) Which groups of values from `candidates` add up to `target`? The candidates are distinct positive numbers. You may choose the same value repeatedly, but rearranging the same choices should never produce another answer.

With candidates `[3, 4, 5]` and target `12`, the three answers are `[3, 3, 3, 3]`, `[3, 4, 5]` and `[4, 4, 4]`.

```swift
func seqCombinationWithSumK(ind: Int,
                            target: Int,
                            op: inout [Int],
                            inArray: [Int],
                            length: Int,
                            ans: inout [[Int]]) {
    if ind == length {
        if target == 0 {
            ans.append(op)
        }
        return
    }
    // Pick An Element
    if (inArray[ind] <= target) {
        op.append(inArray[ind])
        seqCombinationWithSumK(ind: ind,
                               target:target - inArray[ind],
                               op: &op,
                               inArray: inArray,
                               length: length,
                               ans: &ans)
        op.removeLast()
    }
    // Not Pick condition.
    seqCombinationWithSumK(ind: ind+1,
                           target:target,
                           op: &op,
                           inArray: inArray,
                           length: length,
                           ans: &ans)
}


let inArray = [2,3,6,7]
let length = inArray.count
var op: [Int] = []
var ans: [[Int]] = []
let currentIndex = 0
let target = 7
seqCombinationWithSumK(ind: currentIndex,
                       target: target,
                       op: &op,
                       inArray: inArray,
                       length: length,
                       ans: &ans)

print("answer,", ans)
```
