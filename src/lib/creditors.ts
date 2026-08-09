import { useQuery } from '@tanstack/react-query'
import { apiFetch } from './api'
import type { CreditorStatus } from '../components/StatusBadge'

export type CreditorListItem = {
  id: string
  name: string
  status: CreditorStatus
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

export type CreditorsResponse = {
  total_outstanding: string
  count: number
  creditors: CreditorListItem[]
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

export type CreditorDetail = {
  id: string
  name: string
  reference: string
  status: CreditorStatus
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

export function useCreditors() {
  return useQuery({
    queryKey: ['creditors'],
    queryFn: () => apiFetch<CreditorsResponse>('/creditors'),
  })
}

export function useCreditorDetail(creditorId: string) {
  return useQuery({
    queryKey: ['creditors', creditorId],
    queryFn: () => apiFetch<CreditorDetail>(`/creditors/${creditorId}`),
  })
}
