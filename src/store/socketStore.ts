import { create } from 'zustand';
import { io, Socket } from 'socket.io-client';
import { useChatStore } from './chatStore';

interface SocketState {
  socket: Socket | null;
  isConnected: boolean;
  connect: () => void;
  disconnect: () => void;
  sendMessage: (payload: { receiverId: string; conversationId: string; content: string; type?: string }) => void;
  emitTypingStart: (receiverId: string, conversationId: string) => void;
  emitTypingStop: (receiverId: string, conversationId: string) => void;
}

/**
 * Derives the WebSocket base URL from the API URL env var.
 *
 * NEXT_PUBLIC_API_URL is typically "https://your-backend.onrender.com/api"
 * Socket.IO must connect to the ROOT of the server, NOT the /api sub-path.
 * So we strip the /api suffix.
 */
function getSocketUrl(): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';
  // Remove trailing /api (and any trailing slash) to get the server root
  return apiUrl.replace(/\/api\/?$/, '').replace(/\/$/, '');
}

export const useSocketStore = create<SocketState>((set, get) => ({
  socket: null,
  isConnected: false,

  connect: () => {
    if (get().socket) return;

    const socketUrl = getSocketUrl();

    const socket = io(socketUrl, {
      withCredentials: true,
      transports: ['websocket', 'polling'],
    });

    socket.on('connect', () => set({ isConnected: true }));
    socket.on('disconnect', () => set({ isConnected: false }));

    socket.on('message_received', (message) => {
      useChatStore.getState().addMessage(message);
      useChatStore.getState().updateConversationLastMessage(message.conversationId, message);
    });

    socket.on('user_online', ({ userId: _userId }) => {
      // Could update activePartner status if matching
    });

    socket.on('user_offline', ({ userId: _userId, lastSeen: _lastSeen }) => {
      // Could update activePartner status
    });

    set({ socket });
  },

  disconnect: () => {
    const { socket } = get();
    if (socket) {
      socket.disconnect();
      set({ socket: null, isConnected: false });
    }
  },

  sendMessage: (payload) => {
    const { socket } = get();
    if (socket) {
      socket.emit('send_message', payload, (ackMessage: ReturnType<typeof useChatStore.getState>['messages'][number]) => {
        // Callback acknowledgment from server
        useChatStore.getState().addMessage(ackMessage);
        useChatStore.getState().updateConversationLastMessage(ackMessage.conversationId, ackMessage);
      });
    }
  },

  emitTypingStart: (receiverId, conversationId) => {
    get().socket?.emit('typing_start', { receiverId, conversationId });
  },

  emitTypingStop: (receiverId, conversationId) => {
    get().socket?.emit('typing_stop', { receiverId, conversationId });
  },
}));
