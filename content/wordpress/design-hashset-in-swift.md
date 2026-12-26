---
title: "Design Hashset in swift"
date: "2023-07-20"
categories: ["LinkedList"]
tags: []
wordpress_id: 2051
status: "publish"
permalink: "/ios/dsa/linkedlist/design-hashset-in-swift/"
---

[\[Question\]:](https://leetcode.com/problems/design-hashset/description/) Build `MyHashSet` for integer keys from `0` through `1_000_000` without relying on Swift’s `Set` or `Dictionary`.

- `add` marks a key as present. Repeating the call leaves it present.
- `contains` reports whether the key is currently stored.
- `remove` clears a key if it exists. Removing an absent key changes nothing.

Try adding `42` twice and removing it once. A subsequent `contains(42)` should return `false`.

```swift
class MyHashSet {
     private var data = [Bool?](repeating: false, count: 1000001)
     init() {}
     func add(_ key: Int) { data[key] = true }
     func remove(_ key: Int) { data[key] = nil }
     func contains(_ key: Int) -> Bool { data[key] ?? false }
}
// Bitwise Solution: --
class MyHashSet2 {
    private var bits =  [Int](repeating: 0, count: 1000001) // 15_626 = 1_000_000 / 64 + 1
    func add(_ key: Int) { bits[key>>6] |= 1<<(key&63) }
    func remove(_ key: Int) { bits[key>>6] &= ~(1<<(key&63)) }
    func contains(_ key: Int) -> Bool { bits[key>>6] & 1<<(key&63) != 0 }
}
```
