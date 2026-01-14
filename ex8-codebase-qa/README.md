# Ex8: Codebase Q&A Bot

## 🎯 Use Case
Help developers query API documentation naturally.

## 💻 Developer-Friendly Features

```javascript
// Query your docs like talking to a colleague
const result = await jabrod.rag
  .chatBuilder()
  .withMessage('How do I authenticate with the API?')
  .withKnowledgeBase(docsKbId)
  .withSystemPrompt(`You are a developer advocate.
    When explaining code, use markdown code blocks.
    Provide working examples when possible.`)
  .execute();
```

## 📦 SDK Features

| Feature | Purpose |
|---------|---------|
| `kb.uploadText()` | Load docs |
| `chatBuilder()` | Natural queries |
| `withSystemPrompt()` | Code formatting |

## 💡 Pain Point: "Building custom search for API docs is tedious"
**Solution**: Upload docs → query naturally → get code examples.
