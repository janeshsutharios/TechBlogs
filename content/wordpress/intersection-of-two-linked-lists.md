---
title: "Intersection of Two Linked Lists"
date: "2023-07-25"
categories: ["LinkedList"]
tags: []
wordpress_id: 2075
status: "publish"
permalink: "/ios/dsa/linkedlist/intersection-of-two-linked-lists/"
---

[\[Question\]:](https://leetcode.com/problems/intersection-of-two-linked-lists/description/) Two lists may eventually share a tail. Starting at `headA` and `headB`, find the first node reachable from both heads, or return `nil` if the paths stay separate.

In Swift, compare node identity with `===`. Two nodes can both store `7` and still belong to separate lists.

![Intersection of Two Linked Lists](../../docs/assets/media/2023/07/GetIntersactionNode-LinkList-1024x998.jpg)

```swift
func getIntersectionNode(_ headA: ListNode?, _ headB: ListNode?) -> ListNode? {
     if headA == nil || headB == nil { return nil }
     var a = headA, b = headB
    // Where a & b node has same reference means it's a intersaction point
     while a !== b {
         a = a == nil ? headB : a?.next
         b = b == nil ? headA : b?.next
         // print("Dry run Value of a--", a, " Value of b ---", b)
     }
     // print("a", a, "b", b)
     return a
 }
```
