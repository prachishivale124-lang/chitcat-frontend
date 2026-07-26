"use client";

import { useState, useEffect, useRef } from "react";
import { useChatStore } from "@/store/chatStore";
import { useSocketStore } from "@/store/socketStore";
import { useAuthStore } from "@/store/auth.store";
import api from "@/lib/api";
import { Send, Image as ImageIcon, Paperclip, MoreVertical, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import dayjs from "dayjs";

export default function ChatWindow() {
  const { activeConversationId, activePartner, messages, setMessages } = useChatStore();
  const { user } = useAuthStore();
  const { sendMessage, emitTypingStart, emitTypingStop } = useSocketStore();
  
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (activeConversationId) {
      setIsLoading(true);
      api.get(`/chat/conversations/${activeConversationId}/messages`)
        .then(res => setMessages(res.data))
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [activeConversationId, setMessages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContent(e.target.value);
    if (activePartner && activeConversationId) {
      emitTypingStart(activePartner.id, activeConversationId);
      
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        emitTypingStop(activePartner.id, activeConversationId);
      }, 1000);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !activePartner || !activeConversationId) return;

    sendMessage({
      receiverId: activePartner.id,
      conversationId: activeConversationId,
      content: content.trim(),
    });
    
    setContent("");
    emitTypingStop(activePartner.id, activeConversationId);
  };

  if (!activeConversationId || !activePartner) {
    return (
      <div className="flex-1 bg-white/40 dark:bg-black/40 glass-card rounded-2xl flex items-center justify-center border border-white/40 shadow-sm h-[600px]">
        <div className="text-center text-gray-500">
          <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <p>Select a conversation to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white/60 dark:bg-black/50 glass-card rounded-2xl flex flex-col overflow-hidden border border-white/40 shadow-sm h-[600px]">
      {/* Header */}
      <div className="px-6 py-4 bg-white/60 dark:bg-black/60 border-b border-white/30 dark:border-white/10 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB6C1] to-[#F9D5E5] flex items-center justify-center font-bold text-[#420C20]">
            {activePartner.avatarUrl ? <img src={activePartner.avatarUrl} alt="" className="w-full h-full rounded-full object-cover" /> : activePartner.firstName[0]}
          </div>
          <div>
            <h3 className="font-semibold text-[#190f14] dark:text-[#FFFDD0]">{activePartner.firstName} {activePartner.lastName}</h3>
            <p className="text-xs text-green-500">Online</p>
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-gray-500">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <Loader2 className="w-6 h-6 text-[#420C20] animate-spin" />
          </div>
        ) : (
          messages.map((msg, i) => {
            const isMe = msg.senderId === user?.id;
            return (
              <motion.div
                key={msg.id || i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${
                    isMe 
                    ? 'bg-gradient-to-r from-[#FFB6C1] to-[#F9D5E5] text-[#420C20] rounded-tr-sm' 
                    : 'bg-white dark:bg-[#1a1116] text-[#190f14] dark:text-[#FFFDD0] rounded-tl-sm border border-gray-100 dark:border-white/10'
                  } shadow-sm`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
                <span className="text-[10px] text-gray-500 mt-1 mx-1">
                  {dayjs(msg.createdAt).format('HH:mm')}
                </span>
              </motion.div>
            )
          })
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 bg-white/60 dark:bg-black/60 border-t border-white/30 dark:border-white/10">
        <div className="flex items-center gap-2">
          <button type="button" className="p-2.5 text-gray-400 hover:text-[#420C20] transition-colors rounded-full hover:bg-black/5 dark:hover:bg-white/5">
            <Paperclip size={20} />
          </button>
          <button type="button" className="p-2.5 text-gray-400 hover:text-[#420C20] transition-colors rounded-full hover:bg-black/5 dark:hover:bg-white/5">
            <ImageIcon size={20} />
          </button>
          
          <input
            type="text"
            value={content}
            onChange={handleInputChange}
            placeholder="Type a message..."
            className="flex-1 bg-white/70 dark:bg-black/40 border border-white/50 dark:border-white/10 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F8C8DC] text-[#190f14] dark:text-[#FFFDD0]"
          />
          
          <button
            type="submit"
            disabled={!content.trim()}
            className="p-3 rounded-full bg-gradient-to-r from-[#420C20] to-[#301934] text-[#F8C8DC] disabled:opacity-50 transition-opacity shadow-md ml-1 hover:shadow-lg"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}

// Needed for initial state empty icon
import { MessageCircle } from "lucide-react";
