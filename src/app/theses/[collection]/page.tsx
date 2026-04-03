import { notFound } from 'next/navigation'
import { CICSHeader, CICSFooter, SecondaryNav, Sidebar } from '@/components/layout'
import { CollectionHeading, ThesisListItem } from '@/components/thesis'
import { sampleThesisEntries, thesisCollections } from '@/lib/utils/theses-data'

export const dynamicParams = false

export function generateStaticParams() {
  return thesisCollections.map((collection) => ({
    collection: collection.slug,
  }))
}

interface CollectionPageProps {
  params: {
    collection: string
  }
}

export default function CollectionPage({ params }: Readonly<CollectionPageProps>) {
  const collection = thesisCollections.find((item) => item.slug === params.collection)

  if (!collection) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-bg-grey flex flex-col">
      <CICSHeader />

      <SecondaryNav
        title={collection.title.toUpperCase()}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Thesis', href: '/theses' },
          { label: collection.title },
        ]}
      />

      <div className="flex flex-1 px-8 lg:px-[300px] gap-6">
        <Sidebar />

        <main className="flex-1 min-w-0 pt-7 pb-5">
          <div className="max-w-[1029px] pt-4">
          <div className="flex justify-end mb-5">
            <CollectionHeading title={collection.title} />
          </div>

          <div className="w-full border-b border-[#dddddd] mb-8" />

          <div className="flex flex-col gap-7">
            {sampleThesisEntries.map((entry, index) => (
              <ThesisListItem
                key={entry.title}
                entry={entry}
                collectionSlug={collection.slug}
                showDivider={index !== sampleThesisEntries.length - 1}
              />
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mt-10 text-[13px] font-body">
            <button type="button" className="text-[#888888]">«</button>
            <button type="button" className="bg-cics-maroon text-white px-2 py-0.5 rounded-sm">1</button>
            <button type="button" className="text-[#337ab7]">2</button>
            <button type="button" className="text-[#337ab7]">3</button>
            <button type="button" className="text-[#337ab7]">4</button>
            <button type="button" className="text-[#337ab7]">5</button>
            <button type="button" className="text-[#337ab7]">6</button>
            <button type="button" className="text-[#337ab7]">7</button>
            <button type="button" className="text-[#337ab7]">8</button>
            <button type="button" className="text-[#337ab7]">9</button>
            <button type="button" className="text-[#337ab7]">10</button>
            <button type="button" className="text-[#888888]">»</button>
          </div>
          </div>
        </main>
      </div>

      <CICSFooter />
    </div>
  )
}
