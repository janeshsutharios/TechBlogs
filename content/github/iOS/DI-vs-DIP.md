# Dependency Injection vs Dependency Inversion in Swift

| | Dependency Injection (DI) | Dependency Inversion (DIP) |
| --- | --- | --- |
| Definition | Supply dependencies from outside. | Make business logic depend on abstractions. |
| Type | Design technique | SOLID principle |
| Focus | How a dependency is provided | What the code depends on |

## Payment gateway example

### 1. Without DI or DIP

```swift
class Razorpay {
    func pay(amount: Int) {
        print("Paid ₹\(amount) using Razorpay")
    }
}

class CheckoutService {
    private let gateway = Razorpay()

    func checkout(amount: Int) {
        gateway.pay(amount: amount)
    }
}
```

`CheckoutService` creates its own gateway and depends directly on Razorpay.

### 2. With DI only

Keep `Razorpay` and replace `CheckoutService`.

```swift
class CheckoutService {
    private let gateway: Razorpay

    init(gateway: Razorpay) { // DI
        self.gateway = gateway
    }

    func checkout(amount: Int) {
        gateway.pay(amount: amount)
    }
}
```

The caller supplies the gateway, but switching to Stripe still requires editing `CheckoutService`.

### 3. With DI and DIP

Run this version on its own. The gateways simulate payments by printing messages.

```swift
protocol PaymentGateway {
    func pay(amount: Int)
}

struct Razorpay: PaymentGateway {
    func pay(amount: Int) {
        print("Paid ₹\(amount) using Razorpay")
    }
}

struct Stripe: PaymentGateway {
    func pay(amount: Int) {
        print("Paid ₹\(amount) using Stripe")
    }
}

struct PayPal: PaymentGateway {
    func pay(amount: Int) {
        print("Paid ₹\(amount) using PayPal")
    }
}

class CheckoutService {
    // DIP — Checkout depends on a protocol.
    private let gateway: PaymentGateway

    // DI — The caller supplies the gateway.
    init(gateway: PaymentGateway) {
        self.gateway = gateway
    }

    func checkout(amount: Int) {
        gateway.pay(amount: amount)
    }
}
```

**Usage**

```swift
let service = CheckoutService(gateway: Stripe())
service.checkout(amount: 500)
// Paid ₹500 using Stripe

let paypal = CheckoutService(gateway: PayPal())
paypal.checkout(amount: 500)
// Paid ₹500 using PayPal
```

Switch providers without modifying `CheckoutService`.

## Clean Architecture

| Layer | Component |
| --- | --- |
| Domain | `PaymentGateway` and `CheckoutService` |
| Infrastructure | `Razorpay`, `Stripe` and `PayPal` |
| Presentation | `CheckoutViewModel` |
| AppContainer | Selects and injects the gateway |

## Memory trick

- **DI** — Who provides it?
- **DIP** — What do I depend on?
