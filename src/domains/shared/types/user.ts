export type User = {
  id: string
  email: string
  is_admin: boolean
}

export type Credentials = {
  email: string
  password: string
  remember: boolean
}
