import { ref } from 'vue'
import { defineStore } from 'pinia'
import { apiClient } from '@/utils.ts/utils'
import type { AppUser, AppUserForm } from '@/types/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AppUser | null>(null)
  const isError = ref<boolean>(false)
  const isLoading = ref<boolean>(false)
  const errorMessage = ref<string>('')

  const fetchMe = async () => {
    try {
      isLoading.value = true
      const response = await apiClient.get('/auth/me')
      user.value = response.data
    } catch {
      user.value = null
      isError.value = true
    } finally {
      isLoading.value = true
    }
  }

  const login = async (params: AppUserForm) => {
    await apiClient.post('/auth/login', params)
    await fetchMe()
  }

  const logout = async () => {
    await apiClient.post('/auth/logout')
    user.value = null
  }

  return { user, isError, isLoading, errorMessage, fetchMe, login, logout }
})
