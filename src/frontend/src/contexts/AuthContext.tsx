import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import type { UserProfile } from "../types";

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  profile: UserProfile | null;
  walletBalance: number;
  notificationCount: number;
  login: () => void;
  logout: () => void;
  updateProfile: (profile: UserProfile) => void;
  setWalletBalance: (balance: number) => void;
  setNotificationCount: (count: number) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_PROFILE: UserProfile = {
  id: "user-001",
  gameUID: "1234567890",
  inGameName: "ANANTA_PRO",
  level: 42,
  xp: 8750,
  totalKills: 3247,
  matchesPlayed: 189,
  totalEarnings: 12450.0,
  winRate: 67.8,
  avgKills: 6.4,
  referralCode: "ANANTA42",
  badges: [
    { id: "b1", name: "Sniper Elite", iconUrl: "" },
    { id: "b2", name: "Top 10 Streak", iconUrl: "" },
  ],
  walletBalance: 12450.0,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isInitializing, login, clear } =
    useInternetIdentity();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [walletBalance, setWalletBalance] = useState(0);
  const [notificationCount, setNotificationCount] = useState(3);

  const isLoading = isInitializing;

  useEffect(() => {
    if (isAuthenticated) {
      setProfile(MOCK_PROFILE);
      setWalletBalance(MOCK_PROFILE.walletBalance);
    } else if (!isLoading) {
      setProfile(null);
      setWalletBalance(0);
    }
  }, [isAuthenticated, isLoading]);

  const updateProfile = (p: UserProfile) => {
    setProfile(p);
    setWalletBalance(p.walletBalance);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        profile,
        walletBalance,
        notificationCount,
        login,
        logout: clear,
        updateProfile,
        setWalletBalance,
        setNotificationCount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
