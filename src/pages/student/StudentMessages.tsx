import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Send, Paperclip, MoreVertical, Phone, Video,
  FileText, Mic, Smile, X, Check, CheckCheck, Hash,
  Users, User, Pin, MessageSquarePlus, Info, Download,
  Image as ImageIcon, MoreHorizontal, Reply, Copy
} from 'lucide-react';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

// ─── Types ─────────────────────────────────────────────────────────────────────
type ChatType = 'group' | 'direct' | 'course';

interface Participant {
  id: string; name: string; avatar?: string; status: 'online' | 'offline' | 'busy'; role: string;
}

interface Message {
  id: string; senderId: string; content: string; timestamp: string;
  type: 'text' | 'file' | 'image'; fileName?: string; fileSize?: string;
  isRead: boolean;
}

interface Chat {
  id: string; type: ChatType; name: string; avatar?: string;
  participants: Participant[]; unreadCount: number;
  pinnedMessage?: string; description?: string; courseCode?: string;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const ME = 'me';

const mockChats: Chat[] = [
  {
    id: 'c1', type: 'group', name: 'CS301 Study Group',
    participants: [
      { id: 'u1', name: 'Alice Smith', status: 'online', role: 'student' },
      { id: 'u2', name: 'Bob Jones', status: 'offline', role: 'student' },
      { id: 'u5', name: 'Charlie Day', status: 'busy', role: 'student' }
    ],
    unreadCount: 3, description: 'Unofficial study group for Data Structures.',
    pinnedMessage: 'Mid-term on Nov 5th! Don\'t forget to bring calculators.'
  },
  {
    id: 'c2', type: 'direct', name: 'Dr. Alan Turing', avatar: 'AT',
    participants: [{ id: 'u3', name: 'Dr. Alan Turing', status: 'busy', role: 'teacher' }],
    unreadCount: 0, description: 'Instructor - CS301'
  },
  {
    id: 'c3', type: 'course', name: 'CS302 Discussion', courseCode: 'CS302',
    participants: [],
    unreadCount: 1, description: 'Official course discussion forum.'
  }
];

const mockMessages: Record<string, Message[]> = {
  'c1': [
    { id: 'msg1', senderId: 'u2', content: 'Hey guys! Has anyone started the latest problem set?', timestamp: new Date(Date.now() - 86400000).toISOString(), type: 'text', isRead: true },
    { id: 'msg2', senderId: 'me', content: 'Yeah, I am stuck on question 3. The graph traversal part is tricky.', timestamp: new Date(Date.now() - 82000000).toISOString(), type: 'text', isRead: true },
    { id: 'msg3', senderId: 'u1', content: 'I found a good video explaining BFS/DFS, want me to share?', timestamp: new Date(Date.now() - 3600000).toISOString(), type: 'text', isRead: false },
    { id: 'msg4', senderId: 'u1', content: 'Here are my notes from yesterday as well.', timestamp: new Date(Date.now() - 3500000).toISOString(), type: 'file', fileName: 'Graph_Algorithms_Notes.pdf', fileSize: '1.2 MB', isRead: false },
    { id: 'msg5', senderId: 'u5', content: 'Thanks Alice, that\'s super helpful!', timestamp: new Date(Date.now() - 1200000).toISOString(), type: 'text', isRead: false }
  ],
  'c2': [
    { id: 'msg6', senderId: 'u3', content: 'Please submit your project proposal by Friday. Ensure you include the ER diagram.', timestamp: new Date(Date.now() - 172800000).toISOString(), type: 'text', isRead: true },
    { id: 'msg7', senderId: 'me', content: 'Sure sir, I will send it shortly. Should I email it or upload it to the portal?', timestamp: new Date(Date.now() - 170000000).toISOString(), type: 'text', isRead: true },
    { id: 'msg8', senderId: 'u3', content: 'Upload it to the portal under Assignment 4.', timestamp: new Date(Date.now() - 86400000).toISOString(), type: 'text', isRead: true },
    { id: 'msg9', senderId: 'me', content: 'Thank you for the clarification, sir.', timestamp: new Date().toISOString(), type: 'text', isRead: true }
  ],
  'c3': [
    { id: 'msg10', senderId: 'u4', content: 'Here are the lecture slides from today.', timestamp: new Date(Date.now() - 7200000).toISOString(), type: 'file', fileName: 'Lecture_5_Slides.pdf', fileSize: '4.5 MB', isRead: false }
  ]
};

// ─── Helpers ───────────────────────────────────────────────────────────────────
function formatMessageTime(isoString: string) {
  return format(parseISO(isoString), 'h:mm a');
}

function formatDateHeader(isoString: string) {
  const d = parseISO(isoString);
  if (isToday(d)) return 'Today';
  if (isYesterday(d)) return 'Yesterday';
  return format(d, 'EEEE, MMM d, yyyy');
}

// ─── Component ─────────────────────────────────────────────────────────────────
const StudentMessages: React.FC = () => {
  const [selectedChatId, setSelectedChatId] = useState<string | null>('c1');
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'All' | 'Direct' | 'Groups'>('All');
  const [showInfo, setShowInfo] = useState(false);
  const [hoveredMessage, setHoveredMessage] = useState<string | null>(null);

  const selectedChat = mockChats.find(c => c.id === selectedChatId);
  const currentMessages = selectedChatId ? mockMessages[selectedChatId] || [] : [];

  const filteredChats = useMemo(() => {
    return mockChats.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchFilter = filterMode === 'All'
        ? true
        : filterMode === 'Direct' ? c.type === 'direct' : c.type === 'group' || c.type === 'course';
      return matchSearch && matchFilter;
    });
  }, [searchQuery, filterMode]);

  const handleSend = () => {
    if (!messageInput.trim() || !selectedChatId) return;
    const newMessage: Message = {
      id: Date.now().toString(), senderId: ME, content: messageInput,
      timestamp: new Date().toISOString(), type: 'text', isRead: false
    };
    mockMessages[selectedChatId].push(newMessage);
    setMessageInput('');
    // React state mutation simulated (in real app, use setter)
  };

  const getChatIcon = (type: ChatType) => {
    if (type === 'group') return <Users size={16} />;
    if (type === 'direct') return <User size={16} />;
    return <Hash size={16} />;
  };

  // Group messages by date
  const groupedMessages: { date: string; messages: Message[] }[] = [];
  currentMessages.forEach(msg => {
    const dateHdr = formatDateHeader(msg.timestamp);
    const lastGroup = groupedMessages[groupedMessages.length - 1];
    if (lastGroup && lastGroup.date === dateHdr) {
      lastGroup.messages.push(msg);
    } else {
      groupedMessages.push({ date: dateHdr, messages: [msg] });
    }
  });

  return (
    <div className="h-[calc(100vh-90px)] flex bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden font-sans">

      {/* ── LEFT SIDEBAR (CHAT LIST) ────────────────────────────────────── */}
      <div className={`w-full md:w-[320px] flex-col border-r border-gray-100 bg-gray-50/30 ${selectedChatId ? 'hidden md:flex' : 'flex'}`}>
        {/* Header & Search */}
        <div className="p-4 border-b border-gray-100 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Messages</h2>
            <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 transition-colors">
              <MessageSquarePlus size={16} />
            </button>
          </div>
          <div className="relative mb-3">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text" placeholder="Search chats..."
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-dark1/20 transition-all placeholder-gray-400"
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {/* Filters */}
          <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded-[10px]">
            {['All', 'Direct', 'Groups'].map(f => (
              <button key={f} onClick={() => setFilterMode(f as any)}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${filterMode === f ? 'bg-white text-brand-dark1 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredChats.map(chat => {
            const lastMsg = currentMessages.length > 0 && selectedChatId === chat.id
              ? currentMessages[currentMessages.length - 1]
              : mockMessages[chat.id]?.[mockMessages[chat.id].length - 1];

            return (
              <div
                key={chat.id} onClick={() => setSelectedChatId(chat.id)}
                className={`flex gap-3 p-3.5 border-b border-gray-50 cursor-pointer transition-all ${selectedChatId === chat.id ? 'bg-brand-dark1/5 relative' : 'hover:bg-gray-50'
                  }`}
              >
                {selectedChatId === chat.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-dark1" />}

                <div className="relative shrink-0">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg ${chat.type === 'direct' ? 'bg-orange-100 text-orange-600' :
                      chat.type === 'course' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-brand-dark1'
                    }`}>
                    {chat.avatar || (chat.type === 'direct' ? chat.name.charAt(0) : getChatIcon(chat.type))}
                  </div>
                  {chat.type === 'direct' && chat.participants[0]?.status === 'online' && (
                    <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
                  )}
                  {chat.unreadCount > 0 && (
                    <div className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 bg-brand-dark1 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 border-2 border-white">
                      {chat.unreadCount}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h4 className={`text-sm font-bold truncate ${selectedChatId === chat.id ? 'text-brand-dark1' : 'text-gray-800'}`}>
                      {chat.name}
                    </h4>
                    {lastMsg && <span className="text-[10px] font-medium text-gray-400 shrink-0 ml-2">{formatMessageTime(lastMsg.timestamp)}</span>}
                  </div>
                  <p className={`text-xs truncate ${chat.unreadCount > 0 ? 'font-bold text-gray-800' : 'text-gray-500'}`}>
                    {lastMsg?.senderId === ME && <span className="text-gray-400">You: </span>}
                    {lastMsg?.type === 'file' ? '📎 Attachment' : lastMsg?.content || 'No messages yet'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── CENTER (CHAT AREA) ───────────────────────────────────────────── */}
      {selectedChat ? (
        <div className={`flex-1 flex flex-col bg-white overflow-hidden ${!selectedChatId ? 'hidden md:flex' : 'flex'}`}>

          {/* Top Bar */}
          <div className="h-16 px-4 md:px-6 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
            <div className="flex items-center gap-3">
              <button onClick={() => setSelectedChatId(null)} className="md:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-100 rounded-xl">
                <X size={20} />
              </button>
              <div className="flex items-center gap-3">
                <h3 className="font-bold text-gray-900 text-lg">{selectedChat.name}</h3>
                {selectedChat.type !== 'direct' && (
                  <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Users size={12} /> {selectedChat.participants.length}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 text-gray-400 hover:text-brand-dark1 hover:bg-purple-50 rounded-xl transition-colors"><Phone size={18} /></button>
              <button className="p-2 text-gray-400 hover:text-brand-dark1 hover:bg-purple-50 rounded-xl transition-colors hidden sm:block"><Video size={18} /></button>
              <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block" />
              <button onClick={() => setShowInfo(!showInfo)} className={`p-2 rounded-xl transition-colors ${showInfo ? 'bg-brand-dark1/10 text-brand-dark1' : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100'}`}>
                <Info size={18} />
              </button>
            </div>
          </div>

          {/* Pinned Message */}
          {selectedChat.pinnedMessage && (
            <div className="px-6 py-3 bg-yellow-50/80 border-b border-yellow-100 flex items-start gap-3 shrink-0">
              <Pin size={14} className="text-yellow-600 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-yellow-800 uppercase tracking-widest leading-none mb-1">Pinned</p>
                <p className="text-sm text-yellow-900 truncate">{selectedChat.pinnedMessage}</p>
              </div>
            </div>
          )}

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-6 bg-gray-50 custom-scrollbar">
            {groupedMessages.map((group, gi) => (
              <div key={gi}>
                <div className="flex justify-center mb-6">
                  <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-400 shadow-sm">
                    {group.date}
                  </span>
                </div>

                <div className="space-y-4">
                  {group.messages.map((msg, mi) => {
                    const isMe = msg.senderId === ME;
                    const prevMsg = group.messages[mi - 1];
                    const showAvatar = !isMe && (!prevMsg || prevMsg.senderId !== msg.senderId);
                    const sender = selectedChat.participants.find(p => p.id === msg.senderId);

                    return (
                      <div key={msg.id}
                        onMouseEnter={() => setHoveredMessage(msg.id)}
                        onMouseLeave={() => setHoveredMessage(null)}
                        className={`flex gap-3 w-full group ${!showAvatar && !isMe ? 'pl-11' : ''}`}
                      >
                        {!isMe && showAvatar && (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700 shrink-0 shadow-sm border border-white">
                            {sender?.name.charAt(0) || 'U'}
                          </div>
                        )}

                        <div className={`flex flex-col relative max-w-[75%] md:max-w-[65%] ${isMe ? 'ml-auto items-end' : ''}`}>
                          {/* Sender name */}
                          {!isMe && showAvatar && (
                            <div className="flex items-baseline gap-2 mb-1 ml-1">
                              <span className="text-xs font-bold text-gray-700">{sender?.name || 'User'}</span>
                              <span className="text-[10px] font-medium text-gray-400">{formatMessageTime(msg.timestamp)}</span>
                            </div>
                          )}

                          <div className="flex items-center gap-2 relative">
                            {/* Message actions (hover) */}
                            {isMe && hoveredMessage === msg.id && (
                              <div className="absolute right-full mr-2 hidden md:flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-lg p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Reply size={14} /></button>
                                <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><MoreHorizontal size={14} /></button>
                              </div>
                            )}

                            {/* Bubble */}
                            <div className={`relative px-4 py-2.5 rounded-2xl shadow-sm text-[15px] leading-relaxed ${isMe
                                ? 'bg-brand-dark1 text-white rounded-tr-sm'
                                : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
                              }`}>
                              {msg.type === 'file' ? (
                                <div className="flex items-center gap-3">
                                  <div className={`p-2.5 rounded-xl ${isMe ? 'bg-white/20 text-white' : 'bg-red-50 text-red-500'}`}>
                                    <FileText size={20} />
                                  </div>
                                  <div>
                                    <p className={`font-semibold text-sm underline-offset-2 hover:underline cursor-pointer ${isMe ? 'text-white' : 'text-gray-800'}`}>{msg.fileName}</p>
                                    <p className={`text-[10px] font-medium mt-0.5 ${isMe ? 'text-white/70' : 'text-gray-400'}`}>PDF · {msg.fileSize}</p>
                                  </div>
                                </div>
                              ) : (
                                <p>{msg.content}</p>
                              )}
                            </div>

                            {/* Message actions (hover) */}
                            {!isMe && hoveredMessage === msg.id && (
                              <div className="absolute left-full ml-2 hidden md:flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-lg p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Smile size={14} /></button>
                                <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><Reply size={14} /></button>
                                <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600"><MoreHorizontal size={14} /></button>
                              </div>
                            )}
                          </div>

                          {/* Meta under bubble (time/read status) */}
                          {isMe && (
                            <div className="flex items-center gap-1 mt-1 pr-1">
                              <span className="text-[10px] font-medium text-gray-400">{formatMessageTime(msg.timestamp)}</span>
                              {msg.isRead ? <CheckCheck size={12} className="text-blue-500" /> : <Check size={12} className="text-gray-300" />}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Composer */}
          <div className="p-4 bg-white border-t border-gray-100 shrink-0">
            <div className="flex items-end gap-2 bg-gray-50 border border-gray-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-brand-dark1/20 focus-within:border-brand-dark1/30 transition-all">
              <div className="flex gap-1 shrink-0 pb-1 pl-1">
                <button className="p-2 text-gray-400 hover:bg-gray-200 hover:text-gray-600 rounded-xl transition-colors" title="Attach file">
                  <Paperclip size={18} />
                </button>
                <button className="p-2 text-gray-400 hover:bg-gray-200 hover:text-gray-600 rounded-xl transition-colors hidden sm:block" title="Add image">
                  <ImageIcon size={18} />
                </button>
              </div>

              <textarea
                value={messageInput}
                onChange={e => setMessageInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
                }}
                placeholder="Write a message..."
                className="flex-1 max-h-32 min-h-[40px] bg-transparent border-none outline-none resize-none text-[15px] text-gray-800 placeholder-gray-400 py-2 custom-scrollbar"
                rows={1}
              />

              <div className="flex gap-1 shrink-0 pb-1 pr-1">
                <button className="p-2 text-gray-400 hover:bg-gray-200 hover:text-gray-600 rounded-xl transition-colors" title="Add emoji">
                  <Smile size={18} />
                </button>
                {messageInput.trim() ? (
                  <button onClick={handleSend} className="p-2 bg-brand-dark1 text-white rounded-xl hover:bg-brand-dark2 transition-all shadow-md active:scale-95 ml-1">
                    <Send size={18} className="translate-x-0.5 -translate-y-0.5" />
                  </button>
                ) : (
                  <button className="p-2 text-gray-400 hover:bg-gray-200 hover:text-gray-600 rounded-xl transition-colors ml-1">
                    <Mic size={18} />
                  </button>
                )}
              </div>
            </div>
            <p className="text-[10px] text-center mt-2 text-gray-400 font-medium">
              Return to send • Shift + Return for new line
            </p>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center bg-gray-50/50">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-gray-100">
            <MessageSquarePlus size={32} className="text-gray-300" />
          </div>
          <h3 className="text-lg font-bold text-gray-700 mb-1">Your Messages</h3>
          <p className="text-sm text-gray-400">Select a conversation or start a new one</p>
        </div>
      )}

      {/* ── RIGHT INFO PANEL ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedChat && showInfo && (
          <motion.div
            initial={{ width: 0, opacity: 0 }} animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }} transition={{ duration: 0.2 }}
            className="border-l border-gray-100 bg-white flex flex-col min-w-0 shrink-0"
          >
            {/* Header */}
            <div className="h-16 px-4 flex items-center justify-between border-b border-gray-100 shrink-0">
              <h3 className="font-bold text-gray-800">Details</h3>
              <button onClick={() => setShowInfo(false)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg">
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
              {/* Profile Card */}
              <div className="flex flex-col items-center text-center">
                <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-white font-bold text-3xl mb-3 shadow-sm ${selectedChat.type === 'direct' ? 'bg-gradient-to-br from-orange-400 to-orange-500' : 'bg-gradient-to-br from-brand-dark1 to-brand-dark2'
                  }`}>
                  {selectedChat.avatar || (selectedChat.type === 'direct' ? selectedChat.name.charAt(0) : getChatIcon(selectedChat.type))}
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{selectedChat.name}</h3>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mt-1">{selectedChat.type} Chat</p>
                {selectedChat.description && (
                  <p className="text-sm text-gray-600 mt-3">{selectedChat.description}</p>
                )}
              </div>

              {/* Members */}
              {selectedChat.type !== 'direct' && (
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Members ({selectedChat.participants.length + 1})</h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer">
                      <div className="w-8 h-8 rounded-full bg-brand-dark1 flex items-center justify-center text-white text-xs font-bold">ME</div>
                      <div className="flex-1"><p className="text-sm font-bold text-gray-800">You</p></div>
                    </div>
                    {selectedChat.participants.map(p => (
                      <div key={p.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 text-xs font-bold border border-gray-200">
                            {p.name.charAt(0)}
                          </div>
                          {p.status === 'online' && <div className="absolute right-0 bottom-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-800 truncate">{p.name}</p>
                          <p className="text-[10px] text-gray-400 capitalize">{p.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Shared Files */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Shared Files</h4>
                <div className="space-y-2">
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors cursor-pointer group">
                    <div className="p-2 bg-red-100 text-red-500 rounded-lg shrink-0">
                      <FileText size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-gray-800 truncate group-hover:text-brand-dark1 transition-colors">Graph_Algorithms_Notes.pdf</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">1.2 MB • Alice Smith</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 shrink-0">
              <button className="w-full py-2.5 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 font-bold text-sm transition-colors">
                {selectedChat.type === 'group' ? 'Leave Group' : 'Block User'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentMessages;
