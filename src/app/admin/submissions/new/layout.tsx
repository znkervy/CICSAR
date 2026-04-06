import { redirect } from 'next/navigation'

export default function AdminSubmissionDisabledLayout({ children }: { children: React.ReactNode }) {
  redirect('/admin/submissions')
  return children
}