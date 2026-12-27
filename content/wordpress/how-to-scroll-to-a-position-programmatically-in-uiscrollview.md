---
title: "How To Scroll To A Position Programmatically In UIScrollView"
date: "2022-10-04"
categories: ["iOS", "Swift"]
tags: ["horizontalscrollview scroll to position", "swift scrollview scroll to top", "uiscrollview scroll to bottom", "uiscrollview scroll to top"]
wordpress_id: 1448
status: "publish"
permalink: "/ios/swift/how-to-scroll-to-a-position-programmatically-in-uiscrollview/"
---

In general we use `UIScrollView, UITableView or UICollectionView` & sometimes we have to scroll programmatically to Top or bottom, so we can achieve it by using `setContentOffset` where we set where exactly to scroll

Below are 4 helper methods which help in scrolling the Scroll view

1. UIScrollView scroll to bottom
2. UIScrollView scroll to Top
3. UIScrollView scroll to Right
4. UIScrollView scroll to Left

```swift
//MARK: - Scrolling UIScrollView to possible 4 directions..

extension UIScrollView {
    
    func scrollToBottom() {
        let bottomOffset = CGPoint(x: 0, y: self.contentSize.height - self.bounds.height + self.contentInset.bottom)
        self.setContentOffset(bottomOffset, animated: true)
    }
    
    func scrollToTop() {
        let topOffset = CGPoint.zero
        self.setContentOffset(topOffset, animated: true)
    }
    
    
    func scrollToRightEnd(animated: Bool) {
        if self.contentSize.width < self.bounds.size.width { return }
        let rightOffset = CGPoint(x: self.contentSize.width - self.bounds.size.width, y: 0)
        self.setContentOffset(rightOffset, animated: animated)
    }
    
    func scrollToLeftEnd(animated: Bool) {
        if self.contentSize.width < self.bounds.size.width { return }
        let leftOffset = CGPoint.zero
        self.setContentOffset(leftOffset, animated: animated)
    }
    
}
```

## Example Usage :

```swift
DispatchQueue.main.async {
    self.itemsScrollView.scrollToTop()
}
```

You can Test on [This ScrollView project:](https://github.com/janeshsutharios/iOS-Playground/tree/main/iOS_Tutorials/UIScrollView_iOS_Demo)
