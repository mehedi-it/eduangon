'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';

export type UserRole = 'principal' | 'teacher' | 'accountant';

export interface AuthUser {
  id: string;
  name: string;
  nameBn: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  roleLabelBn: string;
}

export const DEMO_USERS: Record<UserRole, AuthUser> = {
  principal: {
    id: 'usr-principal-01',
    name: 'Maulana / Principal Mahmudul Hasan',
    nameBn: 'অধ্যক্ষ / মুহতামিম মাহমুদুল হাসান',
    email: 'principal@eduangon.com',
    role: 'principal',
    roleLabel: 'Principal / Super Admin',
    roleLabelBn: 'অধ্যক্ষ / অ্যাডমিন',
  },
  teacher: {
    id: 'usr-teacher-02',
    name: 'Ustad / Lecturer Tariqul Islam',
    nameBn: 'উস্তাদ / প্রভাষক তারিকুল ইসলাম',
    email: 'teacher@eduangon.com',
    role: 'teacher',
    roleLabel: 'Teacher / Faculty',
    roleLabelBn: 'শিক্ষক / অনুষদ',
  },
  accountant: {
    id: 'usr-accountant-03',
    name: 'Md. Rakibul Hasan',
    nameBn: 'মোঃ রাকিবুল হাসান',
    email: 'accounts@eduangon.com',
    role: 'accountant',
    roleLabel: 'Accountant / Staff',
    roleLabelBn: 'হিসাবরক্ষক / স্টাফ',
  },
};

const STORAGE_KEY = 'eduangon_auth_user';
const COOKIE_NAME = 'eduangon_auth';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  loginWithCredentials: (identifier: string, password: string) => { ok: boolean; error?: string };
  loginWithRole: (role: UserRole) => AuthUser;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function persistAuth(user: AuthUser) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  document.cookie = `${COOKIE_NAME}=1; path=/; max-age=86400; SameSite=Lax`;
}

function clearAuth() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  document.cookie = `${COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const hasCookie = document.cookie.includes(`${COOKIE_NAME}=1`);
      if (raw && hasCookie) {
        const parsed = JSON.parse(raw) as AuthUser;
        if (parsed && parsed.id && parsed.role) {
          setUser(parsed);
        } else {
          clearAuth();
        }
      } else {
        clearAuth();
      }
    } catch {
      clearAuth();
    } finally {
      setIsInitialized(true);
    }
  }, []);

  const loginWithRole = useCallback((role: UserRole): AuthUser => {
    const selected = DEMO_USERS[role];
    persistAuth(selected);
    setUser(selected);
    return selected;
  }, []);

  const loginWithCredentials = useCallback((identifier: string, password: string) => {
    const trimmedId = identifier.trim().toLowerCase();
    const trimmedPass = password.trim();

    if (!trimmedId || !trimmedPass) {
      return { ok: false, error: 'Please enter both email/username and password.' };
    }

    let matchedRole: UserRole = 'principal';
    if (trimmedId.includes('teacher') || trimmedId.includes('ustad') || trimmedId.includes('faculty')) {
      matchedRole = 'teacher';
    } else if (trimmedId.includes('account') || trimmedId.includes('staff') || trimmedId.includes('cashier')) {
      matchedRole = 'accountant';
    }

    const baseUser = DEMO_USERS[matchedRole];
    const loggedInUser: AuthUser = {
      ...baseUser,
      email: trimmedId.includes('@') ? trimmedId : `${trimmedId}@eduangon.com`,
      name: trimmedId.includes('@') ? baseUser.name : identifier.trim(),
    };

    persistAuth(loggedInUser);
    setUser(loggedInUser);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitialized,
      loginWithCredentials,
      loginWithRole,
      logout,
    }),
    [user, isInitialized, loginWithCredentials, loginWithRole, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    return {
      user: null,
      isAuthenticated: false,
      isInitialized: false,
      loginWithCredentials: () => ({ ok: false, error: 'AuthProvider not mounted' }),
      loginWithRole: (role) => DEMO_USERS[role],
      logout: () => {},
    };
  }
  return ctx;
}
