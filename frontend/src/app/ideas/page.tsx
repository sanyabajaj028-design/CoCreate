'use client';
import { Lightbulb, Search, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function IdeasPage() {
  const [ideas, setIdeas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/ideas');
        if (res.ok) {
          const data = await res.json();
          setIdeas(data);
        }
      } catch (err) {
        console.error('Failed to fetch ideas:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchIdeas();
  }, []);

  return (
    <div className="p-10 max-w-7xl mx-auto fade-in">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold text-textMain flex items-center gap-3">
          <Lightbulb className="w-10 h-10 text-primary" />
          Idea Discoveries
        </h1>
        <p className="text-textMuted mt-2 text-lg">Explore innovative projects looking for collaborators.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-textMuted" />
          <input 
            type="text" 
            placeholder="Search ideas..." 
            className="bg-background w-full pl-12 pr-4 py-3 rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm"
          />
        </div>
        <button className="px-6 py-3 bg-card border border-border rounded-xl font-semibold text-textMain flex items-center gap-2 hover:bg-surface transition-colors shadow-sm">
          <Filter className="w-5 h-5" />
          Filters
        </button>
      </div>

      {loading ? (
        <p className="text-textMuted">Loading ideas...</p>
      ) : ideas.length === 0 ? (
        <p className="text-textMuted text-lg">No ideas found. Be the first to post one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {ideas.map((idea) => (
            <div key={idea._id} className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:border-primary/40 hover:shadow-hover hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-surface text-textMuted px-3 py-1 rounded-full text-xs font-semibold">{idea.category || 'Tech'}</span>
                <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-md">{idea.members ? idea.members.length : 0} Members</span>
              </div>
              <h3 className="text-xl font-bold text-textMain mb-2 group-hover:text-primary transition-colors">{idea.title}</h3>
              <p className="text-sm text-textMuted mb-6 flex-1">{idea.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {idea.requiredSkills && idea.requiredSkills.map((skill: string, index: number) => (
                   <span key={index} className="text-xs font-semibold bg-surface text-textMuted px-2 py-1 rounded">
                     {skill}
                   </span>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
                <span className="text-sm font-medium text-textMain">By {idea.creator ? idea.creator.name : 'Anonymous'}</span>
                <button className="text-primary font-bold text-sm hover:underline">View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
