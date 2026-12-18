import { ApiError, readUsers, wait } from './mockStore'

/**
 * Resolve the public display identity of a submission.
 * Names are always read from the current user record so renaming an account
 * updates every previously submitted resource. Anonymous submissions hide the
 * submitter id and are therefore rendered as a non-clickable tag.
 */
export function resolveSubmitter(submission, users) {
  const list = Array.isArray(users) ? users : readUsers()
  const user = list.find((item) => item && item.id === submission?.userId) || null
  const anonymous = !!submission?.anonymous && user?.role !== 'admin'
  if (anonymous) {
    return {
      submitterId: '',
      submitterName: '匿名',
      submitterAnonymous: true,
      submitterClickable: false,
    }
  }
  const name = user?.nickname || submission?.submitterName || '未知用户'
  return {
    submitterId: user?.id || '',
    submitterName: name,
    submitterAnonymous: false,
    submitterClickable: !!user,
  }
}

export function toPublicProfileUser(user) {
  if (!user) return null
  return {
    id: user.id,
    nickname: user.nickname || '未知用户',
    role: user.role === 'admin' ? 'admin' : 'user',
    createdAt: user.createdAt || '',
  }
}

export async function getUser(userId) {
  await wait(80)
  const user = readUsers().find((item) => item && item.id === userId)
  if (!user) throw new ApiError('NOT_FOUND', '投稿者不存在', 404)
  return toPublicProfileUser(user)
}
