"use client"
import Link from 'next/link'

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-soft space-y-8 border border-gray-100">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">Join CoCreate</h2>
          <p className="mt-2 text-center text-sm text-gray-500">
            Find teams. Build the future.
          </p>
        </div>
        <form className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <input type="text" required className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent sm:text-sm transition-all" placeholder="Full Name" />
            </div>
            <div>
              <input type="email" required className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent sm:text-sm transition-all" placeholder="Email address" />
            </div>
            <div>
              <input type="password" required className="appearance-none rounded-xl relative block w-full px-4 py-3 border border-gray-200 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent sm:text-sm transition-all" placeholder="Password" />
            </div>
          </div>
          <div>
            <button type="button" onClick={() => window.location.href='/feed'} className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-gray-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 shadow-soft hover:shadow-lg transition-all duration-200">
              Create Account
            </button>
          </div>
        </form>
        <div className="text-center">
            <Link href="/login" className="font-medium text-sm text-gray-500 hover:text-gray-900 transition-colors">Already have an account? Sign in</Link>
        </div>
      </div>
    </div>
  )
}
