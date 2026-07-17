"use client"
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem('token')) {
      router.push('/');
    }
  }, [router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        router.push('/');
      } else {
        alert(data.msg || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred during registration');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-card p-10 rounded-3xl shadow-soft space-y-8 border border-border">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-textMain tracking-tight">Join CoCreate</h2>
          <p className="mt-2 text-center text-sm text-textMuted">
            Find teams. Build the future.
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleRegister}>
          <div className="space-y-4">
            <div>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="bg-background appearance-none rounded-xl relative block w-full px-4 py-3 border border-border placeholder-textMuted text-textMain text-textMain focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm transition-all" placeholder="Full Name" />
            </div>
            <div>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-background appearance-none rounded-xl relative block w-full px-4 py-3 border border-border placeholder-textMuted text-textMain text-textMain focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm transition-all" placeholder="Email address" />
            </div>
            <div>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="bg-background appearance-none rounded-xl relative block w-full px-4 py-3 border border-border placeholder-textMuted text-textMain text-textMain focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm transition-all" placeholder="Password" />
            </div>
          </div>
          <div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-primary border-primary text-white hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-soft hover:shadow-lg transition-all duration-200">
              Create Account
            </button>
          </div>
        </form>
        <div className="text-center">
            <Link href="/login" className="font-medium text-sm text-textMuted hover:text-textMain transition-colors">Already have an account? Sign in</Link>
        </div>
      </div>
    </div>
  )
}
