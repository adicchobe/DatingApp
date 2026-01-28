
import React from 'react';
import { Settings, Shield, Edit3, MapPin, Award, CheckCircle, ChevronRight, LogOut, Heart } from 'lucide-react';

const ProfileView: React.FC = () => {
  return (
    <div className="px-8 pt-8 pb-40 flex flex-col gap-8 bg-[#fcfcfc]">
      {/* Header Profile */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-display font-black text-slate-900">Profile</h2>
        <button className="p-3 rounded-2xl bg-slate-100 text-slate-500 btn-spring">
          <Settings size={20} />
        </button>
      </div>

      <div className="flex flex-col items-center gap-6 py-4">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-orange-400 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" 
            className="w-40 h-40 rounded-[48px] object-cover border-[6px] border-white shadow-2xl relative z-10" 
          />
          <button className="absolute -bottom-2 -right-2 bg-slate-900 p-3.5 rounded-2xl text-white shadow-xl border-4 border-white z-20 hover:scale-110 transition-transform">
            <Edit3 size={18} />
          </button>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-display font-black text-slate-900 leading-tight">Rahul Singh, 26</h3>
          <p className="text-sm font-bold text-slate-400 mt-1 flex items-center justify-center gap-2 uppercase tracking-widest">
            <MapPin size={14} className="text-rose-500" /> Koramangala, BLR
          </p>
        </div>
      </div>

      {/* Trust & Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 flex flex-col gap-4">
          <div className="bg-green-50 p-3 rounded-2xl w-fit text-green-600">
            <Shield size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Trust Score</p>
            <p className="text-xl font-display font-black text-green-600">98 / 100</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 flex flex-col gap-4">
          <div className="bg-rose-50 p-3 rounded-2xl w-fit text-rose-600">
            <Heart size={24} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Vibe Streak</p>
            <p className="text-xl font-display font-black text-rose-600">12 Days</p>
          </div>
        </div>
      </div>

      {/* Settings Menu */}
      <div className="flex flex-col gap-3">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] px-2 mb-2">Account Management</h4>
        {[
          { icon: Award, label: 'Membership Benefits', color: 'text-orange-500' },
          { icon: CheckCircle, label: 'Safety & Verification', color: 'text-indigo-500' },
          { icon: Edit3, label: 'My Prompt Answers', color: 'text-rose-500' },
          { icon: LogOut, label: 'Sign Out', color: 'text-slate-400' }
        ].map((item, i) => (
          <button 
            key={i} 
            className="group w-full bg-white px-6 py-5 rounded-[24px] border border-slate-100 flex items-center justify-between hover:bg-slate-50 transition-all btn-spring"
          >
            <div className="flex items-center gap-4">
              <div className={`${item.color} bg-current/10 p-2.5 rounded-xl`}>
                <item.icon size={20} className="text-inherit" />
              </div>
              <span className="text-sm font-black text-slate-800 tracking-tight">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
          </button>
        ))}
      </div>

      {/* Premium CTA */}
      <div className="mt-4 p-8 rounded-[40px] bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <Award size={80} />
        </div>
        <h5 className="text-lg font-display font-black mb-2">Go DilSe Gold</h5>
        <p className="text-xs font-medium text-slate-400 leading-relaxed mb-6">
          See who vibes with you first and get 2x better AI Wingman responses.
        </p>
        <button className="w-full bg-gradient-to-r from-rose-500 to-orange-400 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-rose-900/40">
          Upgrade Now
        </button>
      </div>
    </div>
  );
};

export default ProfileView;
