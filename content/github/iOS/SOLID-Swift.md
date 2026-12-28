**SOLID principles with Swift**

SOLID represents 5 five design principles intended to make [object-oriented](https://en.wikipedia.org/wiki/Object-oriented) designs more understandable, flexible, and [maintainable](https://en.wikipedia.org/wiki/Software_maintenance).  

1. **S**ingle Responsibility Principle  
2. **O**pen/Closed Principle  
3. **L**iskov Substitution Principle  
4. **I**nterface Segregation  
5. **D**ependency Inversion  

Let's discuss one by one.

---

#### 1. **Single Responsibility Principle**

Every class should have only one responsibility.  

Example: `UserProfileManager` is a single responsibility class which has `getUserProfile` function.

```swift
class UserProfileManager {
    func getUserProfile(userId: String) -> UserProfile {
        // Retrieve user profile from database
    }
}
````

---

#### 2. **Open/Closed Principle**

Software entities such as classes, modules, and functions should be open for extension but closed for modification.
Or in other words, the behavior of a "module" should be extendable without modifying its source code.

Example: Processing different types of orders.

```swift
// Base class representing an order
class Order {
    var totalAmount: Double
    
    init(totalAmount: Double) {
        self.totalAmount = totalAmount
    }
    
    func calculateDiscount() -> Double {
        return 0
    }
}

// Subclass representing a standard order
class StandardOrder: Order {
    override func calculateDiscount() -> Double {
        return 0
    }
}

// Subclass representing a bulk order
class BulkOrder: Order {
    override func calculateDiscount() -> Double {
        return totalAmount * 0.1
    }
}

/// Example usage
let bulkOrder = BulkOrder(totalAmount: 100)
print("bulkOrder-Discount", bulkOrder.calculateDiscount()) // prints 10
```

Closed for modification: instead of editing existing code, extend functionality.

```swift
// Subclass representing a promotional order
class PromotionalOrder: Order {
    let promotionalDiscount: Double
    
    init(totalAmount: Double, promotionalDiscount: Double) {
        self.promotionalDiscount = promotionalDiscount
        super.init(totalAmount: totalAmount)
    }
    
    override func calculateDiscount() -> Double {
        return totalAmount - promotionalDiscount
    }
}

// Usage 
let userWithPromotion = PromotionalOrder(totalAmount: 100, promotionalDiscount: 10)
print("promotion-Discount", userWithPromotion.calculateDiscount()) // prints 90
```

---

#### 3. **Liskov Substitution Principle**

Functions that use references to base classes must be able to use objects of derived classes without knowing it.

Banking example:

```swift
// Base class representing a bank account
class AccountParentClass {
    var balance: Double
    
    init(balance: Double) {
        self.balance = balance
    }
    
    func calculateInterest() -> Double {
        fatalError("Method must be overridden by subclasses")
    }
}

class CurrentAccount: AccountParentClass {
    override func calculateInterest() -> Double {
        return 0
    }
}

class SavingsAccount: AccountParentClass {
    let interestRate: Double
    
    init(balance: Double, interestRate: Double) {
        self.interestRate = interestRate
        super.init(balance: balance)
    }
    
    override func calculateInterest() -> Double {
        return balance * interestRate
    }
}

func printInterest(account: AccountParentClass) {
    let interest = account.calculateInterest()
    print("Interest:", interest)
}

let checking = CurrentAccount(balance: 1000)
let savings = SavingsAccount(balance: 2000, interestRate: 0.05)

printInterest(account: checking) // Interest: 0
printInterest(account: savings)  // Interest: 100
```

---

#### 4. **Interface Segregation Principle (ISP)**

Clients should not be forced to depend upon methods they do not use.
Instead of one large interface, have smaller, specific ones.

Example: Smart Home environment with lights & cameras.

```swift
protocol Switchable {
    func turnOn()
    func turnOff()
}

protocol VideoCapable {
    func startRecording()
    func stopRecording()
}

class SmartLight: Switchable {
    func turnOn() { print("Light turned on") }
    func turnOff() { print("Light turned off") }
}

class Thermostat: Switchable {
    func turnOn() { print("Thermostat turned on") }
    func turnOff() { print("Thermostat turned off") }
}

class SecurityCamera: Switchable, VideoCapable {
    func turnOn() { print("Camera turned on") }
    func turnOff() { print("Camera turned off") }
    func startRecording() { print("Recording started") }
    func stopRecording() { print("Recording stopped") }
}
```

---

#### 5. **Dependency Inversion Principle**

High-level modules should not depend on low-level modules. Both should depend on abstractions.
Abstractions should not depend on details. Details should depend on abstractions.

Example: **Notification System**

```swift
// Abstraction
protocol NotificationService {
    func sendNotification(message: String, toUser: String)
}
```

Concrete email implementation:

```swift
class EmailNotificationService: NotificationService {
    func sendNotification(message: String, toUser: String) {
        print("Sending email to \(toUser) with message: \(message)")
    }
}
```

Adding SMS without modifying existing code:

```swift
class SMSNotificationService: NotificationService {
    func sendNotification(message: String, toUser: String) {
        print("Sending SMS to \(toUser) with message: \(message)")
    }
}
```

High-level module depends only on abstraction:

```swift
class UserNotificationManager {
    let notificationService: NotificationService
    
    init(notificationService: NotificationService) {
        self.notificationService = notificationService
    }
    
    func notifyUser(message: String, user: String) {
        notificationService.sendNotification(message: message, toUser: user)
    }
}
```

Usage:

```swift
let emailService = EmailNotificationService()
let userManagerWithEmail = UserNotificationManager(notificationService: emailService)
userManagerWithEmail.notifyUser(message: "Welcome!", user: "user@example.com")

let smsService = SMSNotificationService()
let userManagerWithSMS = UserNotificationManager(notificationService: smsService)
userManagerWithSMS.notifyUser(message: "Your code is 1234", user: "+123456789")
```

---

## Swift and iOS design principles cheat sheet

| Principle | Meaning | Swift example | Memory trick |
| --- | --- | --- | --- |
| **S** · Single Responsibility | Give a type one reason to change. | `UserProfileRepository` loads profiles. `ProfileValidator` checks the fields. | One role, one reason to change. |
| **O** · Open/Closed | Allow new behavior without changing stable logic. | Add `PromotionalOrder` alongside `BulkOrder`. Checkout still calls `calculateDiscount()`. | Where can I plug in a new rule? |
| **L** · Liskov Substitution | Every implementation must honor the contract the caller relies on. | `printInterest(account:)` works for both current and savings accounts. Zero is a valid interest amount. | Swap without surprises. |
| **I** · Interface Segregation | Give clients only the operations they need. | A light needs `Switchable`. A security camera can also adopt `VideoCapable`. | Take only what you need. |
| **D** · Dependency Inversion | Business logic and technical details depend on a shared abstraction. | `UserNotificationManager` uses `NotificationService`. Email and SMS adapters implement it. | Depend on a contract. |
| **DRY** · Don’t Repeat Yourself | Keep one source of truth for each rule. | Login and registration share an `EmailValidator` when both use the same acceptance rules. | One rule, one place. |
| **KISS** · Keep It Simple, Stupid | Choose the simplest correct solution. | Use `transactions.filter { $0.isDebit }` to find debit transactions. | Can I make this easier to read? |
| **YAGNI** · You Aren’t Gonna Need It | Build what the current requirement calls for. | Ship PDF statements. Add CSV export when customers need it. | Do we need this today? |
| **SoC** · Separation of Concerns | Give each concern a clear home. | A SwiftUI view renders the bill, a view model prepares the text, and a pricing rule calculates the total. | What belongs where? |

### What to look for in a code review

| If you see this in a pull request… | Consider |
| --- | --- |
| One class changes whenever either the delivery fee or the receipt wording changes. | **SRP** |
| Every payment provider requires another case in the same checkout switch. | **OCP** |
| A subtype calls `fatalError("Not supported")` for an operation its parent promises. | **LSP** |
| A kitchen printer implements an empty `refund()` just to satisfy a protocol. | **ISP** |
| A checkout use case creates a concrete Firebase client directly. | **DIP** |
| A change to one delivery rule requires edits in five screens. | **DRY** |
| A simple calculation takes five layers of calls to follow. | **KISS** |
| A PDF-only feature includes unused Excel and CSV exporters. | **YAGNI** |
| A SwiftUI view sends network requests, queries the database and calculates prices. | **SoC** |

### Common interview questions

| Principles | How do they differ? |
| --- | --- |
| **SRP vs SoC** | SRP asks why a type changes. SoC asks where each concern belongs. |
| **OCP vs LSP** | OCP asks whether you can add a discount. LSP asks whether every discount returns what checkout expects. |
| **ISP vs DIP** | ISP asks which operations a client needs. DIP asks which direction the dependencies point. |
| **KISS vs YAGNI** | KISS asks whether the solution could be simpler. YAGNI asks whether the feature is needed today. |
| **DRY vs SRP** | DRY keeps one rule in one place. SRP separates rules that change for independent reasons. |

**Review tip** — Ask what the next change would require. If a new abstraction makes that change harder to understand or test, keep the simpler design.
