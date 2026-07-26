"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, UserPlus, MessageCircle, Loader2 } from 'lucide-react';
import { useFriendStore } from '@/store/friendStore';
import { useChatStore } from '@/store/chatStore';
import api from '@/lib/api';

interface FindPeopleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FindPeopleModal({ isOpen, onClose }: FindPeopleModalProps) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  
  const { searchUsers, searchResults, isLoading, sendFriendRequest } = useFriendStore();

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (debouncedQuery.length >= 3) {
      searchUsers(debouncedQuery);
    }
  }, [debouncedQuery, searchUsers]);

  const handleStartChat = async (userId: string) => {
    try {
      const res = await api.post('/chat/conversations', { partnerId: userId });
      const conv = res.data;
      const otherParticipant = conv.participants.find((p: any) => p.id === userId);
      useChatStore.getState().setActiveConversation(conv.id, otherParticipant);
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSendRequest = async (userId: string) => {
    await sendFriendRequest(userId);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white/90 dark:bg-black/80 glass rounded-3xl w-full max-w-md p-6 border border-white/50 shadow-2xl relative"
        >
          <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors">
            <X size={20} />
          </button>

          <h2 className="text-2xl font-heading font-semibold text-[#190f14] dark:text-[#FFFDD0] mb-6">Find People</h2>

          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by email, username, or mobile..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/50 dark:bg-black/50 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#F8C8DC] text-[#190f14] dark:text-[#FFFDD0] transition-all"
              autoFocus
            />
          </div>

          <div className="min-h-[200px] max-h-[350px] overflow-y-auto custom-scrollbar pr-2 space-y-3">
            {isLoading ? (
              <div className="flex justify-center items-center h-32">
                <Loader2 className="w-8 h-8 text-[#420C20] animate-spin" />
              </div>
            ) : searchResults.length > 0 ? (
              searchResults.map((u) => (
                <div key={u.id} className="flex items-center justify-between p-3 rounded-2xl bg-white/40 dark:bg-black/40 border border-white/30 dark:border-gray-800 hover:bg-white/60 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFB6C1] to-[#F9D5E5] flex items-center justify-center text-lg font-bold text-[#420C20] shadow-sm">
                      {u.avatarUrl ? <img src={u.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" /> : u.firstName[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-[#190f14] dark:text-[#FFFDD0] text-sm">{u.firstName} {u.lastName}</p>
                      <p className="text-xs text-gray-500 truncate w-32">{u.username || u.email}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleStartChat(u.id)} className="p-2.5 rounded-full bg-[#F8C8DC]/20 hover:bg-[#F8C8DC]/40 text-[#420C20] dark:text-[#F8C8DC] transition-colors" title="Start Chat">
                      <MessageCircle size={18} />
                    </button>
                    <button onClick={() => handleSendRequest(u.id)} className="p-2.5 rounded-full bg-[#420C20] text-white hover:bg-[#301934] transition-colors shadow-md" title="Send Friend Request">
                      <UserPlus size={18} />
                    </button>
                  </div>
                </div>
              ))
            ) : query.length >= 3 ? (
              <div className="flex flex-col items-center justify-center h-32 text-gray-500 text-sm">
                <p>No users found.</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-32 text-gray-500 text-sm text-center">
                <Search size={32} className="mb-3 opacity-20" />
                <p>Type at least 3 characters to search</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
