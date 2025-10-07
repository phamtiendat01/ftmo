import { useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useAccountNumber } from '../hooks/useAccountNumber';
import { CHAT_WIDGET_CONFIG } from './ChatWidget.config';

interface ChatWidgetProps {
  widgetUrl?: string;
  buttonColor?: string;
  buttonSize?: string;
  iframeWidth?: string;
  iframeHeight?: string;
  theme?: 'light' | 'dark';
  buttonIcon?: string;
  buttonIconOpen?: string;
}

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
  buttonIcon = CHAT_WIDGET_CONFIG.buttonIcon,
  buttonIconOpen = CHAT_WIDGET_CONFIG.buttonIconOpen
}) => {
  const { user, isAuthenticated, loading } = useAuth();
  const accountNumber = useAccountNumber();
  const scriptLoadedRef = useRef(false);
  const sentDataRef = useRef(false);
  const chatStateRef = useRef({ isOpen: false, button: null as HTMLElement | null });

  const formatBirthday = (birthday: string | undefined): string => {
    if (!birthday) return "01/01/1990"; 
    
    try {
      const date = new Date(birthday);
      
      if (isNaN(date.getTime())) {
        return "01/01/1990";
      }
      
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      
      return `${day}/${month}/${year}`;
    } catch (error) {
      console.error('Error formatting birthday:', error);
      return "01/01/1990";
    }
  };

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
        city: user.city,
        account_number: accountNumber || null
      }
    };

    try {
      const targetOrigin = 'https://flutter-interflow.vercel.app'; 
      iframe.contentWindow?.postMessage(userData, targetOrigin);
      sentDataRef.current = true;
      return true;
    } catch (error) {
      return false;
    }
  }, [isAuthenticated, user, accountNumber]);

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
          
          const initializeChatWidget = () => {
            const button = document.querySelector('div[style*="position: fixed"][style*="bottom: 24px"][style*="right: 24px"]') as HTMLElement;
            
            if (button) {
              chatStateRef.current.button = button;
              const originalOnClick = button.onclick;
              button.onclick = (e) => {
                if (originalOnClick) {
                  originalOnClick.call(button, e);
                }
                chatStateRef.current.isOpen = !chatStateRef.current.isOpen;
                button.innerHTML = chatStateRef.current.isOpen ? buttonIconOpen : buttonIcon;
              };
              button.innerHTML = buttonIcon;
              
            } else {
              setTimeout(initializeChatWidget, 50);
            }
          };
          
          setTimeout(initializeChatWidget, 100);
        }, 500);
    };

    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      scriptLoadedRef.current = false;
    };
  }, [isAuthenticated, widgetUrl, buttonColor, buttonSize, iframeWidth, iframeHeight, theme, buttonIcon, buttonIconOpen, sendUserDataToIframe]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://flutter-interflow.vercel.app') return;

      if (event.data?.type === 'IFRAME_READY') {
        setTimeout(() => {
          sendUserDataToIframe();
        }, 200);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [sendUserDataToIframe]);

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

  useEffect(() => {
    sentDataRef.current = false;
  }, [user?.id, accountNumber]);

  if (!isAuthenticated || loading) {
    return null;
  }

  return null;
};

export default ChatWidget;
