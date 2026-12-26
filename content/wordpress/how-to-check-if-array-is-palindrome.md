---
title: "How to check if array is Palindrome ?"
date: "2022-11-13"
categories: ["Array-Strings", "DSA"]
tags: ["check if array is palindrome swift"]
wordpress_id: 1536
status: "publish"
permalink: "/ios/dsa/how-to-check-if-array-is-palindrome/"
---

[Question ] Check weather array is palindrome Example : [1,2,2,1] ===&gt; It's palindrome  
 Solution#: Here we are checking first & last element equality & increase till mid of array

```swift
// Question# : Check Palindrome of array.
func checkPalindrome(inArray: inout [Int], startIndex: inout Int) ->Bool {
    if startIndex >= inArray.count/2 {return true}
    if inArray[startIndex] != inArray[inArray.count-startIndex-1] { return false}
    startIndex += 1
    return checkPalindrome(inArray: &inArray, startIndex: &startIndex)
}
var inArray3 = [1, 2, 2, 1]
var startIndex3 = 0
print(checkPalindrome(inArray: &inArray3, startIndex: &startIndex3))
```
