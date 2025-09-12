import { mixGetV1 } from '../services/mixin';

export const refreshUserData = async (): Promise<boolean> => {
  try {
    const userString = localStorage.getItem('user');
    if (!userString) {
      console.error('No user found in localStorage');
      return false;
    }

    const localUser = JSON.parse(userString);
    const userId = localUser.id;

    if (!userId) {
      console.error('No user ID found');
      return false;
    }

    const response = await mixGetV1(`/api/v1/be/user/${userId}`);
    
    if (response.status && response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
      return true;
    } else {
      return false;
    }
  } catch (error) {
    return false;
  }
};

// Function to get current user ID from localStorage
export const getCurrentUserId = (): string | null => {
  try {
    const userString = localStorage.getItem('user');
    if (!userString) return null;
    
    const user = JSON.parse(userString);
    return user.id || null;
  } catch (error) {
    return null;
  }
};

// Function to check if user is authenticated
export const isUserAuthenticated = (): boolean => {
  const token = localStorage.getItem('token');
  const userString = localStorage.getItem('user');
  return !!(token && userString);
};
