"use client"
import Link from 'next/link';
import { Home, Lightbulb, Users, MessageSquare, Settings, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const Sidebar = () => {
  const [user, setUser] = useState<{name: string, email: string} | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {}
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  const navItems = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Ideas', href: '/ideas', icon: Lightbulb },
    { name: 'Collaborations', href: '/collaborations', icon: Users },
    { name: 'Messages', href: '/messages', icon: MessageSquare },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-card border-r border-border flex flex-col pt-6 z-40 transition-all duration-300 shadow-soft">
      <div className="px-6 mb-10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl">
          C
        </div>
        <span className="font-extrabold text-2xl tracking-tight text-textMain">CoCreate</span>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-textMuted font-medium hover:bg-surface hover:text-primary transition-all duration-200 group relative overflow-hidden"
          >
            <div className="absolute inset-y-0 left-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-left rounded-r-md"></div>
            <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="relative z-10">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-border mt-auto">
        {user ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-surface transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border-2 border-primary/20 shrink-0">
                {user?.name ? user.name.charAt(0).toUpperCase() : "U" }
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-textMain truncate">{user.name}</p>
                <p className="text-xs text-textMuted truncate">{user.email}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 p-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors w-full"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        ) : (
          <Link href="/login" className="flex items-center justify-center gap-2 p-3 rounded-xl bg-primary text-white font-semibold hover:bg-primaryDark transition-colors">
            Sign In / Register
          </Link>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
