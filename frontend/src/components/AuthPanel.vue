<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { api } from '@/api'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  message: { type: String, default: '' },
  initialTab: { type: String, default: 'login' },
})
const emit = defineEmits(['success', 'registered'])

const { login, register } = useAuth()
const toast = useToast()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^1[3-9]\d{9}$/
const CODE_RE = /^\d{6}$/

const tab = ref(props.initialTab === 'register' ? 'register' : 'login')
const method = ref('email')
const loading = ref(false)
const sending = ref(false)
const countdown = ref(0)
const errorMessage = ref('')
const accountNotRegistered = ref(false)
const fieldErrors = reactive({ nickname: '', account: '', code: '', agree: '' })
const showAgreement = ref(false)
const justRegistered = ref(false)

const loginForm = reactive({ account: '', code: '', autoLogin: false })
const registerForm = reactive({ nickname: '', account: '', code: '', agree: false })

let timer = null

const isLogin = computed(() => tab.value === 'login')
const activeForm = computed(() => (isLogin.value ? loginForm : registerForm))
const accountPlaceholder = computed(() => (method.value === 'phone' ? '请输入 11 位手机号' : '请输入邮箱地址'))
const codeButtonText = computed(() => {
  if (sending.value) return '发送中…'
  if (countdown.value > 0) return `${countdown.value}s 后重发`
  return '获取验证码'
})

function clearErrors() {
  errorMessage.value = ''
  accountNotRegistered.value = false
  fieldErrors.nickname = ''
  fieldErrors.account = ''
  fieldErrors.code = ''
  fieldErrors.agree = ''
}

function stopCountdown() {
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
  countdown.value = 0
}

function startCountdown(seconds = 60) {
  stopCountdown()
  countdown.value = seconds
  timer = window.setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0) stopCountdown()
  }, 1000)
}

function switchTab(next) {
  if (tab.value === next) return
  const account = activeForm.value.account
  tab.value = next
  clearErrors()
  justRegistered.value = false
  stopCountdown()
  if (next === 'login') {
    loginForm.account = account || loginForm.account
    loginForm.code = ''
  } else {
    registerForm.account = account || registerForm.account
    registerForm.code = ''
  }
}

function switchMethod(next) {
  if (method.value === next) return
  method.value = next
  clearErrors()
  stopCountdown()
  loginForm.account = ''
  loginForm.code = ''
  registerForm.account = ''
  registerForm.code = ''
}

function goRegister() {
  const account = loginForm.account
  registerForm.account = account
  registerForm.code = ''
  tab.value = 'register'
  clearErrors()
  stopCountdown()
}

function validateAccountField() {
  const account = String(activeForm.value.account || '').trim()
  if (!account) {
    fieldErrors.account = method.value === 'phone' ? '请输入手机号' : '请输入邮箱'
    return false
  }
  if (method.value === 'phone' && !PHONE_RE.test(account)) {
    fieldErrors.account = '请输入正确的 11 位手机号'
    return false
  }
  if (method.value === 'email' && !EMAIL_RE.test(account)) {
    fieldErrors.account = '请输入正确的邮箱地址'
    return false
  }
  return true
}

async function requestCode() {
  if (countdown.value > 0 || sending.value) return
  clearErrors()
  if (!validateAccountField()) return
  sending.value = true
  try {
    await api.auth.sendCode({ account: activeForm.value.account, type: method.value })
    startCountdown(60)
    toast.info('验证码已发送（演示模式：任意 6 位数字均可通过）', 3200)
  } catch (error) {
    errorMessage.value = error?.message || '发送验证码失败'
  } finally {
    sending.value = false
  }
}

function onCodeInput(event) {
  activeForm.value.code = event.target.value.replace(/\D/g, '').slice(0, 6)
  fieldErrors.code = ''
}

function validateCodeField() {
  if (!CODE_RE.test(String(activeForm.value.code || '').trim())) {
    fieldErrors.code = '请输入 6 位数字验证码'
    return false
  }
  return true
}

async function submitLogin() {
  clearErrors()
  const validAccount = validateAccountField()
  const validCode = validateCodeField()
  if (!validAccount || !validCode) return
  loading.value = true
  try {
    const user = await login({
      account: activeForm.value.account,
      type: method.value,
      code: activeForm.value.code,
      autoLogin: loginForm.autoLogin,
    })
    toast.success('登录成功，欢迎回来')
    emit('success', user)
  } catch (error) {
    errorMessage.value = error?.message || '登录失败，请稍后再试'
    if (error?.code === 'ACCOUNT_NOT_FOUND') {
      accountNotRegistered.value = true
      fieldErrors.account = error.message
    } else if (error?.code === 'VALIDATION') {
      fieldErrors.code = error.message
    }
  } finally {
    loading.value = false
  }
}

function validateRegister() {
  let ok = true
  const nickname = registerForm.nickname.trim()
  if (nickname.length < 2 || nickname.length > 20) {
    fieldErrors.nickname = '昵称长度需为 2–20 个字符'
    ok = false
  }
  if (!validateAccountField()) ok = false
  if (!validateCodeField()) ok = false
  if (!registerForm.agree) {
    fieldErrors.agree = '请先阅读并同意用户协议'
    ok = false
  }
  return ok
}

async function submitRegister() {
  clearErrors()
  if (!validateRegister()) return
  loading.value = true
  try {
    await register({
      nickname: registerForm.nickname,
      account: registerForm.account,
      type: method.value,
      code: registerForm.code,
      agree: registerForm.agree,
    })
    const account = registerForm.account
    toast.success('注册成功，请输入验证码登录')
    emit('registered', { account, type: method.value })
    stopCountdown()
    loginForm.account = account
    loginForm.code = ''
    tab.value = 'login'
    justRegistered.value = true
    clearErrors()
    registerForm.nickname = ''
    registerForm.code = ''
    registerForm.agree = false
  } catch (error) {
    errorMessage.value = error?.message || '注册失败，请稍后再试'
    if (error?.code === 'ACCOUNT_EXISTS') fieldErrors.account = error.message
    if (error?.code === 'VALIDATION') {
      const message = error.message || ''
      if (message.includes('昵称')) fieldErrors.nickname = message
      else if (message.includes('邮箱') || message.includes('手机号') && !message.includes('验证码')) {
        fieldErrors.account = message
      } else if (message.includes('验证码')) fieldErrors.code = message
    }
  } finally {
    loading.value = false
  }
}

function onSubmit() {
  if (isLogin.value) submitLogin()
  else submitRegister()
}

watch(method, () => {
  // Placeholder change only; field values are reset by switchMethod.
})

onBeforeUnmount(stopCountdown)
</script>

<template>
  <div class="auth-panel">
    <div v-if="message" class="notice notice-info auth-message">{{ message }}</div>

    <div class="auth-tabs" role="tablist" aria-label="登录或注册">
      <button
        type="button"
        role="tab"
        class="auth-tab"
        :class="{ active: isLogin }"
        :aria-selected="isLogin"
        @click="switchTab('login')"
      >
        登录
      </button>
      <button
        type="button"
        role="tab"
        class="auth-tab"
        :class="{ active: !isLogin }"
        :aria-selected="!isLogin"
        @click="switchTab('register')"
      >
        注册
      </button>
    </div>

    <form class="auth-form" novalidate @submit.prevent="onSubmit">
      <div v-if="justRegistered && isLogin" class="notice notice-success">
        注册成功！账号已创建，请输入任意 6 位数字验证码完成登录。
      </div>

      <div v-if="errorMessage && !accountNotRegistered" class="notice notice-danger" role="alert">
        {{ errorMessage }}
      </div>

      <div class="method-row">
        <span class="method-label">使用方式</span>
        <div class="method-switch" role="group" aria-label="登录方式">
          <button
            type="button"
            class="method-btn"
            :class="{ active: method === 'email' }"
            @click="switchMethod('email')"
          >
            邮箱
          </button>
          <button
            type="button"
            class="method-btn"
            :class="{ active: method === 'phone' }"
            @click="switchMethod('phone')"
          >
            手机号
          </button>
        </div>
      </div>

      <div v-if="!isLogin" class="field">
        <label class="field-label" for="auth-nickname">昵称</label>
        <input
          id="auth-nickname"
          v-model="registerForm.nickname"
          class="input"
          :class="{ 'is-invalid': fieldErrors.nickname }"
          type="text"
          maxlength="20"
          autocomplete="nickname"
          placeholder="2–20 个字符，登录后展示"
          @input="fieldErrors.nickname = ''"
        />
        <p v-if="fieldErrors.nickname" class="field-error">{{ fieldErrors.nickname }}</p>
      </div>

      <div class="field">
        <label class="field-label" for="auth-account">{{ method === 'phone' ? '手机号' : '邮箱' }}</label>
        <input
          id="auth-account"
          v-model="activeForm.account"
          class="input"
          :class="{ 'is-invalid': fieldErrors.account }"
          :type="method === 'phone' ? 'tel' : 'email'"
          :inputmode="method === 'phone' ? 'numeric' : 'email'"
          autocomplete="username"
          :placeholder="accountPlaceholder"
          @input="fieldErrors.account = ''; accountNotRegistered = false"
        />
        <p v-if="fieldErrors.account" class="field-error">{{ fieldErrors.account }}</p>
        <div v-if="accountNotRegistered" class="notice notice-warning auth-register-hint">
          <span>还没有账号？</span>
          <button type="button" class="link-btn" @click="goRegister">立即注册</button>
        </div>
      </div>

      <div class="field">
        <label class="field-label" for="auth-code">验证码</label>
        <div class="code-row">
          <input
            id="auth-code"
            :value="activeForm.code"
            class="input"
            :class="{ 'is-invalid': fieldErrors.code }"
            type="text"
            inputmode="numeric"
            maxlength="6"
            autocomplete="one-time-code"
            placeholder="6 位数字"
            @input="onCodeInput"
          />
          <button
            type="button"
            class="btn code-btn"
            :disabled="countdown > 0 || sending"
            @click="requestCode"
          >
            {{ codeButtonText }}
          </button>
        </div>
        <p v-if="fieldErrors.code" class="field-error">{{ fieldErrors.code }}</p>
        <p class="field-hint">演示环境：验证码输入任意 6 位数字即可通过。</p>
      </div>

      <label v-if="isLogin" class="auto-login-field">
        <input
          id="auth-auto-login"
          v-model="loginForm.autoLogin"
          type="checkbox"
          class="agree-checkbox"
        />
        <span>自动登录</span>
        <span class="auto-login-hint">勾选后 7 天内免验证码自动登录</span>
      </label>

      <template v-if="!isLogin">
        <div class="agree-field">
          <label class="agree-label">
            <input
              v-model="registerForm.agree"
              type="checkbox"
              class="agree-checkbox"
              @change="fieldErrors.agree = ''"
            />
            <span>我已阅读并同意</span>
          </label>
          <button type="button" class="link-btn" @click="showAgreement = !showAgreement">
            《用户协议》
          </button>
        </div>
        <div v-if="showAgreement" class="agreement-box">
          本站会将账号、收藏、投稿、订阅数据保存在服务器数据库中，用于提供登录与个性化功能；请勿填写真实敏感信息。
        </div>
        <p v-if="fieldErrors.agree" class="field-error">{{ fieldErrors.agree }}</p>
      </template>

      <button type="submit" class="btn btn-primary btn-lg btn-block auth-submit" :disabled="loading">
        {{ loading ? (isLogin ? '登录中…' : '注册中…') : isLogin ? '登录' : '注册账号' }}
      </button>
    </form>

    <div class="auth-mock-hint">
      <strong>测试账号：</strong>管理员 <code>admin@example.com</code>；普通账号请先切换到「注册」创建，再使用任意 6 位数字验证码登录。
    </div>
  </div>
</template>

<style scoped>
.auth-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.auth-message {
  margin-bottom: 2px;
}

.auth-tabs {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: var(--radius-md);
  background: var(--color-bg-muted);
}

.auth-tab {
  flex: 1;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  font-size: 14.5px;
  font-weight: 600;
  transition: background-color var(--duration-fast), color var(--duration-fast), box-shadow var(--duration-fast);
}

.auth-tab:hover {
  color: var(--color-text);
}

.auth-tab.active {
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: var(--shadow-xs);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.method-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.method-label {
  color: var(--color-text-secondary);
  font-size: 13px;
}

.method-switch {
  display: inline-flex;
  padding: 3px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: var(--color-bg-soft);
}

.method-btn {
  padding: 4px 14px;
  border-radius: var(--radius-pill);
  color: var(--color-text-secondary);
  font-size: 13px;
  transition: background-color var(--duration-fast), color var(--duration-fast);
}

.method-btn.active {
  background: var(--color-surface);
  color: var(--color-primary);
  font-weight: 600;
  box-shadow: var(--shadow-xs);
}

.code-row {
  display: flex;
  gap: 8px;
}

.code-row .input {
  flex: 1;
  min-width: 0;
  letter-spacing: 1px;
}

.code-btn {
  flex: none;
  min-width: 112px;
  background: var(--color-primary-soft);
  border-color: var(--color-primary-border);
  color: var(--color-primary);
  font-size: 13px;
}

.code-btn:hover:not(:disabled) {
  background: #e0e7ff;
  border-color: #a5b4fc;
  color: var(--color-primary-hover);
}

.auth-register-hint {
  margin-top: 2px;
  padding: 7px 10px;
  align-items: center;
}

.link-btn {
  color: var(--color-primary);
  font-weight: 600;
  font-size: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.link-btn:hover {
  color: var(--color-primary-hover);
}

.agree-field {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.agree-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
}

.agree-checkbox {
  width: 15px;
  height: 15px;
  accent-color: var(--color-primary);
  cursor: pointer;
}

.auto-login-field {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  color: var(--color-text-secondary);
  font-size: 13px;
  cursor: pointer;
}

.auto-login-hint {
  color: var(--color-text-secondary);
  font-size: 12px;
  opacity: 0.78;
}

.agreement-box {
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.7;
}

.auth-submit {
  margin-top: 2px;
}

.auth-mock-hint {
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-soft);
  color: var(--color-text-secondary);
  font-size: 12.5px;
  line-height: 1.7;
}

.auth-mock-hint code {
  padding: 1px 5px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-surface);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-text);
}

@media (max-width: 420px) {
  .code-btn {
    min-width: 100px;
    font-size: 12.5px;
  }
}
</style>
