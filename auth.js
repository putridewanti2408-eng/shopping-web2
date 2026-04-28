/**
 * auth.js — Authentication helpers
 * Depends on store.js being loaded first.
 */

function getCurrentUser() {
  const session = getSession();
  if (!session) return null;
  const accounts = getAccounts();
  return accounts.find(function (a) { return a.id === session.accountId; }) || null;
}

function requireAuth(redirectTo) {
  if (!getSession()) {
    const dest = redirectTo || 'login.html';
    window.location.href = dest;
  }
}

function requireAdmin() {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') {
    window.location.href = '../account/login.html';
  }
}

function hashPassword(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return 'hash_' + Math.abs(hash).toString(16);
}

function logout() {
  clearSession();
  window.location.href = '/index.html';
}
