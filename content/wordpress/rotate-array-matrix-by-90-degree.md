---
title: "Rotate array matrix by 90 degree"
date: "2023-07-01"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1857
status: "publish"
permalink: "/ios/dsa/array/rotate-array-matrix-by-90-degree/"
---

[\[Question\] :](https://leetcode.com/problems/rotate-image/description/) Turn a square grid a quarter turn clockwise in place. Track the top row as you go. Its entries should finish in the rightmost column, in the same order from top to bottom.

In the diagram, `1` moves from the upper left to the upper right, while the center value `5` stays put.

![After a clockwise quarter turn, the row 1, 2, 3 becomes the rightmost column from top to bottom.](../../docs/assets/media/figures/clockwise-rotation.svg)

*Example 1 from [LeetCode 48, Rotate Image](https://leetcode.com/problems/rotate-image/description/).*

```swift
func rotateMatrix(_ matrix: inout [[Int]]) {
    var rows = matrix.count
    var columns = rows
    
    //transpose of Matrix
    for row in 0..<rows {
        for column in row..<columns {
            let temp = matrix[row][column]
            matrix[row][column] = matrix[column][row]
            matrix[column][row] = temp
        }
    }
    
    for row in 0..<rows {
        matrix[row].reverse()
    }
}

var matrixToRotate =  [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
rotateMatrix(&matrixToRotate);
print("Rotated matrix output-->", matrixToRotate)//  [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
```
