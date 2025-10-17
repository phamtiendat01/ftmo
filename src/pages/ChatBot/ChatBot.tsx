import Layout from 'Layout'
import React from 'react'

const ChatBot = () => {
  // Get theme from localStorage, không lấy từ URL
  const theme = (localStorage.getItem('theme') === 'dark' ? 'dark' : 'light');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = user?.id || '';
  const lang = localStorage.getItem('i18nextLng') || 'vi';
  
  // Get account_number từ URL nếu có
  const urlParams = new URLSearchParams(window.location.search);
  const accountNumber = urlParams.get('account_number') || '';
  
  // Build iframe src với theme từ localStorage
  const src = `https://lumir-rag-agents.wealthfarming.org/iframe/chat-with-multi-intents?user_id=${encodeURIComponent(userId)}&lang_code=${encodeURIComponent(lang)}&bot_name=${encodeURIComponent('Ecmarket')}&theme=${theme}${accountNumber ? `&account_number=${encodeURIComponent(accountNumber)}` : ''}`;
  
  return (
    <Layout>
      <div style={{ height: '80vh' }} className='mt-[82px]'>
        <iframe
          title="Lumir ChatBot"
          src={src}
          style={{ width: '100%', height: '100%', border: 'none' }}
        />
      </div>
    </Layout>
  )
}

export default ChatBot