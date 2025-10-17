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
  iframeWidth = '340',
  iframeHeight = '560',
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
  const iframeWidthRef = useRef(parseInt(iframeWidth));
  const iframeHeightRef = useRef(parseInt(iframeHeight));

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

    // Tạo iframe container
    const iframeContainer = document.createElement('div');
    iframeContainer.style.position = 'fixed';
    iframeContainer.style.bottom = '24px';
    iframeContainer.style.right = '24px';
    iframeContainer.style.width = '0px';
    iframeContainer.style.height = '0px';
    iframeContainer.style.zIndex = '9998';
    iframeContainer.style.transition = 'width 0.2s ease, height 0.2s ease, bottom 0.2s ease';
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

    // user_id và account_number
    const urlParams = new URLSearchParams();
    urlParams.set('user_id', user?.id || '1481');
    
    // lang_code từ localStorage
    const langCode = localStorage.getItem('i18nextLng') || 'vi';
    urlParams.set('lang_code', langCode);
    
    if (accountNumber) {
      urlParams.set('account_number', accountNumber);
    }
    urlParams.set('bot_name', 'Ecmarket');
    
    const iframeSrc = `${widgetUrl}?${urlParams.toString()}`;
    iframe.src = iframeSrc;

    iframeContainer.appendChild(iframe);

    // Thêm chức năng resize 
    const resizeHandle = document.createElement('div');
    resizeHandle.style.position = 'absolute';
    resizeHandle.style.left = '0';
    resizeHandle.style.top = '0';
    resizeHandle.style.bottom = '0';
    resizeHandle.style.width = '8px'; 
    resizeHandle.style.cursor = 'ew-resize';
    resizeHandle.style.zIndex = '10000';
    resizeHandle.style.background = 'transparent';
    resizeHandle.style.borderRadius = '0';
    resizeHandle.style.marginLeft = '-2px'; // Mở rộng vùng kéo

    // Logic resize
    let isResizing = false;
    let startX = 0;
    let startY = 0;
    let startWidth = 0;
    let startHeight = 0;

    resizeHandle.addEventListener('mousedown', (e) => {
      isResizing = true;
      startX = e.clientX;
      startY = e.clientY;
      startWidth = iframeWidthRef.current;
      startHeight = iframeHeightRef.current;
      document.body.style.cursor = 'ew-resize';
      document.body.style.userSelect = 'none';
      iframeContainer.style.transition = 'none';
      iframe.style.pointerEvents = 'none';
      
      e.preventDefault();
      e.stopPropagation();
    });

    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      
      const deltaX = e.clientX - startX;
      const newWidth = Math.max(350, Math.min(1080, startWidth - deltaX));
      
      iframeWidthRef.current = newWidth;
      iframeContainer.style.width = `${newWidth}px`;

      const deltaY = e.clientY - startY;
      const newHeight = Math.max(450, Math.min(640, startHeight - deltaY));

      iframeHeightRef.current = newHeight;
      iframeContainer.style.height = `${newHeight}px`;

      iframe.style.pointerEvents = 'none';
    };

    document.addEventListener('mousemove', handleMouseMove);

    document.addEventListener('mouseup', () => {
      isResizing = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      
      iframeContainer.style.transition = 'width 0.2s ease, height 0.2s ease, bottom 0.2s ease';
      
      iframe.style.pointerEvents = 'auto';
    });

    iframeContainer.appendChild(resizeHandle);

    button.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      button.blur();
      
      chatStateRef.current.isOpen = !chatStateRef.current.isOpen;
      
      if (chatStateRef.current.isOpen) {
        iframeContainer.style.width = `${iframeWidthRef.current}px`;
        iframeContainer.style.height = `${iframeHeightRef.current}px`;
        iframeContainer.style.bottom = `${parseInt(buttonSize) + 28}px`;
        button.innerHTML = buttonIconOpen;
      } else {
        iframeContainer.style.width = '0px';
        iframeContainer.style.height = '0px';
        iframeContainer.style.bottom = '24px';
        button.innerHTML = buttonIcon;
      }
    };

    chatStateRef.current.button = button;

    document.body.appendChild(button);
    document.body.appendChild(iframeContainer);

    scriptLoadedRef.current = true;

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
