import { useEffect, useRef } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useAccountNumber } from '../hooks/useAccountNumber';
import { useLocation } from 'react-router-dom';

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
  theme = (localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'),
  buttonIcon = `<svg width="24" height="24" fill="white" viewBox="0 0 24 24">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
  </svg>`,
  buttonIconOpen = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down-icon lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>`
}) => {
  const { user, isAuthenticated, loading } = useAuth();
  const accountNumber = useAccountNumber();
  const location = useLocation();
  const scriptLoadedRef = useRef(false);
  const chatStateRef = useRef({ isOpen: false, button: null as HTMLElement | null });
  const isMaximizedRef = useRef(false);
  const elementsRef = useRef<{ button: HTMLElement | null; container: HTMLElement | null; iframe: HTMLIFrameElement | null }>({ 
    button: null, 
    container: null,
    iframe: null 
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const currentTheme = localStorage.getItem('theme') || 'light';
      const iframe = elementsRef.current.iframe;
      
      if (iframe && iframe.src) {
        const url = new URL(iframe.src);
        url.searchParams.set('theme', currentTheme);
        iframe.src = url.toString();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('themeChanged', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('themeChanged', handleStorageChange);
    };
  }, []);

  // Effect để ẩn/hiện widget dựa trên path changes
  useEffect(() => {
    const shouldHideWidget = location.pathname.startsWith('/lumir-chatbot');
    
    if (elementsRef.current.button && elementsRef.current.container) {
      if (shouldHideWidget) {
        elementsRef.current.button.style.display = 'none';
        elementsRef.current.container.style.display = 'none';
      } else {
        elementsRef.current.button.style.display = 'flex';
        elementsRef.current.container.style.display = chatStateRef.current.isOpen ? 'block' : 'none';
      }
    }
  }, [location.pathname]);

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
    urlParams.set('user_id', user?.id || '');
    
    // lang_code từ localStorage
    const langCode = localStorage.getItem('i18nextLng') || 'vi';
    urlParams.set('lang_code', langCode);
    
    if (accountNumber) {
      urlParams.set('account_number', accountNumber);
    }
    
    // Lấy theme từ localStorage thay vì prop
    const currentTheme = localStorage.getItem('theme') || theme || 'light';
    urlParams.set('bot_name', 'Ecmarket');
    urlParams.set('theme', currentTheme);
    
    const iframeSrc = `${widgetUrl}?${urlParams.toString()}`;
    iframe.src = iframeSrc;

    iframeContainer.appendChild(iframe);
    
    // Lưu iframe vào ref để có thể update sau
    elementsRef.current.iframe = iframe;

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
    toggleBtn.innerHTML = expandIcon;

    toggleBtn.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      
      isMaximizedRef.current = !isMaximizedRef.current;
      
      if (isMaximizedRef.current) {
        const headerHeight = 70;
        const bottomPadding = parseInt(buttonSize) + 52;
        const rightPadding = 24;
        
        const pageElement = document.querySelector('.page') || document.querySelector('.layout-wrapper');
        const leftGapFromSidebar = 0;
        let availableWidth = window.innerWidth - rightPadding * 2;
        
        if (pageElement) {
          const pageRect = pageElement.getBoundingClientRect();
          availableWidth = (window.innerWidth - pageRect.left) - leftGapFromSidebar - rightPadding;
          console.log('Page element found:', { 
            windowWidth: window.innerWidth,
            pageLeft: pageRect.left,
            pageWidth: pageRect.width,
            leftGap: leftGapFromSidebar,
            rightPadding,
            calculatedWidth: availableWidth 
          });
        } else {
          console.log('Page element NOT found, using fallback');
        }
        
        const maxWidth = Math.min(availableWidth, 1320);
        const maxHeight = Math.min(window.innerHeight - headerHeight - bottomPadding, 900);
        
        iframeContainer.style.width = `${maxWidth}px`;
        iframeContainer.style.height = `${maxHeight}px`;
        iframeContainer.style.bottom = `${parseInt(buttonSize) + 28}px`;
        iframeContainer.style.right = `${rightPadding}px`;
        
        console.log('Maximized:', { maxWidth, maxHeight });
        
        // Đổi icon thành thu nhỏ
        const minimizeIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>';
        toggleBtn.innerHTML = minimizeIcon;
        toggleBtn.title = 'Thu nhỏ';
      } else {
        iframeContainer.style.width = `${parseInt(iframeWidth)}px`;
        iframeContainer.style.height = `${parseInt(iframeHeight)}px`;
        iframeContainer.style.bottom = `${parseInt(buttonSize) + 28}px`;
        iframeContainer.style.right = '24px';
        
        // Đổi icon thành phóng to
        const expandIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14L21 3"/><path d="M9 21H3v-6"/><path d="M14 10L3 21"/></svg>';
        toggleBtn.innerHTML = expandIcon;
        toggleBtn.title = 'Phóng to';
      }
    };

    const handleWindowResize = () => {
      if (!isMaximizedRef.current) return;
      
      const headerHeight = 70;
      const bottomPadding = parseInt(buttonSize) + 52;
      const rightPadding = 24;
      
      const pageElement = document.querySelector('.page') || document.querySelector('.layout-wrapper');
      const leftGapFromSidebar = 20; // Khoảng cách từ chatbot đến sidebar
      let availableWidth = window.innerWidth - rightPadding * 2;
      
      if (pageElement) {
        const pageRect = pageElement.getBoundingClientRect();
        availableWidth = (window.innerWidth - pageRect.left) - leftGapFromSidebar - rightPadding;
      }
      
      const maxWidth = Math.min(availableWidth, 1320);
      const maxHeight = Math.min(window.innerHeight - headerHeight - bottomPadding, 900);
      
      iframeContainer.style.width = `${maxWidth}px`;
      iframeContainer.style.height = `${maxHeight}px`;
    };
    window.addEventListener('resize', handleWindowResize);

    const appElement = document.querySelector('.app');
    const sidebarObserver = new MutationObserver(() => {
      if (isMaximizedRef.current) {
        handleWindowResize(); // Recalculate khi sidebar thay đổi
      }
    });
    
    if (appElement) {
      sidebarObserver.observe(appElement, {
        attributes: true,
        attributeFilter: ['class']
      });
    }

    iframeContainer.appendChild(toggleBtn);

    button.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      button.blur();
      
      chatStateRef.current.isOpen = !chatStateRef.current.isOpen;
      
      if (chatStateRef.current.isOpen) {
        iframeContainer.style.width = `${parseInt(iframeWidth)}px`;
        iframeContainer.style.height = `${parseInt(iframeHeight)}px`;
        iframeContainer.style.bottom = `${parseInt(buttonSize) + 28}px`;
        button.innerHTML = buttonIconOpen;
      } else {
        iframeContainer.style.width = '0px';
        iframeContainer.style.height = '0px';
        iframeContainer.style.bottom = '24px';
        button.innerHTML = buttonIcon;
        
        if (isMaximizedRef.current) {
          isMaximizedRef.current = false;
          const expandIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14L21 3"/><path d="M9 21H3v-6"/><path d="M14 10L3 21"/></svg>';
          toggleBtn.innerHTML = expandIcon;
          toggleBtn.title = 'Phóng to';
        }
      }
    };

    chatStateRef.current.button = button;
    elementsRef.current.button = button;
    elementsRef.current.container = iframeContainer;

    const shouldHideWidget = location.pathname.startsWith('/lumir-chatbot');
    if (shouldHideWidget) {
      button.style.display = 'none';
      iframeContainer.style.display = 'none';
    }

    document.body.appendChild(button);
    document.body.appendChild(iframeContainer);

    scriptLoadedRef.current = true;

    return () => {
      window.removeEventListener('resize', handleWindowResize);
      sidebarObserver.disconnect();
      if (button.parentNode) {
        button.parentNode.removeChild(button);
      }
      if (iframeContainer.parentNode) {
        iframeContainer.parentNode.removeChild(iframeContainer);
      }
      scriptLoadedRef.current = false;
      elementsRef.current = { button: null, container: null, iframe: null };
    };
  }, [isAuthenticated, widgetUrl, buttonColor, buttonSize, iframeWidth, iframeHeight, theme, buttonIcon, buttonIconOpen, user?.id, accountNumber, location.pathname]);

  if (!isAuthenticated || loading) {
    return null;
  }

  return null;
};

export default LumirChatWidget;