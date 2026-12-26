---
title: "General kotlin code syntax"
date: "2024-07-25"
categories: ["Android"]
tags: []
wordpress_id: 2249
status: "publish"
permalink: "/android/general-kotlin-code-syntax/"
---

## #1 Function

```kotlin
fun start(): String = "Ok"
```

## #2 Named Arguments

```kotlin
fun main() {
    val options = listOf("hello", "World")
    val output = joinOptions(options)
    println("Printing ${output}")// prints[Hello, World]
}
fun joinOptions(options: Collection<String>) = options.joinToString(prefix = "[", postfix = "]")
```

## #3 Function with default argument

```kotlin
fun foo(name: String, number: Int = 42, toUpperCase: Boolean = false) =
        (
            if (toUpperCase)  {
            name.uppercase() }
         else  {
             name
         }
        ) + number

fun useFoo() = listOf(
        foo("a"),
        foo("b", number = 1),
        foo("c", toUpperCase = true),
        foo(name = "d", number = 2, toUpperCase = true)
)
```

## #4 Triple-quoted strings
