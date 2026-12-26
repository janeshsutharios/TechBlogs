---
title: "How to check Isomorphic Strings?"
date: "2023-07-16"
categories: ["String"]
tags: []
wordpress_id: 2027
status: "publish"
permalink: "/ios/dsa/string/how-to-check-isomorphic-strings/"
---

[\[Question\]:](https://leetcode.com/problems/isomorphic-strings/description/) Can you turn `s` into `t` with a consistent one-to-one renaming of characters? Keep the positions fixed. Every occurrence of a letter must get the same replacement, and two distinct letters cannot share a replacement. A letter may keep its own name.

```text
s = "noon", t = "peep"    →    true
```

Here `n` maps to `p` and `o` maps to `e` throughout.

```text
s = "note", t = "peep"    →    false
```

The second and third letters in `note` would both need to become `e`.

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
