"use client"
import { useEffect, useState, useRef } from 'react'
import io from 'socket.io-client'
import Link from 'next/link'

export default function IdeaRoom({ params }: { params: { id: string } }) {
  const [messages, setMessages] = useState<{text: string, sender: string}[]>([])
  const [input, setInput] = useState("")
  const socketRef = useRef<any>(null)

  useEffect(() => {
    // Initialize standard Socket.IO connection
    socketRef.current = io("http://localhost:5000")
    
    // Authenticate and join specific room
    socketRef.current.emit("joinRoom", { ideaId: params.id })

    // Receive global broadcast
    socketRef.current.on("message", (msg: any) => {
      setMessages((prev) => [...prev, msg])
    })

    return () => {
      socketRef.current.disconnect()
    }
  }, [params.id])

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    
    const msg = { ideaId: params.id, text: input, sender: "You" }
    socketRef.current.emit("chatMessage", msg)
    setInput("")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center pt-24 pb-12 px-4 sm:px-8">
      
      <div className="w-full max-w-5xl flex justify-between items-center mb-6">
         <Link href="/feed" className="text-textMuted hover:text-textMain transition-colors font-medium">← Back</Link>
         <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider">Live Workspace</div>
      </div>

      <div className="w-full max-w-5xl bg-card rounded-[2rem] shadow-soft border border-border flex flex-col h-[75vh] overflow-hidden">
        
        {/* Header */}
        <div className="px-10 py-8 border-b border-border bg-card flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-textMain tracking-tight">Collaboration Room</h2>
            <p className="mt-1 text-sm text-textMuted font-medium">Project Channel #{params.id}</p>
          </div>
          
          <div className="hidden sm:flex -space-x-2">
            <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-200"></div>
            <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-300"></div>
            <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-800 flex items-center justify-center text-xs text-white">+2</div>
          </div>
        </div>
        
        {/* Chat Log */}
        <div className="flex-1 px-10 py-8 overflow-y-auto bg-[#fafafa] space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-textMuted space-y-4">
               <span className="text-4xl">💭</span>
               <p>No messages yet. Start evaluating ideas!</p>
            </div>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.sender === 'You' ? 'items-end' : 'items-start'}`}>
                <span className="text-xs font-semibold text-textMuted mb-1 ml-2 mr-2">{m.sender}</span>
                <div className={`px-6 py-4 rounded-2xl max-w-md shadow-sm ${m.sender === 'You' ? 'bg-primary border-primary text-white text-white rounded-br-sm' : 'bg-card border border-border text-textMain rounded-bl-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Messaging Input */}
        <form onSubmit={sendMessage} className="p-6 bg-card border-t border-border flex gap-4 items-center">
          <input 
            value={input} 
            required
            onChange={(e)=>setInput(e.target.value)} 
            className="flex-1 px-6 py-4 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all font-medium text-textMain placeholder-textMuted text-textMain" 
            placeholder="Discuss project requirements..." 
          />
          <button type="submit" className="px-10 py-4 bg-primary border-primary text-white text-white rounded-xl font-bold hover:bg-black transition-colors shadow-soft hover:shadow-lg">
            Send
          </button>
        </form>
      </div>
    </div>
  )
}
