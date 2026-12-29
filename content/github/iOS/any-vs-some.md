# any vs some in Swift — From Payment Gateways to SwiftUI

Both `any` and `some` allow us to work with protocols while hiding concrete implementation details.

| | `any` | `some` |
|---|---|---|
| Technical name | Existential type | Opaque type |
| Concrete type | Can vary at runtime | Type identity is preserved |
| Performance | May introduce runtime overhead | Generally easier to optimize |
| Common usage | Dependency injection, collections | SwiftUI, generics |

## Example — Payment Gateway

```swift
protocol PaymentGateway {
    func pay(amount: Int)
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
```

## 1. Using `any`

Allows returning different conforming types at runtime.

```swift
func gateway(usePayPal: Bool) -> any PaymentGateway {
    if usePayPal {
        return PayPal()
    }
    return Stripe()
}
```

**Usage**

```swift
gateway(usePayPal: true).pay(amount: 500)
// Paid ₹500 using PayPal

gateway(usePayPal: false).pay(amount: 500)
// Paid ₹500 using Stripe
```

## 2. Using `some`

The function must return a consistent underlying concrete type.

```swift
func gateway() -> some PaymentGateway {
    Stripe()
}
```

The following example won't compile.

```swift
func gateway(usePayPal: Bool) -> some PaymentGateway {
    if usePayPal {
        return PayPal()
    }
    return Stripe() // ❌ Different underlying type
}
```

**Why?** An opaque return type requires the same underlying concrete type across all return paths for a given generic specialization.

## 3. Using `some` as a function parameter

```swift
func checkout(using gateway: some PaymentGateway) {
    gateway.pay(amount: 500)
}
```

This is equivalent to a generic function.

```swift
func checkout<T: PaymentGateway>(using gateway: T) {
    gateway.pay(amount: 500)
}
```

Both calls are valid.

```swift
checkout(using: Stripe())
checkout(using: PayPal())
```

Each function call can use a different concrete type.

## 4. Using `any` in collections

```swift
let gateways: [any PaymentGateway] = [
    Stripe(),
    PayPal()
]

for gateway in gateways {
    gateway.pay(amount: 500)
}

// Paid ₹500 using Stripe
// Paid ₹500 using PayPal
```

Different conforming types can coexist in the same collection.

## 5. SwiftUI — `some View` vs `any View` vs `AnyView`

Let's understand how SwiftUI defines the `View` protocol.

```swift
// Simplified declaration
protocol View {
    associatedtype Body: View

    var body: Body { get }
}
```

Notice `associatedtype Body: View`.

SwiftUI requires `Body` to be a specific type that conforms to `View`.

### ✅ Using `Text`

```swift
struct HomeView: View {
    var body: Text {
        Text("Hello")
    }
}
```

This works because `Text` conforms to `View`.

### ✅ Using `some View`

```swift
struct HomeView: View {
    var body: some View {
        Text("Hello")
    }
}
```

The compiler infers `Text` as the underlying type.

Now imagine a more complex UI.

```swift
struct HomeView: View {
    var body: some View {
        VStack {
            Text("Hello")
            Image(systemName: "star")
        }
    }
}
```

The underlying type could look something like this.

```swift
VStack<TupleView<(Text, Image)>>
```

Imagine writing that manually every time your UI changes!

`some View` allows the compiler to infer and preserve the underlying type.

### ❌ Using `any View`

```swift
struct HomeView: View {
    var body: any View {
        Text("Hello")
    }
}
```

**Compiler error**

```text
Type 'HomeView' does not conform to protocol 'View'
```

Why?

`any View` is an existential container that can hold values conforming to `View`.

However, **`any View` itself does not conform to `View`**, so it cannot satisfy the `Body` associated type requirement.

### ✅ Using `AnyView`

```swift
struct HomeView: View {
    var body: AnyView {
        AnyView(Text("Hello"))
    }
}
```

This works because `AnyView` is a concrete SwiftUI struct that conforms to `View` and provides type erasure.

### Comparison

| Declaration | Type | Valid for `body`? |
|---|---|---|
| `Text` | Concrete type | ✅ |
| `Image` | Concrete type | ✅ |
| `some View` | Opaque type | ✅ |
| `any View` | Existential type | ❌ |
| `AnyView` | Type-erasing wrapper | ✅ |

**Key takeaway:** SwiftUI requires a `Body` type that itself conforms to `View`. Simply holding a value that conforms to `View` isn't sufficient.

## 6. When to use which?

| Scenario | Prefer |
|---|---|
| SwiftUI body | `some View` |
| Runtime dependency selection | `any PaymentGateway` |
| Heterogeneous collection | `[any PaymentGateway]` |
| Generic function parameter | `some PaymentGateway` |
| Fixed but hidden return type | `some PaymentGateway` |
| Explicit SwiftUI type erasure | `AnyView` |

## 7. Common interview question

**Who decides the concrete type?**

| Declaration | Who decides? |
|---|---|
| `func make() -> some PaymentGateway` | Function implementation |
| `func pay(using gateway: some PaymentGateway)` | Caller, per function call |
| `func make() -> any PaymentGateway` | Function implementation, potentially at runtime |

## 🧠 Memory trick

- **`any`** — I can hold different conforming types.
- **`some`** — I preserve a specific type without spelling it out.
- **`AnyView`** — I wrap and erase the underlying view type.

## References

- [Swift — Opaque and Boxed Protocol Types](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/opaquetypes/)
- [Apple — View](https://developer.apple.com/documentation/swiftui/view)
- [Apple — AnyView](https://developer.apple.com/documentation/swiftui/anyview)
