'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@/components/ui'

function SidebarLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-body text-[13px] text-cics-maroon hover:underline transition-colors">
      {children}
    </Link>
  )
}

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="w-full flex flex-col">
      <div className="bg-cics-maroon rounded-t px-4 py-2">
        <span className="font-heading text-[15px] font-bold uppercase tracking-wider text-white">{title}</span>
      </div>
      <div className="flex flex-col gap-1.5 px-2 py-3">
        {children}
      </div>
    </div>
  )
}

export default function Sidebar() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const query = searchQuery.trim()
    const target = query.length > 0 ? `/search?q=${encodeURIComponent(query)}` : '/search'

    router.push(target)
  }

  return (
    <aside className="w-[220px] shrink-0 flex flex-col gap-4 pt-7 pb-5">
      {/* Search Section */}
      <div className="w-full flex flex-col">
        <div className="bg-cics-maroon rounded-t px-4 py-2">
          <span className="font-heading text-[15px] font-bold uppercase tracking-wider text-white">SEARCH</span>
        </div>
        <div className="flex flex-col gap-2 px-2 py-3">
          <span className="font-body text-[13px] text-grey-700">Enter search terms:</span>
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <Input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="h-7 w-[120px] rounded-sm border-grey-400 px-2 text-xs focus:ring-1"
              aria-label="Search terms"
            />
            <Button
              type="submit"
              variant="outline"
              className="h-7 rounded-sm border-grey-400 px-3 font-body text-xs text-grey-700 hover:bg-grey-50 hover:text-grey-700"
            >
              Search
            </Button>
          </form>
          <SidebarLink href="/search">Advanced Search</SidebarLink>
        </div>
      </div>

      {/* Browse */}
      <SidebarSection title="BROWSE">
        <SidebarLink href="/collections">Collections</SidebarLink>
        <SidebarLink href="/authors">Authors</SidebarLink>
      </SidebarSection>

      {/* Guides */}
      <SidebarSection title="GUIDES">
        <SidebarLink href="/user-guide">User Guide</SidebarLink>
        <SidebarLink href="/how-to-submit">How to submit ETDs</SidebarLink>
      </SidebarSection>

      {/* Quick Links */}
      <SidebarSection title="QUICK LINKS">
        <SidebarLink href="/policies">Policies</SidebarLink>
        <SidebarLink href="https://www.ust.edu.ph">University Website</SidebarLink>
        <SidebarLink href="https://library.ust.edu.ph">University Libraries</SidebarLink>
        <SidebarLink href="/contact">Contact</SidebarLink>
      </SidebarSection>
    </aside>
  )
}
