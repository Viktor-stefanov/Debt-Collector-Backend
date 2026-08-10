import { useQuery } from '@tanstack/react-query'
import { fetchClients } from '../api/clients'

export const clientsQueryKey = ['clients']

export function useClients() {
  return useQuery({
    queryKey: clientsQueryKey,
    queryFn: fetchClients,
  })
}
