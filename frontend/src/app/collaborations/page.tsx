'use client';
import { Users, UserPlus, CheckCircle } from 'lucide-react';

export default function CollaborationsPage() {
  const collaborations = [
    { title: 'AI Health Monitoring', role: 'Frontend Developer', status: 'Active', members: 4, progress: 65 },
    { title: 'Eco-friendly Packaging', role: 'Designer', status: 'Pending', members: 2, progress: 10 },
  ];

  return (
    <div className="p-10 max-w-7xl mx-auto fade-in">
      <header className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-extrabold text-textMain flex items-center gap-3">
            <Users className="w-10 h-10 text-primary" />
            My Collaborations
          </h1>
          <p className="text-textMuted mt-2 text-lg">Manage and track the projects you are collaborating on.</p>
        </div>
        <button className="bg-card border border-border text-textMain px-5 py-2.5 rounded-xl font-semibold hover:bg-surface transition-colors shadow-sm flex items-center gap-2">
           <UserPlus className="w-4 h-4" />
           Find New Teams
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {collaborations.map((collab, i) => (
          <div key={i} className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-hover transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-textMain group-hover:text-primary transition-colors">{collab.title}</h3>
                <p className="text-sm font-medium text-textMuted mt-1">Role: <span className="text-textMain">{collab.role}</span></p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${collab.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {collab.status === 'Active' && <CheckCircle className="w-3 h-3" />}
                {collab.status}
              </span>
            </div>
            
            <div className="mt-6">
              <div className="flex justify-between items-center mb-2 text-sm font-medium text-textMuted">
                 <span>Project Progress</span>
                 <span>{collab.progress}%</span>
              </div>
              <div className="w-full bg-surface rounded-full h-2.5 overflow-hidden">
                <div className="bg-primary h-2.5 rounded-full transition-all duration-1000" style={{ width: `${collab.progress}%` }}></div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-border">
              <div className="flex -space-x-2">
                {[...Array(collab.members)].map((_, j) => (
                  <div key={j} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-bold text-textMuted">
                    M
                  </div>
                ))}
              </div>
              <button className="text-sm font-semibold text-primary hover:text-primaryDark">View Workspace</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
