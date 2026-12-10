const USERNAME_STORAGE_KEY = 'devflow_username_v1';

export function loadUsername() {
  try {
    return (window.localStorage.getItem(USERNAME_STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function saveUsername(username) {
  const cleaned = (username || '').trim();
  try {
    if (cleaned) {
      window.localStorage.setItem(USERNAME_STORAGE_KEY, cleaned);
    } else {
      window.localStorage.removeItem(USERNAME_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments.
  }
  return cleaned;
}
