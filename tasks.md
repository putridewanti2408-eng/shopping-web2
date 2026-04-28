# Implementation Plan: Shopping Website

## Overview

Implement a client-side shopping website using Vanilla HTML, CSS, and JavaScript with `localStorage` for all persistence. The implementation proceeds from the data layer outward: seed data and state management first, then page-by-page feature implementation, finishing with admin and account flows.

## Tasks

- [ ] 1. Set up project structure, seed data, and core state module
  - Create the full directory and file skeleton (`css/`, `js/`, `admin/`, `account/`)
  - Create `css/styles.css` with base layout, card, form, button, and badge styles
  - Create `js/store.js` implementing all `localStorage` read/write helpers and `generateId()`
  - Create `js/seed.js` that seeds up to 30 clothing products (prices Rp 1.000–Rp 15.000) and a default admin account into `localStorage` if not already present
  - _Requirements: 1.1, 1.3, 5.1_

- [-] 2. Implement authentication module and account pages
  - [ ] 2.1 Create `js/auth.js` with `getCurrentUser`, `requireAuth`, `requireAdmin`, `hashPassword`, and `logout` helpers
    - `requireAuth(redirectTo)` reads session from store and redirects if null
    - `requireAdmin()` additionally checks `role === "admin"`
    - _Requirements: 5.1, 7.4, 7.8_

  - [ ] 2.2 Create `account/register.html` and wire registration logic in `js/account.js`
    - Validate all fields required, email uniqueness, password ≥ 8 chars
    - On success: create Account in store, set session, redirect to storefront
    - Display field-level validation errors
    - _Requirements: 7.1, 7.2, 7.3_

  - [ ] 2.3 Create `account/login.html` and wire login logic
    - Validate credentials; set session on success; redirect to storefront
    - Show generic "invalid credentials" error on failure
    - _Requirements: 7.4, 7.5_

  - [ ]* 2.4 Write property test for session–account consistency (Property 8)
    - **Property 8: Session–account consistency**
    - **Validates: Requirements 7.4, 7.8**

- [ ] 3. Implement product catalog (storefront)
  - [ ] 3.1 Create `index.html` and `js/catalog.js`
    - On load: call `seed.js`, read products from store, render product cards
    - Each card: name, image, price (IDR formatted), availability badge
    - Out-of-stock products show "Out of Stock" label; add-to-cart button disabled
    - Clicking a card navigates to `product.html?id={id}`
    - _Requirements: 1.1, 1.2, 1.4_

  - [ ] 3.2 Add search and price filter to catalog page
    - Live search input filters by name/description (case-insensitive)
    - Price range filter (min/max) filters by price
    - "No products found" message when result is empty
    - "Clear filters" button restores full catalog
    - _Requirements: 4.1, 4.2, 4.3, 4.4_

  - [ ]* 3.3 Write property test for price range invariant (Property 2)
    - **Property 2: Price range invariant — every product price in [1000, 15000]**
    - **Validates: Requirements 1.3, 5.2**

  - [ ]* 3.4 Write property test for catalog size invariant (Property 3)
    - **Property 3: Catalog size invariant — products.length ≤ 30**
    - **Validates: Requirements 1.1, 5.2, 5.3**

- [ ] 4. Implement product detail page and reviews
  - [ ] 4.1 Create `product.html` and `js/product.js`
    - Read `?id` param, load product from store
    - Display: name, image, description, price, stock count
    - Quantity selector (1 to available stock); "Add to Cart" validates stock and updates cart
    - Show error if requested quantity exceeds stock
    - _Requirements: 1.5, 2.1, 2.6_

  - [ ] 4.2 Add reviews section to product detail page
    - List all reviews for the product: reviewer name, star rating, review text, timestamp
    - Search field filters reviews by text (case-insensitive)
    - Star rating filter (1–5 or "All")
    - "No reviews found" message; "Clear filters" restores full list
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6_

  - [ ] 4.3 Add review submission form to product detail page
    - Form visible only when logged in; redirects to login if not authenticated
    - Validates: rating 1–5, non-empty review text
    - On success: saves review to store, re-renders review list
    - _Requirements: 8.7, 8.8, 8.9_

  - [ ]* 4.4 Write property test for review rating range (Property 7)
    - **Property 7: Review rating range — every review rating in [1, 5]**
    - **Validates: Requirements 8.7, 8.9**

  - [ ]* 4.5 Write property test for stock non-negativity (Property 4)
    - **Property 4: Stock non-negativity — product.stock ≥ 0 after any cart operation**
    - **Validates: Requirements 1.4, 2.6**

- [ ] 5. Implement shopping cart
  - [ ] 5.1 Create `cart.html` and `js/cart.js`
    - Read cart from localStorage, render items: name, unit price, quantity input, line total, remove button
    - Updating quantity to 0 removes the item; subtotal updates immediately
    - Empty cart state shown when no items
    - "Proceed to Checkout" navigates to `checkout.html`
    - _Requirements: 2.2, 2.3, 2.4, 2.5_

  - [ ]* 5.2 Write property test for cart subtotal consistency (Property 1)
    - **Property 1: Cart subtotal consistency — subtotal equals sum of price × quantity**
    - **Validates: Requirements 2.2, 2.4**

  - [ ]* 5.3 Write property test for cart quantity vs stock (Property 5)
    - **Property 5: Cart quantity vs stock — cart item quantity ≤ product stock**
    - **Validates: Requirements 2.6**

- [ ] 6. Checkpoint — Ensure catalog, cart, and product detail work end-to-end
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 7. Implement checkout and order confirmation
  - [ ] 7.1 Create `checkout.html` and `js/checkout.js`
    - Display order summary: items, quantities, prices, total in IDR
    - Form: full name, delivery address, phone number (pre-filled from account if logged in)
    - Client-side validation: all fields required; show field-level errors
    - On valid submit: create Order in store, clear cart, redirect to `order-confirmation.html?id={orderId}`
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.6_

  - [ ] 7.2 Create `order-confirmation.html` and `js/confirmation.js`
    - Read `?id` param, load order from store
    - Display: unique Order ID, items, total, customer details, timestamp
    - _Requirements: 3.5_

  - [ ]* 7.3 Write property test for order total consistency (Property 6)
    - **Property 6: Order total consistency — order.totalPrice equals sum of price × quantity**
    - **Validates: Requirements 3.1, 3.4**

- [ ] 8. Implement customer account pages
  - [ ] 8.1 Create `account/profile.html` and wire profile editing in `js/account.js`
    - Requires auth (redirect to login if not)
    - Display and allow editing: display name, address, phone
    - On save: persist to account in store, show confirmation message
    - _Requirements: 7.6, 7.7, 7.8_

  - [ ] 8.2 Create `account/orders.html` — customer order history
    - Requires auth
    - List all orders for current customer sorted by timestamp descending
    - Each row links to `account/order-detail.html?id={id}`
    - _Requirements: 7.10_

  - [ ] 8.3 Create `account/order-detail.html` — customer order detail
    - Requires auth
    - Display: Order ID, items with quantities and prices, total, delivery address, timestamp
    - _Requirements: 7.11_

  - [ ] 8.4 Add logout to navigation and session display
    - Show customer display name and logout link when authenticated
    - Logout clears session and redirects to storefront
    - _Requirements: 7.6, 7.9_

- [ ] 9. Implement admin product management
  - [ ] 9.1 Create `admin/index.html` and `js/admin.js`
    - Requires admin auth
    - List all products in a table: name, price, stock, edit/delete actions
    - _Requirements: 5.1_

  - [ ] 9.2 Add product form (add and edit) to admin product page
    - "Add Product" form: name, description, price, image URL, stock
    - Validate price in [1000, 15000]; reject if catalog already has 30 products
    - Edit product: update fields in store, reflect immediately
    - Delete: remove from store, show confirmation
    - _Requirements: 5.2, 5.3, 5.4, 5.5_

- [ ] 10. Implement admin order management
  - [ ] 10.1 Create `admin/orders.html` — admin order list
    - Requires admin auth
    - List all orders sorted by timestamp descending: Order ID, customer name, total, status, timestamp
    - Each row links to `admin/order-detail.html?id={id}`
    - _Requirements: 6.1_

  - [ ] 10.2 Create `admin/order-detail.html` — admin order detail with status management
    - Requires admin auth
    - Display full order details
    - Status dropdown (pending / processing / shipped / delivered) with save button
    - Persists status change; updated status visible in order list
    - _Requirements: 6.2, 6.3_

- [ ] 11. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- All data persists in `localStorage` under the `sw_` namespace
- Property tests validate universal correctness invariants defined in the design document
- Each task references specific requirements for traceability
- Seed data is loaded once on first visit; subsequent visits use stored data
