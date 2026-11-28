<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import router from '@/router/router'

const auth = useAuthStore()

const handleLogout = async () => {
  await auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <h1>{{ auth.user?.app_id }}</h1>
  <form @submit.prevent="handleLogout">
    <button>ログアウト</button>
  </form>
  <p v-if="auth.isError">エラーが発生しました。</p>
</template>
