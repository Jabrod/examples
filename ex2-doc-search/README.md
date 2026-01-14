# Ex2: Semantic Document Search

## 🎯 Use Case
Build a powerful document search tool in under 50 lines of code.

## 🚀 The "RAG in 50 Lines" Demo

```javascript
// Initialize (3 lines)
import { JabrodClient } from 'jabrod';
const jabrod = new JabrodClient({ apiKey: 'jb_xxx' });

// Search (5 lines)
const results = await jabrod.rag
  .queryBuilder()
  .withQuery('vacation policy')
  .withKnowledgeBase(kbId)
  .withTopK(5)
  .execute();
```

**That's it.** No Elasticsearch. No custom embeddings. No vector DB setup.

## 📦 SDK Features Used

| Feature | Doc Link | Purpose |
|---------|----------|---------|
| `rag.queryBuilder()` | [RAG Query](https://docs.jabrod.com/sdk/rag-query) | Semantic search |
| `.withTopK()` | [RAG Query](https://docs.jabrod.com/sdk/rag-query) | Control results |
| `kb.uploadText()` | [Knowledge Bases](https://docs.jabrod.com/sdk/knowledge-bases) | Add documents |

## 💡 Pain Point Solved

> "Elasticsearch is overkill for our internal docs"

**Reality**: Jabrod gives you semantic search with zero infrastructure.

## 🏃 Quick Start

1. Open `search.html` in browser
2. Enter your API key
3. Search naturally: "how many vacation days do I get"
