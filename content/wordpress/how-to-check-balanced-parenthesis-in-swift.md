---
title: "How to check balanced Parenthesis in swift ?"
date: "2022-11-12"
categories: ["DSA"]
tags: ["Check balanced Parenthesis in swift"]
wordpress_id: 1520
status: "publish"
permalink: "/ios/dsa/how-to-check-balanced-parenthesis-in-swift/"
---

[ [Question](https://leetcode.com/problems/valid-parentheses/) ]: Check if the given string has balanced parenthesis **`//Example 1: // //Input: s = "()" //Output: true //Example 2: // //Input: s = "[](){}" //Output: true //Example 3: // //Input: s = "(}" //Output: false`**

```swift
func isValid(_ s: String) -> Bool {
    guard s.count % 2 == 0 else { return false }
    
    var stack: [Character] = []
    //Here we are maintaing stack . adding element with close bracket & removing values from stack if the braces not matched.
    for ch in s {
        switch ch {
        case "(": stack.append(")")
        case "[": stack.append("]")
        case "{": stack.append("}")
        default:
            // so we are checking the order in which we inserted the bracket if it does not matched with last pop It's unbalanced '
            if stack.isEmpty || stack.removeLast() != ch {
                return false
            }
        }
    }
    
    return stack.isEmpty
}
```
