---
title: "How to Sort linked list of 0s, 1s and 2s"
date: "2023-07-29"
categories: ["LinkedList"]
tags: []
wordpress_id: 2091
status: "publish"
permalink: "/ios/dsa/linkedlist/how-to-sort-linked-list-of-0s-1s-and-2s/"
---

[\[Question\]:](https://www.geeksforgeeks.org/sort-a-linked-list-of-0s-1s-or-2s/) The nodes of a singly linked list store only `0`, `1` or `2`. Rearrange the values so that zeros come first, followed by ones and then twos. Keep the number of occurrences of each value unchanged.

For `2 → 0 → 1 → 2 → 0`, the result is `0 → 0 → 1 → 2 → 2`.

***Approach:*** Create count array which stores count of 0's, 1's and 2's occurrences. We will iterate over linked list & finds the count of each(0,1,2)   
Create a new head named `current` and replace items with sorted order

```swift
// TC: O(n)
// SC: O(n)
func sortList012(_ head: ListNode?) {
    var count = [ 0, 0, 0 ]
    // Count the number of 0's, 1's, and 2's in the
    // linked list
    var current = head
    while current != nil {
        count[current!.val]+=1// Filling respective index like count of 0's 1's & 2's
        current = current?.next
    }
    // Overwrite the linked list with the sorted
    // elements
    current = head
    var i = 0
    while current != nil {
        if count[i] == 0 {
            i+=1
        } else {
            current?.val = i
            count[i]-=1
            current = current?.next
        }
    }
}

let zeroOneTwoLinkedList = ListNode(1, ListNode(2, ListNode(0,ListNode(2, ListNode(0)))))
sortList012(zeroOneTwoLinkedList)
//print("sorted by 0,1,2", zeroOneTwoLinkedList)// 0 0 1 2 1
```
