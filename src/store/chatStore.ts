import { create } from 'zustand';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string | null;
  avatarUrl: string | null;
  status: string;
  lastSeen?: string;
}

export interface Message {
  id: string;
  content: string;
  type: string;
  attachments: string | null;
  senderId: string;
  receiverId: string;
  conversationId: string;
  delivered: boolean;
  seen: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  createdAt: string;
  updatedAt: string;
  participants: User[];
  lastMessage?: Message;
}

interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  activePartner: User | null;
  messages: Message[];
  isLoading: boolean;
  
  setConversations: (conversations: Conversation[]) => void;
  setActiveConversation: (id: string, partner: User) => void;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  updateConversationLastMessage: (conversationId: string, message: Message) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  conversations: [],
  activeConversationId: null,
  activePartner: null,
  messages: [],
  isLoading: false,

  setConversations: (conversations) => set({ conversations }),
  
  setActiveConversation: (id, partner) => set({ 
    activeConversationId: id, 
    activePartner: partner,
    messages: [] // Clear messages until fetched
  }),
  
  setMessages: (messages) => set({ messages }),
  
  addMessage: (message) => set((state) => ({
    messages: state.activeConversationId === message.conversationId 
      ? [...state.messages, message] 
      : state.messages
  })),

  updateConversationLastMessage: (conversationId, message) => set((state) => ({
    conversations: state.conversations.map(c => 
      c.id === conversationId ? { ...c, lastMessage: message, updatedAt: new Date().toISOString() } : c
    ).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  })),
}));
