---
title: "Why extensions must not contain stored properties?"
date: "2023-07-05"
categories: ["Swift"]
tags: []
wordpress_id: 1895
status: "publish"
permalink: "/ios/swift/why-extensions-must-not-contain-stored-properties/"
---

In Programming language principal generally we consider [***State & Behaviour***](https://www.freecodecamp.org/news/java-object-oriented-programming-system-principles-oops-concepts-for-beginners/#:~:text=State%20tells%20us%20how%20the,representation%20of%20real%20world%20objects.) State can be consider as properties(let, var) & Behaviour as Functions.  

For example: - dog, cat, and vehicle. To illustrate, a dog has **states** like age, color, name, and behaviours like eating, sleeping, and running.   
**State** tells us how the object looks or what properties it has.  
 **Behaviour** tells us what the object does. We can actually represent a real world dog in a program as a software object by defining its states and behaviours. Software objects are the actual representation of real world objects.  
As per [Apple doc](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/extensions/) *Extensions* add new functionality to an existing class, structure, enumeration, or protocol type.
