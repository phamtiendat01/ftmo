import { useEffect, useRef } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useAccountNumber } from '../hooks/useAccountNumber';

interface LumirChatWidgetProps {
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

const LumirChatWidget: React.FC<LumirChatWidgetProps> = ({
  widgetUrl = 'https://lumir-rag-agents.wealthfarming.org/iframe/chat-with-multi-intents',
  buttonColor = '#e9b460',
  buttonSize = '60',
  iframeWidth = '400',
  iframeHeight = '600',
  theme = 'light',
  buttonIcon = `<svg width="24" height="24" fill="white" viewBox="0 0 24 24">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
  </svg>`,
  buttonIconOpen = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down-icon lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>`
}) => {
  const { user, isAuthenticated, loading } = useAuth();
  const accountNumber = useAccountNumber();
  const scriptLoadedRef = useRef(false);
  const chatStateRef = useRef({ isOpen: false, button: null as HTMLElement | null });

  useEffect(() => {
    if (!isAuthenticated || scriptLoadedRef.current) return;

    // Tạo button
    const button = document.createElement('div');
    button.style.position = 'fixed';
    button.style.bottom = '24px';
    button.style.right = '24px';
    button.style.width = `${buttonSize}px`;
    button.style.height = `${buttonSize}px`;
    button.style.backgroundColor = buttonColor;
    button.style.borderRadius = '50%';
    button.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    button.style.cursor = 'pointer';
    button.style.zIndex = '9999';
    button.style.display = 'flex';
    button.style.alignItems = 'center';
    button.style.justifyContent = 'center';
    button.style.outline = 'none';
    button.style.border = 'none';
    button.style.userSelect = 'none';
    (button.style as any).webkitUserSelect = 'none';
    button.innerHTML = buttonIcon;

    const iframeContainer = document.createElement('div');
    iframeContainer.style.position = 'fixed';
    iframeContainer.style.bottom = '24px';
    iframeContainer.style.right = '24px';
    iframeContainer.style.width = '0px';
    iframeContainer.style.height = '0px';
    iframeContainer.style.zIndex = '9998';
    iframeContainer.style.transition = 'all 0.3s ease';
    iframeContainer.style.overflow = 'hidden';
    iframeContainer.style.borderRadius = '12px';
    iframeContainer.style.boxShadow = '2px 4px 12px rgba(0,0,0,0.2)';
    iframeContainer.style.outline = 'none';
    iframeContainer.style.userSelect = 'none';
    (iframeContainer.style as any).webkitUserSelect = 'none';

    // Tạo iframe
    const iframe = document.createElement('iframe');
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.borderRadius = '12px';
    iframe.style.backgroundColor = 'white';
    iframe.allow = 'clipboard-write; camera; microphone';

    const urlParams = new URLSearchParams();
    urlParams.set('user_id', user?.id || '1481');
    const langCode = localStorage.getItem('i18nextLng') || 'vi';
    urlParams.set('lang_code', langCode);
    
    if (accountNumber) {
      urlParams.set('account_number', accountNumber);
    }
    
    const iframeSrc = `${widgetUrl}?${urlParams.toString()}`;
    iframe.src = iframeSrc;

    iframeContainer.appendChild(iframe);

    button.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      button.blur();
      
      chatStateRef.current.isOpen = !chatStateRef.current.isOpen;
      
      if (chatStateRef.current.isOpen) {
        // Mở iframe
        iframeContainer.style.width = `${iframeWidth}px`;
        iframeContainer.style.height = `${iframeHeight}px`;
        iframeContainer.style.bottom = `${parseInt(buttonSize) + 28}px`;
        button.innerHTML = buttonIconOpen;
      } else {
        // Đóng iframe
        iframeContainer.style.width = '0px';
        iframeContainer.style.height = '0px';
        iframeContainer.style.bottom = '24px';
        button.innerHTML = buttonIcon;
      }
    };

    chatStateRef.current.button = button;

    // Thêm vào DOM
    document.body.appendChild(button);
    document.body.appendChild(iframeContainer);

    scriptLoadedRef.current = true;

    // Cleanup
    return () => {
      if (button.parentNode) {
        button.parentNode.removeChild(button);
      }
      if (iframeContainer.parentNode) {
        iframeContainer.parentNode.removeChild(iframeContainer);
      }
      scriptLoadedRef.current = false;
    };
  }, [isAuthenticated, widgetUrl, buttonColor, buttonSize, iframeWidth, iframeHeight, theme, buttonIcon, buttonIconOpen, user?.id, accountNumber]);

  if (!isAuthenticated || loading) {
    return null;
  }

  return null;
};

export default LumirChatWidget;
