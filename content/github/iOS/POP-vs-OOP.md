# Protocol-Oriented Programming vs Object-Oriented Programming in Swift

A profile screen needs two things. UIKit should call `viewDidLoad()` when the view loads, and analytics should record the screen name. Would you put both behaviors in a base class?

I’d inherit from `UIViewController` for the lifecycle and adopt a `Trackable` protocol for analytics. The same screen can use both styles of programming.

## POP vs OOP at a glance

**Object-oriented programming (OOP)** organizes code around objects that manage state and behavior. **Protocol-oriented programming (POP)** starts with a capability that several types can provide.

| Question | OOP | POP |
| --- | --- | --- |
| Where do I start? | Which object owns this state and behavior? | What does the caller need this type to do? |
| How can I share behavior? | Delegate to another object or inherit from a superclass. | Provide a default implementation in a protocol extension. |
| Where does state live? | A class can store properties that its subclasses inherit. | A protocol can require a property. The conforming type supplies it. |
| What can I combine? | A Swift class has at most one direct superclass. | A class, struct, enum or actor can adopt multiple protocols. |

A class can conform to a protocol and still have reference semantics. Adopting a protocol doesn’t turn an object into a value type.

## 1. FoodCart payments

Checkout needs to accept UPI and card payments. These examples simulate a ₹500 payment by printing a message. Run each version separately.

### A class hierarchy

```swift
class Payment {
    func pay(amount: Int) {
        fatalError("Subclass must override pay(amount:)")
    }
}

final class UPIPayment: Payment {
    override func pay(amount: Int) {
        print("Paid ₹\(amount) using UPI")
    }
}

final class CardPayment: Payment {
    override func pay(amount: Int) {
        print("Paid ₹\(amount) using Card")
    }
}

let payment: Payment = UPIPayment()
payment.pay(amount: 500) // Paid ₹500 using UPI
```

There’s a trap here. If you add `class WalletPayment: Payment {}`, Swift accepts it. Calling `pay(amount:)` on that wallet crashes because it inherits the placeholder. The base class has no useful payment behavior to share.

### A protocol with a required method

```swift
protocol Payment {
    func pay(amount: Int)
}

struct UPIPayment: Payment {
    func pay(amount: Int) {
        print("Paid ₹\(amount) using UPI")
    }
}

struct CardPayment: Payment {
    func pay(amount: Int) {
        print("Paid ₹\(amount) using Card")
    }
}

func checkout(using payment: any Payment) {
    payment.pay(amount: 500)
}

checkout(using: UPIPayment())  // Paid ₹500 using UPI
checkout(using: CardPayment()) // Paid ₹500 using Card
```

Now try `struct WalletPayment: Payment {}`. The compiler tells you exactly what’s missing. Checkout needs one operation, so a protocol with no default implementation fits.

**Architecture** — In Clean Architecture, the domain layer defines what checkout needs from a payment provider. Infrastructure adapters implement that contract using the payment SDKs. In MVVM, the view model calls the checkout use case and displays the result.

## 2. Screen tracking in UIKit

### Sharing analytics through a base class

```swift
import UIKit

class BaseViewController: UIViewController {
    func trackScreen() {
        print("Tracking: \(type(of: self))")
    }
}

final class HomeViewController: BaseViewController {
    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        trackScreen() // Tracking: HomeViewController
    }
}
```

This works for Home. Now Orders needs the same tracking method, but it already subclasses `UITableViewController`. It can’t also inherit from `BaseViewController`.

### Sharing analytics through a protocol extension

```swift
import UIKit

protocol Trackable {
    var screenName: String { get }
}

extension Trackable {
    func trackScreen() {
        print("Tracking: \(screenName)")
    }
}

final class HomeViewController: UIViewController, Trackable {
    let screenName = "Home"

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        trackScreen() // Tracking: Home
    }
}

final class OrdersViewController: UITableViewController, Trackable {
    let screenName = "Orders"

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        trackScreen() // Tracking: Orders
    }
}

struct CartViewModel: Trackable {
    let screenName = "Cart"
}

func trackCart() {
    CartViewModel().trackScreen() // Tracking: Cart
}
```

The extension can use `screenName` because every conforming type promises to provide it. The two controllers keep their UIKit behavior, and a struct can use the same tracking method. Explicit screen names also keep analytics events stable when you rename a Swift type.

**Architecture** — In MVVM, choose one place to record an appearance so the view and view model don’t count it twice. In a real app, send events through an injected analytics service and keep SDK calls in its adapter.

## When inheritance is more useful than a protocol

### UIKit expects a real view controller

```swift
import UIKit

final class ProductViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
    }
}
```

UIKit [calls viewDidLoad()](https://developer.apple.com/documentation/uikit/uiviewcontroller/viewdidload%28%29) after loading the controller’s view. The subclass inherits the view and the lifecycle. It can call `super` and add its own setup.

A protocol could require a method with the same name. It couldn’t make a plain Swift type acceptable to `UINavigationController.pushViewController(_:animated:)`. That API expects a `UIViewController` instance.

### A family of objects shares storage and rules

Suppose every bank account must reject nonpositive deposits, and only the account itself should update its balance. The base class can own both the stored balance and the rule for changing it.

```swift
class BankAccount {
    private(set) var balance = 0 // Whole rupees for this example

    final func deposit(_ amount: Int) {
        guard amount > 0 else { return }
        balance += amount
    }
}

final class SavingsAccount: BankAccount {
    var rewardEligible: Bool { balance >= 5_000 }
}

final class CurrentAccount: BankAccount {
    var meetsMinimumBalance: Bool { balance >= 10_000 }
}

let savings = SavingsAccount()
savings.deposit(5_000)
savings.deposit(-100)       // Ignored by the shared rule
print(savings.balance)       // 5000
print(savings.rewardEligible) // true

let current = CurrentAccount()
current.deposit(5_000)
print(current.meetsMinimumBalance) // false
```

Each account has its own balance. Both subclasses inherit the same storage definition and deposit behavior. `private(set)` protects the balance from direct writes by subclasses, and `final` prevents them from overriding the deposit rule.

A protocol can require `var balance: Int { get }`, but a [protocol extension can’t add stored instance properties](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/extensions/). If unrelated types also need this behavior, consider giving each one a separate balance component instead.

## A quick decision guide

| What do you need? | Start with |
| --- | --- |
| A UIKit screen with framework lifecycle hooks | Inheritance |
| One base implementation that protects shared rules for a family of subtypes | Inheritance |
| A payment contract that different providers must implement | A protocol |
| Reusable behavior across unrelated screens and structs | A protocol extension |
| A policy that can change while an object is alive | Composition |

**Memory trick** — Inheritance describes what a type **is**. A protocol describes what it **can do**. Composition describes what it **has**.

For more Swift examples, see [Object-Oriented Programming](https://janeshsutharios.github.io/TechBlogs/iOS/OOPS-Concepts/OOPS-Concepts), [Protocol-Oriented Programming](https://janeshsutharios.github.io/TechBlogs/iOS/OOPS-Concepts/POP-Conccepts) and [Composition vs Inheritance](https://janeshsutharios.github.io/TechBlogs/iOS/Composition-vs-Inheritance).
