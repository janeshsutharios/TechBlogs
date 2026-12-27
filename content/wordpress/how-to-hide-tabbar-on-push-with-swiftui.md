---
title: "How to hide TabBar/TabView with SwiftUI"
date: "2022-09-04"
categories: ["iOS", "SwiftUI"]
tags: ["Hide TabBar in swiftUI", "Hide TabView in swiftUI", "HideBottomBar when pushed in swiftUI", "Show navigationBar in swiftUI"]
wordpress_id: 1352
status: "publish"
permalink: "/ios/swiftui/how-to-hide-tabbar-on-push-with-swiftui/"
---

![How to hide TabBar/TabView with SwiftUI](../../docs/assets/media/2022/09/Hidebottombarwhenpushed-swiftui.png)

## iOS 16 solution:  .toolbar(.hidden, for: .tabBar)

```swift
struct ProfileView: View {
  var body: some View {
    Text("ProfileView")
      .toolbar(.hidden, for: .tabBar) /// <-- Hiding the TabBar for a ProfileView.
  }
}
```

## iOS 13 - iOS 15 Solution:

1. To hide TabBar when we jumps towards next screen we just have to place NavigationView to the right place. Makesure Embed `TabView` inside `NavigationView` so creating unique Navigation view for both tabs.
2. For setting up navigation title use `@State var tabArray` with dynamic values.

```swift
import SwiftUI

struct TabBarView: View {
    
    @State var tabSelection: Int = 0
    @State var tabArray = ["Profile", "Settings"]
    
    var body: some View {
        NavigationView {
            TabView(selection: $tabSelection){
                ForEach(0 ..< tabArray.count, id: \.self) { indexValue in
                    NavigationLink(destination: DetailView()){
                        VStack{
                            Text("\(tabArray[indexValue]) tab -- Click to jump next view")
                        }
                    }
                    .tabItem {
                        Image(systemName: "\(indexValue).circle.fill")
                        Text(tabArray[indexValue])
                    }
                    .tag(indexValue)
                    
                }
            }
            .navigationBarTitle(tabArray[tabSelection])
        }
    }
}
struct DetailView: View {
    var body: some View {
        Text("Detail View")
            .navigationBarTitle("NavigatedView")
            .navigationBarTitleDisplayMode(.inline)
            .navigationTitle("helllo")
    }
}
```

Thats it :) Complete [Source code](https://github.com/janeshsutharios/iOS-Playground/tree/main/iOS_Tutorials/HideTabBarOnPush_SwiftUI) is here
