---
title: "How to use swift Documentation ?"
date: "2022-10-07"
categories: ["iOS", "Swift", "SwiftUI"]
tags: ["swift documentation guide"]
wordpress_id: 1459
status: "publish"
permalink: "/ios/swiftui/how-to-use-swift-documentation/"
---

Documentation helps developers & peers to get through the code explanation, we often use `⌥ Option + click` to find inbuilt apple documentation or we can just jump towards inspector area & click on any method it will appear the markup description on right panel

![How to use swift Documentation ?](../../docs/assets/media/2022/10/xcode-Code-Documantation.001-1-1024x437.png)

So Let's start writing in our code example --

````swift
/// Get Link list middle node.
///
/// ```
///  print("Get link List middle node") // This is how you can write code in documents
/// ```
///
/// > Warning: Please use single linklist
///
///
/// - Parameters:
///     - head: Head of a link list
///
/// - Returns: A ListNode.
func middleNode(_ head: ListNode?) -> ListNode? {
    return head
}
````

**Summary** : *Get Link list middle node.*  
Declaration : `func middleNode(_ head: ListNode?) -> ListNode? {`  
Discussion: `print("Get link List middle node") // This is how you can write code in documents`  
Warning:  *Please use single linklist*  
Parameters: - `head: Head of a link list`  
Returns: *A ListNode.*

You can find more here : [How to use MARK: in iOS Swift ?](../wordpress/how-to-use-mark-in-ios-swift.md)
