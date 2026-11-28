<script setup lang="ts">
import { ref, watch } from 'vue'
import router from '@/router/router'
import { useAuthStore } from '@/stores/auth'
import type { AppUserForm } from '@/types/types'

const auth = useAuthStore()
const isDisable = ref<boolean>(true)

const form = ref<AppUserForm>({
  identifier: '',
  password: '',
})

watch(
  form,
  () => {
    if (form.value.identifier && form.value.password) {
      isDisable.value = false
    }
  },
  { immediate: true, deep: true },
)

const handleLogin = async () => {
  try {
    await auth.login(form.value)
    router.push({ name: 'root-page' })
  } catch {
    auth.errorMessage = 'ログインに失敗しました'
  }
}
</script>

<template>
  <form @submit.prevent="handleLogin">
    <div>
      <input
        placeholder="ユーザーIDもしくはEmail"
        v-model="form.identifier"
        name="identifier"
        required
      />
    </div>
    <div>
      <input
        v-model="form.password"
        placeholder="パスワード"
        type="password"
        name="password"
        autocomplete="current-password"
        required
      />
    </div>
    <button :disabled="isDisable">ログイン</button>
  </form>
  <p v-if="auth.isError">{{ auth.errorMessage }}</p>
</template>
