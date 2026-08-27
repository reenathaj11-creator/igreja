'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { logoutAction } from '@/app/login/actions';
import { createClient } from '@/lib/supabase/client';

type UserRole = 'membro' | 'pastor' | 'admin';

interface AuthContextType {
  role: UserRole;
  userName: string;
  userId: string | null;
  isLoading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>('membro');
  const [userName, setUserName] = useState<string>('Usuário');
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();

        if (session?.user) {
          setUserId(session.user.id);
          const { data: membro } = await supabase
            .from('membros')
            .select('nome, cargo')
            .eq('id', session.user.id)
            .single();

          if (membro) {
            setUserName(membro.nome);
            const cargoLower = membro.cargo.toLowerCase();
            if (cargoLower === 'administrador' || cargoLower === 'presidente') {
              setRole('admin');
            } else if (cargoLower === 'pastor') {
              setRole('pastor');
            } else {
              setRole('membro');
            }
          }
        }
      } catch (error) {
        console.error("Erro ao carregar usuário:", error);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadUser();

    // Listen for auth changes
    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setUserId(null);
        setRole('membro');
        setUserName('Usuário');
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const logout = () => {
    logoutAction();
  };

  return (
    <AuthContext.Provider value={{ role, userName, userId, isLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
