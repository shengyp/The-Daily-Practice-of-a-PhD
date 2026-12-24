<script setup>
import { computed, ref } from 'vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import {
  enterSiteTextEditing,
  exitSiteTextEditing,
  siteTextState,
} from '@/composables/siteTexts'

const { currentUser, isAdmin } = useAuth()
const toast = useToast()
const confirmOpen = ref(false)
const entering = ref(false)

const initial = computed(() => (currentUser.value?.nickname || '博').trim().slice(0, 1))

async function confirmEnter() {
  if (entering.value) return
  entering.value = true
  try {
    const ok = await enterSiteTextEditing()
    if (ok) {
      confirmOpen.value = false
      toast.success('已进入文字编辑模式')
    }
  } finally {
    entering.value = false
  }
}
</script>

<template>
  <div class="settings-page">
    <div class="container settings-container">
      <header class="settings-head">
        <p class="settings-eyebrow">SETTINGS</p>
        <h1>设置</h1>
        <p class="settings-sub">管理账号信息与站点文字编辑入口。</p>
      </header>

      <section class="card settings-card">
        <div class="settings-card-head">
          <h2>账号</h2>
          <span v-if="isAdmin" class="badge badge-primary">管理员</span>
        </div>
        <div class="settings-account">
          <span class="settings-avatar" aria-hidden="true">{{ initial }}</span>
          <div class="settings-account-info">
            <strong>{{ currentUser?.nickname }}</strong>
            <span>{{ currentUser?.email || currentUser?.phone }}</span>
          </div>
          <router-link to="/me" class="btn btn-sm">个人中心</router-link>
        </div>
      </section>

      <section class="card settings-card">
        <div class="settings-card-head">
          <h2>站点文字编辑</h2>
          <span v-if="siteTextState.editing" class="badge badge-success">编辑中</span>
        </div>

        <template v-if="isAdmin">
          <p class="settings-desc">
            进入文字编辑模式后，点击页面上的任意固定文案或输入框提示语，即可修改或删除该处文字。
            编辑模式只改变文字内容，不会重排页面结构；每次进入与修改都会自动记录到编辑日志。
          </p>
          <div v-if="siteTextState.editing" class="settings-actions">
            <span class="settings-status">当前已处于文字编辑模式。</span>
            <router-link to="/" class="btn btn-primary">返回站点编辑</router-link>
            <button type="button" class="btn" @click="exitSiteTextEditing">退出编辑模式</button>
            <router-link to="/admin/edit-logs" class="btn btn-ghost">查看编辑日志</router-link>
          </div>
          <div v-else class="settings-actions">
            <button type="button" class="btn btn-primary" @click="confirmOpen = true">
              进入文字编辑模式
            </button>
            <router-link to="/admin/edit-logs" class="btn btn-ghost">查看编辑日志</router-link>
          </div>
          <div class="settings-actions">
            <router-link to="/admin/categories" class="btn btn-ghost">栏目管理</router-link>
            <router-link to="/admin/submissions" class="btn btn-ghost">投稿审核</router-link>
          </div>
        </template>
        <p v-else class="settings-desc">
          文字编辑是管理员功能。当前账号没有权限进入编辑模式；如需修改站点文案，请联系管理员。
        </p>
      </section>
    </div>

    <ConfirmDialog
      :open="confirmOpen"
      title="进入文字编辑模式"
      message="确认后将进入文字编辑模式：点击页面上的固定文案或输入框提示语即可修改或删除。
只有管理员可以保存修改，每次进入和修改操作都会自动记录到编辑日志。"
      confirm-text="确认进入"
      :loading="entering"
      @update:open="confirmOpen = $event"
      @confirm="confirmEnter"
    />
  </div>
</template>

<style scoped>
.settings-page {
  padding: 40px 0 72px;
}

.settings-container {
  max-width: 860px;
}

.settings-head {
  margin-bottom: 24px;
}

.settings-eyebrow {
  margin-bottom: 8px;
  color: var(--color-primary);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.settings-head h1 {
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.settings-sub {
  margin-top: 8px;
  color: var(--color-text-secondary);
  font-size: 14px;
}

.settings-card {
  padding: 22px 24px;
  margin-bottom: 16px;
}

.settings-card-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.settings-card-head h2 {
  font-size: 16px;
  font-weight: 700;
}

.settings-account {
  display: flex;
  align-items: center;
  gap: 12px;
}

.settings-avatar {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
}

.settings-account-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.settings-account-info strong {
  font-size: 14.5px;
  font-weight: 650;
}

.settings-account-info span {
  color: var(--color-text-secondary);
  font-size: 12.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.settings-desc {
  color: var(--color-text-secondary);
  font-size: 13.5px;
  line-height: 1.8;
  white-space: pre-line;
}

.settings-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.settings-status {
  width: 100%;
  color: var(--color-success);
  font-size: 13px;
  font-weight: 550;
}

@media (max-width: 600px) {
  .settings-page {
    padding: 24px 0 48px;
  }

  .settings-card {
    padding: 18px 16px;
  }

  .settings-head h1 {
    font-size: 24px;
  }
}
</style>
