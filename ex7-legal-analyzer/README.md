# Ex7: Legal Contract Analyzer

## 🎯 Use Case
Query legal documents for contract analysis - without expensive legal AI tools.

## ⚖️ Why LegalTech Teams Love This

| Traditional Legal AI | With Jabrod |
|---------------------|-------------|
| $500+/month tools | Pay-per-use |
| Complex integrations | SDK import |
| Weeks to implement | Hours |

## 📦 SDK Features Used

```javascript
// Custom legal prompt for accurate extraction
const result = await jabrod.rag
  .chatBuilder()
  .withMessage('What are the termination clauses?')
  .withKnowledgeBase(contractKbId)
  .withSystemPrompt(`You are a legal document analyst.
    Extract precise information from contracts.
    Always cite specific sections when possible.
    Note: This is not legal advice.`)
  .withTopK(8)  // More context for legal accuracy
  .execute();
```

## 💡 Pain Point Solved

> "Domain-specific AI for legal is too expensive"

**Reality**: Custom `systemPrompt` = domain expertise on demand.
