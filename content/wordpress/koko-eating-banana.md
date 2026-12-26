---
title: "Koko eating Banana || Return min value using Binary search"
date: "2023-07-10"
categories: ["BinarySearch"]
tags: []
wordpress_id: 1966
status: "publish"
permalink: "/ios/dsa/binary-search/koko-eating-banana/"
---

[\[Question\]:](https://leetcode.com/problems/koko-eating-bananas/description/) How slowly can Koko eat and still finish all the piles in `h` hours? She picks one pile each hour and eats up to `k` bananas from it. Finishing a pile early still uses the entire hour. Find the lowest whole-number speed that meets the deadline.

```text
piles = [4, 8, 9], h = 6
minimum speed = 4
```

At four bananas per hour the piles take one, two and three hours. Slowing down to three would take eight hours.

```text
piles = [4, 8, 9], h = 3
minimum speed = 9
```

With just one hour per pile, Koko has to finish even the largest pile in a single sitting.

```swift
// TC: O(n log k)
//  O(n)(checkHours) * O(log k)(binary search where k = piles(max))
// SC: O(1) only a few integers are stored.

func checkHours(_ piles: [Int], _ k: Int, _ limit: Int) -> Bool {
     var hours = 0
     for pile in piles {
         hours += Int(ceil(Double(pile) / Double(k)))
         if hours > limit {// If hour limit exceeds means discard right half of array
             return false
         }
     }
     return hours <= limit
 }
 
 func minEatingSpeed(_ piles: [Int], _ h: Int) -> Int {
     // Define the binary search space,
     // 1...max(piles) in this case.
     var left = 1, right = Int.min
     for pile in piles {
         right = max(right, pile)
     }
     
     while left <= right {
         let mid = (left + right) / 2
         if checkHours(piles, mid, h) {
             // Koko eats too many bananas.
             // Encourage Koko to eat less bananas per hour.
             right = mid - 1
             // Discard right half of array
         } else {
             // Koko doesn't eat enough banans.
             // Ask Koko to eat one more banana per hour.
             left = mid + 1
             // Discard left half of array
         }
     }
     
     return left
 }
let v = [3,6,7,11]
let h = 8
let ans = minEatingSpeed(v, h)
print("Koko should eat at least ", ans, " bananas/hr.")// 4
```

## #Approach 2: Using reduce

```swift
func minEatingSpeed1(_ piles: [Int], _ h: Int) -> Int {
    var (l, r) = (1, piles.max()!)
    while l < r{
        var k = (l + r) / 2
        let hrs = piles.reduce(0){return $0 + ($1 + k - 1)/k}
        (l, r) = hrs <= h ? (k-1, k) : (k+1, r)
    }
    return l
}
```
