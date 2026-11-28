export type AppUser = {
  id: number
  app_id: string
  name?: string
  email?: string
}

export type AppUserForm = {
  identifier: string
  password: string
}
