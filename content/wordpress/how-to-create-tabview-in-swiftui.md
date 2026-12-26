---
title: "How to create TabView in SwiftUI"
date: "2022-08-30"
categories: ["iOS", "SwiftUI"]
tags: ["Create UIPager in SwiftUI", "Customise TabView in swiftUI", "TabView example in SwiftUIcarousel swiftui"]
wordpress_id: 1330
status: "publish"
permalink: "/ios/swiftui/how-to-create-tabview-in-swiftui/"
---

![UIPager-SwiftUI-PageView](../../docs/assets/media/2022/08/UIPager-In-SwiftUI-TabView.png)

Just Like a `UIPager` in Swift, we will use `TabView` in SwiftUI to create a page effect with dot indicator on it.

1. `TabView` switches between multiple childviews So we can swipe around and it will jump to the next item.
2. Here we will be using the `ForEach` which is used to add multiple items over it.
3. `ZStack` is used for just a background effect.
4. `.tabViewStyle(.page)` is used to create dot indicator pager effect
5. Optional - `indexViewStyle(.page(backgroundDisplayMode: .never))` when we use never it will create no background effect as shown in reference image 1.If we use `.always` it will show a background around the pager. You can try `.interactive` and play around. :)

```swift
import SwiftUI
struct ContentView: View {
    var body: some View {
        VStack {
            PagerInSwiftUI()
            Spacer()
        }
    }
}

struct PagerInSwiftUI: View {
    var body: some View {
        TabView {
            ForEach(0..<5) { i in
                ZStack {
                    Color.red
                    Text("Current Page -> \(i)").foregroundColor(.white)
                }.clipShape(RoundedRectangle(cornerRadius: 10.0, style: .continuous))
                    .frame(height:200)
            }
            .padding(.all, 10)
        }
        .frame(width: UIScreen.main.bounds.width, height: 200)
        .tabViewStyle(.page)
        .indexViewStyle(.page(backgroundDisplayMode: .never))// To set indexStyle(Background of pager)
    }
}

struct ContentView_Previews: PreviewProvider {
    static var previews: some View {
        ContentView()
    }
}
```

A more example to embed into complex UI is here - [How to Create Complex UI with SwiftUI](../wordpress/how-to-create-complex-ui-with-swiftui.md)
