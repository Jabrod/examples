# Ex10: Study Companion

## 🎯 Use Case
AI tutor that answers questions from textbooks and notes.

## 📚 EdTech Made Simple

```javascript
const result = await jabrod.rag
  .chatBuilder()
  .withMessage('Explain photosynthesis simply')
  .withKnowledgeBase(textbookKb)
  .withSystemPrompt(`You are a patient tutor.
    Explain concepts simply.
    Use analogies when helpful.
    Offer to quiz the student.`)
  .execute();
```

## 💡 Pain Point: "Interactive learning tools are expensive to build"
**Solution**: Upload textbook → AI tutor ready in minutes.
