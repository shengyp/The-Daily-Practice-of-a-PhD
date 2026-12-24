import {
  ApiError,
  clearSession,
  findUserByAccount,
  getCurrentUser,
  getSessionUserId,
  readUsers,
  requireUser,
  setSessionUserId,
  toPublicUser,
  uid,
  wait,
  writeUsers,
} from './mockStore'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^1[3-9]\d{9}$/
const CODE_RE = /^\d{6}$/

export function validateAccount(type, account) {
  const value = String(account || '').trim()
  if (!value) throw new ApiError('VALIDATION', type === 'phone' ? '请输入手机号' : '请输入邮箱')
  if (type === 'phone') {
    if (!PHONE_RE.test(value)) throw new ApiError('VALIDATION', '请输入正确的 11 位手机号')
    return value
  }
  if (!EMAIL_RE.test(value)) throw new ApiError('VALIDATION', '请输入正确的邮箱地址')
  return value.toLowerCase()
}

export function validateCode(code) {
  const value = String(code || '').trim()
  if (!CODE_RE.test(value)) throw new ApiError('VALIDATION', '请输入 6 位数字验证码')
  return value
}

/** Mock "send verification code": validates the account and reports a 60s expiry. */
export async function sendCode({ account, type = 'email' }) {
  await wait(220)
  validateAccount(type, account)
  return { ok: true, expiresIn: 60, mock: true }
}

export async function login({ account, type = 'email', code, autoLogin = false }) {
  await wait(220)
  const normalized = validateAccount(type, account)
  validateCode(code)
  const user = findUserByAccount(normalized)
  if (!user) {
    throw new ApiError('ACCOUNT_NOT_FOUND', '该账号尚未注册，请先注册后再登录', 404)
  }
  setSessionUserId(user.id)
  return toPublicUser(user)
}

export async function register({ nickname, account, type = 'email', code, agree }) {
  await wait(240)
  const name = String(nickname || '').trim()
  if (name.length < 2 || name.length > 20) {
    throw new ApiError('VALIDATION', '昵称长度需为 2–20 个字符')
  }
  const normalized = validateAccount(type, account)
  validateCode(code)
  if (!agree) throw new ApiError('VALIDATION', '请先阅读并同意用户协议')
  if (findUserByAccount(normalized)) {
    throw new ApiError('ACCOUNT_EXISTS', '该联系方式已注册，可直接登录')
  }
  const users = readUsers()
  const user = {
    id: uid('u'),
    nickname: name,
    email: type === 'email' ? normalized : '',
    phone: type === 'phone' ? normalized : '',
    role: 'user',
    createdAt: new Date().toISOString(),
  }
  users.push(user)
  writeUsers(users)
  return toPublicUser(user)
}

export async function logout() {
  await wait(60)
  clearSession()
  return { ok: true }
}

export async function me() {
  return toPublicUser(getCurrentUser())
}

export function sessionUserId() {
  return getSessionUserId()
}

export async function updateProfile({ nickname, email, phone }) {
  await wait(120)
  const current = requireUser()
  const users = readUsers()
  const target = users.find((item) => item.id === current.id)
  if (!target) throw new ApiError('UNAUTHORIZED', '登录状态已失效，请重新登录', 401)

  const nextNickname = nickname == null ? target.nickname : String(nickname).trim()
  if (nextNickname.length < 2 || nextNickname.length > 20) {
    throw new ApiError('VALIDATION', '昵称长度需为 2–20 个字符')
  }
  const nextEmail = email == null ? target.email || '' : String(email).trim().toLowerCase()
  const nextPhone = phone == null ? target.phone || '' : String(phone).trim()
  if (nextEmail && !EMAIL_RE.test(nextEmail)) {
    throw new ApiError('VALIDATION', '请输入正确的邮箱地址')
  }
  if (nextPhone && !PHONE_RE.test(nextPhone)) {
    throw new ApiError('VALIDATION', '请输入正确的 11 位手机号')
  }
  if (!nextEmail && !nextPhone) {
    throw new ApiError('VALIDATION', '邮箱和手机号至少保留一项，用于接收订阅通知')
  }
  const conflict = users.find(
    (item) =>
      item.id !== target.id &&
      ((nextEmail && item.email && item.email.toLowerCase() === nextEmail) ||
        (nextPhone && item.phone && item.phone === nextPhone)),
  )
  if (conflict) throw new ApiError('ACCOUNT_EXISTS', '该邮箱或手机号已被其他账号使用')

  target.nickname = nextNickname
  target.email = nextEmail
  target.phone = nextPhone
  writeUsers(users)
  return toPublicUser(target)
}
