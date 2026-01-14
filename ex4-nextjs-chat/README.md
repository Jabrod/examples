# Ex4: Next.js Full-Stack Chat App

## 🎯 Use Case
Production-ready RAG application using Next.js 14 App Router.

## 🚀 Why Next.js + Jabrod?

| Build From Scratch | With Jabrod |
|-------------------|-------------|
| Set up vector DB | Import `jabrod` |
| Build embedding pipeline | SDK handles it |
| Create RAG orchestration | `chatBuilder()` |
| Deploy infrastructure | API routes only |

## 📦 SDK Features Used

```typescript
// lib/jabrod.ts - Server-side singleton
import { JabrodClient } from 'jabrod';

export const jabrod = new JabrodClient({
  apiKey: process.env.JABROD_API_KEY!
});

// app/api/chat/route.ts - API Route
import { jabrod } from '@/lib/jabrod';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { message, kbId } = await req.json();
  
  const result = await jabrod.rag
    .chatBuilder()
    .withMessage(message)
    .withKnowledgeBase(kbId)
    .execute();
  
  return NextResponse.json(result);
}
```

## 💡 Pain Point Solved

> "How do I use Jabrod in a production Next.js app?"

**Reality**: Server components + API routes = secure, scalable RAG.

## 🏃 Quick Start

```bash
cd ex4-nextjs-chat
npm install
# Add JABROD_API_KEY to .env.local
npm run dev
```

## 📁 Key Files

- `lib/jabrod.ts` - Server-side client singleton
- `app/api/chat/route.ts` - Chat endpoint
- `app/api/kb/route.ts` - KB management
- `components/ChatInterface.tsx` - React chat UI
