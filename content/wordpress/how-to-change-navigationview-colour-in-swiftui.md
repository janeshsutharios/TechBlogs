---
title: "How to Change NavigationView Colour in SwiftUI"
date: "2022-09-16"
categories: ["iOS", "SwiftUI"]
tags: ["change navigation title color swiftui", "change navigationView color swiftui", "swiftui ios 15 navigation bar color", "swiftui navigation bar button color"]
wordpress_id: 1420
status: "publish"
permalink: "/ios/swiftui/how-to-change-navigationview-colour-in-swiftui/"
---

## iOS 16

![How to Change NavigationView Colour in SwiftUI](../../docs/assets/media/2022/09/SwiftUI-Navigation-Color.png)

From iOS 16 we can use `.toolbarBackground` for the NavigationBar / NavigationView Color. **Don't forget to add** `.toolbarBackground(.visible, for: .navigationBar)`. You can also set title color of Navigation Item by using `ToolbarItem`

```swift
struct ContentView : View {
    var body: some View {
        NavigationStack {
            Text("Dashboard")
                .toolbar {
                    ToolbarItem(placement: .principal) {
                        Text("Cool Title")
                            .foregroundColor(.black)
                    }
                }
                .navigationBarTitleDisplayMode(.inline)
                .toolbarBackground(.red, for: .navigationBar)
                .toolbarBackground(.visible, for: .navigationBar)
        }
    }
}
```

**`iOS 13 Solution`**

![How to Change NavigationView Colour in SwiftUI](../../docs/assets/media/2022/09/iOS13-Navigation-Bar-Color-SwiftUI_1-1024x555.png)

By setting up the `UINavigationBarAppearance` we can change the Navigation bar Color. But remember it will affect globally.

```swift
struct ContentView: View {    
    init() {
        let navAppearance = UINavigationBarAppearance()
        navAppearance.backgroundColor = .red
        navAppearance.titleTextAttributes = [.foregroundColor: UIColor.white]
        navAppearance.largeTitleTextAttributes = [.foregroundColor: UIColor.white]
        UINavigationBar.appearance().standardAppearance = navAppearance
        UINavigationBar.appearance().scrollEdgeAppearance = navAppearance
    }
    
    var body: some View {
        NavigationView {
            List {
                ForEach((1...50), id: \.self) {
                    Text("Nav Example-- \($0)")
                }
            }
            .navigationBarTitle("NavBar Title")
        }
    }
}
```
