# Ex1: AI Support Chatbot

## 🎯 Use Case
**Before**: Static FAQ page with Ctrl+F search  
**After**: AI chatbot that answers questions from your docs instantly

## 🚀 The Jabrod Difference

| Without Jabrod | With Jabrod |
|----------------|-------------|
| Set up Pinecone, configure indices | `npm install jabrod` |
| Write chunking & embedding logic | Auto-handled |
| Build RAG pipeline with LangChain | `rag.chatBuilder()` |
| Manage infrastructure | Cloud-hosted |

## 📦 SDK Features Used

```javascript
// From: https://docs.jabrod.com/sdk/installation
const jabrod = new JabrodClient({ apiKey: 'jb_xxx' });

// From: https://docs.jabrod.com/sdk/knowledge-bases
const kb = await jabrod.kb.create({ name: 'Support Docs' });
await jabrod.kb.uploadText({ kbId: kb.id, content: faqText });

// From: https://docs.jabrod.com/sdk/rag-chat
const response = await jabrod.rag
  .chatBuilder()
  .withMessage(userQuestion)
  .withKnowledgeBase(kb.id)
  .withSystemPrompt('You are a helpful support agent.')
  .execute();
```

## 🏃 Quick Start

```bash
# 1. Get your API key from https://agent.jabrod.com/user
# 2. Open index.html in browser
# 3. Enter your API key
# 4. Start chatting!
```

## 📁 Files

- `index.html` - Support chat interface
- `style.css` - Premium dark theme
- `app.js` - Jabrod SDK integration (~40 lines)
- `demo-data/faq.txt` - Sample FAQ content

## 💡 Pain Point Solved

> "We need ML engineers to add AI to our product"

**Reality**: Any frontend dev can add AI support in 30 minutes with Jabrod.
