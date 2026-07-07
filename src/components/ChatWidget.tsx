import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import ReactMarkdown from 'react-markdown';
import { chatApi, productApi, postApi } from '../services/api';
import { IconBot } from './SvgIcon';
import './ChatWidget.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const LinkCard = ({ href, children }: any) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (!href) return;
    if (href.startsWith('/san-pham/')) {
      const slug = href.replace('/san-pham/', '');
      productApi.getBySlug(slug).then(res => setData({ type: 'product', ...res.data.data })).catch(() => {});
    } else if (href.startsWith('/tin-tuc/')) {
      const slug = href.replace('/tin-tuc/', '');
      postApi.getBySlug(slug).then(res => setData({ type: 'post', ...res.data.data })).catch(() => {});
    }
  }, [href]);

  if (!data) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  }

  const imageUrl = data.type === 'product' ? data.images?.[0]?.url : data.thumbnailUrl;
  const title = data.type === 'product' ? data.name : data.title;
  const price = data.type === 'product' && data.variants?.[0]?.price ? new Intl.NumberFormat('vi-VN').format(data.variants[0].price) + 'đ' : '';

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="chat-link-card">
      {imageUrl && <img src={imageUrl} alt={title} className="chat-link-card-img" />}
      <div className="chat-link-card-info">
        <h4 className="chat-link-card-title">{title}</h4>
        {price && <span className="chat-link-card-price">{price}</span>}
        <span className="chat-link-card-cta">Xem chi tiết ➜</span>
      </div>
    </a>
  );
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('dogo_chat_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      { role: 'assistant', content: 'Xin chào! Tôi là trợ lý AI của Đồ Gỗ Quốc Hiệu. Tôi có thể giúp gì cho bạn hôm nay?' }
    ];
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('dogo_chat_history', JSON.stringify(messages));
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await chatApi.sendMessage(newMessages.slice(-10));
      setMessages([...newMessages, { role: 'assistant', content: res.data.reply }]);
    } catch (error) {
      console.error('Lỗi khi chat:', error);
      setMessages([...newMessages, { role: 'assistant', content: 'Xin lỗi, tôi đang gặp sự cố kết nối. Vui lòng thử lại sau.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className={`chat-widget-btn pulse-animation ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Tư vấn AI"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        ) : (
          <IconBot size={28} />
        )}
      </button>

      {isOpen && ReactDOM.createPortal(
        <div className="chat-widget-window">
          <div className="chat-widget-header">
            <div className="chat-widget-avatar">
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IconBot size={20} />
              </div>
              <span>AI Tư Vấn</span>
            </div>
            <button className="chat-widget-close" onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="chat-widget-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.role}`}>
                <div className="chat-bubble">
                  {msg.role === 'assistant' ? (
                    <ReactMarkdown
                      components={{
                        a: ({ node, ...props }) => <LinkCard {...props} />
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="chat-message assistant">
                <div className="chat-bubble loading">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-widget-input">
            <input
              type="text"
              placeholder="Nhập câu hỏi của bạn..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} disabled={!input.trim() || loading}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
