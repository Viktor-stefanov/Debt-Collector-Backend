import { apiFetch } from './http'
import type { Credentials, User } from '../types/user'

// A 401 here means "signed out", which is a normal state rather than a failure to surface.
export function fetchMe() {
  return apiFetch<User>('/auth/me').catch(() => null)
}

export function login(credentials: Credentials) {
  return apiFetch<User>('/auth/login', { method: 'POST', body: JSON.stringify(credentials) })
}

export function register(credentials: Credentials) {
  return apiFetch<User>('/auth/register', { method: 'POST', body: JSON.stringify(credentials) })
}

export function logout() {
  return apiFetch('/auth/logout', { method: 'POST' })
}
