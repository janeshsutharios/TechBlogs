---
title: "Reverse Singly LinkList in Swift"
date: "2023-07-23"
categories: ["LinkedList"]
tags: []
wordpress_id: 2064
status: "publish"
permalink: "/ios/dsa/linkedlist/reverse-singly-linklist-in-swift/"
---

[\[Question\]](https://leetcode.com/problems/reverse-linked-list/) Reverse Singly Link List using Iterative & Recursion approach.

```swift
// Iterative Approach
func reverseList1(_ head: ListNode?) -> ListNode? {
    var prev = head, currentHead = head?.next
    prev?.next = nil
    while currentHead != nil {// At end of linked list it will be nil.
        let next = currentHead!.next
        currentHead!.next = prev
        prev = currentHead
        currentHead = next
    }
    return prev
}
// Recursive  Approach
func reverseList2(_ head: ListNode?) -> ListNode? {
    if head == nil || head?.next == nil {
        return head
    }
    let newHead = reverseList2(head?.next)
    var nextNode = head?.next
    nextNode?.next = head
    head?.next = nil
    return newHead
}
```

![Reverse Singly LinkList in Swift](../../docs/assets/media/2023/07/Reverse-LinkList-using-recuesion-878x1024.jpg)
