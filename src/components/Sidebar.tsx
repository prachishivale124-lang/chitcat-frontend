"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Users, Search } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { useAuthStore } from "@/store/auth.store";
import { useFriendStore } from "@/store/friendStore";
import api from "@/lib/api";
import dayjs from "dayjs";
import FindPeopleModal from "./FindPeopleModal";

export default function Sidebar() {
  const { conversations, activeConversationId, setActiveConversation, setConversations } = useChatStore();
  const { friends, fetchFriends } = useFriendStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<"chats" | "friends">("chats");
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Fetch conversations
    api.get('/chat/conversations')
      .then(res => setConversations(res.data))
      .catch(console.error);

    // Fetch friends
    fetchFriends();
  }, [setConversations, fetchFriends]);

  const handleSelectConversation = (convId: string, partner: any) => {
    setActiveConversation(convId, partner);
  };

  const handleStartChatWithFriend = async (friendId: string) => {
    try {
      const res = await api.post('/chat/conversations', { partnerId: friendId });
      const conv = res.data;
      const otherParticipant = conv.participants.find((p: any) => p.id === friendId);
      setActiveConversation(conv.id, otherParticipant);
      setActiveTab("chats");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="w-80 h-[600px] bg-white/40 dark:bg-black/40 glass-card rounded-2xl flex flex-col overflow-hidden border border-white/40 shadow-sm flex-shrink-0">
      <div className="p-4 border-b border-white/30 dark:border-white/10">
        <div className="flex bg-white/50 dark:bg-black/50 rounded-xl p-1 mb-4">
          <button
            onClick={() => setActiveTab("chats")}
            className={`flex-1 py-1.5 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === "chats" ? "bg-white dark:bg-[#420C20] shadow-sm text-[#420C20] dark:text-[#FFFDD0]" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"}`}
          >
            <MessageCircle size={16} /> Chats
          </button>
          <button
            onClick={() => setActiveTab("friends")}
            className={`flex-1 py-1.5 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-all ${activeTab === "friends" ? "bg-white dark:bg-[#420C20] shadow-sm text-[#420C20] dark:text-[#FFFDD0]" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"}`}
          >
            <Users size={16} /> Contacts
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${activeTab}...`}
            className="w-full pl-9 pr-4 py-2 bg-white/50 dark:bg-black/30 border border-white/50 dark:border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[#F8C8DC]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
        <AnimatePresence>
          {activeTab === "chats" ? (
            conversations.filter(conv => {
              const partner = conv.participants.find(p => p.id !== user?.id);
              if (!partner) return false;
              const name = `${partner.firstName} ${partner.lastName}`.toLowerCase();
              return name.includes(searchQuery.toLowerCase());
            }).map(conv => {
              const partner = conv.participants.find(p => p.id !== user?.id);
              if (!partner) return null;
              
              const isSelected = activeConversationId === conv.id;

              return (
                <motion.div
                  key={conv.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => handleSelectConversation(conv.id, partner)}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${isSelected ? "bg-white/70 dark:bg-black/60 shadow-sm border border-white/40" : "hover:bg-white/40 dark:hover:bg-black/30"}`}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB6C1] to-[#F9D5E5] flex-shrink-0 flex items-center justify-center font-bold text-[#420C20]">
                    {partner.avatarUrl ? <img src={partner.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" /> : partner.firstName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <p className="font-semibold text-sm text-[#190f14] dark:text-[#FFFDD0] truncate">{partner.firstName} {partner.lastName}</p>
                      {conv.lastMessage && (
                        <span className="text-[10px] text-gray-500 flex-shrink-0 ml-2">
                          {dayjs(conv.lastMessage.createdAt).format('HH:mm')}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 truncate">
                      {conv.lastMessage ? conv.lastMessage.content : "Start a conversation"}
                    </p>
                  </div>
                </motion.div>
              );
            })
          ) : (
            friends.filter(friend => {
              const name = `${friend.firstName} ${friend.lastName}`.toLowerCase();
              return name.includes(searchQuery.toLowerCase());
            }).map(friend => (
              <motion.div
                key={friend.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => handleStartChatWithFriend(friend.id)}
                className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-white/40 dark:hover:bg-black/30 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB6C1] to-[#F9D5E5] flex-shrink-0 flex items-center justify-center font-bold text-[#420C20]">
                  {friend.avatarUrl ? <img src={friend.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" /> : friend.firstName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-[#190f14] dark:text-[#FFFDD0] truncate">{friend.firstName} {friend.lastName}</p>
                  <p className="text-[11px] text-gray-500 truncate">{friend.status}</p>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
        
        {(activeTab === "chats" && conversations.length === 0) && (
          <div className="text-center text-sm text-gray-500 py-10">No conversations yet</div>
        )}
        
        {(activeTab === "friends" && friends.length === 0) && (
          <div className="text-center text-sm text-gray-500 py-10">No contacts found</div>
        )}
      </div>

      <div className="p-4 border-t border-white/30 dark:border-white/10">
        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FFB6C1] to-[#F9D5E5] dark:from-[#420C20] dark:to-[#301934] text-[#420C20] dark:text-[#FFFDD0] font-semibold text-sm shadow-sm hover:shadow-md transition-all"
        >
          Find People
        </button>
      </div>

      <FindPeopleModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
    </div>
  );
}
