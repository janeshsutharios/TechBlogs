---
title: "Search a 2D Matrix II (Sorted Matrix)"
date: "2023-07-14"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1996
status: "publish"
permalink: "/ios/dsa/binary-search/search-a-2d-matrix-ii-sorted-matrix/"
---

[\[Question\] :](https://leetcode.com/problems/search-a-2d-matrix-ii/description/) Does `target` occur anywhere in this grid? Values increase across each row and down each column. A new row may start below the previous row’s last value.

```text
matrix = [[1, 5,  9],
          [3, 7, 12]]
target = 7    →    true
target = 6    →    false
```

**Starting at the top right**

Compare `7` with the corner value `9`. Everything below `9` in its column is also too large, so move left to `5`. The remaining values in that row are too small, so move down to `7`. Each step eliminates a row or a column in `O(m + n)` total time.

```swift
// TC: O(N + M)
// SC: O(1)
func searchMatrix2(_ matrix: [[Int]], _ target: Int) -> Bool {
    var row = 0;
    var col = matrix[row].count - 1;
    while row < matrix.count && col >= 0 {
        if matrix[row][col] == target {
            return true// row, col
        }
        if matrix[row][col] < target {
            row+=1 // Target lies in further row
        } else {
            col-=1  // Target lies in previous column
        }
    }
    return false
}
let searchMatrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]]
let targetToSearch = 5
let opSearchElement = searchMatrix2(searchMatrix, targetToSearch)
print(" opSearchElement --- ", opSearchElement)// true
```

**When a single binary search works**

The next example needs a stronger ordering rule. Each new row must start above the previous row’s last value. Only then does reading the grid row by row give a sorted sequence. For the grid above, the jump from `9` to `3` breaks that rule, so use the first approach there.

For a grid with `n` columns, a virtual index `i` maps to row `i / n` and column `i % n`. This lets you search a fully ordered grid without allocating a second array.

```swift
// Approch 2: by converring it into 1D matrix.
// TC: O(log N*M)
// SC: O(1)
func searchMatrix2Using1D(_ matrix: [[Int]], _ target: Int) -> Bool {
    var row = matrix.count
    var col = matrix[0].count
    var l = 0, h = row * col - 1
    while (l <= h) {
        let mid = l + ((h - l) / 2)
        let tC = mid % col
        let tR = (mid / col)
        let val = matrix[tR][tC]
        if (val == target){
            return true
        }
        if (val < target) {
            l = mid + 1
        } else {
            h = mid - 1
        }
    }
    return false
}
```
