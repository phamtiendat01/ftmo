import { useState, useEffect } from 'react';
import { mixGetV1 } from '../services/mixin';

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
    const initAuth = async () => {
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
        const userId = localUser.id;

        if (!userId) {
          throw new Error('No user ID found');
        }

        // Fetch fresh user data from API
        const response = await mixGetV1(`/api/v1/be/user/${userId}`);
        
        if (response.status && response.data) {
          const userData = response.data;
          const fullName = `${userData.first_name || ''} ${userData.last_name || ''}`.trim();
          
          setAuthState({
            user: {
              id: userData.id,
              email: userData.email,
              displayName: fullName || userData.email,
              name: fullName,
              first_name: userData.first_name,
              last_name: userData.last_name,
              role: userData.role,
              phone: userData.phone,
              country: userData.country,
              city: userData.city,
              address: userData.address,
              birthday: userData.birthday,
              gender: userData.gender,
              ...userData
            },
            isAuthenticated: true,
            token,
            loading: false
          });
        } else {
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
        }
      } catch (error) {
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
