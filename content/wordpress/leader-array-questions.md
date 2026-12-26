---
title: "Leader array questions."
date: "2023-06-30"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1847
status: "publish"
permalink: "/ios/dsa/array/leader-array-questions/"
---

[\[Question 1\]](https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/description/) For each index, look only at the entries that follow it. Write the largest of those entries into the current position. Use `-1` at the end because there is nothing left to inspect.

```text
input     [5, 12, 3, 9, 2]
output    [12, 9, 9, 2, -1]
```

A right-to-left scan lets you reuse the maximum from the suffix you just visited.

```swift
// TC: O(N)
// SC: O(N)
func replaceElements(_ arr: [Int]) -> [Int] {
    let arrayCount = arr.count
    if arrayCount == 0 {return []}
    let lastIndex = arrayCount - 1
    var nums = Array.init(repeating: -1, count: arrayCount)
    var curMax = arr[lastIndex]
    
    nums[lastIndex] = -1// As per question requirement
    
    for i in stride(from: lastIndex - 1, through: 0, by: -1) {
        let temp = curMax
        curMax = max(curMax, arr[i])
        nums[i] = temp
    }
    return nums
}

var leaderArr1 = [10, 22, 12, 3, 0, 6]
let leaderArrayOutput1 = replaceElements(leaderArr1)
print("leaderArrayOutput1 array-->", leaderArrayOutput1) [22, 12, 6, 6, 6, -1]
```

[\[Question 2\] :](https://takeuforward.org/data-structure/leaders-in-an-array/) Which entries beat every value that follows them? These are the leaders. Start with the final entry, then keep an entry whenever it sets a new high as you scan toward the left.

```text
input                       [5, 12, 3, 9, 2]
leaders in discovery order  [2, 9, 12]
```

```swift
// TC O(N)
// SC O(N)
func findLeader(arr: [Int]) ->[Int] {
    var leader = arr.last ?? 0
    var leaderArray:[Int] = [leader]//  Last will always leader because no elements are on right
    for obj in stride(from: arr.count-2, to: 0, by: -1) {
        if arr[obj] > leader {// If element is greater than leader append it into new array
            leader = arr[obj]
            leaderArray.append(leader)
        }
    }
    return leaderArray
}

var leaderArr = [10, 22, 12, 3, 0, 6]
let leaderArrayOutput = findLeader(arr: leaderArr)
print("Leader array-->", leaderArrayOutput)//[6, 12, 22]
```
