"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Flower2,
  LogOut,
  MessageCircle,
  Users,
  Bell,
  Settings,
  Search,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { logout } from "@/lib/auth";
import { useAuthStore } from "@/store/auth.store";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, clearAuth } = useAuthStore();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Redirect if not authenticated (client-side guard)
  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.replace("/auth/login");
    }
  }, [mounted, isAuthenticated, router]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
    } catch {
      // Even if API call fails, clear local state
    } finally {
      clearAuth();
      toast.success("You've been logged out. See you soon! 🌸");
      router.replace("/");
    }
  };

  if (!mounted || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FADADD] via-[#F8C8DC] to-[#F9D5E5]">
        <Loader2 className="w-8 h-8 text-[#420C20] animate-spin" />
      </div>
    );
  }

  const displayName = user
    ? `${user.firstName} ${user.lastName}`
    : "Bloom User";
  const initials = user
    ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
    : "BU";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FADADD] via-[#F8C8DC] to-[#F9D5E5] dark:from-[#301934] dark:via-[#420C20] dark:to-[#190f14] flex flex-col">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/30 dark:bg-black/30 border-b border-white/20 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-xl bg-white/50 dark:bg-black/40 border border-white/40 shadow-sm">
              <Flower2 className="w-5 h-5 text-[#420C20] dark:text-[#F8C8DC]" />
            </div>
            <span className="font-heading font-semibold text-[#190f14] dark:text-[#FFFDD0] text-lg">
              BloomChat
            </span>
          </div>

          {/* Search */}
          <div className="hidden sm:flex items-center gap-2 bg-white/40 dark:bg-black/30 border border-white/40 dark:border-white/10 rounded-full px-4 py-2 w-64">
            <Search className="w-4 h-4 text-[#420C20]/50 dark:text-[#F8C8DC]/50 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search conversations…"
              className="bg-transparent text-sm text-[#190f14] dark:text-[#FFFDD0] placeholder:text-[#301934]/40 dark:placeholder:text-[#FADADD]/40 focus:outline-none w-full"
            />
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-xl bg-white/40 dark:bg-black/30 border border-white/30 dark:border-white/10 text-[#420C20] dark:text-[#F8C8DC] hover:shadow-md transition-all"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
            </motion.button>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFB6C1] to-[#F9D5E5] dark:from-[#420C20] dark:to-[#301934] flex items-center justify-center text-xs font-semibold text-[#190f14] dark:text-[#FFFDD0] shadow-sm border border-white/40">
              {initials}
            </div>

            {/* Logout */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/40 dark:bg-black/30 border border-white/30 dark:border-white/10 text-sm text-[#420C20] dark:text-[#F8C8DC] hover:shadow-md transition-all disabled:opacity-50"
            >
              {isLoggingOut ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <LogOut className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">Sign out</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {/* Welcome banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="glass rounded-2xl p-6 sm:p-8 mb-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFB6C1] to-[#F9D5E5] dark:from-[#420C20] dark:to-[#301934] flex items-center justify-center text-xl font-bold text-[#190f14] dark:text-[#FFFDD0] shadow-md border border-white/40 flex-shrink-0">
              {initials}
            </div>
            <div>
              <h1 className="text-2xl font-heading font-semibold text-[#190f14] dark:text-[#FFFDD0]">
                Welcome, {user?.firstName}! 🌸
              </h1>
              <p className="text-sm text-[#301934]/70 dark:text-[#FADADD]/70 mt-0.5">
                {user?.email}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: MessageCircle, label: "Conversations", value: "0", color: "#FFB6C1" },
            { icon: Users, label: "Contacts", value: "0", color: "#F8C8DC" },
            { icon: Bell, label: "Notifications", value: "0", color: "#F9D5E5" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-5 flex items-center gap-4"
            >
              <div
                className="p-3 rounded-xl flex-shrink-0"
                style={{ backgroundColor: `${stat.color}40` }}
              >
                <stat.icon className="w-5 h-5 text-[#420C20] dark:text-[#F8C8DC]" />
              </div>
              <div>
                <p className="text-xs text-[#301934]/60 dark:text-[#FADADD]/60 font-medium">
                  {stat.label}
                </p>
                <p className="text-2xl font-heading font-semibold text-[#190f14] dark:text-[#FFFDD0]">
                  {stat.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chat area placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[320px]"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="p-5 rounded-2xl bg-white/50 dark:bg-black/30 border border-white/40 shadow-md mb-5"
          >
            <Flower2 className="w-10 h-10 text-[#420C20] dark:text-[#F8C8DC]" />
          </motion.div>
          <h2 className="text-xl font-heading font-semibold text-[#190f14] dark:text-[#FFFDD0] mb-2">
            Your chat starts here
          </h2>
          <p className="text-sm text-[#301934]/60 dark:text-[#FADADD]/60 max-w-sm">
            Start a new conversation, find contacts, and experience elegant
            real-time messaging — powered by BloomChat.
          </p>
          <div className="flex gap-3 mt-6">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FFB6C1] to-[#F9D5E5] dark:from-[#420C20] dark:to-[#301934] text-[#190f14] dark:text-[#FFFDD0] font-medium text-sm shadow-md border border-white/30 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              New Chat
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/40 dark:bg-black/30 border border-white/30 dark:border-white/10 text-[#420C20] dark:text-[#F8C8DC] font-medium text-sm hover:shadow-md transition-all"
            >
              <Users className="w-4 h-4" />
              Find People
            </motion.button>
          </div>
        </motion.div>

        {/* Settings quick link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 flex justify-end"
        >
          <button className="flex items-center gap-1.5 text-xs text-[#301934]/50 dark:text-[#FADADD]/50 hover:text-[#420C20] dark:hover:text-[#F8C8DC] transition-colors">
            <Settings className="w-3.5 h-3.5" />
            Account Settings
          </button>
        </motion.div>
      </main>
    </div>
  );
}
