---
title: "Get Spiral Traversal of Matrix"
date: "2023-07-01"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1862
status: "publish"
permalink: "/ios/dsa/array/get-spiral-traversal-of-matrix/"
---

[\[Question\]:](https://leetcode.com/problems/spiral-matrix/description/) Trace a clockwise path through the grid, starting in the upper-left corner. After each lap, shrink the boundaries and continue on the next inner layer. Visit each cell once.

In the drawing below, the outer lap ends at `4`. The only remaining cell is `5`, which completes the traversal.

![Follow the outer cells clockwise from 1 through 2, 3, 6, 9, 8, 7 and 4, then visit the center 5.](../../docs/assets/media/figures/spiral-traversal.svg)

*Example 1 from [LeetCode 54, Spiral Matrix](https://leetcode.com/problems/spiral-matrix/description/).*

```swift
// TC: O(MxN)
// TC: O(N)
func spiralOrder(_ matrix: [[Int]]) -> [Int] {
    if matrix.isEmpty { return [] }
    
    var result: [Int] = []
    var rBegin = 0, rEnd = matrix.count - 1
    var cBegin = 0, cEnd = matrix[0].count - 1
    
    while rBegin <= rEnd && cBegin <= cEnd {
        // Traverse right
        for i in stride(from: cBegin, to: cEnd + 1, by: 1) {
            result.append(matrix[rBegin][i])
        }
        rBegin += 1
        
        // Traverse down
        for i in stride(from: rBegin, to: rEnd + 1, by: 1) {
            result.append(matrix[i][cEnd])
        }
        cEnd -= 1
        
        // Traverse left
        if rBegin <= rEnd {
            for i in stride(from: cEnd, to: cBegin - 1, by: -1) {
                result.append(matrix[rEnd][i])
            }
        }
        rEnd -= 1
        
        // Traverse up
        if cBegin <= cEnd {
            for i in stride(from: rEnd, to: rBegin - 1, by: -1) {
                result.append(matrix[i][cBegin])
            }
        }
        cBegin += 1
    }
    return result
}
var spiralMatrix =  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print("spiralMatrix matrix output-->", spiralOrder(spiralMatrix))//  [1, 2, 3, 6, 9, 8, 7, 4, 5]
```
