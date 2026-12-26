---
title: "How to create Pascal's Triangle in swift"
date: "2022-11-01"
categories: ["Array-Strings", "DSA"]
tags: ["Pascal triangle", "Swift Algorithm", "Swift DSA"]
wordpress_id: 1502
status: "publish"
permalink: "/ios/dsa/how-to-create-pascals-triangle-in-swift/"
---

[ [Link](https://leetcode.com/problems/pascals-triangle/) ] In **Pascal's triangle**, each element is the sum of the two numbers directly above it.

```swift
func generate(_ numRows: Int) -> [[Int]] {
    var pascalObject = [[Int]](repeating: [Int](), count: numRows)
    
    for firstElement in 0..<numRows {
        pascalObject[firstElement] = [Int](repeating: 0, count: firstElement+1)
        
        for secondElement in 0..<firstElement+1 {
            if secondElement == 0 || secondElement == firstElement {
                pascalObject[firstElement][secondElement] = 1
            } else {
                let addition = pascalObject[firstElement-1][secondElement-1] + pascalObject[firstElement-1][secondElement]
                pascalObject[firstElement][secondElement] = addition
            }
        }
    }
    
    return pascalObject
}
```
