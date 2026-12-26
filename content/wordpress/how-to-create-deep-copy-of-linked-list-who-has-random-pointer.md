---
title: "How to create deep copy of linked list who has random pointer"
date: "2023-07-30"
categories: ["LinkedList"]
tags: []
wordpress_id: 2106
status: "publish"
permalink: "/ios/dsa/linkedlist/how-to-create-deep-copy-of-linked-list-who-has-random-pointer/"
---

[\[Question\]:](https://leetcode.com/problems/copy-list-with-random-pointer/) Make a [**deep copy**](https://en.wikipedia.org/wiki/Object_copying#Deep_copy) of a list whose nodes have two links. `next` gives the traversal order, while `random` can point anywhere in the list, including back to the same node. Keep missing links as `nil`.

Each original node needs its own new counterpart, even when two values match. After copying, changing an original node must have no effect on the new list.

```text
Original     A(8) → B(8) → C(3)
Copy         D(8) → E(8) → F(3)
Random links A → C, B → A, C → nil
Copied links D → F, E → D, F → nil
```

```swift
// Question--> Deep of Copy linked list
// Definition for a Node.
public class ListNodeWithRandom {
    public var val: Int
    public var next: ListNodeWithRandom?
    public var random: ListNodeWithRandom?
    public init(_ val: Int) {
        self.val = val
        self.next = nil
        self.random = nil
    }
}

func copyRandomList(_ head: ListNodeWithRandom?) -> ListNodeWithRandom? {
    var iter = head, next = head
    // First round: make copy of each node, and link them together side-by-side in a single list.
    while iter != nil {
        next = iter?.next
        var copyList = ListNodeWithRandom(iter!.val)
        iter?.next = copyList// poiting to New copy Node
        copyList.next = next
        iter = next
    }
    // Second round: assign random pointers for the copy nodes.
    iter = head
    while iter != nil {
        if iter?.random != nil {
            iter?.next?.random = iter?.random?.next
        }
        iter = iter?.next?.next
    }
    iter = head
    var pseudoHead = ListNodeWithRandom(0)
    var newCopy1 = pseudoHead, newCopy2 = pseudoHead
    // Third round: restore the original list, and extract the copy list.
    while iter != nil {
        next = iter?.next?.next
        
        // extract the copy
        newCopy1 = iter!.next!
        newCopy2.next = newCopy1
        newCopy2 = newCopy1
        
        // restore the original list
        iter?.next = next
        
        iter = next
    }
    
    return pseudoHead.next
}
```
