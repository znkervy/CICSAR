import { CICSHeader, CICSFooter, SecondaryNav, Sidebar } from '@/components/layout'
import { ActionCard } from '@/components/ui'
import { 
  GraduationCap, 
  Users, 
  HelpCircle, 
  BookOpen, 
  ListChecks, 
  Scale 
} from 'lucide-react'

const actionCards = [
  {
    title: "Theses and\nDissertations",
    description: "Click here to browse\ntheses and dissertations",
    icon: GraduationCap,
    href: "/theses"
  },
  {
    title: "Faculty Research\nand Creative Works",
    description: "Click here to browse\nfaculty research and creative\nworks",
    icon: Users,
    href: "/faculty-research"
  },
  {
    title: "FAQs",
    description: "Frequently\nAsked Questions.",
    icon: HelpCircle,
    href: "/faq"
  },
  {
    title: "User Guide",
    description: "Learn how to\nsearch and access\nRepository content",
    icon: BookOpen,
    href: "/user-guide"
  },
  {
    title: "Steps in\nsubmitting ETDS",
    description: "Read first before submitting your\nETDs.",
    icon: ListChecks,
    href: "/submit-etds"
  },
  {
    title: "IR & ETD\nPolicy",
    description: "Click here to read our\nRepository @ ETD Policy.",
    icon: Scale,
    href: "/policies"
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-grey flex flex-col">
      {/* Header */}
      <CICSHeader />
      
      {/* Secondary Navigation */}
      <SecondaryNav title="Home" breadcrumb="Home" />
      
      {/* Main Content Area */}
      <div className="flex flex-1 px-8 lg:px-[300px] gap-6">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <main className="flex-1 min-w-0 pt-7 pb-5">
          {/* Benavides Hero Image */}
          <div className="w-full h-[205px] relative mb-5 rounded-lg overflow-hidden">
            <img src="/images/frassati.png" alt="Frassati Building" className="w-full h-full object-cover" />
          </div>
          
          {/* Description */}
          <p className="font-body text-body-sm text-grey-700 leading-relaxed mb-6">
            The CEDAR Repository is a digital repository of scholarly and creative works of the faculty, students, and researchers of The University of Santo Tomas' College of Information Computing Sciences. It also hosts digital archival contents, including university events, publications, and photo diaries.
          </p>
          
          {/* Section Title */}
          <h2 className="font-heading text-h2 text-navy mb-8">
            Browse Research and Scholarship
          </h2>
          
          {/* Action Cards Grid */}
          <div className="grid grid-cols-3 gap-x-16 gap-y-16 pt-12 pb-8 justify-items-center">
            {actionCards.map((card, index) => (
              <ActionCard 
                key={index}
                title={card.title}
                description={card.description}
                icon={card.icon}
                href={card.href}
              />
            ))}
          </div>
        </main>
      </div>
      
      {/* Footer */}
      <CICSFooter />
    </div>
  )
}
