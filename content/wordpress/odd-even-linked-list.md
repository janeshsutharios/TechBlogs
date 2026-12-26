---
title: "Odd Even Linked List"
date: "2023-07-24"
categories: ["LinkedList"]
tags: []
wordpress_id: 2071
status: "publish"
permalink: "/ios/dsa/linkedlist/odd-even-linked-list/"
---

[\[Question\]](https://leetcode.com/problems/odd-even-linked-list/description/) Rewire a singly linked list so positions `1, 3, 5, …` come first, followed by positions `2, 4, 6, …`. Count from one and preserve the order within each group. The value stored in a node has no bearing on its group.

```text
before    8 → 3 → 6 → 9 → 4
after     8 → 6 → 4 → 3 → 9
```

Use a single pass and a fixed number of pointers, for `O(n)` time and `O(1)` extra space.

```swift
func oddEvenList(_ head: ListNode?) -> ListNode? {
    var oddHead = head
    var evenHead = head?.next
    var evenOrignalHead = head?.next
    while evenHead != nil && evenHead?.next != nil {
        oddHead?.next = evenHead?.next // Step A
        oddHead = oddHead?.next // Step B
        evenHead?.next = oddHead?.next// Step C
        evenHead = evenHead?.next// Step D
    }
    oddHead?.next = evenOrignalHead // Step E
    return head
}
```

![Odd Even Linked List](../../docs/assets/media/2023/07/Odd-even-linked-list-853x1024.jpg)
