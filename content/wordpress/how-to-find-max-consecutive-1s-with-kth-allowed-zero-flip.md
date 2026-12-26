---
title: "How to find max consecutive 1's with Kth allowed zero flip ?"
date: "2023-02-11"
categories: ["Array-Strings"]
tags: ["Max Consecutive Ones III", "sliding window algorithm", "sliding window technique"]
wordpress_id: 1779
status: "publish"
permalink: "/ios/dsa/array/how-to-find-max-consecutive-1s-with-kth-allowed-zero-flip/"
---

[ [Question](https://leetcode.com/problems/max-consecutive-ones-iii/description/) ] How long a run of ones can you make if you may change at most `k` zeros to ones? Equivalently, look for the widest window containing at most `k` zeros.

In `[1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 1]`, a budget of two flips covers the last eight positions. Starting one position earlier would include a third zero.

This Question can solve by simple sliding window approach   
In the below code I have declared `startWindowIndex` & `endWindowIndex` we starts moving with loop and if we find zero element we increments `maxZeros` & at certain time if `maxZeros` became negative we increase `startWindowIndex` and as we already decremented `maxZeros` so now we will allow to enter more zeros if any by `maxZeros += 1`

```swift
// TC: O(n)
// SC: O(1)
func maxConsecutiveOfonesWithFlipiingZeros(arr: inout [Int],
                                           arrCount: inout Int,
                                           maxZeros: inout Int) -> Int {
    
    var startWindowIndex = 0
    var endWindowIndex = 0
    
    for currentWindowIndex in 0..<arrCount {
        if arr[currentWindowIndex] == 0 {
            maxZeros -= 1
        }
        if maxZeros<0 {
            startWindowIndex += 1
            if arr[startWindowIndex] == 0 {
                maxZeros += 1
            }
        }
        endWindowIndex = currentWindowIndex
    }
    return endWindowIndex-startWindowIndex// returns the desired window.
}

var arrMix = [1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 1]
var arrCount = 11
var maxZeros = 2
let op = maxConsecutiveOfonesWithFlipiingZeros(arr: &arrMix,
                                               arrCount: &arrCount,
                                               maxZeros: &maxZeros)
print("op", op)// Prints 8
```
