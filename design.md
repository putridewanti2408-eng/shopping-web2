# Design Document

## Overview

A client-side shopping website built with Vanilla HTML, CSS, and JavaScript. All data is stored in `localStorage` for persistence across page reloads within the same browser. The application is a multi-page static site (no build tools required) with separate HTML pages for each major view, sharing a common JS module for state management.

## Architecture

### Technology Stack

- **Language**: JavaScript (ES6+)
- **Markup**: HTML5
- **Styling**: CSS3
- **Persistence**: `localStorage` for cart, session, orders, products, and accounts
- **No frameworks, no build tools, no backend**

### File Structure

```
index.html                  # Storefront / product catalog
product.html                # Product detail page
cart.html                   # Shopping cart
checkout.html               # Checkout form
order-confirmation.html     # Order confirmation
account/
  register.html             # Customer registration
  login.html                # Customer login
  profile.html              # Profile management
  orders.html               # Customer order history
  order-detail.html         # Customer order detail
admin/
  index.html                # Admin dashboard / product management
  orders.html               # Admin order list
  order-detail.html         # Admin order detail
css/
  styles.css                # Global styles
js/
  store.js                  # Central state management (localStorage wrapper)
  auth.js                   # Authentication helpers
  catalog.js                # Catalog page logic
  product.js                # Product detail page logic
  cart.js                   # Cart page logic
  checkout.js               # Checkout page logic
  confirmation.js           # Order confirmation page logic
  account.js                # Account pages logic (register, login, profile, orders)
  admin.js                  # Admin pages logic
  seed.js                   # Initial seed data for products
```

### Data Models

#### Product
```javascript
{
  id: string,           // UUID
  name: string,
  description: string,
  price: number,        // in IDR, 1000–15000
  image: string,        // URL or relative path
  stock: number         // >= 0
}
```

#### CartItem
```javascript
{
  productId: string,
  quantity: number      // >= 1
}
```

#### Cart (stored per session in localStorage)
```javascript
{
  items: CartItem[]
}
```

#### Order
```javascript
{
  id: string,           // UUID
  customerId: string | null,  // null for guest
  customerName: string,
  address: string,
  phone: string,
  items: CartItem[],
  totalPrice: number,
  timestamp: string,    // ISO 8601
  status: string        // "pending" | "processing" | "shipped" | "delivered"
}
```

#### Account
```javascript
{
  id: string,           // UUID
  email: string,
  displayName: string,
  passwordHash: string, // simple hash for demo purposes
  address: string,
  phone: string,
  role: "customer" | "admin"
}
```

#### Review
```javascript
{
  id: string,           // UUID
  productId: string,
  customerId: string,
  reviewerName: string,
  rating: number,       // 1–5
  text: string,
  timestamp: string     // ISO 8601
}
```

### localStorage Keys

| Key | Value |
|-----|-------|
| `sw_products` | `Product[]` |
| `sw_cart` | `Cart` |
| `sw_orders` | `Order[]` |
| `sw_accounts` | `Account[]` |
| `sw_reviews` | `Review[]` |
| `sw_session` | `{ accountId: string } \| null` |

---

## Component Design

### store.js — Central State Module

Provides typed read/write helpers over `localStorage`:

```javascript
function getProducts(): Product[]
function saveProducts(products: Product[]): void
function getCart(): Cart
function saveCart(cart: Cart): void
function getOrders(): Order[]
function saveOrders(orders: Order[]): void
function getAccounts(): Account[]
function saveAccounts(accounts: Account[]): void
function getReviews(): Review[]
function saveReviews(reviews: Review[]): void
function getSession(): { accountId: string } | null
function saveSession(session): void
function clearSession(): void
function generateId(): string   // returns UUID v4
```

### auth.js — Authentication Helpers

```javascript
function getCurrentUser(): Account | null
function requireAuth(redirectTo: string): void   // redirects if not logged in
function requireAdmin(): void                    // redirects if not admin
function hashPassword(password: string): string  // simple hash
function logout(): void
```

### seed.js — Initial Data

Seeds `sw_products` with up to 30 clothing items (prices Rp 1.000–Rp 15.000) if the key does not already exist. Also seeds a default admin account if none exists.

---

## Page Designs

### index.html — Storefront

- On load: reads products from `store.js`, renders product cards
- Each card shows: name, image, price (formatted IDR), availability badge
- Out-of-stock products show "Out of Stock" label; add-to-cart button disabled
- Search input filters by name/description (case-insensitive, live)
- Price range filter (min/max inputs or preset ranges)
- "No products found" message when filter yields empty results
- Clear filters button restores full catalog
- Clicking a product navigates to `product.html?id={id}`

### product.html — Product Detail

- Reads `?id` param, loads product from store
- Displays: name, image, description, price, stock count
- Quantity selector (1 to available stock)
- "Add to Cart" button — validates stock, updates cart in localStorage, shows feedback
- Reviews section: lists all reviews for this product
  - Each review: reviewer name, star rating, review text, timestamp
  - Search field filters reviews by text (case-insensitive)
  - Star rating filter (1–5 or "All")
  - "No reviews found" when filters yield empty
  - Clear filters restores full review list
- Submit review form (visible only when logged in): star rating select + text area + submit
  - Validates rating 1–5 and non-empty text
  - On success: saves review, re-renders list

### cart.html — Shopping Cart

- Reads cart from localStorage, renders items
- Each row: product name, unit price, quantity input, line total, remove button
- Updating quantity to 0 removes the item
- Subtotal updates immediately on any change
- "Proceed to Checkout" button navigates to `checkout.html`
- Empty cart state shown when no items

### checkout.html — Checkout

- Displays order summary (items, quantities, prices, total)
- Form: full name, delivery address, phone number
- If logged in, pre-fills from account profile
- Client-side validation: all fields required
- On valid submit: creates Order in localStorage, clears cart, redirects to `order-confirmation.html?id={orderId}`

### order-confirmation.html — Confirmation

- Reads `?id` param, loads order from store
- Displays: Order ID, items, total, customer details, timestamp

### account/register.html

- Form: email, display name, password (min 8 chars)
- Validates: all fields required, email unique, password length
- On success: creates Account, sets session, redirects to storefront

### account/login.html

- Form: email, password
- Validates credentials; on success sets session, redirects to storefront
- Generic error on invalid credentials

### account/profile.html

- Requires auth (redirects to login if not)
- Displays and allows editing: display name, address, phone
- On save: persists to account in localStorage, shows confirmation

### account/orders.html

- Requires auth
- Lists all orders for current customer, sorted by timestamp descending
- Each row: Order ID, date, total, status — links to `account/order-detail.html?id={id}`

### account/order-detail.html

- Requires auth
- Displays: Order ID, items with quantities and prices, total, delivery address, timestamp

### admin/index.html — Admin Product Management

- Requires admin auth
- Lists all products in a table: name, price, stock, actions (edit, delete)
- "Add Product" form: name, description, price, image URL, stock
  - Validates price range (1000–15000), catalog limit (max 30)
- Edit product: inline or modal form
- Delete: removes product, shows confirmation
- Stock updates reflect immediately

### admin/orders.html — Admin Order List

- Requires admin auth
- Lists all orders sorted by timestamp descending
- Each row: Order ID, customer name, total, status, timestamp

### admin/order-detail.html — Admin Order Detail

- Requires admin auth
- Displays full order details
- Status dropdown: pending / processing / shipped / delivered
- Save status button persists change, updates list view

---

## Correctness Properties

### Property 1: Cart subtotal consistency
For any cart state, the displayed subtotal must equal the sum of (unit price × quantity) for all cart items.
- `subtotal = cart.items.reduce((sum, item) => sum + getProduct(item.productId).price * item.quantity, 0)`
- Validates: Requirements 2.2, 2.4

### Property 2: Price range invariant
Every product in the catalog must have a price in the range [1000, 15000].
- `products.every(p => p.price >= 1000 && p.price <= 15000)`
- Validates: Requirements 1.3, 5.2

### Property 3: Catalog size invariant
The catalog must never contain more than 30 products.
- `products.length <= 30`
- Validates: Requirements 1.1, 5.2, 5.3

### Property 4: Stock non-negativity
A product's stock count must never go below zero.
- `products.every(p => p.stock >= 0)`
- Validates: Requirements 1.4, 2.6

### Property 5: Cart quantity vs stock
For every cart item, the quantity must not exceed the product's available stock.
- `cart.items.every(item => item.quantity <= getProduct(item.productId).stock)`
- Validates: Requirements 2.6

### Property 6: Order total consistency
For any order, the stored total price must equal the sum of (unit price × quantity) for all order items at the time of order creation.
- `order.totalPrice === order.items.reduce((sum, item) => sum + price(item) * item.quantity, 0)`
- Validates: Requirements 3.1, 3.4

### Property 7: Review rating range
Every stored review must have a rating in the range [1, 5].
- `reviews.every(r => r.rating >= 1 && r.rating <= 5)`
- Validates: Requirements 8.7, 8.9

### Property 8: Session–account consistency
If a session exists, the referenced account ID must correspond to an existing account.
- `session === null || accounts.some(a => a.id === session.accountId)`
- Validates: Requirements 7.4, 7.8

