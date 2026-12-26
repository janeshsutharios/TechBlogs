---
title: "How to rotate linked list with K-th places ?"
date: "2023-07-30"
categories: ["LinkedList"]
tags: []
wordpress_id: 2113
status: "publish"
permalink: "/ios/dsa/linkedlist/how-to-rotate-linked-list-with-k-th-places/"
---

[\[Question\]:](https://leetcode.com/problems/rotate-list/description/) Move the tail node to the front `k` times and return the resulting head. A full turn restores the original order, so the only shifts that matter are the remainder after dividing `k` by the list length.

```text
list      3 → 6 → 9 → 12
k         5
result    12 → 3 → 6 → 9
```

***#Approach***   
Step: 1 Create `tail` node which moves till ends  
Step: 2 Create `curr` the tail node is the (len-k)-th node (1st node is head)  
Step: 3 Reorder linked list

```swift
func rotateRight(_ head: ListNode?, _ k: Int) -> ListNode? {
    // Base case
    guard head?.next != nil, k > 0 else { return head }
    
    // Find length and tail
    var tail = head, length = 1
    while tail?.next != nil {
        tail = tail?.next
        length += 1
    }
    
    // Reduce k
    var k = k % length// because if 5%5 encounters it gives 0(Not to rotate.)
    if k == 0 { return head }
    
    // Find the pivot
    var curr = head
    for _ in 0..<length - k - 1 {
        curr = curr?.next// the tail node is the (len-k)-th node (1st node is head)
    }
    // Reorder the list
    let newHead = curr?.next
    curr?.next = nil
    tail?.next = head
    //        print("head ----->", head)
    //        print("curr ----->", curr)
    //        print("tail ----->", tail)
    //        print("newHead -->", newHead)
    
    return newHead
}

let rotateLinkListInput = ListNode(1, ListNode(2, ListNode(3,ListNode(4, ListNode(5)))))
let rotateLinkListOutput = rotateRight(rotateLinkListInput, 2)
//print("Output of rotateLinkListOutput is ---", rotateLinkListOutput!)// 4 5 1 2 3
```
