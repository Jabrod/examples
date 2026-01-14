/**
 * Ex5: Jabrod Chat Widget for React
 * 
 * Drop-in component + custom hook for React applications.
 * 
 * Usage:
 * - Component: <JabrodChat apiKey="jb_xxx" kbId="kb_123" />
 * - Hook: const { messages, send, loading } = useJabrod(apiKey, kbId)
 * 
 * SDK Docs: https://docs.jabrod.com/sdk/rag-chat
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { JabrodClient, ChatResult } from 'jabrod';

// Types
interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
}

interface JabrodChatProps {
    apiKey: string;
    kbId: string;
    systemPrompt?: string;
    model?: string;
    placeholder?: string;
    className?: string;
}

// ==========================================
// Custom Hook - useJabrod
// ==========================================

export function useJabrod(apiKey: string, kbId: string, options?: {
    systemPrompt?: string;
    model?: string;
}) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const clientRef = useRef<JabrodClient | null>(null);

    // Initialize client
    useEffect(() => {
        if (apiKey && apiKey.startsWith('jb_')) {
            clientRef.current = new JabrodClient({ apiKey });
        }
    }, [apiKey]);

    // Send message
    const send = useCallback(async (message: string) => {
        if (!clientRef.current || !kbId || loading) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: message
        };

        setMessages(prev => [...prev, userMsg]);
        setLoading(true);
        setError(null);

        try {
            const result: ChatResult = await clientRef.current.rag
                .chatBuilder()
                .withMessage(message)
                .withKnowledgeBase(kbId)
                // Uses Jabrod's free default model (pass options.model to override)
                .withSystemPrompt(options?.systemPrompt || 'You are a helpful assistant.')
                .execute();

            const assistantMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: result.message
            };

            setMessages(prev => [...prev, assistantMsg]);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        }

        setLoading(false);
    }, [kbId, loading, options?.model, options?.systemPrompt]);

    // Clear messages
    const clear = useCallback(() => {
        setMessages([]);
        setError(null);
    }, []);

    return { messages, send, loading, error, clear };
}

// ==========================================
// Chat Component - JabrodChat
// ==========================================

export function JabrodChat({
    apiKey,
    kbId,
    systemPrompt,
    model,
    placeholder = 'Type a message...',
    className = ''
}: JabrodChatProps) {
    const { messages, send, loading, error } = useJabrod(apiKey, kbId, {
        systemPrompt,
        model
    });
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
        if (input.trim() && !loading) {
            send(input.trim());
            setInput('');
        }
    };

    return (
        <div className={`jabrod-chat ${className}`} style={styles.container}>
            <div style={styles.messages}>
                {messages.map(msg => (
                    <div key={msg.id} style={{
                        ...styles.message,
                        ...(msg.role === 'user' ? styles.userMessage : styles.assistantMessage)
                    }}>
                        {msg.content}
                    </div>
                ))}
                {loading && (
                    <div style={{ ...styles.message, ...styles.assistantMessage }}>
                        <span style={styles.typing}>●●●</span>
                    </div>
                )}
                {error && (
                    <div style={{ ...styles.message, ...styles.error }}>
                        Error: {error}
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div style={styles.inputArea}>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                    placeholder={placeholder}
                    style={styles.input}
                    disabled={loading}
                />
                <button onClick={handleSend} disabled={loading} style={styles.button}>
                    Send
                </button>
            </div>
        </div>
    );
}

// Inline styles (easily customizable)
const styles: Record<string, React.CSSProperties> = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '400px',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        overflow: 'hidden',
        fontFamily: '-apple-system, sans-serif'
    },
    messages: {
        flex: 1,
        overflowY: 'auto',
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
    },
    message: {
        maxWidth: '80%',
        padding: '0.75rem 1rem',
        borderRadius: '12px',
        lineHeight: 1.5
    },
    userMessage: {
        alignSelf: 'flex-end',
        background: '#8b5cf6',
        color: 'white'
    },
    assistantMessage: {
        alignSelf: 'flex-start',
        background: '#f3f4f6',
        color: '#1f2937'
    },
    error: {
        background: '#fef2f2',
        color: '#dc2626',
        alignSelf: 'center'
    },
    typing: {
        opacity: 0.5,
        animation: 'pulse 1s infinite'
    },
    inputArea: {
        display: 'flex',
        gap: '0.5rem',
        padding: '0.75rem',
        borderTop: '1px solid #e5e7eb'
    },
    input: {
        flex: 1,
        padding: '0.75rem',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        fontSize: '1rem'
    },
    button: {
        padding: '0.75rem 1.5rem',
        background: '#8b5cf6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
    }
};

export default JabrodChat;
