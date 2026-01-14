# Ex9: Product Finder

## 🎯 Use Case
Natural language product search for e-commerce.

## 🛒 E-commerce Search Made Simple

```javascript
// "Waterproof hiking boots under $150"
const result = await jabrod.rag
  .queryBuilder()
  .withQuery(userSearch)
  .withKnowledgeBase(productCatalogKb)
  .withTopK(10)
  .execute();
```

## 💡 Pain Point: "Algolia/Elasticsearch is expensive and complex"
**Solution**: Semantic product search with zero infrastructure.
