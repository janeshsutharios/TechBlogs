---
title: "Delete Middle node from Single Link List"
date: "2023-07-21"
categories: ["LinkedList"]
tags: []
wordpress_id: 2056
status: "publish"
permalink: "/ios/dsa/linkedlist/delete-middle-node-from-single-link-list/"
---

[\[Question\]:](https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/description/) Remove one node from the center of a singly linked list and return the new head. With two central nodes, remove the second one. That means deleting the node at zero-based index `n / 2` using integer division.

For `2 → 5 → 8 → 9`, removing `8` leaves `2 → 5 → 9`. A one-node list becomes empty.

```swift
func deleteMiddle(_ head: ListNode?) -> ListNode? {
     if head?.next == nil {
         return nil
     }
     var slowPointer = head // 1X time mover
     var fastPointer = head// 2X mover
     var prevNode: ListNode?// This is middle - 1 Node
     while fastPointer?.next != nil {
         fastPointer = fastPointer?.next?.next
         prevNode = slowPointer
         slowPointer = slowPointer?.next
     }
     prevNode?.next = slowPointer?.next// middle Node - 1 next's is middle + 1 node
     return head
 }

var aLinkList = ListNode(1, ListNode(2, ListNode(3)))
aLinkList = deleteMiddle(aLinkList)!
print("After Deleting Link list will look like--", aLinkList) //  1 -> 3 
```
