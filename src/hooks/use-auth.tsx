'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

type User = {
  name: string;
  isAdvocate: boolean;
};

// This is a mock auth state. In a real app, you'd use a proper auth provider.
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const handleStorageChange = () => {
       if (typeof window !== 'undefined') {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          try {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
          } catch (e) {
            console.error('Failed to parse user from localStorage', e);
            setUser(null);
          }
        } else {
            setUser(null);
        }
      }
    }
    
    handleStorageChange(); // check on initial load

    window.addEventListener('storage', handleStorageChange);
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    }
  }, []);

  const isLoggedIn = !!user;
  return { isLoggedIn, user };
};


export const useLogout = () => {
    const router = useRouter();

    const logout = useCallback(() => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('user');
            // This event triggers the useAuth hook to update
            window.dispatchEvent(new Event('storage'));
            router.push('/');
        }
    }, [router]);

    return logout;
}
