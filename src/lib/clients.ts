import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from './api'
import type { ClientStatus } from '../components/StatusBadge'

export type ClientListItem = {
  id: string
  name: string
  status: ClientStatus
  outstanding_amount: string
  original_principal: string
  repaid_amount: string
  repaid_percentage: number
  payments_left: number
  payments_total: number
  next_payment_date: string | null
  next_payment_amount: string | null
  interest_rate: string
}

export type ClientsResponse = {
  total_outstanding: string
  count: number
  clients: ClientListItem[]
}

export type PaymentScheduleEntry = {
  due_date: string
  amount: string
  status: 'due_next' | 'scheduled'
}

export type PaymentHistoryEntry = {
  paid_date: string
  method: string | null
  amount: string
}

export type ClientDetail = {
  id: string
  name: string
  reference: string
  status: ClientStatus
  term_months: number
  interest_rate: string
  outstanding_amount: string
  original_principal: string
  next_payment_date: string | null
  next_payment_amount: string | null
  repaid_amount: string
  repaid_percentage: number
  payment_schedule: PaymentScheduleEntry[]
  payment_history: PaymentHistoryEntry[]
}

export type ClientCreateInput = {
  name: string
  reference: string
  original_principal: string
  interest_rate: string
  term_months: number
}

export function useClients() {
  return useQuery({
    queryKey: ['clients'],
    queryFn: () => apiFetch<ClientsResponse>('/clients'),
  })
}

export function useClientDetail(clientId: string) {
  return useQuery({
    queryKey: ['clients', clientId],
    queryFn: () => apiFetch<ClientDetail>(`/clients/${clientId}`),
  })
}

export function useCreateClient() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ClientCreateInput) =>
      apiFetch<ClientDetail>('/clients', { method: 'POST', body: JSON.stringify(input) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] }),
  })
}
