'use client';
import { MessageSquare, Send } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import io, { Socket } from 'socket.io-client';

export default function MessagesPage() {
  const [ideas, setIdeas] = useState<any[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<any>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Record<string, any[]>>({});
  const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Connect to Socket
    socketRef.current = io('http://localhost:5000');
    
    // Fetch ideas to use as chat rooms
    const fetchIdeas = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/ideas');
        if (res.ok) {
          const data = await res.json();
          setIdeas(data);
          if (data.length > 0) {
            setSelectedIdea(data[0]);
          }
        }
      } catch (err) {
        console.error('Failed to fetch ideas:', err);
      }
    };
    fetchIdeas();

    // Listen for incoming messages
    socketRef.current.on('message', (msg) => {
       setMessages(prev => ({
         ...prev,
         [msg.ideaId]: [...(prev[msg.ideaId] || []), msg]
       }));
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, []);

  useEffect(() => {
    if (socketRef.current && selectedIdea) {
      socketRef.current.emit('joinRoom', { ideaId: selectedIdea._id });
    }
  }, [selectedIdea]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedIdea]);

  const handleSendMessage = () => {
    if (message.trim() && selectedIdea && socketRef.current) {
      const msgObj = {
        ideaId: selectedIdea._id,
        sender: 'You', // Mock sender
        text: message.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      socketRef.current.emit('chatMessage', msgObj);
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const currentMessages = selectedIdea ? (messages[selectedIdea._id] || []) : [];

  return (
    <div className="p-10 max-w-7xl mx-auto h-[calc(100vh-4rem)] flex flex-col fade-in">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold text-textMain flex items-center gap-3">
          <MessageSquare className="w-10 h-10 text-primary" />
          Messages
        </h1>
        <p className="text-textMuted mt-2 text-lg">Chat with your team members and collaborators.</p>
      </header>

      <div className="flex-1 bg-card rounded-2xl shadow-soft border border-border/50 flex overflow-hidden">
        {/* Chat List Sidebar */}
        <div className="w-1/3 border-r border-border flex flex-col">
          <div className="p-4 border-b border-border bg-surface/50">
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="bg-background w-full px-4 py-2 rounded-lg border border-border focus:border-primary outline-none text-sm"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {ideas.length === 0 && (
              <p className="p-5 text-textMuted text-sm text-center">No active chats. Post or join an idea.</p>
            )}
            {ideas.map((idea, i) => (
              <div 
                key={idea._id} 
                onClick={() => setSelectedIdea(idea)}
                className={`p-4 border-b border-border/50 cursor-pointer hover:bg-surface transition-colors flex justify-between ${selectedIdea?._id === idea._id ? 'bg-primary/5 border-l-4 border-l-primary' : ''}`}
              >
                <div className="w-full overflow-hidden">
                  <h4 className={`font-bold text-textMain truncate ${selectedIdea?._id === idea._id ? 'text-primary' : ''}`}>{idea.title}</h4>
                  <p className="text-sm text-textMuted mt-1 truncate">
                    {(messages[idea._id] && messages[idea._id].length > 0) ? messages[idea._id][messages[idea._id].length - 1].text : 'Start chatting...'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="w-2/3 flex flex-col bg-surface/30">
          {selectedIdea ? (
            <>
              <div className="p-5 border-b border-border bg-card flex justify-between items-center">
                <h3 className="font-bold text-lg text-textMain">{selectedIdea.title}</h3>
                <span className="text-sm font-medium text-textMuted flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Online
                </span>
              </div>
              
              <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
                {currentMessages.length === 0 ? (
                   <p className="text-center text-textMuted text-sm mt-10">No messages yet. Send a message to start the conversation!</p>
                ) : null}
                
                {currentMessages.map((msg, i) => {
                  const isYou = msg.sender === 'You';
                  return (
                    <div key={i} className={`max-w-[70%] ${isYou ? 'self-end' : 'self-start'}`}>
                      <span className={`text-xs text-textMuted font-medium block ${isYou ? 'text-right mr-1' : 'ml-1'}`}>
                        {msg.sender} - {msg.time}
                      </span>
                      <div className={`${isYou ? 'bg-primary text-white rounded-tr-sm' : 'bg-card border border-border text-textMain rounded-tl-sm'} p-3 rounded-2xl shadow-sm mt-1 text-sm break-words`}>
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 bg-card border-t border-border mt-auto">
                 <div className="flex gap-2">
                   <input 
                     type="text" 
                     value={message}
                     onChange={(e) => setMessage(e.target.value)}
                     onKeyDown={handleKeyDown}
                     placeholder="Type your message..." 
                     className="bg-background flex-1 px-4 py-3 rounded-xl border border-border focus:border-primary outline-none transition-colors"
                   />
                   <button 
                     onClick={handleSendMessage}
                     disabled={!message.trim()}
                     className="bg-primary hover:bg-primaryDark disabled:opacity-50 disabled:hover:bg-primary text-white px-5 rounded-xl flex items-center gap-2 transition-colors"
                   >
                     <Send className="w-5 h-5" />
                   </button>
                 </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-textMuted text-lg font-medium">Select a chat to start messaging.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
