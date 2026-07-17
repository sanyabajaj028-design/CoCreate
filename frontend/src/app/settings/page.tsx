'use client';
import { Settings, User, Bell, Lock, Palette } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function SettingsPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [initial, setInitial] = useState('U');
  const [activeTab, setActiveTab] = useState('account');
  const [themeMode, setThemeMode] = useState('light');

  // Notification states
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [marketingNotif, setMarketingNotif] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const userObj = JSON.parse(storedUser);
        setEmail(userObj.email || '');
        if (userObj.name) {
          const parts = userObj.name.split(' ');
          setFirstName(parts[0]);
          setLastName(parts.length > 1 ? parts.slice(1).join(' ') : '');
          setInitial(userObj.name.charAt(0).toUpperCase());
        }
      } catch (e) { }
    }

    // Set theme safely for client side
    if (typeof window !== 'undefined') {
      if (localStorage.getItem('theme') === 'dark') {
        setThemeMode('dark');
      } else if (localStorage.getItem('theme') === 'system' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        setThemeMode('system');
      } else {
        setThemeMode('light');
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Settings saved successfully!');
  };

  const handleThemeChange = (mode: string) => {
    setThemeMode(mode);
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else if (mode === 'light') {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else { // System
      localStorage.removeItem('theme'); // Removing it falls back to window.matchMedia check on load
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('theme', 'system');
    }
  }

  const tabs = [
    { id: 'account', name: 'Account', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy & Security', icon: Lock },
    { id: 'appearance', name: 'Appearance', icon: Palette },
  ];

  return (
    <div className="p-10 max-w-7xl mx-auto fade-in">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold text-textMain flex items-center gap-3">
          <Settings className="w-10 h-10 text-primary" />
          Settings
        </h1>
        <p className="text-textMuted mt-2 text-lg">Manage your account preferences and application settings.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="w-full lg:w-1/4">
          <nav className="flex flex-col gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 border-l-4 ${activeTab === tab.id ? 'bg-surface/80 text-primary border-primary shadow-sm font-bold' : 'text-textMuted hover:bg-surface hover:text-textMain border-transparent'}`}
              >
                <tab.icon className="w-5 h-5" /> {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content Area */}
        <div className="w-full lg:w-3/4">
          <div className="bg-card rounded-2xl p-8 shadow-soft border border-border/50 fade-in">
            {activeTab === 'account' && (
              <>
                <h2 className="text-2xl font-bold text-textMain mb-6">Account Details</h2>
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-border">
                  <div className="relative group cursor-pointer">
                    <div className="w-24 h-24 rounded-full bg-primary/10 border-4 border-white shadow-soft flex items-center justify-center text-primary text-3xl font-bold">
                      {initial}
                    </div>
                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white text-xs font-semibold">Change</span>
                    </div>
                  </div>
                  <div>
                    <button className="bg-surface hover:bg-gray-200 text-textMain px-4 py-2 rounded-xl text-sm font-semibold transition-colors mb-2">Upload New Picture</button>
                    <p className="text-xs text-textMuted">JPG, GIF or PNG. Max size of 800K</p>
                  </div>
                </div>

                <form className="space-y-6" onSubmit={handleSave}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-textMain">First Name</label>
                      <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} required className="bg-background px-4 py-3 rounded-xl border border-border focus:border-primary outline-none text-textMain" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-textMain">Last Name</label>
                      <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} className="bg-background px-4 py-3 rounded-xl border border-border focus:border-primary outline-none text-textMain" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-textMain">Email Address</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} required readOnly className="bg-background opacity-70 cursor-not-allowed px-4 py-3 rounded-xl border border-border focus:border-primary outline-none text-textMain w-full md:w-1/2" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-textMain">Bio</label>
                    <textarea rows={4} defaultValue="Passionate software developer..." className="bg-background px-4 py-3 rounded-xl border border-border focus:border-primary outline-none text-textMain resize-none" />
                  </div>
                  <div className="flex justify-end pt-4 border-t border-border mt-8">
                    <button type="submit" className="bg-primary hover:bg-primaryDark text-white px-8 py-3 rounded-xl font-semibold shadow-soft hover:shadow-hover hover:-translate-y-0.5 transition-all duration-300">
                      Save Changes
                    </button>
                  </div>
                </form>
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <h2 className="text-2xl font-bold text-textMain mb-6">Notification Preferences</h2>
                <form className="space-y-6" onSubmit={handleSave}>
                  <div className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border">
                    <div>
                      <h4 className="font-bold text-textMain">Email Notifications</h4>
                      <p className="text-sm text-textMuted">Receive daily digests and project updates via email.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={emailNotif} onChange={e => setEmailNotif(e.target.checked)} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border">
                    <div>
                      <h4 className="font-bold text-textMain">Push Notifications</h4>
                      <p className="text-sm text-textMuted">Get real-time alerts for incoming messages and invitations.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={pushNotif} onChange={e => setPushNotif(e.target.checked)} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border">
                    <div>
                      <h4 className="font-bold text-textMain">Marketing Communications</h4>
                      <p className="text-sm text-textMuted">Receive news, special offers, and platform updates.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={marketingNotif} onChange={e => setMarketingNotif(e.target.checked)} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="flex justify-end pt-4 border-t border-border mt-8">
                    <button type="submit" className="bg-primary hover:bg-primaryDark text-white px-8 py-3 rounded-xl font-semibold shadow-soft">Save Preferences</button>
                  </div>
                </form>
              </>
            )}

            {activeTab === 'privacy' && (
              <>
                <h2 className="text-2xl font-bold text-textMain mb-6">Privacy & Security</h2>
                <form className="space-y-6" onSubmit={handleSave}>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-textMain">Profile Visibility</label>
                    <select className="bg-background px-4 py-3 rounded-xl border border-border focus:border-primary outline-none text-textMain">
                      <option value="public">Public (Everyone can see your profile)</option>
                      <option value="collaborators">Collaborators Only</option>
                      <option value="private">Private</option>
                    </select>
                  </div>
                  <div className="pt-6 border-t border-border">
                    <h4 className="font-bold text-textMain mb-4">Change Password</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-textMain">Current Password</label>
                        <input type="password" placeholder="••••••••" className="bg-background px-4 py-3 rounded-xl border border-border focus:border-primary outline-none text-textMain" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-textMain">New Password</label>
                        <input type="password" placeholder="••••••••" className="bg-background px-4 py-3 rounded-xl border border-border focus:border-primary outline-none text-textMain" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end pt-4 border-t border-border mt-8">
                    <button type="submit" className="bg-primary hover:bg-primaryDark text-white px-8 py-3 rounded-xl font-semibold shadow-soft">Update Security Details</button>
                  </div>
                </form>
              </>
            )}

            {activeTab === 'appearance' && (
              <>
                <h2 className="text-2xl font-bold text-textMain mb-6">Appearance</h2>
                <div className="space-y-6">
                  <div className="flex flex-col gap-4">
                    <label className="text-sm font-semibold text-textMain">Interface Theme</label>
                    <div className="flex gap-4">
                      {/* Light Theme Option */}
                      <div
                        onClick={() => handleThemeChange('light')}
                        className={`flex-1 p-4 border-2 rounded-xl cursor-pointer text-center relative ${themeMode === 'light' ? 'border-primary ring-2 ring-primary/20' : 'border-border opacity-70 hover:opacity-100'}`}
                      >
                        <div className="w-full h-24 bg-card rounded-lg shadow-sm border border-border mb-2"></div>
                        <span className={`font-bold ${themeMode === 'light' ? 'text-primary' : 'text-textMuted'}`}>Light Theme</span>
                        {themeMode === 'light' && (
                          <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center"><span className="text-white text-xs">✓</span></div>
                        )}
                      </div>

                      {/* Dark Theme Option */}
                      <div
                        onClick={() => handleThemeChange('dark')}
                        className={`flex-1 p-4 border-2 rounded-xl cursor-pointer text-center relative ${themeMode === 'dark' ? 'border-primary ring-2 ring-primary/20' : 'border-border opacity-70 hover:opacity-100'}`}
                      >
                        <div className="w-full h-24 bg-primary border-primary text-white rounded-lg shadow-sm border border-gray-700 mb-2"></div>
                        <span className={`font-bold ${themeMode === 'dark' ? 'text-primary' : 'text-textMuted'}`}>Dark Theme</span>
                        {themeMode === 'dark' && (
                          <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center"><span className="text-white text-xs">✓</span></div>
                        )}
                      </div>

                      {/* System Theme Option */}
                      <div
                        onClick={() => handleThemeChange('system')}
                        className={`flex-1 p-4 border-2 rounded-xl cursor-pointer text-center relative ${themeMode === 'system' ? 'border-primary ring-2 ring-primary/20' : 'border-border opacity-70 hover:opacity-100'}`}
                      >
                        <div className="w-full h-24 bg-gradient-to-r from-gray-100 to-gray-800 rounded-lg shadow-sm border border-gray-300 mb-2"></div>
                        <span className={`font-bold ${themeMode === 'system' ? 'text-primary' : 'text-textMuted'}`}>System Default</span>
                        {themeMode === 'system' && (
                          <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center"><span className="text-white text-xs">✓</span></div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
