---
title: "Find a Peak Element (Find Peak Grid in Matrix)"
date: "2023-07-15"
categories: ["BinarySearch"]
tags: []
wordpress_id: 2000
status: "publish"
permalink: "/ios/dsa/binary-search/find-a-peak-element-find-peak-grid-in-matrix/"
---

[\[Question\]:](https://leetcode.com/problems/find-a-peak-element-ii/description/) Find a cell higher than each of its horizontal and vertical neighbors. Ignore diagonals and treat positions beyond the grid as `-1`. The grid contains positive values, and adjacent cells always differ.

Return one qualifying `[row, column]` using zero-based indices. For `m` rows and `n` columns, aim for `O(m log n)` or `O(n log m)` work.

```text
mat = [[3,  8, 5],
       [6, 12, 7]]
peak = [1, 1]
```

The value `12` beats `8` above it, `6` on the left and `7` on the right.

```swift
// TC: M*log(N).
// SC: O(1)
func findPeakGrid(_ mat: [[Int]]) -> [Int] {
    var startCol = 0, endCol = mat[0].count-1
    
    while startCol <= endCol {
        var maxRow = 0, midCol = startCol + (endCol-startCol)/2
        
        for row in 0..<mat.count {
            maxRow = mat[row][midCol] >= mat[maxRow][midCol] ? row : maxRow
        }
        
        var leftIsBig    =   midCol-1 >= startCol  &&  mat[maxRow][midCol-1] > mat[maxRow][midCol]
        var rightIsBig   =   midCol+1 <= endCol    &&  mat[maxRow][midCol+1] > mat[maxRow][midCol]
        
        if !leftIsBig && !rightIsBig {  // we have found the peak element
            return [maxRow, midCol]
            
        } else if (rightIsBig) { // if rightIsBig, then there is an element in 'right' that is bigger than all the elements in the 'midCol',
            startCol = midCol+1 //so 'midCol' cannot have a 'peakPlane'
            
        } else  {// leftIsBig
            endCol = midCol-1
        }
    }
    return []
}

let demoMatrix = [[10,20,15],[21,30,14],[7,16,32]]
let peakElement = findPeakGrid(demoMatrix)
print("Peak Grid is--- ", peakElement)// [1,1]// Explanation: Both 30 and 32 are peak elements so [1,1] and [2,2] are both acceptable answers.
```
