import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-24 bg-white text-center">
      <div className="max-w-3xl flex flex-col items-center space-y-8">
        <h1 className="text-7xl font-extrabold tracking-tighter text-gray-900">
          Build the <span className="text-gray-400">Future.</span> Together.
        </h1>
        <p className="text-2xl text-gray-500 max-w-2xl font-light leading-relaxed">
          Stop swiping on random profiles. Start connecting through bold ideas, building real teams, and launching projects.
        </p>
        
        <div className="flex space-x-6 mt-12 pt-8">
          <Link href="/login" className="px-8 py-4 bg-white text-gray-900 border border-gray-200 shadow-sm rounded-full font-medium hover:bg-gray-50 hover:shadow-soft transition-all duration-300">
            Login
          </Link>
          <Link href="/register" className="px-8 py-4 bg-gray-900 text-white shadow-soft rounded-full font-semibold hover:bg-black hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            Get Started Free
          </Link>
        </div>
      </div>
    </main>
  )
}
