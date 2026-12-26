---
title: "How to check if the given number is Armstrong ?"
date: "2023-01-03"
categories: ["Array-Strings"]
tags: ["armstrong number formula", "armstrong number in swift"]
wordpress_id: 1694
status: "publish"
permalink: "/ios/dsa/array/how-to-check-if-the-given-number-is-armstrong/"
---

[\[Question\]:](https://www.geeksforgeeks.org/program-for-armstrong-numbers/) Check if given number is Armstrong. for example : **371 = 3 pow 3 + 7 **pow** 3 + 1 **pow** 3 = 371** The count of digits to power of each digits & sum is equivalent to self number. [(pow id power )](https://developer.apple.com/documentation/foundation/1779833-pow)

```swift
func checkArmStrong(n: inout Int) -> Bool {
    var count = 0
    var firstCopy = n
    var originalCopy = n
    var sumOfPower = 0
    
    while firstCopy != 0 {
        count+=1
        firstCopy = firstCopy/10
    }
    
    while n != 0 {
        let digit = n%10
        sumOfPower += Int(pow(Double(digit), Double(count)))
        n = n/10
    }
    return sumOfPower == originalCopy
    
}

var ipNumber = 153
print(checkArmStrong(n: &ipNumber))// true.
```
