---
title: "Aggressive Cows : Detailed Solution"
date: "2023-07-12"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1980
status: "publish"
permalink: "/ios/dsa/binary-search/aggressive-cows-detailed-solution/"
---

[\[Question\]:](https://takeuforward.org/data-structure/aggressive-cows-detailed-solution/) Given an array of length ‘N’, where each element denotes the position of a stall. Now you have ‘N’ stalls and an integer ‘K’ which denotes the number of cows that are aggressive. To prevent the cows from hurting each other, you need to assign the cows to the stalls, such that the minimum distance between any two of them is as large as possible. Return the largest minimum distance.  
Eg -

```swift
array: 1,2,4,8,9  &  k=3
O/P: 3
Explanation: 1st cow at stall 1 , 2nd cow at stall 4 and 3rd cow at stall 8// One integer, the largest minimum distance 3
```

```swift
// TC: O(Nlog(N))
// SC: O(1)
func isPossibleToPlace(_ stallArray: [Int],_ numberOfStalls:Int, _ cows: Int, _ minDist: Int) -> Bool {
    var cntCows = 1
    var lastPlacedCow = stallArray[0]// The first position of cow
    for  i in 1..<numberOfStalls {
        if stallArray[i] - lastPlacedCow >= minDist {// As we need largest distace
            cntCows += 1
            lastPlacedCow = stallArray[i]// change position of cow
        }
    }
    if cntCows >= cows {// If cows in stall matches with the inut cows count...
        return true
    }
    return false
}

func aggresiveCowPlaces(_ stallArray: [Int], _ cows: Int) -> Int {
    if stallArray.isEmpty { return -1 }
    var sortedCowsArr = stallArray.sorted()
    var cowPosition = sortedCowsArr[0]
    let numberOfStalls = sortedCowsArr.count
    var low = 1 // the first index
    var high = sortedCowsArr[numberOfStalls - 1] - sortedCowsArr[0] // high is max value in stall array
    
    while low <= high {
        let mid = (low + high) >> 1;
        if isPossibleToPlace(sortedCowsArr, numberOfStalls, cows, mid) {
            low = mid + 1 // discard left half of array
        } else {
            high = mid - 1 // discard right half of array
        }
    }
    return high
}

var cows = 3
var cowsStalls = [1,2,8,4,9]

let minDistanceCows = aggresiveCowPlaces(cowsStalls, cows)
print("< -- minDistanceCows -- >", minDistanceCows) // 3
```
