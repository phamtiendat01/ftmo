export const CHAT_WIDGET_CONFIG = {
  // widgetUrl: 'https://flutter-iframe.vercel.app/',
  widgetUrl: 'https://flutter-interflow.vercel.app/',
  buttonColor: '#e9b460',
  buttonSize: '60',
  iframeWidth: '400',
  iframeHeight: '600',
  theme: 'light' as const,
  buttonIcon: '💬'
};

export const CHAT_WIDGET_CONFIGS = {
  primary: {
    ...CHAT_WIDGET_CONFIG,
    buttonColor: '#3B82F6', 
    buttonIcon: '💬'
  },
  
  success: {
    ...CHAT_WIDGET_CONFIG,
    buttonColor: '#10B981', 
    buttonIcon: '✅'
  },
  
  warning: {
    ...CHAT_WIDGET_CONFIG,
    buttonColor: '#F59E0B', 
    buttonIcon: '⚠️'
  },
  
  dark: {
    ...CHAT_WIDGET_CONFIG,
    buttonColor: '#1F2937', 
    theme: 'dark' as const,
    buttonIcon: '🌙'
  }
};
