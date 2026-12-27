---
title: "How to add UIScrollView Constraints"
date: "2022-08-21"
categories: ["iOS", "Swift"]
tags: ["ios", "Scroll list", "swift", "UISCrollView"]
wordpress_id: 962
status: "publish"
permalink: "/ios/swift/adding-scrollview-constraints/"
---

1. Drag *UIScrollView* to *storyboard*
2. Add *leading, trailing, top, bottom* of *UIScrollView*
3. Add UIView Inside *UIScrollView* & Rename it to *scrollContainerView*
4. Add *leading, trailing, top, bottom* of *UIScrollView* with parent *UIScrollView*
5. Add Equal Width content of *scrollContainerView* with respect to *UIScrollVIew*
6. Add objects to the *scrollContainerView* - i have added two button make sure *leading trailing top & bottom* is set with respect to the *scrollContainerView*
7. Make sure the to add last item(*UIButton*) constraint to bottom of the *scrollContainerView*

> The [Source code is here](https://github.com/janeshsutharios/iOS-Playground/tree/main/iOS_Tutorials/UIScrollView_iOS_Demo)
> 
>  
> 
> Note: If you need horizontal scroll make scrollContainerView equal height constraint with UIScrollView

Here is the Youtube video of the same process. --

[Watch on YouTube](https://www.youtube.com/watch?v=4zG1hvwJ7G8)
