import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '../../shared/api/http'

export type ClientRef = {
  id: string
  name: string
}

export type AdminUser = {
  id: string
  email: string
  is_admin: boolean
  clients: ClientRef[]
}

export type UserCreateInput = {
  email: string
  password: string
  is_admin: boolean
}

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => apiFetch<AdminUser[]>('/users'),
  })
}

function useUsersMutation<TInput>(request: (input: TInput) => Promise<unknown>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: request,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  })
}

export function useCreateUser() {
  return useUsersMutation((input: UserCreateInput) =>
    apiFetch<AdminUser>('/users', { method: 'POST', body: JSON.stringify(input) }),
  )
}

export function useDeleteUser() {
  return useUsersMutation((userId: string) => apiFetch(`/users/${userId}`, { method: 'DELETE' }))
}

export function useGrantClient() {
  return useUsersMutation(({ userId, clientId }: { userId: string; clientId: string }) =>
    apiFetch(`/users/${userId}/clients`, {
      method: 'POST',
      body: JSON.stringify({ client_id: clientId }),
    }),
  )
}

export function useRevokeClient() {
  return useUsersMutation(({ userId, clientId }: { userId: string; clientId: string }) =>
    apiFetch(`/users/${userId}/clients/${clientId}`, { method: 'DELETE' }),
  )
}
