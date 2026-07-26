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
import { useSocketStore } from "@/store/socketStore";
import Sidebar from "@/components/Sidebar";
import ChatWindow from "@/components/ChatWindow";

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
    if (mounted) {
      if (!isAuthenticated) {
        router.replace("/auth/login");
      } else {
        useSocketStore.getState().connect();
      }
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

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 py-6 flex gap-4 h-[calc(100vh-64px)]">
        <Sidebar />
        <ChatWindow />
      </main>
    </div>
  );
}
