import { apiFetch } from './http'
import type { Credentials, User } from '../types/user'

// A 401 here means "signed out", which is a normal state rather than a failure to surface.
export function fetchMe() {
  return apiFetch<User>('/auth/me').catch(() => null)
}

export function signIn(credentials: Credentials) {
  return apiFetch<User>('/auth/sign-in', { method: 'POST', body: JSON.stringify(credentials) })
}

export function signUp(credentials: Credentials) {
  return apiFetch<User>('/auth/sign-up', { method: 'POST', body: JSON.stringify(credentials) })
}

export function logout() {
  return apiFetch('/auth/logout', { method: 'POST' })
}
