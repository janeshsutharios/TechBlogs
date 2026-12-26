---
title: "Capacity To Ship Packages Within D Days"
date: "2023-07-11"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1976
status: "publish"
permalink: "/ios/dsa/binary-search/capacity-to-ship-packages-within-d-days/"
---

[\[Question\]:](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/) A ship makes one trip per day. Packages arrive in the order recorded in `weights`, and each package must travel intact. Find the smallest daily load limit that clears the queue by the end of `days`.

```text
weights = [4, 2, 7, 3, 1], days = 3
capacity = 7
trips = [4, 2] | [7] | [3, 1]
```

The heaviest package alone rules out a capacity of six.

```text
weights = [4, 2, 7, 3, 1], days = 2
capacity = 11
trips = [4, 2] | [7, 3, 1]
```

With a limit of ten, the last package would need a third trip.

```swift
// TC: O(Nlog(N))
// SC: O(1)
func feasible(_ weights: [Int],_ c: Int, _ days: Int) ->Bool {
    var daysNeeded = 1, currentLoad = 0
    for weight in weights {
        currentLoad += weight
        if currentLoad > c {// if current load exceeds capacity
            daysNeeded += 1
            currentLoad = weight
        }
    }
    
    return daysNeeded <= days
}

func shipWithinDays(_ weights: [Int],_ days: Int) ->Int {
    var totalLoad = 0, maxLoad = 0
    for weight in weights {
        totalLoad += weight
        maxLoad = max(maxLoad, weight)// Max load will be highest element in the array
    }
    
    var l = maxLoad, r = totalLoad
    
    while l < r {
        var mid = (l + r) / 2
        if feasible(weights, mid, days) {
            r = mid
        } else {
            l = mid + 1
        }
    }
    return l
}

let ipShipWeightArray = [1,2,3,4,5,6,7,8,9,10]
let shipDays = 5
let opLeastWeight = shipWithinDays(ipShipWeightArray, shipDays)
print("opLeastWeight--- ", opLeastWeight)// 15
```
