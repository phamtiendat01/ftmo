import { useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  displayName?: string;
  name?: string;
  first_name?: string;
  last_name?: string;
  role?: string;
  phone?: string;
  country?: string;
  city?: string;
  address?: string;
  birthday?: string;
  gender?: number;
  [key: string]: any;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  loading: boolean;
}

export const useAuth = (): AuthState => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    token: null,
    loading: true
  });

  useEffect(() => {
    const initAuth = () => {
      const token = localStorage.getItem('token');
      const userString = localStorage.getItem('user');
      
      if (!token || !userString) {
        setAuthState({
          user: null,
          isAuthenticated: false,
          token: null,
          loading: false
        });
        return;
      }

      try {
        const localUser = JSON.parse(userString);
        const fullName = `${localUser.first_name || ''} ${localUser.last_name || ''}`.trim();
        
        setAuthState({
          user: {
            id: localUser.id,
            email: localUser.email,
            displayName: fullName || localUser.email,
            name: fullName,
            first_name: localUser.first_name,
            last_name: localUser.last_name,
            role: localUser.role,
            phone: localUser.phone,
            country: localUser.country,
            city: localUser.city,
            address: localUser.address,
            birthday: localUser.birthday,
            gender: localUser.gender,
            ...localUser
          },
          isAuthenticated: true,
          token,
          loading: false
        });
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setAuthState({
          user: null,
          isAuthenticated: false,
          token: null,
          loading: false
        });
      }
    };

    initAuth();
  }, []);

  return authState;
};
