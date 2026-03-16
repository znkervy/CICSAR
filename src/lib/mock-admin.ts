export const SAMPLE_ADMIN = {
  email: 'admin@cedar.test',
  password: 'Password123!',
  name: 'CEDAR Admin',
}

export function validateAdmin(email: string, password: string) {
  return email === SAMPLE_ADMIN.email && password === SAMPLE_ADMIN.password
}

export function createAdminToken(email: string = SAMPLE_ADMIN.email) {
  // lightweight mock token for local dev; not secure
  return `mock:${email}:token`
}
