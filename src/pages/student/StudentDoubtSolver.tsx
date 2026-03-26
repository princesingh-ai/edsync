import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Paperclip, Image as ImageIcon,
  Menu, X, Sparkles, Copy, Check, Bot
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useNavigate } from 'react-router-dom';
import { generateAIResponse } from '../../services/sarvamAI';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

const EXAMPLE_QUESTIONS = [
  "Explain recursion in simple terms",
  "Help me solve this calculus problem",
  "Summarize today's lecture",
  "Generate practice questions"
];

// --- Markdown Components ---
const CodeBlock = ({ node, inline, className, children, ...props }: any) => {
  const match = /language-(\w+)/.exec(className || '');
  const [copied, setCopied] = useState(false);
  const codeContent = String(children).replace(/\n$/, '');

  const handleCopy = () => {
    navigator.clipboard.writeText(codeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return !inline ? (
    <div className="bg-[#0B0B0F] border border-[#1F1F2E] rounded-[12px] mt-[12px] mb-[12px] overflow-hidden shadow-lg">
      <div className="flex justify-between items-center px-[14px] py-[8px] bg-[#12121A] border-b border-[#1F1F2E]">
        <span className="text-[12px] text-[#A1A1AA] font-mono">{match ? match[1] : 'text'}</span>
        <button 
          onClick={handleCopy}
          className="text-[#A1A1AA] hover:text-[#F5F5F7] transition-all p-1.5 rounded-md hover:bg-[#1F1F2E] flex items-center gap-1.5"
          title="Copy code"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          <span className="text-[11px] font-medium">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <div className="p-[14px] overflow-x-auto">
        <pre className="text-[13px] text-[#F5F5F7] leading-[1.6]">
          <code className={className} {...props}>
            {children}
          </code>
        </pre>
      </div>
    </div>
  ) : (
    <code className="bg-[#1F1F2E]/80 text-[#ECECF1] px-[6px] py-[2px] rounded-[6px] border border-[#262636]/50 text-[13.5px] font-mono text-purple-200" {...props}>
      {children}
    </code>
  );
};

const MarkdownComponents = {
  h1: ({node, ...props}: any) => <h1 className="text-[22px] font-bold mt-[16px] mb-[12px] text-[#F5F5F7] tracking-tight" {...props} />,
  h2: ({node, ...props}: any) => <h2 className="text-[18px] font-semibold mt-[16px] mb-[10px] text-[#F5F5F7] tracking-tight" {...props} />,
  h3: ({node, ...props}: any) => <h3 className="text-base font-medium mt-[12px] mb-[10px] text-[#F5F5F7]" {...props} />,
  p: ({node, ...props}: any) => <p className="mb-[12px] leading-[1.7] text-[15px] text-[#E4E4E7]" {...props} />,
  ul: ({node, ...props}: any) => <ul className="list-disc pl-5 mb-[12px] space-y-[8px] text-[#E4E4E7] text-[15px] marker:text-violet-500" {...props} />,
  ol: ({node, ...props}: any) => <ol className="list-decimal pl-5 mb-[12px] space-y-[8px] text-[#E4E4E7] text-[15px] marker:text-violet-500" {...props} />,
  li: ({node, ...props}: any) => <li className="leading-[1.7] pl-1" {...props} />,
  table: ({node, ...props}: any) => (
    <div className="bg-[#12121A] border border-[#1F1F2E] rounded-[12px] p-[2px] mt-[16px] mb-[16px] overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[#E4E4E7] text-[15px]" {...props} />
      </div>
    </div>
  ),
  th: ({node, ...props}: any) => <th className="font-semibold border-b border-[#262636] p-3 bg-[#0B0B0F]/50 text-[#A1A1AA] text-[13px] uppercase tracking-wider" {...props} />,
  td: ({node, ...props}: any) => <td className="border-b border-[#1F1F2E]/50 p-3" {...props} />,
  code: CodeBlock,
  blockquote: ({node, ...props}: any) => (
    <div className="my-[16px]">
      <blockquote className="border-l-[3px] border-violet-500 bg-violet-500/5 rounded-r-[12px] py-3 pl-4 pr-3 text-[#A1A1AA] text-[15px] leading-[1.7] italic" {...props} />
    </div>
  )
};

// --- Typewriter Component ---
const TypewriterMessage: React.FC<{ content: string; isStreaming: boolean; onComplete: () => void }> = ({ content, isStreaming, onComplete }) => {
  const [displayedContent, setDisplayedContent] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isStreaming) {
      setDisplayedContent(content);
      return;
    }

    if (currentIndex < content.length) {
      const timeout = setTimeout(() => {
        const chunkSize = 4; // Output multiple characters per tick for speed
        setDisplayedContent(prev => prev + content.slice(currentIndex, currentIndex + chunkSize));
        setCurrentIndex(prev => prev + chunkSize);
      }, 8); // 8ms tick for extremely fast streaming
      return () => clearTimeout(timeout);
    } else {
      onComplete();
    }
  }, [currentIndex, content, isStreaming, onComplete]);

  return (
    <div className="markdown-body">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={MarkdownComponents}>
        {displayedContent + (isStreaming ? ' █' : '')}
      </ReactMarkdown>
    </div>
  );
};

// --- Main Component ---
const StudentDoubtSolver: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, inputValue]);

  const handleSendMessage = async (text: string = inputValue) => {
    if (!text.trim() || isLoading) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    setIsLoading(true);
    setError(null);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    try {
      const response = await generateAIResponse({
        message: text
      });

      const newAiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: response,
        timestamp: new Date(),
        isStreaming: true
      };

      setMessages(prev => [...prev, newAiMessage]);
    } catch (err: any) {
      setError("AI service temporarily unavailable. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const markMessageComplete = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, isStreaming: false } : m));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  const hasContent = messages.length > 0;
  const isTyping = inputValue.length > 0;

  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-[#000000] flex flex-col font-sans overflow-hidden">
      
      {/* ── TOP CONTROLS ── */}
      <header className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-20 pointer-events-none">
        <button 
          className="p-2 bg-transparent text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors pointer-events-auto rounded-lg backdrop-blur-sm"
          title="Toggle Sidebar"
        >
          <Menu size={24} />
        </button>
        <button 
          onClick={() => navigate(-1)}
          className="p-2 bg-transparent text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors pointer-events-auto rounded-lg backdrop-blur-sm"
          title="Back"
        >
          <X size={24} />
        </button>
      </header>

      {/* ── MAIN CHAT AREA ── */}
      <div className="flex-1 overflow-y-auto custom-scrollbar w-full pt-[60px] pb-[160px]">
        <div className="max-w-[760px] mx-auto w-full px-4 sm:px-6">
          
          {!hasContent ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="mb-6 relative"
              >
                <div className="absolute inset-0 bg-violet-600/30 blur-xl rounded-full animate-pulse" />
                <div className="w-16 h-16 bg-gradient-to-tr from-violet-600 to-purple-400 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/20 relative z-10 border border-white/10">
                  <Sparkles size={32} className="text-white" />
                </div>
              </motion.div>
              
              <h1 className="text-[32px] sm:text-[40px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E4E4E7] to-[#A1A1AA] mb-10 tracking-tight">
                How can I help you today?
              </h1>
              
              <AnimatePresence>
                {!isTyping && (
                  <motion.div 
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 w-full max-w-[600px]"
                  >
                    {EXAMPLE_QUESTIONS.map((q, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setInputValue(q)}
                        className="px-5 py-3 rounded-full border border-white/5 bg-white/[0.03] backdrop-blur-sm hover:bg-white/[0.08] hover:border-white/10 transition-all shadow-sm"
                      >
                        <span className="text-[14px] font-medium text-[#E4E4E7]">{q}</span>
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="space-y-[32px] py-6">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'user' ? (
                    <div className="bg-gradient-to-br from-violet-600 to-purple-600 text-white rounded-[20px] rounded-br-[4px] px-[18px] py-[12px] max-w-[85%] sm:max-w-[75%] text-[15px] leading-[1.6] whitespace-pre-wrap shadow-md shadow-violet-900/20">
                      {msg.content}
                    </div>
                  ) : (
                    <div className="flex gap-4 w-full max-w-[100%]">
                      <div className="w-8 h-8 rounded-full bg-[#12121A] border border-[#1F1F2E] flex items-center justify-center shrink-0 mt-1 shadow-sm">
                        <Bot size={18} className="text-violet-400" />
                      </div>
                      <div className="flex-1 text-[15px] leading-[1.6] text-[#F5F5F7] overflow-hidden">
                        <TypewriterMessage 
                          content={msg.content} 
                          isStreaming={!!msg.isStreaming} 
                          onComplete={() => markMessageComplete(msg.id)}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
              
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex w-full justify-start"
                >
                  <div className="flex items-center gap-2 max-w-[100%] text-[15px] leading-[1.6] text-[#F5F5F7]">
                    <div className="flex gap-1 py-2">
                      <span className="w-1.5 h-1.5 bg-[#A1A1AA] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-[#A1A1AA] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-[#A1A1AA] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              
              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-center mt-4"
                >
                  <div className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-[14px] text-[14px] flex items-center gap-3">
                    <span>{error}</span>
                    <button 
                      onClick={() => handleSendMessage(messages[messages.length-1]?.content)}
                      className="font-bold text-red-400 hover:text-red-300 underline"
                    >
                      Retry
                    </button>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} className="h-4" />
            </div>
          )}
        </div>
      </div>

      {/* ── FLOATING INPUT AREA ── */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#000000] via-[#000000]/90 to-transparent pt-16 z-20 pointer-events-none">
        <div className="max-w-[760px] mx-auto w-full relative pointer-events-auto">
          
          <div className="w-full bg-[#0B0B0F]/80 backdrop-blur-xl border border-white/10 rounded-[28px] px-[20px] py-[14px] flex items-end gap-3 shadow-[0_0_40px_rgba(0,0,0,0.5)] ring-1 ring-white/5 transition-all outline-none focus-within:bg-[#0B0B0F]/90 focus-within:border-violet-500/50 focus-within:ring-violet-500/20">
            
            <div className="flex items-center gap-1.5 pb-0.5">
              <button className="text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors p-1.5 rounded-full hover:bg-white/5" title="Attach file">
                <Paperclip size={20} />
              </button>
              <button className="hidden sm:flex text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors p-1.5 rounded-full hover:bg-white/5" title="Attach image">
                <ImageIcon size={20} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center min-h-[32px]">
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={handleInputInput}
                onKeyDown={handleKeyDown}
                placeholder="Message Doubt Solver..."
                className="w-full bg-transparent border-none focus:ring-0 focus:outline-none resize-none text-[#F5F5F7] placeholder-[#A1A1AA] text-[15px] custom-scrollbar leading-[1.5] max-h-[200px] min-h-[24px] py-1"
                rows={1}
              />
            </div>
            
            <div className="pb-0.5">
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isLoading}
                className={`w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 ${
                  inputValue.trim() && !isLoading 
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-600/30 hover:scale-105 active:scale-95' 
                    : 'bg-[#1F1F2E] text-[#A1A1AA] cursor-not-allowed'
                }`}
              >
                <Send size={16} className={(inputValue.trim() && !isLoading) ? 'translate-x-[1px] -translate-y-[1px]' : ''} />
              </button>
            </div>
          </div>
          
          <div className="text-center mt-3">
            <span className="text-[12px] text-[#A1A1AA]">
              AI can make mistakes. Consider verifying important information.
            </span>
          </div>

        </div>
      </div>
    </div>,
    document.body
  );
};

export default StudentDoubtSolver;
