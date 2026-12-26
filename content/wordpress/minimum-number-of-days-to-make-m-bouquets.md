---
title: "Minimum Number of Days to Make m Bouquets"
date: "2023-07-10"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1972
status: "publish"
permalink: "/ios/dsa/binary-search/minimum-number-of-days-to-make-m-bouquets/"
---

[\[Question\]](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/description/) A florist needs `m` bouquets, each made from a run of `k` neighboring flowers. The entry at `bloomDay[i]` tells you when flower `i` becomes available. Once picked, that flower cannot go into a second bouquet. Which day is the first one that works? Return `-1` if the garden is too small.

```text
bloomDay = [2, 6, 3, 5, 4], m = 2, k = 2
earliest day = 6
```

By day five, four flowers have opened, but the gap at index `1` leaves only one usable pair. On day six, the first four flowers can form two pairs.

```swift
//TC: O(log(max(arr[])-min(arr[])+1) * N), where {max(arr[]) -> maximum element of the array, min(arr[]) -> minimum element of the array, N = size of the array}.
// Reason: We are applying binary search on our answers that are in the range of [min(arr[]), max(arr[])]. For every possible answer ‘mid’, we will call the possible() function. Inside the possible() function, we are traversing the entire array, which results in O(N).
// SC: O(1)

func minDays(_ bloomDay: [Int], _ m: Int, _ k: Int) -> Int {
    
    func possible(_ bloomDay: [Int], _ day: Int,_ m: Int,_ k: Int) -> Bool {
        var cnt = 0;
        var noOfB = 0;
        // Count the number of bouquets
        for i in 0..<bloomDay.count {
            if bloomDay[i] <= day {
                cnt+=1;
            } else {
                noOfB += Int(floor(Double(cnt / k)))
                cnt = 0;
            }
        }
        noOfB += Int(floor(Double(cnt / k)))
        return noOfB >= m
    }
    
    let val = m * k;
    if (val > bloomDay.count) {
        return -1
    } // Impossible case
    // Find maximum and minimum
    var mini = 0, maxi = 0;
    for i in 0..<bloomDay.count {
        mini = min(mini, bloomDay[i]);
        maxi = max(maxi, bloomDay[i]);
    }
    
    // Apply binary search
    var low = mini, high = maxi;
    while low <= high {
        let mid = Int(floor(Double(low + high) / 2))
        if (possible(bloomDay, mid, m, k)) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return low;
}

let bonqutesArr = [7, 7, 7, 7, 13, 11, 12, 7];
let adjacentRosesRequired = 3;
let totalBouquets = 2;// [🌹 🌹 🌹], [🌹 🌹 🌹]
let minDaysOP = minDays(bonqutesArr, totalBouquets, adjacentRosesRequired);
print("We can make bouquets on day ", minDaysOP);// day 12 so it will be [7, 7, 7, 7] & [11,12,7]
```
