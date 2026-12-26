---
title: "How to find find pairs with given sum in doubly linked list"
date: "2023-07-30"
categories: ["LinkedList"]
tags: []
wordpress_id: 2100
status: "publish"
permalink: "/ios/dsa/linkedlist/how-to-find-find-pairs-with-given-sum-in-doubly-linked-list/"
---

[\[Question\]:](https://www.geeksforgeeks.org/find-pairs-given-sum-doubly-linked-list/) Find every pair of nodes whose values add up to `k`. The doubly linked list holds distinct positive numbers in ascending order. Use a fixed amount of working memory.

For `1 ↔ 3 ↔ 4 ↔ 6 ↔ 8` and `k = 9`, the pairs are `(1, 8)` and `(3, 6)`.

**Two pointers**

Start at opposite ends. A sum below `k` needs a larger left value, so advance the left pointer. A sum above `k` needs a smaller right value, so step the right pointer back. On a match, record the pair and move both pointers inward. Stop when they meet or pass each other.

```swift
func pairSumEqualK( _ head: DoublyLinkedListNode<Int>?, _ k: Int) {
    var firstPointer = head, secondPointer = head
    while secondPointer?.next != nil {
        secondPointer = secondPointer?.next
    }
    
    while firstPointer !== secondPointer && secondPointer?.next !== firstPointer {
        // pair found
        if firstPointer!.item + secondPointer!.item == k {
            print("pointers--- > ",firstPointer!.item, secondPointer!.item)// Output 1,4, 2,3
            // move first in forward direction
            firstPointer = firstPointer?.next
            // move second in backward direction
            secondPointer = secondPointer?.previous
            
        } else {
            if  firstPointer!.item + secondPointer!.item < k {
                firstPointer = firstPointer?.next
            } else {
                secondPointer = secondPointer?.previous
            }
        }
    }
}

var pairLinkedList = DoublyLinkedList<Int>()
pairLinkedList = [1,2,3,4,9]

pairSumEqualK(pairLinkedList.head, 5)// Output printed in function
```
