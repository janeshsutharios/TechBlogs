---
title: "Best Time to Buy and Sell Stock"
date: "2023-06-29"
categories: ["Array-Strings"]
tags: []
wordpress_id: 1841
status: "publish"
permalink: "/ios/dsa/array/best-time-to-buy-and-sell-stock/"
---

[\[Question\]:](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) Choose one day to buy a share and a later day to sell it. The prices are listed in time order. Find the biggest possible gain, or return `0` if skipping the trade is best.

With `[9, 3, 8, 2, 6]`, buying at `3` and selling at `8` earns `5`. The lower price of `2` comes too late to use that sale.

## Approach #1

Use a buy price variable which is possibly with a max value, difference variable is something like day when we are selling the stock (sell-buy)

```swift
func maxProfit(arr: [Int]) -> Int {
    var buyPrice = Int.max
    var difference = 0
    
    for i in 0..<arr.count {
        if arr[i] < buyPrice {
            buyPrice = arr[i]
        }
        if difference < (arr[i] - buyPrice) {
            difference = arr[i] - buyPrice
        }
        // OR.
        /**
        minPrice = min(minPrice, arr[i]);
        maxPro = max(maxPro, arr[i] - minPrice);
         */
    }
    return difference
}

var stockArray = [7, 1, 5, 3, 6, 4]
let profitMax = maxProfit(arr: stockArray)
print("The maxProfit  is:", profitMax)// 5
```
