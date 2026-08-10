export type ClientStatus = 'paid' | 'active' | 'scheduled' | 'pending' | 'overdue'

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
