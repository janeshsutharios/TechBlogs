---
title: "How to add attributed string swift ?"
date: "2022-12-12"
categories: ["iOS", "Swift"]
tags: ["attributed string with different fonts swift", "convert string to attributed string swift", "how to make part of a string bold in swift", "label with two different colors swift", "swift attributed string example", "uilabel text different color", "uilabel with different font sizes swift"]
wordpress_id: 1612
status: "publish"
permalink: "/ios/swift/how-to-add-attributed-string-swift/"
---

If you have two diffrent string and want to have diffrent text style like colours, font then you can use NSAttributedString which can customise. In below example i have joined two string with diffrent fonts, colours into same label.

![How to add attributed string swift ?](../../docs/assets/media/2022/12/Attribute-String-in-swift-1.png)

```swift
let mutableString = NSMutableAttributedString()
let attributedString = NSAttributedString(string:"Helllo... ",
                                   attributes:[NSAttributedString.Key.foregroundColor: UIColor.blue,
                                               NSAttributedString.Key.font: UIFont.systemFont(ofSize: 22) as Any])
mutableString.append(attributedString)
let attributedString2 = NSAttributedString(string:"Janesh",
                                   attributes:[NSAttributedString.Key.foregroundColor: UIColor.red,
                                               NSAttributedString.Key.font: UIFont.boldSystemFont(ofSize: 30) as Any])
mutableString.append(attributedString2)

self.lbl.attributedText = mutableString
```
