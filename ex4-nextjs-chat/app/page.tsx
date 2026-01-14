'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export default function Home() {
    const [kbId, setKbId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'system', content: 'Welcome! Setting up your knowledge base...' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [initializing, setInitializing] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Initialize KB on mount
    useEffect(() => {
        async function init() {
            try {
                const res = await fetch('/api/kb', { method: 'POST' });
                const data = await res.json();

                if (data.kbId) {
                    setKbId(data.kbId);
                    setMessages([
                        { role: 'system', content: '✓ Ready! Ask me about the company policies.' }
                    ]);
                } else {
                    setMessages([
                        { role: 'system', content: '⚠️ Add JABROD_API_KEY to .env.local' }
                    ]);
                }
            } catch {
                setMessages([
                    { role: 'system', content: '❌ Failed to initialize. Check server logs.' }
                ]);
            }
            setInitializing(false);
        }
        init();
    }, []);

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    async function handleSend() {
        if (!input.trim() || !kbId || loading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMessage, kbId })
            });

            const data = await res.json();

            setMessages(prev => [...prev, {
                role: 'assistant',
                content: data.message || data.error || 'No response'
            }]);
        } catch {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: 'Error connecting to server'
            }]);
        }

        setLoading(false);
    }

    return (
        <div className="container">
            <header>
                <h1>Next.js + Jabrod</h1>
                <p>Production-ready RAG in your Next.js app</p>
                <span className="badge">App Router + API Routes</span>
            </header>

            <div className="chat-box">
                <div className="messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`message ${msg.role}`}>
                            {msg.content}
                        </div>
                    ))}
                    {loading && (
                        <div className="message assistant">
                            <div className="typing">
                                <span></span><span></span><span></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="input-area">
                    <input
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSend()}
                        placeholder={initializing ? 'Initializing...' : 'Ask about policies...'}
                        disabled={!kbId || loading}
                    />
                    <button onClick={handleSend} disabled={!kbId || loading}>
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
