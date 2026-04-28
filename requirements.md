# Requirements Document

## Introduction

A clothing-focused online shopping website that allows customers to browse, select, and purchase clothing items priced between Rp 1.000 and Rp 15.000. The catalog contains up to 30 products. The system supports a shopping cart, checkout flow, and basic order management.

## Glossary

- **System**: The shopping website application as a whole
- **Catalog**: The collection of available clothing products displayed to customers
- **Product**: A single clothing item with a name, description, price, image, and stock count
- **Customer**: An end user who browses and purchases products
- **Cart**: A temporary collection of products a Customer intends to purchase
- **Cart_Item**: A single entry in the Cart representing a Product and its selected quantity
- **Order**: A confirmed purchase record created after successful checkout
- **Checkout**: The process of reviewing the Cart and submitting payment details to create an Order
- **Admin**: A privileged user who manages the Catalog and views Orders
- **Account**: A registered Customer profile storing credentials, personal details, and order history
- **Session**: An authenticated state established after a successful login, persisted until logout or expiry
- **Review**: A Customer-submitted evaluation of a Product consisting of a star rating (1–5) and review text

---

## Requirements

### Requirement 1: Product Catalog

**User Story:** As a Customer, I want to browse a catalog of clothing items, so that I can discover products I want to buy.

#### Acceptance Criteria

1. THE System SHALL display a Catalog of up to 30 clothing Products on the main storefront page.
2. WHEN the Catalog is loaded, THE System SHALL display each Product's name, image, price in Indonesian Rupiah (IDR), and availability status.
3. THE System SHALL only include Products with a price between Rp 1.000 and Rp 15.000 in the Catalog.
4. IF a Product is out of stock, THEN THE System SHALL display the Product with an "Out of Stock" label and disable the add-to-cart action for that Product.
5. WHEN a Customer selects a Product, THE System SHALL display a detail view showing the Product's name, image, full description, price, and available stock.

---

### Requirement 2: Shopping Cart

**User Story:** As a Customer, I want to add clothing items to a cart, so that I can collect multiple items before purchasing.

#### Acceptance Criteria

1. WHEN a Customer adds a Product to the Cart, THE System SHALL create or update a Cart_Item with the selected Product and a quantity of at least 1.
2. WHILE the Cart contains at least one Cart_Item, THE System SHALL display the total item count and the Cart subtotal in IDR.
3. WHEN a Customer updates the quantity of a Cart_Item to zero, THE System SHALL remove that Cart_Item from the Cart.
4. WHEN a Customer removes a Cart_Item, THE System SHALL update the Cart subtotal immediately.
5. THE System SHALL persist the Cart contents for the duration of the Customer's browser session.
6. IF a Customer attempts to add a quantity of a Product that exceeds available stock, THEN THE System SHALL display an error message stating the maximum available quantity and reject the addition.

---

### Requirement 3: Checkout

**User Story:** As a Customer, I want to complete a purchase through a checkout process, so that I can receive the clothing items I selected.

#### Acceptance Criteria

1. WHEN a Customer initiates Checkout, THE System SHALL display an order summary listing all Cart_Items, individual prices, quantities, and the total price in IDR.
2. THE System SHALL collect the Customer's full name, delivery address, and phone number before confirming an Order.
3. IF any required Customer field (name, address, phone number) is empty at submission, THEN THE System SHALL display a validation error identifying the missing field and prevent Order creation.
4. WHEN a Customer submits a valid Checkout form, THE System SHALL create an Order record containing all Cart_Items, the Customer's details, the total price, and a timestamp.
5. WHEN an Order is successfully created, THE System SHALL display an order confirmation page with a unique Order ID and a summary of the Order.
6. WHEN an Order is successfully created, THE System SHALL clear the Customer's Cart.

---

### Requirement 4: Product Search and Filtering

**User Story:** As a Customer, I want to search and filter clothing products, so that I can quickly find items that match my preferences.

#### Acceptance Criteria

1. WHEN a Customer enters a search term, THE System SHALL display only Products whose name or description contains the search term (case-insensitive).
2. WHEN a Customer applies a price filter, THE System SHALL display only Products whose price falls within the selected price range.
3. WHEN no Products match the applied search or filter criteria, THE System SHALL display a "No products found" message.
4. WHEN a Customer clears all filters, THE System SHALL restore the full Catalog view.

---

### Requirement 5: Admin Product Management

**User Story:** As an Admin, I want to manage the product catalog, so that I can keep product information and stock levels accurate.

#### Acceptance Criteria

1. THE System SHALL provide an Admin interface accessible only to authenticated Admin users.
2. WHEN an Admin adds a new Product, THE System SHALL validate that the price is between Rp 1.000 and Rp 15.000 and that the Catalog does not already contain 30 Products before saving.
3. IF the Catalog already contains 30 Products, THEN THE System SHALL reject the addition and display an error message stating the catalog limit has been reached.
4. WHEN an Admin updates a Product's stock count, THE System SHALL reflect the updated availability on the storefront within the same page load.
5. WHEN an Admin deletes a Product, THE System SHALL remove it from the Catalog and display a confirmation message.

---

### Requirement 6: Order Management

**User Story:** As an Admin, I want to view customer orders, so that I can process and fulfill purchases.

#### Acceptance Criteria

1. THE System SHALL provide an Admin order list displaying all Orders sorted by timestamp in descending order.
2. WHEN an Admin selects an Order, THE System SHALL display the Order's ID, Customer details, list of Cart_Items with quantities and prices, total price, and timestamp.
3. WHEN an Admin updates an Order's status, THE System SHALL persist the new status and display it on both the order list and order detail views.

---

### Requirement 7: User Account Management

**User Story:** As a Customer, I want to create and manage an account, so that I can access my order history and save my details for future purchases.

#### Acceptance Criteria

1. WHEN a Customer submits a registration form with a unique email address, a display name, and a password of at least 8 characters, THE System SHALL create a new Customer account and redirect the Customer to the storefront.
2. IF a Customer attempts to register with an email address already associated with an existing account, THEN THE System SHALL display an error message stating the email is already in use and reject the registration.
3. IF any required registration field (email, display name, password) is empty at submission, THEN THE System SHALL display a validation error identifying the missing field and prevent account creation.
4. WHEN a registered Customer submits valid login credentials (email and password), THE System SHALL authenticate the Customer and establish an authenticated session.
5. IF a Customer submits an incorrect email or password during login, THEN THE System SHALL display a generic error message stating the credentials are invalid and reject the login attempt.
6. WHILE a Customer is authenticated, THE System SHALL display the Customer's display name and a logout option in the navigation.
7. WHEN an authenticated Customer updates their display name, delivery address, or phone number in the profile page, THE System SHALL persist the updated information and display a confirmation message.
8. IF a Customer attempts to access the profile page or order history without an authenticated session, THEN THE System SHALL redirect the Customer to the login page.
9. WHEN an authenticated Customer logs out, THE System SHALL terminate the Customer's session and redirect the Customer to the storefront.
10. WHEN an authenticated Customer views the order history page, THE System SHALL display all Orders associated with the Customer's account, sorted by timestamp in descending order.
11. WHEN an authenticated Customer selects an Order from the order history, THE System SHALL display the Order's ID, list of Cart_Items with quantities and prices, total price, delivery address, and timestamp.

---

### Requirement 8: Product Review Search and Filtering

**User Story:** As a Customer, I want to search and filter product reviews, so that I can quickly find relevant feedback about a product.

#### Acceptance Criteria

1. WHEN a Customer views a Product detail page, THE System SHALL display all published reviews for that Product, each showing the reviewer's display name, star rating (1–5), review text, and submission timestamp.
2. WHEN a Customer enters a search term in the review search field, THE System SHALL display only reviews for that Product whose review text contains the search term (case-insensitive).
3. WHEN a Customer applies a star rating filter, THE System SHALL display only reviews whose star rating matches the selected value.
4. WHEN a Customer applies both a search term and a star rating filter simultaneously, THE System SHALL display only reviews that satisfy both criteria.
5. WHEN no reviews match the applied search or filter criteria, THE System SHALL display a "No reviews found" message.
6. WHEN a Customer clears all review filters, THE System SHALL restore the full review list for that Product.
7. WHEN an authenticated Customer submits a review containing a star rating between 1 and 5 and a non-empty review text for a Product, THE System SHALL save the review and display it in the Product's review list.
8. IF a Customer attempts to submit a review without an authenticated session, THEN THE System SHALL redirect the Customer to the login page.
9. IF a Customer attempts to submit a review with a star rating outside the range of 1 to 5 or with empty review text, THEN THE System SHALL display a validation error identifying the invalid field and reject the submission.
