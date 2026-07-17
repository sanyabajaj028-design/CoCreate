"use client"
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function PostIdea() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const router = useRouter();

  const handlePostIdea = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert("You must be logged in to post an idea.");
      router.push('/login');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/ideas', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ 
          title, 
          description, 
          requiredSkills: requiredSkills.split(',').map(s => s.trim()) 
        })
      });

      if (res.ok) {
        // Idea successfully posted! Navigate to messages so they can see the chat room!
        router.push('/messages');
      } else {
        const data = await res.json();
        alert(data.msg || 'Failed to post idea');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred');
    }
  };

  return (
    <div className="min-h-screen bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10 text-center text-textMuted">
           <Link href="/" className="hover:text-textMain transition-colors">← Back to Dashboard</Link>
        </div>
        <h1 className="text-5xl font-extrabold text-center text-textMain tracking-tight mb-12">Post a New Idea</h1>
        
        <form className="space-y-8 bg-card p-10 sm:p-14 rounded-3xl border border-border shadow-soft" onSubmit={handlePostIdea}>
          <div>
            <label className="block text-sm font-semibold text-textMain mb-2">Project Title</label>
            <input 
              type="text" 
              value={title}
              onChange={e => setTitle(e.target.value)}
              required 
              className="bg-background w-full px-5 py-4 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow text-textMain placeholder-textMuted text-textMain" 
              placeholder="e.g. NextGen Social Network" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-textMain mb-2">Detailed Description</label>
            <textarea 
              required 
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={5} 
              className="bg-background w-full px-5 py-4 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow text-textMain placeholder-textMuted text-textMain" 
              placeholder="What fundamental problem does this solve?"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-semibold text-textMain mb-2">Required Skills (comma separated)</label>
            <input 
              type="text" 
              value={requiredSkills}
              onChange={e => setRequiredSkills(e.target.value)}
              required 
              className="bg-background w-full px-5 py-4 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-shadow text-textMain placeholder-textMuted text-textMain" 
              placeholder="React, Node.js, UI/UX" 
            />
          </div>
          <div className="pt-6">
            <button type="submit" className="w-full py-4 bg-primary border-primary text-white text-white font-semibold rounded-xl hover:bg-black shadow-soft hover:shadow-lg transition-all duration-200">
              Publish Idea to Network
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
