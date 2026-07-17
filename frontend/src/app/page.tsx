'use client';
import { Lightbulb, Users, MessageSquare, Plus, Activity, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  
  const [activeIdeasCount, setActiveIdeasCount] = useState<number>(0);
  const [collaboratorsCount, setCollaboratorsCount] = useState<number>(0);
  const [messagesCount, setMessagesCount] = useState<number>(0);
  const [recentActivities, setRecentActivities] = useState<{id: number, action: string, time: string}[]>([]);
  const [featuredIdeas, setFeaturedIdeas] = useState<any[]>([]);
  const [userName, setUserName] = useState<string>('User');

  useEffect(() => {
    // Fetch user from local storage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const userObj = JSON.parse(storedUser);
        if (userObj.name) {
          setUserName(userObj.name.split(' ')[0]); // Use first name if possible
        }
      } catch (e) {}
    }

    // Fetch dashboard stats (real numbers)
    const fetchStats = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/ideas');
        if (res.ok) {
          const data = await res.json();
          setActiveIdeasCount(data.length);
          setFeaturedIdeas(data.slice(0, 2));
          
          // Count total collaborators across all ideas
          let totalCollaborators = 0;
          data.forEach((idea: any) => {
             if (idea.members) totalCollaborators += idea.members.length;
          });
          setCollaboratorsCount(totalCollaborators);
        }
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      }
    };
    fetchStats();
  }, []);

  const stats = [
    { title: 'Active Ideas', value: activeIdeasCount.toString(), icon: Lightbulb, color: 'text-primary' },
    { title: 'Collaborators', value: collaboratorsCount.toString(), icon: Users, color: 'text-green-500' },
    { title: 'New Messages', value: messagesCount.toString(), icon: MessageSquare, color: 'text-purple-500' },
  ];


  return (
    <main className="p-10 max-w-7xl mx-auto fade-in">
      <header className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-textMain tracking-tight">Welcome Back, {userName}!</h1>
          <p className="text-textMuted mt-2 text-lg">Here is what is happening with your projects today.</p>
        </div>
        <Link 
          href="/post-idea" 
          className="bg-primary hover:bg-primaryDark text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 shadow-soft hover:shadow-hover hover:-translate-y-1"
        >
          <Plus className="w-5 h-5" />
          <span>Post New Idea</span>
        </Link>
      </header>

      {/* Stats Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div 
            key={i}
            onMouseEnter={() => setHoveredCard(i)}
            onMouseLeave={() => setHoveredCard(null)}
            className={`bg-card rounded-2xl p-6 shadow-soft transition-all duration-300 border border-transparent ${hoveredCard === i ? 'border-primary/20 shadow-hover -translate-y-1' : ''}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-textMuted font-medium mb-1">{stat.title}</p>
                <h3 className="text-3xl font-bold text-textMain">{stat.value}</h3>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-surface flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Main Content Area */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-card rounded-2xl shadow-soft p-8 border border-border/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-textMain">Featured Ideas</h2>
            <Link href="/ideas" className="text-primary hover:text-primaryDark font-medium transition-colors flex items-center gap-1 group">
               View All
               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {featuredIdeas.length > 0 ? (
              featuredIdeas.map((idea) => (
                <div key={idea._id} className="p-5 rounded-xl border border-border hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-textMain group-hover:text-primary transition-colors">{idea.title}</h3>
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">{idea.category || 'Idea'}</span>
                  </div>
                  <p className="text-textMuted text-sm line-clamp-2">{idea.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs font-medium text-textMuted">
                    <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {idea.members ? idea.members.length : 0} Collaborators</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-4 h-4" /> {idea.comments ? idea.comments.length : 0} Comments</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-textMuted text-sm">No featured ideas yet.</p>
            )}
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-soft p-8 border border-border/50">
          <div className="flex items-center gap-2 mb-6">
             <Activity className="w-6 h-6 text-primary" />
             <h2 className="text-2xl font-bold text-textMain">Recent Activity</h2>
          </div>
          <div className="space-y-6">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <div key={activity.id} className="relative pl-6 before:content-[''] before:absolute before:left-1 before:top-2 before:w-2 before:h-2 before:bg-primary before:rounded-full after:content-[''] after:absolute after:left-[7px] after:top-5 after:w-[2px] after:h-[calc(100%+8px)] after:bg-border last:after:hidden">
                  <p className="text-sm text-textMain font-medium">{activity.action}</p>
                  <span className="text-xs text-textMuted">{activity.time}</span>
                </div>
              ))
            ) : (
              <p className="text-textMuted text-sm">No recent activity.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
