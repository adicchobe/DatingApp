
export interface Profile {
  id: string;
  name: string;
  age: number;
  location: string;
  bio: string;
  interests: string[];
  imageUrl: string;
  voiceNoteUrl?: string;
  vibeScore: number;
  intent: 'Casual' | 'Long-term' | 'Friendship';
}

export interface Message {
  id: string;
  sender: 'user' | 'other' | 'ai';
  text: string;
  timestamp: Date;
}

export interface DateSuggestion {
  title: string;
  address: string;
  type: string;
  uri: string;
  reason: string;
}

export type View = 'discovery' | 'chat' | 'wingman' | 'profile';
