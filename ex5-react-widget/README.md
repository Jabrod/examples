# Ex5: React Embeddable Chat Widget

## 🎯 Use Case
Drop-in React component for any application.

## ⚛️ Just Import and Use

```tsx
import { JabrodChat, useJabrod } from './JabrodChat';

// Option 1: Component
<JabrodChat apiKey="jb_xxx" kbId="kb_123" />

// Option 2: Hook for custom UI
const { messages, sendMessage, loading } = useJabrod(apiKey, kbId);
```

## 📦 SDK Features Used

| Feature | Usage |
|---------|-------|
| `JabrodClient` | Initialize in `useEffect` |
| `chatBuilder()` | Send messages |
| `withSystemPrompt()` | Customize behavior |

## 💡 Pain Point Solved

> "Need an embeddable chat for my React app"

**Reality**: Copy 1 file, import, done.

## 🏃 Quick Start

```bash
# Copy JabrodChat.tsx to your project
# Install: npm install jabrod
# Use the component or hook
```
