import type { AdminSession } from '@/types/admin'

const ADMIN_SESSION_KEY = 'cedar_admin_session'
const LEGACY_TOKEN_KEY = 'cedar_admin_token'

function canUseStorage() {
  return typeof window !== 'undefined'
}

export function getAdminSession(): AdminSession | null {
  if (!canUseStorage()) {
    return null
  }

  const raw = localStorage.getItem(ADMIN_SESSION_KEY)

  if (!raw) {
    return null
  }

  try {
    const parsed = JSON.parse(raw) as AdminSession

    if (!parsed?.email || !parsed?.name || !parsed?.token) {
      return null
    }

    return parsed
  } catch {
    return null
  }
}

export function setAdminSession(session: AdminSession) {
  if (!canUseStorage()) {
    return
  }

  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session))
  localStorage.setItem(LEGACY_TOKEN_KEY, session.token)
}

export function clearAdminSession() {
  if (!canUseStorage()) {
    return
  }

  localStorage.removeItem(ADMIN_SESSION_KEY)
  localStorage.removeItem(LEGACY_TOKEN_KEY)
}
