---
title: "Remove Outermost Parentheses || String"
date: "2023-07-15"
categories: ["String"]
tags: []
wordpress_id: 2007
status: "publish"
permalink: "/ios/dsa/string/remove-outermost-parentheses-string/"
---

[\[Question\]:](https://leetcode.com/problems/remove-outermost-parentheses/description/) Read a balanced string of parentheses from left to right. Each time the nesting depth returns to zero, one group is complete. Strip the first and last character from each group, then join the remaining pieces.

```text
s = "((()))"      →    "(())"
```

```text
s = "()(())()"    →    "()"
```

```text
s = "()()"        →    ""
```

A group consisting of just `()` contributes no characters.

```swift
// TC: O(n)
// SC: O(_)
func removeOuterParentheses(_ s: String) -> String {
    var outputStr = ""
    var opened = 0
    for c in s {
        if c == "(" {
            if opened > 0 {
                outputStr.append(c)
            }
            opened+=1
        }
        if c == ")" {
            if opened > 1  {
                outputStr.append(c)
            }
            opened-=1
        }
    }
    return outputStr
}

let parnthString = "(()())(())"
let opRemovedLastParath = removeOuterParentheses(parnthString)
print(" removed last Paranth", opRemovedLastParath) // ()()()
```

## Dry Run: for ( ( ) ( ) ) ( ( ) )

| Input | Opened Current | Opened After | Output |
| --- | --- | --- | --- |
| ( | 0 | 1 | “” |
| ( | 1 | 2 | ( |
| ) | 2 | 1 | ( ) |
| ( | 1 | 2 | ( ) ( |
| ) | 2 | 1 | ( ) ( ) |
| ) | 1 | 0 | ( ) ( ) |
| ( | 0 | 1 | ( ) ( ) |
| ( | 1 | 2 | ( ) ( ) ( |
| ) | 2 | 1 | ( ) ( ) ( ) |
| ) | 1 | 0 | ( ) ( ) ( ) |
