/**
 * store.js — Central state management (localStorage wrapper)
 * All data is stored under the sw_ namespace.
 */

const KEYS = {
  PRODUCTS: 'sw_products',
  CART:     'sw_cart',
  ORDERS:   'sw_orders',
  ACCOUNTS: 'sw_accounts',
  REVIEWS:  'sw_reviews',
  SESSION:  'sw_session',
};

// ── Generic helpers ──────────────────────────────────────────────────────────

function _get(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function _set(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ── Products ─────────────────────────────────────────────────────────────────

function getProducts() {
  return _get(KEYS.PRODUCTS, []);
}

function saveProducts(products) {
  _set(KEYS.PRODUCTS, products);
}

// ── Cart ─────────────────────────────────────────────────────────────────────

function getCart() {
  return _get(KEYS.CART, { items: [] });
}

function saveCart(cart) {
  _set(KEYS.CART, cart);
}

// ── Orders ───────────────────────────────────────────────────────────────────

function getOrders() {
  return _get(KEYS.ORDERS, []);
}

function saveOrders(orders) {
  _set(KEYS.ORDERS, orders);
}

// ── Accounts ─────────────────────────────────────────────────────────────────

function getAccounts() {
  return _get(KEYS.ACCOUNTS, []);
}

function saveAccounts(accounts) {
  _set(KEYS.ACCOUNTS, accounts);
}

// ── Reviews ──────────────────────────────────────────────────────────────────

function getReviews() {
  return _get(KEYS.REVIEWS, []);
}

function saveReviews(reviews) {
  _set(KEYS.REVIEWS, reviews);
}

// ── Session ──────────────────────────────────────────────────────────────────

function getSession() {
  return _get(KEYS.SESSION, null);
}

function saveSession(session) {
  _set(KEYS.SESSION, session);
}

function clearSession() {
  localStorage.removeItem(KEYS.SESSION);
}

// ── ID generation ─────────────────────────────────────────────────────────────

/**
 * generateId — returns a UUID v4 string.
 * Uses crypto.randomUUID() when available, falls back to a manual implementation.
 */
function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Fallback: manual UUID v4
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// ── Exports (also available as globals for non-module scripts) ────────────────

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    KEYS,
    getProducts, saveProducts,
    getCart, saveCart,
    getOrders, saveOrders,
    getAccounts, saveAccounts,
    getReviews, saveReviews,
    getSession, saveSession, clearSession,
    generateId,
  };
}
