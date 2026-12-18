let lockCount = 0

export function lockBody() {
  if (typeof document === 'undefined') return
  lockCount += 1
  document.body.classList.add('is-locked')
}

export function unlockBody() {
  if (typeof document === 'undefined') return
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) document.body.classList.remove('is-locked')
}
