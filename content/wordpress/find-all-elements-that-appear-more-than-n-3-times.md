---
title: "Find all elements that appear more than ⌊ n/3 ⌋ times."
date: "2023-07-04"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1872
status: "publish"
permalink: "/ios/dsa/array/find-all-elements-that-appear-more-than-n-3-times/"
---

[\[Question\]:](https://leetcode.com/problems/majority-element-ii/description/) Which distinct values occupy more than one third of the positions in `nums`? A value that appears exactly a third of the time falls short.

In `[4, 4, 1, 4, 1, 6]`, only `4` qualifies. It appears three times, while `1` appears exactly twice.

## Approach: By using dictionary

- Create an empty dictionary and assign the numbers count
- Create another loop and filter elements which are greater than the n/3

```swift
// TC: O(2N)
// SC: O(2N)
func majorityElementNBy3(_ nums: [Int]) -> [Int] {
    if nums.isEmpty { return [] }
    var frequencyDictionary: Dictionary<Int,Int> = [:], result: [Int] = []
    for num in nums {
        frequencyDictionary[num, default: 0] += 1
    }
    for (key,val) in frequencyDictionary where val > (nums.count/3) {
        result.append(key)
    }
    return result
}

let majority3Input = [11, 33, 33, 11, 33, 11];
let majority3Output = majorityElementNBy3(majority3Input);
// print("The majority elements are: ", majority3Output); // 11, 33
```
