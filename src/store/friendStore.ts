import { create } from 'zustand';
import { User } from './chatStore';
import api from '@/lib/api';

interface FriendRequest {
  id: string;
  sender: User;
  createdAt: string;
}

interface FriendState {
  friends: User[];
  searchResults: User[];
  friendRequests: FriendRequest[];
  isLoading: boolean;
  
  setFriends: (friends: User[]) => void;
  setSearchResults: (results: User[]) => void;
  setFriendRequests: (requests: FriendRequest[]) => void;
  
  searchUsers: (query: string) => Promise<void>;
  sendFriendRequest: (receiverId: string) => Promise<void>;
  acceptFriendRequest: (requestId: string) => Promise<void>;
  fetchFriends: () => Promise<void>;
  fetchFriendRequests: () => Promise<void>;
}

export const useFriendStore = create<FriendState>((set) => ({
  friends: [],
  searchResults: [],
  friendRequests: [],
  isLoading: false,

  setFriends: (friends) => set({ friends }),
  setSearchResults: (searchResults) => set({ searchResults }),
  setFriendRequests: (friendRequests) => set({ friendRequests }),

  searchUsers: async (query) => {
    set({ isLoading: true });
    try {
      const { data } = await api.get(`/users/search?q=${query}`);
      set({ searchResults: data });
    } catch (error) {
      console.error(error);
      set({ searchResults: [] });
    } finally {
      set({ isLoading: false });
    }
  },

  sendFriendRequest: async (receiverId) => {
    try {
      await api.post('/friends/request', { receiverId });
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  acceptFriendRequest: async (requestId) => {
    try {
      await api.post(`/friends/request/${requestId}/accept`);
      set((state) => ({
        friendRequests: state.friendRequests.filter(req => req.id !== requestId)
      }));
    } catch (error) {
      console.error(error);
    }
  },

  fetchFriends: async () => {
    try {
      const { data } = await api.get('/users/friends');
      set({ friends: data });
    } catch (error) {
      console.error(error);
    }
  },

  fetchFriendRequests: async () => {
    try {
      const { data } = await api.get('/friends/requests');
      set({ friendRequests: data });
    } catch (error) {
      console.error(error);
    }
  }
}));
