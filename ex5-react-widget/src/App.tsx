/**
 * Demo App - Shows how to use JabrodChat component
 */

import React, { useState } from 'react';
import { JabrodChat } from './JabrodChat';

export default function App() {
    const [apiKey, setApiKey] = useState('');
    const [kbId, setKbId] = useState('');
    const [started, setStarted] = useState(false);

    if (!started) {
        return (
            <div style={styles.setup}>
                <h1>Jabrod React Widget Demo</h1>
                <input
                    placeholder="API Key (jb_...)"
                    value={apiKey}
                    onChange={e => setApiKey(e.target.value)}
                    style={styles.input}
                />
                <input
                    placeholder="Knowledge Base ID"
                    value={kbId}
                    onChange={e => setKbId(e.target.value)}
                    style={styles.input}
                />
                <button onClick={() => setStarted(true)} style={styles.button}>
                    Start Chat
                </button>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <h1>Chat with your Knowledge Base</h1>
            <JabrodChat
                apiKey={apiKey}
                kbId={kbId}
                systemPrompt="You are a helpful assistant."
            />
        </div>
    );
}

const styles: Record<string, React.CSSProperties> = {
    container: {
        maxWidth: '600px',
        margin: '2rem auto',
        padding: '1rem'
    },
    setup: {
        maxWidth: '400px',
        margin: '4rem auto',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
    },
    input: {
        padding: '0.75rem',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        fontSize: '1rem'
    },
    button: {
        padding: '0.75rem',
        background: '#8b5cf6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
    }
};
