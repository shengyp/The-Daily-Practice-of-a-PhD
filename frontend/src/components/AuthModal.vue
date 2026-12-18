<script setup>
import { useRouter } from 'vue-router'
import BaseModal from './BaseModal.vue'
import AuthPanel from './AuthPanel.vue'
import { useAuthModal } from '@/composables/useAuthModal'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const toast = useToast()
const { visible, options, closeAuthModal } = useAuthModal()

async function handleSuccess(user) {
  const pending = options.value.onSuccess
  const redirect = options.value.redirect
  closeAuthModal()
  if (pending) {
    try {
      await pending(user)
    } catch (error) {
      if (error?.code !== 'UNAUTHORIZED') {
        toast.error(error?.message || '操作未完成，请稍后再试')
      }
    }
    return
  }
  if (redirect) router.push(redirect)
}
</script>

<template>
  <BaseModal :model-value="visible" title="登录 / 注册" size="md" @update:model-value="closeAuthModal">
    <AuthPanel :message="options.message" :initial-tab="options.initialTab" @success="handleSuccess" />
  </BaseModal>
</template>
