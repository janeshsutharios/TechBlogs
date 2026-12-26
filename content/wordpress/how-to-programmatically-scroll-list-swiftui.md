---
title: "How to programmatically scroll list SwiftUI ?"
date: "2022-10-11"
categories: ["iOS", "SwiftUI"]
tags: ["swiftui scroll list programmatically", "swiftui scroll to item", "swiftui scrollviewreader"]
wordpress_id: 1473
status: "publish"
permalink: "/ios/swiftui/how-to-programmatically-scroll-list-swiftui/"
---

`iOS14 *` if we want to scroll the List programmatically in iOS We can use `scrollTo(..` function where we can pass the specific index for jump to the List. for example if we need to scroll to last of list we can use `customArray.endIndex - 1`  
likewise you can pass your desired index for example 4,5 etc. Below code explains for scrolling the list to bottom, try it yourself.

```swift
struct ContentView: View {
    var countries: [String] = ["India", "USA", "JAPAN","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia", "Herzegovina"]
    
    var body: some View {
        ScrollViewReader { scrollView in
            List{
                ForEach(countries, id: \.self) { countryName in
                    Text(countryName)
                        .padding(.all, 50)
                }
                .onAppear {
                    scrollView.scrollTo(countries[countries.endIndex - 1])
                }
            }
        }
    }
}
```
