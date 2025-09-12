import { useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { CHAT_WIDGET_CONFIG } from './ChatWidget.config';

interface ChatWidgetProps {
  widgetUrl?: string;
  buttonColor?: string;
  buttonSize?: string;
  iframeWidth?: string;
  iframeHeight?: string;
  theme?: 'light' | 'dark';
  buttonIcon?: string;
}

// Extend window interface for autoLogin
declare global {
  interface Window {
    autoLogin?: () => void;
  }
}

const ChatWidget: React.FC<ChatWidgetProps> = ({
  widgetUrl = CHAT_WIDGET_CONFIG.widgetUrl,
  buttonColor = CHAT_WIDGET_CONFIG.buttonColor,
  buttonSize = CHAT_WIDGET_CONFIG.buttonSize,
  iframeWidth = CHAT_WIDGET_CONFIG.iframeWidth,
  iframeHeight = CHAT_WIDGET_CONFIG.iframeHeight,
  theme = CHAT_WIDGET_CONFIG.theme,
  buttonIcon = CHAT_WIDGET_CONFIG.buttonIcon
}) => {
  const { user, isAuthenticated, loading } = useAuth();
  const scriptLoadedRef = useRef(false);
  const sentDataRef = useRef(false);

  const formatBirthday = (birthday: string | undefined): string => {
    if (!birthday) return "01/01/1990"; 
    
    try {
      // Parse the date string
      const date = new Date(birthday);
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        return "01/01/1990";
      }
      
      // Format to dd/mm/yyyy
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      
      return `${day}/${month}/${year}`;
    } catch (error) {
      console.error('Error formatting birthday:', error);
      return "01/01/1990";
    }
  };

  // Function to send user data to iframe
  const sendUserDataToIframe = useCallback(() => {
    if (!isAuthenticated || !user) {
      return false;
    }

    const iframe = document.querySelector('iframe[src*="vercel.app"]') as HTMLIFrameElement ||
                   document.querySelector('#chatbot-iframe') as HTMLIFrameElement;

    if (!iframe) {
      return false;
    }

    const userData = {
      type: "USER_INFO",
      payload: {
        session_id: user.id,
        name: user.displayName || user.email,
        username: user.email,
        birthday: formatBirthday(user.birthday),
        language: "vi",
        email: user.email,
        role: user.role,
        phone: user.phone,
        country: user.country,
        city: user.city
      }
    };

    try {
      const targetOrigin = 'https://flutter-iframe.vercel.app';
      iframe.contentWindow?.postMessage(userData, targetOrigin);
      console.log('🚀 WEB OUT: Sent user data to chat iframe:', userData);
      sentDataRef.current = true;
      return true;
    } catch (error) {
      return false;
    }
  }, [isAuthenticated, user]);

  // Load script and initialize widget
  useEffect(() => {
    if (!isAuthenticated || scriptLoadedRef.current) return;

    const script = document.createElement('script');
    script.src = `${widgetUrl}chat_widget.js`;
    script.dataset.widgetUrl = widgetUrl;
    script.dataset.buttonColor = buttonColor;
    script.dataset.buttonSize = buttonSize;
    script.dataset.iframeWidth = iframeWidth;
    script.dataset.iframeHeight = iframeHeight;
    script.dataset.theme = theme;
    script.dataset.buttonIcon = buttonIcon;

    script.onload = () => {
      scriptLoadedRef.current = true;
      setTimeout(() => {
        sendUserDataToIframe();
      }, 2000);
    };

    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      scriptLoadedRef.current = false;
    };
  }, [isAuthenticated, widgetUrl, buttonColor, buttonSize, iframeWidth, iframeHeight, theme, buttonIcon, sendUserDataToIframe]);

  // Listen for iframe ready messages
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://flutter-iframe.vercel.app') return;

      if (event.data?.type === 'IFRAME_READY') {
        setTimeout(() => {
          sendUserDataToIframe();
        }, 200);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [sendUserDataToIframe]);

  // Global autoLogin function
  useEffect(() => {
    if (isAuthenticated && user) {
      window.autoLogin = () => {
        sentDataRef.current = false;
        sendUserDataToIframe();
      };

      return () => {
        delete window.autoLogin;
      };
    }
  }, [isAuthenticated, user, sendUserDataToIframe]);

  // Reset sent flag when user changes
  useEffect(() => {
    sentDataRef.current = false;
  }, [user?.id]);

  // Only render if user is authenticated
  if (!isAuthenticated || loading) {
    return null;
  }

  return null;
};

export default ChatWidget;
