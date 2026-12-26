---
title: "Merge all overlapping intervals"
date: "2023-07-06"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1901
status: "publish"
permalink: "/ios/dsa/array/merge-all-overlapping-intervals/"
---

[\[Question\]:](https://leetcode.com/problems/merge-intervals/description/) Think of each pair as a closed span on a number line. Combine spans that touch or overlap, including overlaps that pass through a third span. The result should cover exactly the same points with no remaining overlaps.

```text
input     [[9, 12], [2, 5], [14, 18], [5, 10]]
output    [[2, 12], [14, 18]]
```

The span `[5, 10]` connects the first two ranges even though they do not meet each other directly.

```swift
//Time Complexity: O(N*logN) + O(N), where N = the size of the given array.
//Reason: Sorting the given array takes  O(N*logN) time complexity. Now, after that, we are just using a single loop that runs for N times. So, the time complexity will be O(N).
//Space Complexity: O(N), as we are using an answer list to store the merged intervals. Except for the answer array, we are not using any extra space.
func mergeOverlappingIntervals(_ intervals: [[Int]]) -> [[Int]] {
    
    guard !intervals.isEmpty else { return [] }
    var intervals = intervals.sorted(by: { $0[0] < $1[0] })// We are sorting the array hence we get sorted intervals
    
    var ans = [[Int]]() // Answer stored
    var start = intervals[0][0] // First object
    var end = intervals[0][0] // First object
    
    for interval in intervals {
        if end < interval[0] {
            ans.append([start, end])
            start = interval[0]
            end = interval[1]
        } else {
            end = max(end, interval[1])// Increment end till we get max
        }
    }
    
    ans.append([start, end])
    return ans
}

let arrMergeIntervals = [[1, 3], [8, 10], [2, 6], [15, 18]];
var ansMergeInterals = mergeOverlappingIntervals(arrMergeIntervals);
print("The merged intervals are:", ansMergeInterals) // [[1, 6], [8, 10], [15, 18]]
```
