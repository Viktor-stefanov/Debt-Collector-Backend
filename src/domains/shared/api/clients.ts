import { apiFetch } from './http'
import type { ClientsResponse } from '../types/client'

export function fetchClients() {
  return apiFetch<ClientsResponse>('/clients')
}
