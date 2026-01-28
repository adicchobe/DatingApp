
import React, { useState } from 'react';
import { Sparkles, Mic, MessageSquare, Zap, ShieldCheck, ChevronRight } from 'lucide-react';
import { getWingmanAdvice } from '../services/gemini';

const Wingman: React.FC = () => {
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const requestAdvice = async () => {
    setLoading(true);
    const res = await getWingmanAdvice("User is talking to Ananya. They both like trekking. User hasn't asked for a date yet. Conversation is warm.");
    setAdvice(res);
    setLoading(false);
  };

  return (
    <div className="px-8 pt-8 pb-32 flex flex-col gap-10 bg-white min-h-full">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-display font-black text-slate-900 leading-tight">AI Wingman</h2>
          <p className="text-sm font-medium text-slate-400 mt-2">Your data-backed dating co-pilot.</p>
        </div>
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner">
          <Sparkles size={28} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: Zap, label: 'Response AI', color: 'bg-orange-50 text-orange-600' },
          { icon: ShieldCheck, label: 'Trust Scan', color: 'bg-green-50 text-green-600' },
          { icon: MessageSquare, label: 'Chat Sim', color: 'bg-blue-50 text-blue-600' },
          { icon: Sparkles, label: 'Vibe Match', color: 'bg-purple-50 text-purple-600' }
        ].map((tool, i) => (
          <button key={i} className="bg-slate-50 border border-slate-100 p-5 rounded-[32px] flex flex-col gap-3 hover:bg-white hover:shadow-xl transition-all btn-spring group text-left">
            <div className={`${tool.color} p-3 rounded-2xl w-fit group-hover:scale-110 transition-transform`}>
              <tool.icon size={20} />
            </div>
            <span className="text-[11px] font-black uppercase tracking-widest text-slate-800">{tool.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-10 relative">
        {advice ? (
          <div className="w-full bg-slate-900 text-white rounded-[40px] p-8 relative overflow-hidden shadow-2xl animate-in zoom-in duration-300">
            <div className="absolute -top-10 -right-10 opacity-10">
              <Sparkles size={200} />
            </div>
            <div className="flex items-center gap-2 mb-6 text-indigo-400">
              <Sparkles size={18} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Direct Advice</span>
            </div>
            <p className="text-lg font-medium leading-relaxed italic text-slate-100">
              "{advice}"
            </p>
            <button 
              onClick={() => setAdvice('')}
              className="mt-8 flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
            >
              Get new perspective <ChevronRight size={16} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-8">
            <button 
              onClick={requestAdvice}
              disabled={loading}
              className="relative group active:scale-95 transition-all"
            >
              <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
                loading ? 'scale-90 opacity-50 bg-slate-100 animate-pulse' : 'bg-white shadow-[0_20px_50px_rgba(79,70,229,0.2)] hover:shadow-[0_20px_50px_rgba(79,70,229,0.4)] border border-slate-50'
              }`}>
                {loading ? <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" /> : <Mic className="text-indigo-600" size={48} />}
              </div>
              {!loading && (
                <div className="absolute -inset-4 border-2 border-indigo-100 rounded-full animate-ping opacity-20 pointer-events-none" />
              )}
            </button>
            <div className="text-center">
              <h3 className="text-lg font-black text-slate-800">Ask for coaching</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-[200px]">"How do I ask her out for coffee in a chill way?"</p>
            </div>
          </div>
        )}
      </div>

      {/* Featured Insight */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[40px] p-8 text-white flex flex-col gap-4 shadow-xl shadow-indigo-200">
        <h4 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
          <Zap size={16} className="text-orange-400" />
          Pro Insight of the Day
        </h4>
        <p className="text-base font-medium leading-relaxed opacity-90">
          Bangalore daters prefer coffee on weekday evenings over formal dinners. Try a quick catchup at Blue Tokai.
        </p>
        <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white/20 transition-all mt-2">
          Learn Local Dating Culture
        </button>
      </div>
    </div>
  );
};

export default Wingman;
