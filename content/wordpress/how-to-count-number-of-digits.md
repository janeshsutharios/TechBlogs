---
title: "How to count number of digits ?"
date: "2022-11-29"
categories: ["Array-Strings", "DSA"]
tags: ["how to compute the number of digits of a number"]
wordpress_id: 1596
status: "publish"
permalink: "/ios/dsa/how-to-count-number-of-digits/"
---

The good approach will be to use log10 Time complexity O(1) Space complexity O(1) . The number of digits in an integer = the upper bound of log10(n).  
Example: log10(12345.0)) = &gt; **4.091491094267951** so we have to use 4+1

```swift
print ("count the number of digits = ", Int(log10(12345.0))+1)// prints 5
```

Read more about Logarithm here [Logarithms Explained](../wordpress/logarithms-explained.md)
