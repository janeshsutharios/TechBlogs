---
title: "How to Reverse a Linked List in groups of given size"
date: "2023-07-30"
categories: ["LinkedList"]
tags: []
wordpress_id: 2109
status: "publish"
permalink: "/ios/dsa/linkedlist/how-to-reverse-a-linked-list-in-groups-of-given-size/"
---

[\[Question\]:](https://leetcode.com/problems/reverse-nodes-in-k-group/) Reverse consecutive groups of `k` nodes by changing their links. Keep each value in its original node. When the final group is shorter than `k`, leave that tail in its original order. Assume `k` is positive and no larger than the list length.

For `k = 3`, the list `2 → 4 → 6 → 8 → 10 → 12 → 14 → 16` becomes `6 → 4 → 2 → 12 → 10 → 8 → 14 → 16`.

**Recursive approach**

First check that a complete group exists. Recurse on the remaining list, then attach the current group in reverse order to the head returned by that call.

```swift
func reverseKGroup(_ head: ListNode?, _ k: Int) -> ListNode? {
    var curr = head
    var headyCopy = head
    var count = 0
    while curr != nil && count != k {// Find K+1 Node
        curr = curr?.next
        count+=1
    }
    if count == k {// if k+1 node is found
        curr = reverseKGroup(curr,k)// reverse list with k+1 node as head
        // headCopy - head-pointer to direct part,
        // curr - head-pointer to reversed part
        while count > 0 {// reverse current k-group:
            var tmp = headyCopy?.next // tmp - next head in direct part
            headyCopy?.next = curr// preappending "direct" headCopy to the reversed list
            curr = headyCopy // move head of reversed part to a new node
            headyCopy = tmp // move "direct" headCopy to the next node in direct part
            count-=1
        }
        headyCopy = curr
    }
    return headyCopy
}

let kGroupLinkedListInput = ListNode(1, ListNode(2, ListNode(3,ListNode(4, ListNode(5)))))
let kGroupLinkedListOutput = reverseKGroup(kGroupLinkedListInput, 2)
print("Output of kth nummber reversed linked list is ---", kGroupLinkedListOutput!)// 2 1 4 3 5
```
