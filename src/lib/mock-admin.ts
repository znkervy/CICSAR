export const SAMPLE_ADMIN = {
  email: 'admin@spark.test',
  password: 'Password123!',
  name: 'SPARK Admin',
}

export function validateAdmin(email: string, password: string) {
  return email === SAMPLE_ADMIN.email && password === SAMPLE_ADMIN.password
}

export function createAdminToken(email: string = SAMPLE_ADMIN.email) {
  // lightweight mock token for local dev; not secure
  return `mock:${email}:token`
}
