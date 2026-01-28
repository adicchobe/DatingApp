
import React, { useState } from 'react';
import { 
  Heart, 
  MessageSquare, 
  Sparkles, 
  User, 
  ShieldCheck,
  Zap,
  Bell
} from 'lucide-react';
import { Profile, View } from './types';
import Discovery from './components/Discovery';
import ChatView from './components/ChatView';
import Wingman from './components/Wingman';
import ProfileView from './components/ProfileView';

const MOCK_PROFILES: Profile[] = [
  {
    id: '1',
    name: 'Ananya',
    age: 24,
    location: 'Indiranagar, Bangalore',
    bio: 'Filter coffee snob. Weekend road trips > clubbing. Looking for someone who can match my chaotic energy.',
    interests: ['Filter Coffee', 'Trekking', 'Classic Rock'],
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    vibeScore: 92,
    intent: 'Long-term'
  },
  {
    id: '2',
    name: 'Ishaan',
    age: 27,
    location: 'Bandra, Mumbai',
    bio: 'Techie by day, musician by night. I make a mean butter chicken and even better playlists.',
    interests: ['Cooking', 'Vinyl', 'Sneakers'],
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    vibeScore: 88,
    intent: 'Casual'
  },
  {
    id: '3',
    name: 'Zoya',
    age: 25,
    location: 'GK-II, Delhi',
    bio: 'Art, history, and street food. Let\'s argue about the best Momos in the city. Selective, but worth it.',
    interests: ['Art History', 'Street Food', 'Standup Comedy'],
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    vibeScore: 95,
    intent: 'Long-term'
  }
];

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('discovery');
  const [matchedProfile, setMatchedProfile] = useState<Profile | null>(null);

  const handleMatch = (profile: Profile) => {
    setMatchedProfile(profile);
    setActiveView('chat');
  };

  return (
    <div className="flex flex-col h-screen max-w-[430px] mx-auto bg-white shadow-[0_0_50px_rgba(0,0,0,0.1)] relative overflow-hidden border-x border-slate-100">
      {/* Premium Header */}
      <header className="px-6 pt-6 pb-4 flex items-center justify-between bg-white/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-400 flex items-center justify-center shadow-lg shadow-rose-200">
            <Heart className="text-white fill-white" size={20} />
          </div>
          <div>
            <h1 className="text-xl font-display font-black tracking-tight text-slate-900">
              DilSe
            </h1>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400 -mt-1">
              Bengaluru
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2.5 rounded-2xl bg-slate-50 text-slate-400 hover:text-rose-500 transition-colors btn-spring">
            <Bell size={20} />
          </button>
          <div className="h-10 w-10 rounded-2xl bg-slate-100 overflow-hidden border-2 border-white shadow-sm cursor-pointer hover:border-rose-100 transition-all">
            <img src="https://picsum.photos/seed/me/100/100" className="w-full h-full object-cover" alt="Me" />
          </div>
        </div>
      </header>

      {/* Main Experience */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative">
        {activeView === 'discovery' && <Discovery profiles={MOCK_PROFILES} onMatch={handleMatch} />}
        {activeView === 'chat' && <ChatView profile={matchedProfile || MOCK_PROFILES[0]} />}
        {activeView === 'wingman' && <Wingman />}
        {activeView === 'profile' && <ProfileView />}
      </main>

      {/* Floating Glass Navigation */}
      <div className="absolute bottom-6 left-6 right-6 z-50">
        <nav className="glass border border-white/50 rounded-[32px] px-2 py-2 flex justify-between items-center shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
          {[
            { id: 'discovery', icon: Zap, label: 'Explore' },
            { id: 'chat', icon: MessageSquare, label: 'Messages' },
            { id: 'wingman', icon: Sparkles, label: 'Wingman' },
            { id: 'profile', icon: User, label: 'Profile' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={`flex-1 flex flex-col items-center justify-center py-3 rounded-[24px] transition-all duration-300 gap-1 btn-spring ${
                activeView === item.id 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <item.icon size={22} strokeWidth={activeView === item.id ? 2.5 : 2} />
              {activeView === item.id && (
                <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default App;
