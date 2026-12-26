---
title: "How to check Isomorphic Strings?"
date: "2023-07-16"
categories: ["String"]
tags: []
wordpress_id: 2027
status: "publish"
permalink: "/ios/dsa/string/how-to-check-isomorphic-strings/"
---

[\[Question\]:](https://leetcode.com/problems/isomorphic-strings/description/) Given two strings `s` and `t`, *determine if they are isomorphic*.

**Definition**: Two strings `s` and `t` are isomorphic if the characters in `s` can be replaced to get `t`.

All occurrences of a character must be replaced with another character while preserving the order of characters. No two characters may map to the same character, but a character may map to itself.

**Example 1:**

```text
Input: s = "egg", t = "add"
Output: true
```

**Example 2:**

```text
Input: s = "foo", t = "bar"
Output: false
```

```swift
// TC: O(N)
// SC: O(N)
func isIsomorphic(_ s: String, _ t: String) -> Bool {
    var rightDic = [Character:String.Index](), leftDic = rightDic
    for i in s.indices {
        guard rightDic[s[i]] == leftDic[t[i]] else { return false }
        rightDic[s[i]] = i
        leftDic[t[i]] = i
    }
    return true
}

let iso1 = "egg"
let iso2 = "add"
let isISO = isIsomorphic(iso1, iso2)
print("isISO--- ", isISO) // true
```
