'use client';

import type { User } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '@/lib/firebase-client';
import { Skeleton } from '@/components/ui/skeleton';
import { CreativeFlowLogo } from '@/components/icons';

type AuthContextType = {
  user: User | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {loading ? <SplashScreen /> : children}
    </AuthContext.Provider>
  );
};

const SplashScreen = () => (
  <div className="flex flex-col items-center justify-center h-screen bg-background gap-4">
    <CreativeFlowLogo className="w-24 h-24 text-primary animate-pulse" />
    <p className="text-xl font-headline text-muted-foreground">Loading Creative Flow...</p>
  </div>
);


export const useAuth = () => useContext(AuthContext);
