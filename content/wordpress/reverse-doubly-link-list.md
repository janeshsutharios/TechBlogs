---
title: "Reverse Doubly Link List."
date: "2023-07-29"
categories: ["LinkedList"]
tags: []
wordpress_id: 2079
status: "publish"
permalink: "/ios/dsa/linkedlist/reverse-doubly-link-list/"
---

[\[Question\]](https://www.geeksforgeeks.org/reverse-a-doubly-linked-list/) Given a [Doubly Linked List](https://www.geeksforgeeks.org/doubly-linked-list/), the task is to reverse the given Doubly Linked List.

Here we can can solve by two approach #1 Iterative #2 Recursive

```swift
public class DoublyLinkedListNode<T> {
    var item: T
    var next: DoublyLinkedListNode?
    weak var previous: DoublyLinkedListNode?
    
    public init(item: T) {
        self.item = item
    }
}
// MARK: - Reverse Doubly linked list
public func reverse() {
    //        var node = head
    //        while let currentNode = node {
    //            node = currentNode.next
    //            swap(&currentNode.next, &currentNode.previous)
    //            head = currentNode
    //        }
    // Or
    var node = head
    while let currentNode = node {
        node = currentNode.next
        let nxt = currentNode.next
        let pvs = currentNode.previous
        currentNode.next = pvs
        currentNode.previous = nxt
        head = currentNode
    }
}

func reverseListRecursive(_ head: DoublyLinkedListNode<T>?) -> DoublyLinkedListNode<T>? {
    if head == nil || head?.next == nil {
        return head
    }
    let temp = reverseListRecursive(head?.next)
    head?.next?.next = head
    head?.previous = head?.next
    head?.next = nil
    return temp
}
```

For information about usage visit my [Githhub Page](https://github.com/janeshsutharios/DSA_iOS_Swift/tree/main/Topics_Playground/DoublyLinkList.playground)
