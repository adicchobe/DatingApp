
import React, { useState, useEffect, useRef } from 'react';
import { Profile, Message, DateSuggestion } from '../types';
import { Send, Sparkles, MapPin, Coffee, ExternalLink, Calendar, Plus, MoreHorizontal } from 'lucide-react';
import { getIcebreaker, suggestDatesInIndia } from '../services/gemini';

interface Props {
  profile: Profile;
}

const ChatView: React.FC<Props> = ({ profile }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [icebreaker, setIcebreaker] = useState('');
  const [dateSpots, setDateSpots] = useState<DateSuggestion[]>([]);
  const [loadingDates, setLoadingDates] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchIcebreaker = async () => {
      const text = await getIcebreaker(profile.name, profile.interests);
      setIcebreaker(text);
    };
    fetchIcebreaker();

    setMessages([
      { 
        id: '1', 
        sender: 'other', 
        text: `Hey! Your profile vibe score is ${profile.vibeScore}%. Honestly, the trekking photos had me sold. 🏔️`, 
        timestamp: new Date() 
      }
    ]);
  }, [profile]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
    setInputText('');
  };

  const planDate = async () => {
    setLoadingDates(true);
    const spots = await suggestDatesInIndia(profile.location.split(',')[1]?.trim() || 'Bangalore', profile.interests);
    setDateSpots(spots);
    setLoadingDates(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#f8fafc]">
      {/* Premium Header */}
      <div className="px-6 py-4 bg-white/80 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img src={profile.imageUrl} className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-md" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900 leading-none mb-1">{profile.name}</h3>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={planDate}
            className="bg-slate-900 text-white p-3 rounded-2xl shadow-lg hover:bg-slate-800 transition-all btn-spring"
          >
            <Calendar size={20} />
          </button>
          <button className="p-3 rounded-2xl bg-slate-50 text-slate-400 btn-spring">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-8 no-scrollbar flex flex-col gap-6">
        <div className="flex justify-center mb-4">
          <div className="px-4 py-1.5 rounded-full bg-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Matched {new Date().toLocaleDateString()}
          </div>
        </div>

        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-5 py-3.5 rounded-3xl text-sm font-medium leading-relaxed ${
              msg.sender === 'user' 
                ? 'bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-[0_10px_20px_rgba(244,63,94,0.2)] rounded-br-none' 
                : 'bg-white text-slate-700 shadow-sm rounded-bl-none border border-slate-100'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {/* AI Helper Overlay */}
        {icebreaker && messages.length < 3 && (
          <div className="mx-auto max-w-[90%] bg-gradient-to-br from-orange-50 to-rose-50 border border-orange-100 rounded-[32px] p-6 shadow-sm animate-in slide-in-from-bottom-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-orange-400 p-2 rounded-xl text-white">
                <Sparkles size={16} />
              </div>
              <span className="text-xs font-black text-orange-600 uppercase tracking-widest">AI Concierge Tips</span>
            </div>
            <p className="text-sm text-slate-700 italic font-medium leading-relaxed">
              "Hey {profile.name}, {icebreaker}"
            </p>
            <button 
              onClick={() => { setInputText(icebreaker); setIcebreaker(''); }}
              className="mt-4 w-full bg-white py-2.5 rounded-2xl text-[10px] font-bold text-orange-600 uppercase tracking-widest border border-orange-100 hover:bg-orange-100 transition-colors shadow-sm"
            >
              Use this response
            </button>
          </div>
        )}

        {/* Date Spot Cards */}
        {dateSpots.length > 0 && (
          <div className="flex flex-col gap-4 animate-in fade-in zoom-in duration-300">
            <p className="text-[10px] font-black text-slate-400 text-center uppercase tracking-[0.2em] my-4">Expert Curated Meetups</p>
            <div className="flex overflow-x-auto gap-4 no-scrollbar pb-4 -mx-2 px-2">
              {dateSpots.map((spot, i) => (
                <div key={i} className="min-w-[280px] bg-white p-5 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <div className="bg-rose-50 p-3 rounded-2xl">
                      <Coffee className="text-rose-500" size={24} />
                    </div>
                    <span className="text-[10px] font-black text-green-500 bg-green-50 px-2 py-1 rounded-lg uppercase">Highly Recommended</span>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-slate-900">{spot.title}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{spot.reason}</p>
                  </div>
                  <a 
                    href={spot.uri} 
                    target="_blank" 
                    className="mt-auto bg-slate-900 text-white py-3 rounded-2xl text-[10px] font-bold text-center flex items-center justify-center gap-2 uppercase tracking-widest hover:bg-slate-800 transition-all btn-spring"
                  >
                    Send Invitation <ExternalLink size={12} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Modern Input */}
      <div className="px-6 py-8 bg-white border-t border-slate-100 pb-24">
        <div className="bg-slate-50 p-2 rounded-[32px] flex items-center gap-2 border border-slate-100 shadow-inner">
          <button className="p-3 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
            <Plus size={24} />
          </button>
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Write a message..."
            className="flex-1 bg-transparent py-3 px-2 text-sm font-medium focus:outline-none placeholder:text-slate-400"
          />
          <button 
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className={`p-3 rounded-2xl transition-all shadow-lg btn-spring ${
              inputText.trim() 
                ? 'bg-rose-500 text-white shadow-rose-200' 
                : 'bg-slate-200 text-slate-400 shadow-none'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
