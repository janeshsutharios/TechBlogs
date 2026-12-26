---
title: "Multilevel recursion in swift"
date: "2022-11-21"
categories: ["DSA", "Recursion"]
tags: ["learn recursion in ios", "learn recursion in swift", "recursion in swift"]
wordpress_id: 1543
status: "publish"
permalink: "/ios/dsa/multilevel-recursion-in-swift/"
---

Here we will discuss two level recursion in swift. If there is statement before the recursive function it will print in sequence & vice versa. Here is example code with print statement -

```swift
func test(currentIndex: Int) {
    if currentIndex > 2 {
        print("exit")
        return
    }
    print("before", currentIndex)
    test(currentIndex: currentIndex+1)
    print("after------- ", currentIndex)
    test(currentIndex: currentIndex+1)
    print("Final ================  ", currentIndex)
    
}

test(currentIndex: 0)
```

![Multilevel recursion in swift](../../docs/assets/media/2022/11/Recursion-tree-957x1024.jpg)

```swift
Prints-- > 
before 0
before 1
before 2
exit
after-------  2
exit
Final ================   2
after-------  1
before 2
exit
after-------  2
exit
Final ================   2
Final ================   1
after-------  0
before 1
before 2
exit
after-------  2
exit
Final ================   2
after-------  1
before 2
exit
after-------  2
exit
Final ================   2
Final ================   1
Final ================   0
```
