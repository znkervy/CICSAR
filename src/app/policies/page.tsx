import { CEDARFooter, CEDARHeader, SecondaryNav, Sidebar } from '@/components/layout'
import PoliciesDocument from '@/components/policies/PoliciesDocument'

interface PoliciesPageProps {
  searchParams?: {
    policy?: string
  }
}

export default function PoliciesPage({ searchParams }: Readonly<PoliciesPageProps>) {
  const activePolicy = searchParams?.policy === 'etd' ? 'etd' : 'ir'

  return (
    <div className="min-h-screen bg-bg-grey flex flex-col">
      <CEDARHeader />

      <SecondaryNav
        title="IR AND ETD POLICIES"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'IR and ETD Policies' },
        ]}
      />

      <div className="flex flex-1 px-8 lg:px-[300px] gap-6">
        <Sidebar />

        <main className="flex-1 min-w-0 pt-7 pb-[60px]">
          <div className="h-[30px]" />
          <PoliciesDocument activePolicy={activePolicy} />
        </main>
      </div>

      <CEDARFooter />
    </div>
  )
}
