import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  getCurrentUser,
  registerAccount,
  saveProfile,
  signIn as signInRequest,
  signOut as signOutRequest,
} from '../api/auth.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [serviceError, setServiceError] = useState('');

  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch((error) => {
        if (active && error.status !== 401) setServiceError(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const runAuthAction = useCallback(async (action) => {
    try {
      const nextUser = await action();
      setUser(nextUser);
      setServiceError('');
      return nextUser;
    } catch (error) {
      if (error.status === 0) setServiceError(error.message);
      throw error;
    }
  }, []);

  const register = useCallback((details) => (
    runAuthAction(() => registerAccount(details))
  ), [runAuthAction]);

  const signIn = useCallback((email, password) => (
    runAuthAction(() => signInRequest(email, password))
  ), [runAuthAction]);

  const signOut = useCallback(() => (
    runAuthAction(async () => {
      await signOutRequest();
      return null;
    })
  ), [runAuthAction]);

  const updateProfile = useCallback((profile) => (
    runAuthAction(() => saveProfile(profile))
  ), [runAuthAction]);

  const value = useMemo(() => ({
    user, loading, serviceError, register, signIn, signOut, updateProfile,
  }), [user, loading, serviceError, register, signIn, signOut, updateProfile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
