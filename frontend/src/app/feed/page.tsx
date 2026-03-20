"use client"
import Link from 'next/link'

export default function Feed() {
  const mockIdeas = [
    { id: 1, title: 'AI Climate Analyzer', desc: 'A machine learning system that analyzes local climate data and predicts geographical shifts.', tools: ['Python', 'Data Science', 'React'] },
    { id: 2, title: 'Web3 Donation Platform', desc: 'Secure, traceable, and transparent charity application built purely on smart contracts.', tools: ['Solidity', 'Next.js', 'Web3'] },
    { id: 3, title: 'Fintech Dashboard', desc: 'Aggregate data from multiple checking accounts into one beautiful interface.', tools: ['Node.js', 'Vue', 'PostgreSQL'] }
  ]

  return (
    <div className="min-h-screen bg-white pt-24 pb-12 px-6 sm:px-24">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-100 pb-8 gap-6">
            <div>
              <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">Idea Feed</h1>
              <p className="mt-3 text-lg text-gray-500 font-light">Discover and join active projects curated for your skills.</p>
            </div>
            <Link href="/post-idea" className="px-8 py-3 bg-gray-900 text-white rounded-full shadow-soft font-semibold hover:bg-black hover:shadow-lg transition-all whitespace-nowrap">
              + Post an Idea
            </Link>
        </div>

        {/* Grid Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {mockIdeas.map((idea) => (
            <div key={idea.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-soft transition-all duration-300 flex flex-col h-full group">
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-black transition-colors">{idea.title}</h3>
              <p className="mt-4 text-gray-500 flex-grow font-light leading-relaxed">{idea.desc}</p>
              
              <div className="mt-8 flex flex-col gap-6">
                <div className="flex flex-wrap gap-2">
                    {idea.tools.map(t => <span key={t} className="px-3 py-1.5 bg-gray-50 text-gray-600 text-xs font-semibold rounded-lg border border-gray-100">{t}</span>)}
                </div>
                <Link href={`/room/${idea.id}`} className="w-full text-center px-4 py-3 border border-gray-200 text-gray-900 rounded-xl hover:bg-gray-50 font-semibold transition-colors duration-200">
                  View & Apply
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
