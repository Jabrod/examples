# Ex3: Research Agent

## 🎯 Use Case
Upload multiple research papers and get synthesized insights with citations.

## 🔬 Why Researchers Love This

| Manual Research | With Jabrod Research Agent |
|-----------------|---------------------------|
| Read 10 papers manually | Upload PDFs, ask questions |
| Cross-reference citations | Automatic source linking |
| Write synthesis from scratch | AI-generated summaries |
| Hours of work | Minutes |

## 📦 SDK Features Used

```javascript
// Multi-document KB
const kb = await jabrod.kb.create({ name: 'Research Papers' });
await jabrod.kb.upload({ kbId: kb.id, file: paper1 });
await jabrod.kb.upload({ kbId: kb.id, file: paper2 });

// Research synthesis with custom prompt
const result = await jabrod.rag
  .chatBuilder()
  .withMessage('Compare the methodologies across all papers')
  .withKnowledgeBase(kb.id)
  .withSystemPrompt(`You are a research assistant. 
    Synthesize information across multiple sources.
    Always cite which paper each finding comes from.`)
  .withTopK(10)  // More context for synthesis
  .execute();

// Sources are automatically tracked!
console.log(result.sources); // [{docId, content, score}...]
```

## 💡 Pain Point Solved

> "LangChain chains are too complex for multi-doc synthesis"

**Reality**: `.withSystemPrompt()` + high `.withTopK()` = research agent in 15 lines.

## 🏃 Demo Queries
- "Compare the findings across all papers"
- "What methodologies were used?"
- "Summarize the key contributions of each paper"
