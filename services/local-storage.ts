export const AUTH_USER_TOKEN_KEY = "AUTH_USER_TOKEN"
export const AUTH_ADMIN_TOKEN_KEY = "AUTH_ADMIN_TOKEN"

export function getItem(key: string): string | null {
  if (localStorage.getItem(key)) {
    return localStorage.getItem(key);
  }
  return null;
}

export function setItem(key: string, value: string): void {
  localStorage.setItem(key, value);
}

export function removeItem(key: string): void {
  localStorage.removeItem(key);
}
