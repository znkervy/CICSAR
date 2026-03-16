import { CEDARFooter, CEDARHeader, SecondaryNav } from '@/components/layout'
import AdvancedSearchPanel from '@/components/search/AdvancedSearchPanel'

type SearchPageProps = {
  searchParams?: {
    q?: string
    from?: string
    to?: string
  }
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const initialQuery = typeof searchParams?.q === 'string' ? searchParams.q : ''
  const initialFromDate = typeof searchParams?.from === 'string' ? searchParams.from : ''
  const initialToDate = typeof searchParams?.to === 'string' ? searchParams.to : ''

  return (
    <div className="min-h-screen bg-bg-grey flex flex-col">
      <CEDARHeader />

      <SecondaryNav
        title="SEARCH"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Search Result' },
        ]}
      />

      <main className="flex-1">
        <AdvancedSearchPanel
          initialQuery={initialQuery}
          initialFromDate={initialFromDate}
          initialToDate={initialToDate}
        />
      </main>

      <CEDARFooter />
    </div>
  )
}
