import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { User } from "firebase/auth";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase/firebase";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

type UserRole = "CUSTOMER" | "RESTAURANT_ADMIN";

type AppUserProfile = {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: unknown;
  updatedAt?: unknown;
};

type AuthContextValue = {
  firebaseUser: User | null;
  profile: AppUserProfile | null;
  loading: boolean;
  logout: () => Promise<void>;
  ensureUserProfile: (params: {
    uid: string;
    name: string;
    email: string;
  }) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppUserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(uid: string) {
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      setProfile(null);
      return;
    }
    const data = snap.data() as any;
    setProfile({
      uid,
      name: data.name ?? "",
      email: data.email ?? "",
      role: (data.role ?? "CUSTOMER") as UserRole,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }

  async function ensureUserProfile(params: {
    uid: string;
    name: string;
    email: string;
  }) {
    const ref = doc(db, "users", params.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      await setDoc(ref, {
        name: params.name,
        email: params.email,
        role: "CUSTOMER",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(
        ref,
        {
          name: params.name,
          email: params.email,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    }

    await loadProfile(params.uid);
  }

  async function logout() {
    await signOut(auth);
  }

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setFirebaseUser(u);
      if (u) {
        await loadProfile(u.uid);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ firebaseUser, profile, loading, logout, ensureUserProfile }),
    [firebaseUser, profile, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
