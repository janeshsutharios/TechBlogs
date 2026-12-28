# Composition vs Inheritance in Swift

A customer upgrades to premium while their cart is open. Delivery drops from ₹40 to ₹0. What changed about the customer?

Their account ID and cart are the same. Only the delivery rule changed. That’s a useful clue when choosing between inheritance and composition.

## The difference at a glance

| | Inheritance | Composition |
| --- | --- | --- |
| Relationship | **Is a** kind of something | **Has a** component or policy |
| Swift example | A profile screen is a `UIViewController`. | A profile screen has a loading indicator. |
| How it works | A subclass inherits or overrides behavior. | A type delegates work to a component it holds. |
| What can change? | A class has one direct superclass, fixed in its declaration. | A type can combine several components and replace them if its design allows it. |
| Swift types | Classes can inherit from classes. | Structs, classes and actors can all hold components. |

## 1. FoodCart delivery fees

### Inheritance

Suppose standard delivery costs ₹40 and premium members get free delivery. The amounts below are in whole rupees.

```swift
class Customer {
    func deliveryFee() -> Int { 40 }
}

final class PremiumCustomer: Customer {
    override func deliveryFee() -> Int { 0 }
}

let customer = PremiumCustomer()
print(customer.deliveryFee()) // 0
```

This works when we create the customer. Now consider an upgrade. An existing `Customer` instance can’t change its class to `PremiumCustomer`. Replacing the instance means deciding what happens to its cart and to any screen still holding the original instance.

### Composition

Give the customer a delivery policy. Checkout can ask for the fee without knowing which membership the customer has.

```swift
protocol DeliveryPolicy {
    func fee() -> Int
}

struct StandardDelivery: DeliveryPolicy {
    func fee() -> Int { 40 }
}

struct FreeDelivery: DeliveryPolicy {
    func fee() -> Int { 0 }
}

struct Customer {
    let id: Int
    var delivery: any DeliveryPolicy

    func deliveryFee() -> Int {
        delivery.fee()
    }
}

var customer = Customer(id: 42, delivery: StandardDelivery())
print(customer.deliveryFee()) // 40

// The customer upgrades with the cart still open.
customer.delivery = FreeDelivery()
print(customer.deliveryFee()) // 0
print(customer.id)            // 42
```

Run the two examples separately. Each defines its own `Customer`.

Try changing the policy back to `StandardDelivery()`. The same call to `deliveryFee()` returns 40 again. The `var` lets us replace the policy, and `any DeliveryPolicy` lets us use either implementation.

If the app only needs two fixed fees, a membership enum with a computed fee may be simpler. Separate policies help when the calculations vary independently.

## 2. A loading indicator in UIKit

### Sharing behavior through a base class

A profile screen needs a spinner while it loads. One option is to give every screen that needs a spinner the same superclass.

```swift
import UIKit

class BaseViewController: UIViewController {
    private let spinner = UIActivityIndicatorView(style: .medium)

    override func viewDidLoad() {
        super.viewDidLoad()
        navigationItem.rightBarButtonItem =
            UIBarButtonItem(customView: spinner)
    }

    func setLoading(_ active: Bool) {
        if active {
            spinner.startAnimating()
        } else {
            spinner.stopAnimating()
        }
    }
}

final class ProfileViewController: BaseViewController {}
```

Now the orders screen needs the same behavior. It already inherits from `UITableViewController`. Swift allows only one direct superclass, so it can’t also inherit from `BaseViewController`.

### Sharing behavior through a component

Extract the spinner and its behavior. Each screen keeps its own UIKit superclass and supplies its own navigation item.

```swift
import UIKit

@MainActor
final class LoadingIndicator {
    private let spinner = UIActivityIndicatorView(style: .medium)

    func install(on item: UINavigationItem) {
        item.rightBarButtonItem = UIBarButtonItem(customView: spinner)
    }

    func setLoading(_ active: Bool) {
        if active {
            spinner.startAnimating()
        } else {
            spinner.stopAnimating()
        }
    }
}

final class ProfileViewController: UIViewController {
    private let loader = LoadingIndicator()

    override func viewDidLoad() {
        super.viewDidLoad()
        loader.install(on: navigationItem)
    }

    func refresh(using load: () async throws -> Void) async throws {
        loader.setLoading(true)
        defer { loader.setLoading(false) }
        try await load()
    }
}

final class OrdersViewController: UITableViewController {
    private let loader = LoadingIndicator()

    override func viewDidLoad() {
        super.viewDidLoad()
        loader.install(on: navigationItem)
    }

    func setLoading(_ active: Bool) {
        loader.setLoading(active)
    }
}
```

Each screen owns its own spinner. In `refresh(using:)`, `defer` stops the spinner whether loading succeeds or throws. This example assumes one refresh at a time and a free slot on the right of the navigation bar.

Notice that the second design uses **both** techniques. UIKit supplies the screen behavior through inheritance. The screen gets its loading behavior through composition. A concrete component is enough here, so we can skip the protocol.

## Where each fits in iOS architecture

| Context | Practical choice |
| --- | --- |
| Clean Architecture | Keep the delivery policy in the domain layer. Give the checkout use case the rules and repositories it needs. |
| MVVM | Give a cart view model a pricing component. A test can supply a fixed fee and check the displayed total. |
| SwiftUI | Compose a `CartView` from smaller views such as `CartRow` and `Bill`. |
| UIKit | Subclass the appropriate view controller and share optional behavior through components. |

## Which should I choose?

Ask two questions during code review.

1. **Can I use this subtype everywhere the parent is expected?** A subclass should keep the parent’s promises. That’s the [Liskov Substitution Principle](https://janeshsutharios.github.io/TechBlogs/iOS/SOLID-Swift#3-liskov-substitution-principle).
2. **Could this behavior change independently or be useful to unrelated types?** A replaceable delivery policy and a reusable loading indicator are both good candidates for composition.

**Memory trick** — Inheritance describes what something **is**. Composition describes what it **has**.
