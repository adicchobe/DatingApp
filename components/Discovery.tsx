
import React, { useState } from 'react';
import { Profile } from '../types';
import { Heart, X, MapPin, Sparkles, Volume2, Shield } from 'lucide-react';

interface Props {
  profiles: Profile[];
  onMatch: (profile: Profile) => void;
}

const Discovery: React.FC<Props> = ({ profiles, onMatch }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const profile = profiles[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % profiles.length);
  };

  return (
    <div className="px-6 pt-4 pb-32 flex flex-col gap-8 animate-in fade-in duration-500">
      {/* Vibe Card */}
      <div className="relative h-[68vh] w-full rounded-[40px] overflow-hidden shadow-2xl group cursor-pointer border-[6px] border-white ring-1 ring-slate-100">
        <img 
          src={profile.imageUrl} 
          alt={profile.name} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        
        {/* Dynamic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        
        <div className="absolute top-6 left-6 flex flex-col gap-2">
          <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 text-slate-800 text-[10px] font-black uppercase tracking-widest border border-white/50">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Active Nearby
          </div>
          <div className="glass px-4 py-2 rounded-2xl flex items-center gap-2 text-rose-600 text-[10px] font-black uppercase tracking-widest border border-white/50">
            <Shield size={12} />
            98% Trusted
          </div>
        </div>

        {/* Content Section */}
        <div className="absolute bottom-0 left-0 right-0 p-8 pt-20">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-4xl font-display font-black text-white">{profile.name}</h2>
                <span className="text-2xl font-display text-white/70">, {profile.age}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 text-xs font-medium bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl w-fit border border-white/10">
                <MapPin size={14} className="text-rose-400" />
                {profile.location}
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full glass border-2 border-white/40 flex items-center justify-center text-rose-500 shadow-xl relative animate-float">
                <span className="text-sm font-black">{profile.vibeScore}%</span>
                <Sparkles size={12} className="absolute -top-1 -right-1 text-orange-400" />
              </div>
              <span className="text-[10px] font-black text-white/60 mt-2 uppercase tracking-tighter">Vibe Match</span>
            </div>
          </div>
          
          <p className="text-white/90 text-sm font-medium leading-relaxed mb-6 line-clamp-3 italic tracking-tight">
            "{profile.bio}"
          </p>

          <div className="flex flex-wrap gap-2">
            {profile.interests.map(interest => (
              <span key={interest} className="px-4 py-2 rounded-full glass text-[10px] font-black text-white uppercase tracking-wider border border-white/20 hover:bg-white/30 transition-colors">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Refined Action Control */}
      <div className="flex justify-center items-center gap-6 px-10 -mt-16 relative z-30">
        <button 
          onClick={handleNext}
          className="w-16 h-16 rounded-full bg-white shadow-2xl flex items-center justify-center text-slate-300 hover:text-slate-900 transition-all btn-spring border border-slate-50"
        >
          <X size={28} strokeWidth={3} />
        </button>
        <button 
          onClick={() => onMatch(profile)}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-500 to-orange-500 shadow-[0_15px_30px_rgba(244,63,94,0.4)] flex items-center justify-center text-white transition-all btn-spring active:scale-90 border-[6px] border-white"
        >
          <Heart size={36} fill="white" />
        </button>
        <button 
          className="w-16 h-16 rounded-full bg-white shadow-2xl flex items-center justify-center text-slate-300 hover:text-indigo-500 transition-all btn-spring border border-slate-50"
        >
          <Volume2 size={28} strokeWidth={3} />
        </button>
      </div>

      {/* Discovery Tip */}
      <div className="bg-slate-900 rounded-[32px] p-6 text-white shadow-xl shadow-slate-100 flex items-center gap-4 border border-white/10 group">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform">
          <Sparkles size={24} />
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-indigo-300 mb-1">AI Matchmaking Insight</p>
          <p className="text-sm font-medium text-slate-300 leading-snug">
            You both frequent <span className="text-white font-bold underline decoration-rose-500 underline-offset-4">Third Wave Coffee</span>. Good start!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Discovery;
