import { create } from "zustand";
import { saveToken, clearToken, getToken } from "../utils/token";

const useAuth = create((set, get) => ({
  token: getToken(),
  user: null,
  loading: false,

  setToken: (token, user = null) => {
    saveToken(token);
    set({ token });

    if (user) {
      set({ user });
    } else {
      get().fetchUser();
    }
  },

  logout: () => {
    clearToken();
    set({ token: null, user: null });
  },

  fetchUser: async () => {
    const token = get().token;
    if (!token) return;

    set({ loading: true });

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      console.log("Fetch user response:", res.status, data);

      if (res.ok) {
        set({ user: data.user, loading: false });
      } else {
        set({ user: null, loading: false });
      }
    } catch (err) {
      console.error("Fetch user error:", err);
      set({ user: null, loading: false });
    }
  },
}));

export default useAuth;
