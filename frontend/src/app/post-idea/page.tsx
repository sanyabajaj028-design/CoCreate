"use client"
import Link from 'next/link'

export default function PostIdea() {
  return (
    <div className="min-h-screen bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10 text-center text-gray-500">
           <Link href="/feed" className="hover:text-gray-900 transition-colors">← Back to Feed</Link>
        </div>
        <h1 className="text-5xl font-extrabold text-center text-gray-900 tracking-tight mb-12">Post a New Idea</h1>
        
        <form className="space-y-8 bg-white p-10 sm:p-14 rounded-3xl border border-gray-100 shadow-soft" onSubmit={(e) => { e.preventDefault(); window.location.href='/feed' }}>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Project Title</label>
            <input type="text" required className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gray-900 focus:outline-none transition-shadow text-gray-900 placeholder-gray-400" placeholder="e.g. NextGen Social Network" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Detailed Description</label>
            <textarea required rows={5} className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gray-900 focus:outline-none transition-shadow text-gray-900 placeholder-gray-400" placeholder="What fundamental problem does this solve?"></textarea>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Required Skills (comma separated)</label>
            <input type="text" required className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gray-900 focus:outline-none transition-shadow text-gray-900 placeholder-gray-400" placeholder="React, Node.js, UI/UX" />
          </div>
          <div className="pt-6">
            <button type="submit" className="w-full py-4 bg-gray-900 text-white font-semibold rounded-xl hover:bg-black shadow-soft hover:shadow-lg transition-all duration-200">
              Publish Idea to Network
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
