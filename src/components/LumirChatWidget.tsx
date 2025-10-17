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
  const isMaximizedRef = useRef(false);
  const prevSizeRef = useRef({ width: parseInt(iframeWidth), height: parseInt(iframeHeight) });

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

    // Nút phóng to/thu nhỏ ở góc trên bên phải của iframeContainer
    const toggleBtn = document.createElement('div');
    toggleBtn.style.position = 'absolute';
    toggleBtn.style.top = '8px';
    toggleBtn.style.right = '8px';
    toggleBtn.style.width = '28px';
    toggleBtn.style.height = '28px';
    toggleBtn.style.display = 'flex';
    toggleBtn.style.alignItems = 'center';
    toggleBtn.style.justifyContent = 'center';
    toggleBtn.style.background = 'rgba(0,0,0,0.5)';
    toggleBtn.style.color = '#fff';
    toggleBtn.style.borderRadius = '6px';
    toggleBtn.style.cursor = 'pointer';
    toggleBtn.style.zIndex = '10001';
    toggleBtn.style.userSelect = 'none';
    toggleBtn.title = 'Phóng to';
    // icon phóng to
    const expandIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14L21 3"/><path d="M9 21H3v-6"/><path d="M14 10L3 21"/></svg>';
    // icon thu nhỏ
    const shrinkIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v6h-6"/><path d="M21 21l-7-7"/><path d="M3 9V3h6"/><path d="M3 3l7 7"/></svg>';
    toggleBtn.innerHTML = expandIcon;

    const applyMaxSize = () => {
      // Lưu kích thước hiện tại trước khi phóng to
      prevSizeRef.current = { width: iframeWidthRef.current, height: iframeHeightRef.current };
      const maxW = Math.min(window.innerWidth - 48, 1080);
      const maxH = Math.min(window.innerHeight - (parseInt(buttonSize) + 128), 720);
      iframeWidthRef.current = maxW;
      iframeHeightRef.current = maxH;
      iframeContainer.style.width = `${maxW}px`;
      iframeContainer.style.height = `${maxH}px`;
      toggleBtn.innerHTML = shrinkIcon;
      toggleBtn.title = 'Thu gọn';
      isMaximizedRef.current = true;
    };

    const applyPrevSize = () => {
      const { width, height } = prevSizeRef.current;
      iframeWidthRef.current = width;
      iframeHeightRef.current = height;
      iframeContainer.style.width = `${width}px`;
      iframeContainer.style.height = `${height}px`;
      toggleBtn.innerHTML = expandIcon;
      toggleBtn.title = 'Phóng to';
      isMaximizedRef.current = false;
    };

    toggleBtn.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      if (!chatStateRef.current.isOpen) return;
      if (isMaximizedRef.current) {
        applyPrevSize();
      } else {
        applyMaxSize();
      }
    };

    // Cập nhật kích thước khi window resize nếu đang phóng to
    const handleWindowResize = () => {
      if (!isMaximizedRef.current) return;
      const maxW = Math.min(window.innerWidth - 48, 1080);
      const maxH = Math.min(window.innerHeight - (parseInt(buttonSize) + 128), 720);
      iframeWidthRef.current = maxW;
      iframeHeightRef.current = maxH;
      iframeContainer.style.width = `${maxW}px`;
      iframeContainer.style.height = `${maxH}px`;
    };
    window.addEventListener('resize', handleWindowResize);

    iframeContainer.appendChild(toggleBtn);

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
      window.removeEventListener('resize', handleWindowResize);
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
