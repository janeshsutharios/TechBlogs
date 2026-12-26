---
title: "Remove Nth Node From End of LinkedList"
date: "2023-07-22"
categories: ["LinkedList"]
tags: []
wordpress_id: 2061
status: "publish"
permalink: "/ios/dsa/linkedlist/remove-nth-node-from-end-of-linkedlist/"
---

Count backward from the tail, starting at one. Unlink the node you reach on count `n` and return the head of the remaining list. Removing the first node means the head itself changes.

```text
list      5 → 8 → 4 → 6
n         2
result    5 → 8 → 6
```

## #Approach Two pointer

Step: 1 Move fast pointer till count  
Step: 2 Increment fast pointer till we get fast?.next == nil if we got nil just remove mid pointer...

![Remove Nth Node From End of LinkedList](../../docs/assets/media/2023/07/Remove-last-nth-node-LinkedList-1024x790.jpg)

```swift
func removeNthFromEnd(_ head: ListNode?, _ n: Int) -> ListNode? {
    var fast = head
    var slow = head
    var count = n
    
    while count > 0 {
        count -= 1
        fast = fast?.next
    }
    if fast == nil { return head?.next }
    
    while slow != nil && fast != nil {
        if fast?.next == nil {
            slow?.next = slow?.next?.next
        }
        slow = slow?.next
        fast = fast?.next
    }
    
    return head
}

var aLinkList2 =  ListNode(1, ListNode(2, ListNode(3,ListNode(4, ListNode(5)))))
let afterDeletingLL = removeNthFromEnd(aLinkList2, 2)// Remove second last
print("removeNthFromEnd------", afterDeletingLL) //  1 -> 2 -> 3 -> 5
```
